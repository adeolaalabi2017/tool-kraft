import { createUrlTracker } from '../shared.js?v=12';

function loadImg(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => { URL.revokeObjectURL(url); resolve({ img }); };
    img.onerror = (err) => { URL.revokeObjectURL(url); reject(err); };
    img.src = url;
  });
}

function isInteractiveStudio(id) {
  return ['photo-editor', 'screenshot-studio', 'image-redact', 'image-pixelate', 'image-crop'].includes(id);
}

function detectDefaults(id) {
  let fmt = 'image/png';
  if (id.includes('jpg') && !id.startsWith('jpg-to')) fmt = 'image/jpeg';
  else if (id.includes('to-jpg') || id.includes('compress')) fmt = 'image/jpeg';
  else if (id.includes('webp') && !id.startsWith('webp-to')) fmt = 'image/webp';
  else if (id.includes('optimizer')) fmt = 'image/webp';

  let effect = 'none';
  if (id.includes('grayscale')) effect = 'grayscale';
  else if (id.includes('sepia')) effect = 'sepia';
  else if (id.includes('invert') || id.includes('solarize')) effect = 'invert';
  else if (id.includes('blur')) effect = 'blur';
  else if (id.includes('pixelate') || id.includes('pixel-art')) effect = 'pixelate';
  else if (id.includes('threshold')) effect = 'threshold';
  else if (id.includes('posterize')) effect = 'posterize';
  else if (id.includes('vignette')) effect = 'vignette';
  else if (id.includes('hue')) effect = 'hue';
  else if (id.includes('duotone')) effect = 'duotone';
  else if (id.includes('sketch') || id.includes('edge')) effect = 'edge';

  let frame = 'none';
  if (id.includes('circle')) frame = 'circle';
  else if (id.includes('rounded')) frame = 'rounded';
  else if (id.includes('browser-mockup')) frame = 'browser';
  else if (id.includes('macos')) frame = 'macos';
  else if (id.includes('windows')) frame = 'windows';
  else if (id.includes('border') || id.includes('screenshot-studio')) frame = 'frame';

  return { fmt, effect, frame };
}

function renderStudio(tool) {
  const defaultTool = tool.id.includes('crop') ? 'crop' : (tool.id.includes('redact') || tool.id.includes('pixelate')) ? 'blur' : 'draw';
  const defaultBg = tool.id === 'screenshot-studio' ? 'sunset' : 'none';
  return `
    <div class="modal-actions">
      <input id="stFile" type="file" accept="image/*" class="input" style="flex:1;" />
      <button type="button" id="stDemo" class="btn btn-yellow">Load Demo Screenshot</button>
    </div>
    <div class="studio-toolbar">
      <button type="button" class="btn ${defaultTool === 'crop' ? 'btn-yellow' : 'btn-white'}" data-st-tool="crop">CROP BOX</button>
      <button type="button" class="btn ${defaultTool === 'draw' ? 'btn-yellow' : 'btn-white'}" data-st-tool="draw">DRAW BRUSH</button>
      <button type="button" class="btn ${defaultTool === 'blur' ? 'btn-yellow' : 'btn-white'}" data-st-tool="blur">BLUR / REDACT</button>
      <input id="stColor" type="color" value="#FF6B6B" class="color-well" title="Brush color" />
      <label class="chk-label">Size <input id="stSize" type="range" min="4" max="36" value="10" style="width:75px;" /></label>
      <button type="button" id="stApplyCrop" class="btn btn-coral hidden">Apply Crop</button>
      <button type="button" id="stReset" class="btn btn-white">Reset</button>
    </div>
    <div class="row-2">
      <div>
        <label class="field-label">Social Background Preset</label>
        <select id="stBg" class="input">
          <option value="none" ${defaultBg === 'none' ? 'selected' : ''}>None (Transparent / Raw)</option>
          <option value="yellow">Neo Yellow (#FFE135)</option>
          <option value="sunset" ${defaultBg === 'sunset' ? 'selected' : ''}>Sunset Gradient</option>
          <option value="ocean">Ocean Teal Gradient</option>
          <option value="lavender">Cyber Lavender</option>
          <option value="slate">Dark Slate</option>
        </select>
      </div>
      <div>
        <label class="field-label">Frame Padding: <span id="stPadV">${tool.id === 'screenshot-studio' ? 40 : 0}</span>px</label>
        <input id="stPad" type="range" min="0" max="80" step="4" value="${tool.id === 'screenshot-studio' ? 40 : 0}" class="input" />
      </div>
    </div>
    <div class="studio-canvas-wrap">
      <canvas id="stCanvas" width="640" height="360"></canvas>
    </div>
    <div id="stOut" class="preview-box">Upload an image or click <strong>Load Demo Screenshot</strong> to crop, draw, blur/redact, and frame.</div>
  `;
}

