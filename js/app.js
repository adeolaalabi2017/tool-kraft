import { ALL_TOOLS, CATEGORIES, findToolsForFile } from './registry.js?v=11';
import {
  FAV_KEY, REC_KEY, readJsonStorage, initThemeToggle,
  toggleMobileNav as toggleNavEl, showToast as showToastEl,
  copyText as copyWithToast, escapeHtml
} from './shared.js?v=12';

const PAGE_SIZE = 48;
const FEATURED_IDS = ['pdf-studio', 'photo-editor', 'json-formatter', 'qr-generator'];
const DEFAULT_TITLE = 'TOOL KRAFT | 576 Free 100% Client-Side Utility Tools';
const DEFAULT_DESC = '576 free, fast, 100% client-side web utility tools for PDFs, images, data, code, text, design, files, security, business, and media. Zero uploads, no signup.';

let activeCategory = 'all';
let searchQuery = '';
let visibleLimit = PAGE_SIZE;
let currentToolId = null;
let favorites = new Set(readJsonStorage(FAV_KEY, []));
let recentIds = readJsonStorage(REC_KEY, []);
let cmdSelectedIndex = 0;

const toolsGrid = document.getElementById('toolsGrid');
const featuredSection = document.getElementById('featuredSection');
const featuredGrid = document.getElementById('featuredGrid');
const loadMoreWrap = document.getElementById('loadMoreWrap');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const emptyState = document.getElementById('emptyState');
const emptyMsg = document.getElementById('emptyMsg');
const searchInput = document.getElementById('searchInput');
const filterPills = document.getElementById('filterPills');
const toastEl = document.getElementById('toast');

