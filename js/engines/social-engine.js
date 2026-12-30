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
      <div><label class="field-label">Base URL</label><input id="scUrl" class="input" value="https://toolkraft.cc" /></div>
    </div>
    <div class="modal-actions">
      <input id="scUtm" class="input" readonly style="flex:1;" />
      <button type="button" id="scCopy" class="btn btn-lavender">Copy UTM URL</button>
    </div>
  `;
}

export function mount(el, tool, { copyText }) {
  const custom = SCX[tool.id];
  if (custom && custom.m) return custom.m(el, tool, { copyText });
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
      const u = new URL(url.value.trim() || 'https://toolkraft.cc');
      u.searchParams.set('utm_source', src.value.trim() || 'social');
      utm.value = u.toString();
    } catch { utm.value = 'Enter valid URL'; }
  };
  [txt, src, url].forEach((n) => n.addEventListener('input', run));
  el.querySelector('#scCopy').onclick = () => copyText(utm.value);
  run();
}

/* ==========================================================================
   Per-tool implementations for the social text tools that previously got
   the generic counter/UTM UI. Checked before the legacy dispatch.
   ========================================================================== */
const SCX = {};
const scArea = (id, label, val = '') =>
  `<label class="field-label">${label}</label><textarea id="${id}" class="textarea">${String(val).replace(/</g, '&lt;')}</textarea>`;
const scOut = '<label class="field-label">Output</label><textarea id="scOut" class="textarea" readonly></textarea>';
const scCopyBtn = '<div class="modal-actions"><button type="button" id="scCopy" class="btn btn-lavender">Copy Output</button></div>';
const scSt = '<div id="scStats" class="stat-grid"></div>';
const scBoxes = (items) => items.map(([l, v]) => `<div class="stat-box"><span>${l}</span><strong>${v}</strong></div>`).join('');
function scWire(el, { copyText }, run) {
  const inp = el.querySelector('#scTxt') || el.querySelector('#scIn');
  const out = el.querySelector('#scOut');
  const apply = () => { const r = run(inp.value); out.value = r.text; el.querySelector('#scStats').innerHTML = r.stats; };
  inp.addEventListener('input', apply);
  el.querySelector('#scCopy').onclick = () => copyText(out.value);
  apply();
}
const SC = SCX;

const PLATFORM_LIMITS = [['X (Twitter)', 280], ['X premium', 25000], ['Instagram caption', 2200], ['Instagram comment', 300], ['LinkedIn post', 3000], ['LinkedIn headline', 220], ['Facebook post', 63206], ['TikTok caption', 2200], ['YouTube title', 100], ['YouTube description', 5000], ['Threads', 500], ['Bluesky', 300]];
SC['social-character-counter'] = {
  r: () => `${scArea('scIn', 'Your post text', 'Writing once, posting everywhere — here are the exact limits.')}${scSt}`,
  m: (el, tool, ctx) => {
    const inp = el.querySelector('#scIn'), st = el.querySelector('#scStats');
    const run = () => {
      const len = inp.value.length;
      st.innerHTML = `<div class="stat-box"><span>Length</span><strong>${len} chars</strong></div><div class="stat-box"><span>Words</span><strong>${inp.value.trim() ? inp.value.trim().split(/\s+/).length : 0}</strong></div>` +
        PLATFORM_LIMITS.map(([p, lim]) => `<div class="stat-box"><span>${p} (${lim})</span><strong style="color:${len > lim ? '#b00' : 'inherit'}">${len > lim ? 'over by ' + (len - lim) : lim - len + ' left'}</strong></div>`).join('');
    };
    inp.addEventListener('input', run); run();
  }
};
SC['caption-formatter'] = {
  r: () => `${scArea('scIn', 'Raw caption', 'my new product   launch!!!   #launch #local #tools check it out at toolkraft.cc #Local')}${scOut}${scCopyBtn}${scSt}`,
  m: (el, tool, ctx) => scWire(el, ctx, (v) => {
    const tags = [...new Set((v.match(/#[A-Za-z0-9_]+/g) || []).map((t) => t.toLowerCase()))];
    const tagsLine = tags.join(' ');
    let body = v.replace(/#[A-Za-z0-9_]+/g, '').replace(/\s+/g, ' ').replace(/\s+([,.!?])/g, '$1').replace(/([!.?])\1+/g, '$1').trim();
    body = body.charAt(0).toUpperCase() + body.slice(1);
    const text = body + (tagsLine ? '\n\n' + tagsLine : '');
    return { text, stats: scBoxes([['Hashtags', tags.length], ['Caption chars', body.length], ['Total chars', text.length]]) };
  })
};
SC['line-break-formatter'] = {
  r: () => `${scArea('scIn', 'Text with wall-of-words or odd breaks', 'Line one. Line two. Line three. Line four should probably be its own line in an IG caption.')}${scOut}${scCopyBtn}${scSt}`,
  m: (el, tool, ctx) => scWire(el, ctx, (v) => {
    const sentences = v.replace(/\n+/g, ' ').split(/(?<=[.!?])\s+/).filter(Boolean);
    const text = sentences.join('\n');
    return { text, stats: scBoxes([['Lines out', sentences.length], ['Chars', text.length]]) };
  })
};
SC['hashtag-formatter'] = {
  r: () => `${scArea('scIn', 'Hashtags (any casing, any order)', '#LocalTools #localtools #Web_Dev   #tools #100%local')}${scOut}${scCopyBtn}${scSt}`,
  m: (el, tool, ctx) => scWire(el, ctx, (v) => {
    const raw = v.match(/#?[A-Za-z0-9_]+/g) || [];
    const cleaned = [...new Set(raw.map((t) => t.replace(/^#+/, '')).filter(Boolean).map((t) => '#' + t))];
    const pascal = cleaned.map((t) => '#' + t.slice(1).replace(/[_-]?([a-z0-9])/gi, (m, c) => c.toUpperCase()));
    const text = cleaned.join(' ') + '\n\nReadable (CamelCase):\n' + pascal.join(' ');
    return { text, stats: scBoxes([['Unique hashtags', cleaned.length], ['Duplicates removed', raw.length - cleaned.length]]) };
  })
};
SC['thread-splitter'] = {
  r: () => `${scArea('scIn', 'Long text to split into a thread', 'Point one: client-side tools keep data private. Point two: no uploads means no breach risk. Point three: offline still works. Point four: zero server costs.')}${scArea('scLimit', 'Max characters per post', '280')}${scOut}${scCopyBtn}${scSt}`,
  m: (el, tool, ctx) => scWire(el, ctx, (v) => {
    const limit = Math.max(20, +el.querySelector('#scLimit').value || 280);
    const words = v.split(/\s+/);
    const posts = [];
    let cur = '';
    for (const w of words) {
      if ((cur + ' ' + w).trim().length > limit - 8) { if (cur) posts.push(cur.trim()); cur = w; }
      else cur = (cur + ' ' + w).trim();
    }
    if (cur) posts.push(cur.trim());
    const text = posts.map((p, i) => `${i + 1}/${posts.length} ${p}`).join('\n\n---\n\n');
    return { text, stats: scBoxes([['Posts', posts.length], ['Longest post', Math.max(...posts.map((p) => p.length)) + ' chars'], ['Limit', limit]]) };
  })
};
const SOCIAL_ENGINE_CUSTOM = SCX;
