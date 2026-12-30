import { createUrlTracker } from '../shared.js?v=12';

export function buildUncompressedZip(entries) {
  const crcTable = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    crcTable[i] = c >>> 0;
  }
  const crc32 = (bytes) => {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  const enc = new TextEncoder();
  const localParts = [], centralParts = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nameB = enc.encode(name);
    const crc = crc32(data);
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint32(14, crc, true);
    lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, nameB.length, true);
    localParts.push(new Uint8Array(lh.buffer), nameB, data);

    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true);
    ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true);
    ch.setUint16(28, nameB.length, true); ch.setUint32(42, offset, true);
    centralParts.push(new Uint8Array(ch.buffer), nameB);
    offset += 30 + nameB.length + data.length;
  }
  const cdSize = centralParts.reduce((s, p) => s + p.length, 0);
  const eocd = new DataView(new ArrayBuffer(22));
  eocd.setUint32(0, 0x06054b50, true); eocd.setUint16(8, entries.length, true); eocd.setUint16(10, entries.length, true);
  eocd.setUint32(12, cdSize, true); eocd.setUint32(16, offset, true);
  return new Blob([...localParts, ...centralParts, new Uint8Array(eocd.buffer)], { type: 'application/zip' });
}

export function render(tool) {
  const custom = FLX[tool.id];
  if (custom && custom.r) return custom.r(tool);
  const isZip = tool.id.includes('zip') || tool.id.includes('archive');
  return `
    <label class="field-label">${isZip ? 'Select Files to Bundle into .ZIP' : 'Select Any Local File to Inspect / Hash / Hex-Dump'}</label>
    <input id="flIn" type="file" ${isZip ? 'multiple' : ''} class="input" />
    <div id="flStats" class="stat-grid"></div>
    <div class="modal-actions">
      <button type="button" id="flZip" class="btn btn-yellow ${isZip ? '' : 'hidden'}">Create ZIP Archive</button>
      <button type="button" id="flCopy" class="btn btn-lavender">Copy SHA-256</button>
    </div>
    <label class="field-label">SHA-256 &amp; Magic-Byte Hex Preview (first 256 bytes)</label>
    <textarea id="flOut" class="textarea" readonly></textarea>
  `;
}

export function mount(el, tool, { copyText, escapeHtml }, init) {
  const custom = FLX[tool.id];
  if (custom && custom.m) return custom.m(el, tool, { copyText, escapeHtml }, init);
  const fIn = el.querySelector('#flIn'), stats = el.querySelector('#flStats'), out = el.querySelector('#flOut'), zipBtn = el.querySelector('#flZip');
  const tracker = createUrlTracker();
  let files = init instanceof File ? [init] : [];
  let shaHex = '';

  const inspect = async () => {
    if (!files.length) return;
    const f = files[0];
    const buf = await f.arrayBuffer();
    const bytes = new Uint8Array(buf);
    const dig = await crypto.subtle.digest('SHA-256', buf);
    shaHex = Array.from(new Uint8Array(dig), (b) => b.toString(16).padStart(2, '0')).join('');
    const hexHead = Array.from(bytes.slice(0, 256), (b) => b.toString(16).padStart(2, '0')).join(' ');
    let sig = 'Unknown';
    if (hexHead.startsWith('89 50 4e 47')) sig = 'PNG Image';
    else if (hexHead.startsWith('ff d8 ff')) sig = 'JPEG Image';
    else if (hexHead.startsWith('25 50 44 46')) sig = 'PDF Document';
    else if (hexHead.startsWith('50 4b 03 04')) sig = 'ZIP / Office Archive';

    stats.innerHTML = `
      <div class="stat-box"><span>Name</span><strong>${escapeHtml(f.name)}</strong></div>
      <div class="stat-box"><span>Size</span><strong>${(f.size / 1024).toFixed(2)} KB</strong></div>
      <div class="stat-box"><span>Signature</span><strong>${sig}</strong></div>
    `;
    out.value = `SHA-256: ${shaHex}\nMIME: ${f.type || 'application/octet-stream'}\n\nHex (first 256B):\n${hexHead}`;
  };

  zipBtn.onclick = async () => {
    if (!files.length) return;
    const entries = await Promise.all(files.map(async (f) => ({ name: f.name, data: new Uint8Array(await f.arrayBuffer()) })));
    const blob = buildUncompressedZip(entries);
    const a = document.createElement('a');
    a.href = tracker.track(blob); a.download = 'tool-kraft-archive.zip'; a.click();
  };

  fIn.onchange = () => { files = [...fIn.files]; inspect(); };
  el.querySelector('#flCopy').onclick = () => copyText(shaHex);
  if (files.length) inspect();
}

/* ==========================================================================
   Per-tool implementations for ids that previously fell through to the
   single-file inspector UI. Checked before the legacy dispatch.
   ========================================================================== */
