import json from '@/content.json';
import type {
  AgenticData,
  CVData,
  EthicsData,
  Highlight,
  Language,
  LocalizedString,
  OpenSourceData,
  PhotonicsData,
  ProductData,
  Project,
  Publication,
  ResearchData,
  SectionId,
  TeachingItem,
  Testimonial,
  ToolGraphData,
} from './types';

/** Everything the page shows. */
export interface SiteContent {
  languages: Language[];
  cvData: CVData;
  headline: LocalizedString;
  pitch: LocalizedString;
  highlights: Highlight[];
  photonics: PhotonicsData;
  product: ProductData;
  agentic: AgenticData;
  tools: Project[];
  toolGraph: ToolGraphData;
  openSource: OpenSourceData;
  research: ResearchData;
  publications: Publication[];
  ethics: EthicsData;
  teaching: TeachingItem[];
  testimonials: Testimonial[];
  languageLabels: Record<Language, string>;
  languageNames: Record<Language, string>;
  noscriptText: typeof json.noscriptText;
  barText: typeof json.barText;
  commonText: typeof json.commonText;
  sectionTitles: Record<SectionId, LocalizedString>;
}

export const content = json as unknown as SiteContent;
