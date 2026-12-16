import { Link, useParams } from 'react-router';
import { ArrowDown, ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react';
import type { ReactNode } from 'react';
import { metaLine, recallFilter } from '../projects';
import { useLang } from '../i18n/lang';
import { usePageTitle, useReveal } from '../hooks';
import MediaSlider from '../components/MediaSlider';
import { ProjectLinks, Tag } from '../components/ui';
import NotFound from './NotFound';

/** Turns **bold** and *italic* in case-study text into elements. */
function rich(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i} className="font-semibold text-zinc-900">{part.slice(2, -2)}</strong>;
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

/** Theme boxes with a highlighted "my part" box below; thin lines show which themes it zooms into. */
function TeamDiagram({ themes, focus, linked }: { themes: string[]; focus: string; linked: string[] }) {
  const idx = linked.map((l) => themes.indexOf(l)).filter((i) => i >= 0);
  const first = Math.min(...idx);
  const last = Math.max(...idx);
  const cols = { gridTemplateColumns: `repeat(${themes.length}, minmax(0, 1fr))` };
  return (
    <figure className="pt-2" aria-label={`${themes.join(', ')}; ${focus}`}>
      {/* 宽屏：一行主题方块，相关主题用细线连到下方高亮方块 */}
      <div className="hidden sm:block">
        <div className="grid gap-3" style={cols}>
          {themes.map((th, i) => (
            <div key={th} className={`p-4 text-sm font-semibold rounded-sm border bg-white text-center ${idx.includes(i) ? 'border-emerald-600 text-zinc-900' : 'border-zinc-200 text-zinc-600'}`}>{th}</div>
          ))}
        </div>
        <div className="grid gap-3 h-10" style={cols}>
          {themes.map((th, i) => (
            <div key={th} className="flex justify-center">
              {idx.includes(i) && <span className="w-px h-full bg-emerald-600" />}
            </div>
          ))}
        </div>
        <div className="grid gap-3" style={cols}>
          <div className="p-4 rounded-sm bg-emerald-600 text-white font-bold text-center flex items-center justify-center gap-2" style={{ gridColumn: `${first + 1} / ${last + 2}` }}>
            <ArrowDown size={16} className="shrink-0" />{focus}
          </div>
        </div>
      </div>
      {/* 手机：竖排 */}
      <div className="sm:hidden space-y-2">
        {themes.map((th, i) => (
          <div key={th} className={`p-3 text-sm font-semibold rounded-sm border bg-white ${idx.includes(i) ? 'border-emerald-600 border-l-4 text-zinc-900' : 'border-zinc-200 text-zinc-600'}`}>{th}</div>
        ))}
        <div className="flex justify-center text-emerald-600"><ArrowDown size={18} /></div>
        <div className="p-3 rounded-sm bg-emerald-600 text-white font-bold text-center">{focus}</div>
      </div>
    </figure>
  );
}

/** The page at /projects/<slug>. Everything on it comes from the project's entry in content.ts. */
export default function ProjectPage() {
  const { slug } = useParams();
  const { t, c, lang } = useLang();
  const PROJECTS = c.PROJECTS;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[index];
  const filter = recallFilter();

  usePageTitle(project?.title);
  useReveal(`${slug}-${lang}`);

  if (!project) return <NotFound />;

  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article className="relative z-10 pt-32 md:pt-40 pb-24 px-6 md:px-24 max-w-[1400px] mx-auto">
      <Link to={{ pathname: '/', search: filter ? `?kind=${filter}` : '', hash: '#projects' }} className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-zinc-500 hover:text-zinc-900 mb-12">
        <ArrowLeft size={14} /> {t.project.all}
      </Link>

      {/* Header */}
      <header className="reveal mb-12">
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase bg-zinc-900 text-white px-2 py-1">{project.label}</span>
          <span className="text-sm text-zinc-500">{project.period}</span>
        </div>
        {metaLine(project, t.kinds, true) && (
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-zinc-500 -mt-3 mb-6">{metaLine(project, t.kinds, true)}</p>
        )}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-[1.05] italic max-w-5xl mb-8">{project.title}</h1>
        <p className="text-xl md:text-2xl text-zinc-600 font-light leading-relaxed max-w-3xl mb-8">{project.summary}</p>
        <ProjectLinks project={project} showCaseStudy={false} />
      </header>

      {/* Media */}
      <div className="reveal mb-16"><MediaSlider slides={project.media} title={project.title} /></div>

      {/* Facts + highlights */}
      <div className="grid lg:grid-cols-12 gap-12 mb-20 reveal">
        <aside className="lg:col-span-4 space-y-8">
          {project.meta.map(([k, v]) => (
            <div key={k}>
              <h2 className="text-[10px] font-bold text-zinc-400 uppercase mb-2 tracking-widest">{k}</h2>
              <p className="font-medium">{v}</p>
            </div>
          ))}
          <div>
            <h2 className="text-[10px] font-bold text-zinc-400 uppercase mb-3 tracking-widest">{t.project.tech}</h2>
            <div className="flex flex-wrap gap-2">{project.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </div>
        </aside>
        {project.highlights.length > 0 && (
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-bold tracking-tight mb-6">{t.project.contributions}</h2>
            <ul className="space-y-4">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-4 text-lg text-zinc-700"><Check size={20} className="text-emerald-600 shrink-0 mt-1" />{h}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Optional case-study sections */}
      {project.caseStudy?.map((section) => (
        <section key={section.heading} className="grid lg:grid-cols-12 gap-x-12 gap-y-6 py-12 border-t border-zinc-200 reveal">
          <h2 className="lg:col-span-4 text-3xl font-bold tracking-tight">{section.heading}</h2>
          {section.paragraphs && (
            <div className="lg:col-span-8 space-y-5 text-lg text-zinc-700 leading-relaxed">
              {section.paragraphs.map((p) => <p key={p}>{rich(p)}</p>)}
            </div>
          )}
          {section.steps && (
            <ol className="lg:col-span-12 grid gap-3 md:grid-cols-5">
                {section.steps.map((s, i) => (
                  <li key={s.title} className={`p-4 rounded-sm border ${i === section.steps!.length - 1 ? 'bg-zinc-900 border-zinc-900 text-white' : 'bg-white border-zinc-200'}`}>
                    <span className={`block text-2xl font-black mb-2 ${i === section.steps!.length - 1 ? 'text-emerald-400' : 'text-emerald-600'}`}>{i + 1}</span>
                    <span className="block font-bold text-base leading-snug mb-2">{s.title}</span>
                    <span className={`block text-sm leading-relaxed ${i === section.steps!.length - 1 ? 'text-zinc-300' : 'text-zinc-600'}`}>{s.text}</span>
                  </li>
                ))}
              </ol>
            )}
          <div className={`lg:col-span-8 space-y-5 text-lg text-zinc-700 leading-relaxed ${section.paragraphs || section.steps ? 'lg:col-start-5' : ''}`}>
            {section.team && <TeamDiagram {...section.team} />}
            {section.stats && (
              <div className="grid gap-3 sm:grid-cols-3 pt-2">
                {section.stats.map((s) => (
                  <div key={s.value + s.label} className="p-5 bg-white border border-zinc-200 rounded-sm">
                    <span className="block text-4xl font-black tracking-tight text-emerald-700 mb-2">{s.value}</span>
                    <span className="block text-sm text-zinc-600 leading-snug">{s.label}</span>
                  </div>
                ))}
              </div>
            )}
            {section.bars && (
              <figure className="pt-2">
                {section.bars.title && <figcaption className="text-sm font-bold text-zinc-900 mb-3">{section.bars.title}</figcaption>}
                <div className="space-y-3">
                  {section.bars.rows.map((r) => (
                    <div key={r.label} className="grid grid-cols-[7.5rem_1fr] items-center gap-3 text-sm">
                      <span className="text-zinc-600">{r.label}</span>
                      <div className="flex h-8 rounded-sm overflow-hidden bg-zinc-100" role="img" aria-label={`${r.label}: ${r.value}% ${section.bars!.valueLabel}`}>
                        <div className="bg-emerald-600 text-white font-bold flex items-center px-2 min-w-[3rem]" style={{ width: `${r.value}%` }}>{r.value}%</div>
                        {section.bars!.restLabel && <div className="flex-1 flex items-center justify-center text-zinc-500">{100 - r.value}%</div>}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-5 mt-3 text-xs text-zinc-500">
                  <span className="flex items-center gap-2"><span className="w-3 h-3 bg-emerald-600 rounded-sm" />{section.bars.valueLabel}</span>
                  {section.bars.restLabel && <span className="flex items-center gap-2"><span className="w-3 h-3 bg-zinc-200 rounded-sm" />{section.bars.restLabel}</span>}
                </div>
              </figure>
            )}
            {section.table && (
              <div className="overflow-x-auto pt-2">
                <table className="w-full text-sm md:text-base border-collapse">
                  <thead>
                    <tr className="border-b-2 border-zinc-900 text-left">
                      {section.table.head.map((h, i) => <th key={h} className={`py-2 pr-4 font-bold text-zinc-900 align-bottom ${i > 0 ? 'text-right' : ''}`}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, ri) => {
                      const bold = section.table!.boldLastRow && ri === section.table!.rows.length - 1;
                      return (
                        <tr key={row.join('|')} className={`border-b border-zinc-200 ${bold ? 'font-bold text-zinc-900 border-t-2 border-t-zinc-300' : ''}`}>
                          {row.map((c, ci) => <td key={ci} className={`py-2 pr-4 ${ci > 0 ? 'text-right tabular-nums' : 'min-w-[8rem]'}`}>{c}</td>)}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
            {section.notes?.map((p) => <p key={p}>{rich(p)}</p>)}
            {section.bullets && (
              <ul className="space-y-3">
                {section.bullets.map((b) => (<li key={b} className="flex gap-4"><Check size={18} className="text-emerald-600 shrink-0 mt-1.5" /><span>{rich(b)}</span></li>))}
              </ul>
            )}
            {section.images?.map((img) => (
              <figure key={img.src} className="pt-2">
                <img src={img.src} alt={img.alt ?? img.caption ?? section.heading} loading="lazy" className="w-full rounded-sm border border-zinc-200 shadow-sm" />
                {img.caption && <figcaption className="text-sm text-zinc-500 mt-3">{img.caption}</figcaption>}
              </figure>
            ))}
            {section.link && (
              <a href={section.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold tracking-widest uppercase rounded-sm border border-zinc-900 hover:bg-zinc-900 hover:text-white transition-colors">
                {section.link.label} <ExternalLink size={14} />
              </a>
            )}
          </div>
        </section>
      ))}

      {/* Prev / next */}
      {PROJECTS.length > 1 && (
        <nav className="grid sm:grid-cols-2 gap-6 pt-12 mt-8 border-t border-zinc-200">
          <Link to={`/projects/${prev.slug}`} className="group p-6 border border-zinc-200 hover:border-zinc-900 rounded-sm transition-colors">
            <span className="flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-2"><ArrowLeft size={12} /> {t.project.previous}</span>
            <span className="font-bold italic group-hover:text-emerald-700">{prev.title}</span>
          </Link>
          <Link to={`/projects/${next.slug}`} className="group p-6 border border-zinc-200 hover:border-zinc-900 rounded-sm transition-colors sm:text-right">
            <span className="flex items-center gap-2 sm:justify-end text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-2">{t.project.next} <ArrowRight size={12} /></span>
            <span className="font-bold italic group-hover:text-emerald-700">{next.title}</span>
          </Link>
        </nav>
      )}
    </article>
  );
}
