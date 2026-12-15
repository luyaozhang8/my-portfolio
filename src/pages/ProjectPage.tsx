import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PROJECTS } from '../content';
import { usePageTitle, useReveal } from '../hooks';
import MediaSlider from '../components/MediaSlider';
import { ProjectLinks, Tag } from '../components/ui';
import NotFound from './NotFound';

/** The page at /projects/<slug>. Everything on it comes from the project's entry in content.ts. */
export default function ProjectPage() {
  const { slug } = useParams();
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[index];

  usePageTitle(project?.title);
  useReveal(slug);

  if (!project) return <NotFound />;

  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article className="relative z-10 pt-32 md:pt-40 pb-24 px-6 md:px-24 max-w-[1400px] mx-auto">
      <Link to={{ pathname: '/', hash: '#projects' }} className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-zinc-500 hover:text-zinc-900 mb-12">
        <ArrowLeft size={14} /> All projects
      </Link>

      {/* Header */}
      <header className="reveal mb-12">
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase bg-zinc-900 text-white px-2 py-1">{project.label}</span>
          <span className="text-sm text-zinc-500">{project.period}</span>
        </div>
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
            <h2 className="text-[10px] font-bold text-zinc-400 uppercase mb-3 tracking-widest">Tech</h2>
            <div className="flex flex-wrap gap-2">{project.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </div>
        </aside>
        {project.highlights.length > 0 && (
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-bold tracking-tight mb-6">Key contributions</h2>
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
        <section key={section.heading} className="grid lg:grid-cols-12 gap-12 py-12 border-t border-zinc-200 reveal">
          <h2 className="lg:col-span-4 text-3xl font-bold tracking-tight">{section.heading}</h2>
          <div className="lg:col-span-8 space-y-5 text-lg text-zinc-700 leading-relaxed">
            {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
            {section.bullets && (
              <ul className="space-y-3">
                {section.bullets.map((b) => (<li key={b} className="flex gap-4"><Check size={18} className="text-emerald-600 shrink-0 mt-1.5" />{b}</li>))}
              </ul>
            )}
            {section.images?.map((img) => (
              <figure key={img.src} className="pt-2">
                <img src={img.src} alt={img.caption ?? section.heading} loading="lazy" className="w-full rounded-sm border border-zinc-200 shadow-sm" />
                {img.caption && <figcaption className="text-sm text-zinc-500 mt-3">{img.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      ))}

      {/* Prev / next */}
      {PROJECTS.length > 1 && (
        <nav className="grid sm:grid-cols-2 gap-6 pt-12 mt-8 border-t border-zinc-200">
          <Link to={`/projects/${prev.slug}`} className="group p-6 border border-zinc-200 hover:border-zinc-900 rounded-sm transition-colors">
            <span className="flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-2"><ArrowLeft size={12} /> Previous</span>
            <span className="font-bold italic group-hover:text-emerald-700">{prev.title}</span>
          </Link>
          <Link to={`/projects/${next.slug}`} className="group p-6 border border-zinc-200 hover:border-zinc-900 rounded-sm transition-colors sm:text-right">
            <span className="flex items-center gap-2 sm:justify-end text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-2">Next <ArrowRight size={12} /></span>
            <span className="font-bold italic group-hover:text-emerald-700">{next.title}</span>
          </Link>
        </nav>
      )}
    </article>
  );
}
