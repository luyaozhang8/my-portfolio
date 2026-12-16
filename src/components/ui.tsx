import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import type { Project } from '../types';
import { useLang } from '../i18n/lang';

export function SectionTitle({ kicker, children }: { kicker: string; children: ReactNode }) {
  return (
    <div className="mb-16 reveal">
      <span className="text-[10px] font-bold tracking-[0.4em] text-zinc-400 block mb-4 uppercase italic">{kicker}</span>
      <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">{children}</h2>
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="text-[10px] border border-zinc-200 px-3 py-1 text-zinc-500">{children}</span>;
}

/** "Case study", "Live site" and "Code" buttons for a project. */
export function ProjectLinks({ project, showCaseStudy = true }: { project: Project; showCaseStudy?: boolean }) {
  const { t } = useLang();
  const btn = 'inline-flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold tracking-widest uppercase rounded-sm transition-colors';
  return (
    <div className="flex flex-wrap gap-3">
      {showCaseStudy && (
        <Link to={`/projects/${project.slug}`} className={`${btn} bg-zinc-900 text-white hover:bg-emerald-600`}>
          {t.project.caseStudy} <ArrowRight size={14} />
        </Link>
      )}
      {project.links?.live && (
        <a href={project.links.live} target="_blank" rel="noopener noreferrer" className={`${btn} border border-zinc-900 hover:bg-zinc-900 hover:text-white`}>
          {project.links.liveLabel ?? t.project.liveSite} <ExternalLink size={14} />
        </a>
      )}
      {project.links?.code && (
        <a href={project.links.code} target="_blank" rel="noopener noreferrer" className={`${btn} border border-zinc-300 text-zinc-600 hover:border-zinc-900 hover:text-zinc-900`}>
          {project.links.codeLabel ?? t.project.code} <Github size={14} />
        </a>
      )}
    </div>
  );
}

export const GridBackground = () => (
  <div
    className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
    style={{
      backgroundImage: 'linear-gradient(#000 0.5px, transparent 0.5px), linear-gradient(90deg, #000 0.5px, transparent 0.5px)',
      backgroundSize: '40px 40px',
    }}
  />
);
