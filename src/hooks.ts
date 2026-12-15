import { useEffect } from 'react';
import { PROFILE } from './content';

/** Fades in every `.reveal` element as it scrolls into view. Re-runs when `key` changes. */
export function useReveal(key?: string) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);
}

/** Sets the browser tab title. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    const base = `${PROFILE.name} — ${PROFILE.title}`;
    document.title = title ? `${title} · ${PROFILE.name}` : base;
  }, [title]);
}
