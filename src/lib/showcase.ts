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
];export const showcaseProjects: ShowcaseProject[] = [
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
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "AI and LLM infrastructure",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON"
    ],
    "status": "Current phase: Phase 5 — Fine-Tuning Pipeline.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: The Phase 5 fine-tuning pipeline commit is authored under my name in the public Git history.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4",
    "programmingLanguages": [
      "C++"
    ]
  }
];export const showcaseProjects: ShowcaseProject[] = [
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
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "AI and LLM infrastructure",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON"
    ],
    "status": "Current phase: Phase 5 — Fine-Tuning Pipeline.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: The Phase 5 fine-tuning pipeline commit is authored under my name in the public Git history.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "sayanjali-blockchain",
    "name": "SAYANJALI BLOCKCHAIN",
    "category": "Blockchain and protocol research",
    "problem": "SAYANJALI BLOCKCHAIN is an independent Layer-1 protocol research and engineering project with historical and current implementation tracks.",
    "audience": "Developers and protocol reviewers examining an independent Layer-1 implementation and its consensus and runtime research.",
    "stack": [
      "Go",
      "Python"
    ],
    "status": "Protocol research — not production-ready or mainnet-ready.",
    "statusBadge": "Research",
    "repository": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN",
    "role": "My role: Public Git history records my work on exclusive data-directory ownership for the node.",
    "roleCommit": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN/commit/4caabab649a9e2740a8c16ccc5290d20fce2752f",
    "programmingLanguages": [
      "Go",
      "Python"
    ]
  }
];export const showcaseProjects: ShowcaseProject[] = [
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
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "AI and LLM infrastructure",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON"
    ],
    "status": "Current phase: Phase 5 — Fine-Tuning Pipeline.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: The Phase 5 fine-tuning pipeline commit is authored under my name in the public Git history.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "sayanjali-blockchain",
    "name": "SAYANJALI BLOCKCHAIN",
    "category": "Blockchain and protocol research",
    "problem": "SAYANJALI BLOCKCHAIN is an independent Layer-1 protocol research and engineering project with historical and current implementation tracks.",
    "audience": "Developers and protocol reviewers examining an independent Layer-1 implementation and its consensus and runtime research.",
    "stack": [
      "Go",
      "Python"
    ],
    "status": "Protocol research — not production-ready or mainnet-ready.",
    "statusBadge": "Research",
    "repository": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN",
    "role": "My role: Public Git history records my work on exclusive data-directory ownership for the node.",
    "roleCommit": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN/commit/4caabab649a9e2740a8c16ccc5290d20fce2752f",
    "programmingLanguages": [
      "Go",
      "Python"
    ]
  },
  {
    "slug": "syj-edgemind",
    "name": "SYJ EdgeMind",
    "category": "Edge and offline software",
    "problem": "SYJ EdgeMind targets CPU-only, low-memory devices for private local inference without relying on cloud execution.",
    "audience": "People developing or using private local inference on constrained devices.",
    "stack": [
      "C++17",
      "CMake",
      "llama.cpp",
      "CTest"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-EdgeMind",
    "role": "My role: Public Git history records my Phase 7 local operations dashboard contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-EdgeMind/commit/e87a1c3f67e9675be4d05af584459c6496759f8c",
    "programmingLanguages": [
      "C++"
    ]
  }
];export const showcaseProjects: ShowcaseProject[] = [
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
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "AI and LLM infrastructure",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON"
    ],
    "status": "Current phase: Phase 5 — Fine-Tuning Pipeline.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: The Phase 5 fine-tuning pipeline commit is authored under my name in the public Git history.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "sayanjali-blockchain",
    "name": "SAYANJALI BLOCKCHAIN",
    "category": "Blockchain and protocol research",
    "problem": "SAYANJALI BLOCKCHAIN is an independent Layer-1 protocol research and engineering project with historical and current implementation tracks.",
    "audience": "Developers and protocol reviewers examining an independent Layer-1 implementation and its consensus and runtime research.",
    "stack": [
      "Go",
      "Python"
    ],
    "status": "Protocol research — not production-ready or mainnet-ready.",
    "statusBadge": "Research",
    "repository": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN",
    "role": "My role: Public Git history records my work on exclusive data-directory ownership for the node.",
    "roleCommit": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN/commit/4caabab649a9e2740a8c16ccc5290d20fce2752f",
    "programmingLanguages": [
      "Go",
      "Python"
    ]
  },
  {
    "slug": "syj-edgemind",
    "name": "SYJ EdgeMind",
    "category": "Edge and offline software",
    "problem": "SYJ EdgeMind targets CPU-only, low-memory devices for private local inference without relying on cloud execution.",
    "audience": "People developing or using private local inference on constrained devices.",
    "stack": [
      "C++17",
      "CMake",
      "llama.cpp",
      "CTest"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-EdgeMind",
    "role": "My role: Public Git history records my Phase 7 local operations dashboard contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-EdgeMind/commit/e87a1c3f67e9675be4d05af584459c6496759f8c",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "syj-open-trade-logic",
    "name": "SYJ OpenTrade Logic",
    "category": "Business software",
    "problem": "An explainable HTS classification engine and REST API uses deterministic, auditable trade rules instead of black-box AI classification.",
    "audience": "Customs brokers, trade-compliance teams and developers who need explainable tariff classification workflows.",
    "stack": [
      "Python",
      "REST API",
      "FastAPI"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-OpenTrade-Logic",
    "programmingLanguages": [
      "Python"
    ]
  }
];export const showcaseProjects: ShowcaseProject[] = [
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
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "AI and LLM infrastructure",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON"
    ],
    "status": "Current phase: Phase 5 — Fine-Tuning Pipeline.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: The Phase 5 fine-tuning pipeline commit is authored under my name in the public Git history.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "sayanjali-blockchain",
    "name": "SAYANJALI BLOCKCHAIN",
    "category": "Blockchain and protocol research",
    "problem": "SAYANJALI BLOCKCHAIN is an independent Layer-1 protocol research and engineering project with historical and current implementation tracks.",
    "audience": "Developers and protocol reviewers examining an independent Layer-1 implementation and its consensus and runtime research.",
    "stack": [
      "Go",
      "Python"
    ],
    "status": "Protocol research — not production-ready or mainnet-ready.",
    "statusBadge": "Research",
    "repository": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN",
    "role": "My role: Public Git history records my work on exclusive data-directory ownership for the node.",
    "roleCommit": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN/commit/4caabab649a9e2740a8c16ccc5290d20fce2752f",
    "programmingLanguages": [
      "Go",
      "Python"
    ]
  },
  {
    "slug": "syj-edgemind",
    "name": "SYJ EdgeMind",
    "category": "Edge and offline software",
    "problem": "SYJ EdgeMind targets CPU-only, low-memory devices for private local inference without relying on cloud execution.",
    "audience": "People developing or using private local inference on constrained devices.",
    "stack": [
      "C++17",
      "CMake",
      "llama.cpp",
      "CTest"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-EdgeMind",
    "role": "My role: Public Git history records my Phase 7 local operations dashboard contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-EdgeMind/commit/e87a1c3f67e9675be4d05af584459c6496759f8c",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "syj-open-trade-logic",
    "name": "SYJ OpenTrade Logic",
    "category": "Business software",
    "problem": "An explainable HTS classification engine and REST API uses deterministic, auditable trade rules instead of black-box AI classification.",
    "audience": "Customs brokers, trade-compliance teams and developers who need explainable tariff classification workflows.",
    "stack": [
      "Python",
      "REST API",
      "FastAPI"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-OpenTrade-Logic",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "quickstock-sync",
    "name": "SYJ QuickStock Sync",
    "category": "Business software",
    "problem": "QuickStock Sync provides offline inventory management for small vendors, including stock records and day-to-day inventory operations.",
    "audience": "Small vendors and businesses managing products, stock movements and inventory records.",
    "stack": [
      "Node.js 18+",
      "Express",
      "JavaScript",
      "Atomic JSON file storage",
      "Offline PWA"
    ],
    "status": "README identifies version 2.0.0.",
    "repository": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync",
    "liveSite": "https://shalimoosavi.github.io/QuickStock/",
    "role": "My role: Public Git history records my v2.0.0 feature and release contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync/commit/55fb617516624c179fb7c8972216fdd79786d187",
    "programmingLanguages": [
      "JavaScript"
    ]
  }
];export const showcaseProjects: ShowcaseProject[] = [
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
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "AI and LLM infrastructure",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON"
    ],
    "status": "Current phase: Phase 5 — Fine-Tuning Pipeline.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: The Phase 5 fine-tuning pipeline commit is authored under my name in the public Git history.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "sayanjali-blockchain",
    "name": "SAYANJALI BLOCKCHAIN",
    "category": "Blockchain and protocol research",
    "problem": "SAYANJALI BLOCKCHAIN is an independent Layer-1 protocol research and engineering project with historical and current implementation tracks.",
    "audience": "Developers and protocol reviewers examining an independent Layer-1 implementation and its consensus and runtime research.",
    "stack": [
      "Go",
      "Python"
    ],
    "status": "Protocol research — not production-ready or mainnet-ready.",
    "statusBadge": "Research",
    "repository": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN",
    "role": "My role: Public Git history records my work on exclusive data-directory ownership for the node.",
    "roleCommit": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN/commit/4caabab649a9e2740a8c16ccc5290d20fce2752f",
    "programmingLanguages": [
      "Go",
      "Python"
    ]
  },
  {
    "slug": "syj-edgemind",
    "name": "SYJ EdgeMind",
    "category": "Edge and offline software",
    "problem": "SYJ EdgeMind targets CPU-only, low-memory devices for private local inference without relying on cloud execution.",
    "audience": "People developing or using private local inference on constrained devices.",
    "stack": [
      "C++17",
      "CMake",
      "llama.cpp",
      "CTest"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-EdgeMind",
    "role": "My role: Public Git history records my Phase 7 local operations dashboard contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-EdgeMind/commit/e87a1c3f67e9675be4d05af584459c6496759f8c",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "syj-open-trade-logic",
    "name": "SYJ OpenTrade Logic",
    "category": "Business software",
    "problem": "An explainable HTS classification engine and REST API uses deterministic, auditable trade rules instead of black-box AI classification.",
    "audience": "Customs brokers, trade-compliance teams and developers who need explainable tariff classification workflows.",
    "stack": [
      "Python",
      "REST API",
      "FastAPI"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-OpenTrade-Logic",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "quickstock-sync",
    "name": "SYJ QuickStock Sync",
    "category": "Business software",
    "problem": "QuickStock Sync provides offline inventory management for small vendors, including stock records and day-to-day inventory operations.",
    "audience": "Small vendors and businesses managing products, stock movements and inventory records.",
    "stack": [
      "Node.js 18+",
      "Express",
      "JavaScript",
      "Atomic JSON file storage",
      "Offline PWA"
    ],
    "status": "README identifies version 2.0.0.",
    "repository": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync",
    "liveSite": "https://shalimoosavi.github.io/QuickStock/",
    "role": "My role: Public Git history records my v2.0.0 feature and release contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync/commit/55fb617516624c179fb7c8972216fdd79786d187",
    "programmingLanguages": [
      "JavaScript"
    ]
  },
  {
    "slug": "nexusintel-ai",
    "name": "SYJ NexusIntel AI",
    "category": "Business software",
    "problem": "A multi-tenant platform combines CRM, executive intelligence and role-based enterprise infrastructure for revenue teams.",
    "audience": "Revenue teams and organizations evaluating a CRM and executive-intelligence foundation.",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy",
      "JWT",
      "PostgreSQL"
    ],
    "status": "Owner confirmation needed — public application URL and current deployment state have not been verified.",
    "repository": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI",
    "sourceLinks": [
      {
        "label": "Backend source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI"
      },
      {
        "label": "Web application source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI-web"
      }
    ],
    "programmingLanguages": [
      "TypeScript",
      "Python"
    ]
  }
];export const showcaseProjects: ShowcaseProject[] = [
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
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "AI and LLM infrastructure",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON"
    ],
    "status": "Current phase: Phase 5 — Fine-Tuning Pipeline.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: The Phase 5 fine-tuning pipeline commit is authored under my name in the public Git history.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "sayanjali-blockchain",
    "name": "SAYANJALI BLOCKCHAIN",
    "category": "Blockchain and protocol research",
    "problem": "SAYANJALI BLOCKCHAIN is an independent Layer-1 protocol research and engineering project with historical and current implementation tracks.",
    "audience": "Developers and protocol reviewers examining an independent Layer-1 implementation and its consensus and runtime research.",
    "stack": [
      "Go",
      "Python"
    ],
    "status": "Protocol research — not production-ready or mainnet-ready.",
    "statusBadge": "Research",
    "repository": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN",
    "role": "My role: Public Git history records my work on exclusive data-directory ownership for the node.",
    "roleCommit": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN/commit/4caabab649a9e2740a8c16ccc5290d20fce2752f",
    "programmingLanguages": [
      "Go",
      "Python"
    ]
  },
  {
    "slug": "syj-edgemind",
    "name": "SYJ EdgeMind",
    "category": "Edge and offline software",
    "problem": "SYJ EdgeMind targets CPU-only, low-memory devices for private local inference without relying on cloud execution.",
    "audience": "People developing or using private local inference on constrained devices.",
    "stack": [
      "C++17",
      "CMake",
      "llama.cpp",
      "CTest"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-EdgeMind",
    "role": "My role: Public Git history records my Phase 7 local operations dashboard contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-EdgeMind/commit/e87a1c3f67e9675be4d05af584459c6496759f8c",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "syj-open-trade-logic",
    "name": "SYJ OpenTrade Logic",
    "category": "Business software",
    "problem": "An explainable HTS classification engine and REST API uses deterministic, auditable trade rules instead of black-box AI classification.",
    "audience": "Customs brokers, trade-compliance teams and developers who need explainable tariff classification workflows.",
    "stack": [
      "Python",
      "REST API",
      "FastAPI"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-OpenTrade-Logic",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "quickstock-sync",
    "name": "SYJ QuickStock Sync",
    "category": "Business software",
    "problem": "QuickStock Sync provides offline inventory management for small vendors, including stock records and day-to-day inventory operations.",
    "audience": "Small vendors and businesses managing products, stock movements and inventory records.",
    "stack": [
      "Node.js 18+",
      "Express",
      "JavaScript",
      "Atomic JSON file storage",
      "Offline PWA"
    ],
    "status": "README identifies version 2.0.0.",
    "repository": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync",
    "liveSite": "https://shalimoosavi.github.io/QuickStock/",
    "role": "My role: Public Git history records my v2.0.0 feature and release contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync/commit/55fb617516624c179fb7c8972216fdd79786d187",
    "programmingLanguages": [
      "JavaScript"
    ]
  },
  {
    "slug": "nexusintel-ai",
    "name": "SYJ NexusIntel AI",
    "category": "Business software",
    "problem": "A multi-tenant platform combines CRM, executive intelligence and role-based enterprise infrastructure for revenue teams.",
    "audience": "Revenue teams and organizations evaluating a CRM and executive-intelligence foundation.",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy",
      "JWT",
      "PostgreSQL"
    ],
    "status": "Owner confirmation needed — public application URL and current deployment state have not been verified.",
    "repository": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI",
    "sourceLinks": [
      {
        "label": "Backend source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI"
      },
      {
        "label": "Web application source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI-web"
      }
    ],
    "programmingLanguages": [
      "TypeScript",
      "Python"
    ]
  },
  {
    "slug": "gst-reconciliation",
    "name": "SYJ GST Invoice Reconciliation",
    "category": "Business software",
    "problem": "An automated GST invoice reconciliation tool helps finance teams find invoice mismatches, duplicates and validation errors.",
    "audience": "Accountants, tax professionals, auditors and businesses handling GST invoice reconciliation.",
    "stack": [
      "Python 3.10+",
      "FastAPI"
    ],
    "status": "The README's maturity claim is not reproduced here under the owner's no-production-claims rule.",
    "repository": "https://github.com/SHalimoosavi/SYJ-GST-Reconciliation",
    "programmingLanguages": [
      "Python"
    ]
  }
];export const showcaseProjects: ShowcaseProject[] = [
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
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "AI and LLM infrastructure",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON"
    ],
    "status": "Current phase: Phase 5 — Fine-Tuning Pipeline.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: The Phase 5 fine-tuning pipeline commit is authored under my name in the public Git history.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "sayanjali-blockchain",
    "name": "SAYANJALI BLOCKCHAIN",
    "category": "Blockchain and protocol research",
    "problem": "SAYANJALI BLOCKCHAIN is an independent Layer-1 protocol research and engineering project with historical and current implementation tracks.",
    "audience": "Developers and protocol reviewers examining an independent Layer-1 implementation and its consensus and runtime research.",
    "stack": [
      "Go",
      "Python"
    ],
    "status": "Protocol research — not production-ready or mainnet-ready.",
    "statusBadge": "Research",
    "repository": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN",
    "role": "My role: Public Git history records my work on exclusive data-directory ownership for the node.",
    "roleCommit": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN/commit/4caabab649a9e2740a8c16ccc5290d20fce2752f",
    "programmingLanguages": [
      "Go",
      "Python"
    ]
  },
  {
    "slug": "syj-edgemind",
    "name": "SYJ EdgeMind",
    "category": "Edge and offline software",
    "problem": "SYJ EdgeMind targets CPU-only, low-memory devices for private local inference without relying on cloud execution.",
    "audience": "People developing or using private local inference on constrained devices.",
    "stack": [
      "C++17",
      "CMake",
      "llama.cpp",
      "CTest"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-EdgeMind",
    "role": "My role: Public Git history records my Phase 7 local operations dashboard contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-EdgeMind/commit/e87a1c3f67e9675be4d05af584459c6496759f8c",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "syj-open-trade-logic",
    "name": "SYJ OpenTrade Logic",
    "category": "Business software",
    "problem": "An explainable HTS classification engine and REST API uses deterministic, auditable trade rules instead of black-box AI classification.",
    "audience": "Customs brokers, trade-compliance teams and developers who need explainable tariff classification workflows.",
    "stack": [
      "Python",
      "REST API",
      "FastAPI"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-OpenTrade-Logic",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "quickstock-sync",
    "name": "SYJ QuickStock Sync",
    "category": "Business software",
    "problem": "QuickStock Sync provides offline inventory management for small vendors, including stock records and day-to-day inventory operations.",
    "audience": "Small vendors and businesses managing products, stock movements and inventory records.",
    "stack": [
      "Node.js 18+",
      "Express",
      "JavaScript",
      "Atomic JSON file storage",
      "Offline PWA"
    ],
    "status": "README identifies version 2.0.0.",
    "repository": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync",
    "liveSite": "https://shalimoosavi.github.io/QuickStock/",
    "role": "My role: Public Git history records my v2.0.0 feature and release contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync/commit/55fb617516624c179fb7c8972216fdd79786d187",
    "programmingLanguages": [
      "JavaScript"
    ]
  },
  {
    "slug": "nexusintel-ai",
    "name": "SYJ NexusIntel AI",
    "category": "Business software",
    "problem": "A multi-tenant platform combines CRM, executive intelligence and role-based enterprise infrastructure for revenue teams.",
    "audience": "Revenue teams and organizations evaluating a CRM and executive-intelligence foundation.",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy",
      "JWT",
      "PostgreSQL"
    ],
    "status": "Owner confirmation needed — public application URL and current deployment state have not been verified.",
    "repository": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI",
    "sourceLinks": [
      {
        "label": "Backend source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI"
      },
      {
        "label": "Web application source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI-web"
      }
    ],
    "programmingLanguages": [
      "TypeScript",
      "Python"
    ]
  },
  {
    "slug": "gst-reconciliation",
    "name": "SYJ GST Invoice Reconciliation",
    "category": "Business software",
    "problem": "An automated GST invoice reconciliation tool helps finance teams find invoice mismatches, duplicates and validation errors.",
    "audience": "Accountants, tax professionals, auditors and businesses handling GST invoice reconciliation.",
    "stack": [
      "Python 3.10+",
      "FastAPI"
    ],
    "status": "The README's maturity claim is not reproduced here under the owner's no-production-claims rule.",
    "repository": "https://github.com/SHalimoosavi/SYJ-GST-Reconciliation",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "syj-scholar-ai",
    "name": "SYJ Scholar AI",
    "category": "Edge and offline software",
    "problem": "SYJ Scholar AI provides an on-device study workflow for students who cannot rely on subscriptions, cloud APIs or continuous internet access.",
    "audience": "Students who want offline study assistance on Android using Termux.",
    "stack": [
      "Python",
      "Termux",
      "Ollama"
    ],
    "status": "The README does not state a release or maturity label.",
    "repository": "https://github.com/SHalimoosavi/SYJ-SCHOLAR-AI",
    "programmingLanguages": [
      "Python"
    ]
  }
];export const showcaseProjects: ShowcaseProject[] = [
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
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "AI and LLM infrastructure",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON"
    ],
    "status": "Current phase: Phase 5 — Fine-Tuning Pipeline.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: The Phase 5 fine-tuning pipeline commit is authored under my name in the public Git history.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "sayanjali-blockchain",
    "name": "SAYANJALI BLOCKCHAIN",
    "category": "Blockchain and protocol research",
    "problem": "SAYANJALI BLOCKCHAIN is an independent Layer-1 protocol research and engineering project with historical and current implementation tracks.",
    "audience": "Developers and protocol reviewers examining an independent Layer-1 implementation and its consensus and runtime research.",
    "stack": [
      "Go",
      "Python"
    ],
    "status": "Protocol research — not production-ready or mainnet-ready.",
    "statusBadge": "Research",
    "repository": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN",
    "role": "My role: Public Git history records my work on exclusive data-directory ownership for the node.",
    "roleCommit": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN/commit/4caabab649a9e2740a8c16ccc5290d20fce2752f",
    "programmingLanguages": [
      "Go",
      "Python"
    ]
  },
  {
    "slug": "syj-edgemind",
    "name": "SYJ EdgeMind",
    "category": "Edge and offline software",
    "problem": "SYJ EdgeMind targets CPU-only, low-memory devices for private local inference without relying on cloud execution.",
    "audience": "People developing or using private local inference on constrained devices.",
    "stack": [
      "C++17",
      "CMake",
      "llama.cpp",
      "CTest"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-EdgeMind",
    "role": "My role: Public Git history records my Phase 7 local operations dashboard contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-EdgeMind/commit/e87a1c3f67e9675be4d05af584459c6496759f8c",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "syj-open-trade-logic",
    "name": "SYJ OpenTrade Logic",
    "category": "Business software",
    "problem": "An explainable HTS classification engine and REST API uses deterministic, auditable trade rules instead of black-box AI classification.",
    "audience": "Customs brokers, trade-compliance teams and developers who need explainable tariff classification workflows.",
    "stack": [
      "Python",
      "REST API",
      "FastAPI"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-OpenTrade-Logic",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "quickstock-sync",
    "name": "SYJ QuickStock Sync",
    "category": "Business software",
    "problem": "QuickStock Sync provides offline inventory management for small vendors, including stock records and day-to-day inventory operations.",
    "audience": "Small vendors and businesses managing products, stock movements and inventory records.",
    "stack": [
      "Node.js 18+",
      "Express",
      "JavaScript",
      "Atomic JSON file storage",
      "Offline PWA"
    ],
    "status": "README identifies version 2.0.0.",
    "repository": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync",
    "liveSite": "https://shalimoosavi.github.io/QuickStock/",
    "role": "My role: Public Git history records my v2.0.0 feature and release contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync/commit/55fb617516624c179fb7c8972216fdd79786d187",
    "programmingLanguages": [
      "JavaScript"
    ]
  },
  {
    "slug": "nexusintel-ai",
    "name": "SYJ NexusIntel AI",
    "category": "Business software",
    "problem": "A multi-tenant platform combines CRM, executive intelligence and role-based enterprise infrastructure for revenue teams.",
    "audience": "Revenue teams and organizations evaluating a CRM and executive-intelligence foundation.",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy",
      "JWT",
      "PostgreSQL"
    ],
    "status": "Owner confirmation needed — public application URL and current deployment state have not been verified.",
    "repository": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI",
    "sourceLinks": [
      {
        "label": "Backend source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI"
      },
      {
        "label": "Web application source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI-web"
      }
    ],
    "programmingLanguages": [
      "TypeScript",
      "Python"
    ]
  },
  {
    "slug": "gst-reconciliation",
    "name": "SYJ GST Invoice Reconciliation",
    "category": "Business software",
    "problem": "An automated GST invoice reconciliation tool helps finance teams find invoice mismatches, duplicates and validation errors.",
    "audience": "Accountants, tax professionals, auditors and businesses handling GST invoice reconciliation.",
    "stack": [
      "Python 3.10+",
      "FastAPI"
    ],
    "status": "The README's maturity claim is not reproduced here under the owner's no-production-claims rule.",
    "repository": "https://github.com/SHalimoosavi/SYJ-GST-Reconciliation",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "syj-scholar-ai",
    "name": "SYJ Scholar AI",
    "category": "Edge and offline software",
    "problem": "SYJ Scholar AI provides an on-device study workflow for students who cannot rely on subscriptions, cloud APIs or continuous internet access.",
    "audience": "Students who want offline study assistance on Android using Termux.",
    "stack": [
      "Python",
      "Termux",
      "Ollama"
    ],
    "status": "The README does not state a release or maturity label.",
    "repository": "https://github.com/SHalimoosavi/SYJ-SCHOLAR-AI",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "devxchange",
    "name": "DevXchange",
    "category": "Developer tools and learning",
    "problem": "A developer-first marketplace brings source code and digital projects together with verification, licensing and version information.",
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
    "status": "README documents a v1.0.0 architecture; the public catalogue is designed to show an empty state when real catalogue data or credentials are unavailable.",
    "repository": "https://github.com/SHalimoosavi/DevXchange",
    "role": "My role: Public Git history records my homepage marketplace-visual contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/DevXchange/commit/d6e8597ea39839dc0b4590dcdb72e9c8b11cd6a7",
    "programmingLanguages": [
      "TypeScript"
    ]
  }
];export const showcaseProjects: ShowcaseProject[] = [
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
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "AI and LLM infrastructure",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON"
    ],
    "status": "Current phase: Phase 5 — Fine-Tuning Pipeline.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: The Phase 5 fine-tuning pipeline commit is authored under my name in the public Git history.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "sayanjali-blockchain",
    "name": "SAYANJALI BLOCKCHAIN",
    "category": "Blockchain and protocol research",
    "problem": "SAYANJALI BLOCKCHAIN is an independent Layer-1 protocol research and engineering project with historical and current implementation tracks.",
    "audience": "Developers and protocol reviewers examining an independent Layer-1 implementation and its consensus and runtime research.",
    "stack": [
      "Go",
      "Python"
    ],
    "status": "Protocol research — not production-ready or mainnet-ready.",
    "statusBadge": "Research",
    "repository": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN",
    "role": "My role: Public Git history records my work on exclusive data-directory ownership for the node.",
    "roleCommit": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN/commit/4caabab649a9e2740a8c16ccc5290d20fce2752f",
    "programmingLanguages": [
      "Go",
      "Python"
    ]
  },
  {
    "slug": "syj-edgemind",
    "name": "SYJ EdgeMind",
    "category": "Edge and offline software",
    "problem": "SYJ EdgeMind targets CPU-only, low-memory devices for private local inference without relying on cloud execution.",
    "audience": "People developing or using private local inference on constrained devices.",
    "stack": [
      "C++17",
      "CMake",
      "llama.cpp",
      "CTest"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-EdgeMind",
    "role": "My role: Public Git history records my Phase 7 local operations dashboard contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-EdgeMind/commit/e87a1c3f67e9675be4d05af584459c6496759f8c",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "syj-open-trade-logic",
    "name": "SYJ OpenTrade Logic",
    "category": "Business software",
    "problem": "An explainable HTS classification engine and REST API uses deterministic, auditable trade rules instead of black-box AI classification.",
    "audience": "Customs brokers, trade-compliance teams and developers who need explainable tariff classification workflows.",
    "stack": [
      "Python",
      "REST API",
      "FastAPI"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-OpenTrade-Logic",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "quickstock-sync",
    "name": "SYJ QuickStock Sync",
    "category": "Business software",
    "problem": "QuickStock Sync provides offline inventory management for small vendors, including stock records and day-to-day inventory operations.",
    "audience": "Small vendors and businesses managing products, stock movements and inventory records.",
    "stack": [
      "Node.js 18+",
      "Express",
      "JavaScript",
      "Atomic JSON file storage",
      "Offline PWA"
    ],
    "status": "README identifies version 2.0.0.",
    "repository": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync",
    "liveSite": "https://shalimoosavi.github.io/QuickStock/",
    "role": "My role: Public Git history records my v2.0.0 feature and release contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync/commit/55fb617516624c179fb7c8972216fdd79786d187",
    "programmingLanguages": [
      "JavaScript"
    ]
  },
  {
    "slug": "nexusintel-ai",
    "name": "SYJ NexusIntel AI",
    "category": "Business software",
    "problem": "A multi-tenant platform combines CRM, executive intelligence and role-based enterprise infrastructure for revenue teams.",
    "audience": "Revenue teams and organizations evaluating a CRM and executive-intelligence foundation.",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy",
      "JWT",
      "PostgreSQL"
    ],
    "status": "Owner confirmation needed — public application URL and current deployment state have not been verified.",
    "repository": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI",
    "sourceLinks": [
      {
        "label": "Backend source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI"
      },
      {
        "label": "Web application source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI-web"
      }
    ],
    "programmingLanguages": [
      "TypeScript",
      "Python"
    ]
  },
  {
    "slug": "gst-reconciliation",
    "name": "SYJ GST Invoice Reconciliation",
    "category": "Business software",
    "problem": "An automated GST invoice reconciliation tool helps finance teams find invoice mismatches, duplicates and validation errors.",
    "audience": "Accountants, tax professionals, auditors and businesses handling GST invoice reconciliation.",
    "stack": [
      "Python 3.10+",
      "FastAPI"
    ],
    "status": "The README's maturity claim is not reproduced here under the owner's no-production-claims rule.",
    "repository": "https://github.com/SHalimoosavi/SYJ-GST-Reconciliation",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "syj-scholar-ai",
    "name": "SYJ Scholar AI",
    "category": "Edge and offline software",
    "problem": "SYJ Scholar AI provides an on-device study workflow for students who cannot rely on subscriptions, cloud APIs or continuous internet access.",
    "audience": "Students who want offline study assistance on Android using Termux.",
    "stack": [
      "Python",
      "Termux",
      "Ollama"
    ],
    "status": "The README does not state a release or maturity label.",
    "repository": "https://github.com/SHalimoosavi/SYJ-SCHOLAR-AI",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "devxchange",
    "name": "DevXchange",
    "category": "Developer tools and learning",
    "problem": "A developer-first marketplace brings source code and digital projects together with verification, licensing and version information.",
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
    "status": "README documents a v1.0.0 architecture; the public catalogue is designed to show an empty state when real catalogue data or credentials are unavailable.",
    "repository": "https://github.com/SHalimoosavi/DevXchange",
    "role": "My role: Public Git history records my homepage marketplace-visual contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/DevXchange/commit/d6e8597ea39839dc0b4590dcdb72e9c8b11cd6a7",
    "programmingLanguages": [
      "TypeScript"
    ]
  },
  {
    "slug": "syj-mine",
    "name": "SYJ-MINE",
    "category": "Operations and research tools",
    "problem": "SYJ-MINE is self-hosted RandomX mining operations software with subsystem telemetry; execution authorization is disabled by default.",
    "audience": "Operators who need to observe and control a self-hosted mining operation.",
    "stack": [
      "Python",
      "RandomX",
      "Stratum v1",
      "HMAC-SHA256",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "status": "v0.11.0-RC2 — frozen baseline; execution authorization is false by default.",
    "repository": "https://github.com/SHalimoosavi/SYJ-MINE",
    "role": "My role: Public Git history records my operational-guidelines documentation contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-MINE/commit/7a8b1ffaded0d261a1a7f1070fb9eea5e37edde6",
    "programmingLanguages": [
      "Python",
      "JavaScript"
    ]
  }
];export const showcaseProjects: ShowcaseProject[] = [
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
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "AI and LLM infrastructure",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON"
    ],
    "status": "Current phase: Phase 5 — Fine-Tuning Pipeline.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: The Phase 5 fine-tuning pipeline commit is authored under my name in the public Git history.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "sayanjali-blockchain",
    "name": "SAYANJALI BLOCKCHAIN",
    "category": "Blockchain and protocol research",
    "problem": "SAYANJALI BLOCKCHAIN is an independent Layer-1 protocol research and engineering project with historical and current implementation tracks.",
    "audience": "Developers and protocol reviewers examining an independent Layer-1 implementation and its consensus and runtime research.",
    "stack": [
      "Go",
      "Python"
    ],
    "status": "Protocol research — not production-ready or mainnet-ready.",
    "statusBadge": "Research",
    "repository": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN",
    "role": "My role: Public Git history records my work on exclusive data-directory ownership for the node.",
    "roleCommit": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN/commit/4caabab649a9e2740a8c16ccc5290d20fce2752f",
    "programmingLanguages": [
      "Go",
      "Python"
    ]
  },
  {
    "slug": "syj-edgemind",
    "name": "SYJ EdgeMind",
    "category": "Edge and offline software",
    "problem": "SYJ EdgeMind targets CPU-only, low-memory devices for private local inference without relying on cloud execution.",
    "audience": "People developing or using private local inference on constrained devices.",
    "stack": [
      "C++17",
      "CMake",
      "llama.cpp",
      "CTest"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-EdgeMind",
    "role": "My role: Public Git history records my Phase 7 local operations dashboard contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-EdgeMind/commit/e87a1c3f67e9675be4d05af584459c6496759f8c",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "syj-open-trade-logic",
    "name": "SYJ OpenTrade Logic",
    "category": "Business software",
    "problem": "An explainable HTS classification engine and REST API uses deterministic, auditable trade rules instead of black-box AI classification.",
    "audience": "Customs brokers, trade-compliance teams and developers who need explainable tariff classification workflows.",
    "stack": [
      "Python",
      "REST API",
      "FastAPI"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-OpenTrade-Logic",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "quickstock-sync",
    "name": "SYJ QuickStock Sync",
    "category": "Business software",
    "problem": "QuickStock Sync provides offline inventory management for small vendors, including stock records and day-to-day inventory operations.",
    "audience": "Small vendors and businesses managing products, stock movements and inventory records.",
    "stack": [
      "Node.js 18+",
      "Express",
      "JavaScript",
      "Atomic JSON file storage",
      "Offline PWA"
    ],
    "status": "README identifies version 2.0.0.",
    "repository": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync",
    "liveSite": "https://shalimoosavi.github.io/QuickStock/",
    "role": "My role: Public Git history records my v2.0.0 feature and release contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync/commit/55fb617516624c179fb7c8972216fdd79786d187",
    "programmingLanguages": [
      "JavaScript"
    ]
  },
  {
    "slug": "nexusintel-ai",
    "name": "SYJ NexusIntel AI",
    "category": "Business software",
    "problem": "A multi-tenant platform combines CRM, executive intelligence and role-based enterprise infrastructure for revenue teams.",
    "audience": "Revenue teams and organizations evaluating a CRM and executive-intelligence foundation.",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy",
      "JWT",
      "PostgreSQL"
    ],
    "status": "Owner confirmation needed — public application URL and current deployment state have not been verified.",
    "repository": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI",
    "sourceLinks": [
      {
        "label": "Backend source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI"
      },
      {
        "label": "Web application source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI-web"
      }
    ],
    "programmingLanguages": [
      "TypeScript",
      "Python"
    ]
  },
  {
    "slug": "gst-reconciliation",
    "name": "SYJ GST Invoice Reconciliation",
    "category": "Business software",
    "problem": "An automated GST invoice reconciliation tool helps finance teams find invoice mismatches, duplicates and validation errors.",
    "audience": "Accountants, tax professionals, auditors and businesses handling GST invoice reconciliation.",
    "stack": [
      "Python 3.10+",
      "FastAPI"
    ],
    "status": "The README's maturity claim is not reproduced here under the owner's no-production-claims rule.",
    "repository": "https://github.com/SHalimoosavi/SYJ-GST-Reconciliation",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "syj-scholar-ai",
    "name": "SYJ Scholar AI",
    "category": "Edge and offline software",
    "problem": "SYJ Scholar AI provides an on-device study workflow for students who cannot rely on subscriptions, cloud APIs or continuous internet access.",
    "audience": "Students who want offline study assistance on Android using Termux.",
    "stack": [
      "Python",
      "Termux",
      "Ollama"
    ],
    "status": "The README does not state a release or maturity label.",
    "repository": "https://github.com/SHalimoosavi/SYJ-SCHOLAR-AI",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "devxchange",
    "name": "DevXchange",
    "category": "Developer tools and learning",
    "problem": "A developer-first marketplace brings source code and digital projects together with verification, licensing and version information.",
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
    "status": "README documents a v1.0.0 architecture; the public catalogue is designed to show an empty state when real catalogue data or credentials are unavailable.",
    "repository": "https://github.com/SHalimoosavi/DevXchange",
    "role": "My role: Public Git history records my homepage marketplace-visual contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/DevXchange/commit/d6e8597ea39839dc0b4590dcdb72e9c8b11cd6a7",
    "programmingLanguages": [
      "TypeScript"
    ]
  },
  {
    "slug": "syj-mine",
    "name": "SYJ-MINE",
    "category": "Operations and research tools",
    "problem": "SYJ-MINE is self-hosted RandomX mining operations software with subsystem telemetry; execution authorization is disabled by default.",
    "audience": "Operators who need to observe and control a self-hosted mining operation.",
    "stack": [
      "Python",
      "RandomX",
      "Stratum v1",
      "HMAC-SHA256",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "status": "v0.11.0-RC2 — frozen baseline; execution authorization is false by default.",
    "repository": "https://github.com/SHalimoosavi/SYJ-MINE",
    "role": "My role: Public Git history records my operational-guidelines documentation contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-MINE/commit/7a8b1ffaded0d261a1a7f1070fb9eea5e37edde6",
    "programmingLanguages": [
      "Python",
      "JavaScript"
    ]
  },
  {
    "slug": "syj-voice",
    "name": "SYJ Voice",
    "category": "Developer tools and learning",
    "problem": "The README describes an open-source global communication platform but does not specify a more detailed problem statement.",
    "audience": "Not specified in the README.",
    "stack": [],
    "status": "Development is in progress.",
    "repository": "https://github.com/SHalimoosavi/SYJ-Voice"
  }
];export const showcaseProjects: ShowcaseProject[] = [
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
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "AI and LLM infrastructure",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON"
    ],
    "status": "Current phase: Phase 5 — Fine-Tuning Pipeline.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: The Phase 5 fine-tuning pipeline commit is authored under my name in the public Git history.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "sayanjali-blockchain",
    "name": "SAYANJALI BLOCKCHAIN",
    "category": "Blockchain and protocol research",
    "problem": "SAYANJALI BLOCKCHAIN is an independent Layer-1 protocol research and engineering project with historical and current implementation tracks.",
    "audience": "Developers and protocol reviewers examining an independent Layer-1 implementation and its consensus and runtime research.",
    "stack": [
      "Go",
      "Python"
    ],
    "status": "Protocol research — not production-ready or mainnet-ready.",
    "statusBadge": "Research",
    "repository": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN",
    "role": "My role: Public Git history records my work on exclusive data-directory ownership for the node.",
    "roleCommit": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN/commit/4caabab649a9e2740a8c16ccc5290d20fce2752f",
    "programmingLanguages": [
      "Go",
      "Python"
    ]
  },
  {
    "slug": "syj-edgemind",
    "name": "SYJ EdgeMind",
    "category": "Edge and offline software",
    "problem": "SYJ EdgeMind targets CPU-only, low-memory devices for private local inference without relying on cloud execution.",
    "audience": "People developing or using private local inference on constrained devices.",
    "stack": [
      "C++17",
      "CMake",
      "llama.cpp",
      "CTest"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-EdgeMind",
    "role": "My role: Public Git history records my Phase 7 local operations dashboard contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-EdgeMind/commit/e87a1c3f67e9675be4d05af584459c6496759f8c",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "syj-open-trade-logic",
    "name": "SYJ OpenTrade Logic",
    "category": "Business software",
    "problem": "An explainable HTS classification engine and REST API uses deterministic, auditable trade rules instead of black-box AI classification.",
    "audience": "Customs brokers, trade-compliance teams and developers who need explainable tariff classification workflows.",
    "stack": [
      "Python",
      "REST API",
      "FastAPI"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-OpenTrade-Logic",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "quickstock-sync",
    "name": "SYJ QuickStock Sync",
    "category": "Business software",
    "problem": "QuickStock Sync provides offline inventory management for small vendors, including stock records and day-to-day inventory operations.",
    "audience": "Small vendors and businesses managing products, stock movements and inventory records.",
    "stack": [
      "Node.js 18+",
      "Express",
      "JavaScript",
      "Atomic JSON file storage",
      "Offline PWA"
    ],
    "status": "README identifies version 2.0.0.",
    "repository": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync",
    "liveSite": "https://shalimoosavi.github.io/QuickStock/",
    "role": "My role: Public Git history records my v2.0.0 feature and release contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync/commit/55fb617516624c179fb7c8972216fdd79786d187",
    "programmingLanguages": [
      "JavaScript"
    ]
  },
  {
    "slug": "nexusintel-ai",
    "name": "SYJ NexusIntel AI",
    "category": "Business software",
    "problem": "A multi-tenant platform combines CRM, executive intelligence and role-based enterprise infrastructure for revenue teams.",
    "audience": "Revenue teams and organizations evaluating a CRM and executive-intelligence foundation.",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy",
      "JWT",
      "PostgreSQL"
    ],
    "status": "Owner confirmation needed — public application URL and current deployment state have not been verified.",
    "repository": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI",
    "sourceLinks": [
      {
        "label": "Backend source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI"
      },
      {
        "label": "Web application source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI-web"
      }
    ],
    "programmingLanguages": [
      "TypeScript",
      "Python"
    ]
  },
  {
    "slug": "gst-reconciliation",
    "name": "SYJ GST Invoice Reconciliation",
    "category": "Business software",
    "problem": "An automated GST invoice reconciliation tool helps finance teams find invoice mismatches, duplicates and validation errors.",
    "audience": "Accountants, tax professionals, auditors and businesses handling GST invoice reconciliation.",
    "stack": [
      "Python 3.10+",
      "FastAPI"
    ],
    "status": "The README's maturity claim is not reproduced here under the owner's no-production-claims rule.",
    "repository": "https://github.com/SHalimoosavi/SYJ-GST-Reconciliation",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "syj-scholar-ai",
    "name": "SYJ Scholar AI",
    "category": "Edge and offline software",
    "problem": "SYJ Scholar AI provides an on-device study workflow for students who cannot rely on subscriptions, cloud APIs or continuous internet access.",
    "audience": "Students who want offline study assistance on Android using Termux.",
    "stack": [
      "Python",
      "Termux",
      "Ollama"
    ],
    "status": "The README does not state a release or maturity label.",
    "repository": "https://github.com/SHalimoosavi/SYJ-SCHOLAR-AI",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "devxchange",
    "name": "DevXchange",
    "category": "Developer tools and learning",
    "problem": "A developer-first marketplace brings source code and digital projects together with verification, licensing and version information.",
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
    "status": "README documents a v1.0.0 architecture; the public catalogue is designed to show an empty state when real catalogue data or credentials are unavailable.",
    "repository": "https://github.com/SHalimoosavi/DevXchange",
    "role": "My role: Public Git history records my homepage marketplace-visual contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/DevXchange/commit/d6e8597ea39839dc0b4590dcdb72e9c8b11cd6a7",
    "programmingLanguages": [
      "TypeScript"
    ]
  },
  {
    "slug": "syj-mine",
    "name": "SYJ-MINE",
    "category": "Operations and research tools",
    "problem": "SYJ-MINE is self-hosted RandomX mining operations software with subsystem telemetry; execution authorization is disabled by default.",
    "audience": "Operators who need to observe and control a self-hosted mining operation.",
    "stack": [
      "Python",
      "RandomX",
      "Stratum v1",
      "HMAC-SHA256",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "status": "v0.11.0-RC2 — frozen baseline; execution authorization is false by default.",
    "repository": "https://github.com/SHalimoosavi/SYJ-MINE",
    "role": "My role: Public Git history records my operational-guidelines documentation contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-MINE/commit/7a8b1ffaded0d261a1a7f1070fb9eea5e37edde6",
    "programmingLanguages": [
      "Python",
      "JavaScript"
    ]
  },
  {
    "slug": "syj-voice",
    "name": "SYJ Voice",
    "category": "Developer tools and learning",
    "problem": "The README describes an open-source global communication platform but does not specify a more detailed problem statement.",
    "audience": "Not specified in the README.",
    "stack": [],
    "status": "Development is in progress.",
    "repository": "https://github.com/SHalimoosavi/SYJ-Voice"
  },
  {
    "slug": "syj-webforge-academy",
    "name": "SYJ WebForge Academy",
    "category": "Developer tools and learning",
    "problem": "An open-source bilingual learning platform provides a practical web-development and deployment bootcamp.",
    "audience": "Trainer-led and self-paced learners studying web development and deployment.",
    "stack": [
      "React",
      "Vite",
      "TypeScript",
      "Supabase Auth",
      "PostgreSQL",
      "Row Level Security",
      "GitHub Pages"
    ],
    "status": "The README does not state a release or maturity label.",
    "repository": "https://github.com/SHalimoosavi/SYJ-WebForge-Academy",
    "liveSite": "https://shalimoosavi.github.io/SYJ-WebForge-Academy/",
    "role": "My role: Public Git history records my profile-language validation contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-WebForge-Academy/commit/d5ed5aaccdb54c6541d32309a375d323868e103a",
    "programmingLanguages": [
      "TypeScript"
    ]
  }
];export const showcaseProjects: ShowcaseProject[] = [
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
  },
  {
    "slug": "syj-llm",
    "name": "SYJ LLM",
    "category": "AI and LLM infrastructure",
    "problem": "An offline-first, low-RAM LLM runtime with a local GGUF registry, localhost API foundation and external fine-tuning pipeline.",
    "audience": "Developers building local GGUF model workflows, native inference tools and localhost integrations.",
    "stack": [
      "C++17",
      "Pinned llama.cpp",
      "CMake",
      "cpp-httplib",
      "nlohmann JSON"
    ],
    "status": "Current phase: Phase 5 — Fine-Tuning Pipeline.",
    "repository": "https://github.com/SHalimoosavi/SYJ-LLM",
    "role": "My role: The Phase 5 fine-tuning pipeline commit is authored under my name in the public Git history.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-LLM/commit/c6614737f075e8fc3faaf43995d742e131bc81e4",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "sayanjali-blockchain",
    "name": "SAYANJALI BLOCKCHAIN",
    "category": "Blockchain and protocol research",
    "problem": "SAYANJALI BLOCKCHAIN is an independent Layer-1 protocol research and engineering project with historical and current implementation tracks.",
    "audience": "Developers and protocol reviewers examining an independent Layer-1 implementation and its consensus and runtime research.",
    "stack": [
      "Go",
      "Python"
    ],
    "status": "Protocol research — not production-ready or mainnet-ready.",
    "statusBadge": "Research",
    "repository": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN",
    "role": "My role: Public Git history records my work on exclusive data-directory ownership for the node.",
    "roleCommit": "https://github.com/SHalimoosavi/SAYANJALI-BLOCKCHAIN/commit/4caabab649a9e2740a8c16ccc5290d20fce2752f",
    "programmingLanguages": [
      "Go",
      "Python"
    ]
  },
  {
    "slug": "syj-edgemind",
    "name": "SYJ EdgeMind",
    "category": "Edge and offline software",
    "problem": "SYJ EdgeMind targets CPU-only, low-memory devices for private local inference without relying on cloud execution.",
    "audience": "People developing or using private local inference on constrained devices.",
    "stack": [
      "C++17",
      "CMake",
      "llama.cpp",
      "CTest"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-EdgeMind",
    "role": "My role: Public Git history records my Phase 7 local operations dashboard contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-EdgeMind/commit/e87a1c3f67e9675be4d05af584459c6496759f8c",
    "programmingLanguages": [
      "C++"
    ]
  },
  {
    "slug": "syj-open-trade-logic",
    "name": "SYJ OpenTrade Logic",
    "category": "Business software",
    "problem": "An explainable HTS classification engine and REST API uses deterministic, auditable trade rules instead of black-box AI classification.",
    "audience": "Customs brokers, trade-compliance teams and developers who need explainable tariff classification workflows.",
    "stack": [
      "Python",
      "REST API",
      "FastAPI"
    ],
    "status": "Active development.",
    "statusBadge": "Active development",
    "repository": "https://github.com/SHalimoosavi/SYJ-OpenTrade-Logic",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "quickstock-sync",
    "name": "SYJ QuickStock Sync",
    "category": "Business software",
    "problem": "QuickStock Sync provides offline inventory management for small vendors, including stock records and day-to-day inventory operations.",
    "audience": "Small vendors and businesses managing products, stock movements and inventory records.",
    "stack": [
      "Node.js 18+",
      "Express",
      "JavaScript",
      "Atomic JSON file storage",
      "Offline PWA"
    ],
    "status": "README identifies version 2.0.0.",
    "repository": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync",
    "liveSite": "https://shalimoosavi.github.io/QuickStock/",
    "role": "My role: Public Git history records my v2.0.0 feature and release contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-QuickStock-Sync/commit/55fb617516624c179fb7c8972216fdd79786d187",
    "programmingLanguages": [
      "JavaScript"
    ]
  },
  {
    "slug": "nexusintel-ai",
    "name": "SYJ NexusIntel AI",
    "category": "Business software",
    "problem": "A multi-tenant platform combines CRM, executive intelligence and role-based enterprise infrastructure for revenue teams.",
    "audience": "Revenue teams and organizations evaluating a CRM and executive-intelligence foundation.",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy",
      "JWT",
      "PostgreSQL"
    ],
    "status": "Owner confirmation needed — public application URL and current deployment state have not been verified.",
    "repository": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI",
    "sourceLinks": [
      {
        "label": "Backend source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI"
      },
      {
        "label": "Web application source",
        "url": "https://github.com/SHalimoosavi/SYJ-NexusIntel-AI-web"
      }
    ],
    "programmingLanguages": [
      "TypeScript",
      "Python"
    ]
  },
  {
    "slug": "gst-reconciliation",
    "name": "SYJ GST Invoice Reconciliation",
    "category": "Business software",
    "problem": "An automated GST invoice reconciliation tool helps finance teams find invoice mismatches, duplicates and validation errors.",
    "audience": "Accountants, tax professionals, auditors and businesses handling GST invoice reconciliation.",
    "stack": [
      "Python 3.10+",
      "FastAPI"
    ],
    "status": "The README's maturity claim is not reproduced here under the owner's no-production-claims rule.",
    "repository": "https://github.com/SHalimoosavi/SYJ-GST-Reconciliation",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "syj-scholar-ai",
    "name": "SYJ Scholar AI",
    "category": "Edge and offline software",
    "problem": "SYJ Scholar AI provides an on-device study workflow for students who cannot rely on subscriptions, cloud APIs or continuous internet access.",
    "audience": "Students who want offline study assistance on Android using Termux.",
    "stack": [
      "Python",
      "Termux",
      "Ollama"
    ],
    "status": "The README does not state a release or maturity label.",
    "repository": "https://github.com/SHalimoosavi/SYJ-SCHOLAR-AI",
    "programmingLanguages": [
      "Python"
    ]
  },
  {
    "slug": "devxchange",
    "name": "DevXchange",
    "category": "Developer tools and learning",
    "problem": "A developer-first marketplace brings source code and digital projects together with verification, licensing and version information.",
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
    "status": "README documents a v1.0.0 architecture; the public catalogue is designed to show an empty state when real catalogue data or credentials are unavailable.",
    "repository": "https://github.com/SHalimoosavi/DevXchange",
    "role": "My role: Public Git history records my homepage marketplace-visual contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/DevXchange/commit/d6e8597ea39839dc0b4590dcdb72e9c8b11cd6a7",
    "programmingLanguages": [
      "TypeScript"
    ]
  },
  {
    "slug": "syj-mine",
    "name": "SYJ-MINE",
    "category": "Operations and research tools",
    "problem": "SYJ-MINE is self-hosted RandomX mining operations software with subsystem telemetry; execution authorization is disabled by default.",
    "audience": "Operators who need to observe and control a self-hosted mining operation.",
    "stack": [
      "Python",
      "RandomX",
      "Stratum v1",
      "HMAC-SHA256",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "status": "v0.11.0-RC2 — frozen baseline; execution authorization is false by default.",
    "repository": "https://github.com/SHalimoosavi/SYJ-MINE",
    "role": "My role: Public Git history records my operational-guidelines documentation contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-MINE/commit/7a8b1ffaded0d261a1a7f1070fb9eea5e37edde6",
    "programmingLanguages": [
      "Python",
      "JavaScript"
    ]
  },
  {
    "slug": "syj-voice",
    "name": "SYJ Voice",
    "category": "Developer tools and learning",
    "problem": "The README describes an open-source global communication platform but does not specify a more detailed problem statement.",
    "audience": "Not specified in the README.",
    "stack": [],
    "status": "Development is in progress.",
    "repository": "https://github.com/SHalimoosavi/SYJ-Voice"
  },
  {
    "slug": "syj-webforge-academy",
    "name": "SYJ WebForge Academy",
    "category": "Developer tools and learning",
    "problem": "An open-source bilingual learning platform provides a practical web-development and deployment bootcamp.",
    "audience": "Trainer-led and self-paced learners studying web development and deployment.",
    "stack": [
      "React",
      "Vite",
      "TypeScript",
      "Supabase Auth",
      "PostgreSQL",
      "Row Level Security",
      "GitHub Pages"
    ],
    "status": "The README does not state a release or maturity label.",
    "repository": "https://github.com/SHalimoosavi/SYJ-WebForge-Academy",
    "liveSite": "https://shalimoosavi.github.io/SYJ-WebForge-Academy/",
    "role": "My role: Public Git history records my profile-language validation contribution.",
    "roleCommit": "https://github.com/SHalimoosavi/SYJ-WebForge-Academy/commit/d5ed5aaccdb54c6541d32309a375d323868e103a",
    "programmingLanguages": [
      "TypeScript"
    ]
  },
  {
    "slug": "versacore",
    "name": "VERSACORE — POP & Interior Solutions",
    "category": "Business software",
    "problem": "A responsive static website presents VERSACORE's POP and interior-solutions services and portfolio.",
    "audience": "People reviewing VERSACORE's POP and interior-solutions services.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "status": "README describes a responsive, static GitHub Pages landing website.",
    "repository": "https://github.com/versa-core/Service",
    "liveSite": "https://versa-core.github.io/Service/",
    "role": "My role: Public commit history records authored contributions by SHalimoosavi; this does not claim ownership of VERSACORE or the versa-core organization.",
    "roleCommit": "https://github.com/versa-core/Service/commit/1397879764d929a38f41039473c01111c31ae40b",
    "programmingLanguages": [
      "JavaScript"
    ]
  }
];
