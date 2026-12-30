import { createUrlTracker } from '../shared.js?v=12';

function modeForDesign(id) {
  if (id.includes('gradient')) return 'gradient';
  if (id.includes('shadow')) return 'shadow';
  if (id.includes('contrast')) return 'contrast';
  if (id.includes('svg')) return 'svg';
  if (id.includes('type') || id.includes('font') || id.includes('scale')) return 'type';
  return 'color';
}

export function render(tool, init) {
  const custom = DSX[tool.id];
  if (custom && custom.r) return custom.r(tool, init);
  const mode = modeForDesign(tool.id);
  if (mode === 'gradient') {
    return `
      <div class="modal-actions">
        <input id="dsC1" type="color" value="#FFE135" class="color-well" />
        <input id="dsC2" type="color" value="#FF6B6B" class="color-well" />
        <input id="dsAng" type="number" value="135" min="0" max="360" class="input" style="max-width:95px;" />
        <button type="button" id="dsCopy" class="btn btn-lavender">Copy CSS</button>
      </div>
      <div id="dsBox" style="height:110px;border:2.5px solid #000;border-radius:10px;"></div>
      <input id="dsOut" class="input" readonly />
    `;
  }
  if (mode === 'shadow') {
    return `
      <div class="row-2">
        <div><label class="field-label">X (px)</label><input id="dsX" type="number" value="6" class="input" /></div>
        <div><label class="field-label">Y (px)</label><input id="dsY" type="number" value="6" class="input" /></div>
        <div><label class="field-label">Blur (px)</label><input id="dsB" type="number" value="0" class="input" /></div>
        <div><label class="field-label">Spread (px)</label><input id="dsS" type="number" value="0" class="input" /></div>
      </div>
      <div id="dsBox" style="margin:12px auto;width:150px;height:70px;background:#FFE135;border:2.5px solid #000;border-radius:10px;"></div>
      <div class="modal-actions"><input id="dsOut" class="input" readonly style="flex:1;" /><button type="button" id="dsCopy" class="btn btn-lavender">Copy CSS</button></div>
    `;
  }
  if (mode === 'contrast') {
    return `
      <div class="row-2">
        <div><label class="field-label">Foreground</label><input id="dsFg" type="color" value="#0F0F0F" class="color-well" /></div>
        <div><label class="field-label">Background</label><input id="dsBg" type="color" value="#FFE135" class="color-well" /></div>
      </div>
      <div id="dsBox" class="preview-box" style="font-weight:900;font-size:1.1rem;text-align:center;">WCAG Contrast Preview</div>
      <div id="dsSt" class="status-line"></div>
    `;
  }
  if (mode === 'svg') {
    return `
      <label class="field-label">SVG Source</label>
      <textarea id="dsIn" class="textarea">${typeof init === 'string' ? init : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="4" y="4" width="56" height="56" rx="10" fill="#FFE135" stroke="#000" stroke-width="4"/></svg>'}</textarea>
      <div class="modal-actions"><button type="button" id="dsCopy" class="btn btn-lavender">Copy Minified SVG</button></div>
      <div id="dsBox" class="preview-box" style="display:flex;justify-content:center;"></div>
    `;
  }
  if (mode === 'type') {
    return `
      <div class="row-2">
        <div><label class="field-label">Base (px)</label><input id="dsBase" type="number" value="16" class="input" /></div>
        <div><label class="field-label">Ratio</label><select id="dsRat" class="input"><option value="1.2">1.20 Minor Third</option><option value="1.25" selected>1.25 Major Third</option><option value="1.333">1.333 Perfect Fourth</option></select></div>
      </div>
      <div id="dsBox" class="preview-box"></div>
    `;
  }
  return `
    <div class="modal-actions">
      <input id="dsPick" type="color" value="#FFE135" class="color-well" />
      <input id="dsHex" class="input" value="#FFE135" style="max-width:150px;" />
      <button type="button" id="dsCopy" class="btn btn-coral">Copy HEX</button>
    </div>
    <div id="dsSt" class="status-line"></div>
    <div id="dsSw" class="swatch-grid"></div>
  `;
}

