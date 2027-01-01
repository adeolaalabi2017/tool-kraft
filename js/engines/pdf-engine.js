import { createUrlTracker } from '../shared.js?v=12';

let pdfLibPromise = null;
let pdfJsPromise = null;

function getPdfLib() {
  if (!pdfLibPromise) {
    pdfLibPromise = import('../vendor/pdf-lib.esm.min.js');
  }
  return pdfLibPromise;
}

async function getPdfJs() {
  if (!pdfJsPromise) {
    pdfJsPromise = import('../vendor/pdfjs/pdf.min.mjs').then((lib) => {
      lib.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdfjs/pdf.worker.min.mjs', import.meta.url).href;
      return lib;
    });
  }
  return pdfJsPromise;
}

function isStudioTool(id) {
  return ['pdf-studio', 'pdf-editor', 'pdf-organize', 'pdf-reorder', 'pdf-delete-pages', 'pdf-remove-pages', 'pdf-split', 'pdf-extract-pages'].some((k) => id.includes(k));
}

// ---------------------------------------------------------------------------
// Per-tool dedicated workspaces ("depth" layer). Tools in this map get their
// own UI and behavior; every other PDF tool still falls back to the generic
// processor below.
// ---------------------------------------------------------------------------
const DEDICATED = {
  'pdf-merge': { render: renderMerge, mount: mountMerge },
  'pdf-split': { render: renderSplit, mount: mountSplit },
  'pdf-to-jpg': { render: renderToImages, mount: mountToImages, type: 'image/jpeg', ext: 'jpg' },
  'pdf-to-png': { render: renderToImages, mount: mountToImages, type: 'image/png', ext: 'png' },
  'pdf-to-webp': { render: renderToImages, mount: mountToImages, type: 'image/webp', ext: 'webp' },
  'pdf-viewer': { render: renderViewer, mount: mountViewer }
};

export const DEDICATED_PDF_IDS = new Set(Object.keys(DEDICATED));

// --- Dedicated: Merge PDF ---------------------------------------------------
function renderMerge() {
  return `
    <label class="field-label">Select two or more PDF files (100% local)</label>
    <input id="dmFiles" type="file" accept="application/pdf,.pdf" multiple class="input" />
    <div class="status-line" id="dmInfo"></div>
    <div id="dmList"></div>
    <div class="modal-actions">
      <button type="button" id="dmRun" class="btn btn-yellow">MERGE IN THIS ORDER</button>
    </div>
    <div id="dmOut" class="preview-box">Files merge in the order shown — use the arrows to change it.</div>
  `;
}

