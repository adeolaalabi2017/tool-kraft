export const THEME_KEY = 'tk_theme';
export const FAV_KEY = 'tk_favorites';
export const REC_KEY = 'tk_recent';

export function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function applyTheme(theme, themeToggle) {
  const isDark = theme === 'dark';
  if (isDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeToggle) {
      themeToggle.textContent = 'LIGHT';
      themeToggle.setAttribute('aria-pressed', 'true');
    }
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (themeToggle) {
      themeToggle.textContent = 'DARK';
      themeToggle.setAttribute('aria-pressed', 'false');
    }
  }
}

export function initThemeToggle(themeToggle) {
  applyTheme(localStorage.getItem(THEME_KEY) || 'light', themeToggle);
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next, themeToggle);
    });
  }
}

export function toggleMobileNav(mobileNav, mobileMenuBtn, forceClose = false) {
  if (!mobileNav || !mobileMenuBtn) return;
  const open = forceClose ? false : mobileNav.classList.contains('hidden');
  mobileNav.classList.toggle('hidden', !open);
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
}

export function showToast(toastEl, msg = 'Copied to clipboard!') {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.add('hidden'), 1800);
}

export async function copyText(toastEl, text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(toastEl, 'Copied to clipboard!');
  } catch {
    showToast(toastEl, 'Copy failed, select manually');
  }
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function createUrlTracker() {
  let prev = null;
  return {
    track(blob) {
      if (prev) URL.revokeObjectURL(prev);
      prev = URL.createObjectURL(blob);
      return prev;
    },
    revoke() {
      if (prev) {
        URL.revokeObjectURL(prev);
        prev = null;
      }
    }
  };
}
