// Shapes of the data in content.ts.
// If you add a field in content.ts that isn't listed here, the build will tell you.

export type Media =
  /** fit: "contain" shows the whole image (e.g. a wide figure) instead of filling the box. */
  | { type: 'image'; src: string; alt?: string; fit?: 'cover' | 'contain' }
  | { type: 'video'; src: string }
  | { type: 'youtube'; id: string }
  /** A live web page shown inside the project (e.g. your own site deployed on Vercel). */
  | { type: 'embed'; src: string; title?: string };

export interface CaseStudySection {
  heading: string;
  /** Each string becomes one paragraph. */
  paragraphs?: string[];
  /** Each string becomes one bullet point. */
  bullets?: string[];
  /** Team diagram: theme boxes in a row and a highlighted box below, linked by thin lines to the themes listed in linked. */
  team?: { themes: string[]; focus: string; linked: string[] };
  /** Numbered steps, side by side on wide screens and stacked on phones. */
  steps?: { title: string; text: string }[];
  /** Big-number cards shown side by side: the number and one short line. */
  stats?: { value: string; label: string }[];
  /** Horizontal 100 % bars: value is the highlighted share, the rest is shown in grey when restLabel is given. */
  bars?: { title?: string; valueLabel: string; restLabel?: string; rows: { label: string; value: number }[] };
  /** A simple table. boldLastRow makes the last row bold (e.g. a total). */
  table?: { head: string[]; rows: string[][]; boldLastRow?: boolean };
  /** Paragraphs shown after the steps, stats, bars and table. */
  notes?: string[];
  /** Optional images shown under this section. */
  images?: { src: string; caption?: string; alt?: string }[];
  /** Optional button at the end of the section. */
  link?: { href: string; label: string };
}

export interface Project {
  /** Used in the page address: /projects/<slug>. Lowercase letters, numbers and dashes only. */
  slug: string;
  label: string;
  title: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
  meta: [label: string, value: string][];
  media: Media[];
  links?: {
    /** Link to the live web page / demo. */
    live?: string;
    /** Text on the live button. Default: "Live site". */
    liveLabel?: string;
    /** Link to the source code (e.g. a GitHub repository). */
    code?: string;
  };
  /** Optional long-form content for the project's own page. */
  caseStudy?: CaseStudySection[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  place?: string;
  type: 'Education' | 'Internship' | 'Work' | 'Volunteer';
  desc?: string;
  points?: string[];
}

export interface SkillGroup {
  title: string;
  icon: 'globe' | 'layout' | 'server' | 'terminal' | 'database' | 'map';
  items: string[];
}