function mountStudio(el, tool, init) {
  const fIn = el.querySelector('#stFile');
  const demoBtn = el.querySelector('#stDemo');
  const canvas = el.querySelector('#stCanvas');
  const ctx = canvas.getContext('2d');
  const bgSel = el.querySelector('#stBg');
  const padIn = el.querySelector('#stPad');
  const padV = el.querySelector('#stPadV');
  const colorIn = el.querySelector('#stColor');
  const sizeIn = el.querySelector('#stSize');
  const applyCropBtn = el.querySelector('#stApplyCrop');
  const out = el.querySelector('#stOut');

  const studioTracker = createUrlTracker();
  let activeMode = tool.id.includes('crop') ? 'crop' : (tool.id.includes('redact') || tool.id.includes('pixelate')) ? 'blur' : 'draw';
  let workCanvas = document.createElement('canvas');
  let origCanvas = document.createElement('canvas');
  let hasImage = false;
  let drawing = false;
  let cropRect = null;
  let cropStart = null;

  const paintBackground = (targetCtx, w, h, preset) => {
    if (preset === 'none') return;
    if (preset === 'yellow') { targetCtx.fillStyle = '#FFE135'; }
    else if (preset === 'slate') { targetCtx.fillStyle = '#1e293b'; }
    else if (preset === 'lavender') { targetCtx.fillStyle = '#D4B3FF'; }
    else if (preset === 'sunset') {
      const g = targetCtx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#FFE135'); g.addColorStop(1, '#FF6B6B');
      targetCtx.fillStyle = g;
    } else if (preset === 'ocean') {
      const g = targetCtx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#00A8B5'); g.addColorStop(1, '#3b82f6');
      targetCtx.fillStyle = g;
    }
    targetCtx.fillRect(0, 0, w, h);
  };

  const renderComposite = () => {
    if (!hasImage) return;
    const pad = bgSel.value === 'none' ? 0 : parseInt(padIn.value, 10) || 0;
    padV.textContent = pad;
    canvas.width = workCanvas.width + pad * 2;
    canvas.height = workCanvas.height + pad * 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    paintBackground(ctx, canvas.width, canvas.height, bgSel.value);

    ctx.save();
    if (pad > 0) {
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 10;
    }
    ctx.drawImage(workCanvas, pad, pad);
    ctx.restore();

    if (cropRect && activeMode === 'crop') {
      ctx.save();
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(pad + cropRect.x, pad + cropRect.y, cropRect.w, cropRect.h);
      ctx.strokeStyle = '#FFE135';
      ctx.lineDashOffset = 5;
      ctx.strokeRect(pad + cropRect.x, pad + cropRect.y, cropRect.w, cropRect.h);
      ctx.restore();
    }

    canvas.toBlob((blob) => {
      if (!blob) return;
      out.innerHTML = `Ready: <strong>${canvas.width}×${canvas.height}</strong> · ${(blob.size / 1024).toFixed(1)} KB <a href="${studioTracker.track(blob)}" download="${tool.id}.png" class="btn btn-yellow" style="margin-left:8px;">Download PNG</a>`;
    }, 'image/png');
  };

  const loadSourceCanvas = (srcCanvas) => {
    origCanvas.width = workCanvas.width = srcCanvas.width;
    origCanvas.height = workCanvas.height = srcCanvas.height;
    origCanvas.getContext('2d').drawImage(srcCanvas, 0, 0);
    workCanvas.getContext('2d').drawImage(srcCanvas, 0, 0);
    hasImage = true;
    cropRect = null;
    applyCropBtn.classList.add('hidden');
    renderComposite();
  };

  const loadDemo = () => {
    const c = document.createElement('canvas');
    c.width = 640; c.height = 360;
    const g = c.getContext('2d');
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, 640, 360);
    g.fillStyle = '#FFE135'; g.fillRect(0, 0, 640, 56);
    g.strokeStyle = '#000'; g.lineWidth = 4; g.strokeRect(2, 2, 636, 356);
    g.fillStyle = '#000'; g.font = '900 22px Inter, sans-serif';
    g.fillText('TOOL KRAFT STUDIO', 24, 36);
    g.fillStyle = '#f4f4f0'; g.fillRect(28, 84, 584, 240);
    g.strokeRect(28, 84, 584, 240);
    g.fillStyle = '#000'; g.font = '700 18px monospace';
    g.fillText('Drag to crop, draw annotations, or blur sensitive data!', 48, 160);
    g.fillStyle = '#FF6B6B'; g.fillRect(48, 200, 220, 44); g.strokeRect(48, 200, 220, 44);
    g.fillStyle = '#000'; g.fillText('API_KEY = sk_demo_99', 60, 228);
    loadSourceCanvas(c);
  };

  const canvasCoords = (e) => {
    const rect = canvas.getBoundingClientRect();
    const pad = bgSel.value === 'none' ? 0 : parseInt(padIn.value, 10) || 0;
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width - pad;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height - pad;
    return { x: Math.max(0, Math.min(workCanvas.width, x)), y: Math.max(0, Math.min(workCanvas.height, y)) };
  };

  const pixelateAt = (x, y, sz) => {
    const wCtx = workCanvas.getContext('2d');
    const bx = Math.max(0, Math.floor(x - sz));
    const by = Math.max(0, Math.floor(y - sz));
    const bw = Math.min(workCanvas.width - bx, sz * 2);
    const bh = Math.min(workCanvas.height - by, sz * 2);
    if (bw <= 0 || bh <= 0) return;
    const d = wCtx.getImageData(bx, by, bw, bh);
    let r = 0, g = 0, b = 0, count = 0;
    for (let i = 0; i < d.data.length; i += 4) {
      r += d.data[i]; g += d.data[i + 1]; b += d.data[i + 2]; count++;
    }
    wCtx.fillStyle = `rgb(${Math.round(r / count)},${Math.round(g / count)},${Math.round(b / count)})`;
    wCtx.fillRect(bx, by, bw, bh);
  };

  canvas.addEventListener('pointerdown', (e) => {
    if (!hasImage) return;
    drawing = true;
    const pt = canvasCoords(e);
    if (activeMode === 'crop') {
      cropStart = pt;
      cropRect = { x: pt.x, y: pt.y, w: 0, h: 0 };
    } else if (activeMode === 'draw') {
      const wCtx = workCanvas.getContext('2d');
      wCtx.beginPath(); wCtx.moveTo(pt.x, pt.y);
      wCtx.strokeStyle = colorIn.value; wCtx.lineWidth = parseInt(sizeIn.value, 10); wCtx.lineCap = 'round';
    } else if (activeMode === 'blur') {
      pixelateAt(pt.x, pt.y, parseInt(sizeIn.value, 10) + 6);
      renderComposite();
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing || !hasImage) return;
    const pt = canvasCoords(e);
    if (activeMode === 'crop' && cropStart) {
      cropRect = {
        x: Math.min(cropStart.x, pt.x),
        y: Math.min(cropStart.y, pt.y),
        w: Math.abs(pt.x - cropStart.x),
        h: Math.abs(pt.y - cropStart.y)
      };
      renderComposite();
    } else if (activeMode === 'draw') {
      const wCtx = workCanvas.getContext('2d');
      wCtx.lineTo(pt.x, pt.y); wCtx.stroke();
      renderComposite();
    } else if (activeMode === 'blur') {
      pixelateAt(pt.x, pt.y, parseInt(sizeIn.value, 10) + 6);
      renderComposite();
    }
  });

  const onPointerUp = () => {
    if (!document.contains(canvas)) {
      window.removeEventListener('pointerup', onPointerUp);
      return;
    }
    if (!drawing) return;
    drawing = false;
    if (activeMode === 'crop' && cropRect && cropRect.w > 10 && cropRect.h > 10) {
      applyCropBtn.classList.remove('hidden');
    }
  };
  window.addEventListener('pointerup', onPointerUp);

  applyCropBtn.onclick = () => {
    if (!cropRect || cropRect.w < 5 || cropRect.h < 5) return;
    const c = document.createElement('canvas');
    c.width = Math.round(cropRect.w); c.height = Math.round(cropRect.h);
    c.getContext('2d').drawImage(workCanvas, cropRect.x, cropRect.y, cropRect.w, cropRect.h, 0, 0, c.width, c.height);
    workCanvas = c;
    cropRect = null;
    applyCropBtn.classList.add('hidden');
    renderComposite();
  };

  el.querySelectorAll('[data-st-tool]').forEach((btn) => {
    btn.onclick = () => {
      activeMode = btn.dataset.stTool;
      el.querySelectorAll('[data-st-tool]').forEach((b) => {
        b.classList.toggle('btn-yellow', b === btn);
        b.classList.toggle('btn-white', b !== btn);
      });
      if (activeMode !== 'crop') { cropRect = null; applyCropBtn.classList.add('hidden'); renderComposite(); }
    };
  });

  el.querySelector('#stReset').onclick = () => { if (hasImage) loadSourceCanvas(origCanvas); };
  demoBtn.onclick = loadDemo;
  bgSel.onchange = padIn.oninput = renderComposite;

  fIn.onchange = async () => {
    const f = fIn.files[0];
    if (!f) return;
    const { img } = await loadImg(f);
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    c.getContext('2d').drawImage(img, 0, 0);
    loadSourceCanvas(c);
  };

  if (init instanceof File) {
    loadImg(init).then(({ img }) => {
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      c.getContext('2d').drawImage(img, 0, 0);
      loadSourceCanvas(c);
    });
  }
}

