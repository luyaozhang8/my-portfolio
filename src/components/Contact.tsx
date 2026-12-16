import type { ReactNode } from 'react';
import { FileText, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../content';
import Affiliations from './Affiliations';
import ContactForm from './ContactForm';

interface ContactItem { icon: ReactNode; label: string; text: string; href: string }

/** Dark contact block + footer, shown at the bottom of every page. */
export default function Contact() {
  const contacts = [
    PROFILE.email && { icon: <Mail />, label: 'Email', text: PROFILE.email, href: `mailto:${PROFILE.email}` },
    PROFILE.linkedin && {
      icon: <Linkedin />,
      label: 'LinkedIn',
      text: PROFILE.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '').replace(/\/$/, ''),
      href: PROFILE.linkedin,
    },
    PROFILE.github && { icon: <Github />, label: 'GitHub', text: PROFILE.github, href: `https://github.com/${PROFILE.github}` },
    PROFILE.phone && { icon: <Phone />, label: 'Phone', text: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/[^+\d]/g, '')}` },
  ].filter(Boolean) as ContactItem[];

  const cols = contacts.length >= 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : contacts.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';

  return (
    <section id="contact" className="py-32 bg-zinc-900 text-white px-6 relative overflow-hidden z-10 text-center">
      <span className="text-xs font-bold tracking-[0.5em] text-emerald-400 mb-10 block uppercase">{PROFILE.workStatus || 'Get in touch'}</span>
      <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-10 uppercase text-zinc-300">UNVEILING COMPLEXITY.<br /> EMPOWERING RESCUE.</h2>
      <p className="text-zinc-400 text-xl font-light mb-14 max-w-3xl mx-auto">
        Looking for a WebGIS or geovisualisation internship in Europe. I'd love to hear about your team — let&rsquo;s talk.
      </p>
      {/* 留言表单：访客直接在页面上发消息 */}
      <ContactForm />
      {PROFILE.cvUrl && (
        <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 mb-16 px-8 py-4 border border-zinc-600 text-zinc-200 text-sm font-bold tracking-widest uppercase rounded-sm hover:bg-white hover:text-zinc-900 transition-colors">
          <FileText size={18} /> Download CV
        </a>
      )}
      <div className={`grid gap-6 max-w-5xl mx-auto mb-24 ${cols}`}>
        {contacts.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="group flex flex-col items-center p-8 border border-zinc-800 hover:border-zinc-600 hover:bg-zinc-800/50 transition-all rounded-sm"
          >
            <span className="mb-4 text-zinc-500 group-hover:text-white">{c.icon}</span>
            <span className="text-sm font-bold tracking-widest uppercase text-zinc-500 mb-2">{c.label}</span>
            <span className="text-base font-light text-zinc-300 group-hover:text-white break-all">{c.text}</span>
          </a>
        ))}
      </div>
      {/* 学校与资助方 logo：每一页底部 */}
      <div className="max-w-5xl mx-auto mb-16 bg-white rounded-sm px-8 py-6 flex justify-center text-left">
        <Affiliations size="sm" />
      </div>
      <div className="flex justify-center border-t border-zinc-800 pt-10 text-zinc-500 text-[10px] font-bold tracking-[0.3em] uppercase">
        © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.title}
      </div>
    </section>
  );
}
