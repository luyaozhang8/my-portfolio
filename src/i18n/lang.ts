import { createContext, useContext } from 'react';
import { LANGS, UI_TEXT, type Lang, type UI } from './ui';
import type { Content } from './localize';

export interface LangState { lang: Lang; setLang: (l: Lang) => void; t: UI; c: Content }

export const LangContext = createContext<LangState | null>(null);

/** Current language, the interface text (t) and the translated content (c). */
export function useLang(): LangState {
  const v = useContext(LangContext);
  if (!v) throw new Error('useLang outside LangProvider');
  return v;
}

const STORE = 'portfolio-lang';
const isLang = (v: unknown): v is Lang => LANGS.some((l) => l.code === v);

/**
 * First language: ?lang=zh in the address (shareable link) → the visitor's last choice
 * → the browser language (German / Chinese / Polish) → English.
 */
export function initialLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (isLang(q)) return q;
    const saved = localStorage.getItem(STORE);
    if (isLang(saved)) return saved;
  } catch { /* storage may be blocked */ }
  for (const l of navigator.languages ?? [navigator.language]) {
    const p = l.toLowerCase().slice(0, 2);
    if (p === 'zh' || p === 'pl' || p === 'de') return p;
    if (p === 'en') return 'en';
  }
  return 'en';
}

export function saveLang(l: Lang) {
  try { localStorage.setItem(STORE, l); } catch { /* storage may be blocked */ }
}

export { UI_TEXT };
