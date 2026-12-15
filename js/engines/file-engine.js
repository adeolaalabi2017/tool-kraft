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
