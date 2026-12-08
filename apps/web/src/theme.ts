import { ref } from 'vue';

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'ln-theme';
const LIGHT_COLOR = '#fbf6ef';
const DARK_COLOR = '#1d1917';

export const themePreference = ref<ThemePreference>('system');
export const resolvedTheme = ref<ResolvedTheme>('light');

let mediaQuery: MediaQueryList | null = null;
let listenerBound = false;

function parsePreference(value: unknown): ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system' ? value : 'system';
}

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  mediaQuery = mediaQuery || window.matchMedia('(prefers-color-scheme: dark)');
  return mediaQuery.matches ? 'dark' : 'light';
}

function syncDom(resolved: ResolvedTheme) {
  resolvedTheme.value = resolved;
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = resolved;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', resolved === 'dark' ? DARK_COLOR : LIGHT_COLOR);
}

export function applyTheme(pref: unknown, persist = true) {
  const next = parsePreference(pref);
  themePreference.value = next;
  if (persist && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* Storage may be unavailable in restricted contexts. */
    }
  }
  syncDom(next === 'system' ? getSystemTheme() : next);
}

export function initTheme() {
  let saved: string | null = null;
  if (typeof window !== 'undefined') {
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      saved = null;
    }
    if (!listenerBound && window.matchMedia) {
      mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addEventListener('change', () => {
        if (themePreference.value === 'system') syncDom(getSystemTheme());
      });
      listenerBound = true;
    }
  }
  applyTheme(saved, false);
}
