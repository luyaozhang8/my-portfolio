import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n/lang';

/**
 * 项目、大学与资助方 logo（Copernicus Master）。显示在首页 hero 和每个页面的页脚。
 * 文字标签链接到 AFFILIATIONS.href（项目官网）；每个 logo 各自链接到自己的 href（对应机构官网）。
 */
export default function Affiliations({ className = '', size = 'md' }: { className?: string; size?: 'md' | 'sm' }) {
  const { t, c } = useLang();
  const { AFFILIATIONS } = c;
  if (!AFFILIATIONS.logos.length) return null;
  const h = (large?: boolean) =>
    size === 'sm' ? (large ? 'h-10 md:h-12' : 'h-8 md:h-9') : (large ? 'h-11 md:h-14' : 'h-8 md:h-11');
  const focus = 'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600';

  const labelText = (
    <span className="block text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-500 leading-relaxed group-hover:text-emerald-700 transition-colors">
      {AFFILIATIONS.label}
      {AFFILIATIONS.href && <ArrowUpRight size={12} className="inline ml-1 align-[-1px]" aria-hidden="true" />}
    </span>
  );

  return (
    <div className={`${className} flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-10`}>
      {AFFILIATIONS.href ? (
        <a
          href={AFFILIATIONS.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${AFFILIATIONS.label} — ${t.affiliationsLink}`}
          className={`group w-fit lg:max-w-[13rem] lg:shrink-0 ${focus}`}
        >
          {labelText}
        </a>
      ) : (
        labelText
      )}
      <ul className="flex flex-1 min-w-0 flex-wrap items-center gap-x-8 md:gap-x-10 gap-y-4">
        {AFFILIATIONS.logos.map((lg) => {
          // 有链接时由 <a> 的 aria-label 提供名称，图片本身设为装饰
          const img = <img src={lg.src} alt={lg.href ? '' : lg.alt} className={`${h(lg.large)} w-auto`} />;
          return (
            <li key={lg.src}>
              {lg.href ? (
                <a
                  href={lg.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${lg.alt} — ${t.logoLink}`}
                  title={lg.alt}
                  className={`block hover:opacity-75 transition-opacity ${focus}`}
                >
                  {img}
                </a>
              ) : (
                img
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
