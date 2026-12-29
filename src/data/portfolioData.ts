export interface RatingCard {
  id: string;
  platform: string;
  handle: string;
  headlineMetric: string;
  headlineLabel: string;
  secondaryMetric: string;
  badgeText: string;
  accent: 'cyan' | 'amber' | 'emerald' | 'indigo' | 'rose';
  url?: string;
  details: string[];
  sourceTag: 'Verified Live' | 'Resume Verified' | 'GitHub Verified';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: 'ai-rag' | 'fullstack-edge' | 'realtime-cloud';
  featured: boolean;
  summary: string;
  problem: string;
  architecture: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  accentColor: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  color: string;
  orbitRadius: number;
  skills: string[];
}

export interface DispatchItem {
  id: string;
  type: 'linkedin-post' | 'architecture-log';
  title: string;
  projectRef: string;
  date: string;
  tags: string[];
  excerpt: string;
  body: string[];
  linkUrl: string;
  linkLabel: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'leadership' | 'education' | 'contribution';
  highlights: string[];
  badge: string;
}

export const PROFILE = {
  name: 'Ragyam Sinha',
  initials: 'RS',
  monogram: 'RAGYAM.DEV',
  tagline: 'Software Engineer · Full-Stack & Distributed Systems · AI / RAG Architect',
  location: 'Kolkata, West Bengal, India',
  university: 'Techno Main Salt Lake, Kolkata',
  degree: 'B.Tech in Computer Science & Engineering (2023 – 2027)',
  email: 'ragyamsinha800@gmail.com',
  altEmail: 'ragyamsinha@gmail.com',
  phone: '+91-7717757131',
  avatarUrl: 'https://avatars.githubusercontent.com/u/166894691?v=4',
  availability: 'Open to SWE & AI/ML Internships / 2027 Grad Roles',
  summary:
    'Computer Science undergraduate (2027) building fault-tolerant edge backends, real-time WebSocket architectures, and grounded NLP/RAG platforms. Ranked All India Rank 314 in TCS CodeVita with 576+ LeetCode problems solved (1,729 peak rating) and 1,715 CodeChef rating.',
  socials: [
    { label: 'GitHub', handle: '@ragyam-sinha', url: 'https://github.com/ragyam-sinha' },
    { label: 'LinkedIn', handle: 'in/ragyam-sinha', url: 'https://www.linkedin.com/in/ragyam-sinha/' },
    { label: 'LeetCode', handle: 'u/ragyamsinha', url: 'https://leetcode.com/u/ragyamsinha/' },
    { label: 'X / Twitter', handle: '@RagyamSinha', url: 'https://x.com/RagyamSinha' },
  ],
};

export const HERO_TELEMETRY = [
  { label: 'TCS CodeVita', value: 'AIR 314', sub: 'National Rank' },
  { label: 'LeetCode Peak', value: '1,729', sub: '576+ Solved · Top 19.14%' },
  { label: 'CodeChef Rating', value: '1,715', sub: 'Div 3 Rank 1,144 / 15k' },
  { label: 'GitHub Repos', value: '16+', sub: '99 Contributions · Live Apps' },
];

