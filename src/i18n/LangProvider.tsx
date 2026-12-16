import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { LangContext, initialLang, saveLang, UI_TEXT } from './lang';
import { CONTENT } from './localize';
import { LANGS, type Lang } from './ui';

export default function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = LANGS.find((l) => l.code === lang)!.html;
  }, [lang]);

  const value = useMemo(() => ({
    lang,
    setLang: (l: Lang) => { saveLang(l); setLangState(l); },
    t: UI_TEXT[lang],
    c: CONTENT[lang],
  }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
