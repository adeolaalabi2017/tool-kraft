import { createUrlTracker } from '../shared.js?v=12';
import { decodeAudio, encodeWav, drawWaveform, drawWaveSelection, fmtBytes } from './depth-helpers.js?v=1';

// ---------------------------------------------------------------------------
// Dedicated workspace implementations ("depth" layer) for the highest-demand
// media tools. Each gets its own UI and behavior; every other media tool still
// falls back to the generic inspector below. All processing stays local.
// ---------------------------------------------------------------------------

// --- Dedicated: Audio Trimmer -----------------------------------------------
function renderTrimmer() {
  return `
    <label class="field-label">Select an audio file (100% local)</label>
    <input id="atFile" type="file" accept="audio/*" class="input" />
    <div class="status-line" id="atInfo"></div>
    <canvas id="atWave" width="640" height="120" style="max-width:100%;border:2px solid #000;border-radius:8px;margin:8px auto;display:block;"></canvas>
    <div class="row-2">
      <div><label class="field-label">Start: <span id="atSv">0.0</span>s</label><input id="atStart" type="range" min="0" max="100" step="0.1" value="0" class="input" /></div>
      <div><label class="field-label">End: <span id="atEv">0.0</span>s</label><input id="atEnd" type="range" min="0" max="100" step="0.1" value="100" class="input" /></div>
    </div>
    <div class="modal-actions">
      <button type="button" id="atPlay" class="btn btn-white">PREVIEW SELECTION</button>
      <button type="button" id="atStop" class="btn btn-white">STOP</button>
      <button type="button" id="atRun" class="btn btn-yellow">EXPORT SELECTED AUDIO</button>
    </div>
    <div id="atOut" class="preview-box">The waveform shows your selection in yellow — drag the Start/End sliders to trim, preview it, then export.</div>
  `;
}

async function mountTrimmer(el, tool, helpers, init) {
  const fIn = el.querySelector('#atFile');
  const info = el.querySelector('#atInfo');
  const wave = el.querySelector('#atWave');
  const sIn = el.querySelector('#atStart');
  const eIn = el.querySelector('#atEnd');
  const sv = el.querySelector('#atSv');
  const ev = el.querySelector('#atEv');
  const playBtn = el.querySelector('#atPlay');
  const stopBtn = el.querySelector('#atStop');
  const runBtn = el.querySelector('#atRun');
  const out = el.querySelector('#atOut');
  const tracker = createUrlTracker();
  let buffer = null;
  let source = null;
  let actx = null;

  const redraw = () => {
    if (!buffer) return;
    const s = (parseFloat(sIn.value) / 100) * buffer.duration;
    const e = (parseFloat(eIn.value) / 100) * buffer.duration;
    sv.textContent = s.toFixed(1);
    ev.textContent = e.toFixed(1);
    drawWaveform(wave, buffer);
    drawWaveSelection(wave, buffer, s, e);
  };
  sIn.addEventListener('input', redraw);
  eIn.addEventListener('input', redraw);

  const stopPlayback = () => {
    if (source) { try { source.stop(); } catch {} source = null; }
    if (actx) { actx.close().catch(() => {}); actx = null; }
  };
  stopBtn.onclick = stopPlayback;
  playBtn.onclick = () => {
    if (!buffer) return;
    stopPlayback();
    const Ctx = window.AudioContext || window.webkitAudioContext;
    actx = new Ctx();
    source = actx.createBufferSource();
    source.buffer = buffer;
    source.connect(actx.destination);
    source.start(0, (parseFloat(sIn.value) / 100) * buffer.duration, Math.max(0.05, ((parseFloat(eIn.value) - parseFloat(sIn.value)) / 100) * buffer.duration));
  };

  runBtn.onclick = () => {
    if (!buffer) { out.textContent = 'Load an audio file first.'; return; }
    const s = (parseFloat(sIn.value) / 100) * buffer.duration;
    const e = (parseFloat(eIn.value) / 100) * buffer.duration;
    if (e - s < 0.05) { out.textContent = 'Selection is too short — widen the Start/End range.'; return; }
    stopPlayback();
    const sr = buffer.sampleRate;
    const from = Math.floor(s * sr);
    const to = Math.min(buffer.length, Math.floor(e * sr));
    const channels = Array.from({ length: buffer.numberOfChannels }, (_, c) => buffer.getChannelData(c).slice(from, to));
    const wav = encodeWav(channels, sr);
    const url = tracker.track(wav);
    const base = (tool && tool.id) || 'audio-trimmer';
    out.innerHTML = `Trimmed <strong>${(e - s).toFixed(1)}s</strong> of <strong>${buffer.duration.toFixed(1)}s</strong> · ${fmtBytes(wav.size)} <a href="${url}" download="${base}-trimmed.wav" class="btn btn-yellow" style="margin-left:8px;">Download WAV</a>`;
  };

  const load = async (file) => {
    if (!file) return;
    info.textContent = 'Decoding audio locally…';
    try {
      buffer = await decodeAudio(file);
      info.innerHTML = `<span class="tag">${buffer.duration.toFixed(1)}s</span> ${buffer.numberOfChannels} channel(s) · ${(buffer.sampleRate / 1000).toFixed(1)} kHz · ${fmtBytes(file.size)}`;
      redraw();
      out.textContent = 'The waveform shows your selection in yellow — drag the Start/End sliders to trim, preview it, then export.';
    } catch {
      info.textContent = 'That file could not be decoded in this browser (try MP3, WAV, OGG, M4A or AAC).';
    }
  };
  fIn.onchange = () => load(fIn.files[0]);
  if (init instanceof File) load(init);
}

