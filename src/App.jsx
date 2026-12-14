import React, { useEffect, useState, useRef } from 'react';
import {
  Mail, Phone, Github, Linkedin, Terminal, Globe, Layout, Server, ArrowUpRight, ArrowDown,
  FileText, MapPin, Languages, Briefcase, Menu, X, Check,
} from 'lucide-react';
import { PROFILE, HERO, ABOUT, PROJECTS, EXPERIENCE, SKILLS } from './content';

/**
 * Luyao Zhang's Portfolio
 * All text lives in ./content.js — edit that file to update the site.
 * This file only handles layout and behaviour.
 */

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const SKILL_ICONS = { globe: Globe, layout: Layout, server: Server, terminal: Terminal };

// ---------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------

const SectionTitle = ({ kicker, children }) => (
  <div className="mb-16 reveal opacity-0 translate-y-12 transition-all duration-1000">
    <span className="text-[10px] font-bold tracking-[0.4em] text-zinc-400 block mb-4 uppercase italic">{kicker}</span>
    <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">{children}</h2>
  </div>
);

const Tag = ({ children }) => (
  <span className="text-[10px] border border-zinc-200 px-3 py-1 text-zinc-500">{children}</span>
);

const ProjectSlider = ({ slides, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (slides.length <= 1) return;
    timeoutRef.current = setTimeout(() => setCurrentIndex((i) => (i === slides.length - 1 ? 0 : i + 1)), 5000);
    return () => clearTimeout(timeoutRef.current);
  }, [currentIndex, slides.length]);

  return (
    <div className="group relative overflow-hidden bg-zinc-100 rounded-sm aspect-[16/10] shadow-sm border border-zinc-200 transition-all duration-700 hover:shadow-2xl">
      <div className="flex transition-transform duration-1000 h-full" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
        {slides.map((slide, index) => (
          <div key={index} className="min-w-full h-full relative overflow-hidden flex items-center justify-center bg-zinc-900">
            {slide.type === 'video' && (
              <video src={slide.src} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
            )}
            {slide.type === 'image' && (
              <img src={slide.src} alt={title} loading="lazy" className="w-full h-full object-cover" />
            )}
            {slide.type === 'youtube' && (
              <iframe
                src={`https://www.youtube.com/embed/${slide.id}?autoplay=1&mute=1&loop=1&playlist=${slide.id}&modestbranding=1&rel=0&iv_load_policy=3`}
                className="w-full h-full"
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            )}
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-8 flex gap-3 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              aria-label={`Show slide ${index + 1}`}
              onClick={() => setCurrentIndex(index)}
              className={`h-1 transition-all duration-500 rounded-full ${currentIndex === index ? 'w-12 bg-white' : 'w-4 bg-white/40'}`}
            />
          ))}
        </div>
      )}
      {slides[currentIndex].type !== 'youtube' && (
        <div className="absolute top-6 right-6 z-20 pointer-events-none">
          <span className={`${slides[currentIndex].type !== 'image' ? 'bg-red-500' : 'bg-white/20'} text-white text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full flex items-center gap-2 backdrop-blur-sm`}>
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            {slides[currentIndex].type !== 'image' ? 'Live Demo' : 'Gallery View'}
          </span>
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------
// Navigation (desktop bar + mobile menu)
// ---------------------------------------------------------------------

const Nav = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 py-5 md:py-6 px-6 md:px-12 flex justify-between items-center text-zinc-900 bg-zinc-50/85 backdrop-blur-md border-b border-zinc-200/70">
        <a href="#top" className="text-xl font-bold tracking-[0.2em]">LY.ZHANG</a>
        <div className="hidden md:flex items-center space-x-10 text-[10px] font-bold tracking-[0.3em] uppercase">
          {NAV.map((item) => (<a key={item.label} href={item.href} className="hover:text-emerald-600">{item.label}</a>))}
          {PROFILE.cvUrl && <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer" className="border border-zinc-900 px-3 py-1.5 hover:bg-zinc-900 hover:text-white transition-colors">CV ↓</a>}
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
            {NAV.map((item) => (<a key={item.label} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>))}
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
};

// ---------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------

const App = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('opacity-100', 'translate-y-0'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const facts = [
    PROFILE.workStatus && { icon: <Briefcase size={14} />, text: PROFILE.workStatus },
    PROFILE.location && { icon: <MapPin size={14} />, text: PROFILE.location },
    PROFILE.languages && { icon: <Languages size={14} />, text: PROFILE.languages },
  ].filter(Boolean);

  const contacts = [
    PROFILE.email && { icon: <Mail />, label: 'Email', text: PROFILE.email, href: `mailto:${PROFILE.email}` },
    PROFILE.linkedin && { icon: <Linkedin />, label: 'LinkedIn', text: PROFILE.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '').replace(/\/$/, ''), href: PROFILE.linkedin },
    PROFILE.github && { icon: <Github />, label: 'GitHub', text: PROFILE.github, href: `https://github.com/${PROFILE.github}` },
    PROFILE.phone && { icon: <Phone />, label: 'Phone', text: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/[^+\d]/g, '')}` },
  ].filter(Boolean);

  return (
    <div id="top" className="bg-zinc-50 text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white relative">
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 0.5px, transparent 0.5px), linear-gradient(90deg, #000 0.5px, transparent 0.5px)', backgroundSize: '40px 40px' }} />
      <Nav />

      {/* ---------- Hero ---------- */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-24 pt-28 pb-16 max-w-[1920px] mx-auto relative overflow-hidden z-10">
        <div className="reveal opacity-0 translate-y-12 transition-all duration-[1.5s]">
          <span className="text-xs font-bold tracking-[0.4em] text-zinc-500 uppercase block mb-8">— {PROFILE.name} · {PROFILE.title}</span>
          <h1 className="text-[13vw] md:text-[8vw] font-bold leading-[0.9] tracking-tighter mb-12">
            {HERO.headline[0]} <br /><span className="text-zinc-400 font-light italic">{HERO.headline[1]}</span>
          </h1>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div className="max-w-2xl">
              <p className="text-2xl text-zinc-700 font-light leading-relaxed">{HERO.tagline}</p>
              {HERO.sub && <p className="mt-4 text-base text-zinc-500 leading-relaxed">{HERO.sub}</p>}
              {facts.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-700">
                  {facts.map((f, i) => (<li key={i} className="flex items-center gap-2"><span className="text-emerald-600">{f.icon}</span>{f.text}</li>))}
                </ul>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <a href="#projects" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-zinc-900 text-white text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-emerald-600 transition-colors">
                View Projects <ArrowDown size={16} />
              </a>
              {PROFILE.cvUrl && (
                <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-zinc-900 text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-zinc-900 hover:text-white transition-colors">
                  Download CV <FileText size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="absolute right-[-5%] top-[20%] text-[25vw] font-bold text-zinc-200/40 select-none -z-10 leading-none tracking-tighter" aria-hidden="true">GIS</div>
      </section>

      {/* ---------- About ---------- */}
      <section id="about" className="py-24 px-6 md:px-24 max-w-[1920px] mx-auto relative z-10 scroll-mt-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionTitle kicker="00 — About">Hello, <br />I'm Luyao.</SectionTitle>
            {PROFILE.photo && (
              <img src={PROFILE.photo} alt={PROFILE.name} className="w-56 aspect-[4/5] object-cover rounded-sm shadow-lg reveal opacity-0 translate-y-12 transition-all duration-1000" />
            )}
          </div>
          <div className="lg:col-span-7 lg:col-start-6 space-y-6 text-xl text-zinc-600 leading-relaxed font-light reveal opacity-0 translate-y-12 transition-all duration-1000 delay-200">
            {ABOUT.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section id="projects" className="py-24 px-6 md:px-24 max-w-[1920px] mx-auto relative z-10 scroll-mt-20">
        <SectionTitle kicker="01 — Selected Work">Projects.</SectionTitle>
        <div className="space-y-24">
          {PROJECTS.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <React.Fragment key={p.title}>
                {i > 0 && <div className="w-full h-px bg-zinc-200/60" />}
                <article className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center reveal opacity-0 translate-y-12 transition-all duration-1000">
                  <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}><ProjectSlider slides={p.media} title={p.title} /></div>
                  <div className={`lg:col-span-5 flex flex-col justify-center ${flip ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center gap-4 mb-5">
                      <span className="text-4xl font-black text-zinc-300">{String(i + 1).padStart(2, '0')}</span>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase bg-zinc-900 text-white px-2 py-1">{p.label}</span>
                      <span className="text-xs text-zinc-400">{p.period}</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-5 leading-tight italic">{p.title}</h3>
                    <p className="text-zinc-600 leading-relaxed mb-5">{p.summary}</p>
                    {p.highlights?.length > 0 && (
                      <ul className="space-y-2 mb-6">
                        {p.highlights.map((h) => (
                          <li key={h} className="flex gap-3 text-sm text-zinc-700"><Check size={16} className="text-emerald-600 shrink-0 mt-0.5" />{h}</li>
                        ))}
                      </ul>
                    )}
                    <div className="flex flex-wrap gap-2 mb-6">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                    {p.meta?.length > 0 && (
                      <div className="grid grid-cols-2 gap-8 border-t border-zinc-200 pt-5">
                        {p.meta.map(([k, v]) => (
                          <div key={k}><h4 className="text-[10px] font-bold text-zinc-400 uppercase mb-2 tracking-widest">{k}</h4><p className="text-sm font-medium">{v}</p></div>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </React.Fragment>
            );
          })}
        </div>
      </section>

      {/* ---------- Experience & Education ---------- */}
      <section id="experience" className="py-24 px-6 md:px-24 max-w-[1920px] mx-auto relative z-10 scroll-mt-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4"><SectionTitle kicker="02 — Background">Experience & <br />Education.</SectionTitle></div>
          <div className="lg:col-span-8 space-y-14 reveal opacity-0 translate-y-12 transition-all duration-1000 delay-200">
            {EXPERIENCE.map((item) => (
              <div key={item.role} className="relative pl-8 border-l border-zinc-200 hover:border-zinc-900 transition-colors duration-500">
                <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 bg-zinc-900 rounded-full ring-4 ring-zinc-50" />
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase">{item.period}</span>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${item.type === 'Education' ? 'border-emerald-200 text-emerald-700' : 'border-zinc-300 text-zinc-500'}`}>{item.type}</span>
                </div>
                <h3 className="text-2xl font-bold italic mb-1">{item.role}</h3>
                <p className="text-sm font-medium text-zinc-500 mb-4">{item.org}{item.place && ` · ${item.place}`}</p>
                {item.desc && <p className="text-zinc-600 text-lg leading-relaxed max-w-2xl">{item.desc}</p>}
                {item.points?.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {item.points.map((pt) => (<li key={pt} className="flex gap-3 text-zinc-700"><Check size={16} className="text-emerald-600 shrink-0 mt-1" />{pt}</li>))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Skills ---------- */}
      <section id="skills" className="py-24 bg-zinc-100 px-6 md:px-24 relative z-10 border-y border-zinc-200 scroll-mt-20">
        <div className="max-w-[1800px] mx-auto">
          <SectionTitle kicker="03 — Toolkit">Skills.</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-6 reveal opacity-0 translate-y-12 transition-all duration-1000 delay-200">
            {SKILLS.map((group) => {
              const Icon = SKILL_ICONS[group.icon] || Globe;
              return (
                <div key={group.title} className="group p-8 md:p-10 bg-white border border-zinc-200 rounded-sm transition-all duration-300 hover:border-zinc-400 hover:shadow-lg">
                  <div className="w-12 h-12 mb-6 flex items-center justify-center bg-zinc-100 text-zinc-900 rounded-sm group-hover:bg-zinc-900 group-hover:text-white transition-colors"><Icon /></div>
                  <h3 className="font-bold tracking-tight text-2xl italic mb-4">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((s) => (<span key={s} className="text-[10px] font-bold tracking-widest uppercase border border-zinc-100 bg-zinc-50 px-3 py-1.5 rounded-sm group-hover:border-zinc-200 transition-colors">{s}</span>))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="py-32 bg-zinc-900 text-white px-6 relative overflow-hidden z-10 text-center scroll-mt-0">
        <span className="text-xs font-bold tracking-[0.5em] text-emerald-400 mb-10 block uppercase">{PROFILE.workStatus || 'Get in touch'}</span>
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-10 uppercase text-zinc-300">UNVEILING COMPLEXITY.<br /> EMPOWERING RESCUE.</h2>
        <p className="text-zinc-400 text-xl font-light mb-14 max-w-3xl mx-auto">Looking for a WebGIS or geovisualisation internship in Europe. I'd love to hear about your team — let&rsquo;s talk.</p>
        {PROFILE.cvUrl && (
          <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 mb-16 px-8 py-4 bg-white text-zinc-900 text-sm font-bold tracking-widest uppercase rounded-sm hover:bg-emerald-400 transition-colors">
            <FileText size={18} /> Download CV
          </a>
        )}
        <div className={`grid gap-6 max-w-5xl mx-auto mb-24 ${contacts.length >= 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : contacts.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {contacts.map((c) => (
            <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex flex-col items-center p-8 border border-zinc-800 hover:border-zinc-600 hover:bg-zinc-800/50 transition-all rounded-sm">
              <span className="mb-4 text-zinc-500 group-hover:text-white">{c.icon}</span>
              <span className="text-sm font-bold tracking-widest uppercase text-zinc-500 mb-2">{c.label}</span>
              <span className="text-base font-light text-zinc-300 group-hover:text-white break-all">{c.text}</span>
            </a>
          ))}
        </div>
        <div className="flex justify-center border-t border-zinc-800 pt-10 text-zinc-500 text-[10px] font-bold tracking-[0.3em] uppercase">© {new Date().getFullYear()} {PROFILE.name} — {PROFILE.title}</div>
      </section>
    </div>
  );
};

export default App;