function mountMerge(el, tool, { escapeHtml }, init) {
  const fIn = el.querySelector('#dmFiles');
  const info = el.querySelector('#dmInfo');
  const list = el.querySelector('#dmList');
  const runBtn = el.querySelector('#dmRun');
  const out = el.querySelector('#dmOut');
  const tracker = createUrlTracker();
  let files = init instanceof File ? [init] : [];
  let counts = [];

  const renderList = () => {
    list.innerHTML = files.map((f, i) => `
      <div class="stat-box" style="grid-column:1/-1;display:flex;align-items:center;gap:8px;">
        <strong style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${i + 1}. ${escapeHtml(f.name)}</strong>
        <span class="tag">${counts[i] != null ? counts[i] + ' pages' : '…'}</span>
        <button type="button" data-up="${i}" ${i === 0 ? 'disabled' : ''} title="Move up">↑</button>
        <button type="button" data-down="${i}" ${i === files.length - 1 ? 'disabled' : ''} title="Move down">↓</button>
      </div>`).join('');
    info.textContent = files.length ? `${files.length} files, ${counts.reduce((a, b) => a + (b || 0), 0)} pages total` : '';
  };

  list.addEventListener('click', (e) => {
    const up = e.target.closest('[data-up]');
    const down = e.target.closest('[data-down]');
    if (up) { const i = +up.dataset.up; [files[i - 1], files[i]] = [files[i], files[i - 1]]; [counts[i - 1], counts[i]] = [counts[i], counts[i - 1]]; renderList(); }
    if (down) { const i = +down.dataset.down; [files[i + 1], files[i]] = [files[i], files[i + 1]]; [counts[i + 1], counts[i]] = [counts[i], counts[i + 1]]; renderList(); }
  });

  const loadCounts = async () => {
    counts = [];
    const { PDFDocument } = await getPdfLib();
    for (const f of files) {
      try {
        const doc = await PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
        counts.push(doc.getPageCount());
      } catch { counts.push(null); }
    }
    renderList();
  };

  fIn.onchange = async () => { files = [...fIn.files]; renderList(); if (files.length) await loadCounts(); };
  runBtn.onclick = async () => {
    if (files.length < 2) { out.textContent = files.length === 1 ? 'Only one file selected — pick at least two PDFs to merge.' : 'Select at least two PDF files first.'; return; }
    out.textContent = 'Merging locally with pdf-lib...';
    try {
      const { PDFDocument } = await getPdfLib();
      const target = await PDFDocument.create();
      for (const f of files) {
        const src = await PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
        const copied = await target.copyPages(src, src.getPageIndices());
        copied.forEach((p) => target.addPage(p));
      }
      const bytes = await target.save();
      const url = tracker.track(new Blob([bytes], { type: 'application/pdf' }));
      out.innerHTML = `Merged <strong>${files.length} files → ${target.getPageCount()} pages</strong> (${(bytes.length / 1024).toFixed(1)} KB) <a href="${url}" download="${tool.id}-merged.pdf" class="btn btn-yellow" style="margin-left:8px;">Download merged PDF</a>`;
    } catch (err) {
      out.innerHTML = `<span class="badge-fail">PDF Error: ${escapeHtml(err.message)}</span>`;
    }
  };
  if (files.length) { renderList(); loadCounts(); }
}

// --- Dedicated: Split PDF ---------------------------------------------------
function renderSplit() {
  return `
    <label class="field-label">Select a PDF to split (100% local)</label>
    <input id="dsFile" type="file" accept="application/pdf,.pdf" class="input" />
    <div class="status-line" id="dsInfo"></div>
    <div class="row-2">
      <div>
        <label class="field-label">Split Mode</label>
        <select id="dsMode" class="input">
          <option value="every">Every page → its own PDF</option>
          <option value="ranges">Custom ranges</option>
        </select>
      </div>
      <div><label class="field-label">Ranges (e.g. 1-3, 4-6, 7)</label><input id="dsRanges" class="input" placeholder="1-3, 4-6, 7-12" /></div>
    </div>
    <div class="modal-actions">
      <button type="button" id="dsRun" class="btn btn-yellow">SPLIT PDF</button>
    </div>
    <div id="dsOut" class="preview-box">Each split piece gets its own download link below.</div>
  `;
}

