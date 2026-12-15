export const EXTRA_TOOL_IDS = new Set([
  'llm-token-counter', 'env-file-editor', 'json-schema-validator', 'git-command-builder',
  'docker-compose-gen', 'cors-header-generator', 'robots-txt-generator', 'meta-tag-generator',
  'readme-generator', 'changelog-generator', 'csp-header-builder', 'css-grid-generator',
  'flexbox-playground', 'tailwind-color-matcher', 'svg-to-jsx', 'mermaid-editor',
  'srt-subtitle-editor', 'vtt-to-srt', 'resume-builder', 'whiteboard-sketch'
]);

const TW_COLORS = [
  ['slate-900','#0f172a'],['slate-500','#64748b'],['slate-100','#f1f5f9'],
  ['red-500','#ef4444'],['red-400','#f87171'],['orange-500','#f97316'],
  ['amber-400','#fbbf24'],['yellow-300','#fde047'],['yellow-400','#facc15'],
  ['lime-400','#a3e635'],['green-500','#22c55e'],['emerald-500','#10b981'],
  ['teal-500','#14b8a6'],['cyan-500','#06b6d4'],['sky-500','#0ea5e9'],
  ['blue-500','#3b82f6'],['indigo-500','#6366f1'],['violet-500','#8b5cf6'],
  ['purple-400','#c084fc'],['fuchsia-500','#d946ef'],['pink-500','#ec4899'],
  ['rose-400','#fb7185'],['rose-500','#f43f5e'],['neutral-900','#171717'],['white','#ffffff']
];