// --- Dedicated: Waveform + Audio Inspector ----------------------------------
function renderWaveform() {
  return `
    <label class="field-label">Select an audio file (100% local)</label>
    <input id="awFile" type="file" accept="audio/*" class="input" />
    <div id="awStats" class="stat-grid"></div>
    <canvas id="awWave" width="640" height="160" style="max-width:100%;border:2px solid #000;border-radius:8px;margin:8px auto;display:block;"></canvas>
    <div id="awOut" class="preview-box">The waveform is drawn from the decoded samples — nothing leaves your browser.</div>
  `;
}

async function mountWaveform(el, tool, helpers, init) {
  const fIn = el.querySelector('#awFile');
  const stats = el.querySelector('#awStats');
  const wave = el.querySelector('#awWave');
  const out = el.querySelector('#awOut');
  const tracker = createUrlTracker();

  const load = async (file) => {
    if (!file) return;
    out.textContent = 'Decoding audio locally…';
    try {
      const buffer = await decodeAudio(file);
      drawWaveform(wave, buffer, 0, buffer.duration, '#000', '#f4f4f0');
      let peak = 0;
      const ch = buffer.getChannelData(0);
      for (let i = 0; i < ch.length; i += 8) peak = Math.max(peak, Math.abs(ch[i]));
      const db = peak > 0 ? (20 * Math.log10(peak)).toFixed(1) + ' dB' : '–∞ dB';
      stats.innerHTML = `
        <div class="stat-box"><span>Duration</span><strong>${buffer.duration.toFixed(2)}s</strong></div>
        <div class="stat-box"><span>Channels</span><strong>${buffer.numberOfChannels === 2 ? '2 (stereo)' : '1 (mono)'}</strong></div>
        <div class="stat-box"><span>Sample Rate</span><strong>${(buffer.sampleRate / 1000).toFixed(1)} kHz</strong></div>
        <div class="stat-box"><span>Peak Level</span><strong>${db}</strong></div>
        <div class="stat-box"><span>Samples</span><strong>${buffer.length.toLocaleString()}</strong></div>
        <div class="stat-box"><span>File</span><strong>${fmtBytes(file.size)}</strong></div>`;
      const img = await new Promise((res) => wave.toBlob(res, 'image/png'));
      if (img) {
        out.innerHTML = `Waveform rendered from ${(buffer.length / buffer.sampleRate).toFixed(1)}s of audio <a href="${tracker.track(img)}" download="${(tool && tool.id) || 'waveform'}.png" class="btn btn-yellow" style="margin-left:8px;">Download waveform PNG</a>`;
      }
    } catch {
      stats.innerHTML = '';
      out.textContent = 'That file could not be decoded in this browser (try MP3, WAV, OGG, M4A or AAC).';
    }
  };
  fIn.onchange = () => load(fIn.files[0]);
  if (init instanceof File) load(init);
}

