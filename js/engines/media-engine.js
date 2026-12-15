import { createUrlTracker } from '../shared.js?v=12';

export function render(tool) {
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

export function mount(el, _tool, { escapeHtml }, init) {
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