export function render(tool) {
  if (isInteractiveStudio(tool.id)) return renderStudio(tool);
  const { fmt, effect, frame } = detectDefaults(tool.id);
  const isMeta = tool.id.includes('metadata') || tool.id.includes('dimensions') || tool.id.includes('extractor') || tool.id.includes('palette');
  return `
    <label class="field-label">Upload Image(s) (100% Local)</label>
    <input id="imFiles" type="file" accept="image/*" ${tool.id.includes('batch') || tool.id.includes('combine') || tool.id.includes('stitch') || tool.id.includes('contact') ? 'multiple' : ''} class="input" />
    <div class="row-2">
      <div>
        <label class="field-label">Output Format</label>
        <select id="imFmt" class="input">
          <option value="image/png" ${fmt === 'image/png' ? 'selected' : ''}>PNG</option>
          <option value="image/jpeg" ${fmt === 'image/jpeg' ? 'selected' : ''}>JPEG</option>
          <option value="image/webp" ${fmt === 'image/webp' ? 'selected' : ''}>WebP</option>
        </select>
      </div>
      <div>
        <label class="field-label">Quality: <span id="imQv">0.85</span></label>
        <input id="imQual" type="range" min="0.1" max="1" step="0.05" value="0.85" class="input" />
      </div>
    </div>
    <div class="row-2">
      <div>
        <label class="field-label">Effect / Filter</label>
        <select id="imEff" class="input">
          <option value="none" ${effect === 'none' ? 'selected' : ''}>None</option>
          <option value="grayscale" ${effect === 'grayscale' ? 'selected' : ''}>Grayscale</option>
          <option value="sepia" ${effect === 'sepia' ? 'selected' : ''}>Sepia</option>
          <option value="invert" ${effect === 'invert' ? 'selected' : ''}>Invert / Negative</option>
          <option value="blur" ${effect === 'blur' ? 'selected' : ''}>Blur</option>
          <option value="hue" ${effect === 'hue' ? 'selected' : ''}>Hue Rotate (90deg)</option>
          <option value="pixelate" ${effect === 'pixelate' ? 'selected' : ''}>Pixelate</option>
          <option value="threshold" ${effect === 'threshold' ? 'selected' : ''}>B&amp;W Threshold</option>
          <option value="posterize" ${effect === 'posterize' ? 'selected' : ''}>Posterize</option>
          <option value="duotone" ${effect === 'duotone' ? 'selected' : ''}>Duotone (Yellow/Ink)</option>
          <option value="vignette" ${effect === 'vignette' ? 'selected' : ''}>Vignette</option>
          <option value="edge" ${effect === 'edge' ? 'selected' : ''}>Edge Sketch</option>
        </select>
      </div>
      <div>
        <label class="field-label">Frame / Crop</label>
        <select id="imFrm" class="input">
          <option value="none" ${frame === 'none' ? 'selected' : ''}>None</option>
          <option value="circle" ${frame === 'circle' ? 'selected' : ''}>Circle Crop</option>
          <option value="rounded" ${frame === 'rounded' ? 'selected' : ''}>Rounded Corners</option>
          <option value="frame" ${frame === 'frame' ? 'selected' : ''}>Neo-Brutalist Frame</option>
          <option value="browser" ${frame === 'browser' ? 'selected' : ''}>Browser Mockup</option>
          <option value="macos" ${frame === 'macos' ? 'selected' : ''}>macOS Window</option>
          <option value="windows" ${frame === 'windows' ? 'selected' : ''}>Windows Frame</option>
        </select>
      </div>
    </div>
    <div class="row-2">
      <div><label class="field-label">Width (0 = auto)</label><input id="imW" type="number" value="0" min="0" class="input" /></div>
      <div><label class="field-label">Rotate (°) / Watermark</label><div class="modal-actions"><input id="imRot" type="number" value="${tool.id.includes('rotate') ? 90 : 0}" step="90" class="input" style="width:90px;" /><input id="imWm" type="text" placeholder="Watermark text..." value="${tool.id.includes('watermark') ? 'TOOL KRAFT' : ''}" class="input" style="flex:1;" /></div></div>
    </div>
    <div id="imMeta" class="stat-grid ${isMeta ? '' : 'hidden'}"></div>
    <div id="imSwatches" class="swatch-grid hidden"></div>
    <canvas id="imCanvas" style="max-width:100%;max-height:240px;border:2px solid #000;border-radius:8px;display:none;margin:0 auto;"></canvas>
    <div id="imOut" class="preview-box">Choose or drop an image to process locally.</div>
  `;
}

