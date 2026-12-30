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
  const custom = UT[tool.id];
  if (custom && custom.r) return custom.r(tool, init);
  const mode = modeForUtil(tool.id);
  if (mode === 'qr') {
    const val = typeof init === 'string' && init.trim() ? init.trim() : (tool.id === 'wifi-qr' ? 'WIFI:T:WPA;S:MyNetwork;P:MyPassword;;' : 'https://toolkraft.cc');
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
  const custom = UT[tool.id];
  if (custom && custom.m) return custom.m(el, tool, { copyText, escapeHtml });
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

/* ==========================================================================
   Per-tool implementations for ids that previously fell through the keyword
   dispatch to a wrong generic UI. Checked before the legacy mode dispatch.
   ========================================================================== */
const numField = (id, label, val = '0', step = 'any') =>
  `<div><label class="field-label">${label}</label><input id="${id}" type="number" value="${val}" step="${step}" class="input" /></div>`;
const txtField = (id, label, val = '', type = 'text') =>
  `<div><label class="field-label">${label}</label><input id="${id}" type="${type}" value="${String(val).replace(/"/g, '&quot;')}" class="input" /></div>`;
const selField = (id, label, opts, val) =>
  `<div><label class="field-label">${label}</label><select id="${id}" class="input">${opts.map(([v, l]) => `<option value="${v}" ${String(v) === String(val) ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`;
const areaField = (id, label, val = '') =>
  `<label class="field-label">${label}</label><textarea id="${id}" class="textarea">${String(val).replace(/</g, '&lt;')}</textarea>`;
const statOut = '<div id="utOut" class="stat-grid"></div>';
const boxes = (items) => items.map(([l, v]) => `<div class="stat-box"><span>${l}</span><strong>${v}</strong></div>`).join('');

function wireCalc(el, ids, calc) {
  const outEl = el.querySelector('#utOut');
  const upd = () => {
    const v = {};
    for (const i of ids) v[i] = el.querySelector('#' + i) ? el.querySelector('#' + i).value : '';
    let r;
    try { r = calc(v); } catch (e) { r = [['Error', e.message]]; }
    outEl.innerHTML = boxes(r);
  };
  ids.forEach((i) => { const n = el.querySelector('#' + i); if (n) n.addEventListener('input', upd); });
  upd();
}

const isPrimeNum = (n) => {
  if (!Number.isInteger(n) || n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let i = 3; i * i <= n; i += 2) if (n % i === 0) return false;
  return true;
};
const factorize = (n) => {
  const out = []; let m = n;
  for (let p = 2; p * p <= m; p++) { let c = 0; while (m % p === 0) { m /= p; c++; } if (c) out.push([p, c]); }
  if (m > 1) out.push([m, 1]);
  return out;
};
const nextPrimeNum = (n) => { let c = Math.max(1, Math.floor(n)) + 1; while (!isPrimeNum(c)) c++; return c; };

const UT = {};

UT['prime-checker'] = {
  r: () => `${numField('uN', 'Number to check', '97', '1')}${statOut}`,
  m: (el, tool, ctx) => wireCalc(el, ['uN'], (v) => {
    const n = Math.floor(Number(v.uN));
    if (!Number.isInteger(n) || Math.abs(n) > 1e15) return [['Enter an integer', 'up to 10^15']];
    const p = isPrimeNum(n);
    const fac = factorize(Math.abs(n) || 1);
    return [
      ['Is it prime?', p ? 'Yes — prime' : 'No'],
      ['Prime factors', (Math.abs(n) > 1 && !p) ? fac.map(([b, e]) => e > 1 ? `${b}^${e}` : String(b)).join(' × ') : (Math.abs(n) > 1 ? String(n) : '—')],
      ['Next prime', String(nextPrimeNum(n))]
    ];
  })
};

UT['compound-interest'] = {
  r: () => `${numField('uP', 'Principal ($)', '10000')}${numField('uR', 'Annual rate (%)', '7')}${numField('uT', 'Years', '10', '1')}${numField('uN', 'Compounds per year (12 = monthly)', '12', '1')}${numField('uC', 'Monthly contribution ($)', '0')}${statOut}`,
  m: (el) => wireCalc(el, ['uP', 'uR', 'uT', 'uN', 'uC'], (v) => {
    const P = +v.uP, r = (+v.uR) / 100, t = +v.uT, n = Math.max(1, +v.uN), c = +v.uC;
    if (!Number.isFinite(P)) return [['Principal', '—']];
    const periods = Math.round(t * n);
    let bal = P, contrib = 0;
    for (let i = 0; i < periods; i++) {
      bal *= 1 + r / n;
      if (n % 12 === 0 && c) { bal += c; contrib += c; }
      else if (c) { bal += c * (n / 12); contrib += c * (n / 12); }
    }
    const totalIn = P + contrib;
    return [['Final balance', '$' + bal.toFixed(2)], ['Total contributed', '$' + totalIn.toFixed(2)], ['Interest earned', '$' + (bal - totalIn).toFixed(2)], ['Growth ×', (totalIn ? (bal / totalIn) : 0).toFixed(2) + '×']];
  })
};

UT['cagr-calculator'] = {
  r: () => `${numField('uA', 'Beginning value', '10000')}${numField('uB', 'Ending value', '25000')}${numField('uY', 'Years', '5', '0.1')}${statOut}`,
  m: (el) => wireCalc(el, ['uA', 'uB', 'uY'], (v) => {
    const a = +v.uA, b = +v.uB, y = +v.uY;
    if (!(a > 0 && b > 0 && y > 0)) return [['CAGR', 'needs positive values']];
    const c = Math.pow(b / a, 1 / y) - 1;
    return [['CAGR', (c * 100).toFixed(2) + '%'], ['Total growth', ((b / a - 1) * 100).toFixed(1) + '%'], ['Doubling time', c > 0 ? (Math.log(2) / Math.log(1 + c)).toFixed(1) + ' yrs' : '—']];
  })
};

UT['emi-calculator'] = {
  r: () => `${numField('uP', 'Loan amount ($)', '25000')}${numField('uR', 'Annual rate (%)', '8.5')}${numField('uM', 'Months', '60', '1')}${statOut}`,
  m: (el) => wireCalc(el, ['uP', 'uR', 'uM'], (v) => {
    const P = +v.uP, r = (+v.uR) / 1200, n = Math.round(+v.uM);
    if (!(P > 0 && n > 0)) return [['EMI', '—']];
    const emi = r > 0 ? P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1) : P / n;
    return [['Monthly EMI', '$' + emi.toFixed(2)], ['Total payment', '$' + (emi * n).toFixed(2)], ['Total interest', '$' + (emi * n - P).toFixed(2)]];
  })
};

UT['simple-interest'] = {
  r: () => `${numField('uP', 'Principal ($)', '10000')}${numField('uR', 'Annual rate (%)', '5')}${numField('uT', 'Years', '3', '0.1')}${statOut}`,
  m: (el) => wireCalc(el, ['uP', 'uR', 'uT'], (v) => {
    const P = +v.uP, r = (+v.uR) / 100, t = +v.uT;
    const i = P * r * t;
    return [['Interest', '$' + i.toFixed(2)], ['Total amount', '$' + (P + i).toFixed(2)]];
  })
};

UT['sip-calculator'] = {
  r: () => `${numField('uM', 'Monthly investment ($)', '500')}${numField('uR', 'Expected annual return (%)', '12')}${numField('uY', 'Years', '10', '1')}${statOut}`,
  m: (el) => wireCalc(el, ['uM', 'uR', 'uY'], (v) => {
    const m = +v.uM, r = (+v.uR) / 1200, n = Math.round((+v.uY) * 12);
    if (!(m > 0)) return [['Invested', '—']];
    const fv = r > 0 ? m * (Math.pow(1 + r, n) - 1) / r * (1 + r) : m * n;
    return [['Future value', '$' + fv.toFixed(2)], ['Total invested', '$' + (m * n).toFixed(2)], ['Returns', '$' + (fv - m * n).toFixed(2)]];
  })
};

UT['inflation-calculator'] = {
  r: () => `${numField('uA', 'Amount today ($)', '1000')}${numField('uR', 'Inflation rate (%)', '3')}${numField('uY', 'Years', '10', '1')}${statOut}`,
  m: (el) => wireCalc(el, ['uA', 'uR', 'uY'], (v) => {
    const a = +v.uA, r = (+v.uR) / 100, y = +v.uY;
    const fut = a * Math.pow(1 + r, y);
    return [['Cost in ' + y + ' yrs', '$' + fut.toFixed(2)], ['Today\u2019s money needed', '$' + (a / Math.pow(1 + r, y)).toFixed(2)], ['Cumulative inflation', ((Math.pow(1 + r, y) - 1) * 100).toFixed(1) + '%']];
  })
};

UT['savings-goal'] = {
  r: () => `${numField('uG', 'Savings goal ($)', '20000')}${numField('uC', 'Already saved ($)', '2000')}${numField('uM', 'Monthly contribution ($)', '400')}${numField('uR', 'Annual return (%)', '4')}${statOut}`,
  m: (el) => wireCalc(el, ['uG', 'uC', 'uM', 'uR'], (v) => {
    const goal = +v.uG, cur = +v.uC, m = +v.uM, r = (+v.uR) / 1200;
    if (!(goal > cur && m > 0)) return [['Status', goal > cur ? 'Increase monthly contribution' : 'Goal reached!']];
    let bal = cur, months = 0;
    while (bal < goal && months < 1200) { bal = bal * (1 + r) + m; months++; }
    return [['Months needed', String(months)], ['Ready by', new Date(Date.now() + months * 2629800000).toISOString().slice(0, 10)], ['Total deposited', '$' + (cur + m * months).toFixed(0)]];
  })
};

UT['rule-of-72'] = {
  r: () => `${numField('uR', 'Annual growth rate (%)', '8')}${statOut}`,
  m: (el) => wireCalc(el, ['uR'], (v) => {
    const r = +v.uR;
    if (r <= 0) return [['Doubling time', 'rate must be positive']];
    return [['Rule of 72 estimate', (72 / r).toFixed(1) + ' years'], ['Exact (ln2/ln(1+r))', (Math.log(2) / Math.log(1 + r / 100)).toFixed(1) + ' years']];
  })
};

UT['unit-price'] = {
  r: () => `${numField('uP1', 'Option A — price ($)', '4.5')}${numField('uQ1', 'Option A — quantity', '500', '0.01')}${numField('uP2', 'Option B — price ($)', '9')}${numField('uQ2', 'Option B — quantity', '1200', '0.01')}${statOut}`,
  m: (el) => wireCalc(el, ['uP1', 'uQ1', 'uP2', 'uQ2'], (v) => {
    const a = +v.uP1 / +v.uQ1, b = +v.uP2 / +v.uQ2;
    if (!Number.isFinite(a) || !Number.isFinite(b)) return [['Unit price', 'quantity can\u2019t be 0']];
    return [['Option A per unit', '$' + a.toFixed(4)], ['Option B per unit', '$' + b.toFixed(4)], ['Better deal', a < b ? 'Option A (saves $' + (Math.abs(a - b)).toFixed(4) + '/unit)' : 'Option B (saves $' + Math.abs(a - b).toFixed(4) + '/unit)']];
  })
};

UT['vat-calculator'] = {
  r: () => `${numField('uA', 'Amount ($)', '100')}${numField('uR', 'VAT rate (%)', '20')}${selField('uM', 'Mode', [['add', 'Add VAT (net → gross)'], ['remove', 'Remove VAT (gross → net)']], 'add')}${statOut}`,
  m: (el) => wireCalc(el, ['uA', 'uR', 'uM'], (v) => {
    const a = +v.uA, r = (+v.uR) / 100, mode = v.uM;
    const net = mode === 'add' ? a : a / (1 + r);
    const vat = a - net;
    return [['Net (excl. VAT)', '$' + net.toFixed(2)], ['VAT @' + v.uR + '%', '$' + vat.toFixed(2)], ['Gross (incl. VAT)', '$' + (net + vat).toFixed(2)]];
  })
};

UT['gcd-lcm'] = {
  r: () => `${numField('uA', 'First integer', '12', '1')}${numField('uB', 'Second integer', '18', '1')}${statOut}`,
  m: (el) => wireCalc(el, ['uA', 'uB'], (v) => {
    let a = Math.abs(Math.floor(+v.uA)), b = Math.abs(Math.floor(+v.uB));
    if (!a || !b) return [['GCD / LCM', 'enter two positive integers']];
    const g = (x, y) => y ? g(y, x % y) : x;
    const d = g(a, b);
    return [['GCD', String(d)], ['LCM', String(a / d * b)], ['Ratio reduced', (a / d) + ' : ' + (b / d)]];
  })
};

UT['factorial-calculator'] = {
  r: () => `${numField('uN', 'n (0–170)', '10', '1')}${statOut}`,
  m: (el) => wireCalc(el, ['uN'], (v) => {
    const n = Math.floor(+v.uN);
    if (n < 0 || n > 170) return [['n!', 'supported range is 0–170']];
    let f = 1; for (let i = 2; i <= n; i++) f *= i;
    return [['n!', f.toLocaleString('en-US')], ['Digits', String(f.toString().length)], ['Scientific', f.toExponential(6)]];
  })
};

UT['exponent-calculator'] = {
  r: () => `${numField('uB', 'Base', '2')}${numField('uE', 'Exponent', '10', 'any')}${statOut}`,
  m: (el) => wireCalc(el, ['uB', 'uE'], (v) => {
    const b = +v.uB, e = +v.uE;
    const r = Math.pow(b, e);
    return [['Result', Number.isFinite(r) ? r.toLocaleString('en-US', { maximumFractionDigits: 8 }) : '—'], ['Scientific', Number.isFinite(r) ? r.toExponential(4) : '—']];
  })
};

UT['logarithm-calculator'] = {
  r: () => `${numField('uX', 'Value (x)', '100')}${numField('uB', 'Log base', '10')}${statOut}`,
  m: (el) => wireCalc(el, ['uX', 'uB'], (v) => {
    const x = +v.uX, b = +v.uB;
    if (!(x > 0 && b > 0 && b !== 1)) return [['log', 'needs x > 0 and base ≠ 1']];
    return [['log_' + v.b + '(x)', (Math.log(x) / Math.log(b)).toFixed(6)], ['ln(x)', Math.log(x).toFixed(6)], ['log10(x)', Math.log10(x).toFixed(6)]];
  })
};

UT['modulo-calculator'] = {
  r: () => `${numField('uA', 'Dividend (a)', '100', '1')}${numField('uB', 'Divisor (b)', '7', '1')}${statOut}`,
  m: (el) => wireCalc(el, ['uA', 'uB'], (v) => {
    const a = Math.floor(+v.uA), b = Math.floor(+v.uB);
    if (!b) return [['a mod b', 'divisor can\u2019t be 0']];
    return [['a mod b', String(((a % b) + b) % b)], ['Quotient', String(Math.floor(a / b))], ['Check', `${a} = ${b} × ${Math.floor(a / b)} + ${((a % b) + b) % b}`]];
  })
};

UT['quadratic-solver'] = {
  r: () => `${numField('uA', 'a (of ax² + bx + c)', '1')}${numField('uB', 'b', '-3')}${numField('uC', 'c', '2')}${statOut}`,
  m: (el) => wireCalc(el, ['uA', 'uB', 'uC'], (v) => {
    const a = +v.uA, b = +v.uB, c = +v.uC;
    if (!a) return [['x', 'a can\u2019t be 0 (that\u2019s linear: x = ' + (-c / b).toFixed(4) + ')']];
    const d = b * b - 4 * a * c;
    if (d >= 0) {
      const s = Math.sqrt(d);
      return [['Discriminant', d.toFixed(4)], ['Root 1', ((-b + s) / (2 * a)).toFixed(6)], ['Root 2', ((-b - s) / (2 * a)).toFixed(6)]];
    }
    const re = (-b / (2 * a)).toFixed(4), im = (Math.sqrt(-d) / (2 * a)).toFixed(4);
    return [['Discriminant', d.toFixed(4) + ' (complex roots)'], ['Root 1', re + ' + ' + im + 'i'], ['Root 2', re + ' − ' + im + 'i']];
  })
};

UT['fraction-calculator'] = {
  r: () => `${numField('uN1', 'Numerator 1', '1', '1')}${numField('uD1', 'Denominator 1', '2', '1')}${selField('uOp', 'Operation', [['+', '+'], ['−', '−'], ['×', '×'], ['÷', '÷']], '+')}${numField('uN2', 'Numerator 2', '1', '1')}${numField('uD2', 'Denominator 2', '3', '1')}${statOut}`,
  m: (el) => wireCalc(el, ['uN1', 'uD1', 'uOp', 'uN2', 'uD2'], (v) => {
    let n1 = +v.uN1, d1 = +v.uD1, n2 = +v.uN2, d2 = +v.uD2, op = v.uOp;
    if (!d1 || !d2) return [['Result', 'denominators can\u2019t be 0']];
    if (op === '+') { n1 = n1 * d2 + n2 * d1; d1 = d1 * d2; }
    else if (op === '−') { n1 = n1 * d2 - n2 * d1; d1 = d1 * d2; }
    else if (op === '×') { n1 *= n2; d1 *= d2; }
    else { if (!n2) return [['Result', 'divide by zero']]; n1 *= d2; d1 *= n2; }
    let a = Math.abs(n1), b = Math.abs(d1);
    while (b) { [a, b] = [b, a % b]; }
    const g = a || 1;
    const sg = (n1 < 0) !== (d1 < 0) ? '-' : '';
    return [['Result', `${sg}${Math.abs(n1) / g}/${Math.abs(d1) / g}`], ['As decimal', (n1 / d1).toFixed(6)], ['Mixed', `${Math.abs(Math.trunc(n1 / d1)) ? Math.trunc(n1 / d1) + ' ' : ''}${Math.abs(n1) % Math.abs(d1) ? (Math.abs(n1) % Math.abs(d1)) / g + '/' + (Math.abs(d1) / g) : ''}` || '—']];
  })
};

UT['proportion-calculator'] = {
  r: () => `${numField('uA', 'a (of a : b = c : x)', '2')}${numField('uB', 'b', '6')}${numField('uC', 'c', '5')}${statOut}`,
  m: (el) => wireCalc(el, ['uA', 'uB', 'uC'], (v) => {
    const a = +v.uA, b = +v.uB, c = +v.uC;
    if (!a) return [['x', 'a can\u2019t be 0']];
    return [['x (direct: a/b = c/x)', (b * c / a).toFixed(6)], ['x (inverse: a/b = x/c)', (a * c / b).toFixed(6)]];
  })
};

const __calcExpr = (expr) => {
  const clean = String(expr).replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/').replace(/π/g, 'Math.PI').replace(/√\s*\(/g, 'Math.sqrt(').replace(/\^/g, '**');
  if (!/^[-+*/%().\d\s^e]*$/i.test(clean.replace(/Math\.[A-Za-z0-9.]+/g, ''))) throw new Error('Only numbers and + − × ÷ ^ % ( ) are allowed');
  const val = Function('"use strict";return (' + clean + ')')();
  if (typeof val !== 'number' || !Number.isFinite(val)) throw new Error('Invalid expression');
  return val;
};
const sciRender = (title) => `
    <label class="field-label">Expression (${title})</label>
    <input id="uEx" class="input" value="2 ^ 10 + sqrt(144)" />
    <div class="modal-actions">
      ${['sin(1)', 'log(100)', 'sqrt(2)', '2 ^ 0.5', 'e', 'π'].map((s) => `<button type="button" class="btn btn-white" data-ins="${s}">${s}</button>`).join(' ')}
    </div>
    ${statOut}`;
const sciMount = (label) => (el, tool, ctx) => {
  const inp = el.querySelector('#uEx');
  el.querySelectorAll('[data-ins]').forEach((b) => b.onclick = () => { inp.value += (inp.value.endsWith(' ') || !inp.value ? '' : ' ') + b.dataset.ins; inp.dispatchEvent(new Event('input')); });
  const upd = () => {
    let r;
    try { r = __calcExpr(inp.value); } catch (e) { r = null; el.querySelector('#utOut').innerHTML = boxes([['Result', e.message]]); return; }
    el.querySelector('#utOut').innerHTML = boxes([['Result', r.toLocaleString('en-US', { maximumFractionDigits: 10 })], ['Scientific', r.toExponential(6)]]);
  };
  inp.addEventListener('input', upd); upd();
};
UT['scientific-calculator'] = { r: () => sciRender('numbers, + − × ÷ ^ %, sqrt( ), sin( ), log( ), π, e'), m: sciMount('basic') };
UT['scientific-calculator-pro'] = { r: () => sciRender('numbers, + − × ÷ ^ %, sqrt( ), sin( ), log( ), π, e'), m: sciMount('pro') };

const CONV_TABLES = {
  length: { base: 'meters', units: { 'Millimeters (mm)': 0.001, 'Centimeters (cm)': 0.01, 'Meters (m)': 1, 'Kilometers (km)': 1000, 'Inches (in)': 0.0254, 'Feet (ft)': 0.3048, 'Yards (yd)': 0.9144, 'Miles (mi)': 1609.344, 'Nautical miles (nmi)': 1852 } },
  weight: { base: 'grams', units: { 'Milligrams (mg)': 0.001, 'Grams (g)': 1, 'Kilograms (kg)': 1000, 'Tonnes (t)': 1000000, 'Ounces (oz)': 28.349523, 'Pounds (lb)': 453.59237, 'Stones (st)': 6350.29318 } },
  area: { base: 'square meters', units: { 'Square millimeters (mm²)': 0.000001, 'Square centimeters (cm²)': 0.0001, 'Square meters (m²)': 1, 'Hectares (ha)': 10000, 'Square kilometers (km²)': 1000000, 'Square inches (in²)': 0.00064516, 'Square feet (ft²)': 0.09290304, 'Acres': 4046.8564224 } },
  volume: { base: 'liters', units: { 'Milliliters (ml)': 0.001, 'Liters (l)': 1, 'Cubic meters (m³)': 1000, 'Teaspoons (US)': 0.00492892, 'Tablespoons (US)': 0.0147868, 'Cups (US)': 0.24, 'Pints (US)': 0.473176, 'Quarts (US)': 0.946353, 'Gallons (US)': 3.785411784, 'Gallons (UK)': 4.54609 } },
  speed: { base: 'm/s', units: { 'Meters/second (m/s)': 1, 'Kilometers/hour (km/h)': 0.2777778, 'Miles/hour (mph)': 0.44704, 'Feet/second (ft/s)': 0.3048, 'Knots (kn)': 0.5144444 } },
  data: { base: 'bytes', units: { 'Bits (b)': 0.125, 'Bytes (B)': 1, 'Kilobytes (KB)': 1000, 'Megabytes (MB)': 1e6, 'Gigabytes (GB)': 1e9, 'Terabytes (TB)': 1e12, 'Kibibytes (KiB)': 1024, 'Mebibytes (MiB)': 1048576, 'Gibibytes (GiB)': 1073741824 } }
};
const convRender = (kinds, def) => `
    ${selField('uKind', 'Category', kinds.map(([v, l]) => [v, l]), def)}
    ${numField('uVal', 'Value', '1')}
    ${selField('uFrom', 'From unit', [], Object.keys(CONV_TABLES[def].units)[0])}
    ${statOut}`;
function convMount(kinds) {
  return (el) => {
    const kindEl = el.querySelector('#uKind'), valEl = el.querySelector('#uVal'), fromEl = el.querySelector('#uFrom'), outEl = el.querySelector('#utOut');
    const fill = () => {
      const t = CONV_TABLES[kindEl.value];
      fromEl.innerHTML = Object.entries(t.units).map(([l, f]) => `<option value="${f}" ${f === 1 ? 'selected' : ''}>${l}</option>`).join('');
      run();
    };
    const run = () => {
      const t = CONV_TABLES[kindEl.value];
      const base = (+valEl.value || 0) * +fromEl.value;
      outEl.innerHTML = Object.entries(t.units).map(([l, f]) => `<div class="stat-box"><span>${l}</span><strong>${+(base / f).toFixed(6)}</strong></div>`).join('');
    };
    kindEl.onchange = fill;
    valEl.addEventListener('input', run);
    fromEl.addEventListener('change', run);
    fill();
  };
}
UT['unit-converter'] = { r: () => convRender([['length', 'Length'], ['weight', 'Weight / Mass'], ['area', 'Area'], ['volume', 'Volume'], ['speed', 'Speed'], ['data', 'Data Size']], 'length'), m: convMount(['length', 'weight', 'area', 'volume', 'speed', 'data']) };
UT['length-converter'] = { r: () => convRender([['length', 'Length']], 'length'), m: convMount(['length']) };
UT['weight-converter'] = { r: () => convRender([['weight', 'Weight / Mass']], 'weight'), m: convMount(['weight']) };
UT['speed-converter'] = { r: () => convRender([['speed', 'Speed']], 'speed'), m: convMount(['speed']) };
UT['area-converter'] = { r: () => convRender([['area', 'Area']], 'area'), m: convMount(['area']) };
UT['volume-converter'] = { r: () => convRender([['volume', 'Volume']], 'volume'), m: convMount(['volume']) };
UT['bytes-converter'] = { r: () => convRender([['data', 'Data Size']], 'data'), m: convMount(['data']) };

UT['ratio-calculator'] = {
  r: () => `${numField('uA', 'Ratio term A', '16', '0.01')}${numField('uB', 'Ratio term B', '9', '0.01')}${numField('uX', 'Known value (A-side)', '1920', '0.01')}${statOut}`,
  m: (el) => wireCalc(el, ['uA', 'uB', 'uX'], (v) => {
    const a = +v.uA, b = +v.uB, x = +v.uX;
    if (!(a && b)) return [['Ratio', '—']];
    const g = (p, q) => q ? g(q, p % q) : p;
    const d = g(Math.round(a * 100), Math.round(b * 100));
    return [['Ratio (reduced)', (a * 100 / d) + ' : ' + (b * 100 / d)], ['As decimal', (a / b).toFixed(6)], ['If A = ' + x + ', B =', (x * b / a).toFixed(4)], ['Percentage A of total', (a / (a + b) * 100).toFixed(2) + '%']];
  })
};

UT['resolution-calculator'] = {
  r: () => `${numField('uW', 'Original width (px)', '1920', '1')}${numField('uH', 'Original height (px)', '1080', '1')}${numField('uNW', 'New width (px, optional)', '1280', '1')}${statOut}`,
  m: (el) => wireCalc(el, ['uW', 'uH', 'uNW'], (v) => {
    const w = +v.uW, h = +v.uH, nw = +v.uNW;
    if (!(w && h)) return [['Aspect ratio', '—']];
    const g = (p, q) => q ? g(q, p % q) : p;
    const d = g(w, h);
    const rows = [['Aspect ratio', (w / d) + ':' + (h / d)], ['Megapixels', (w * h / 1e6).toFixed(2) + ' MP']];
    if (nw) rows.push(['Scaled size', nw + ' × ' + Math.round(nw * h / w) + ' px'], ['Scale', (nw / w * 100).toFixed(1) + '%']);
    return rows;
  })
};

UT['dpi-calculator'] = {
  r: () => `${numField('uPx', 'Pixels (e.g. width)', '3000', '1')}${numField('uIn', 'Print size (inches)', '10', '0.01')}${statOut}`,
  m: (el) => wireCalc(el, ['uPx', 'uIn'], (v) => {
    const px = +v.uPx, inch = +v.uIn;
    if (!(px && inch)) return [['DPI', '—']];
    return [['DPI / PPI', Math.round(px / inch)], ['Print size', inch + '" @ ' + px + 'px'], ['Pixels needed for 300 DPI', Math.round(inch * 300) + ' px']];
  })
};

UT['aspect-ratio'] = {
  r: () => `${numField('uW', 'Width (px)', '1920', '1')}${numField('uH', 'Height (px)', '1080', '1')}${numField('uNW', 'New width (px, optional)', '1280', '1')}${statOut}`,
  m: UT['resolution-calculator'].m
};

UT['calorie-calculator'] = {
  r: () => `${selField('uS', 'Sex', [['m', 'Male'], ['f', 'Female']], 'm')}${numField('uAge', 'Age', '30', '1')}${numField('uH', 'Height (cm)', '175', '1')}${numField('uW', 'Weight (kg)', '70', '1')}${selField('uAct', 'Activity level', [['1.2', 'Sedentary'], ['1.375', 'Light (1–3 days/wk)'], ['1.55', 'Moderate (3–5 days/wk)'], ['1.725', 'Very active (6–7 days/wk)'], ['1.9', 'Extra active']], '1.375')}${statOut}`,
  m: (el) => wireCalc(el, ['uS', 'uAge', 'uH', 'uW', 'uAct'], (v) => {
    const s = +v.uAge, h = +v.uH, w = +v.uW, a = +v.uAct;
    const bmr = v.uS === 'm' ? 10 * w + 6.25 * h - 5 * s + 5 : 10 * w + 6.25 * h - 5 * s - 161;
    return [['BMR (Mifflin-St Jeor)', Math.round(bmr) + ' kcal/day'], ['TDEE (maintenance)', Math.round(bmr * a) + ' kcal/day'], ['Mild loss (−250)', Math.round(bmr * a - 250) + ' kcal/day'], ['Gain (+250)', Math.round(bmr * a + 250) + ' kcal/day']];
  })
};

UT['fuel-cost-calculator'] = {
  r: () => `${numField('uD', 'Distance (km)', '500', '0.1')}${numField('uE', 'Efficiency (L/100km)', '7.5', '0.1')}${numField('uP', 'Fuel price ($/L)', '1.65', '0.01')}${numField('uPax', 'People sharing', '1', '1')}${statOut}`,
  m: (el) => wireCalc(el, ['uD', 'uE', 'uP', 'uPax'], (v) => {
    const d = +v.uD, e = +v.uE, p = +v.uP, pax = Math.max(1, +v.uPax || 1);
    const liters = d * e / 100, cost = liters * p;
    return [['Fuel needed', liters.toFixed(2) + ' L'], ['Total cost', '$' + cost.toFixed(2)], ['Cost per person', '$' + (cost / pax).toFixed(2)], ['Cost per km', '$' + (cost / (d || 1)).toFixed(3)]];
  })
};

UT['electricity-cost-calculator'] = {
  r: () => `${numField('uW', 'Device power (watts)', '1200', '1')}${numField('uH', 'Hours per day', '3', '0.1')}${numField('uR', 'Electricity rate ($/kWh)', '0.30', '0.01')}${statOut}`,
  m: (el) => wireCalc(el, ['uW', 'uH', 'uR'], (v) => {
    const kwh = (+v.uW) * (+v.uH) / 1000, r = +v.uR;
    return [['Per day', '$' + (kwh * r).toFixed(2)], ['Per month', '$' + (kwh * r * 30.44).toFixed(2)], ['Per year', '$' + (kwh * r * 365).toFixed(2)], ['Energy per day', kwh.toFixed(2) + ' kWh']];
  })
};

UT['week-number'] = {
  r: () => `${txtField('uD', 'Date', new Date().toISOString().slice(0, 10), 'date')}${statOut}`,
  m: (el, tool, ctx) => wireCalc(el, ['uD'], (v) => {
    if (!v.uD) return [['ISO week', '—']];
    const d = new Date(v.uD + 'T12:00:00');
    const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const day = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - day);
    const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    const wk = Math.ceil(((t - y0) / 86400000 + 1) / 7);
    return [['ISO week', 'W' + String(wk).padStart(2, '0') + ' / ' + t.getUTCFullYear()], ['Weekday', d.toLocaleDateString('en-US', { weekday: 'long' })], ['Day of year', Math.ceil((d - new Date(d.getFullYear(), 0, 1)) / 86400000) + 1]];
  })
};

UT['iso-8601-formatter'] = {
  m: (el, tool, ctx) => {
    const inp = el.querySelector('#uD'), outEl = el.querySelector('#utOut'), cp = el.querySelector('#utCopy');
    const run = () => {
      const d = inp.value ? new Date(inp.value) : null;
      if (!d || isNaN(d)) { outEl.innerHTML = boxes([['ISO 8601', 'pick a date & time']]); return; }
      outEl.innerHTML = boxes([['ISO 8601 (UTC)', d.toISOString()], ['With offset', d.toISOString().replace('Z', '+00:00')], ['Date only', d.toISOString().slice(0, 10)], ['Week', 'W' + String(Math.ceil((((new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate() + 4 - (d.getUTCDay() || 7)))) - new Date(Date.UTC(d.getFullYear(), 0, 1))) / 86400000 + 1) / 7))]]);
      if (cp) cp.onclick = () => ctx.copyText(d.toISOString());
    };
    inp.addEventListener('input', run); run();
  },
  r: () => `${txtField('uD', 'Date & time (local)', new Date().toISOString().slice(0, 16), 'datetime-local')}
    <div class="modal-actions"><button type="button" id="utCopy" class="btn btn-lavender">Copy ISO</button></div>${statOut}`
};

UT['working-days'] = {
  r: () => `${txtField('uA', 'From', new Date().toISOString().slice(0, 10), 'date')}${txtField('uB', 'To', new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10), 'date')}${statOut}`,
  m: (el) => wireCalc(el, ['uA', 'uB'], (v) => {
    if (!v.uA || !v.uB) return [['Business days', '—']];
    let d = new Date(v.uA + 'T12:00:00'), end = new Date(v.uB + 'T12:00:00'), n = 0, total = 0;
    if (end < d) { const t = d; d = end; end = t; }
    while (d <= end && total < 20000) { const w = d.getDay(); if (w !== 0 && w !== 6) n++; total++; d.setDate(d.getDate() + 1); }
    return [['Business days', String(n)], ['Calendar days', String(total)], ['Weekend days', String(total - n)]];
  })
};

UT['add-days'] = {
  m: (el, tool, ctx) => wireCalc(el, ['uA', 'uN'], (v) => {
    if (!v.uA) return [['Result', '—']];
    const d = new Date(v.uA + 'T12:00:00');
    d.setDate(d.getDate() + Math.round(+v.uN || 0));
    const iso = d.toISOString().slice(0, 10);
    el.querySelector('#utCopy').onclick = () => ctx.copyText(iso);
    return [['Result date', iso], ['Weekday', d.toLocaleDateString('en-US', { weekday: 'long' })], ['ISO week', 'W' + String(Math.ceil((((new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate() + 4 - (d.getUTCDay() || 7)))) - new Date(Date.UTC(d.getFullYear(), 0, 1))) / 86400000 + 1) / 7))]];
  }),
  r: () => `${txtField('uA', 'Start date', new Date().toISOString().slice(0, 10), 'date')}${numField('uN', 'Days to add', '30', '1')}
    <div class="modal-actions"><button type="button" id="utCopy" class="btn btn-lavender">Copy date</button></div>${statOut}`
};

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function numToWords(n) {
  if (n < 0) return 'negative ' + numToWords(-n);
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  const scales = [['quintillion', 1e18], ['quadrillion', 1e15], ['trillion', 1e12], ['billion', 1e9], ['million', 1e6], ['thousand', 1e3], ['hundred', 100]];
  for (const [name, val] of scales) {
    if (n >= val) return numToWords(Math.floor(n / val)) + ' ' + name + (n % val ? ' ' + numToWords(n % val) : '');
  }
}
UT['number-to-words'] = {
  m: (el, tool, ctx) => wireCalc(el, ['uN'], (v) => {
    const n = Math.floor(+v.uN);
    if (!Number.isFinite(n) || Math.abs(n) > 1e18) return [['In words', 'enter a whole number below 10^18']];
    const w = numToWords(n);
    el.querySelector('#utCopy').onclick = () => ctx.copyText(w);
    return [['In words', w.charAt(0).toUpperCase() + w.slice(1)], ['Digits', n.toLocaleString('en-US')]];
  }),
  r: () => `${numField('uN', 'Number', '12345', 'any')}
    <div class="modal-actions"><button type="button" id="utCopy" class="btn btn-lavender">Copy words</button></div>${statOut}`
};
UT['amount-in-words'] = {
  r: () => `${numField('uN', 'Amount ($)', '1250.75', '0.01')}${selField('uCur', 'Currency label', [['dollars', 'Dollars ($)'], ['euros', 'Euros (€)'], ['pounds', 'Pounds (£)'], ['naira', 'Naira (₦)']], 'dollars')}${statOut}`,
  m: (el, tool, ctx) => wireCalc(el, ['uN', 'uCur'], (v) => {
    const a = +v.uN;
    if (!Number.isFinite(a)) return [['In words', '—']];
    const whole = Math.floor(Math.abs(a)), cents = Math.round((Math.abs(a) - whole) * 100);
    const main = (a < 0 ? 'minus ' : '') + numToWords(whole) + ' ' + v.uCur + (whole === 1 ? '' : '');
    const sub = cents ? ' and ' + numToWords(cents) + ' cents' : '';
    const w = (main + sub).replace(/(^|\s)\w/g, (m) => m.toUpperCase());
    el.querySelector('#utCopy').onclick = () => ctx.copyText(w);
    return [['Amount in words', w], ['Numeric', '$' + a.toFixed(2)]];
  }),
  r: () => `${numField('uN', 'Amount ($)', '1250.75', '0.01')}${selField('uCur', 'Currency label', [['dollars', 'Dollars ($)'], ['euros', 'Euros (€)'], ['pounds', 'Pounds (£)'], ['naira', 'Naira (₦)']], 'dollars')}
    <div class="modal-actions"><button type="button" id="utCopy" class="btn btn-lavender">Copy</button></div>${statOut}`
};

/* --- Random family (beyond the plain min/max rng) --- */
UT['random-color'] = {
  r: () => `<div class="modal-actions"><button type="button" id="utGo" class="btn btn-yellow">Generate Color</button><input id="utHex" class="input" style="max-width:150px;" readonly /><button type="button" id="utCopy" class="btn btn-lavender">Copy HEX</button></div>
    <div id="utSw" style="height:110px;border:2.5px solid #000;border-radius:10px;"></div>${statOut}`,
  m: (el, tool, ctx) => {
    const go = el.querySelector('#utGo'), hx = el.querySelector('#utHex'), sw = el.querySelector('#utSw'), out = el.querySelector('#utOut'), cp = el.querySelector('#utCopy');
    const gen = () => {
      const buf = new Uint8Array(3); crypto.getRandomValues(buf);
      const hex = '#' + [...buf].map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
      hx.value = hex; sw.style.background = hex;
      const lum = 0.299 * buf[0] + 0.587 * buf[1] + 0.114 * buf[2];
      out.innerHTML = boxes([['HEX', hex], ['RGB', [...buf].join(', ')], ['HSL', [...(() => { const r = buf[0] / 255, g = buf[1] / 255, b = buf[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0; if (d) { h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = Math.round(h * 60); if (h < 0) h += 360; } const l = (mx + mn) / 2, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0; return [h, Math.round(s * 100), Math.round(l * 100)]; })()].join(', ')], ['Text on it', lum > 140 ? 'black' : 'white']]);
      cp.onclick = () => ctx.copyText(hex);
    };
    go.onclick = gen; gen();
  }
};

const FIRST_NAMES = ['Ada', 'Alan', 'Grace', 'Linus', 'Marie', 'Nikola', 'Rosalind', 'Turing', 'Curie', 'Hopper', 'Teresa', 'Norbert', 'Mirek', 'Zofia', 'Ola', 'Basia', 'Kuba'];
const LAST_NAMES = ['Lovelace', 'Turing', 'Hopper', 'Knuth', 'Hamilton', 'Franklin', 'Berners-Lee', 'Torvalds', 'Kowalska', 'Nowak', 'Wójcik', 'Lewandowski', 'Zielińska', 'Szymański'];
UT['random-name'] = {
  r: () => `<div class="modal-actions"><label class="chk-label">How many: <input id="utN" type="number" value="5" min="1" max="50" class="input" style="max-width:80px;" /></label><button type="button" id="utGo" class="btn btn-yellow">Generate Names</button><button type="button" id="utCopy" class="btn btn-lavender">Copy</button></div>
    <textarea id="utOut2" class="textarea" readonly></textarea>`,
  m: (el, tool, ctx) => {
    const n = el.querySelector('#utN'), go = el.querySelector('#utGo'), out = el.querySelector('#utOut2'), cp = el.querySelector('#utCopy');
    const gen = () => {
      const buf = new Uint32Array(Math.min(50, Math.max(1, +n.value || 5)));
      crypto.getRandomValues(buf);
      out.value = [...buf].map((x) => FIRST_NAMES[x % FIRST_NAMES.length] + ' ' + LAST_NAMES[(x >> 8) % LAST_NAMES.length]).join('\n');
    };
    go.onclick = gen;
    cp.onclick = () => ctx.copyText(out.value);
    gen();
  }
};

UT['random-picker'] = {
  r: () => `${areaField('uItems', 'One option per line', 'pizza\nsushi\nsalad\nramen\ntacos')}${numField('uN', 'How many to pick', '1', '1')}
    <div class="modal-actions"><button type="button" id="utGo" class="btn btn-yellow">Pick</button><button type="button" id="utCopy" class="btn btn-lavender">Copy</button></div>
    <div id="utRes" class="preview-box"></div>`,
  m: (el, tool, ctx) => {
    const items = el.querySelector('#uItems'), n = el.querySelector('#uN'), go = el.querySelector('#utGo'), res = el.querySelector('#utRes'), cp = el.querySelector('#utCopy');
    go.onclick = () => {
      const list = items.value.split('\n').map((s) => s.trim()).filter(Boolean);
      const k = Math.min(Math.max(1, +n.value || 1), list.length);
      const idx = new Uint32Array(list.length); crypto.getRandomValues(idx);
      const picked = list.map((s, i) => [s, idx[i]]).sort((a, b) => a[1] - b[1]).slice(0, k).map((p) => p[0]);
      res.innerHTML = picked.map((p) => `<div>🎟️ <strong>${p}</strong></div>`).join('');
      cp.onclick = () => ctx.copyText(picked.join('\n'));
    };
    go.click();
  }
};

/* --- Statistics (mode existed but had no UI) --- */
const statsRender = (weights) => `${areaField('uNums', weights ? 'Values (one per line)' : 'Numbers (one per line)', '12\n18\n24\n31\n45')}
    ${weights ? areaField('uWts', 'Weights (same order, one per line)', '1\n2\n1\n3\n1') : ''}
    ${statOut}`;
const statsMount = (weights) => (el) => {
  const nums = el.querySelector('#uNums'), wts = el.querySelector('#uWts'), out = el.querySelector('#utOut');
  const run = () => {
    const a = nums.value.split(/[\s,]+/).map(Number).filter((x) => Number.isFinite(x));
    if (!a.length) { out.innerHTML = ''; return; }
    const s = [...a].sort((x, y) => x - y);
    const mean = a.reduce((p, c) => p + c, 0) / a.length;
    const med = s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
    const rows = [['Count', a.length], ['Sum', a.reduce((p, c) => p + c, 0)], ['Mean', mean.toFixed(4)], ['Median', med], ['Min', s[0]], ['Max', s[s.length - 1]], ['Range', s[s.length - 1] - s[0]]];
    if (weights && wts) {
      const w = wts.value.split(/[\s,]+/).map(Number).filter((x) => Number.isFinite(x) && x > 0);
      if (w.length === a.length) {
        const wsum = w.reduce((p, c) => p + c, 0);
        rows.push(['Weighted mean', (a.reduce((p, c, i) => p + c * w[i], 0) / wsum).toFixed(4)]);
      }
    }
    const varc = a.reduce((p, c) => p + (c - mean) ** 2, 0) / a.length;
    rows.push(['Variance (pop.)', varc.toFixed(4)], ['Std deviation', Math.sqrt(varc).toFixed(4)]);
    const q = (p) => { const pos = (s.length - 1) * p, lo = Math.floor(pos), fr = pos - lo; return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * fr; };
    rows.push(['Q1 / Q3', q(0.25).toFixed(2) + ' / ' + q(0.75).toFixed(2)]);
    out.innerHTML = boxes(rows);
  };
  nums.addEventListener('input', run); if (wts) wts.addEventListener('input', run); run();
};
UT['average-calculator'] = { r: () => statsRender(false), m: statsMount(false) };
UT['weighted-average'] = { r: () => statsRender(true), m: statsMount(true) };

/* --- Barcodes --- */
const EAN_L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
const EAN_G = ['0100111', '0110011', '0011011', '0100001', '0011101', '0111001', '0000101', '0010001', '0001001', '0010111'];
const EAN_R = ['1110010', '1100110', '1101100', '1000010', '1011100', '1001110', '1010000', '1000100', '1001000', '1110100'];
const EAN_GPARITY = [[0, 1, 1, 1, 1, 1], [0, 0, 1, 1, 1, 1], [0, 0, 0, 1, 1, 1], [0, 0, 0, 0, 1, 1], [0, 1, 0, 0, 1, 1], [0, 1, 1, 0, 0, 1], [0, 1, 1, 1, 0, 0], [0, 1, 1, 1, 1, 0], [0, 1, 0, 1, 1, 0], [0, 1, 1, 0, 1, 0]];
function ean13Bits(d13) {
  const d = d13.padStart(13, '0').split('').map(Number);
  let bits = '101';
  const par = EAN_GPARITY[d[0]];
  for (let i = 1; i <= 6; i++) bits += (par[i - 1] ? EAN_G[d[i]] : EAN_L[d[i]]);
  bits += '01010';
  for (let i = 7; i <= 12; i++) bits += EAN_R[d[i]];
  return bits + '101';
}
const CODE128_PATTERNS = ['11011001100', '11001101100', '11001100110', '10010011000', '10010001100', '10001001100', '10011001000', '10011000100', '10001100100', '11001001000', '11001000100', '11000100100', '10110011100', '10011011100', '10011001110', '10111001100', '10011101100', '10011100110', '11001110010', '11001011100', '11001001110', '11011100100', '11001110100', '11101101110', '11101001100', '11100101100', '11100100110', '11101100100', '11100110100', '11100110010', '11011011000', '11011000110', '11000110110', '10100011000', '10001011000', '10001000110', '10110001000', '10001101000', '10001100010', '11010001000', '11000101000', '11000100010', '10110111000', '10110001110', '10001101110', '10111011000', '10111000110', '10001110110', '11101110110', '11010001110', '11000101110', '11011101000', '11011100010', '11011101110', '11101011000', '11101000110', '11100010110', '11101101000', '11101100010', '11100011010', '11101111010', '11001000010', '11110001010', '10100110000', '10100001100', '10010110000', '10010000110', '10000101100', '10000100110', '10110010000', '10110000100', '10011010000', '10011000010', '10000110100', '10000110010', '11000010010', '11001010000', '11110111010', '11000010100', '10001111010', '10100111100', '10010111100', '10010011110', '10111100100', '10011110100', '10011110010', '11110100100', '11110010100', '11110010010', '11011011110', '11011110110', '11110110110', '10101111000', '10100011110', '10001011110', '10111101000', '10111100010', '11110101000', '11110100010', '10111011110', '10111101110', '11101011110', '11110101110', '11010000100', '11010010000', '11010011100', '1100011101011'];
const __code128 = (text) => {
  const codes = [104];
  for (const ch of text) {
    const c = ch.charCodeAt(0);
    if (c < 32 || c > 126) c = 32;
    codes.push(c - 32);
  }
  let sum = codes[0];
  for (let i = 1; i < codes.length; i++) sum += codes[i] * i;
  codes.push(sum % 103, 106);
  return codes.map((c) => CODE128_PATTERNS[c] || CODE128_PATTERNS[0]).join('');
};
function drawBarcode(el, bits, id) {
  const canvas = el.querySelector('#bcCv');
  if (!canvas) return;
  const W = Math.max(200, bits.length * 2), H = 90;
  canvas.width = W; canvas.height = H;
  const c = canvas.getContext('2d');
  c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#000';
  for (let i = 0; i < bits.length; i++) if (bits[i] === '1') c.fillRect(i * 2, 6, 2, H - 26);
  c.fillStyle = '#000'; c.font = '12px monospace'; c.textAlign = 'center';
  c.fillText(id, W / 2, H - 6);
}
UT['barcode-generator'] = {
  r: () => `${txtField('uTxt', 'Text (Code 128)', 'TOOLKRAFT-2026')}
    <div class="modal-actions"><button type="button" id="utCopy" class="btn btn-lavender">Copy SVG</button></div>
    <div class="preview-box" style="display:flex;justify-content:center;background:#fff;"><canvas id="bcCv"></canvas></div>`,
  m: (el, tool, ctx) => {
    const inp = el.querySelector('#uTxt'), cp = el.querySelector('#utCopy');
    const run = () => {
      const bits = __code128(inp.value || ' ');
      drawBarcode(el, bits, inp.value);
      const W = Math.max(200, bits.length * 2), H = 90;
      let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#fff"/>`;
      for (let i = 0; i < bits.length; i++) if (bits[i] === '1') svg += `<rect x="${i * 2}" y="6" width="2" height="${H - 26}"/>`;
      svg += `<text x="${W / 2}" y="${H - 6}" font-family="monospace" font-size="12" text-anchor="middle">${inp.value.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text></svg>`;
      cp.onclick = () => ctx.copyText(svg);
    };
    inp.addEventListener('input', run); run();
  }
};
const eanRender = (hint) => `${txtField('uD', hint, '5901234123457')}
    <div class="preview-box" style="display:flex;justify-content:center;background:#fff;"><canvas id="bcCv"></canvas></div>
    <div id="bcSt" class="status-line"></div>`;
