// Shared helpers for the per-tool dedicated implementations (image / pdf /
// media "depth" increment). Everything here stays 100% client-side: no
// network calls, no uploads.

export function loadImg(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => { URL.revokeObjectURL(url); resolve({ img }); };
    img.onerror = (err) => { URL.revokeObjectURL(url); reject(err); };
    img.src = url;
  });
}

export function fmtBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1048576).toFixed(2)} MB`;
}

// Decode an audio/video file into an AudioBuffer via Web Audio. Works for
// MP3, WAV, OGG, M4A/AAC and the audio track of MP4/WebM files in browsers
// that support them natively.
export async function decodeAudio(file) {
  const buf = await file.arrayBuffer();
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx();
  try {
    return await ctx.decodeAudioData(buf);
  } finally {
    ctx.close().catch(() => {});
  }
}

// Encode channel Float32Arrays into a 16-bit PCM WAV Blob.
export function encodeWav(channels, sampleRate) {
  const numCh = channels.length;
  const numFrames = channels[0].length;
  const bytesPerSample = 2;
  const blockAlign = numCh * bytesPerSample;
  const dataSize = numFrames * blockAlign;
  const ab = new ArrayBuffer(44 + dataSize);
  const view = new DataView(ab);
  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, numCh, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);
  let off = 44;
  for (let i = 0; i < numFrames; i++) {
    for (let c = 0; c < numCh; c++) {
      let s = Math.max(-1, Math.min(1, channels[c][i]));
      view.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      off += 2;
    }
  }
  return new Blob([ab], { type: 'audio/wav' });
}

// Render an AudioBuffer (or a slice range) as min/max bars onto a canvas.
export function drawWaveform(canvas, buffer, start = 0, end = buffer.duration, color = '#000', bg = '#f4f4f0') {
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const ch = buffer.getChannelData(0);
  const sr = buffer.sampleRate;
  const from = Math.floor(start * sr);
  const to = Math.min(ch.length, Math.floor(end * sr));
  const span = Math.max(1, to - from);
  const bars = Math.min(canvas.width, 240);
  const barW = canvas.width / bars;
  const samplesPerBar = Math.floor(span / bars) || 1;
  ctx.fillStyle = color;
  const mid = canvas.height / 2;
  for (let b = 0; b < bars; b++) {
    let peak = 0;
    const base = from + b * samplesPerBar;
    for (let i = 0; i < samplesPerBar; i += 4) {
      const v = Math.abs(ch[base + i] || 0);
      if (v > peak) peak = v;
    }
    const h = Math.max(2, peak * (canvas.height - 8));
    ctx.fillRect(b * barW, mid - h / 2, Math.max(1, barW - 1), h);
  }
}

// Draw a selection overlay (start..end) on top of an existing waveform.
export function drawWaveSelection(canvas, buffer, selStart, selEnd) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const x1 = (selStart / buffer.duration) * w;
  const x2 = (selEnd / buffer.duration) * w;
  ctx.fillStyle = 'rgba(255, 225, 53, 0.45)';
  ctx.fillRect(x1, 0, Math.max(2, x2 - x1), h);
  ctx.fillStyle = '#FF6B6B';
  ctx.fillRect(x1 - 1, 0, 3, h);
  ctx.fillRect(x2 - 1, 0, 3, h);
}

// Standard createObjectURL with a tracker that revokes all URLs on teardown.
export function makeTracker(createUrlTracker) {
  const tracker = createUrlTracker();
  return tracker;
}