function mountSplit(el, tool, { escapeHtml }, init) {
  const fIn = el.querySelector('#dsFile');
  const info = el.querySelector('#dsInfo');
  const mode = el.querySelector('#dsMode');
  const ranges = el.querySelector('#dsRanges');
  const runBtn = el.querySelector('#dsRun');
  const out = el.querySelector('#dsOut');
  const tracker = createUrlTracker();
  let file = init instanceof File ? init : null;
  let total = 0;

  const rangesWrap = ranges.parentElement;
  const syncMode = () => { rangesWrap.style.visibility = mode.value === 'ranges' ? 'visible' : 'hidden'; };
  mode.onchange = syncMode;
  syncMode();

  fIn.onchange = async () => {
    file = fIn.files[0] || null;
    if (!file) return;
    info.textContent = 'Reading page count…';
    try {
      const { PDFDocument } = await getPdfLib();
      const doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
      total = doc.getPageCount();
      info.innerHTML = `<span class="tag">${total} PAGES</span> Ready to split locally.`;
    } catch (err) {
      info.innerHTML = `<span class="badge-fail">Could not read PDF: ${escapeHtml(err.message)}</span>`;
    }
  };

  runBtn.onclick = async () => {
    if (!file) { out.textContent = 'Select a PDF file first.'; return; }
    if (!total) { out.textContent = 'Still reading the PDF — try again in a moment.'; return; }
    out.textContent = 'Splitting locally with pdf-lib...';
    try {
      const { PDFDocument } = await getPdfLib();
      const src = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
      let groups;
      if (mode.value === 'every') groups = Array.from({ length: total }, (_, i) => [i]);
      else {
        groups = ranges.value.split(',').map((part) => parsePageRanges(part, total)).filter((idxs) => idxs.length);
        if (!groups.length) { out.textContent = 'No valid ranges found — use forms like 1-3, 4-6, 7.'; return; }
      }
      const links = [];
      for (let gi = 0; gi < groups.length; gi++) {
        const doc = await PDFDocument.create();
        const copied = await doc.copyPages(src, groups[gi]);
        copied.forEach((p) => doc.addPage(p));
        const bytes = await doc.save();
        const label = groups[gi].length === 1 ? `page-${groups[gi][0] + 1}` : `pages-${groups[gi][0] + 1}-${groups[gi][groups[gi].length - 1] + 1}`;
        const url = tracker.track(new Blob([bytes], { type: 'application/pdf' }));
        links.push(`<div class="stat-box" style="grid-column:1/-1;"><span>Part ${gi + 1}</span><strong>${groups[gi].length} page(s) · ${(bytes.length / 1024).toFixed(1)} KB <a href="${url}" download="${tool.id}-${label}.pdf" class="btn btn-yellow" style="margin-left:8px;">Download ${label}.pdf</a></strong></div>`);
      }
      out.innerHTML = `<div class="stat-grid">${links.join('')}</div>`;
    } catch (err) {
      out.innerHTML = `<span class="badge-fail">PDF Error: ${escapeHtml(err.message)}</span>`;
    }
  };
}

// --- Dedicated: PDF → JPG / PNG / WebP --------------------------------------
function renderToImages(tool, preset) {
  const type = preset || 'image/jpeg';
  const label = { 'image/jpeg': 'JPG', 'image/png': 'PNG', 'image/webp': 'WebP' }[type];
  return `
    <label class="field-label">Select a PDF to convert to ${label} images (100% local)</label>
    <input id="diFile" type="file" accept="application/pdf,.pdf" class="input" />
    <div class="row-2">
      <div>
        <label class="field-label">Image Quality / Resolution</label>
        <select id="diScale" class="input">
          <option value="1">1× (~72 DPI)</option>
          <option value="2" selected>2× (~144 DPI)</option>
          <option value="3">3× (~216 DPI)</option>
        </select>
      </div>
      <div><label class="field-label">Output</label><div class="status-line">${label}, one image per page</div></div>
    </div>
    <div class="modal-actions"><button type="button" id="diRun" class="btn btn-yellow">CONVERT PAGES</button></div>
    <div id="diOut" class="preview-box">Every page becomes its own ${label} download link.</div>
  `;
}

function mountToImages(el, tool, { escapeHtml }, init) {
  const cfg = DEDICATED[tool.id] || DEDICATED['pdf-to-jpg'];
  const fIn = el.querySelector('#diFile');
  const scale = el.querySelector('#diScale');
  const runBtn = el.querySelector('#diRun');
  const out = el.querySelector('#diOut');
  const tracker = createUrlTracker();
  let file = init instanceof File ? init : null;

  const convert = async () => {
    if (!file) { out.textContent = 'Select a PDF file first.'; return; }
    out.textContent = 'Rendering pages locally with pdf.js...';
    try {
      const pdfjs = await getPdfJs();
      const buf = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: buf }).promise;
      const links = [];
      for (let pi = 1; pi <= pdf.numPages; pi++) {
        const page = await pdf.getPage(pi);
        const vp = page.getViewport({ scale: parseInt(scale.value, 10) });
        const c = document.createElement('canvas');
        c.width = vp.width; c.height = vp.height;
        await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
        const blob = await new Promise((res) => c.toBlob(res, cfg.type, 0.9));
        if (!blob) continue;
        const url = tracker.track(blob);
        links.push(`<div class="stat-box" style="grid-column:1/-1;"><span>Page ${pi} · ${c.width}×${c.height}</span><strong>${(blob.size / 1024).toFixed(1)} KB <a href="${url}" download="${tool.id}-page-${pi}.${cfg.ext}" class="btn btn-yellow" style="margin-left:8px;">Download .${cfg.ext}</a></strong></div>`);
      }
      out.innerHTML = `<div class="stat-grid">${links.join('')}</div>`;
    } catch (err) {
      out.innerHTML = `<span class="badge-fail">PDF Error: ${escapeHtml(err.message)}</span>`;
    }
  };
  fIn.onchange = () => { file = fIn.files[0] || null; };
  runBtn.onclick = convert;
}