const modal = document.getElementById('toolModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalIcon = document.getElementById('modalIcon');
const modalBody = document.getElementById('modalBody');

const cmdModal = document.getElementById('cmdModal');
const cmdInput = document.getElementById('cmdInput');
const cmdList = document.getElementById('cmdList');

const dropzone = document.getElementById('dropzone');
const dropFileInput = document.getElementById('dropFileInput');
const dropMatches = document.getElementById('dropMatches');
const themeToggle = document.getElementById('themeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

initThemeToggle(themeToggle);

function toggleMobileNav(forceClose = false) {
  toggleNavEl(mobileNav, mobileMenuBtn, forceClose);
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => toggleMobileNav());
}

export function showToast(msg = 'Copied to clipboard!') {
  showToastEl(toastEl, msg);
}

export function copyText(text) {
  return copyWithToast(toastEl, text);
}

export { escapeHtml };

function saveFavorites() {
  localStorage.setItem(FAV_KEY, JSON.stringify([...favorites]));
}

function recordRecent(id) {
  recentIds = [id, ...recentIds.filter((x) => x !== id)].slice(0, 12);
  localStorage.setItem(REC_KEY, JSON.stringify(recentIds));
  renderFilterPills();
}

function renderFilterPills() {
  const pills = [
    ...CATEGORIES.map((c) => ({ id: c.id, label: `${c.label} (${c.count})` })),
    { id: 'favorites', label: `Favorites (${favorites.size})` },
    { id: 'recent', label: `Recent (${recentIds.length})` }
  ];
  filterPills.innerHTML = pills
    .map((p) => `<button type="button" class="pill ${activeCategory === p.id ? 'active' : ''}" data-category="${p.id}" role="tab" aria-selected="${activeCategory === p.id}">${p.label}</button>`)
    .join('');
}

function scoreMatch(tool, q) {
  const t = tool.title.toLowerCase();
  const d = tool.desc.toLowerCase();
  const qNorm = q.replace(/[-_\s]/g, '');
  const tNorm = t.replace(/[-_\s]/g, '');
  const dNorm = d.replace(/[-_\s]/g, '');
  if (t === q || tNorm === qNorm) return 0;
  if (t.startsWith(q) || tNorm.startsWith(qNorm)) return 1;
  if (t.includes(q) || tNorm.includes(qNorm) || tool.id.includes(q)) return 2;
  if (tool.category.toLowerCase().includes(q)) return 3;
  if (d.includes(q) || dNorm.includes(qNorm)) return 4;
  return 99;
}

function getFilteredTools() {
  const q = searchQuery.trim().toLowerCase();
  let list = ALL_TOOLS;
  if (activeCategory === 'favorites') {
    list = ALL_TOOLS.filter((t) => favorites.has(t.id));
  } else if (activeCategory === 'recent') {
    list = recentIds.map((id) => ALL_TOOLS.find((t) => t.id === id)).filter(Boolean);
  } else if (activeCategory !== 'all') {
    list = ALL_TOOLS.filter((t) => t.category === activeCategory);
  }
  if (!q) return list;
  return list
    .map((t) => ({ t, s: scoreMatch(t, q) }))
    .filter((x) => x.s < 99)
    .sort((a, b) => a.s - b.s)
    .map((x) => x.t);
}

function renderFeatured() {
  if (activeCategory !== 'all' || searchQuery.trim()) {
    featuredSection.classList.add('hidden');
    return;
  }
  const items = FEATURED_IDS.map((id) => ALL_TOOLS.find((t) => t.id === id)).filter(Boolean);
  featuredSection.classList.remove('hidden');
  featuredGrid.innerHTML = items.map((t) => `
    <article class="featured-card">
      <div class="card-top">
        <div class="card-icon" aria-hidden="true">${t.icon}</div>
        <div class="card-meta">
          <h3 class="card-title">${escapeHtml(t.title)}</h3>
          <div class="card-tags"><span class="tag">${t.category}</span><span class="tag">FLAGSHIP</span></div>
        </div>
      </div>
      <p class="card-desc">${escapeHtml(t.desc)}</p>
      <div class="modal-actions" style="margin-top:auto;">
        <button type="button" class="btn btn-white" data-open="${t.id}" style="width:100%;">OPEN WORKSPACE</button>
      </div>
    </article>
  `).join('');
}

function renderTools() {
  renderFeatured();
  const filtered = getFilteredTools();
  if (filtered.length === 0) {
    toolsGrid.innerHTML = '';
    loadMoreWrap.classList.add('hidden');
    emptyMsg.textContent = searchQuery
      ? `No tools match "${searchQuery}".`
      : activeCategory === 'favorites'
        ? 'No favorite tools pinned yet. Click PIN on any tool card!'
        : 'No tools in this view yet.';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  const slice = filtered.slice(0, visibleLimit);
  toolsGrid.innerHTML = slice
    .map((t) => {
      const isFav = favorites.has(t.id);
      return `
        <article class="tool-card ${t.theme || ''}">
          <div class="card-top">
            <div class="card-icon" aria-hidden="true">${t.icon}</div>
            <div class="card-meta">
              <div class="card-title-row">
                <h3 class="card-title">${escapeHtml(t.title)}</h3>
                <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-fav="${t.id}" aria-pressed="${isFav}" aria-label="Pin ${escapeHtml(t.title)} to favorites">${isFav ? 'PINNED' : 'PIN'}</button>
              </div>
              <div class="card-tags">
                <span class="tag">${t.category}</span>
                ${t.tags.slice(0, 2).map((tag) => `<span class="tag">${tag}</span>`).join('')}
              </div>
            </div>
          </div>
          <p class="card-desc">${escapeHtml(t.desc)}</p>
          <div class="card-actions">
            <button type="button" class="btn ${t.btnClass}" data-open="${t.id}">${t.actionLabel}</button>
            <button type="button" class="btn ${t.btnClass}" data-copy="${t.id}">COPY</button>
          </div>
        </article>
      `;
    })
    .join('');

  if (filtered.length > slice.length) {
    loadMoreBtn.textContent = `LOAD MORE TOOLS (SHOWING ${slice.length} OF ${filtered.length})`;
    loadMoreWrap.classList.remove('hidden');
  } else {
    loadMoreWrap.classList.add('hidden');
  }
}

function setCategory(cat) {
  activeCategory = cat;
  visibleLimit = PAGE_SIZE;
  renderFilterPills();
  renderTools();
}

function setMetaDescription(text) {
  const m = document.querySelector('meta[name="description"]');
  if (m) m.setAttribute('content', text);
}

function getToolShareUrl(id) {
  return `${window.location.origin}/tools/${id}/`;
}

export function openToolModal(id, initialInput = null, pushHash = true) {
  const tool = ALL_TOOLS.find((t) => t.id === id);
  if (!tool) return;
  currentToolId = id;
  recordRecent(id);
  modalTitle.textContent = tool.title;
  modalDesc.textContent = tool.desc;
  modalIcon.textContent = tool.icon;
  modalBody.innerHTML = tool.render(initialInput);
  tool.mount(modalBody, { copyText, showToast, escapeHtml }, initialInput);
  modal.classList.remove('hidden');
  document.title = `${tool.title} | TOOL KRAFT`;
  setMetaDescription(tool.desc);
  if (pushHash && window.location.hash !== `#tool/${id}`) {
    history.replaceState(null, '', `#tool/${id}`);
  }
  if (activeCategory === 'recent') renderTools();
}

function closeModal(clearHash = true) {
  currentToolId = null;
  modal.classList.add('hidden');
  modalBody.innerHTML = '';
  document.title = DEFAULT_TITLE;
  setMetaDescription(DEFAULT_DESC);
  if (clearHash && window.location.hash.startsWith('#tool/')) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

function handleHashRoute() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#tool/')) {
    const slug = decodeURIComponent(hash.slice(6).split('?')[0]);
    if (slug && slug !== currentToolId) openToolModal(slug, null, false);
    return;
  }
  if (hash.startsWith('#category/')) {
    const cat = decodeURIComponent(hash.slice(10));
    const valid = cat === 'favorites' || cat === 'recent' || CATEGORIES.some((c) => c.id === cat);
    if (valid) {
      if (!modal.classList.contains('hidden')) closeModal(false);
      setCategory(cat);
    }
    return;
  }
  if (!hash && !modal.classList.contains('hidden')) {
    closeModal(false);
  }
}

function getCmdResults() {
  const q = cmdInput.value.trim().toLowerCase();
  if (!q) return ALL_TOOLS.slice(0, 12);
  return ALL_TOOLS
    .map((t) => ({ t, s: scoreMatch(t, q) }))
    .filter((x) => x.s < 99)
    .sort((a, b) => a.s - b.s)
    .slice(0, 15)
    .map((x) => x.t);
}

function renderCmdList() {
  const items = getCmdResults();
  if (cmdSelectedIndex >= items.length) cmdSelectedIndex = 0;
  cmdList.innerHTML = items.length
    ? items.map((t, i) => `
        <button type="button" class="cmd-item ${i === cmdSelectedIndex ? 'selected' : ''}" data-cmd-open="${t.id}">
          <span class="cmd-item-left"><span aria-hidden="true">${t.icon}</span><span>${escapeHtml(t.title)}</span></span>
          <span class="cmd-item-cat">${t.category}</span>
        </button>
      `).join('')
    : '<div style="padding:16px;text-align:center;font-weight:700;">No matching tools.</div>';
}

function openCmdPalette() {
  cmdInput.value = '';
  cmdSelectedIndex = 0;
  renderCmdList();
  cmdModal.classList.remove('hidden');
  setTimeout(() => cmdInput.focus(), 20);
}

function closeCmdPalette() {
  cmdModal.classList.add('hidden');
}

async function handleDroppedFile(file) {
  if (!file) return;
  const matches = findToolsForFile(file);
  const isTextLike = !file.type.startsWith('image/') && file.type !== 'application/pdf' && file.size < 1024 * 512;
  const payload = isTextLike ? await file.text().catch(() => file) : file;

  if (matches.length === 1) {
    dropMatches.classList.add('hidden');
    openToolModal(matches[0].id, payload);
    return;
  }

  dropMatches.innerHTML = `<span>Open <strong>${escapeHtml(file.name)}</strong> with:</span>` +
    matches.map((m) => `<button type="button" class="btn btn-white" data-drop-open="${m.id}">${m.icon} ${escapeHtml(m.title)}</button>`).join('');
  dropMatches.classList.remove('hidden');

  dropMatches.querySelectorAll('[data-drop-open]').forEach((btn) => {
    btn.onclick = () => {
      dropMatches.classList.add('hidden');
      openToolModal(btn.dataset.dropOpen, payload);
    };
  });
}

// Events
filterPills.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill');
  if (btn) setCategory(btn.dataset.category);
});

