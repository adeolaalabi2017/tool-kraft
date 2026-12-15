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