export const RATING_CARDS: RatingCard[] = [
  {
    id: 'codevita',
    platform: 'TCS CodeVita',
    handle: 'National Competitive Contest',
    headlineMetric: 'AIR 314',
    headlineLabel: 'All India Rank',
    secondaryMetric: 'Top National Tier',
    badgeText: 'National Finalist Tier',
    accent: 'amber',
    details: [
      'Secured All India Rank 314 in TCS CodeVita national-level algorithmic programming contest',
      'Solved complex optimization, graph, and dynamic programming problems under timed constraints',
    ],
    sourceTag: 'Resume Verified',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    handle: 'u/ragyamsinha',
    headlineMetric: '1,729',
    headlineLabel: 'Peak Contest Rating',
    secondaryMetric: 'Current 1,646 · Top 19.14%',
    badgeText: '365 Days + 100D Badges',
    accent: 'cyan',
    url: 'https://leetcode.com/u/ragyamsinha/',
    details: [
      '576 Problems Solved: 242 Easy · 290 Medium · 44 Hard',
      'Weekly Contest 160 Rank 2,684 of 29,470 · Global Rank 169,274 / 897,632',
      '6 Earned Badges including 365 Days Badge, 100 Days 2026 & 50 Days 2026',
    ],
    sourceTag: 'Verified Live',
  },
  {
    id: 'codechef',
    platform: 'CodeChef',
    handle: 'Competitive Programming',
    headlineMetric: '1,715',
    headlineLabel: 'Contest Rating',
    secondaryMetric: 'Rank 1,144 / 15,000 (Div 3)',
    badgeText: '3-Star Rating Bracket',
    accent: 'indigo',
    details: [
      'Achieved 1,715 competitive programming rating on CodeChef',
      'Placed Rank 1,144 out of 15,000 participants in CodeChef Division 3',
    ],
    sourceTag: 'Resume Verified',
  },
  {
    id: 'gfg',
    platform: 'GeeksforGeeks',
    handle: 'DSA Practice Track',
    headlineMetric: '140+',
    headlineLabel: 'Problems Solved',
    secondaryMetric: 'Core DSA & Interview Prep',
    badgeText: 'Consistent Solver',
    accent: 'emerald',
    details: [
      '140+ algorithmic & data structure problems solved across trees, graphs, DP, and arrays',
      'Focused on C++ STL efficiency and optimal asymptotic complexity',
    ],
    sourceTag: 'Resume Verified',
  },
  {
    id: 'wbjee',
    platform: 'WBJEE',
    handle: 'State Engineering Merit',
    headlineMetric: '6,230',
    headlineLabel: 'All-State Rank',
    secondaryMetric: 'West Bengal JEE',
    badgeText: 'Top Percentile Admit',
    accent: 'rose',
    details: [
      'Ranked 6,230 in West Bengal Joint Entrance Examination (WBJEE)',
      'Earned Computer Science & Engineering admission at Techno Main Salt Lake, Kolkata',
    ],
    sourceTag: 'Resume Verified',
  },
  {
    id: 'github',
    platform: 'GitHub',
    handle: 'github.com/ragyam-sinha',
    headlineMetric: '99',
    headlineLabel: 'Yearly Contributions',
    secondaryMetric: '16 Public Repos · 84 Commits',
    badgeText: 'Full-Stack & AI Shipper',
    accent: 'cyan',
    url: 'https://github.com/ragyam-sinha',
    details: [
      '16 public repositories spanning PaaS/RAG, Cloudflare Workers, MERN, and TDD backends',
      '84 commits, 2 PRs, 2 issues including open-source bug triage on Checkora (#2651)',
    ],
    sourceTag: 'GitHub Verified',
  },
];

export const LEETCODE_DEEP_DIVE = {
  totalSolved: 576,
  totalCatalog: 4157,
  easy: { solved: 242, total: 983 },
  medium: { solved: 290, total: 2168 },
  hard: { solved: 44, total: 1006 },
  currentRating: 1646,
  peakRating: 1729,
  topPercent: '19.14%',
  globalRank: '169,274 / 897,632',
  profileRank: '165,554',
  contestsAttended: 4,
  languages: [
    { name: 'C++', count: 565, color: '#22d3ee' },
    { name: 'MySQL', count: 11, color: '#818cf8' },
    { name: 'Java', count: 1, color: '#f59e0b' },
  ],
  skills: [
    { name: 'Array', count: 313, tier: 'Fundamental' },
    { name: 'Hash Table', count: 129, tier: 'Intermediate' },
    { name: 'String', count: 128, tier: 'Fundamental' },
    { name: 'Math', count: 105, tier: 'Intermediate' },
    { name: 'Sorting', count: 75, tier: 'Fundamental' },
    { name: 'Dynamic Programming', count: 73, tier: 'Advanced' },
    { name: 'Greedy', count: 55, tier: 'Intermediate' },
    { name: 'Divide & Conquer', count: 20, tier: 'Advanced' },
    { name: 'Backtracking', count: 12, tier: 'Advanced' },
  ],
  badges: ['365 Days Badge', '100 Days Badge 2026', '50 Days Badge 2026', 'Knight Emblem'],
};

