// Builds the content of one language: the English content from content.ts
// with the translated text of content.zh.ts / content.pl.ts laid over it.
import * as base from '../content';
import type { Project } from '../types';
import type { Lang } from './ui';
import { ZH } from './content.zh';
import { PL } from './content.pl';
import { DE } from './content.de';

export type DeepPartial<T> = T extends string | number | boolean
  ? T
  : T extends readonly (infer U)[]
    ? DeepPartial<U>[]
    : { [K in keyof T]?: DeepPartial<T[K]> };

/** Translation file: only text. Projects are matched by slug, list items by position. */
export interface Translation {
  PROFILE?: DeepPartial<typeof base.PROFILE>;
  HERO?: DeepPartial<typeof base.HERO>;
  ABOUT?: DeepPartial<typeof base.ABOUT>;
  AFFILIATIONS?: DeepPartial<typeof base.AFFILIATIONS>;
  EXPERIENCE?: DeepPartial<typeof base.EXPERIENCE>;
  SKILLS?: DeepPartial<typeof base.SKILLS>;
  PROJECTS?: Record<string, DeepPartial<Project>>;
}

export interface Content {
  PROFILE: typeof base.PROFILE;
  HERO: typeof base.HERO;
  ABOUT: typeof base.ABOUT;
  AFFILIATIONS: typeof base.AFFILIATIONS;
  EXPERIENCE: typeof base.EXPERIENCE;
  SKILLS: typeof base.SKILLS;
  /** Already sorted by `order`. */
  PROJECTS: Project[];
}

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);

/**
 * Lays `over` onto `base`. Lists keep the length of the English list, so an item added
 * in content.ts but not yet translated simply shows in English.
 */
function merge<T>(b: T, over: unknown): T {
  if (over === undefined || over === null) return b;
  if (Array.isArray(b)) return (Array.isArray(over) ? b.map((x, i) => merge(x, over[i])) : b) as T;
  if (isObj(b)) {
    if (!isObj(over)) return b;
    const out: Record<string, unknown> = { ...b };
    for (const k of Object.keys(over)) out[k] = k in b ? merge(b[k], over[k]) : over[k];
    return out as T;
  }
  return (typeof over === typeof b ? over : b) as T;
}

/** Projects sorted by `order` (smaller first); projects without order keep their place at the end. */
const ordered = (list: Project[]) =>
  list.map((p, i) => ({ p, i }))
    .sort((a, b) => (a.p.order ?? 1000 + a.i) - (b.p.order ?? 1000 + b.i))
    .map(({ p }) => p);

function build(tr: Translation): Content {
  return {
    PROFILE: merge(base.PROFILE, tr.PROFILE),
    HERO: merge(base.HERO, tr.HERO),
    ABOUT: merge(base.ABOUT, tr.ABOUT),
    AFFILIATIONS: merge(base.AFFILIATIONS, tr.AFFILIATIONS),
    EXPERIENCE: merge(base.EXPERIENCE, tr.EXPERIENCE),
    SKILLS: merge(base.SKILLS, tr.SKILLS),
    PROJECTS: ordered(base.PROJECTS.map((p) => merge(p, tr.PROJECTS?.[p.slug]))),
  };
}

export const CONTENT: Record<Lang, Content> = { en: build({}), de: build(DE), zh: build(ZH), pl: build(PL) };
