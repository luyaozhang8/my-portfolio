import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import type { Project } from '../types';
import { KIND_DOT, cardCover, cardLine, cardTitle } from '../projects';
import { useLang } from '../i18n/lang';

/**
 * One card in "Projects at a glance". The whole card is one link to /projects/<slug>.
 * Phones: horizontal card with a 96 × 96 thumbnail and no tags.
 * Tablet and up: cover on top (16:9). Desktop: small cards turn horizontal so they are shorter.
 */
export default function ProjectCard({ project: p, uniform = false }: { project: Project; uniform?: boolean }) {
  const { t } = useLang();
  const featured = !!p.featured;
  // uniform = every card in the grid uses the same vertical layout (used when the grid is filtered,
  // so a featured card and a small card never sit side by side in different layouts).
  const vertical = featured || uniform;
  const cover = cardCover(p);
  const tags = p.tags.slice(0, vertical ? 3 : 2);
  const live = p.links?.live ? (p.liveBadge ?? t.project.liveSite) : '';

  return (
    <Link
      to={`/projects/${p.slug}`}
      className="group block h-full bg-white border border-zinc-200 rounded-sm overflow-hidden transition-colors hover:border-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
    >
      <article className={`flex h-full flex-row md:flex-col ${vertical ? '' : 'lg:flex-row'}`}>
        <div
          className={`relative shrink-0 overflow-hidden bg-zinc-100 w-24 h-24 m-3 rounded-sm md:m-0 md:rounded-none md:w-full md:h-auto md:aspect-[16/9] ${
            vertical ? '' : 'lg:w-2/5 lg:aspect-auto lg:min-h-[168px]'
          }`}
        >
          {cover && (
            <img
              src={cover}
              alt=""
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
          {p.role && (
            <span className="hidden md:block absolute top-3 left-3 text-[10px] font-bold tracking-wider uppercase bg-white/90 text-zinc-800 px-2 py-1 rounded-full shadow-sm">
              {p.role}
            </span>
          )}
        </div>

        <div className={`flex flex-col gap-2 min-w-0 py-3 pr-4 md:p-6 ${vertical ? '' : 'lg:p-5 lg:justify-center'}`}>
          {featured && <span className="md:hidden self-start text-[9px] font-bold tracking-widest uppercase text-emerald-700">{t.projects.featured}</span>}
          {/* 手机上只显示类型和年份；平板以上再加背景（Internship 等） */}
          <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-zinc-500 leading-relaxed">
            {p.kind && <span className={`inline-block w-2 h-2 rounded-full mr-2 align-[1px] ${KIND_DOT[p.kind]}`} aria-hidden="true" />}
            {[p.kind && t.kinds[p.kind], p.year].filter(Boolean).join(' · ')}
            {p.context && <span className="hidden md:inline"> · {p.context}</span>}
            {live && (
              <span className="text-emerald-700 whitespace-nowrap">
                {'  '}<span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 ml-2 mr-1.5 align-[1px]" aria-hidden="true" />{live}
              </span>
            )}
          </p>
          <h3 className={`font-bold italic leading-tight line-clamp-2 flex items-start gap-2 ${vertical ? 'text-lg md:text-2xl' : 'text-lg md:text-xl'}`}>
            <span className="group-hover:text-emerald-700 transition-colors">{cardTitle(p)}</span>
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="shrink-0 mt-1 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100"
            />
          </h3>
          <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2">{cardLine(p)}</p>
          {tags.length > 0 && (
            <div className="hidden md:flex flex-wrap gap-2 pt-1">
              {tags.map((t) => <span key={t} className="text-[10px] border border-zinc-200 px-2.5 py-0.5 text-zinc-500">{t}</span>)}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