// --- Dedicated: Audio Converter (→ WAV) --------------------------------------
function renderAudioConvert() {
  return `
    <label class="field-label">Select an audio file to convert (100% local)</label>
    <input id="acFile" type="file" accept="audio/*" class="input" />
    <div class="row-2">
      <div>
        <label class="field-label">Sample Rate</label>
        <select id="acRate" class="input">
          <option value="0">Keep original</option>
          <option value="48000">48 kHz</option>
          <option value="44100">44.1 kHz</option>
          <option value="22050">22.05 kHz</option>
        </select>
      </div>
      <div><label class="field-label">Output</label><div class="status-line">16-bit PCM WAV</div></div>
    </div>
    <div class="modal-actions"><button type="button" id="acRun" class="btn btn-yellow">CONVERT TO WAV</button></div>
    <div id="acOut" class="preview-box">Conversion decodes and re-encodes the audio entirely inside your browser.</div>
  `;
}

async function mountAudioConvert(el, tool, helpers, init) {
  const fIn = el.querySelector('#acFile');
  const rate = el.querySelector('#acRate');
  const runBtn = el.querySelector('#acRun');
  const out = el.querySelector('#acOut');
  const tracker = createUrlTracker();
  let file = init instanceof File ? init : null;

  runBtn.onclick = async () => {
    if (!file) { out.textContent = 'Select an audio file first.'; return; }
    out.textContent = 'Converting locally…';
    try {
      const buffer = await decodeAudio(file);
      const target = parseInt(rate.value, 10) || buffer.sampleRate;
      const resample = (ctx) => new Promise((res) => {
        const oc = new OfflineAudioContext(buffer.numberOfChannels, Math.ceil(buffer.duration * ctx.sampleRate), ctx.sampleRate);
        const src = oc.createBufferSource();
        src.buffer = buffer;
        src.connect(oc.destination);
        src.start();
        oc.startRendering().then(res);
      });
      let outBuf = buffer;
      if (target !== buffer.sampleRate) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        const tmp = new Ctx({ sampleRate: target });
        outBuf = await resample(tmp);
        tmp.close().catch(() => {});
      }
      const channels = Array.from({ length: outBuf.numberOfChannels }, (_, c) => outBuf.getChannelData(c));
      const wav = encodeWav(channels, outBuf.sampleRate);
      const base = (tool && tool.id) || 'audio';
      const url = tracker.track(wav);
      out.innerHTML = `Converted <strong>${fmtBytes(file.size)} → WAV ${fmtBytes(wav.size)}</strong> · ${(outBuf.sampleRate / 1000).toFixed(1)} kHz · ${outBuf.numberOfChannels} ch <a href="${url}" download="${base}.wav" class="btn btn-yellow" style="margin-left:8px;">Download WAV</a>`;
    } catch {
      out.textContent = 'That file could not be decoded in this browser (try MP3, WAV, OGG, M4A or AAC).';
    }
  };
  fIn.onchange = () => { file = fIn.files[0] || null; };
}

// --- Dedicated: Extract Audio -------------------------------------------------
function renderExtractAudio() {
  return `
    <label class="field-label">Select a video or audio file (100% local)</label>
    <input id="eaFile" type="file" accept="audio/*,video/*" class="input" />
    <div class="modal-actions"><button type="button" id="eaRun" class="btn btn-yellow">EXTRACT AUDIO → WAV</button></div>
    <div id="eaOut" class="preview-box">The audio track is decoded locally and saved as an uncompressed WAV.</div>
  `;
}