function eanMount(checkDigits) {
  return (el) => {
    const inp = el.querySelector('#uD'), st = el.querySelector('#bcSt');
    const run = () => {
      let d = inp.value.replace(/\D/g, '');
      if (checkDigits) {
        if (d.length === 11 || d.length === 12) {
          const arr = d.padStart(d.length === 11 ? 12 : 13, '0').split('').map(Number);
          const sum = arr.reverse().reduce((p, c, i) => p + c * (i % 2 ? 1 : 3), 0);
          d += String((10 - (sum % 10)) % 10);
        }
      }
      if (d.length !== 13) { st.textContent = 'Enter ' + (checkDigits ? '12 digits (check digit is added)' : '13 digits'); return; }
      let valid = true;
      if (checkDigits) {
        const arr = d.slice(0, 12).split('').map(Number);
        const sum = arr.reverse().reduce((p, c, i) => p + c * (i % 2 ? 1 : 3), 0);
        valid = Number(d[12]) === (10 - (sum % 10)) % 10;
      }
      st.innerHTML = valid ? '✔ Valid check digit' : `<span class="badge-fail">Check digit mismatch</span>`;
      drawBarcode(el, ean13Bits(d), d);
    };
    inp.addEventListener('input', run); run();
  };
}
UT['ean-barcode'] = { r: () => eanRender('EAN-13 digits'), m: eanMount(false) };
UT['upc-barcode'] = { r: () => eanRender('UPC-A digits (12, check digit added)'), m: eanMount(true) };