// --- Dedicated: PDF Viewer ---------------------------------------------------
function renderViewer() {
  return `
    <label class="field-label">Open a PDF to view it right here (100% local)</label>
    <input id="pvFile" type="file" accept="application/pdf,.pdf" class="input" />
    <div class="modal-actions">
      <button type="button" id="pvPrev" class="btn btn-white" disabled>◀ PREV</button>
      <span class="tag" id="pvPage">– / –</span>
      <button type="button" id="pvNext" class="btn btn-white" disabled>NEXT ▶</button>
      <select id="pvZoom" class="input" style="width:auto;">
        <option value="0.6">60%</option><option value="0.8">80%</option>
        <option value="1" selected>100%</option><option value="1.5">150%</option><option value="2">200%</option>
      </select>
    </div>
    <div class="studio-canvas-wrap"><canvas id="pvCanvas" style="max-width:100%;"></canvas></div>
    <div id="pvOut" class="preview-box">The PDF never leaves your browser — pages render through pdf.js locally.</div>
  `;
}

function mountViewer(el, tool, { escapeHtml }, init) {
  const fIn = el.querySelector('#pvFile');
  const prev = el.querySelector('#pvPrev');
  const next = el.querySelector('#pvNext');
  const zoom = el.querySelector('#pvZoom');
  const pageLbl = el.querySelector('#pvPage');
  const canvas = el.querySelector('#pvCanvas');
  const out = el.querySelector('#pvOut');
  let pdf = null;
  let page = 1;

  const show = async () => {
    if (!pdf) return;
    try {
      const p = await pdf.getPage(page);
      const vp = p.getViewport({ scale: parseFloat(zoom.value) * 1.1 });
      canvas.width = vp.width; canvas.height = vp.height;
      await p.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      pageLbl.textContent = `${page} / ${pdf.numPages}`;
      prev.disabled = page <= 1;
      next.disabled = page >= pdf.numPages;
      out.textContent = `Viewing page ${page} of ${pdf.numPages} locally. Use the arrows or your keyboard's arrow keys to move between pages.`;
    } catch (err) {
      out.innerHTML = `<span class="badge-fail">Render error: ${escapeHtml(err.message)}</span>`;
    }
  };
  prev.onclick = () => { if (pdf && page > 1) { page--; show(); } };
  next.onclick = () => { if (pdf && page < pdf.numPages) { page++; show(); } };
  zoom.onchange = show;
  el.tabIndex = -1;
  el.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prev.click();
    if (e.key === 'ArrowRight') next.click();
  });
  fIn.onchange = async () => {
    const f = fIn.files[0];
    if (!f) return;
    out.textContent = 'Opening PDF locally…';
    try {
      const pdfjs = await getPdfJs();
      pdf = await pdfjs.getDocument({ data: await f.arrayBuffer() }).promise;
      page = 1;
      show();
    } catch (err) {
      out.innerHTML = `<span class="badge-fail">Could not open PDF: ${escapeHtml(err.message)}</span>`;
    }
  };
  if (init instanceof File) { fIn.onchange(); }
}

export function parsePageRanges(str, total) {
  if (!str.trim()) return Array.from({ length: total }, (_, i) => i);
  const out = [];
  for (const part of str.split(',')) {
    const p = part.trim();
    if (p.includes('-')) {
      const [a, b] = p.split('-').map((n) => parseInt(n, 10));
      if (!Number.isNaN(a) && !Number.isNaN(b)) {
        const step = a <= b ? 1 : -1;
        for (let k = a; step > 0 ? k <= b : k >= b; k += step) {
          if (k >= 1 && k <= total) out.push(k - 1);
        }
      }
    } else {
      const n = parseInt(p, 10);
      if (!Number.isNaN(n) && n >= 1 && n <= total) out.push(n - 1);
    }
  }
  return out;
}

