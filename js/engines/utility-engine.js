import { createUrlTracker } from '../shared.js?v=12';

let qrPromise = null;
function getQrLib() {
  if (!qrPromise) {
    qrPromise = import('../vendor/qrcode.esm.js').then((m) => m.default || m);
  }
  return qrPromise;
}

function modeForUtil(id) {
  if (id.includes('qr')) return 'qr';
  if (id.includes('timestamp') || id.includes('epoch') || id.includes('unix')) return 'timestamp';
  if (id.includes('base') || id.includes('hex') || id.includes('binary')) return 'base';
  if (id.includes('temp')) return 'temp';
  if (id.includes('bmi')) return 'bmi';
  if (id.includes('loan') || id.includes('mortgage')) return 'loan';
  if (id.includes('percent') || id.includes('discount')) return 'percent';
  if (id.includes('aspect')) return 'aspect';
  if (id.includes('tip') || id.includes('split')) return 'tip';
  if (id.includes('random') || id.includes('dice')) return 'rng';
  if (id.includes('stat') || id.includes('average')) return 'stats';
  if (id.includes('byte') || id.includes('size')) return 'bytes';
  if (id.includes('weight') || id.includes('mass')) return 'weight';
  if (id.includes('length') || id.includes('distance')) return 'length';
  return 'pxrem';
}

export function render(tool, init) {
  const mode = modeForUtil(tool.id);
  if (mode === 'qr') {
    const val = typeof init === 'string' && init.trim() ? init.trim() : (tool.id === 'wifi-qr' ? 'WIFI:T:WPA;S:MyNetwork;P:MyPassword;;' : 'https://toolkraft.app');
    return `
      <label class="field-label">Text, URL, or Wi-Fi String</label>
      <input id="utIn" class="input" value="${val.replace(/"/g, '&quot;')}" />
      <div class="row-2">
        <div>
          <label class="field-label">Error Correction</label>
          <select id="utEc" class="input"><option value="L">L (7%)</option><option value="M" selected>M (15%)</option><option value="Q">Q (25%)</option><option value="H">H (30%)</option></select>
        </div>
        <div>
          <label class="field-label">Colors (FG / BG)</label>
          <div class="modal-actions">
            <input id="utFg" type="color" value="#000000" class="color-well" />
            <input id="utBg" type="color" value="#FFFFFF" class="color-well" />
          </div>
        </div>
      </div>
      <div id="utQrStatus" class="status-line"></div>
      <div class="preview-box" style="display:flex;justify-content:center;background:#fff;">
        <canvas id="utQrCanvas"></canvas>
      </div>
      <div class="modal-actions">
        <a id="utDlPng" class="btn btn-yellow" download="qrcode.png">Download PNG</a>
        <a id="utDlSvg" class="btn btn-white" download="qrcode.svg">Download SVG</a>
        <button type="button" id="utCopy" class="btn btn-lavender">Copy SVG</button>
      </div>
    `;
  }
  if (mode === 'timestamp') {
    return `
      <div class="modal-actions">
        <input id="utIn" type="number" class="input" style="max-width:220px;" />
        <button type="button" id="utNow" class="btn btn-yellow">Now</button>
      </div>
      <div id="utOut" class="preview-box"></div>
    `;
  }
  if (mode === 'base') {
    return `
      <div class="row-2">
        <div><label class="field-label">Decimal (10)</label><input id="ut10" class="input" value="255" /></div>
        <div><label class="field-label">Hex (16)</label><input id="ut16" class="input" value="FF" /></div>
        <div><label class="field-label">Binary (2)</label><input id="ut2" class="input" value="11111111" /></div>
        <div><label class="field-label">Octal (8)</label><input id="ut8" class="input" value="377" /></div>
      </div>
    `;
  }
  if (mode === 'temp') {
    return `
      <div class="row-2">
        <div><label class="field-label">Celsius (°C)</label><input id="utC" type="number" value="25" class="input" /></div>
        <div><label class="field-label">Fahrenheit (°F)</label><input id="utF" type="number" value="77" class="input" /></div>
        <div><label class="field-label">Kelvin (K)</label><input id="utK" type="number" value="298.15" class="input" /></div>
      </div>
    `;
  }
  if (mode === 'bmi') {
    return `
      <div class="row-2">
        <div><label class="field-label">Weight (kg)</label><input id="utW" type="number" value="70" class="input" /></div>
        <div><label class="field-label">Height (cm)</label><input id="utH" type="number" value="175" class="input" /></div>
      </div>
      <div id="utOut" class="stat-grid"></div>
    `;
  }
  if (mode === 'loan') {
    return `
      <div class="row-2">
        <div><label class="field-label">Principal ($)</label><input id="utP" type="number" value="25000" class="input" /></div>
        <div><label class="field-label">Annual Rate (%)</label><input id="utR" type="number" step="0.1" value="6.5" class="input" /></div>
        <div><label class="field-label">Months</label><input id="utM" type="number" value="60" class="input" /></div>
      </div>
      <div id="utOut" class="stat-grid"></div>
    `;
  }
  if (mode === 'percent' || mode === 'tip') {
    return `
      <div class="row-2">
        <div><label class="field-label">Amount / Value</label><input id="utA" type="number" value="200" class="input" /></div>
        <div><label class="field-label">Rate (%)</label><input id="utB" type="number" value="15" class="input" /></div>
      </div>
      <div id="utOut" class="stat-grid"></div>
    `;
  }
  if (mode === 'rng') {
    return `
      <div class="row-2">
        <div><label class="field-label">Min</label><input id="utMin" type="number" value="1" class="input" /></div>
        <div><label class="field-label">Max</label><input id="utMax" type="number" value="100" class="input" /></div>
      </div>
      <div class="modal-actions"><button type="button" id="utGo" class="btn btn-yellow">Generate</button></div>
      <input id="utOut" class="input" readonly />
    `;
  }
  return `
    <div class="row-2">
      <div><label class="field-label">Value</label><input id="utV" type="number" value="${mode === 'bytes' ? 1024 : 24}" class="input" /></div>
      <div><label class="field-label">Unit</label><select id="utU" class="input">
        ${mode === 'bytes' ? '<option value="1">Bytes</option><option value="1024">KB</option><option value="1048576" selected>MB</option><option value="1073741824">GB</option>' :
          mode === 'weight' ? '<option value="1">g</option><option value="1000" selected>kg</option><option value="453.592">lb</option><option value="28.3495">oz</option>' :
          mode === 'length' ? '<option value="1" selected>m</option><option value="0.01">cm</option><option value="1000">km</option><option value="0.3048">ft</option><option value="1609.344">mi</option>' :
          '<option value="1" selected>px</option><option value="16">rem (base 16)</option><option value="1.3333">pt</option>'}
      </select></div>
    </div>
    <div id="utOut" class="stat-grid"></div>
  `;
}