export const GITHUB_LANGUAGE_BYTES = [
  { name: 'JavaScript', bytes: 531129, percent: 49.8, color: '#facc15' },
  { name: 'TypeScript', bytes: 287026, percent: 26.9, color: '#38bdf8' },
  { name: 'CSS', bytes: 150037, percent: 14.1, color: '#a78bfa' },
  { name: 'HTML', bytes: 47926, percent: 4.5, color: '#fb7185' },
  { name: 'Python', bytes: 29250, percent: 2.7, color: '#34d399' },
  { name: 'SQL / Shell / Docker', bytes: 13301, percent: 1.2, color: '#22d3ee' },
  { name: 'Java', bytes: 8673, percent: 0.8, color: '#fb923c' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campus-deploy',
    title: 'CampusDeploy AI',
    subtitle: 'Zero-Cost Student PaaS & Hybrid RAG Build Debugger',
    year: '2026',
    category: 'ai-rag',
    featured: true,
    summary:
      'One-click GitHub deployment platform built on $0 free-tier infrastructure with real-time SSE build streaming, AES-256-GCM secret vaulting, and a pgvector RAG debugger that turns noisy 500-line crash logs into copyable fixes.',
    problem:
      'Hackathon and college demos constantly stall on credit-card hosting paywalls, cryptic Vite/PORT/dependency build failures, and scattered student repositories.',
    architecture: [
      'React 18 + Vite + Zustand + TanStack Query frontend hosted on Vercel',
      'Express Control Plane with Google & GitHub OAuth 2.0, HMAC webhooks, pg-boss queue, and secret-scrubbed SSE logs',
      'FastAPI RAG microservice combining ANSI log pruning, 768-dim Supabase pgvector cosine search + Postgres FTS + Gemini Fix Cards',
      'GitHub Actions static-builder + Railpack/Docker worker with 512MB RAM / 0.5 CPU caps & 15-min scale-to-zero auto-sleep',
    ],
    metrics: [
      { label: 'RAG KB Chunks', value: '23 Guides' },
      { label: 'Vector Dim', value: '768-dim HNSW' },
      { label: 'Container Cap', value: '512MB / 0.5 CPU' },
      { label: 'API Tests', value: '20 Passing' },
    ],
    stack: ['React 18', 'Node.js', 'Express', 'FastAPI', 'Supabase pgvector', 'Gemini API', 'Docker', 'Caddy'],
    imageUrl: `${import.meta.env.BASE_URL}projects/campus-deploy.png`,
    liveUrl: 'https://campus-deploy-rose.vercel.app',
    githubUrl: 'https://github.com/ragyam-sinha/campus-deploy',
    accentColor: '#22d3ee',
  },
  {
    id: 'resutrackx',
    title: 'ResuTrackX',
    subtitle: 'AI Resume Screening & Grounded RAG Feedback Engine',
    year: '2025',
    category: 'ai-rag',
    featured: true,
    summary:
      'End-to-end NLP & RAG hiring intelligence platform matching candidate resumes against job descriptions using BERT + TF-IDF ranking and grounding Gemini feedback via sentence-transformer vector retrieval.',
    problem:
      'Generic LLM resume screeners hallucinate skill gaps and bottleneck on slow PDF extraction without role-based access control.',
    architecture: [
      'NLP pipeline with spaCy + PyMuPDF extracting structured skills and resume sections in under 2s per PDF',
      'Hybrid BERT + TF-IDF ranking engine scored against a 200-resume benchmark',
      'RAG grounding layer using Sentence Transformers + cosine-similarity retrieval feeding Gemini LLM feedback',
      'FastAPI backend with JWT authentication, RBAC permissions, and MongoDB persistence deployed on Hugging Face',
    ],
    metrics: [
      { label: 'Precision', value: '92%+' },
      { label: 'Benchmark', value: '200 Resumes' },
      { label: 'PDF Parse', value: '< 2s / PDF' },
      { label: 'Access Control', value: 'JWT + RBAC' },
    ],
    stack: ['React', 'FastAPI', 'MongoDB', 'BERT', 'spaCy', 'PyMuPDF', 'Sentence Transformers', 'Gemini', 'RAG'],
    accentColor: '#818cf8',
  },
  {
    id: 'stagepass',
    title: 'StagePass',
    subtitle: 'TDD Transactional Event Ticket Booking Engine',
    year: '2026',
    category: 'fullstack-edge',
    featured: true,
    summary:
      'Production-grade ticket reservation platform engineered with strict Red-Green-Refactor TDD, SOLID layered architecture, and SQLite IMMEDIATE transactions preventing race-condition overselling.',
    problem:
      'Concurrent booking spikes can oversell remaining seats or corrupt price totals when inventory checks and decrements are non-atomic.',
    architecture: [
      'Strict SOLID layering: domain entities -> repository interfaces -> pure services -> Zod-validated Express controllers',
      'Atomic SQLite BEGIN IMMEDIATE transactions (WAL mode + FK constraints) for race-free seat reservation and owner-only cancellation',
      'JWT + bcryptjs authentication with Admin CRUD, dynamic seat allocation, and multi-criteria event search',
      'React 18 + TypeScript + Tailwind SPA with React Testing Library coverage',
    ],
    metrics: [
      { label: 'Automated Tests', value: '44 / 44 Pass' },
      { label: 'Backend Cov', value: '88.09% Stmts' },
      { label: 'Service Cov', value: '91.54%' },
      { label: 'Routes & Domain', value: '100% Cov' },
    ],
    stack: ['TypeScript', 'React 18', 'Node.js 22', 'Express 4', 'SQLite WAL', 'Zod', 'JWT', 'Vitest'],
    imageUrl: `${import.meta.env.BASE_URL}projects/stagepass.png`,
    githubUrl: 'https://github.com/ragyam-sinha/Ticket-booking-system',
    accentColor: '#10b981',
  },
  {
    id: 'shared-bill-splitter',
    title: 'Shared Bill Splitter',
    subtitle: 'Fault-Tolerant Edge Expense Engine on Cloudflare Workers',
    year: '2026',
    category: 'fullstack-edge',
    featured: true,
    summary:
      'Zero-`any` TypeScript monorepo running on Hono + Cloudflare Workers + D1 SQLite with deterministic integer-cent splitting, 9 named relational DB constraints, and idempotent compare-and-set payments.',
    problem:
      'Floating-point rounding (`0.1 + 0.2`) and double-click network retries silently break household expense ledgers.',
    architecture: [
      'Deterministic integer-cent arithmetic (`floor(total/N)` + sequential `order_index` remainder pennies)',
      'Atomic SQL compare-and-set (`WHERE paid_at IS NULL`) paired with `Idempotency-Key` headers returning 200 on retry and 409 on conflict',
      'Cloudflare D1 database enforcing 9 named CHECK & FOREIGN KEY constraints across homes, members, bills, and shares',
      'React 19 + TanStack Router SPA with real-time split previews and 8s AbortController resilience',
    ],
    metrics: [
      { label: 'Workers Tests', value: '24 / 24 Pass' },
      { label: 'DB Constraints', value: '9 Named Rules' },
      { label: 'Type Safety', value: 'Zero `any`' },
      { label: 'Runtime', value: 'CF Edge D1' },
    ],
    stack: ['TypeScript', 'React 19', 'TanStack Router', 'Hono v4', 'Cloudflare Workers', 'Cloudflare D1', 'Vitest', 'Biome'],
    imageUrl: `${import.meta.env.BASE_URL}projects/shared-bill-splitter.png`,
    liveUrl: 'https://campus-deploy-api.onrender.com/sites/shared-bill-splitter-qe58/',
    githubUrl: 'https://github.com/ragyam-sinha/Shared-Bill-Splitter',
    accentColor: '#f59e0b',
  },
  {
    id: 'chattrix',
    title: 'Chattrix',
    subtitle: 'Serverless Real-Time Messaging with Ably WebSockets',
    year: '2026',
    category: 'realtime-cloud',
    featured: true,
    summary:
      'Serverless real-time chat network combining LinkedIn-style connection requests (`CX-XXXX-XXXX` IDs) with WhatsApp-style messaging pushed under 100ms via Ably WebSockets.',
    problem:
      'Serverless functions (Vercel/Netlify) spin down after each HTTP request and cannot hold persistent WebSocket connections.',
    architecture: [
      'Stateless Express API persists messages to MongoDB Atlas, then publishes events to Ably WebSocket channels',
      'React 19 + Zustand + TanStack Query UI with dark/light themes, emoji picker, soft-deletes, and synced custom contact names',
      'Google OAuth 2.0 with HttpOnly JWT cookies + Cloudinary CDN media optimization',
    ],
    metrics: [
      { label: 'Concurrency', value: '100+ Users' },
      { label: 'Push Latency', value: '< 100ms' },
      { label: 'Availability', value: '99.9% Uptime' },
      { label: 'Auth', value: 'Google OAuth' },
    ],
    stack: ['React 19', 'Zustand', 'TanStack Query', 'Node.js', 'Express', 'MongoDB', 'Ably WebSockets', 'Cloudinary'],
    imageUrl: `${import.meta.env.BASE_URL}projects/chattrix.png`,
    liveUrl: 'https://chatrixxx.vercel.app',
    githubUrl: 'https://github.com/ragyam-sinha/chattrix',
    accentColor: '#38bdf8',
  },
  {
    id: 'green-tech',
    title: 'Green Tech Services',
    subtitle: 'E-Waste Marketplace & ML Resale Valuation Engine',
    year: '2025',
    category: 'ai-rag',
    featured: false,
    summary:
      'Full-stack e-waste marketplace featuring a Python Linear Regression pricing engine to predict hardware resale value backed by React, Redux Toolkit, and Firebase.',
    problem:
      'Consumers and recyclers lack transparent, data-backed pricing estimates for used electronics.',
    architecture: [
      'Linear Regression model trained on hardware attributes and pricing trends to forecast fair resale quotes',
      'React + Redux Toolkit global state with Firebase Authentication and real-time storage',
      'Framer Motion interactive transitions and service booking management flows',
    ],
    metrics: [
      { label: 'ML Model', value: 'Linear Reg' },
      { label: 'State', value: 'Redux Toolkit' },
      { label: 'Backend', value: 'Firebase RTDB' },
      { label: 'Status', value: 'Live on Vercel' },
    ],
    stack: ['React', 'Redux Toolkit', 'Firebase', 'Python', 'Linear Regression', 'Framer Motion'],
    imageUrl: `${import.meta.env.BASE_URL}projects/green-tech.png`,
    liveUrl: 'https://green-tech-services-lake.vercel.app/',
    githubUrl: 'https://github.com/ragyam-sinha/Green-Tech-Services',
    accentColor: '#34d399',
  },
  {
    id: 'checkora',
    title: 'Checkora',
    subtitle: 'Hybrid C++17 / Django Chess AI Platform (Open Source)',
    year: '2026',
    category: 'fullstack-edge',
    featured: false,
    summary:
      'Forked open-source chess engine powered by C++17 Minimax with Alpha-Beta pruning and Django; diagnosed and reported silent Opening Book coordinate crash (#2651).',
    problem:
      'Diagnosing edge-case coordinate mismatches between Python opening book lookups and engine move histories.',
    architecture: [
      'C++17 Minimax + Alpha-Beta pruning search engine with automatic Python 3.12 fallback',
      'Django REST + template gameplay board with legal move validation and live timers',
      'Filed upstream root-cause bug issue #2651 on Checkora/Checkora for move_history KeyError',
    ],
    metrics: [
      { label: 'Engine', value: 'C++17 Alpha-Beta' },
      { label: 'Upstream Issue', value: '#2651 Triaged' },
      { label: 'Test Suite', value: '28 Passing' },
      { label: 'Framework', value: 'Django 6' },
    ],
    stack: ['Python', 'Django', 'C++17', 'Minimax', 'JavaScript'],
    imageUrl: `${import.meta.env.BASE_URL}projects/checkora.png`,
    liveUrl: 'https://checkora.vercel.app',
    githubUrl: 'https://github.com/ragyam-sinha/Checkora',
    accentColor: '#a78bfa',
  },
  {
    id: 'jurmana',
    title: 'OTFPS Jurmana',
    subtitle: 'Traffic Violation Telemetry & Digital Receipt Portal',
    year: '2025',
    category: 'realtime-cloud',
    featured: false,
    summary:
      'Interactive traffic fine management interface with vehicle-number lookup, simulated CCTV AI violation triggers, and instant printable receipt generation.',
    problem:
      'Demonstrating streamlined citizen lookup and transparent digital challan settlement flows.',
    architecture: [
      'Vanilla ES6+ modular client state persisted via browser LocalStorage',
      'Instant vehicle challan lookup without mandatory sign-in plus simulated payment & receipt rendering',
    ],
    metrics: [
      { label: 'Frontend', value: 'ES6+ / CSS3' },
      { label: 'Lookup', value: 'Instant Search' },
      { label: 'Deployment', value: 'Vercel Live' },
      { label: 'Receipts', value: 'Printable PDF' },
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Vercel'],
    imageUrl: `${import.meta.env.BASE_URL}projects/jurmana.png`,
    liveUrl: 'https://jurmana-8558.vercel.app',
    githubUrl: 'https://github.com/ragyam-sinha/jurmana_8558',
    accentColor: '#fb7185',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Core Languages',
    code: 'SYS // 01',
    description: 'High-performance C++ for competitive algorithms alongside strict TypeScript, Python & JavaScript.',
    color: '#22d3ee',
    orbitRadius: 2.3,
    skills: ['C++ (565+ LC)', 'TypeScript', 'Python', 'JavaScript (ES2024)', 'Java', 'SQL'],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML & RAG Systems',
    code: 'NEURAL // 02',
    description: 'Hybrid vector + lexical retrieval, document NLP pipelines, embeddings, and predictive ML models.',
    color: '#818cf8',
    orbitRadius: 2.8,
    skills: ['RAG Pipelines', 'BERT', 'spaCy', 'PyMuPDF', 'Sentence Transformers', 'Gemini API', 'pgvector', 'TF-IDF', 'Linear Regression', 'Pandas & NumPy'],
  },
  {
    id: 'backend-edge',
    title: 'Backend, Edge & APIs',
    code: 'SERVER // 03',
    description: 'Stateless serverless APIs, ACID SQLite transactions, WebSockets, OAuth 2.0, and RBAC security.',
    color: '#10b981',
    orbitRadius: 3.3,
    skills: ['Node.js 22', 'Express.js', 'FastAPI', 'Hono (CF Workers)', 'Ably WebSockets', 'JWT & OAuth 2.0', 'RBAC', 'Zod', 'Vitest & Supertest'],
  },
  {
    id: 'frontend',
    title: 'Frontend & 3D Motion',
    code: 'UI // 04',
    description: 'Fluid reactive interfaces with strict client state management, routing, and hardware-accelerated 3D.',
    color: '#38bdf8',
    orbitRadius: 3.8,
    skills: ['React 18/19', 'Redux Toolkit', 'Zustand', 'TanStack Query', 'TanStack Router', 'Tailwind CSS', 'Three.js / R3F', 'Framer Motion'],
  },
  {
    id: 'databases',
    title: 'Databases & Vector Stores',
    code: 'DATA // 05',
    description: 'Relational integrity with named constraints, WAL-mode SQLite, cloud NoSQL, and HNSW vector indexes.',
    color: '#f59e0b',
    orbitRadius: 4.3,
    skills: ['PostgreSQL', 'Supabase pgvector', 'MongoDB Atlas', 'Cloudflare D1', 'SQLite (WAL)', 'MySQL', 'Firebase RTDB'],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud, Infra & Tooling',
    code: 'INFRA // 06',
    description: 'Automated CI/CD pipelines, containerized workers, reverse proxies, and multi-cloud free-tier ops.',
    color: '#fb7185',
    orbitRadius: 4.8,
    skills: ['Docker', 'GitHub Actions', 'Vercel', 'Render', 'Cloudflare Workers', 'Hugging Face', 'Caddy', 'Cloudinary', 'Git & Postman', 'Power BI'],
  },
];

export const ENGINEERING_DISPATCHES: DispatchItem[] = [
  {
    id: 'post-chattrix-ably',
    type: 'linkedin-post',
    title: 'Why WebSockets Break on Serverless — And How Ably Solved It',
    projectRef: 'Chattrix · Real-Time Architecture',
    date: 'April 2026 · From LinkedIn Draft (`chattrix/linkedin_post.txt`)',
    tags: ['#buildinpublic', '#serverless', '#websockets', '#mern', '#ably'],
    excerpt:
      'I tried deploying a chat app on Netlify. Netlify told me WebSockets don’t work there. So I had to rethink real-time state for ephemeral lambdas...',
    body: [
      'Serverless platforms like Netlify and Vercel run on stateless functions — each function spins up, handles one request, and shuts down. There is no persistent socket.',
      'My first fix was 1-second polling. It worked, but felt embarrassing to ship.',
      'Instead of forcing a serverless backend to hold open WebSockets, my Express API writes to MongoDB Atlas and publishes to Ably. Ably pushes over WebSockets to connected browsers in under 100ms while keeping the backend 100% stateless.',
    ],
    linkUrl: 'https://github.com/ragyam-sinha/chattrix/blob/main/linkedin_post.txt',
    linkLabel: 'Read Original Draft on GitHub',
  },
  {
    id: 'log-atomic-sqlite',
    type: 'architecture-log',
    title: 'Atomic SQLite Compare-and-Set vs. Distributed Redis Mutexes',
    projectRef: 'Shared Bill Splitter · Cloudflare D1',
    date: 'November 2026 · Engineering Decision Log',
    tags: ['Cloudflare D1', 'Idempotency', 'SQLite', 'Zero-Float Money'],
    excerpt:
      'Eliminating double-payments and IEEE-754 rounding drift in household bill splitting using integer cents and SQL conditional updates.',
    body: [
      'All currency lives strictly in whole integer cents (`Math.floor(totalCents / N)` plus deterministic remainder allocation via `order_index`), completely avoiding `0.1 + 0.2` float drift.',
      'Concurrent share settlements execute `UPDATE shares SET paid_at = ?, idempotency_key = ? WHERE id = ? AND paid_at IS NULL` inside SQLite serialized write isolation — guaranteeing `200 OK` for idempotent retries and `409 Conflict` on double-spend races without external Redis locks.',
    ],
    linkUrl: 'https://github.com/ragyam-sinha/Shared-Bill-Splitter#readme',
    linkLabel: 'Explore Architecture README',
  },
  {
    id: 'log-hybrid-rag',
    type: 'architecture-log',
    title: 'Hybrid pgvector + Full-Text RAG for Build Failure Diagnosis',
    projectRef: 'CampusDeploy AI · FastAPI + Supabase',
    date: 'December 2026 · System Architecture',
    tags: ['pgvector', 'FastAPI', 'Hybrid Search', 'SSE Logs'],
    excerpt:
      'Turning raw 500-line ANSI crash logs into root-cause Fix Cards with 768-dim cosine similarity, GIN FTS, and embedded Node KB fallback.',
    body: [
      'Raw student build logs carry huge noise that degrades embedding retrieval. A dedicated log pruner strips ANSI codes and boilerplate before hybrid search.',
      'Queries blend 768-dim HNSW pgvector cosine similarity with PostgreSQL GIN Full-Text Search across 23 curated troubleshooting guides, falling back automatically to an in-process Node KB engine if FastAPI sleeps.',
    ],
    linkUrl: 'https://github.com/ragyam-sinha/campus-deploy#readme',
    linkLabel: 'Inspect CampusDeploy AI',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'tmsl',
    role: 'B.Tech in Computer Science & Engineering',
    organization: 'Techno Main Salt Lake, Kolkata',
    period: '2023 – 2027',
    type: 'education',
    badge: 'WBJEE Rank 6,230',
    highlights: [
      'Pursuing undergraduate CSE curriculum with focus on Algorithms, Operating Systems, DBMS, and AI/ML engineering.',
      'Achieved All India Rank 314 in TCS CodeVita and 1,729 peak LeetCode contest rating alongside 576+ solved DSA problems.',
    ],
  },
  {
    id: 'samarth',
    role: 'Backend Developer',
    organization: 'Samarth — IIC Technical Club',
    period: '2024 – 2025',
    type: 'leadership',
    badge: 'Technical Club',
    highlights: [
      'Architected backend logic and data flow for an online technical examination platform supporting club-run coding & MCQ assessments.',
      'Focused on reliable submission handling, structured schema validation, and seamless assessment state transitions.',
    ],
  },
  {
    id: 'technotkarsh',
    role: 'Tech Team Member',
    organization: 'TechnOTKARSH — Annual College Tech Fest',
    period: '2024 – 2025',
    type: 'leadership',
    badge: 'Tech Operations',
    highlights: [
      'Coordinated technical operations, participant onboarding, and live event troubleshooting with cross-functional student teams.',
      'Supported smooth delivery of competitive coding and tech-driven fest events.',
    ],
  },
  {
    id: 'checkora-oss',
    role: 'Open-Source Bug Triage & Fork Contributor',
    organization: 'Checkora Chess AI Platform',
    period: '2026',
    type: 'contribution',
    badge: 'Issue #2651',
    highlights: [
      'Diagnosed and documented silent AI Opening Book failure (`KeyError` on `move_history` coordinates in `ai_move`) on Checkora/Checkora.',
    ],
  },
  {
    id: 'dav-xii',
    role: 'CBSE Class XII (Senior Secondary)',
    organization: 'DAV Public School, Kathara',
    period: '2023',
    type: 'education',
    badge: 'Class XII',
    highlights: ['Completed Higher Secondary education in Science & Mathematics prior to B.Tech CSE.'],
  },
  {
    id: 'dav-x',
    role: 'CBSE Class X (Secondary)',
    organization: 'DAV Public School, Sawang',
    period: '2021',
    type: 'education',
    badge: 'Class X',
    highlights: ['Completed Secondary education foundation.'],
  },
];

export const MARQUEE_ROW_1 = [
  'REACT 19',
  'THREE.JS / WEBGL',
  'FASTAPI',
  'TYPESCRIPT',
  'SUPABASE PGVECTOR',
  'CLOUDFLARE WORKERS',
  'NODE.JS 22',
  'ABLY WEBSOCKETS',
  'C++ STL',
];

export const MARQUEE_ROW_2 = [
  'RAG PIPELINES',
  'BERT & SPACY',
  'MONGODB ATLAS',
  'POSTGRESQL',
  'DOCKER & RAILPACK',
  'HONO V4',
  'ZUSTAND',
  'TANSTACK QUERY',
  'VITEST TDD',
];
