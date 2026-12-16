import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { FileText, Menu, X } from 'lucide-react';
import { useLang } from '../i18n/lang';
import { LANGS } from '../i18n/ui';

// Section links point at the home page ("/#about"), so they also work from project pages.
const NAV = [
  { key: 'projects', hash: '#projects' },
  { key: 'about', hash: '#about' },
  { key: 'experience', hash: '#experience' },
  { key: 'skills', hash: '#skills' },
  { key: 'contact', hash: '#contact' },
] as const;

/** EN · 中文 · PL switcher. */
function LangSwitch({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div className={`flex items-center gap-1 ${className}`} role="group" aria-label={t.language}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.html}
          aria-pressed={lang === l.code}
          title={l.name}
          onClick={() => setLang(l.code)}
          className={`px-1.5 sm:px-2 py-1 rounded-sm transition-colors ${
            lang === l.code
              ? dark ? 'bg-white text-zinc-900' : 'bg-zinc-900 text-white'
              : dark ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'
          }`}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}

export default function Nav() {
  const { t, c } = useLang();
  const { PROFILE } = c;
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the page or section changes.
  const [lastKey, setLastKey] = useState(location.key);
  if (lastKey !== location.key) {
    setLastKey(location.key);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 py-5 md:py-6 px-6 md:px-12 flex justify-between items-center text-zinc-900 bg-zinc-50/85 backdrop-blur-md border-b border-zinc-200/70">
        <Link to="/" className="text-lg sm:text-xl font-bold tracking-[0.15em] sm:tracking-[0.2em] shrink-0">LY.ZHANG</Link>
        <div className="hidden lg:flex items-center gap-6 xl:gap-10 text-[10px] font-bold tracking-[0.2em] xl:tracking-[0.3em] uppercase whitespace-nowrap">
          {NAV.map((item) => (
            <Link key={item.key} to={{ pathname: '/', hash: item.hash }} className="hover:text-emerald-600">{t.nav[item.key]}</Link>
          ))}
          {PROFILE.cvUrl && (
            <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer" className="border border-zinc-900 px-3 py-1.5 hover:bg-zinc-900 hover:text-white transition-colors">{t.nav.cv}</a>
          )}
          <LangSwitch className="tracking-[0.1em] -mr-2 shrink-0" />
        </div>
        {/* 手机和平板：语言切换直接放在顶栏，不用打开菜单 */}
        <div className="lg:hidden flex items-center gap-1 sm:gap-2">
          <LangSwitch className="text-[11px] font-bold tracking-wide sm:tracking-wider whitespace-nowrap gap-0.5 sm:gap-1" />
          <button className="p-2 -mr-2" aria-label={t.nav.openMenu} aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu size={26} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-[60] bg-zinc-900 text-white flex flex-col px-6 py-6 lg:hidden" role="dialog" aria-modal="true">
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold tracking-[0.2em]">LY.ZHANG</span>
            <button className="p-2 -mr-2" aria-label={t.nav.closeMenu} onClick={() => setOpen(false)}><X size={26} /></button>
          </div>
          <div className="flex flex-col gap-6 mt-16 text-4xl font-bold tracking-tighter">
            {NAV.map((item) => (
              <Link key={item.key} to={{ pathname: '/', hash: item.hash }} onClick={() => setOpen(false)}>{t.nav[item.key]}</Link>
            ))}
          </div>
          <LangSwitch dark className="mt-12 text-sm font-bold tracking-wider" />
          {PROFILE.cvUrl && (
            <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer" className="mt-auto flex items-center justify-center gap-3 py-4 bg-white text-zinc-900 text-sm font-bold tracking-widest uppercase">
              <FileText size={18} /> {t.downloadCv}
            </a>
          )}
        </div>
      )}
    </>
  );
}
