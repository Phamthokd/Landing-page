export type SolutionId =
  | 'xep-lich'
  | 'giao-duc'
  | 'mang-6g'
  | 'gateway'
  | 'nha-may'
  | 'vat-lieu';

export type SolutionSlug =
  | 'xep-lich-cang-bien-san-bay'
  | 'kiem-tra-dang-ky-hoc-phan'
  | 'phan-lat-cat-mang-6g'
  | 'api-gateway-hop-nhat'
  | 'dieu-khien-phan-tan-nha-may-hoa-chat'
  | 'tim-vat-lieu-theo-tinh-chat';

export type SolutionRoutePath = `/giai-phap/${SolutionSlug}`;

export type IconKey = 'port' | 'cap' | 'tower' | 'gate' | 'plant' | 'atom';

export type DemoState = Record<string, number | boolean>;

export interface DemoFieldDef {
  id: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue: number | boolean;
  unit?: string;
  isToggle?: boolean;
  isLaw?: boolean;
}

export interface DemoLeafDef {
  key: string;
  evaluate: (state: DemoState) => boolean;
}

export interface DemoNodeDef {
  key: string;
  opKey?: 'OR';
  evaluate?: (state: DemoState) => boolean;
  children?: DemoLeafDef[];
}

export interface DemoScenarioDef {
  id: SolutionId;
  icon: IconKey;
  fields: DemoFieldDef[];
  tree: DemoNodeDef[];
}

export interface SolutionCardItem {
  id: SolutionId;
  slug: SolutionSlug;
  icon: IconKey;
  title: string;
  summary: string;
  metricValue: string;
  metricLabel: string;
}

export interface ScaleItem {
  label: string;
  width: string;
  value: string;
  isMax: boolean;
}

export interface StepItem {
  title: string;
  description: string;
}

export interface PilotItem {
  id: SolutionId;
  slug: SolutionSlug;
  title: string;
  needs: string;
  minWidth: string;
  maxWidth: string;
  duration: string;
}

export interface QaItem {
  q: string;
  a: string;
}

export interface FactItem {
  label: string;
  value: string;
}

export interface PointItem {
  title: string;
  description: string;
}

export interface TableRowItem {
  label: string;
  value: string;
}

export interface SolutionDetailContent {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  title: string;
  lead: string;
  summaryTitle: string;
  summaryLead: string;
  facts: FactItem[];
  problemTitle: string;
  problemParagraphs: string[];
  approachTitle: string;
  points: PointItem[];
  resultsTitle: string;
  results: TableRowItem[];
  referencePrefix?: string;
  referenceLabel?: string;
  referenceUrl?: string;
  limitsTitle: string;
  limits: string[];
  faqTitle: string;
  faq: QaItem[];
  pilotTitle: string;
  pilotLookingForPrefix: string;
  pilotLookingFor: string;
  pilotSteps: string[];
  pilotPrimaryCta: string;
  pilotNextCta: string;
  nextSlug: SolutionSlug;
}

export interface ComparisonRow {
  criterion: string;
  hardCoded: string;
  ruleEngine: string;
}