async function mountExtractAudio(el, tool, helpers, init) {
  const fIn = el.querySelector('#eaFile');
  const runBtn = el.querySelector('#eaRun');
  const out = el.querySelector('#eaOut');
  const tracker = createUrlTracker();
  let file = init instanceof File ? init : null;

  runBtn.onclick = async () => {
    if (!file) { out.textContent = 'Select a file first.'; return; }
    out.textContent = 'Decoding the audio track locally…';
    try {
      const buffer = await decodeAudio(file);
      const channels = Array.from({ length: buffer.numberOfChannels }, (_, c) => buffer.getChannelData(c));
      const wav = encodeWav(channels, buffer.sampleRate);
      const url = tracker.track(wav);
      const base = ((tool && tool.id) || 'extract-audio');
      out.innerHTML = `Extracted <strong>${buffer.duration.toFixed(1)}s</strong> · ${buffer.numberOfChannels} ch · ${(buffer.sampleRate / 1000).toFixed(1)} kHz · ${fmtBytes(wav.size)} <a href="${url}" download="${base}.wav" class="btn btn-yellow" style="margin-left:8px;">Download WAV</a>`;
    } catch {
      out.textContent = 'No decodable audio track found. This works best with MP4/WebM video using standard AAC/Opus audio, or any MP3/WAV/OGG/M4A file.';
    }
  };
  fIn.onchange = () => { file = fIn.files[0] || null; };
}

// --- Dedicated: Video Thumbnails / Frames --------------------------------------
function renderVideoThumbs() {
  return `
    <label class="field-label">Select a video (100% local)</label>
    <input id="vtFile" type="file" accept="video/*" class="input" />
    <div class="row-2">
      <div><label class="field-label">Frames: <span id="vtNv">6</span></label><input id="vtN" type="range" min="1" max="12" value="6" class="input" /></div>
      <div><label class="field-label">Width</label><select id="vtW" class="input"><option value="480">480 px</option><option value="720" selected>720 px</option><option value="1080">1080 px</option></select></div>
    </div>
    <div class="modal-actions"><button type="button" id="vtRun" class="btn btn-yellow">CAPTURE FRAMES</button></div>
    <div class="status-line" id="vtInfo"></div>
    <div id="vtGrid" class="stat-grid"></div>
    <div id="vtOut" class="preview-box">Frames are grabbed evenly across the video and downloaded as PNGs.</div>
  `;
}

async function mountVideoThumbs(el, tool, helpers, init) {
  const fIn = el.querySelector('#vtFile');
  const nIn = el.querySelector('#vtN');
  const nv = el.querySelector('#vtNv');
  const wSel = el.querySelector('#vtW');
  const runBtn = el.querySelector('#vtRun');
  const info = el.querySelector('#vtInfo');
  const grid = el.querySelector('#vtGrid');
  const out = el.querySelector('#vtOut');
  const tracker = createUrlTracker();
  let file = init instanceof File ? init : null;
  nv.textContent = nIn.value;
  nIn.addEventListener('input', () => { nv.textContent = nIn.value; });

  runBtn.onclick = async () => {
    if (!file) { out.textContent = 'Select a video first.'; return; }
    out.textContent = 'Reading video locally…';
    info.textContent = '';
    grid.innerHTML = '';
    const url = URL.createObjectURL(file);
    const vid = document.createElement('video');
    vid.muted = true;
    vid.src = url;
    try {
      await new Promise((res, rej) => { vid.onloadedmetadata = res; vid.onerror = () => rej(new Error('video decode failed')); });
      const n = parseInt(nIn.value, 10);
      const W = parseInt(wSel.value, 10);
      const H = Math.max(1, Math.round(W * (vid.videoHeight / vid.videoWidth)));
      const cards = [];
      for (let i = 1; i <= n; i++) {
        const t = (vid.duration * i) / (n + 1);
        await new Promise((res, rej) => {
          vid.onseeked = res;
          vid.onerror = () => rej(new Error('seek failed'));
          vid.currentTime = Math.min(t, vid.duration - 0.05);
        });
        const c = document.createElement('canvas');
        c.width = W; c.height = H;
        c.getContext('2d').drawImage(vid, 0, 0, W, H);
        const blob = await new Promise((res) => c.toBlob(res, 'image/png'));
        if (!blob) continue;
        const turl = tracker.track(blob);
        cards.push(`<div class="stat-box" style="grid-column:1/-1;display:flex;gap:10px;align-items:center;"><img src="${turl}" style="width:120px;border:2px solid #000;border-radius:6px;" alt="Frame at ${t.toFixed(1)}s" /><span style="flex:1;">@ ${t.toFixed(1)}s · ${W}×${H}</span><a href="${turl}" download="${(tool && tool.id) || 'frame'}-${i}.png" class="btn btn-yellow">PNG</a></div>`);
      }
      grid.innerHTML = cards.join('');
      info.textContent = `${vid.videoWidth}×${vid.videoHeight} · ${vid.duration.toFixed(1)}s · grabbed ${cards.length} frame(s)`;
      URL.revokeObjectURL(url);
      out.textContent = 'Frames are grabbed evenly across the video and downloaded as PNGs.';
    } catch (err) {
      URL.revokeObjectURL(url);
      out.textContent = 'That video could not be decoded in this browser (' + err.message + ').';
    }
  };
  fIn.onchange = () => { file = fIn.files[0] || null; };
}

