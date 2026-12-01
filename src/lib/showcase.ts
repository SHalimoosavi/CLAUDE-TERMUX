export type ShowcaseCategory =
  | 'AI and LLM infrastructure'
  | 'Edge and offline software'
  | 'Blockchain and protocol research'
  | 'Business software'
  | 'Developer tools and learning'
  | 'Operations and research tools';

export interface ShowcaseProject {
  slug: string;
  name: string;
  category: ShowcaseCategory;
  problem: string;
  audience: string;
  stack: string[];
  status: string;
  statusBadge?: 'Active development' | 'Research' | 'Stable release';
  repository: string;
  sourceLinks?: { label: string; url: string }[];
  liveSite?: string;
  role?: string;
  roleCommit?: string;
  programmingLanguages?: string[];
}

export const showcaseCategories: ShowcaseCategory[] = [
  'AI and LLM infrastructure',
  'Edge and offline software',
  'Blockchain and protocol research',
  'Business software',
  'Developer tools and learning',
  'Operations and research tools'
];

export const showcaseProjects: ShowcaseProject[] = [];
