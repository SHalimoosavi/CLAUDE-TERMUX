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
  liveSite?: string;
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
  },
  {
    "slug": "syj-edgemind",
    "name": "SYJ EdgeMind",
    "category": "Edge and offline AI",
    "problem": "Most local-AI tooling assumes generous RAM, a GPU or a heavyweight runtime; SYJ EdgeMind targets CPU-only machines with roughly 4 GB of system RAM.",
    "audience": "People using CPU-only, low-memory devices who want private local inference.",
    "stack": [
      "C++17",
      "CMake",
      "llama.cpp",
      "CTest"
    ],
    "status": "Active development; the README distinguishes real-hardware-confirmed work from sandbox-validated work and identifies the real-GGUF load/unload/reload lifecycle as not yet hardware-tested.",
    "repository": "https://github.com/SHalimoosavi/SYJ-EdgeMind",
    "role": "My role: GitHub history attributes the Phase 7 local operations dashboard merge to SHalimoosavi.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-EdgeMind/commit/e87a1c3f67e9675be4d05af584459c6496759f8c"
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "Edge and offline AI",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON",
      "CTest"
    ],
    "status": "In development — the README identifies Phase 5 as the current fine-tuning pipeline phase; release-candidate/open-source publication is not yet complete.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: GitHub history attributes the Phase 5 external fine-tuning pipeline commit to Syed Ali Hasan Moosavi.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4"
  },
  {
    "slug": "syj-mine",
    "name": "SYJ-MINE",
    "category": "Business software",
    "problem": "An operator-facing RandomX mining platform combines a fail-closed execution gate, subsystem telemetry, lease/fencing failover, authenticated remote control and a web control plane.",
    "audience": "Mining operators who need to observe what a miner is doing and control it safely.",
    "stack": [
      "Python 3.10–3.14",
      "RandomX",
      "Stratum v1",
      "HMAC-SHA256",
      "Static HTML/CSS/JavaScript dashboard"
    ],
    "status": "v0.11.0-RC2 frozen baseline; the README states execution authorization is false by default.",
    "repository": "https://github.com/SHalimoosavi/SYJ-MINE",
    "liveSite": "https://shalimoosavi.github.io/SYJ-Mining/",
    "role": "My role: GitHub history attributes the operational-guidelines README update to SHalimoosavi.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-MINE/commit/7a8b1ffaded0d261a1a7f1070fb9eea5e37edde6"
  },
  {
    "slug": "quickstock-sync",
    "name": "SYJ QuickStock Sync",
    "category": "Business software",
    "problem": "A lightweight offline inventory application gives micro businesses and small vendors a local dashboard backed by safe, atomic JSON storage on disk.",
    "audience": "Micro businesses and small vendors managing products, stock movements and inventory records.",
    "stack": [
      "Node.js 18+",
      "Express",
      "Vanilla JavaScript",
      "Atomic JSON file storage",
      "Offline PWA"
    ],
    "status": "Open source (MIT); the README identifies version 2.0.0.",
    "repository": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync",
    "role": "My role: GitHub history attributes the v2.0.0 feature and release commit to Syed Ali Hasan Moosavi.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync/commit/55fb617516624c179fb7c8972216fdd79786d187"
  },
  {
    "slug": "nexusintel-ai",
    "name": "SYJ NexusIntel AI",
    "category": "Business software",
    "problem": "A multi-tenant SaaS foundation combines CRM, executive intelligence, organization management, subscriptions and role-based enterprise infrastructure.",
    "audience": "Revenue teams and organizations that need CRM and executive intelligence on a multi-tenant foundation.",
    "stack": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy",
      "JWT",
      "PostgreSQL"
    ],
    "status": "Production stabilisation; public launch is the stated goal in the README.",
    "repository": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI",
    "role": "My role: GitHub history attributes the latest repository-maintenance change to SHalimoosavi.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI/commit/e51373d276b443581367f2c19aa291ebf2a042d3"
  },
  {
    "slug": "logistics-fabric",
    "name": "SYJ Logistics Fabric",
    "category": "Business software",
    "problem": "A self-hostable reference node lets independently owned logistics systems exchange signed shipment events without surrendering ownership of their data.",
    "audience": "Manufacturers, freight forwarders, carriers and warehouses connecting independently owned logistics systems.",
    "stack": [
      "Go 1.22+",
      "CGO-disabled Go build",
      "SQLite",
      "GraphQL"
    ],
    "status": "In development; the README points to a phase-by-phase roadmap and records Phase 5.2 work.",
    "repository": "https://github.com/SHalimoosavi/SYJ-Logistics-Fabric",
    "role": "My role: GitHub history attributes the Phase 5.2 CORS restrictions change to Syed Ali Hasan Moosavi.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-Logistics-Fabric/commit/d7906aa54f305d044fa796925531891bde25c96f"
  },
  {
    "slug": "gridsync-os",
    "name": "SYJ GridSync-OS",
    "category": "Business software",
    "problem": "It normalizes fragmented DER telemetry, validates it against a deterministic grid-safety state machine and delivers commands through a crash-safe write-ahead queue.",
    "audience": "Operators and developers working with distributed energy resource telemetry and device-command workflows.",
    "stack": [
      "Node.js 18+",
      "JavaScript",
      "MQTT",
      "Node.js built-in HTTP",
      "File write-ahead log",
      "SQLite"
    ],
    "status": "v0.6.0; the README identifies the project as proprietary.",
    "repository": "https://github.com/SHalimoosavi/SYJ-Gridsync-Os",
    "role": "My role: GitHub history attributes the historical reporting and time-range query change to Syed Ali Hasan Moosavi.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-Gridsync-Os/commit/0b5ab83b78bdac1d722435d7d21c2ffbe32f9b8b"
  },
  {
    "slug": "devxchange",
    "name": "DevXchange",
    "category": "Web platforms",
    "problem": "A developer-first marketplace helps buyers evaluate source code, SaaS projects, applications, websites, AI projects, APIs, templates and scripts with verification and licensing information.",
    "audience": "Developers and buyers or sellers evaluating reusable software and digital projects.",
    "stack": [
      "Next.js static export",
      "TypeScript",
      "Tailwind CSS",
      "Supabase Postgres",
      "Supabase Auth and Storage",
      "Row Level Security",
      "Supabase Edge Functions"
    ],
    "status": "The README documents a v1.0.0 architecture and GitHub Pages deployment workflow; the public build is designed to show an honest empty catalogue when data or credentials are unavailable.",
    "repository": "https://github.com/SHalimoosavi/DevXchange",
    "role": "My role: GitHub history attributes the homepage marketplace-visual work to SHalimoosavi.",
    "roleCommit": "https://github.com/SHalimoosavi/DevXchange/commit/d6e8597ea39839dc0b4590dcdb72e9c8b11cd6a7"
  },
  {
    "slug": "claude-code-termux",
    "name": "Claude Code Termux",
    "category": "Developer tools",
    "problem": "A phone-first guide, verification scripts and Claude Code skill document how to use Claude Code with a local FreeLLMAPI gateway from Android Termux, with optional Kali NetHunter proot.",
    "audience": "People setting up Claude Code from an Android phone using Termux, with optional Kali NetHunter Rootless.",
    "stack": [
      "Bash scripts",
      "Python validation tooling",
      "Markdown documentation and Agent Skill",
      "Termux",
      "Optional Kali NetHunter proot"
    ],
    "status": "In development; the README says no releases have been published yet. Claude Code and FreeLLMAPI are separate components, not bundled software.",
    "repository": "https://github.com/SHalimoosavi/Claude-Code-Termux",
    "role": "My role: GitHub history attributes the PR #20 documentation updates on provider privacy, security limitations and FreeLLMAPI provenance to SHalimoosavi.",
    "roleCommit": "https://github.com/SHalimoosavi/Claude-Code-Termux/commit/2729797d9da26c5dd1d2e11b4dfdd0b520433de8"
  }
];