// --- Dedicated dispatch table (defined after each implementation above) ------
const DEDICATED = {
  'audio-trimmer': { render: renderTrimmer, mount: mountTrimmer },
  'audio-waveform': { render: renderWaveform, mount: mountWaveform },
  'audio-inspector': { render: renderWaveform, mount: mountWaveform, deep: true },
  'audio-converter': { render: renderAudioConvert, mount: mountAudioConvert },
  'extract-audio': { render: renderExtractAudio, mount: mountExtractAudio },
  'video-thumbnails': { render: renderVideoThumbs, mount: mountVideoThumbs },
  'video-frames': { render: renderVideoThumbs, mount: mountVideoThumbs }
};

export const DEDICATED_MEDIA_IDS = new Set(Object.keys(DEDICATED));

export function render(tool) {
  const d = DEDICATED[tool.id];
  if (d) return d.render(tool);
  const id = tool.id;
  if (id.includes('tone') || id.includes('frequency') || id.includes('metronome')) {
    return `
      <label class="field-label">Frequency (Hz): <span id="mdHzV">440</span></label>
      <input id="mdHz" type="range" min="110" max="1760" value="440" class="input" />
      <div class="modal-actions">
        <button type="button" id="mdPlay" class="btn btn-yellow">Play Tone</button>
        <button type="button" id="mdStop" class="btn btn-white">Stop</button>
      </div>
    `;
  }
  if (id.includes('record') || id.includes('mic')) {
    return `
      <div class="modal-actions">
        <button type="button" id="mdRecStart" class="btn btn-coral">Start Mic Recording</button>
        <button type="button" id="mdRecStop" class="btn btn-white" disabled>Stop</button>
      </div>
      <div id="mdOut" class="preview-box">Microphone runs locally via MediaRecorder API.</div>
    `;
  }
  return `
    <label class="field-label">Select Audio or Video File (100% Local)</label>
    <input id="mdFile" type="file" accept="audio/*,video/*" class="input" />
    <div id="mdStats" class="stat-grid"></div>
    <video id="mdVid" controls style="max-width:100%;max-height:220px;border:2px solid #000;border-radius:8px;display:none;"></video>
    <audio id="mdAud" controls style="width:100%;display:none;"></audio>
    <div class="modal-actions">
      <button type="button" id="mdSnap" class="btn btn-yellow hidden">Capture Video Frame PNG</button>
    </div>
    <div id="mdOut" class="preview-box">Load a video or audio file to inspect metadata, play, or extract frames.</div>
  `;
}