export function render(tool) {
  const d = DEDICATED[tool.id];
  if (d) return d.render(tool, d.type || d.preset);
  const isImgToPdf = tool.id.includes('images-to-pdf') || tool.id.includes('jpg-to-pdf') || tool.id.includes('png-to-pdf');
  const isTextToPdf = tool.id.includes('text-to-pdf') || tool.id.includes('markdown-to-pdf');
  if (isTextToPdf) {
    return `
      <label class="field-label">Text Content → PDF</label>
      <textarea id="pfTxt" class="textarea">Tool Kraft: 100% Client-Side PDF\n\nGenerated directly inside your browser with pdf-lib. Nothing was uploaded.</textarea>
      <div class="modal-actions"><button type="button" id="pfGenTxt" class="btn btn-yellow">Generate PDF</button></div>
      <div id="pfOut" class="preview-box">Click Generate PDF to create a downloadable PDF file.</div>
    `;
  }
  const studio = isStudioTool(tool.id);
  return `
    <label class="field-label">${isImgToPdf ? 'Select Image(s) → PDF' : 'Select PDF File(s) (100% Local)'}</label>
    <input id="pfFiles" type="file" accept="${isImgToPdf ? 'image/png,image/jpeg' : 'application/pdf,.pdf'}" ${tool.id.includes('merge') || studio || isImgToPdf ? 'multiple' : ''} class="input" />
    <div class="row-2">
      <div><label class="field-label">${studio ? 'Page Order / Range (optional)' : 'Pages (e.g. 1-3, 5 or blank = all)'}</label><input id="pfPages" class="input" placeholder="${studio ? 'Drag thumbnails below or enter range' : 'All pages'}" /></div>
      <div><label class="field-label">Rotate (°) / Watermark</label><div class="modal-actions"><input id="pfRot" type="number" step="90" value="${tool.id.includes('rotate') ? 90 : 0}" class="input" style="width:90px;" /><input id="pfWm" class="input" placeholder="Watermark..." value="${tool.id.includes('watermark') ? 'CONFIDENTIAL' : ''}" style="flex:1;" /></div></div>
    </div>
    <div class="modal-actions">
      <button type="button" id="pfRun" class="btn btn-yellow">${studio ? 'EXPORT ORGANIZED PDF' : (tool.actionLabel || 'PROCESS PDF')}</button>
      <label class="chk-label"><input type="checkbox" id="pfNums" ${tool.id.includes('number') ? 'checked' : ''} /> Add page numbers</label>
      <label class="chk-label"><input type="checkbox" id="pfRev" ${tool.id.includes('reverse') ? 'checked' : ''} /> Reverse order</label>
    </div>
    <div id="pfThumbWrap" class="${studio ? '' : 'hidden'}">
      <div class="status-line" id="pfThumbInfo"></div>
      <div id="pfThumbGrid" class="pdf-thumb-grid"></div>
    </div>
    <div id="pfOut" class="preview-box">${studio ? 'Upload PDF(s) to render live page thumbnails. Drag to reorder or click X to delete.' : 'Select PDF file(s) and click Process.'}</div>
  `;
}

function toWinAnsi(str) {
  return String(str).replace(/[^\x20-\x7E\xA0-\xFF]/g, '?');
}