export function mount(el, tool, { copyText }) {
  const custom = DSX[tool.id];
  if (custom && custom.m) return custom.m(el, tool, { copyText });
  const mode = modeForDesign(tool.id);
  if (mode === 'gradient') {
    const c1 = el.querySelector('#dsC1'), c2 = el.querySelector('#dsC2'), ang = el.querySelector('#dsAng'), box = el.querySelector('#dsBox'), out = el.querySelector('#dsOut');
    const run = () => { const css = `linear-gradient(${ang.value}deg, ${c1.value}, ${c2.value})`; box.style.background = css; out.value = `background: ${css};`; };
    c1.oninput = c2.oninput = ang.oninput = run; el.querySelector('#dsCopy').onclick = () => copyText(out.value); run(); return;
  }
  if (mode === 'shadow') {
    const x = el.querySelector('#dsX'), y = el.querySelector('#dsY'), b = el.querySelector('#dsB'), s = el.querySelector('#dsS'), box = el.querySelector('#dsBox'), out = el.querySelector('#dsOut');
    const run = () => { const v = `${x.value}px ${y.value}px ${b.value}px ${s.value}px #000000`; box.style.boxShadow = v; out.value = `box-shadow: ${v};`; };
    [x, y, b, s].forEach((n) => n.addEventListener('input', run)); el.querySelector('#dsCopy').onclick = () => copyText(out.value); run(); return;
  }
  if (mode === 'contrast') {
    const fg = el.querySelector('#dsFg'), bg = el.querySelector('#dsBg'), box = el.querySelector('#dsBox'), st = el.querySelector('#dsSt');
    const lum = (h) => [1,3,5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4).reduce((a, v, idx) => a + v * [0.2126, 0.7152, 0.0722][idx], 0);
    const run = () => {
      box.style.color = fg.value; box.style.background = bg.value;
      const l1 = lum(fg.value), l2 = lum(bg.value);
      const r = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      st.innerHTML = `<strong>${r.toFixed(2)}:1</strong> <span class="${r >= 4.5 ? 'badge-pass' : 'badge-fail'}">AA ${r >= 4.5 ? 'PASS' : 'FAIL'}</span> <span class="${r >= 7 ? 'badge-pass' : 'badge-fail'}">AAA ${r >= 7 ? 'PASS' : 'FAIL'}</span>`;
    };
    fg.oninput = bg.oninput = run; run(); return;
  }
  if (mode === 'svg') {
    const inp = el.querySelector('#dsIn'), box = el.querySelector('#dsBox');
    const tracker = createUrlTracker();
    let min = '';
    const run = () => {
      min = inp.value.replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '><').trim();
      if (!min.includes('<svg')) {
        box.textContent = 'Invalid SVG';
        return;
      }
      const url = tracker.track(new Blob([min], { type: 'image/svg+xml' }));
      box.innerHTML = `<img src="${url}" alt="SVG preview" style="max-width:100%;max-height:220px;" />`;
    };
    inp.oninput = run; el.querySelector('#dsCopy').onclick = () => copyText(min); run(); return;
  }
  if (mode === 'type') {
    const base = el.querySelector('#dsBase'), rat = el.querySelector('#dsRat'), box = el.querySelector('#dsBox');
    const run = () => {
      const b = parseFloat(base.value) || 16, r = parseFloat(rat.value) || 1.25;
      box.innerHTML = [3, 2, 1, 0, -1].map((p) => `<div style="font-size:${(b * r ** p).toFixed(1)}px;font-weight:800;">Step ${p}: ${(b * r ** p).toFixed(1)}px</div>`).join('');
    };
    base.oninput = rat.onchange = run; run(); return;
  }
  const pick = el.querySelector('#dsPick'), hex = el.querySelector('#dsHex'), st = el.querySelector('#dsSt'), sw = el.querySelector('#dsSw');
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
  const toHex = (r, g, b) => '#' + [r, g, b].map((v) => clamp(v).toString(16).padStart(2, '0')).join('').toUpperCase();
  const draw = (val) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(val.slice(i, i + 2), 16));
    st.innerHTML = `<span class="tag">RGB(${r}, ${g}, ${b})</span>`;
    const list = [toHex(r + 45, g + 45, b + 45), val.toUpperCase(), toHex(r - 45, g - 45, b - 45), toHex(255 - r, 255 - g, 255 - b), toHex(b, r, g)];
    sw.innerHTML = list.map((s) => `<button type="button" class="swatch" data-hex="${s}" style="background:${s};"><span>${s}</span></button>`).join('');
  };
  pick.oninput = () => { hex.value = pick.value.toUpperCase(); draw(hex.value); };
  hex.oninput = () => { if (/^#[0-9A-F]{6}$/i.test(hex.value)) { pick.value = hex.value; draw(hex.value); } };
  sw.onclick = (e) => { const b = e.target.closest('.swatch'); if (b) copyText(b.dataset.hex); };
  el.querySelector('#dsCopy').onclick = () => copyText(hex.value.toUpperCase());
  draw(pick.value);
}

/* ==========================================================================
   Per-tool implementations for ids that previously fell through to the
   generic color-picker UI. Checked before the legacy mode dispatch.
   ========================================================================== */
const DSX = {};
const dsRange = (id, label, min, max, val) =>
  `<div><label class="field-label">${label}: <span id="${id}V">${val}</span></label><input id="${id}" type="range" min="${min}" max="${max}" value="${val}" class="input" /></div>`;
const dsNum = (id, label, val = '0', step = 'any') =>
  `<div><label class="field-label">${label}</label><input id="${id}" type="number" value="${val}" step="${step}" class="input" /></div>`;
const dsColor = (id, label, val = '#FFE135') =>
  `<div><label class="field-label">${label}</label><input id="${id}" type="color" value="${val}" class="color-well" /></div>`;
const dsOutBox = '<div class="modal-actions"><input id="dsOut" class="input" readonly style="flex:1;" /><button type="button" id="dsCopy" class="btn btn-lavender">Copy CSS</button></div>';
const dsPrev = (extra = '') => `<div id="dsBox" class="preview-box" style="display:flex;justify-content:center;align-items:center;min-height:110px;${extra}"></div>`;

function cssGen(el, { copyText }, build) {
  const upd = () => {
    const css = build();
    el.querySelector('#dsOut').value = css;
    el.querySelector('#dsCopy').onclick = () => copyText(css);
  };
  el.querySelectorAll('input, select').forEach((n) => n.addEventListener('input', upd));
  upd();
}
const DS = DSX;

DS['border-radius'] = {
  r: () => `
    <div class="row-2">${dsRange('dsTL', 'Top-left', 0, 80, 16)}${dsRange('dsTR', 'Top-right', 0, 80, 16)}</div>
    <div class="row-2">${dsRange('dsBL', 'Bottom-left', 0, 80, 16)}${dsRange('dsBR', 'Bottom-right', 0, 80, 16)}</div>
    ${dsPrev('background:#FFE135;width:150px;height:90px;')}${dsOutBox}`,
  m: (el, tool, ctx) => cssGen(el, ctx, () => {
    const g = (id) => el.querySelector('#' + id).value;
    ['TL', 'TR', 'BL', 'BR'].forEach((k) => { const v = el.querySelector('#ds' + k + 'V'); if (v) v.textContent = g('ds' + k); });
    const css = `border-radius: ${g('dsTL')}px ${g('dsTR')}px ${g('dsBR')}px ${g('dsBL')}px;`;
    el.querySelector('#dsBox').style.borderRadius = `${g('dsTL')}px ${g('dsTR')}px ${g('dsBR')}px ${g('dsBL')}px`;
    return css;
  })
};

DS['spacing-calculator'] = {
  r: () => `<div class="row-2">${dsNum('dsBase', 'Base unit (px)', '4', '1')}${dsNum('dsRoot', 'Root font size (px)', '16', '1')}</div>
    ${dsPrev('')}<div id="dsScale" class="status-list"></div>${dsOutBox}`,
  m: (el, tool, ctx) => cssGen(el, ctx, () => {
    const base = Math.max(1, +el.querySelector('#dsBase').value), root = Math.max(1, +el.querySelector('#dsRoot').value);
    el.querySelector('#dsScale').innerHTML = [0, 1, 2, 3, 4, 6, 8, 12].map((s) => { const px = base * s; return `<div style="padding:4px 0;border-bottom:1.5px solid #e5e5e5;">space-${s}: <strong>${px}px</strong> · ${(px / root).toFixed(3)}rem</div>`; }).join('');
    el.querySelector('#dsBox').innerHTML = '';
    return `:root {\n` + [0, 1, 2, 3, 4, 6, 8, 12].map((s) => `  --space-${s}: ${(base * s / root).toFixed(3)}rem; /* ${base * s}px */`).join('\n') + `\n}`;
  })
};

DS['glassmorphism-generator'] = {
  r: () => `<div class="row-2">${dsColor('dsBg', 'Page background', '#d4b3ff')}${dsColor('dsCard', 'Card tint', '#ffffff')}</div>
    <div class="row-2">${dsRange('dsBlur', 'Backdrop blur (px)', 0, 30, 12)}${dsRange('dsOp', 'Card opacity %', 10, 100, 45)}</div>
    ${dsPrev('')}<div id="dsSt" class="status-line"></div>${dsOutBox}`,
  m: (el, tool, ctx) => {
    el.querySelector('#dsBox').style.background = 'linear-gradient(135deg, #ffe135 0%, #ff6b6b 100%)';
    el.querySelector('#dsBox').style.overflow = 'hidden';
    const note = el.querySelector('#dsSt');
    return cssGen(el, ctx, () => {
      const blur = el.querySelector('#dsBlur').value, op = el.querySelector('#dsOp').value, tint = el.querySelector('#dsCard').value;
      ['dsBlur', 'dsOp'].forEach((k) => { const v = el.querySelector('#' + k + 'V'); if (v) v.textContent = el.querySelector('#' + k).value; });
      note.innerHTML = 'Preview renders over a gradient page; the CSS below is what you paste into your own page.';
      return `.glass {\n  background: ${tint}${Math.round(op * 2.55).toString(16).padStart(2, '0')};\n  backdrop-filter: blur(${blur}px);\n  -webkit-backdrop-filter: blur(${blur}px);\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  border-radius: 16px;\n}`;
    });
  }
};

DS['neumorphism-generator'] = {
  r: () => `<div class="row-2">${dsColor('dsBg2', 'Surface color', '#e0e0e0')}${sel2Field('dsKind', 'Style', [['flat', 'Flat'], ['concave', 'Concave'], ['convex', 'Convex'], ['pressed', 'Pressed']], 'flat')}</div>
    ${dsRange('dsDist', 'Distance (px)', 2, 30, 10)}${dsPrev('width:150px;height:90px;')}${dsOutBox}`,
  m: (el, tool, ctx) => cssGen(el, ctx, () => {
    const bg = el.querySelector('#dsBg2').value, kind = el.querySelector('#dsKind').value, d = +el.querySelector('#dsDist').value;
    el.querySelector('#dsDistV') && (el.querySelector('#dsDistV').textContent = d);
    const box = el.querySelector('#dsBox');
    box.style.background = bg; box.style.borderRadius = '14px';
    let css = `background: ${bg};\nborder-radius: 14px;\n`;
    if (kind === 'flat') { box.style.boxShadow = `${d}px ${d}px ${2 * d}px #bebebe, -${d}px -${d}px ${2 * d}px #ffffff`; css += `box-shadow: ${d}px ${d}px ${2 * d}px #bebebe, -${d}px -${d}px ${2 * d}px #ffffff;`; }
    else if (kind === 'pressed') { box.style.boxShadow = `inset ${d}px ${d}px ${2 * d}px #bebebe, inset -${d}px -${d}px ${2 * d}px #ffffff`; css += `box-shadow: inset ${d}px ${d}px ${2 * d}px #bebebe, inset -${d}px -${d}px ${2 * d}px #ffffff;`; }
    else { box.style.boxShadow = `${d}px ${d}px ${2 * d}px #bebebe, -${d}px -${d}px ${2 * d}px #ffffff` + (kind === 'convex' ? ', inset 2px 2px 4px #ffffff, inset -2px -2px 4px #bebebe' : ', inset -2px -2px 4px #ffffff, inset 2px 2px 4px #bebebe'); css += `box-shadow: ${d}px ${d}px ${2 * d}px #bebebe, -${d}px -${d}px ${2 * d}px #ffffff;`; }
    return css;
  })
};
function sel2Field(id, label, opts, val) {
  return `<div><label class="field-label">${label}</label><select id="${id}" class="input">${opts.map(([v, l]) => `<option value="${v}" ${v === val ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`;
}

DS['neo-brutalism-generator'] = {
  r: () => `<div class="row-2">${dsColor('dsBg3', 'Surface', '#ffe135')}${dsColor('dsInk', 'Border/shadow', '#0f0f0f')}</div>
    <div class="row-2">${dsRange('dsBw', 'Border width (px)', 1, 8, 3)}${dsRange('dsSw', 'Shadow size (px)', 0, 14, 5)}</div>
    ${dsPrev('width:180px;height:90px;')}${dsOutBox}`,
  m: (el, tool, ctx) => cssGen(el, ctx, () => {
    const bg = el.querySelector('#dsBg3').value, ink = el.querySelector('#dsInk').value, bw = el.querySelector('#dsBw').value, sw = el.querySelector('#dsSw').value;
    ['dsBw', 'dsSw'].forEach((k) => { const v = el.querySelector('#' + k + 'V'); if (v) v.textContent = el.querySelector('#' + k).value; });
    const box = el.querySelector('#dsBox');
    box.style.background = bg; box.style.border = `${bw}px solid ${ink}`; box.style.boxShadow = `${sw}px ${sw}px 0 ${ink}`;
    return `.neo-card {\n  background: ${bg};\n  border: ${bw}px solid ${ink};\n  box-shadow: ${sw}px ${sw}px 0 ${ink};\n  transition: transform .1s ease, box-shadow .1s ease;\n}\n.neo-card:hover {\n  transform: translate(-2px, -2px);\n  box-shadow: ${+sw + 2}px ${+sw + 2}px 0 ${ink};\n}`;
  })
};

DS['css-button-generator'] = {
  r: () => `<div class="row-2">${dsColor('dsBtnBg', 'Button color', '#ffe135')}${dsColor('dsBtnInk', 'Text / border', '#0f0f0f')}</div>
    ${sel2Field('dsBtnKind', 'Style', [['solid', 'Solid'], ['outline', 'Outline'], ['soft', 'Soft'], ['neo', 'Neo-brutalist']], 'neo')}${dsPrev('width:180px;height:80px;')}${dsOutBox}`,
  m: (el, tool, ctx) => cssGen(el, ctx, () => {
    const bg = el.querySelector('#dsBtnBg').value, ink = el.querySelector('#dsBtnInk').value, kind = el.querySelector('#dsBtnKind').value;
    const box = el.querySelector('#dsBox');
    let css = `.btn {\n  font-weight: 800;\n  padding: 10px 18px;\n  border-radius: 9px;\n  cursor: pointer;\n`;
    if (kind === 'solid') { box.style.cssText = `background:${bg};color:${ink};border-radius:9px;padding:10px 18px;font-weight:800;`; css += `  background: ${bg};\n  color: ${ink};\n}\n.btn:hover { filter: brightness(0.95); }`; }
    else if (kind === 'outline') { box.style.cssText = `background:transparent;color:${ink};border:2.5px solid ${ink};border-radius:9px;padding:10px 18px;font-weight:800;`; css += `  background: transparent;\n  color: ${ink};\n  border: 2.5px solid ${ink};\n}\n.btn:hover { background: ${ink}; color: ${bg}; }`; }
    else if (kind === 'soft') { box.style.cssText = `background:${ink}14;color:${ink};border-radius:12px;padding:10px 18px;font-weight:800;`; css += `  background: ${ink}14;\n  color: ${ink};\n}\n.btn:hover { background: ${ink}26; }`; }
    else { box.style.cssText = `background:${bg};color:${ink};border:3px solid ${ink};box-shadow:5px 5px 0 ${ink};border-radius:9px;padding:10px 18px;font-weight:800;`; css += `  background: ${bg};\n  color: ${ink};\n  border: 3px solid ${ink};\n  box-shadow: 5px 5px 0 ${ink};\n}\n.btn:hover { transform: translate(-2px, -2px); box-shadow: 7px 7px 0 ${ink}; }`; }
    return css;
  })
};

DS['css-blob-generator'] = {
  r: () => `<div class="row-2">${dsColor('dsBlob', 'Blob color', '#00a8b5')}${dsRange('dsSeed', 'Seed', 1, 99, 42)}</div>
    ${dsRange('dsSmooth', 'Smoothness', 20, 60, 38)}${dsPrev('')}<div id="dsSt" class="status-line"></div>${dsOutBox}`,
  m: (el, tool, ctx) => {
    const box = el.querySelector('#dsBox'), note = el.querySelector('#dsSt');
    return cssGen(el, ctx, () => {
      const color = el.querySelector('#dsBlob').value, seed = +el.querySelector('#dsSeed').value, sm = +el.querySelector('#dsSmooth').value;
      ['dsSeed', 'dsSmooth'].forEach((k) => { const v = el.querySelector('#' + k + 'V'); if (v) v.textContent = el.querySelector('#' + k).value; });
      const rnd = (i) => { const x = Math.sin(seed * 99.7 + i * 12.3) * 43758.5453; return x - Math.floor(x); };
      const radii = Array.from({ length: 8 }, (_, i) => Math.round(sm + rnd(i) * (100 - sm)));
      const css = `border-radius: ${radii[0]}% ${radii[1]}% ${radii[2]}% ${radii[3]}% / ${radii[4]}% ${radii[5]}% ${radii[6]}% ${radii[7]}%;`;
      box.innerHTML = `<div style="width:130px;height:130px;background:${color};border-radius:${radii[0]}% ${radii[1]}% ${radii[2]}% ${radii[3]}% / ${radii[4]}% ${radii[5]}% ${radii[6]}% ${radii[7]}%;"></div>`;
      note.textContent = 'Pure CSS — no SVG needed. Re-seed for a different shape.';
      return `.blob {\n  width: 200px;\n  height: 200px;\n  background: ${color};\n  ${css}\n}`;
    });
  }
};

const noiseDataUri = (freq, mono) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='2'/%3E%3CfeColorMatrix type='saturate' values='${mono ? '0' : '1'}'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
DS['css-noise-generator'] = {
  r: () => `${dsRange('dsFreq', 'Grain frequency', 0.1, 2, 0.8)}<div class="modal-actions"><label class="chk-label"><input type="checkbox" id="dsMono" checked /> Monochrome grain</label></div>
    ${dsPrev('background:#ffe135;')}<div id="dsSt" class="status-line"></div>${dsOutBox}`,
  m: (el, tool, ctx) => {
    const note = el.querySelector('#dsSt');
    return cssGen(el, ctx, () => {
      const f = +el.querySelector('#dsFreq').value, mono = el.querySelector('#dsMono').checked;
      const uri = noiseDataUri(f, mono);
      el.querySelector('#dsBox').style.backgroundImage = uri;
      note.textContent = 'The SVG is inlined as a data URI — zero requests, works offline.';
      return `.grain {\n  background-image: ${uri};\n}`;
    });
  }
};
DS['noise-texture-generator'] = {
  r: () => `${dsRange('dsFreq2', 'Grain frequency', 0.1, 2, 0.8)}${dsRange('dsSize', 'Texture size (px)', 80, 400, 160, )}
    <div class="modal-actions"><button type="button" id="dsGo" class="btn btn-yellow">Download PNG</button></div>
    <div class="preview-box" style="display:flex;justify-content:center;"><canvas id="dsCv" width="160" height="160" style="border:2px solid #000;border-radius:8px;"></canvas></div>`,
  m: (el) => {
    const canvas = el.querySelector('#dsCv'), freq = el.querySelector('#dsFreq2'), size = el.querySelector('#dsSize');
    const draw = () => {
      const S = Math.max(80, +size.value || 160);
      canvas.width = S; canvas.height = S;
      const img = canvas.getContext('2d').createImageData(S, S);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = 128 + Math.round((Math.random() - 0.5) * 255 * Math.min(1, +freq.value));
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
      canvas.getContext('2d').putImageData(img, 0, 0);
    };
    freq.addEventListener('input', draw);
    size.addEventListener('input', draw);
    el.querySelector('#dsGo').onclick = () => { const a = document.createElement('a'); a.href = canvas.toDataURL('image/png'); a.download = 'noise-texture.png'; a.click(); };
    draw();
  }
};

const PATTERNS = {
  dots: (c) => `background-image: radial-gradient(${c} 1.5px, transparent 1.5px);\nbackground-size: 16px 16px;`,
  grid: (c) => `background-image:\n  linear-gradient(${c} 1px, transparent 1px),\n  linear-gradient(90deg, ${c} 1px, transparent 1px);\nbackground-size: 24px 24px;`,
  stripes: (c) => `background-image: repeating-linear-gradient(45deg, ${c} 0 10px, transparent 10px 20px);`,
  checks: (c) => `background-image:\n  linear-gradient(45deg, ${c} 25%, transparent 25%, transparent 75%, ${c} 75%),\n  linear-gradient(45deg, ${c} 25%, transparent 25%, transparent 75%, ${c} 75%);\nbackground-size: 24px 24px;\nbackground-position: 0 0, 12px 12px;`,
  waves: (c) => `background-image: repeating-radial-gradient(circle at 0 0, transparent 0, transparent 12px, ${c} 12px, ${c} 13px);\nbackground-size: 24px 24px;`
};
DS['pattern-generator'] = {
  r: () => `${sel2Field('dsPat', 'Pattern', Object.keys(PATTERNS).map((k) => [k, k[0].toUpperCase() + k.slice(1)]), 'dots')}${dsColor('dsPatC', 'Pattern color', '#0f0f0f')}
    ${dsPrev('background:#ffe135;')}${dsOutBox}`,
  m: (el, tool, ctx) => cssGen(el, ctx, () => {
    const kind = el.querySelector('#dsPat').value, c = el.querySelector('#dsPatC').value;
    el.querySelector('#dsBox').style.backgroundImage = 'none';
    el.querySelector('#dsBox').style.background = '#ffe135';
    el.querySelector('#dsBox').setAttribute('style', (el.querySelector('#dsBox').getAttribute('style') || '').split('background-image')[0]);
    el.querySelector('#dsBox').style.cssText += PATTERNS[kind](c).replace(/\n/g, ' ').replace(/background-image:/, 'background-image:').replace(/background-size:([^\n;]+)/g, 'background-size:$1');
    return PATTERNS[kind](c);
  })
};
DS['css-pattern-generator'] = DS['pattern-generator'];
DS['background-generator'] = {
  r: () => `${sel2Field('dsBgKind', 'Type', [['mesh', 'Mesh gradient'], ['linear', 'Linear gradient'], ['noise', 'Noise']], 'mesh')}${dsColor('dsBgA', 'Color A', '#ffe135')}${dsColor('dsBgB', 'Color B', '#ff6b6b')}${dsColor('dsBgC', 'Color C', '#00a8b5')}
    ${dsPrev('')}${dsOutBox}`,
  m: (el, tool, ctx) => cssGen(el, ctx, () => {
    const kind = el.querySelector('#dsBgKind').value, a = el.querySelector('#dsBgA').value, b = el.querySelector('#dsBgB').value, c = el.querySelector('#dsBgC').value;
    const box = el.querySelector('#dsBox');
    let css;
    if (kind === 'mesh') { css = `background:\n  radial-gradient(at 20% 25%, ${a} 0px, transparent 55%),\n  radial-gradient(at 80% 20%, ${b} 0px, transparent 50%),\n  radial-gradient(at 65% 85%, ${c} 0px, transparent 50%),\n  ${a};`; box.style.background = `radial-gradient(at 20% 25%, ${a} 0px, transparent 55%), radial-gradient(at 80% 20%, ${b} 0px, transparent 50%), radial-gradient(at 65% 85%, ${c} 0px, transparent 50%), ${a}`; }
    else if (kind === 'linear') { css = `background: linear-gradient(135deg, ${a}, ${b});`; box.style.background = `linear-gradient(135deg, ${a}, ${b})`; }
    else { css = `background-image: ${noiseDataUri(0.8, false)};`; box.style.backgroundImage = noiseDataUri(0.8, false); }
    return css;
  })
};

DS['clamp-generator'] = {
  r: () => `<div class="row-2">${dsNum('dsMin', 'Min size (px)', '16', '1')}${dsNum('dsMax', 'Max size (px)', '48', '1')}</div>
    <div class="row-2">${dsNum('dsVmin', 'Viewport min (px)', '360', '1')}${dsNum('dsVmax', 'Viewport max (px)', '1200', '1')}</div>
    ${dsPrev('font-weight:900;')}<div id="dsSt" class="status-line"></div>${dsOutBox}`,
  m: (el, tool, ctx) => cssGen(el, ctx, () => {
    const mn = +el.querySelector('#dsMin').value, mx = +el.querySelector('#dsMax').value, vmin = +el.querySelector('#dsVmin').value, vmax = +el.querySelector('#dsVmax').value;
    const slope = (mx - mn) / (vmax - vmin);
    const vw = (slope * 100).toFixed(3);
    const remBase = 16;
    const interp = Math.min(mx, Math.max(mn, mn + slope * (window.innerWidth - vmin)));
    el.querySelector('#dsBox').textContent = 'Aa ' + Math.round(interp) + 'px';
    el.querySelector('#dsSt').textContent = `Right now (viewport ${innerWidth}px): ${Math.round(interp)}px`;
    return `font-size: clamp(${(mn / remBase).toFixed(3)}rem, calc(${(mn / remBase).toFixed(3)}rem + ${vw}vw), ${(mx / remBase).toFixed(3)}rem);`;
  })
};

DS['viewport-calculator'] = {
  r: () => `${dsNum('dsPx', 'Pixels', '375', '0.1')}${sel2Field('dsUnit', 'Unit', [['vw', 'vw (1% of viewport width)'], ['vh', 'vh (1% of viewport height)'], ['vmin', 'vmin'], ['vmax', 'vmax']], 'vw')}${dsStatOut()}`,
  m: (el, tool, ctx) => {
    const px = el.querySelector('#dsPx'), unit = el.querySelector('#dsUnit'), out = el.querySelector('#dsSt2');
    const run = () => {
      const base = { vw: innerWidth, vh: innerHeight, vmin: Math.min(innerWidth, innerHeight), vmax: Math.max(innerWidth, innerHeight) }[unit.value];
      const v = +px.value;
      out.innerHTML = `<div class="stat-box"><span>Viewport base</span><strong>${base}px</strong></div><div class="stat-box"><span>${v}px in ${unit.value}</span><strong>${(v / base * 100).toFixed(3)}${unit.value}</strong></div><div class="stat-box"><span>1${unit.value} in px</span><strong>${(base / 100).toFixed(2)}px</strong></div>`;
    };
    px.addEventListener('input', run); unit.addEventListener('change', run);
    window.addEventListener('resize', run);
    run();
  }
};
function dsStatOut() { return '<div id="dsSt2" class="stat-grid"></div>'; }

DS['grid-calculator'] = {
  r: () => `<div class="row-2">${dsNum('dsGsz', 'Grid size (px)', '8', '1')}${dsNum('dsVal', 'Value to snap (px)', '37', '0.1')}</div>${dsStatOut()}`,
  m: (el, tool, ctx) => {
    const g = el.querySelector('#dsGsz'), v = el.querySelector('#dsVal'), out = el.querySelector('#dsSt2');
    const run = () => {
      const gs = Math.max(1, +g.value), val = +v.value;
      const snapped = Math.round(val / gs) * gs;
      out.innerHTML = `<div class="stat-box"><span>Snapped</span><strong>${snapped}px</strong></div><div class="stat-box"><span>Grid units</span><strong>${(snapped / gs)}</strong></div><div class="stat-box"><span>Offset</span><strong>${(snapped - val).toFixed(1)}px</strong></div>`;
    };
    g.addEventListener('input', run); v.addEventListener('input', run); run();
  }
};

DS['golden-ratio'] = {
  r: () => `${dsNum('dsVal2', 'Base size (px)', '16', '0.1')}${dsStatOut()}`,
  m: (el, tool, ctx) => {
    const v = el.querySelector('#dsVal2'), out = el.querySelector('#dsSt2');
    const run = () => {
      const base = +v.value, phi = 1.6180339887;
      out.innerHTML = [[-4, 'φ⁴ down'], [-3, 'φ³ down'], [-2, 'φ² down'], [-1, 'φ down'], [0, 'Base'], [1, 'φ up'], [2, 'φ² up'], [3, 'φ³ up'], [4, 'φ⁴ up']].map(([e, l]) => { const val = base * Math.pow(phi, e); return `<div class="stat-box"><span>${l}</span><strong>${val.toFixed(2)}px · ${(val / 16).toFixed(3)}rem</strong></div>`; }).join('');
    };
    v.addEventListener('input', run); run();
  }
};

DS['px-to-rem'] = {
  r: () => `<div class="row-2">${dsNum('dsPx2', 'Pixels', '24', '0.1')}${dsNum('dsRoot2', 'Root size (px)', '16', '1')}</div>${dsStatOut()}`,
  m: (el, tool, ctx) => {
    const px = el.querySelector('#dsPx2'), root = el.querySelector('#dsRoot2'), out = el.querySelector('#dsSt2');
    const run = () => {
      const p = +px.value, r = Math.max(1, +root.value);
      out.innerHTML = `<div class="stat-box"><span>rem</span><strong>${(p / r).toFixed(4)}rem</strong></div><div class="stat-box"><span>em (from root)</span><strong>${(p / r).toFixed(4)}em</strong></div><div class="stat-box"><span>Reverse: ${(p / r).toFixed(4)}rem is</span><strong>${((p / r) * r).toFixed(2)}px</strong></div>`;
    };
    px.addEventListener('input', run); root.addEventListener('input', run); run();
  }
};

DS['color-blindness-simulator'] = {
  r: () => `${dsColor('dsCbsC', 'Color to simulate', '#ff6b6b')}${dsStatOut()}`,
  m: (el, tool, ctx) => {
    const c = el.querySelector('#dsCbsC'), out = el.querySelector('#dsSt2');
    const hex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const MATRICES = {
      'Protanopia (no red)': [0.567, 0.433, 0, 0.558, 0.442, 0, 0, 0.242, 0.758],
      'Deuteranopia (no green)': [0.625, 0.375, 0, 0.7, 0.3, 0, 0, 0.3, 0.7],
      'Tritanopia (no blue)': [0.95, 0.05, 0, 0, 0.433, 0.567, 0, 0.475, 0.525]
    };
    const run = () => {
      const [r, g, b] = hex2rgb(c.value);
      const rows = [['Normal', c.value]];
      for (const [name, m] of Object.entries(MATRICES)) {
        const rr = Math.min(255, Math.round(r * m[0] + g * m[1] + b * m[2]));
        const gg = Math.min(255, Math.round(r * m[3] + g * m[4] + b * m[5]));
        const bb = Math.min(255, Math.round(r * m[6] + g * m[7] + b * m[8]));
        const hex = '#' + [rr, gg, bb].map((x) => x.toString(16).padStart(2, '0')).join('');
        rows.push([name, hex]);
      }
      out.innerHTML = rows.map(([l, hex]) => `<div class="stat-box"><span>${l}</span><strong><span style="display:inline-block;width:14px;height:14px;background:${hex};border:1.5px solid #000;vertical-align:middle;margin-right:6px;"></span>${hex}</strong></div>`).join('');
    };
    c.addEventListener('input', run); run();
  }
};

DS['svg-inspector'] = {
  r: () => `
    <label class="field-label">SVG Source</label>
    <textarea id="dsIn2" class="textarea" style="min-height:130px;">${'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="4" y="4" width="56" height="56" rx="10" fill="#FFE135" stroke="#000" stroke-width="4"/><circle cx="32" cy="32" r="8" fill="#000"/></svg>'}</textarea>
    <div id="dsSt2" class="stat-grid"></div>
    <div id="dsSafe" class="status-line"></div>
    <label class="field-label">Rendered Preview</label>
    <div id="dsPrev2" class="preview-box" style="display:flex;justify-content:center;"></div>`,
  m: (el) => {
    const inp = el.querySelector('#dsIn2'), st = el.querySelector('#dsSt2'), safe = el.querySelector('#dsSafe'), prev = el.querySelector('#dsPrev2');
    const run = () => {
      const src = inp.value;
      const doc = new DOMParser().parseFromString(src, 'image/svg+xml');
      const err = doc.querySelector('parsererror');
      if (err) { st.innerHTML = `<div class="stat-box"><span>XML</span><strong>Not well-formed</strong></div>`; safe.innerHTML = '<span class="badge-fail">Fix the XML syntax first</span>'; prev.innerHTML = ''; return; }
      const svg = doc.documentElement;
      const vb = svg.getAttribute('viewBox') || '—';
      let [w, h] = [svg.getAttribute('width'), svg.getAttribute('height')];
      const counts = {};
      doc.querySelectorAll('*').forEach((n) => { const t = n.nodeName; counts[t] = (counts[t] || 0) + 1; });
      const els = Object.entries(counts).filter(([k]) => k !== 'svg').map(([k, v]) => `${k}×${v}`).join(', ') || 'no child elements';
      st.innerHTML = `<div class="stat-box"><span>viewBox</span><strong>${vb}</strong></div><div class="stat-box"><span>width/height attrs</span><strong>${w || '—'} / ${h || '—'}</strong></div><div class="stat-box"><span>Elements</span><strong>${els}</strong></div>`;
      const scripts = doc.querySelectorAll('script').length;
      const ext = [...doc.querySelectorAll('*')].filter((n) => [...n.attributes || []].some((a) => /^(xlink:href|href)$/.test(a.name) && /^\s*(https?:)?\/\//.test(a.value))).length;
      const foreign = doc.querySelectorAll('foreignObject').length;
      safe.innerHTML = `<span class="badge-${scripts || ext || foreign ? 'fail' : 'pass'}">${scripts || ext || foreign ? 'Caution' : 'Safe'}</span> ${scripts ? scripts + ' <script> tag(s) — ' : ''}${ext ? ext + ' external reference(s) — ' : ''}${foreign ? foreign + ' foreignObject — ' : ''}${scripts || ext || foreign ? 'strip these before inlining' : 'no scripts, external references or foreignObject'}`;
      const clean = src.replace(/<script[\s\S]*?<\/script>/gi, '');
      prev.innerHTML = clean;
    };
    inp.addEventListener('input', run); run();
  }
};

const DESIGN_ENGINE_CUSTOM = DSX;

DS['svg-to-png'] = {
  r: () => `
    ${dsNum('dsW3', 'Output width (px)', '256', '1')}
    <div class="modal-actions"><button type="button" id="dsGo2" class="btn btn-yellow" disabled>Download PNG</button></div>
    <div id="dsSt" class="status-line">Paste an SVG below; it is rasterized locally on a canvas.</div>
    <label class="field-label">SVG Source</label>
    <textarea id="dsIn3" class="textarea" style="min-height:110px;">${'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="4" y="4" width="56" height="56" rx="10" fill="#FFE135" stroke="#000" stroke-width="4"/><circle cx="32" cy="32" r="8" fill="#000"/></svg>'}</textarea>`,
  m: (el) => {
    const inp = el.querySelector('#dsIn3'), wEl = el.querySelector('#dsW3'), btn = el.querySelector('#dsGo2'), st = el.querySelector('#dsSt');
    let url = null;
    const run = () => {
      const src = inp.value.trim();
      const W = Math.max(16, +wEl.value || 256);
      if (!src.includes('<svg')) { btn.disabled = true; st.innerHTML = 'Paste a valid SVG source.'; return; }
      const img = new Image();
      const blob = new Blob([src], { type: 'image/svg+xml' });
      url = URL.createObjectURL(blob);
      img.onload = () => {
        const ratio = img.height && img.width ? img.height / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = W; canvas.height = Math.max(1, Math.round(W * ratio));
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((b) => {
          if (!b) { st.innerHTML = '<span class="badge-fail">Could not rasterize</span>'; return; }
          url = URL.createObjectURL(b);
          btn.disabled = false;
          st.innerHTML = `<span class="badge-pass">Ready</span> ${canvas.width}×${canvas.height}px PNG`;
          btn.onclick = () => { const a = document.createElement('a'); a.href = url; a.download = 'svg-export.png'; a.click(); };
        });
      };
      img.onerror = () => { btn.disabled = true; st.innerHTML = '<span class="badge-fail">Invalid SVG — check the markup</span>'; };
      img.src = url;
    };
    inp.addEventListener('input', run);
    wEl.addEventListener('input', run);
    run();
  }
};