export function mount(el, tool, { copyText, escapeHtml }) {
  const mode = modeForUtil(tool.id);
  if (mode === 'qr') {
    const inp = el.querySelector('#utIn');
    const ec = el.querySelector('#utEc');
    const fg = el.querySelector('#utFg');
    const bg = el.querySelector('#utBg');
    const canvas = el.querySelector('#utQrCanvas');
    const statusEl = el.querySelector('#utQrStatus');
    const dlPng = el.querySelector('#utDlPng');
    const dlSvg = el.querySelector('#utDlSvg');
    const svgTracker = createUrlTracker();
    let svgStr = '';
    const draw = async () => {
      const text = inp.value || ' ';
      statusEl.innerHTML = '<span class="tag">Loading QR encoder...</span>';
      try {
        const QRCode = await getQrLib();
        const opts = {
          errorCorrectionLevel: ec.value,
          margin: 2,
          width: 240,
          color: { dark: fg.value, light: bg.value }
        };
        await QRCode.toCanvas(canvas, text, opts);
        dlPng.href = canvas.toDataURL('image/png');
        svgStr = await QRCode.toString(text, { ...opts, type: 'svg' });
        dlSvg.href = svgTracker.track(new Blob([svgStr], { type: 'image/svg+xml' }));
        statusEl.innerHTML = '<span class="badge-pass">QR READY</span>';
      } catch (err) {
        statusEl.innerHTML = `<span class="badge-fail">QR encoder unavailable: ${escapeHtml(err.message)}</span>`;
      }
    };
    [inp, ec, fg, bg].forEach((n) => n.addEventListener('input', draw));
    el.querySelector('#utCopy').onclick = () => copyText(svgStr);
    draw();
    return;
  }
  if (mode === 'timestamp') {
    const inp = el.querySelector('#utIn'), out = el.querySelector('#utOut');
    const run = () => {
      const n = parseInt(inp.value, 10); if (Number.isNaN(n)) return;
      const d = new Date(String(n).length <= 11 ? n * 1000 : n);
      out.innerHTML = `<strong>ISO:</strong> ${d.toISOString()}<br/><strong>Local:</strong> ${d.toLocaleString()}`;
    };
    el.querySelector('#utNow').onclick = () => { inp.value = Math.floor(Date.now() / 1000); run(); };
    inp.oninput = run; el.querySelector('#utNow').click(); return;
  }
  if (mode === 'base') {
    const fs = [[el.querySelector('#ut10'),10],[el.querySelector('#ut16'),16],[el.querySelector('#ut2'),2],[el.querySelector('#ut8'),8]];
    fs.forEach(([i, r]) => { i.oninput = () => { const n = parseInt(i.value, r); if (!Number.isNaN(n)) fs.forEach(([o, r2]) => { if (o !== i) o.value = n.toString(r2).toUpperCase(); }); }; });
    return;
  }
  if (mode === 'temp') {
    const c = el.querySelector('#utC'), f = el.querySelector('#utF'), k = el.querySelector('#utK');
    c.oninput = () => { const v = +c.value; f.value = +(v * 9 / 5 + 32).toFixed(2); k.value = +(v + 273.15).toFixed(2); };
    f.oninput = () => { const v = (+f.value - 32) * 5 / 9; c.value = +v.toFixed(2); k.value = +(v + 273.15).toFixed(2); };
    k.oninput = () => { const v = +k.value - 273.15; c.value = +v.toFixed(2); f.value = +(v * 9 / 5 + 32).toFixed(2); };
    return;
  }
  if (mode === 'bmi') {
    const w = el.querySelector('#utW'), h = el.querySelector('#utH'), out = el.querySelector('#utOut');
    const run = () => { const bmi = (+w.value || 0) / (((+h.value || 1) / 100) ** 2); out.innerHTML = `<div class="stat-box"><span>BMI</span><strong>${bmi.toFixed(1)}</strong></div>`; };
    w.oninput = h.oninput = run; run(); return;
  }
  if (mode === 'loan') {
    const p = el.querySelector('#utP'), r = el.querySelector('#utR'), m = el.querySelector('#utM'), out = el.querySelector('#utOut');
    const run = () => {
      const P = +p.value || 0, i = (+r.value || 0) / 1200, n = Math.max(1, +m.value || 1);
      const pmt = i === 0 ? P / n : (P * i) / (1 - (1 + i) ** -n);
      out.innerHTML = `<div class="stat-box"><span>Monthly</span><strong>$${pmt.toFixed(2)}</strong></div><div class="stat-box"><span>Total Paid</span><strong>$${(pmt * n).toFixed(2)}</strong></div>`;
    };
    p.oninput = r.oninput = m.oninput = run; run(); return;
  }
  if (mode === 'percent' || mode === 'tip') {
    const a = el.querySelector('#utA'), b = el.querySelector('#utB'), out = el.querySelector('#utOut');
    const run = () => {
      const A = +a.value || 0, B = +b.value || 0, p = A * (B / 100);
      out.innerHTML = `<div class="stat-box"><span>${B}%</span><strong>${p.toFixed(2)}</strong></div><div class="stat-box"><span>Total (+)</span><strong>${(A + p).toFixed(2)}</strong></div><div class="stat-box"><span>Net (-)</span><strong>${(A - p).toFixed(2)}</strong></div>`;
    };
    a.oninput = b.oninput = run; run(); return;
  }
  if (mode === 'rng') {
    const lo = el.querySelector('#utMin'), hi = el.querySelector('#utMax'), out = el.querySelector('#utOut');
    const go = () => {
      const a = +lo.value || 0, b = Math.max(a, +hi.value || 100), buf = new Uint32Array(5);
      crypto.getRandomValues(buf);
      out.value = Array.from(buf, (v) => a + (v % (b - a + 1))).join(', ');
    };
    el.querySelector('#utGo').onclick = go; go(); return;
  }
  const v = el.querySelector('#utV'), u = el.querySelector('#utU'), out = el.querySelector('#utOut');
  const opts = [...u.options].map((o) => [o.textContent, parseFloat(o.value)]);
  const run = () => {
    const base = (parseFloat(v.value) || 0) * parseFloat(u.value);
    out.innerHTML = opts.map(([label, factor]) => `<div class="stat-box"><span>${label}</span><strong>${+(base / factor).toFixed(4)}</strong></div>`).join('');
  };
  v.oninput = u.onchange = run; run();
}
