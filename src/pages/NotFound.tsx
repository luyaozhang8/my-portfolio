import { Link } from 'react-router';
import { usePageTitle } from '../hooks';
import { useLang } from '../i18n/lang';

export default function NotFound() {
  const { t } = useLang();
  usePageTitle(t.notFound.title);
  return (
    <section className="relative z-10 min-h-[70vh] flex flex-col items-center justify-center text-center px-6 pt-32 pb-24">
      <span className="text-[10px] font-bold tracking-[0.4em] text-zinc-400 uppercase mb-6">404</span>
      <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">{t.notFound.heading}</h1>
      <p className="text-zinc-500 text-lg mb-10">{t.notFound.text}</p>
      <Link to="/" className="px-8 py-4 bg-zinc-900 text-white text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-emerald-600 transition-colors">{t.notFound.back}</Link>
    </section>
  );
}
