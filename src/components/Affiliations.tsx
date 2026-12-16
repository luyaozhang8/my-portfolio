import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n/lang';

/**
 * University and funder logos (Copernicus Master). Shown in the hero and in the footer of every page.
 * If AFFILIATIONS.href is set, the label and the logos link to the programme website.
 */
export default function Affiliations({ className = '', size = 'md' }: { className?: string; size?: 'md' | 'sm' }) {
  const { t, c } = useLang();
  const { AFFILIATIONS } = c;
  if (!AFFILIATIONS.logos.length) return null;
  const h = (large?: boolean) =>
    size === 'sm' ? (large ? 'h-10 md:h-12' : 'h-8 md:h-9') : (large ? 'h-11 md:h-14' : 'h-8 md:h-11');

  const content = (
    <>
      <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-500 md:max-w-[13rem] leading-relaxed group-hover:text-emerald-700 transition-colors">
        {AFFILIATIONS.label}
        {AFFILIATIONS.href && <ArrowUpRight size={12} className="inline ml-1 align-[-1px]" aria-hidden="true" />}
      </span>
      <ul className="flex flex-wrap items-center gap-x-8 md:gap-x-10 gap-y-4">
        {AFFILIATIONS.logos.map((lg) => (
          <li key={lg.src}><img src={lg.src} alt={lg.alt} className={`${h(lg.large)} w-auto transition-opacity group-hover:opacity-80`} /></li>
        ))}
      </ul>
    </>
  );

  // className (spacing, top border) goes on a full-width wrapper; the link itself only covers the label and logos.
  const layout = 'flex flex-col md:flex-row md:items-center gap-4 md:gap-10';

  return (
    <div className={className}>
      {AFFILIATIONS.href ? (
        <a
          href={AFFILIATIONS.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${AFFILIATIONS.label} — ${t.affiliationsLink}`}
          className={`group w-fit rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 ${layout}`}
        >
          {content}
        </a>
      ) : (
        <div className={layout}>{content}</div>
      )}
    </div>
  );
}