document.querySelectorAll('.nav-link[data-filter]').forEach((link) => {
  link.addEventListener('click', () => {
    setCategory(link.dataset.filter);
    toggleMobileNav(true);
  });
});
document.querySelectorAll('#mobileNav .nav-link:not([data-filter])').forEach((link) => {
  link.addEventListener('click', () => toggleMobileNav(true));
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  visibleLimit = PAGE_SIZE;
  renderTools();
});

document.getElementById('searchBtn').addEventListener('click', () => {
  searchInput.focus();
  renderTools();
});

loadMoreBtn.addEventListener('click', () => {
  visibleLimit += PAGE_SIZE;
  renderTools();
});

document.getElementById('kbdTrigger').addEventListener('click', openCmdPalette);

document.getElementById('resetFilterBtn').addEventListener('click', () => {
  searchQuery = '';
  searchInput.value = '';
  setCategory('all');
});

featuredGrid.addEventListener('click', (e) => {
  const openBtn = e.target.closest('[data-open]');
  if (openBtn) openToolModal(openBtn.dataset.open);
});

toolsGrid.addEventListener('click', (e) => {
  const favBtn = e.target.closest('[data-fav]');
  if (favBtn) {
    const id = favBtn.dataset.fav;
    if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
    saveFavorites();
    renderFilterPills();
    renderTools();
    return;
  }
  const openBtn = e.target.closest('[data-open]');
  if (openBtn) {
    openToolModal(openBtn.dataset.open);
    return;
  }
  const copyBtn = e.target.closest('[data-copy]');
  if (copyBtn) {
    const tool = ALL_TOOLS.find((t) => t.id === copyBtn.dataset.copy);
    if (tool) copyText(getToolShareUrl(tool.id)).then(() => showToast('Tool link copied!'));
  }
});