const FLX = {};
const FL = FLX;

FL['duplicate-files'] = {
  r: () => `
    <label class="field-label">Select files to check for duplicates (read locally, nothing uploaded)</label>
    <input id="flFiles" type="file" multiple class="input" />
    <div id="flStats" class="stat-grid"></div>
    <div id="flOut" class="preview-box" style="text-align:left;"></div>`,
  m: (el) => {
    const f = el.querySelector('#flFiles'), st = el.querySelector('#flStats'), out = el.querySelector('#flOut');
    f.addEventListener('change', async () => {
      if (!f.files.length) return;
      const groups = new Map();
      for (const file of f.files) {
        const dig = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
        const hex = [...new Uint8Array(dig)].map((b) => b.toString(16).padStart(2, '0')).join('');
        if (!groups.has(hex)) groups.set(hex, []);
        groups.get(hex).push(file.name + ' (' + (file.size / 1024).toFixed(1) + ' KB)');
      }
      const dups = [...groups.values()].filter((g) => g.length > 1);
      st.innerHTML = `<div class="stat-box"><span>Files</span><strong>${f.files.length}</strong></div><div class="stat-box"><span>Unique hashes</span><strong>${groups.size}</strong></div><div class="stat-box"><span>Duplicate groups</span><strong>${dups.length}</strong></div>`;
      out.innerHTML = dups.length ? dups.map((g, i) => `<div style="margin-bottom:8px;"><strong>Group ${i + 1}</strong><br/>${g.join('<br/>')}</div>`).join('') : '<em>No duplicates found.</em>';
    });
  }
};

FL['file-compare'] = {
  r: () => `
    <div class="row-2">
      <div><label class="field-label">First file</label><input id="flA" type="file" class="input" /></div>
      <div><label class="field-label">Second file</label><input id="flB" type="file" class="input" /></div>
    </div>
    <div id="flStats" class="stat-grid"></div>
    <div id="flOut" class="preview-box" style="text-align:left;font-family:monospace;max-height:260px;overflow:auto;"></div>`,
  m: (el) => {
    const fa = el.querySelector('#flA'), fb = el.querySelector('#flB'), st = el.querySelector('#flStats'), out = el.querySelector('#flOut');
    const run = async () => {
      if (!fa.files.length || !fb.files.length) return;
      const [ba, bb] = await Promise.all([fa.files[0].arrayBuffer(), fb.files[0].arrayBuffer()]);
      const A = new Uint8Array(ba), B = new Uint8Array(bb);
      let same = 0;
      const n = Math.max(A.length, B.length);
      const diffs = [];
      for (let i = 0; i < n; i++) { if (A[i] === B[i]) same++; else if (diffs.length < 8) diffs.push(`byte ${i}: ${A[i]} vs ${B[i]}`); }
      st.innerHTML = `<div class="stat-box"><span>Sizes</span><strong>${A.length} vs ${B.length} bytes</strong></div><div class="stat-box"><span>Identical bytes</span><strong>${same === n && A.length === B.length ? '100%' : (same / n * 100).toFixed(2) + '%'}</strong></div><div class="stat-box"><span>Different bytes</span><strong>${n - same}</strong></div>`;
      out.innerHTML = A.length === B.length && same === n ? '<strong>✔ Files are byte-identical.</strong>' : ('<strong>Files differ.</strong><br/>' + diffs.join('<br/>') + (n - same > 8 ? '<br/>…' : ''));
    };
    fa.addEventListener('change', run); fb.addEventListener('change', run);
  }
};

FL['folder-inspector'] = {
  r: () => `
    <label class="field-label">Select a folder (analyzed locally via the directory picker)</label>
    <input id="flDir" type="file" webkitdirectory class="input" />
    <div id="flStats" class="stat-grid"></div>
    <div id="flOut" class="preview-box" style="text-align:left;"></div>`,
  m: (el) => {
    const d = el.querySelector('#flDir'), st = el.querySelector('#flStats'), out = el.querySelector('#flOut');
    d.addEventListener('change', () => {
      const files = [...d.files];
      if (!files.length) return;
      const byExt = new Map();
      let total = 0;
      for (const f of files) {
        const ext = (f.name.split('.').pop() || 'no-ext').toLowerCase();
        byExt.set(ext, (byExt.get(ext) || { n: 0, size: 0 }));
        byExt.get(ext).n++;
        byExt.get(ext).size += f.size;
        total += f.size;
      }
      st.innerHTML = `<div class="stat-box"><span>Files</span><strong>${files.length}</strong></div><div class="stat-box"><span>Total size</span><strong>${(total / 1048576).toFixed(2)} MB</strong></div><div class="stat-box"><span>File types</span><strong>${byExt.size}</strong></div>`;
      out.innerHTML = [...byExt.entries()].sort((a, b) => b[1].size - a[1].size).slice(0, 15).map(([e, x]) => `<div style="padding:4px 0;border-bottom:1.5px solid #e5e5e5;">.${e}: <strong>${x.n}</strong> files · <strong>${(x.size / 1048576).toFixed(2)} MB</strong> (${(x.size / total * 100).toFixed(1)}%)</div>`).join('');
    });
  }
};

