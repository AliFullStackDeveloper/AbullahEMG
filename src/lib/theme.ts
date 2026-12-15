export type Theme = "light" | "dark";
export const THEME_STORAGE_KEY = "abdullah-theme";
export const THEME_CHANGE_EVENT = "abdullah-theme-change";

// Runs during HTML parsing, before the first paint. Only static constants are interpolated.
export const THEME_INIT_SCRIPT = `(function(){var t;try{t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})}catch(e){}if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t})()`;

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

export function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function getServerThemeSnapshot(): Theme {
  return "light";
}

export function subscribeToTheme(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const syncPreference = () => {
    applyTheme(storedTheme() ?? (media.matches ? "dark" : "light"));
    onChange();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY || event.key === null) syncPreference();
  };
  const onSystemChange = () => {
    if (!storedTheme()) syncPreference();
  };
  // Also restores the attribute if development remounts the root layout.
  syncPreference();
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", onSystemChange);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", onSystemChange);
  };
}

export function toggleTheme() {
  const next: Theme = getThemeSnapshot() === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch { /* Works for this page when storage is unavailable. */ }
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}
