// Shapes of the data in content.ts.
// If you add a field in content.ts that isn't listed here, the build will tell you.

export type Media =
  | { type: 'image'; src: string; alt?: string }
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
  /** Optional images shown under this section. */
  images?: { src: string; caption?: string }[];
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