export function render(tool, init) {
  switch (tool.id) {
    case 'llm-token-counter':
      return `
        <label class="field-label">Prompt / Context Text</label>
        <textarea id="exIn" class="textarea">${typeof init === 'string' ? init : 'Summarize the architecture of Tool Kraft, a 576-tool client-side web utility suite.'}</textarea>
        <div id="exStats" class="stat-grid"></div>
      `;
    case 'env-file-editor':
      return `
        <label class="field-label">.env Input</label>
        <textarea id="exIn" class="textarea">${typeof init === 'string' ? init : 'PORT=4173\nAPI_KEY=sk_live_secret_12345\nDATABASE_URL=postgres://user:pass@localhost/db'}</textarea>
        <div class="modal-actions">
          <button type="button" id="exMask" class="btn btn-yellow">Mask Secrets</button>
          <button type="button" id="exSort" class="btn btn-white">Sort Keys</button>
          <button type="button" id="exJson" class="btn btn-white">→ JSON</button>
          <button type="button" id="exDocker" class="btn btn-white">→ Docker -e</button>
          <button type="button" id="exCopy" class="btn btn-lavender">Copy</button>
        </div>
        <textarea id="exOut" class="textarea" readonly></textarea>
      `;
    case 'json-schema-validator':
      return `
        <div class="row-2">
          <div><label class="field-label">JSON Payload</label><textarea id="exA" class="textarea">{"name":"Tool Kraft","tools":576}</textarea></div>
          <div><label class="field-label">JSON Schema</label><textarea id="exB" class="textarea">{"type":"object","required":["name","tools"],"properties":{"name":{"type":"string"},"tools":{"type":"number"}}}</textarea></div>
        </div>
        <div id="exSt" class="status-line"></div>
      `;
    case 'git-command-builder':
      return `
        <div class="row-2">
          <div>
            <label class="field-label">Task</label>
            <select id="exSel" class="input">
              <option value="git reset --soft HEAD~1">Undo last commit (keep staged)</option>
              <option value="git rebase -i HEAD~3">Interactive rebase last 3 commits</option>
              <option value="git stash push -u -m &quot;wip&quot;">Stash tracked + untracked files</option>
              <option value="git push origin --delete BRANCH">Delete remote branch</option>
              <option value="git cherry-pick HASH">Cherry-pick a commit</option>
              <option value="git log --oneline --graph --decorate -n 15">Pretty commit graph</option>
            </select>
          </div>
          <div><label class="field-label">Branch / Hash</label><input id="exRef" class="input" value="feature/ui" /></div>
        </div>
        <div class="modal-actions"><input id="exOut" class="input" readonly style="flex:1;" /><button type="button" id="exCopy" class="btn btn-lavender">Copy</button></div>
      `;
    case 'docker-compose-gen':
      return `
        <div class="modal-actions">
          <label class="chk-label"><input type="checkbox" class="dc-s" value="postgres" checked /> Postgres 16</label>
          <label class="chk-label"><input type="checkbox" class="dc-s" value="redis" checked /> Redis 7</label>
          <label class="chk-label"><input type="checkbox" class="dc-s" value="nginx" /> Nginx</label>
          <button type="button" id="exCopy" class="btn btn-lavender">Copy YAML</button>
        </div>
        <textarea id="exOut" class="textarea" readonly style="min-height:170px;"></textarea>
      `;
    case 'cors-header-generator':
      return `
        <div class="row-2">
          <div><label class="field-label">Allowed Origin</label><input id="exOri" class="input" value="https://toolkraft.app" /></div>
          <div><label class="field-label">Target</label><select id="exPlat" class="input"><option value="express">Express.js</option><option value="nginx">Nginx</option><option value="worker">Cloudflare Worker</option></select></div>
        </div>
        <div class="modal-actions"><button type="button" id="exCopy" class="btn btn-lavender">Copy Snippet</button></div>
        <textarea id="exOut" class="textarea" readonly></textarea>
      `;
    case 'robots-txt-generator':
      return `
        <div class="modal-actions">
          <label class="chk-label"><input type="checkbox" id="rbAdmin" checked /> Disallow /admin</label>
          <label class="chk-label"><input type="checkbox" id="rbAi" /> Block GPTBot &amp; ClaudeBot</label>
          <button type="button" id="exCopy" class="btn btn-lavender">Copy</button>
        </div>
        <label class="field-label">Sitemap URL</label>
        <input id="rbMap" class="input" value="https://toolkraft.app/sitemap.xml" />
        <textarea id="exOut" class="textarea" readonly></textarea>
      `;
    case 'meta-tag-generator':
      return `
        <div class="row-2">
          <div><label class="field-label">Page Title</label><input id="mtT" class="input" value="Tool Kraft | 576 Free Tools" /></div>
          <div><label class="field-label">Canonical URL</label><input id="mtU" class="input" value="https://toolkraft.app/" /></div>
        </div>
        <label class="field-label">Description</label>
        <input id="mtD" class="input" value="Free 100% client-side developer, PDF, and image tools." />
        <div class="modal-actions"><button type="button" id="exCopy" class="btn btn-lavender">Copy HTML Meta</button></div>
        <textarea id="exOut" class="textarea" readonly></textarea>
      `;
    case 'readme-generator':
      return `
        <div class="row-2">
          <div><label class="field-label">Project Name</label><input id="rmN" class="input" value="Tool Kraft" /></div>
          <div><label class="field-label">Install Command</label><input id="rmI" class="input" value="python3 -m http.server 4173" /></div>
        </div>
        <label class="field-label">Tagline</label>
        <input id="rmD" class="input" value="576 fast, 100% client-side web utility tools." />
        <div class="modal-actions"><button type="button" id="exCopy" class="btn btn-lavender">Copy README.md</button></div>
        <textarea id="exOut" class="textarea" readonly></textarea>
      `;
    case 'changelog-generator':
      return `
        <label class="field-label">Version</label><input id="clV" class="input" value="v1.2.0" style="max-width:140px;" />
        <label class="field-label">Commit Lines (feat: / fix: / docs:)</label>
        <textarea id="clIn" class="textarea">feat: add 20 new dev and design tools\nfix: normalize sha256 search ranking\ndocs: add llms.txt and sitemap.xml</textarea>
        <div class="modal-actions"><button type="button" id="exCopy" class="btn btn-lavender">Copy Markdown</button></div>
        <textarea id="exOut" class="textarea" readonly></textarea>
      `;
    case 'csp-header-builder':
      return `
        <div class="row-2">
          <div><label class="field-label">default-src</label><input id="csDef" class="input" value="'self'" /></div>
          <div><label class="field-label">script-src</label><input id="csScr" class="input" value="'self' https://cdn.jsdelivr.net" /></div>
          <div><label class="field-label">style-src</label><input id="csSty" class="input" value="'self' 'unsafe-inline'" /></div>
          <div><label class="field-label">img-src</label><input id="csImg" class="input" value="'self' data: blob:" /></div>
        </div>
        <div class="modal-actions"><button type="button" id="exCopy" class="btn btn-lavender">Copy CSP</button></div>
        <textarea id="exOut" class="textarea" readonly></textarea>
      `;
    case 'css-grid-generator':
      return `
        <div class="row-2">
          <div><label class="field-label">Columns: <span id="cgCv">3</span></label><input id="cgC" type="range" min="1" max="6" value="3" class="input" /></div>
          <div><label class="field-label">Gap (px): <span id="cgGv">12</span></label><input id="cgG" type="range" min="0" max="32" value="12" class="input" /></div>
        </div>
        <div id="cgPrev" class="preview-box" style="display:grid;"></div>
        <div class="modal-actions"><input id="exOut" class="input" readonly style="flex:1;" /><button type="button" id="exCopy" class="btn btn-lavender">Copy CSS</button></div>
      `;
    case 'flexbox-playground':
      return `
        <div class="row-2">
          <div><label class="field-label">justify-content</label><select id="fxJ" class="input"><option>flex-start</option><option selected>space-between</option><option>center</option><option>space-around</option></select></div>
          <div><label class="field-label">align-items</label><select id="fxA" class="input"><option>stretch</option><option selected>center</option><option>flex-start</option><option>flex-end</option></select></div>
        </div>
        <div id="fxPrev" class="preview-box" style="display:flex;min-height:90px;gap:10px;"></div>
        <div class="modal-actions"><input id="exOut" class="input" readonly style="flex:1;" /><button type="button" id="exCopy" class="btn btn-lavender">Copy CSS</button></div>
      `;
    case 'tailwind-color-matcher':
      return `
        <div class="modal-actions">
          <input id="twPick" type="color" value="#FFE135" class="color-well" />
          <input id="twHex" class="input" value="#FFE135" style="max-width:150px;" />
          <button type="button" id="exCopy" class="btn btn-coral">Copy Class</button>
        </div>
        <div id="twRes" class="stat-grid"></div>
      `;
    case 'svg-to-jsx':
      return `
        <label class="field-label">Raw SVG</label>
        <textarea id="exIn" class="textarea">${typeof init === 'string' ? init : '<svg class="icon" viewBox="0 0 24 24" stroke-width="2" fill-rule="evenodd"><circle cx="12" cy="12" r="10"/></svg>'}</textarea>
        <div class="modal-actions"><button type="button" id="exCopy" class="btn btn-lavender">Copy JSX Component</button></div>
        <textarea id="exOut" class="textarea" readonly></textarea>
      `;
    case 'mermaid-editor':
      return `
        <label class="field-label">Mermaid Diagram Code</label>
        <textarea id="exIn" class="textarea">graph LR\n  Drop[Drop File] --> Detect[Auto Detect]\n  Detect --> Tool[Run Locally]</textarea>
        <div id="mrPrev" class="preview-box" style="display:flex;justify-content:center;background:#fff;">Rendering diagram...</div>
      `;
    case 'srt-subtitle-editor':
      return `
        <div class="modal-actions">
          <label class="field-label" style="margin:0;">Shift (ms):</label>
          <input id="srMs" type="number" value="1500" step="100" class="input" style="max-width:130px;" />
          <button type="button" id="exCopy" class="btn btn-lavender">Copy Shifted SRT</button>
        </div>
        <textarea id="exIn" class="textarea">1\n00:00:01,000 --> 00:00:03,500\nWelcome to Tool Kraft!</textarea>
        <textarea id="exOut" class="textarea" readonly></textarea>
      `;
    case 'vtt-to-srt':
      return `
        <label class="field-label">WebVTT or SRT Input</label>
        <textarea id="exIn" class="textarea">WEBVTT\n\n00:00:01.000 --> 00:00:03.500\nHello from Tool Kraft</textarea>
        <div class="modal-actions">
          <button type="button" id="vtSrt" class="btn btn-yellow">VTT → SRT</button>
          <button type="button" id="vtVtt" class="btn btn-white">SRT → VTT</button>
          <button type="button" id="exCopy" class="btn btn-lavender">Copy</button>
        </div>
        <textarea id="exOut" class="textarea" readonly></textarea>
      `;
    case 'resume-builder':
      return `
        <div class="row-2">
          <div><label class="field-label">Full Name</label><input id="rsN" class="input" value="" placeholder="Your Name" /></div>
          <div><label class="field-label">Role Title</label><input id="rsR" class="input" value="" placeholder="Your Role Title" /></div>
        </div>
        <label class="field-label">Summary &amp; Skills</label>
        <textarea id="rsS" class="textarea" placeholder="Summarize your experience and core skills..."></textarea>
        <div id="rsPrev" class="preview-box" style="background:#fff;color:#000;"></div>
        <div class="modal-actions"><button type="button" id="rsPrint" class="btn btn-yellow">Print / Save as PDF</button></div>
      `;
    case 'whiteboard-sketch':
      return `
        <div class="modal-actions">
          <input id="wbCol" type="color" value="#000000" class="color-well" />
          <input id="wbSz" type="range" min="2" max="20" value="4" style="width:90px;" />
          <button type="button" id="wbClr" class="btn btn-white">Clear</button>
          <a id="wbDl" class="btn btn-yellow" download="sketch.png">Download PNG</a>
        </div>
        <canvas id="wbC" width="600" height="280" style="width:100%;background:#fff;border:2.5px solid #000;border-radius:10px;cursor:crosshair;touch-action:none;"></canvas>
      `;
    default:
      return `<p>Tool ready.</p>`;
  }
}