FL['batch-rename'] = {
  r: () => `
    <label class="field-label">Select files to plan a rename (browsers cannot rename files on disk — you get a copy-ready mapping)</label>
    <input id="flFiles" type="file" multiple class="input" />
    <div class="row-2">
      <div><label class="field-label">Pattern (# = number, * = original name)</label><input id="flPat" class="input" value="photo-*-" /></div>
      <div><label class="field-label">Extension override (optional)</label><input id="flExt" class="input" placeholder="keep" /></div>
    </div>
    <div class="modal-actions"><button type="button" id="flCopy" class="btn btn-lavender">Copy Mapping</button></div>
    <div id="flStats" class="stat-grid"></div>
    <div id="flOut" class="preview-box" style="text-align:left;font-family:monospace;"></div>`,
  m: (el, tool, { copyText }) => {
    const f = el.querySelector('#flFiles'), pat = el.querySelector('#flPat'), ext = el.querySelector('#flExt'), st = el.querySelector('#flStats'), out = el.querySelector('#flOut');
    const run = () => {
      if (!f.files.length) return;
      const pad = String(f.files.length).length;
      const rows = [...f.files].map((file, i) => {
        const oldName = file.name;
        const base = (pat.value || 'file-').replace(/#/g, String(i + 1).padStart(pad, '0')).replace(/\*/g, oldName.replace(/\.[^.]+$/, ''));
        const e = ext.value.trim() ? '.' + ext.value.trim().replace(/^\./, '') : oldName.includes('.') ? '.' + oldName.split('.').pop() : '';
        return `${oldName}  →  ${base}${e}`;
      });
      out.innerHTML = rows.map((r) => `<div>${r}</div>`).join('');
      st.innerHTML = `<div class="stat-box"><span>Files</span><strong>${f.files.length}</strong></div>`;
      el.querySelector('#flCopy').onclick = () => copyText(rows.join('\n'));
    };
    [f, pat, ext].forEach((n) => n.addEventListener('input', run));
  }
};

FL['batch-images'] = {
  r: () => `
    <label class="field-label">Select images (processed locally on canvas)</label>
    <input id="flFiles" type="file" accept="image/*" multiple class="input" />
    <div class="row-2">
      <div><label class="field-label">Max width (px, 0 = keep)</label><input id="flW" type="number" value="1200" class="input" /></div>
      <div><label class="field-label">Output format</label><select id="flFmt" class="input"><option value="image/jpeg">JPEG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option></select></div>
    </div>
    <label class="field-label">Quality: <span id="flQV">80</span>%</label><input id="flQ" type="range" min="10" max="100" value="80" class="input" />
    <div class="modal-actions"><button type="button" id="flGo" class="btn btn-yellow" disabled>Convert & Download All</button></div>
    <div id="flStats" class="stat-grid"></div>
    <div id="flOut" class="preview-box" style="text-align:left;"></div>`,
  m: (el) => {
    const f = el.querySelector('#flFiles'), w = el.querySelector('#flW'), fmt = el.querySelector('#flFmt'), q = el.querySelector('#flQ'), go = el.querySelector('#flGo'), st = el.querySelector('#flStats'), out = el.querySelector('#flOut');
    el.querySelector('#flQV').textContent = q.value;
    q.addEventListener('input', () => { el.querySelector('#flQV').textContent = q.value; });
    let files = [];
    f.addEventListener('change', () => { files = [...f.files]; go.disabled = !files.length; });
    go.onclick = async () => {
      const ext = fmt.value === 'image/png' ? 'png' : fmt.value === 'image/webp' ? 'webp' : 'jpg';
      for (const file of files) {
        const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); });
        const maxW = +w.value || img.naturalWidth;
        const scale = Math.min(1, maxW / img.naturalWidth);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.naturalWidth * scale);
        canvas.height = Math.round(img.naturalHeight * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        const blob = await new Promise((r) => canvas.toBlob(r, fmt.value, +q.value / 100));
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = file.name.replace(/\.[^.]+$/, '') + '.' + ext;
        a.click();
        out.innerHTML += `<div>✔ ${a.download} — ${(blob.size / 1024).toFixed(1)} KB (${canvas.width}×${canvas.height})</div>`;
      }
      st.innerHTML = `<div class="stat-box"><span>Processed</span><strong>${files.length} images</strong></div><div class="stat-box"><span>Format</span><strong>${ext.toUpperCase()}</strong></div>`;
    };
  }
};
const FILE_ENGINE_CUSTOM = FLX;
