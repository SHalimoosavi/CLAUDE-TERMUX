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

export const showcaseProjects: ShowcaseProject[] = [
  {
    "slug": "syj-ai",
    "name": "SYJ AI",
    "category": "AI and LLM infrastructure",
    "problem": "SYJ AI is an open-source, local-first autonomous software-engineering agent designed to plan, code and review projects on the user's own hardware.",
    "audience": "Developers who want an AI-assisted software workflow running against local models.",
    "stack": [
      "Python",
      "Ollama"
    ],
    "status": "The README does not state a release or maturity label.",
    "repository": "https://github.com/SHalimoosavi/SYJ-AI",
    "programmingLanguages": [
      "Python"
    ]
  }
];