export function mount(el, tool, { copyText, escapeHtml }) {
  const copyBtn = el.querySelector('#exCopy');
  const out = el.querySelector('#exOut');
  if (copyBtn && out) copyBtn.onclick = () => copyText(out.value);

  if (tool.id === 'llm-token-counter') {
    const inp = el.querySelector('#exIn'), st = el.querySelector('#exStats');
    const run = () => {
      const t = inp.value;
      const chars = t.length;
      const words = t.trim() ? t.trim().split(/\s+/).length : 0;
      const tokens = Math.max(0, Math.ceil(chars / 4));
      st.innerHTML = `
        <div class="stat-box"><span>Est. Tokens</span><strong>~${tokens.toLocaleString()}</strong></div>
        <div class="stat-box"><span>Words / Chars</span><strong>${words} / ${chars}</strong></div>
        <div class="stat-box"><span>GPT-4o Input</span><strong>$${((tokens / 1e6) * 2.5).toFixed(5)}</strong></div>
        <div class="stat-box"><span>Gemini Flash</span><strong>$${((tokens / 1e6) * 0.075).toFixed(6)}</strong></div>
      `;
    };
    inp.oninput = run; run(); return;
  }

  if (tool.id === 'env-file-editor') {
    const inp = el.querySelector('#exIn');
    const parseLines = () => inp.value.split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith('#')).map((l) => {
      const i = l.indexOf('=');
      return i === -1 ? [l.trim(), ''] : [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    });
    el.querySelector('#exMask').onclick = () => { out.value = parseLines().map(([k, v]) => `${k}=${v ? '••••••••' : ''}`).join('\n'); };
    el.querySelector('#exSort').onclick = () => { out.value = parseLines().sort((a, b) => a[0].localeCompare(b[0])).map(([k, v]) => `${k}=${v}`).join('\n'); };
    el.querySelector('#exJson').onclick = () => { out.value = JSON.stringify(Object.fromEntries(parseLines()), null, 2); };
    el.querySelector('#exDocker').onclick = () => { out.value = parseLines().map(([k, v]) => `-e ${k}="${v}"`).join(' '); };
    el.querySelector('#exMask').click(); return;
  }

  if (tool.id === 'json-schema-validator') {
    const a = el.querySelector('#exA'), b = el.querySelector('#exB'), st = el.querySelector('#exSt');
    const run = () => {
      try {
        const data = JSON.parse(a.value), schema = JSON.parse(b.value), errs = [];
        if (schema.type === 'object' && (typeof data !== 'object' || Array.isArray(data) || data === null)) errs.push('Root must be an object');
        if (Array.isArray(schema.required)) schema.required.forEach((k) => { if (!(k in data)) errs.push(`Missing required key: ${k}`); });
        if (schema.properties && data && typeof data === 'object') {
          Object.entries(schema.properties).forEach(([k, s]) => {
            if (k in data && s.type && typeof data[k] !== s.type) errs.push(`"${k}" expected ${s.type}, got ${typeof data[k]}`);
          });
        }
        st.innerHTML = errs.length ? `<span class="badge-fail">${escapeHtml(errs.join(' | '))}</span>` : '<span class="badge-pass">VALID AGAINST SCHEMA</span>';
      } catch (e) { st.innerHTML = `<span class="badge-fail">${escapeHtml(e.message)}</span>`; }
    };
    a.oninput = b.oninput = run; run(); return;
  }

  if (tool.id === 'git-command-builder') {
    const sel = el.querySelector('#exSel'), ref = el.querySelector('#exRef');
    const run = () => { out.value = sel.value.replace('BRANCH', ref.value || 'main').replace('HASH', ref.value || 'HEAD'); };
    sel.onchange = ref.oninput = run; run(); return;
  }

  if (tool.id === 'docker-compose-gen') {
    const chks = [...el.querySelectorAll('.dc-s')];
    const run = () => {
      const lines = ['services:'];
      chks.filter((c) => c.checked).forEach((c) => {
        if (c.value === 'postgres') lines.push('  postgres:\n    image: postgres:16\n    environment:\n      POSTGRES_PASSWORD: dev\n    ports:\n      - "5432:5432"');
        if (c.value === 'redis') lines.push('  redis:\n    image: redis:7-alpine\n    ports:\n      - "6379:6379"');
        if (c.value === 'nginx') lines.push('  nginx:\n    image: nginx:alpine\n    ports:\n      - "8080:80"');
      });
      out.value = lines.join('\n');
    };
    chks.forEach((c) => c.onchange = run); run(); return;
  }

  if (tool.id === 'cors-header-generator') {
    const ori = el.querySelector('#exOri'), plat = el.querySelector('#exPlat');
    const run = () => {
      const o = ori.value || '*';
      if (plat.value === 'express') out.value = `res.setHeader('Access-Control-Allow-Origin', '${o}');\nres.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');`;
      else if (plat.value === 'nginx') out.value = `add_header Access-Control-Allow-Origin "${o}";\nadd_header Access-Control-Allow-Methods "GET, POST, OPTIONS";`;
      else out.value = `headers.set('Access-Control-Allow-Origin', '${o}');`;
    };
    ori.oninput = plat.onchange = run; run(); return;
  }

  if (tool.id === 'robots-txt-generator') {
    const adm = el.querySelector('#rbAdmin'), ai = el.querySelector('#rbAi'), mp = el.querySelector('#rbMap');
    const run = () => {
      const l = ['User-agent: *', 'Allow: /'];
      if (adm.checked) l.push('Disallow: /admin/');
      if (ai.checked) l.push('\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: ClaudeBot\nDisallow: /');
      if (mp.value.trim()) l.push(`\nSitemap: ${mp.value.trim()}`);
      out.value = l.join('\n');
    };
    [adm, ai, mp].forEach((n) => n.addEventListener('input', run)); run(); return;
  }

  if (tool.id === 'meta-tag-generator') {
    const t = el.querySelector('#mtT'), u = el.querySelector('#mtU'), d = el.querySelector('#mtD');
    const run = () => {
      out.value = `<title>${t.value}</title>\n<meta name="description" content="${d.value}" />\n<meta property="og:title" content="${t.value}" />\n<meta property="og:description" content="${d.value}" />\n<meta property="og:url" content="${u.value}" />\n<meta name="twitter:card" content="summary_large_image" />`;
    };
    [t, u, d].forEach((n) => n.addEventListener('input', run)); run(); return;
  }

  if (tool.id === 'readme-generator') {
    const n = el.querySelector('#rmN'), i = el.querySelector('#rmI'), d = el.querySelector('#rmD');
    const run = () => { out.value = `# ${n.value}\n\n${d.value}\n\n## Quick Start\n\`\`\`bash\n${i.value}\n\`\`\`\n\n## License\nMIT`; };
    [n, i, d].forEach((x) => x.addEventListener('input', run)); run(); return;
  }

  if (tool.id === 'changelog-generator') {
    const v = el.querySelector('#clV'), inp = el.querySelector('#clIn');
    const run = () => {
      const lines = inp.value.split(/\r?\n/).filter(Boolean);
      const feat = lines.filter((l) => l.startsWith('feat:')).map((l) => `- ${l.slice(5).trim()}`);
      const fix = lines.filter((l) => l.startsWith('fix:')).map((l) => `- ${l.slice(4).trim()}`);
      const other = lines.filter((l) => !l.startsWith('feat:') && !l.startsWith('fix:')).map((l) => `- ${l.trim()}`);
      out.value = `## [${v.value}] - ${new Date().toISOString().slice(0, 10)}\n` +
        (feat.length ? `\n### Added\n${feat.join('\n')}\n` : '') +
        (fix.length ? `\n### Fixed\n${fix.join('\n')}\n` : '') +
        (other.length ? `\n### Changed\n${other.join('\n')}\n` : '');
    };
    v.oninput = inp.oninput = run; run(); return;
  }

  if (tool.id === 'csp-header-builder') {
    const ids = ['#csDef', '#csScr', '#csSty', '#csImg'].map((s) => el.querySelector(s));
    const names = ['default-src', 'script-src', 'style-src', 'img-src'];
    const run = () => { out.value = `Content-Security-Policy: ${ids.map((n, i) => `${names[i]} ${n.value}`).join('; ')};`; };
    ids.forEach((n) => n.oninput = run); run(); return;
  }

  if (tool.id === 'css-grid-generator') {
    const c = el.querySelector('#cgC'), g = el.querySelector('#cgG'), pr = el.querySelector('#cgPrev');
    const run = () => {
      el.querySelector('#cgCv').textContent = c.value;
      el.querySelector('#cgGv').textContent = g.value;
      pr.style.gridTemplateColumns = `repeat(${c.value}, 1fr)`;
      pr.style.gap = `${g.value}px`;
      pr.innerHTML = Array.from({ length: +c.value * 2 }, (_, i) => `<div style="background:#FFE135;border:2px solid #000;padding:10px;text-align:center;font-weight:900;color:#000;">${i + 1}</div>`).join('');
      out.value = `display: grid; grid-template-columns: repeat(${c.value}, 1fr); gap: ${g.value}px;`;
    };
    c.oninput = g.oninput = run; run(); return;
  }

  if (tool.id === 'flexbox-playground') {
    const j = el.querySelector('#fxJ'), a = el.querySelector('#fxA'), pr = el.querySelector('#fxPrev');
    const run = () => {
      pr.style.justifyContent = j.value; pr.style.alignItems = a.value;
      pr.innerHTML = [1, 2, 3].map((n) => `<div style="background:#FFE135;border:2px solid #000;padding:8px 16px;font-weight:900;color:#000;">Box ${n}</div>`).join('');
      out.value = `display: flex; justify-content: ${j.value}; align-items: ${a.value}; gap: 10px;`;
    };
    j.onchange = a.onchange = run; run(); return;
  }

  if (tool.id === 'tailwind-color-matcher') {
    const pick = el.querySelector('#twPick'), hex = el.querySelector('#twHex'), res = el.querySelector('#twRes');
    const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    let cls = '';
    const run = (val) => {
      const [r, g, b] = rgb(val);
      let best = TW_COLORS[0], minD = Infinity;
      for (const item of TW_COLORS) {
        const [tr, tg, tb] = rgb(item[1]);
        const d = (r - tr) ** 2 + (g - tg) ** 2 + (b - tb) ** 2;
        if (d < minD) { minD = d; best = item; }
      }
      cls = `bg-${best[0]}`;
      res.innerHTML = `<div class="stat-box"><span>Closest Shade</span><strong>${best[0]}</strong></div><div class="stat-box"><span>Tailwind Class</span><strong>${cls}</strong></div><div class="stat-box" style="background:${best[1]};color:#000;"><span>Swatch</span><strong>${best[1]}</strong></div>`;
    };
    pick.oninput = () => { hex.value = pick.value.toUpperCase(); run(hex.value); };
    hex.oninput = () => { if (/^#[0-9A-F]{6}$/i.test(hex.value)) { pick.value = hex.value; run(hex.value); } };
    copyBtn.onclick = () => copyText(cls);
    run(pick.value); return;
  }

  if (tool.id === 'svg-to-jsx') {
    const inp = el.querySelector('#exIn');
    const run = () => {
      const jsx = inp.value.replace(/\bclass=/g, 'className=').replace(/([a-z]+)-([a-z]+)=/g, (_, a, b) => `${a}${b[0].toUpperCase()}${b.slice(1)}=`);
      out.value = `export function Icon(props) {\n  return (\n    ${jsx.replace('<svg', '<svg {...props}')}\n  );\n}`;
    };
    inp.oninput = run; run(); return;
  }

  if (tool.id === 'mermaid-editor') {
    const inp = el.querySelector('#exIn'), pr = el.querySelector('#mrPrev');
    let timer = null;
    let mermaidPromise = null;
    const getMermaid = () => {
      if (!mermaidPromise) {
        mermaidPromise = new Promise((resolve, reject) => {
          if (globalThis.mermaid) { resolve(globalThis.mermaid); return; }
          const s = document.createElement('script');
          s.src = new URL('../vendor/mermaid.min.js', import.meta.url).href;
          s.onload = () => (globalThis.mermaid ? resolve(globalThis.mermaid) : reject(new Error('Mermaid renderer failed to load')));
          s.onerror = () => reject(new Error('Mermaid renderer failed to load'));
          document.head.appendChild(s);
        });
      }
      return mermaidPromise;
    };
    const run = async () => {
      pr.innerHTML = '<span class="tag">Loading Mermaid diagram renderer...</span>';
      try {
        const m = await getMermaid();
        m.initialize({ startOnLoad: false, theme: 'neutral' });
        const { svg } = await m.render('mmd_' + Date.now(), inp.value);
        pr.innerHTML = svg;
      } catch (e) { pr.innerHTML = `<span class="badge-fail">Diagram error: ${escapeHtml(e.message)}</span>`; }
    };
    inp.oninput = () => { clearTimeout(timer); timer = setTimeout(run, 300); };
    run(); return;
  }

  if (tool.id === 'srt-subtitle-editor') {
    const msIn = el.querySelector('#srMs'), inp = el.querySelector('#exIn');
    const toMs = (h, m, s, ms) => (+h * 3600 + +m * 60 + +s) * 1000 + +ms;
    const fmtMs = (t) => {
      t = Math.max(0, t);
      const h = String(Math.floor(t / 3600000)).padStart(2, '0');
      const m = String(Math.floor((t % 3600000) / 60000)).padStart(2, '0');
      const s = String(Math.floor((t % 60000) / 1000)).padStart(2, '0');
      const ms = String(t % 1000).padStart(3, '0');
      return `${h}:${m}:${s},${ms}`;
    };
    const run = () => {
      const d = parseInt(msIn.value, 10) || 0;
      out.value = inp.value.replace(/(\d{2}):(\d{2}):(\d{2}),(\d{3})/g, (_, h, m, s, ms) => fmtMs(toMs(h, m, s, ms) + d));
    };
    msIn.oninput = inp.oninput = run; run(); return;
  }

  if (tool.id === 'vtt-to-srt') {
    const inp = el.querySelector('#exIn');
    el.querySelector('#vtSrt').onclick = () => {
      const blocks = inp.value.replace(/^WEBVTT[^\n]*\n+/, '').trim().split(/\n\n+/);
      out.value = blocks.map((b, i) => `${i + 1}\n${b.replace(/(\d{2}:\d{2}:\d{2})\.(\d{3})/g, '$1,$2')}`).join('\n\n');
    };
    el.querySelector('#vtVtt').onclick = () => {
      out.value = 'WEBVTT\n\n' + inp.value.replace(/^\d+\r?\n/gm, '').replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2');
    };
    el.querySelector('#vtSrt').click(); return;
  }

  if (tool.id === 'resume-builder') {
    const n = el.querySelector('#rsN'), r = el.querySelector('#rsR'), s = el.querySelector('#rsS'), pr = el.querySelector('#rsPrev');
    const draw = () => {
      pr.innerHTML = `<h2 style="margin:0;">${escapeHtml(n.value || '[Your Name]')}</h2><div style="font-weight:700;color:#525252;margin-bottom:8px;">${escapeHtml(r.value || '[Your Role Title]')}</div><hr/><p style="margin:8px 0 0;">${escapeHtml(s.value || 'Enter your summary and skills above.')}</p>`;
    };
    [n, r, s].forEach((x) => x.addEventListener('input', draw));
    el.querySelector('#rsPrint').onclick = () => {
      const w = window.open('', '_blank', 'width=760,height=600');
      if (w) { w.document.write(`<html><body style="font-family:sans-serif;padding:36px;">${pr.innerHTML}</body></html>`); w.document.close(); w.print(); }
    };
    draw(); return;
  }

  if (tool.id === 'whiteboard-sketch') {
    const c = el.querySelector('#wbC'), ctx = c.getContext('2d'), col = el.querySelector('#wbCol'), sz = el.querySelector('#wbSz'), dl = el.querySelector('#wbDl');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    let down = false;
    const pt = (e) => { const r = c.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * c.width, ((e.clientY - r.top) / r.height) * c.height]; };
    c.onpointerdown = (e) => { down = true; const [x, y] = pt(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.strokeStyle = col.value; ctx.lineWidth = +sz.value; ctx.lineCap = 'round'; };
    c.onpointermove = (e) => { if (!down) return; const [x, y] = pt(e); ctx.lineTo(x, y); ctx.stroke(); dl.href = c.toDataURL('image/png'); };
    const onPointerUp = () => {
      if (!document.contains(c)) {
        window.removeEventListener('pointerup', onPointerUp);
        return;
      }
      down = false;
    };
    window.addEventListener('pointerup', onPointerUp);
    el.querySelector('#wbClr').onclick = () => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); dl.href = c.toDataURL('image/png'); };
    dl.href = c.toDataURL('image/png');
  }
}