export function mount(el, tool, { copyText }, init) {
  if (isInteractiveStudio(tool.id)) return mountStudio(el, tool, init);
  const fIn = el.querySelector('#imFiles');
  const fmt = el.querySelector('#imFmt');
  const qual = el.querySelector('#imQual');
  const qv = el.querySelector('#imQv');
  const eff = el.querySelector('#imEff');
  const frm = el.querySelector('#imFrm');
  const wIn = el.querySelector('#imW');
  const rotIn = el.querySelector('#imRot');
  const wmIn = el.querySelector('#imWm');
  const meta = el.querySelector('#imMeta');
  const swEl = el.querySelector('#imSwatches');
  const canvas = el.querySelector('#imCanvas');
  const out = el.querySelector('#imOut');

  const imgTracker = createUrlTracker();
  let files = init instanceof File ? [init] : [];

  const extractColors = (ctx, w, h) => {
    const data = ctx.getImageData(0, 0, Math.min(w, 80), Math.min(h, 80)).data;
    const buckets = {};
    for (let i = 0; i < data.length; i += 16) {
      const r = Math.round(data[i] / 32) * 32;
      const g = Math.round(data[i + 1] / 32) * 32;
      const b = Math.round(data[i + 2] / 32) * 32;
      const hex = '#' + [r, g, b].map((v) => Math.min(255, v).toString(16).padStart(2, '0')).join('').toUpperCase();
      buckets[hex] = (buckets[hex] || 0) + 1;
    }
    return Object.entries(buckets).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k]) => k);
  };

  const applyPixelEffect = (ctx, w, h, kind) => {
    if (kind === 'none') return;
    if (kind === 'pixelate') {
      const step = Math.max(4, Math.floor(Math.min(w, h) / 40));
      const tmp = document.createElement('canvas');
      tmp.width = Math.max(1, Math.floor(w / step));
      tmp.height = Math.max(1, Math.floor(h / step));
      tmp.getContext('2d').drawImage(canvas, 0, 0, tmp.width, tmp.height);
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(tmp, 0, 0, w, h);
      ctx.imageSmoothingEnabled = true;
      return;
    }
    if (kind === 'vignette') {
      const g = ctx.createRadialGradient(w / 2, h / 2, w * 0.2, w / 2, h / 2, Math.max(w, h) * 0.7);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(0,0,0,0.65)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      return;
    }
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    if (kind === 'threshold' || kind === 'posterize' || kind === 'duotone' || kind === 'edge') {
      for (let i = 0; i < d.length; i += 4) {
        const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        if (kind === 'threshold') {
          const v = lum > 128 ? 255 : 0;
          d[i] = d[i + 1] = d[i + 2] = v;
        } else if (kind === 'posterize') {
          d[i] = Math.round(d[i] / 64) * 64;
          d[i + 1] = Math.round(d[i + 1] / 64) * 64;
          d[i + 2] = Math.round(d[i + 2] / 64) * 64;
        } else if (kind === 'duotone') {
          const t = lum / 255;
          d[i] = Math.round(15 + t * 240);
          d[i + 1] = Math.round(15 + t * 210);
          d[i + 2] = Math.round(15 + t * 38);
        } else if (kind === 'edge') {
          const next = i + 4 < d.length ? (0.3 * d[i + 4] + 0.59 * d[i + 5] + 0.11 * d[i + 6]) : lum;
          const diff = 255 - Math.min(255, Math.abs(lum - next) * 4);
          d[i] = d[i + 1] = d[i + 2] = diff;
        }
      }
      ctx.putImageData(imgData, 0, 0);
    }
  };

  const run = async () => {
    qv.textContent = qual.value;
    if (!files.length) return;
    const file = files[0];
    const { img } = await loadImg(file);
    const rot = ((parseInt(rotIn.value, 10) || 0) % 360 + 360) % 360;
    const swap = rot === 90 || rot === 270;
    let tw = parseInt(wIn.value, 10) > 0 ? parseInt(wIn.value, 10) : img.width;
    let th = Math.round(tw * (img.height / img.width));
    if (swap) [tw, th] = [th, tw];

    const pad = frm.value === 'frame' ? 28 : (frm.value === 'browser' || frm.value === 'macos' || frm.value === 'windows' ? 36 : 0);
    canvas.width = tw + pad * 2;
    canvas.height = th + (frm.value === 'browser' || frm.value === 'macos' || frm.value === 'windows' ? pad * 2 + 24 : pad * 2);
    canvas.style.display = 'block';
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (pad > 0) {
      ctx.fillStyle = '#FFE135';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (frm.value !== 'frame') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(pad, pad, tw, th + 24);
        ctx.strokeStyle = '#000'; ctx.lineWidth = 3;
        ctx.strokeRect(pad, pad, tw, th + 24);
        ctx.fillStyle = '#000'; ctx.fillRect(pad, pad + 24, tw, 2);
        if (frm.value === 'macos') {
          ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, idx) => {
            ctx.fillStyle = c; ctx.beginPath(); ctx.arc(pad + 14 + idx * 14, pad + 12, 4.5, 0, Math.PI * 2); ctx.fill();
          });
        }
      }
    }

    const dx = pad;
    const dy = (frm.value === 'browser' || frm.value === 'macos' || frm.value === 'windows') ? pad + 24 : pad;
    ctx.save();
    if (frm.value === 'circle') {
      ctx.beginPath(); ctx.arc(dx + tw / 2, dy + th / 2, Math.min(tw, th) / 2, 0, Math.PI * 2); ctx.clip();
    } else if (frm.value === 'rounded') {
      ctx.beginPath(); ctx.roundRect(dx, dy, tw, th, 28); ctx.clip();
    }

    const cssFilter = { grayscale: 'grayscale(100%)', sepia: 'sepia(100%)', invert: 'invert(100%)', blur: 'blur(4px)', hue: 'hue-rotate(90deg)' }[eff.value] || 'none';
    ctx.filter = cssFilter;
    ctx.translate(dx + tw / 2, dy + th / 2);
    ctx.rotate((rot * Math.PI) / 180);
    ctx.drawImage(img, swap ? -th / 2 : -tw / 2, swap ? -tw / 2 : -th / 2, swap ? th : tw, swap ? tw : th);
    ctx.restore();

    applyPixelEffect(ctx, canvas.width, canvas.height, eff.value);

    if (wmIn.value.trim()) {
      ctx.save();
      ctx.font = `900 ${Math.max(18, Math.round(tw / 16))}px Inter, sans-serif`;
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.strokeStyle = 'rgba(0,0,0,0.65)';
      ctx.lineWidth = 3;
      ctx.textAlign = 'center';
      ctx.strokeText(wmIn.value, canvas.width / 2, canvas.height - 24);
      ctx.fillText(wmIn.value, canvas.width / 2, canvas.height - 24);
      ctx.restore();
    }

    meta.classList.remove('hidden');
    meta.innerHTML = `
      <div class="stat-box"><span>Dimensions</span><strong>${img.width}×${img.height}</strong></div>
      <div class="stat-box"><span>Megapixels</span><strong>${((img.width * img.height) / 1e6).toFixed(2)} MP</strong></div>
      <div class="stat-box"><span>Original</span><strong>${(file.size / 1024).toFixed(1)} KB</strong></div>
    `;

    const swatches = extractColors(ctx, canvas.width, canvas.height);
    swEl.classList.remove('hidden');
    swEl.innerHTML = swatches.map((s) => `<button type="button" class="swatch" data-hex="${s}" style="background:${s};"><span>${s}</span></button>`).join('');
    swEl.onclick = (e) => { const b = e.target.closest('.swatch'); if (b) copyText(b.dataset.hex); };

    const outType = (frm.value === 'circle' || frm.value === 'rounded') ? 'image/png' : fmt.value;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const ext = outType.split('/')[1];
      out.innerHTML = `Ready: <strong>${canvas.width}×${canvas.height}</strong> · ${(blob.size / 1024).toFixed(1)} KB <a href="${imgTracker.track(blob)}" download="${tool.id}.${ext}" class="btn btn-yellow" style="margin-left:8px;">Download .${ext}</a>`;
    }, outType, parseFloat(qual.value));
  };

  fIn.onchange = () => { files = [...fIn.files]; run(); };
  [fmt, qual, eff, frm, wIn, rotIn, wmIn].forEach((n) => n.addEventListener('input', run));
  if (files.length) run();
}
