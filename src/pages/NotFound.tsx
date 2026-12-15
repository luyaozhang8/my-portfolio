import { Link } from 'react-router';
import { usePageTitle } from '../hooks';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="relative z-10 min-h-[70vh] flex flex-col items-center justify-center text-center px-6 pt-32 pb-24">
      <span className="text-[10px] font-bold tracking-[0.4em] text-zinc-400 uppercase mb-6">404</span>
      <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Off the map.</h1>
      <p className="text-zinc-500 text-lg mb-10">This page doesn't exist — maybe the link changed.</p>
      <Link to="/" className="px-8 py-4 bg-zinc-900 text-white text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-emerald-600 transition-colors">Back to home</Link>
    </section>
  );
}
