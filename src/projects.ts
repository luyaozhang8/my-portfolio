// Helpers for the project cards: filters and card fallbacks.
// (The sorted, translated project list comes from useLang().c.PROJECTS.)
import type { Project, ProjectKind } from './types';

/** Filter buttons; `key` is what appears in the address (/?kind=eo#projects). Labels are in i18n/ui.ts. */
export const KIND_FILTERS: { key: string; kind: ProjectKind }[] = [
  { key: 'webgis', kind: 'WebGIS' },
  { key: 'eo', kind: 'Earth Observation' },
  { key: 'fullstack', kind: 'Full-stack' },
];

/** Category colour, used only for the small dot in the card's meta line. */
export const KIND_DOT: Record<ProjectKind, string> = {
  WebGIS: 'bg-emerald-500',
  'Earth Observation': 'bg-sky-500',
  'Full-stack': 'bg-amber-500',
};

export function kindFromKey(key: string | null): ProjectKind | undefined {
  return KIND_FILTERS.find((f) => f.key === key)?.kind;
}

export const cardTitle = (p: Project) => p.shortTitle ?? p.title;

/** Card one-liner, or the first sentence of the summary. */
export const cardLine = (p: Project) => p.oneLiner ?? p.summary.split(/(?<=\.)\s/)[0];

/** Card cover, or the first image in media. */
export function cardCover(p: Project): string | undefined {
  if (p.cover) return p.cover;
  const img = p.media.find((m) => m.type === 'image');
  return img && img.type === 'image' ? img.src : undefined;
}

/** "WEBGIS · 2026 · INTERNSHIP" style line. */
export const metaLine = (p: Project, kinds: Record<ProjectKind, string>, withRole = false) =>
  [p.kind && kinds[p.kind], p.year, p.context, withRole ? p.role : undefined].filter(Boolean).join(' · ');

// The last chosen filter is remembered for this tab, so "All projects" on a project page goes back to it.
const FILTER_STORE = 'projects-filter';
export function rememberFilter(key: string | null) {
  try {
    if (key) sessionStorage.setItem(FILTER_STORE, key);
    else sessionStorage.removeItem(FILTER_STORE);
  } catch { /* storage may be blocked */ }
}
export function recallFilter(): string | null {
  try { return sessionStorage.getItem(FILTER_STORE); } catch { return null; }
}