document.getElementById('shareToolBtn').addEventListener('click', () => {
  if (currentToolId) copyText(getToolShareUrl(currentToolId)).then(() => showToast('Shareable tool link copied!'));
});
document.getElementById('closeModalBtn').addEventListener('click', () => closeModal(true));
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(true); });
cmdModal.addEventListener('click', (e) => { if (e.target === cmdModal) closeCmdPalette(); });

cmdInput.addEventListener('input', () => { cmdSelectedIndex = 0; renderCmdList(); });
cmdInput.addEventListener('keydown', (e) => {
  const items = getCmdResults();
  if (e.key === 'ArrowDown') { e.preventDefault(); cmdSelectedIndex = (cmdSelectedIndex + 1) % Math.max(1, items.length); renderCmdList(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); cmdSelectedIndex = (cmdSelectedIndex - 1 + items.length) % Math.max(1, items.length); renderCmdList(); }
  else if (e.key === 'Enter' && items[cmdSelectedIndex]) {
    e.preventDefault();
    const id = items[cmdSelectedIndex].id;
    closeCmdPalette();
    openToolModal(id);
  }
});

cmdList.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-cmd-open]');
  if (btn) {
    closeCmdPalette();
    openToolModal(btn.dataset.cmdOpen);
  }
});

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openCmdPalette();
  } else if (e.key === 'Escape') {
    if (!cmdModal.classList.contains('hidden')) closeCmdPalette();
    else if (!modal.classList.contains('hidden')) closeModal(true);
    else if (mobileNav && !mobileNav.classList.contains('hidden')) {
      toggleMobileNav(true);
      mobileMenuBtn.focus();
    }
  }
});

dropzone.addEventListener('click', () => dropFileInput.click());
dropFileInput.addEventListener('change', () => { if (dropFileInput.files[0]) handleDroppedFile(dropFileInput.files[0]); });
dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('drag-over'); });
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
dropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropzone.classList.remove('drag-over');
  if (e.dataTransfer.files[0]) handleDroppedFile(e.dataTransfer.files[0]);
});

window.addEventListener('hashchange', handleHashRoute);

function showPasteSuggestions(label, payload, toolIds) {
  const tools = toolIds.map((id) => ALL_TOOLS.find((t) => t.id === id)).filter(Boolean);
  if (!tools.length) return;
  dropMatches.innerHTML = `<span>${escapeHtml(label)}</span>` +
    tools.map((m) => `<button type="button" class="btn btn-white" data-paste-open="${m.id}">${escapeHtml(m.title)}</button>`).join('');
  dropMatches.classList.remove('hidden');
  dropMatches.querySelectorAll('[data-paste-open]').forEach((btn) => {
    btn.onclick = () => {
      dropMatches.classList.add('hidden');
      openToolModal(btn.dataset.pasteOpen, payload);
    };
  });
}

document.addEventListener('paste', (e) => {
  const active = document.activeElement;
  if (active && (['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName) || active.isContentEditable)) return;
  if (!modal.classList.contains('hidden') || !cmdModal.classList.contains('hidden')) return;

  const cd = e.clipboardData;
  if (!cd) return;

  const items = [...(cd.items || [])];
  const imgItem = items.find((it) => it.type.startsWith('image/'));
  if (imgItem) {
    const file = imgItem.getAsFile();
    if (file) {
      e.preventDefault();
      handleDroppedFile(file);
      showToast('Image pasted! Choose a tool');
      return;
    }
  }

  const text = (cd.getData('text/plain') || '').trim();
  if (!text) return;

  if ((text.startsWith('{') || text.startsWith('['))) {
    try {
      JSON.parse(text);
      e.preventDefault();
      openToolModal('json-formatter', text);
      showToast('JSON detected: opened JSON Formatter');
      return;
    } catch {}
  }

  if (/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/.test(text)) {
    e.preventDefault();
    openToolModal('jwt-decoder', text);
    showToast('JWT detected: opened JWT Decoder');
    return;
  }

  if (/^https?:\/\/\S+$/i.test(text)) {
    e.preventDefault();
    showPasteSuggestions('Pasted URL:', text, ['qr-generator', 'url-parser', 'url-encoder']);
    showToast('URL detected! Pick a tool');
    return;
  }

  if (text.includes('<svg') && text.includes('</svg>')) {
    e.preventDefault();
    openToolModal('svg-optimizer', text);
    showToast('SVG detected: opened SVG Optimizer');
    return;
  }

  e.preventDefault();
  showPasteSuggestions('Pasted text:', text, ['word-counter', 'markdown-editor', 'hash-generator', 'base64-encoder']);
});

if ('serviceWorker' in navigator) {
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister())).catch(() => {});
    if (window.caches) caches.keys().then((keys) => keys.forEach((k) => caches.delete(k))).catch(() => {});
  } else {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

renderFilterPills();
renderTools();
handleHashRoute();
