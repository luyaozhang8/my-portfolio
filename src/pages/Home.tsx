import { type ReactNode } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router';
import { ArrowDown, ArrowUpRight, Briefcase, Check, Database, FileText, Globe, Languages, Layout, Map, MapPin, Server, Terminal } from 'lucide-react';
import type { SkillGroup } from '../types';
import { useReveal, usePageTitle } from '../hooks';
import ProjectCard from '../components/ProjectCard';
import Affiliations from '../components/Affiliations';
import { SectionTitle } from '../components/ui';
import { KIND_FILTERS, kindFromKey, rememberFilter } from '../projects';
import { useLang } from '../i18n/lang';

const SKILL_ICONS: Record<SkillGroup['icon'], typeof Globe> = {
  globe: Globe, layout: Layout, server: Server, terminal: Terminal, database: Database, map: Map,
};

export default function Home() {
  const { t, c, lang } = useLang();
  const { ABOUT, EXPERIENCE, HERO, PROFILE, SKILLS } = c;
  useReveal(`home-${lang}`);
  usePageTitle();

  const facts = [
    PROFILE.workStatus && { icon: <Briefcase size={14} />, text: PROFILE.workStatus },
    PROFILE.location && { icon: <MapPin size={14} />, text: PROFILE.location },
    PROFILE.languages && { icon: <Languages size={14} />, text: PROFILE.languages },
  ].filter(Boolean) as { icon: ReactNode; text: string }[];

  // 查看项目 / 下载简历：始终放在文字下面
  const heroButtons = (layout: string) => (
    <div className={layout}>
      <Link to={{ hash: '#projects' }} className="inline-flex items-center justify-center gap-3 whitespace-nowrap px-8 py-4 bg-zinc-900 text-white text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-emerald-600 transition-colors">
        {t.viewProjects} <ArrowDown size={16} />
      </Link>
      {PROFILE.cvUrl && (
        <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 whitespace-nowrap px-8 py-4 border border-zinc-900 text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-zinc-900 hover:text-white transition-colors">
          {t.downloadCv} <FileText size={16} />
        </a>
      )}
    </div>
  );

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="min-h-[max(560px,75vh)] flex flex-col justify-center px-6 md:px-24 pt-24 pb-8 max-w-[1920px] mx-auto relative overflow-hidden z-10">
        <div className="reveal">
          {/* 宽屏：左右各占一半——左边居中的大圆形头像，右边文字和按钮；手机和平板：小头像在名字左边，按钮在文字下面 */}
          <div className={PROFILE.avatar ? 'lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 xl:gap-20' : ''}>
            {PROFILE.avatar && (
              <div className="hidden lg:flex justify-center">
                <img
                  src={PROFILE.avatar}
                  alt={t.photoAlt}
                  className="w-[22rem] xl:w-[26rem] 2xl:w-[30rem] max-w-full aspect-square rounded-full object-cover ring-8 ring-white shadow-xl"
                />
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-5 mb-8">
                {PROFILE.avatar && (
                  <img
                    src={PROFILE.avatar}
                    alt={t.photoAlt}
                    className="lg:hidden w-24 h-24 md:w-36 md:h-36 rounded-full object-cover shrink-0 ring-4 ring-white shadow-lg"
                  />
                )}
                <span className="text-xs font-bold tracking-[0.4em] text-zinc-500 uppercase leading-relaxed">— {PROFILE.name} · {PROFILE.title}</span>
              </div>
              <h1 className={`text-[13vw] md:text-[8vw] font-bold leading-[0.9] tracking-tighter mb-10 ${PROFILE.avatar ? 'lg:text-[5.2vw] 2xl:text-[100px]' : ''}`}>
                {HERO.headline[0]} <br /><span lang="en" className="text-zinc-400 font-light italic">{HERO.headline[1]}</span>
              </h1>
              <div className={`flex flex-col justify-between gap-8 lg:gap-10 ${PROFILE.avatar ? '' : 'lg:flex-row lg:items-end lg:gap-12'}`}>
                <div className="max-w-2xl">
                  <p className={`text-2xl text-zinc-700 font-light leading-relaxed ${PROFILE.avatar ? 'lg:text-xl xl:text-2xl' : ''}`}>{HERO.tagline}</p>
                  {HERO.sub && <p className="mt-4 text-base text-zinc-500 leading-relaxed">{HERO.sub}</p>}
                  {facts.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-700">
                      {facts.map((f) => (<li key={f.text} className="flex items-center gap-2"><span className="text-emerald-600">{f.icon}</span>{f.text}</li>))}
                    </ul>
                  )}
                </div>
                {heroButtons('flex flex-col sm:flex-row sm:flex-wrap gap-4 shrink-0')}
              </div>
            </div>
          </div>
          {/* 学校与资助方 logo：首屏醒目位置 */}
          <Affiliations className="mt-10 pt-6 border-t border-zinc-200" />
        </div>
        {!PROFILE.avatar && (
          <div className="absolute right-[-5%] top-[20%] text-[25vw] font-bold text-zinc-200/40 select-none -z-10 leading-none tracking-tighter" aria-hidden="true">GIS</div>
        )}
      </section>

      <ProjectsOverview />

      {/* ---------- About ---------- */}
      <section id="about" className="py-24 px-6 md:px-24 max-w-[1920px] mx-auto relative z-10 scroll-mt-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionTitle kicker={t.about.kicker}>{t.about.title[0]} <br />{t.about.title[1]}</SectionTitle>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 space-y-6 text-xl text-zinc-600 leading-relaxed font-light reveal">
            {ABOUT.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* ---------- Experience & Education ---------- */}
      <section id="experience" className="py-24 px-6 md:px-24 max-w-[1920px] mx-auto relative z-10 scroll-mt-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4"><SectionTitle kicker={t.experience.kicker}>{t.experience.title[0]} <br />{t.experience.title[1]}</SectionTitle></div>
          <div className="lg:col-span-8 space-y-14 reveal">
            {EXPERIENCE.map((item) => (
              <div key={item.period} className="relative pl-8 border-l border-zinc-200 hover:border-zinc-900 transition-colors duration-500">
                <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 bg-zinc-900 rounded-full ring-4 ring-zinc-50" />
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase">{item.period}</span>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${item.type === 'Education' ? 'border-emerald-200 text-emerald-700' : 'border-zinc-300 text-zinc-500'}`}>{t.expTypes[item.type]}</span>
                </div>
                <h3 className="text-2xl font-bold italic mb-1">
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-700 transition-colors">
                      {item.role} <ArrowUpRight size={18} className="inline align-[2px] text-zinc-400" aria-hidden="true" />
                    </a>
                  ) : item.role}
                </h3>
                <p className="text-sm font-medium text-zinc-500 mb-4">{item.org}{item.place && ` · ${item.place}`}</p>
                {item.desc && <p className="text-zinc-600 text-lg leading-relaxed max-w-2xl">{item.desc}</p>}
                {item.points && item.points.length > 0 && (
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
          <SectionTitle kicker={t.skills.kicker}>{t.skills.title}</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-6 reveal">
            {SKILLS.map((group) => {
              const Icon = SKILL_ICONS[group.icon] ?? Globe;
              return (
                <div key={group.icon + group.title} className="group p-8 md:p-10 bg-white border border-zinc-200 rounded-sm transition-all duration-300 hover:border-zinc-400 hover:shadow-lg">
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
    </>
  );
}

/** "Projects at a glance": every project as a compact card, with optional filtering by kind (?kind=eo). */
function ProjectsOverview() {
  const { t, c } = useLang();
  const ORDERED_PROJECTS = c.PROJECTS;
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const key = params.get('kind');
  const kind = kindFromKey(key);
  const shown = kind ? ORDERED_PROJECTS.filter((p) => p.kind === kind) : ORDERED_PROJECTS;

  const choose = (next: string | null) => {
    rememberFilter(next);
    navigate({ pathname: '/', search: next ? `?kind=${next}` : '', hash: location.hash || '#projects' }, { replace: true, state: { noScroll: true } });
  };

  const btn = (active: boolean) =>
    `px-3 py-1.5 text-[10px] font-bold tracking-widest uppercase rounded-full border transition-colors ${
      active ? 'bg-zinc-900 border-zinc-900 text-white' : 'border-zinc-300 text-zinc-600 hover:border-zinc-900 hover:text-zinc-900'
    }`;

  return (
    <section id="projects" className="pt-6 pb-24 px-6 md:px-24 max-w-[1920px] mx-auto relative z-10 scroll-mt-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-[10px] font-bold tracking-[0.4em] text-zinc-400 block mb-2 uppercase italic">{t.projects.kicker}</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">{t.projects.title}</h2>
        </div>
        <div className="flex flex-col gap-2 lg:items-end">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.projects.filterLabel}>
            <button type="button" className={btn(!kind)} aria-pressed={!kind} onClick={() => choose(null)}>{t.projects.all}</button>
            {KIND_FILTERS.map((f) => (
              <button key={f.key} type="button" className={btn(kind === f.kind)} aria-pressed={kind === f.kind} onClick={() => choose(f.key)}>{t.kinds[f.kind]}</button>
            ))}
          </div>
          <p className="text-xs text-zinc-500">
            <span aria-live="polite">{t.projects.count(shown.length)}</span>
            <span className="italic"> · {t.projects.hint}</span>
          </p>
        </div>
      </div>

      <ul key={key ?? 'all'} className="grid md:grid-cols-2 gap-4 md:gap-6 animate-fade-in">
        {shown.map((p) => (
          <li key={p.slug}><ProjectCard project={p} uniform={!!kind} /></li>
        ))}
      </ul>
    </section>
  );
}
