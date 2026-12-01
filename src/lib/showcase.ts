export type ShowcaseCategory =
  | 'Blockchain'
  | 'Edge and offline AI'
  | 'Business software'
  | 'Web platforms'
  | 'Developer tools';

export interface ShowcaseProject {
  slug: string;
  name: string;
  category: ShowcaseCategory;
  problem: string;
  audience: string;
  stack: string[];
  status: string;
  repository: string;
  role: string;
  roleCommit: string;
}

export const showcaseCategories: ShowcaseCategory[] = [
  'Blockchain',
  'Edge and offline AI',
  'Business software',
  'Web platforms',
  'Developer tools'
];

export const showcaseProjects: ShowcaseProject[] = [
  {
    slug: 'sayanjali-blockchain',
    name: 'SAYANJALI BLOCKCHAIN',
    category: 'Blockchain',
    problem: 'An independent Layer-1 blockchain project built around its own block format, consensus engine, wallet system, node software and peer-to-peer networking.',
    audience: 'Developers and node operators reviewing an independent blockchain protocol and its implementation tracks.',
    stack: ['Go node implementation', 'Python reference/oracle implementation', 'FastAPI', 'SQLAlchemy Core', 'SQLite / PostgreSQL-compatible storage', 'Typer CLI'],
    status: 'Phase 10.1 protocol and production-gate validation; explicitly NOT production-ready and NOT mainnet-ready.',
    repository: 'https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN',
    role: 'My role: GitHub history attributes the data-directory exclusive-lock change to SHalimoosavi.',
    roleCommit: 'https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN/commit/4caabab649a9e2740a8c16ccc5290d20fce2752f'
  }
];
