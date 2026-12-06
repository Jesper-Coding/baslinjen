import { useSyncExternalStore } from "react";

export type Lang = "sv" | "en";

export const LANG_KEY = "baslinjen-lang";

function readLang(): Lang {
  try {
    if (typeof localStorage === "undefined") return "sv";
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "sv") return saved;
  } catch {
    /* Private mode can block storage. Swedish stays the default for this tab. */
  }
  return "sv";
}

let lang: Lang = readLang();
const listeners = new Set<() => void>();

function applyLang(next: Lang) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = next;
}

function emit() {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* The choice still applies until the tab closes. */
  }
  applyLang(lang);
  listeners.forEach((listener) => listener());
}

if (typeof document !== "undefined") applyLang(lang);

export function getLang(): Lang {
  return lang;
}

export function subscribeLang(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribeLang, getLang, getLang);
}

export function setLang(next: Lang) {
  if (next !== "sv" && next !== "en") return;
  if (lang === next) return;
  lang = next;
  emit();
}
