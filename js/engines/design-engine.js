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