export function mount(el, tool, helpers, init) {
  const d = DEDICATED[tool.id];
  if (d) return d.mount(el, tool, helpers, init);
  const escapeHtml = helpers.escapeHtml;
  const hz = el.querySelector('#mdHz');
  if (hz) {
    let ctx = null, osc = null;
    const hzv = el.querySelector('#mdHzV');
    hz.oninput = () => { hzv.textContent = hz.value; if (osc) osc.frequency.value = +hz.value; };
    el.querySelector('#mdPlay').onclick = () => {
      if (osc) return;
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      osc = ctx.createOscillator();
      osc.frequency.value = +hz.value;
      osc.connect(ctx.destination); osc.start();
    };
    el.querySelector('#mdStop').onclick = () => { if (osc) { osc.stop(); ctx.close(); osc = null; ctx = null; } };
    return;
  }

  const recStart = el.querySelector('#mdRecStart');
  if (recStart) {
    const recStop = el.querySelector('#mdRecStop'), out = el.querySelector('#mdOut');
    const recTracker = createUrlTracker();
    let mr = null, chunks = [];
    recStart.onclick = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mr = new MediaRecorder(stream); chunks = [];
        mr.ondataavailable = (e) => chunks.push(e.data);
        mr.onstop = () => {
          const url = recTracker.track(new Blob(chunks, { type: 'audio/webm' }));
          out.innerHTML = `<audio controls src="${url}" style="width:100%;"></audio><a href="${url}" download="recording.webm" class="btn btn-yellow" style="margin-top:8px;">Download .webm</a>`;
          stream.getTracks().forEach((t) => t.stop());
        };
        mr.start(); recStart.disabled = true; recStop.disabled = false; out.textContent = 'Recording locally...';
      } catch (err) { out.textContent = 'Mic error: ' + err.message; }
    };
    recStop.onclick = () => { if (mr) { mr.stop(); recStart.disabled = false; recStop.disabled = true; } };
    return;
  }

  const fIn = el.querySelector('#mdFile'), stats = el.querySelector('#mdStats'), vid = el.querySelector('#mdVid'), aud = el.querySelector('#mdAud'), snap = el.querySelector('#mdSnap'), out = el.querySelector('#mdOut');
  const mediaTracker = createUrlTracker();
  const snapTracker = createUrlTracker();
  const load = (file) => {
    if (!file) return;
    const url = mediaTracker.track(file);
    stats.innerHTML = `<div class="stat-box"><span>Name</span><strong>${escapeHtml(file.name)}</strong></div><div class="stat-box"><span>Size</span><strong>${(file.size / 1048576).toFixed(2)} MB</strong></div><div class="stat-box"><span>Type</span><strong>${escapeHtml(file.type || 'media')}</strong></div>`;
    if (file.type.startsWith('video/')) {
      aud.style.display = 'none'; vid.style.display = 'block'; vid.src = url;
      vid.onloadedmetadata = () => {
        stats.innerHTML += `<div class="stat-box"><span>Resolution</span><strong>${vid.videoWidth}×${vid.videoHeight}</strong></div><div class="stat-box"><span>Duration</span><strong>${vid.duration.toFixed(1)}s</strong></div>`;
        snap.classList.remove('hidden');
      };
    } else {
      vid.style.display = 'none'; snap.classList.add('hidden'); aud.style.display = 'block'; aud.src = url;
      aud.onloadedmetadata = () => {
        stats.innerHTML += `<div class="stat-box"><span>Duration</span><strong>${aud.duration.toFixed(1)}s</strong></div>`;
      };
    }
  };
  snap.onclick = () => {
    const c = document.createElement('canvas'); c.width = vid.videoWidth; c.height = vid.videoHeight;
    c.getContext('2d').drawImage(vid, 0, 0);
    c.toBlob((blob) => {
      if (!blob) return;
      out.innerHTML = `Captured frame @ ${vid.currentTime.toFixed(2)}s <a href="${snapTracker.track(blob)}" download="frame.png" class="btn btn-yellow" style="margin-left:8px;">Download PNG</a>`;
    });
  };
  fIn.onchange = () => load(fIn.files[0]);
  if (init instanceof File) load(init);
}
