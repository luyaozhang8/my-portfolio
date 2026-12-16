import { AFFILIATIONS } from '../content';

/** University and funder logos (Copernicus Master). Shown in the hero and in the footer of every page. */
export default function Affiliations({ className = '', size = 'md' }: { className?: string; size?: 'md' | 'sm' }) {
  if (!AFFILIATIONS.logos.length) return null;
  const h = (large?: boolean) =>
    size === 'sm' ? (large ? 'h-10 md:h-12' : 'h-8 md:h-9') : (large ? 'h-11 md:h-14' : 'h-8 md:h-11');
  return (
    <div className={`flex flex-col md:flex-row md:items-center gap-4 md:gap-10 ${className}`}>
      <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-500 md:max-w-[13rem] leading-relaxed">{AFFILIATIONS.label}</span>
      <ul className="flex flex-wrap items-center gap-x-8 md:gap-x-10 gap-y-4">
        {AFFILIATIONS.logos.map((lg) => (
          <li key={lg.src}><img src={lg.src} alt={lg.alt} className={`${h(lg.large)} w-auto`} /></li>
        ))}
      </ul>
    </div>
  );
}
