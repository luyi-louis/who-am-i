export type Language = 'en' | 'fr';

/** Identifiers of the page sections (their order: SECTION_ORDER, src/lib/audience.ts). */
export type SectionId =
  | 'highlights'
  | 'agentic'
  | 'tools'
  | 'research'
  | 'ethics'
  | 'experience'
  | 'publications'
  | 'teaching'
  | 'education'
  | 'skills'
  | 'engagements'
  | 'testimonials'
  | 'photonics'
  | 'product'
  | 'open';

export interface LocalizedString {
  en: string;
  fr: string;
}

/** A proper name (Python, Photonics Suite) stays a plain string; a description is translated. */
export type Text = string | LocalizedString;

export interface LocalizedList {
  en: string[];
  fr: string[];
}

export interface CVPdf {
  id: string;
  label: LocalizedString;
  /** One file per language (may point to the same file). */
  files: Record<Language, string>;
}

export interface CVData {
  personal: {
    /** Plain name: alt texts, screen readers. */
    name: string;
    /** As shown (src/components/Name.tsx): lower case, ℓ for the L, the surname set smaller. */
    display: { first: string; last: string };
    /** Path relative to public/, e.g. '/photo.jpg'. Initials shown until set. */
    photo?: string;
    links?: {
      github?: string;
      orcid?: string;
      zenodo?: string;
    };
    cvPdfs?: CVPdf[];
  };
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  certifications: Certification[];
  publications: Publication[];
  engagements: Engagement[];
  references: Reference[];
}

export interface Experience {
  id: string;
  title: LocalizedString;
  company: string;
  location: string;
  /** Empty string hides the date line. */
  startDate: string;
  endDate: string;
  /** Paths relative to public/, e.g. ['/logos/bktel.png']. */
  logos?: string[];
  description: LocalizedList;
  tags?: string[];
}

export interface Screenshot {
  /** Path relative to public/, e.g. '/screenshots/photonics-suite-dashboard.png' */
  src: string;
  caption: LocalizedString;
}

export interface Project {
  id: string;
  name: Text;
  context: LocalizedString;
  description: LocalizedList;
  tags?: string[];
  url?: string;
  /** 'public': code or page online; 'internal': built for an employer, described only. */
  visibility?: 'public' | 'internal';
  /** True when the tool was built by directing AI coding agents. */
  agentBuilt?: boolean;
  screenshots: Screenshot[];
}

export interface OpenEntry {
  id: string;
  name: Text;
  text: LocalizedString;
  licence: Text;
  links: { label: Text; href: string }[];
  figure?: Screenshot;
}

export interface OpenSourceData {
  groups: { id: string; title: LocalizedString; entries: OpenEntry[] }[];
}

export interface Education {
  id: string;
  degree: LocalizedString;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  /** Path relative to public/, e.g. '/logos/enssat.png' */
  logo?: string;
  description: LocalizedList;
}

export interface Skill {
  /** Stable key. */
  id?: string;
  category: LocalizedString;
  items: Text[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  date: string;
  doi?: string;
  url?: string;
  /** One sentence on what the paper brings, for non-specialists. */
  plain?: LocalizedString;
}

export interface Engagement {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
}

export interface Reference {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
}

/* ------------------------------------------------------------------------- */
/* Sections added in 2026-11 (key figures, photonics, agents, research…).  */
/* ------------------------------------------------------------------------- */

export interface Highlight {
  id: string;
  value: string | LocalizedString;
  label: LocalizedString;
}

export interface Figure {
  value: string;
  label: LocalizedString;
}

/** One system of the AI-agent management practice. */
export interface AgenticSystem {
  id: string;
  name: LocalizedString;
  body: LocalizedString;
  figures?: Figure[];
}

/** A working rule, with the manual identifiers it corresponds to. */
export interface Principle {
  id: string;
  title: LocalizedString;
  text: LocalizedString;
  /** Stable identifiers in the manual (e.g. 'CTR-01'), shown under the principle. */
  ruleIds?: string[];
}

export interface AgenticData {
  title: LocalizedString;
  /** Opening paragraph. */
  intro: LocalizedString;
  systems: AgenticSystem[];
  principles: Principle[];
}

export interface ResearchAxis {
  id: string;
  title: LocalizedString;
  body: LocalizedString;
  /** Ids from `publications`. */
  publicationIds?: string[];
}

export interface ResearchData {
  thesisTitle: LocalizedString;
  institution: string;
  period: string;
  /** Public link to the manuscript, if any. */
  manuscriptUrl?: string;
  summary: LocalizedString;
  axes: ResearchAxis[];
  /** Project, partners, conferences, supervision. */
  context: LocalizedList;
}

export interface EthicsData {
  title: LocalizedString;
  lines: LocalizedList;
  sourceUrl?: string;
}

export type ToolLevel = 'production' | 'business' | 'engines';

export interface ToolNode {
  id: string;
  level: ToolLevel;
  name: Text;
  /** A few words under the name. */
  role?: LocalizedString;
  /** Id in `tools` whose card opens when the node is chosen. */
  project?: string;
}

/**
 * 'code': found in the code (frozen copy, called tool, copied template);
 * 'planned': planned or in progress; 'exchange': files exchanged both ways.
 * Drawn from `from` to `to`: `from` provides something to `to`.
 */
export type ToolLinkKind = 'code' | 'planned' | 'exchange';

export interface ToolLink {
  from: string;
  to: string;
  kind: ToolLinkKind;
  label: LocalizedString;
}

export interface ToolGraphData {
  levels: Record<ToolLevel, LocalizedString>;
  nodes: ToolNode[];
  links: ToolLink[];
  /** Band above the applications: how they are delivered. */
  packaging: { label: LocalizedString; project: string };
  /** Band below: the development harness, outside the suite. */
  devEnv: { label: LocalizedString };
  text: {
    ecosystem: LocalizedString;
    others: LocalizedString;
    hint: LocalizedString;
    wip: LocalizedString;
    legendCode: LocalizedString;
    legendPlanned: LocalizedString;
    legendExchange: LocalizedString;
    legendWip: LocalizedString;
  };
}

export interface TeachingItem {
  id: string;
  title: LocalizedString;
  context: LocalizedString;
  description: LocalizedList;
  url?: string;
}

/**
 * One area of a trade at a glance (optics and photonics; product and production),
 * pointing to the section that details it, when there is one.
 */
export interface PhotonicsArea {
  id: string;
  title: LocalizedString;
  /** Two or three short lines. */
  points: LocalizedList;
  /** The section that tells the full story; none when the card is the whole story. */
  more?: SectionId;
  /** Images shown under the points (diagram, screenshots), enlarged on click. */
  figures?: Screenshot[];
}

export interface PhotonicsData {
  areas: PhotonicsArea[];
}

/** Product and production (PLM): same cards as the photonics section. */
export type ProductData = PhotonicsData;

export interface Testimonial {
  id: string;
  /** The letter's own language; `text` in that language is verbatim. */
  original: Language;
  /** Verbatim in `original`, translated in the other languages. */
  text: LocalizedString;
  role: LocalizedString;
  year: string;
  spoken?: boolean;
}