export function mount(el, tool, { escapeHtml }, init) {
  const d = DEDICATED[tool.id];
  if (d) return d.mount(el, tool, { escapeHtml }, init);
  const out = el.querySelector('#pfOut');
  const genTxtBtn = el.querySelector('#pfGenTxt');
  const pdfTracker = createUrlTracker();

  if (genTxtBtn) {
    genTxtBtn.onclick = async () => {
      out.textContent = 'Generating PDF...';
      try {
        const { PDFDocument, StandardFonts } = await getPdfLib();
        const doc = await PDFDocument.create();
        const font = await doc.embedFont(StandardFonts.Helvetica);
        let page = doc.addPage([595, 842]);
        const lines = el.querySelector('#pfTxt').value.split('\n');
        let y = 790;
        for (const line of lines) {
          if (y < 48) {
            page = doc.addPage([595, 842]);
            y = 790;
          }
          page.drawText(toWinAnsi(line.slice(0, 85)), { x: 48, y, size: 12, font });
          y -= 18;
        }
        const bytes = await doc.save();
        const url = pdfTracker.track(new Blob([bytes], { type: 'application/pdf' }));
        const pageCount = doc.getPageCount();
        out.innerHTML = `Created ${pageCount}-page PDF (${(bytes.length / 1024).toFixed(1)} KB) <a href="${url}" download="${tool.id}.pdf" class="btn btn-yellow" style="margin-left:8px;">Download PDF</a>`;
      } catch (err) {
        out.textContent = 'PDF error: ' + err.message;
      }
    };
    return;
  }

  const fIn = el.querySelector('#pfFiles');
  const pagesIn = el.querySelector('#pfPages');
  const rotIn = el.querySelector('#pfRot');
  const wmIn = el.querySelector('#pfWm');
  const numsChk = el.querySelector('#pfNums');
  const revChk = el.querySelector('#pfRev');
  const thumbWrap = el.querySelector('#pfThumbWrap');
  const thumbGrid = el.querySelector('#pfThumbGrid');
  const thumbInfo = el.querySelector('#pfThumbInfo');

  let files = init instanceof File ? [init] : [];
  let pageOrder = [];
  let dragIdx = null;

  const renderThumbGrid = () => {
    if (!pageOrder.length) {
      thumbGrid.innerHTML = '';
      thumbInfo.innerHTML = '';
      return;
    }
    thumbInfo.innerHTML = `<span class="badge-pass">${pageOrder.length} PAGE(S) IN EXPORT ORDER</span> <span style="font-size:0.75rem;color:var(--ink-muted);">Drag cards or use arrows to reorder, X to delete</span>`;
    thumbGrid.innerHTML = pageOrder.map((p, idx) => `
      <div class="pdf-thumb" draggable="true" data-idx="${idx}">
        <div class="pdf-thumb-top">
          <span class="tag">#${idx + 1} (p.${p.pageIndex + 1})</span>
          <button type="button" class="pdf-thumb-del" data-del="${idx}" aria-label="Delete page ${p.pageIndex + 1}" title="Delete page">X</button>
        </div>
        <img src="${p.thumbUrl}" alt="Page ${p.pageIndex + 1}" />
        <div class="pdf-thumb-move">
          <button type="button" data-mv="-1" data-idx="${idx}" title="Move left">←</button>
          <button type="button" data-mv="1" data-idx="${idx}" title="Move right">→</button>
        </div>
      </div>
    `).join('');
  };

  thumbGrid.addEventListener('click', (e) => {
    const del = e.target.closest('[data-del]');
    if (del) {
      pageOrder.splice(parseInt(del.dataset.del, 10), 1);
      renderThumbGrid();
      return;
    }
    const mv = e.target.closest('[data-mv]');
    if (mv) {
      const idx = parseInt(mv.dataset.idx, 10);
      const next = idx + parseInt(mv.dataset.mv, 10);
      if (next >= 0 && next < pageOrder.length) {
        [pageOrder[idx], pageOrder[next]] = [pageOrder[next], pageOrder[idx]];
        renderThumbGrid();
      }
    }
  });

  thumbGrid.addEventListener('dragstart', (e) => {
    const card = e.target.closest('.pdf-thumb');
    if (card) dragIdx = parseInt(card.dataset.idx, 10);
  });
  thumbGrid.addEventListener('dragover', (e) => e.preventDefault());
  thumbGrid.addEventListener('drop', (e) => {
    e.preventDefault();
    const card = e.target.closest('.pdf-thumb');
    if (!card || dragIdx === null) return;
    const targetIdx = parseInt(card.dataset.idx, 10);
    if (dragIdx !== targetIdx) {
      const [moved] = pageOrder.splice(dragIdx, 1);
      pageOrder.splice(targetIdx, 0, moved);
      renderThumbGrid();
    }
    dragIdx = null;
  });

  const buildThumbnails = async () => {
    if (!files.length || files[0].type.startsWith('image/')) return;
    thumbWrap.classList.remove('hidden');
    thumbInfo.innerHTML = '<span class="tag">Rendering page thumbnails via pdf.js...</span>';
    try {
      const pdfjs = await getPdfJs();
      pageOrder = [];
      for (let fi = 0; fi < files.length; fi++) {
        const buf = await files[fi].arrayBuffer();
        const pdf = await pdfjs.getDocument({ data: buf }).promise;
        for (let pi = 1; pi <= pdf.numPages; pi++) {
          const page = await pdf.getPage(pi);
          const vp = page.getViewport({ scale: 0.35 });
          const c = document.createElement('canvas');
          c.width = vp.width; c.height = vp.height;
          await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
          pageOrder.push({ fileIndex: fi, pageIndex: pi - 1, thumbUrl: c.toDataURL('image/png') });
        }
      }
      renderThumbGrid();
      out.textContent = `Loaded ${pageOrder.length} page(s). Reorder or delete pages above, then click Export Organized PDF.`;
    } catch (err) {
      thumbInfo.innerHTML = `<span class="badge-fail">Thumbnail preview error: ${escapeHtml(err.message)}</span>`;
    }
  };

  const run = async () => {
    if (!files.length) { out.textContent = 'Please select at least one file first.'; return; }
    out.textContent = 'Processing locally with pdf-lib...';
    try {
      const { PDFDocument, StandardFonts, degrees, rgb } = await getPdfLib();
      const target = await PDFDocument.create();

      if (files[0].type.startsWith('image/')) {
        for (const f of files) {
          const buf = await f.arrayBuffer();
          const img = f.type.includes('png') ? await target.embedPng(buf) : await target.embedJpg(buf);
          const page = target.addPage([img.width, img.height]);
          page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
        }
      } else if (pageOrder.length && !pagesIn.value.trim()) {
        const loadedDocs = await Promise.all(files.map(async (f) => PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true })));
        const list = revChk.checked ? [...pageOrder].reverse() : pageOrder;
        for (const item of list) {
          const [copied] = await target.copyPages(loadedDocs[item.fileIndex], [item.pageIndex]);
          target.addPage(copied);
        }
      } else {
        for (const f of files) {
          const src = await PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
          let idxs = parsePageRanges(pagesIn.value, src.getPageCount());
          if (revChk.checked) idxs = idxs.reverse();
          const copied = await target.copyPages(src, idxs);
          copied.forEach((p) => target.addPage(p));
        }
      }

      const font = await target.embedFont(StandardFonts.HelveticaBold);
      const rot = parseInt(rotIn.value, 10) || 0;
      const pages = target.getPages();
      pages.forEach((p, idx) => {
        if (rot) p.setRotation(degrees((p.getRotation().angle + rot) % 360));
        const { width, height } = p.getSize();
        if (wmIn.value.trim()) {
          p.drawText(toWinAnsi(wmIn.value.trim()), { x: width * 0.18, y: height * 0.45, size: 36, font, color: rgb(0.85, 0.2, 0.2), opacity: 0.35, rotate: degrees(30) });
        }
        if (numsChk.checked) {
          p.drawText(`${idx + 1} / ${pages.length}`, { x: width / 2 - 15, y: 20, size: 10, font, color: rgb(0.2, 0.2, 0.2) });
        }
      });

      const bytes = await target.save();
      const url = pdfTracker.track(new Blob([bytes], { type: 'application/pdf' }));
      out.innerHTML = `Processed <strong>${pages.length} page(s)</strong> (${(bytes.length / 1024).toFixed(1)} KB) <a href="${url}" download="${tool.id}.pdf" class="btn btn-yellow" style="margin-left:8px;">Download PDF</a>`;
    } catch (err) {
      out.innerHTML = `<span class="badge-fail">PDF Error: ${escapeHtml(err.message)}</span>`;
    }
  };

  fIn.onchange = async () => {
    files = [...fIn.files];
    if (isStudioTool(tool.id)) await buildThumbnails();
    else await run();
  };
  el.querySelector('#pfRun').onclick = run;
  if (files.length) {
    if (isStudioTool(tool.id)) buildThumbnails(); else run();
  }
}
