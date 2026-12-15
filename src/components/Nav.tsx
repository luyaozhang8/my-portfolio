import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../content';

// Section links point at the home page ("/#about"), so they also work from project pages.
const NAV = [
  { label: 'About', hash: '#about' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Contact', hash: '#contact' },
];

export default function Nav() {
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
        <Link to="/" className="text-xl font-bold tracking-[0.2em]">LY.ZHANG</Link>
        <div className="hidden md:flex items-center space-x-10 text-[10px] font-bold tracking-[0.3em] uppercase">
          {NAV.map((item) => (
            <Link key={item.label} to={{ pathname: '/', hash: item.hash }} className="hover:text-emerald-600">{item.label}</Link>
          ))}
          {PROFILE.cvUrl && (
            <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer" className="border border-zinc-900 px-3 py-1.5 hover:bg-zinc-900 hover:text-white transition-colors">CV ↓</a>
          )}
        </div>
        <button className="md:hidden p-2 -mr-2" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <Menu size={26} />
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 z-[60] bg-zinc-900 text-white flex flex-col px-6 py-6 md:hidden" role="dialog" aria-modal="true">
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold tracking-[0.2em]">LY.ZHANG</span>
            <button className="p-2 -mr-2" aria-label="Close menu" onClick={() => setOpen(false)}><X size={26} /></button>
          </div>
          <div className="flex flex-col gap-6 mt-16 text-4xl font-bold tracking-tighter">
            {NAV.map((item) => (
              <Link key={item.label} to={{ pathname: '/', hash: item.hash }} onClick={() => setOpen(false)}>{item.label}</Link>
            ))}
          </div>
          {PROFILE.cvUrl && (
            <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer" className="mt-auto flex items-center justify-center gap-3 py-4 bg-white text-zinc-900 text-sm font-bold tracking-widest uppercase">
              <FileText size={18} /> Download CV
            </a>
          )}
        </div>
      )}
    </>
  );
}
