export function render(tool) {
  const isImage = tool.id.includes('image') || tool.id.includes('banner') || tool.id.includes('thumbnail') || tool.id.includes('avatar') || tool.id.includes('cover') || tool.id.includes('og');
  if (isImage) {
    return `
      <div class="row-2">
        <div>
          <label class="field-label">Platform Preset</label>
          <select id="scSize" class="input">
            <option value="1080x1080">Instagram Post (1080×1080)</option>
            <option value="1200x675">X / Twitter Post (1200×675)</option>
            <option value="1200x627">LinkedIn / OG (1200×627)</option>
            <option value="1280x720">YouTube Thumb (1280×720)</option>
            <option value="1080x1920">Story / Reels (1080×1920)</option>
          </select>
        </div>
        <div><label class="field-label">Background</label><input id="scBg" type="color" value="#FFE135" class="color-well" /></div>
      </div>
      <label class="field-label">Headline</label>
      <input id="scHead" class="input" value="SHIP FASTER WITH TOOL KRAFT" />
      <canvas id="scCanvas" style="max-width:100%;max-height:220px;border:2px solid #000;border-radius:8px;margin:0 auto;"></canvas>
      <div class="modal-actions"><a id="scDl" class="btn btn-yellow" download="social-graphic.png">Download PNG</a></div>
    `;
  }
  return `
    <label class="field-label">Social Post / Caption / URL</label>
    <textarea id="scTxt" class="textarea">Launching 576 free browser-based tools with Tool Kraft! Zero uploads, zero signups. #webdev #opensource</textarea>
    <div id="scStats" class="stat-grid"></div>
    <div class="row-2">
      <div><label class="field-label">UTM Source</label><input id="scSrc" class="input" value="twitter" /></div>
      <div><label class="field-label">Base URL</label><input id="scUrl" class="input" value="https://toolkraft.app" /></div>
    </div>
    <div class="modal-actions">
      <input id="scUtm" class="input" readonly style="flex:1;" />
      <button type="button" id="scCopy" class="btn btn-lavender">Copy UTM URL</button>
    </div>
  `;
}

export function mount(el, tool, { copyText }) {
  const c = el.querySelector('#scCanvas');
  if (c) {
    const sz = el.querySelector('#scSize'), bg = el.querySelector('#scBg'), hd = el.querySelector('#scHead'), dl = el.querySelector('#scDl');
    const draw = () => {
      const [W, H] = sz.value.split('x').map(Number);
      c.width = W; c.height = H;
      const ctx = c.getContext('2d');
      ctx.fillStyle = bg.value; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#000'; ctx.lineWidth = Math.max(8, W / 80); ctx.strokeRect(24, 24, W - 48, H - 48);
      ctx.fillStyle = '#000'; ctx.font = `900 ${Math.round(W / 16)}px Inter, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(hd.value.slice(0, 42), W / 2, H / 2);
      dl.href = c.toDataURL('image/png');
    };
    sz.onchange = bg.oninput = hd.oninput = draw; draw(); return;
  }

  const txt = el.querySelector('#scTxt'), stats = el.querySelector('#scStats'), src = el.querySelector('#scSrc'), url = el.querySelector('#scUrl'), utm = el.querySelector('#scUtm');
  const run = () => {
    const len = txt.value.length;
    stats.innerHTML = `
      <div class="stat-box"><span>Length</span><strong>${len}</strong></div>
      <div class="stat-box"><span>X (280)</span><strong>${280 - len} left</strong></div>
      <div class="stat-box"><span>LinkedIn (3000)</span><strong>${3000 - len} left</strong></div>
      <div class="stat-box"><span>Instagram (2200)</span><strong>${2200 - len} left</strong></div>
    `;
    try {
      const u = new URL(url.value.trim() || 'https://toolkraft.app');
      u.searchParams.set('utm_source', src.value.trim() || 'social');
      utm.value = u.toString();
    } catch { utm.value = 'Enter valid URL'; }
  };
  [txt, src, url].forEach((n) => n.addEventListener('input', run));
  el.querySelector('#scCopy').onclick = () => copyText(utm.value);
  run();
}