const ROMAN_PAIRS = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
UT['roman-numerals'] = {
  r: () => `${txtField('uN', 'Number (1–3999)', '2026', '1')}
    <div class="modal-actions"><button type="button" id="utRev" class="btn btn-white">Roman → Number instead</button></div>
    <div class="modal-actions"><button type="button" id="utCopy" class="btn btn-lavender">Copy</button></div>
    ${statOut}`,
  m: (el, tool, ctx) => {
    const inp = el.querySelector('#uN'), out = el.querySelector('#utOut'), cp = el.querySelector('#utCopy');
    let toRoman = true;
    const run = () => {
      if (toRoman) {
        const n = Math.floor(+inp.value);
        if (!n || n < 1 || n > 3999) { out.innerHTML = boxes([['Roman numeral', 'enter 1–3999']]); return; }
        let s = '', m = n;
        for (const [v, r] of ROMAN_PAIRS) while (m >= v) { s += r; m -= v; }
        out.innerHTML = boxes([['Roman numeral', s], ['Number', n.toLocaleString('en-US')]]);
        cp.onclick = () => ctx.copyText(s);
      } else {
        const s = inp.value.toUpperCase().trim();
        const vals = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
        if (!/^[IVXLCDM]+$/.test(s) || !s) { out.innerHTML = boxes([['Number', 'enter only I, V, X, L, C, D, M']]); return; }
        let n = 0;
        for (let i = 0; i < s.length; i++) n += vals[s[i]] < (vals[s[i + 1]] || 0) ? -vals[s[i]] : vals[s[i]];
        out.innerHTML = boxes([['Number', n.toLocaleString('en-US')], ['Roman', s]]);
        cp.onclick = () => ctx.copyText(String(n));
      }
    };
    inp.addEventListener('input', run);
    el.querySelector('#utRev').onclick = (e) => {
      toRoman = !toRoman;
      e.target.textContent = toRoman ? 'Roman → Number instead' : 'Number → Roman instead';
      inp.value = toRoman ? '2026' : 'MMXXVI';
      run();
    };
    run();
  }
};
