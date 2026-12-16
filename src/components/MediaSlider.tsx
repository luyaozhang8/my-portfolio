import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { useLang } from '../i18n/lang';
import type { Media } from '../types';

interface Props {
  slides: Media[];
  title: string;
}

/** Big preview box for a project: images, videos, YouTube or an embedded live web page. */
export default function MediaSlider({ slides, title }: Props) {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const current = slides[index];
  // Don't auto-advance away from something the visitor may be interacting with.
  const interactive = current?.type === 'embed' || current?.type === 'youtube';

  useEffect(() => {
    if (slides.length <= 1 || interactive) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearTimeout(t);
  }, [index, slides.length, interactive]);

  if (!current) return null;

  return (
    <div className="group relative overflow-hidden bg-zinc-900 rounded-sm aspect-[16/10] shadow-sm border border-zinc-200 transition-shadow duration-700 hover:shadow-2xl">
      <div className="flex h-full transition-transform duration-1000" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((slide, i) => (
          <div key={i} className="min-w-full h-full relative flex items-center justify-center bg-zinc-900" aria-hidden={i !== index}>
            {slide.type === 'image' && (
              <img src={slide.src} alt={slide.alt ?? title} loading="lazy" className={`w-full h-full ${slide.fit === 'contain' ? 'object-contain bg-white' : 'object-cover'}`} />
            )}
            {slide.type === 'video' && (
              <video src={slide.src} autoPlay loop muted playsInline className="w-full h-full object-cover" />
            )}
            {slide.type === 'youtube' && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${slide.id}?autoplay=1&mute=1&loop=1&playlist=${slide.id}&modestbranding=1&rel=0`}
                className="w-full h-full"
                title={title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            )}
            {slide.type === 'embed' && (
              <ScaledEmbed src={slide.src} title={slide.title ?? title} />
            )}
          </div>
        ))}
      </div>

      {slides.length > 1 && (
        <div className="absolute bottom-5 left-6 flex gap-3 z-10">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={t.project.slide(i + 1)}
              onClick={() => setIndex(i)}
              className={`h-1 rounded-full transition-all duration-500 ${index === i ? 'w-12 bg-white' : 'w-4 bg-white/40'}`}
            />
          ))}
        </div>
      )}

      <div className="absolute bottom-5 right-5 z-20 flex gap-2">
        {current.type === 'video' && <Badge live>{t.project.demo}</Badge>}
        {current.type === 'image' && <Badge>{t.project.gallery}</Badge>}
        {current.type === 'embed' && (
          <a
            href={current.src}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-zinc-900/80 hover:bg-emerald-600 text-white text-[10px] font-black tracking-widest uppercase px-3 py-1.5 rounded-full flex items-center gap-2 backdrop-blur-sm transition-colors"
          >
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> {t.project.openFull} <ExternalLink size={12} />
          </a>
        )}
      </div>
    </div>
  );
}

/**
 * Desktop web apps need a wide viewport. The page is rendered at a desktop size
 * (at least MIN_WIDTH px wide) and scaled down to fit the box, so small boxes show
 * the whole interface instead of a cropped corner.
 */
const MIN_WIDTH = 1280;

function ScaledEmbed({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scale = size.w ? Math.min(1, size.w / MIN_WIDTH) : 1;

  return (
    <div ref={box} className="absolute inset-0 overflow-hidden bg-white">
      {size.w > 0 && (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          className="border-0 bg-white"
          style={{
            width: size.w / scale,
            height: size.h / scale,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        />
      )}
    </div>
  );
}

function Badge({ children, live }: { children: ReactNode; live?: boolean }) {
  return (
    <span className={`${live ? 'bg-red-500' : 'bg-white/20'} pointer-events-none text-white text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full flex items-center gap-2 backdrop-blur-sm`}>
      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
      {children}
    </span>
  );
}
