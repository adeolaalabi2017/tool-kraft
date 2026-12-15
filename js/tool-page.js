import { ALL_TOOLS } from './registry.js?v=11';
import {
  REC_KEY, readJsonStorage, initThemeToggle,
  toggleMobileNav as toggleNavEl, showToast as showToastEl,
  copyText as copyWithToast, escapeHtml
} from './shared.js?v=12';

const themeToggle = document.getElementById('themeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const toastEl = document.getElementById('toast');

initThemeToggle(themeToggle);

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => toggleNavEl(mobileNav, mobileMenuBtn));
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileNav && !mobileNav.classList.contains('hidden')) {
    toggleNavEl(mobileNav, mobileMenuBtn, true);
    mobileMenuBtn.focus();
  }
});

const showToast = (msg) => showToastEl(toastEl, msg);
const copyText = (text) => copyWithToast(toastEl, text);

const toolId = document.body.dataset.toolId;
const workspace = document.getElementById('toolWorkspace');
if (toolId && workspace) {
  const tool = ALL_TOOLS.find((t) => t.id === toolId);
  if (tool) {
    try {
      const recent = readJsonStorage(REC_KEY, []);
      const next = [toolId, ...recent.filter((x) => x !== toolId)].slice(0, 12);
      localStorage.setItem(REC_KEY, JSON.stringify(next));
    } catch {}

    workspace.innerHTML = tool.render(null);
    tool.mount(workspace, { copyText, showToast, escapeHtml }, null);
  } else {
    workspace.innerHTML = '<p>Tool not found.</p>';
  }
}

const shareBtn = document.getElementById('shareToolBtn');
if (shareBtn) {
  shareBtn.addEventListener('click', () => {
    copyText(window.location.href).then(() => showToast('Tool URL copied!'));
  });
}
