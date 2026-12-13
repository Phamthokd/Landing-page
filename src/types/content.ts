export type SolutionKey = 'custom' | 'cloud' | 'ai' | 'erp';

export type PreviewTabKey = 'erp' | 'cloud' | 'ai';

export interface PreviewModuleItem {
  name: string;
  status: string;
  metric: string;
}

export interface PreviewPanelData {
  heading: string;
  latency: string;
  throughput: string;
  items: PreviewModuleItem[];
}

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyItem {
  industry: string;
  client: string;
  title: string;
  summary: string;
  metrics: CaseStudyMetric[];
}

export interface FaqItem {
  q: string;
  a: string;
}
