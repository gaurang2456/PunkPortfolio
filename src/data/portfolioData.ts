import codeGraphImg from '../assets/images/codegraph_illustration.svg';
import dailyPlanetImg from '../assets/images/daily_planet_sketch_1795847909009.jpg';
import heroKryptonPunkImg from '../assets/images/hero_krypton_punk_1795847902215.jpg';
import jimmyOlsenImg from '../assets/images/jimmy_olsen_sketch_1795847906088.jpg';
import metropolisGlobeImg from '../assets/images/metropolis_globe_watermark.svg';
import perryWhiteImg from '../assets/images/perry_white_sketch_1795847906090.jpg';
import snipImg from '../assets/images/snip_illustration.svg';
import voyagerImg from '../assets/images/voyager_illustration.svg';

export type ProjectCategory = 'all' | 'ai' | 'fullstack';

export interface ProjectItem {
  id: string;
  title: string;
  kicker: string;
  kickerTone: 'primary' | 'secondary';
  categories: ('ai' | 'fullstack')[];
  description: string;
  architectureHighlights: string[];
  tags: string[];
  imageUrl: string;
  imageAlt: string;
  liveUrl: string;
  githubUrl: string;
}

export interface ExperiencePrLink {
  label: string;
  url: string;
}

export interface ExperienceItem {
  id: string;
  cohort: string;
  cohortTone: 'accent' | 'primary' | 'secondary';
  company: string;
  role: string;
  focus: string;
  prLinks: ExperiencePrLink[];
  bulletTone: 'primary' | 'secondary';
  bullets: string[];
}

export interface ArsenalCard {
  id: string;
  title: string;
  titleTone: 'primary' | 'secondary';
  items: string;
}

export const PORTFOLIO_IMAGES = {
  metropolisGlobe: metropolisGlobeImg,
  heroKryptonPunk: heroKryptonPunkImg,
  codeGraph: codeGraphImg,
  voyager: voyagerImg,
  snip: snipImg,
  jimmyOlsen: jimmyOlsenImg,
  dailyPlanet: dailyPlanetImg,
  perryWhite: perryWhiteImg,
} as const;

export const CONTACT_INFO = {
  email: 'gaurang24kishore@gmail.com',
  phone: '+91-7451012551',
  phoneHref: 'tel:+917451012551',
  githubUrl: 'https://github.com/gaurang2456',
  linkedinUrl: 'https://www.linkedin.com/in/gaurang-kishore-967514330/',
  leetcodeUrl: 'https://leetcode.com/u/Gaurang2456/',
};

export const MARQUEE_ITEMS = [
  'CODEGRAPH AST INTELLIGENCE //',
  'VOYAGER AI TRAVEL //',
  'SNIP REDIS PLATFORM //',
  '0SEC LABS (YC F26) //',
  'LUCEBOX (YC W27) //',
  'ROWBOAT (YC S24) //',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'codegraph',
    title: 'CodeGraph',
    kicker: 'Repository Intelligence',
    kickerTone: 'secondary',
    categories: ['ai'],
    description:
      'Constructs AST-based code graphs from GitHub repos or ZIPs with semantic vector search and interactive architecture visualization.',
    architectureHighlights: [
      'Parses TypeScript and multi-file repositories into abstract syntax tree (AST) dependency nodes and symbol call edges.',
      'Indexes code chunks with vector embeddings for fast semantic code search alongside graph traversal.',
      'Renders interactive force-directed architecture maps for exploring blast radius and module coupling.',
    ],
    tags: ['TypeScript', 'AST Analysis', 'Embeddings'],
    imageUrl: PORTFOLIO_IMAGES.codeGraph,
    imageAlt: 'Illustration of CodeGraph AST repository dependency graph',
    liveUrl: 'https://codegraph-agent.vercel.app/',
    githubUrl: 'https://github.com/gaurang2456/Codegraph',
  },
  {
    id: 'voyager',
    title: 'Voyager',
    kicker: 'AI Travel Planning',
    kickerTone: 'primary',
    categories: ['ai', 'fullstack'],
    description:
      'Layered Spring Boot 3 & JWT backend orchestrating Gemini AI, Google Maps, and OpenWeather APIs for map-first itineraries.',
    architectureHighlights: [
      'Spring Boot 3 REST API secured with stateless JWT authentication and layered service/repository boundaries.',
      'Combines Gemini AI structured itinerary synthesis with Google Maps geocoding/places and live OpenWeather forecasts.',
      'React + TypeScript map-first workspace keeping route legs, weather advisories, and saved stops synchronized.',
    ],
    tags: ['Spring Boot 3', 'React + TS', 'Gemini API'],
    imageUrl: PORTFOLIO_IMAGES.voyager,
    imageAlt: 'Illustration of Voyager AI-powered travel route map',
    liveUrl: 'https://voyager-expedition.vercel.app/',
    githubUrl: 'https://github.com/gaurang2456/Voyager',
  },
  {
    id: 'snip',
    title: 'SNIP',
    kicker: 'URL Management Platform',
    kickerTone: 'secondary',
    categories: ['fullstack'],
    description:
      'Custom aliases, ZXing QR generation, expiry lifecycles, and Redis hot-path caching decoupling redirect throughput from MySQL.',
    architectureHighlights: [
      'Cache-aside Redis hot path serves high-frequency short-link redirects without hitting persistent MySQL storage.',
      'Supports custom slug aliases, deterministic expiration lifecycles, and instant ZXing QR code generation.',
      'Containerized with Docker for reproducible Spring Boot 3 + Redis + MySQL local and cloud deployments.',
    ],
    tags: ['Spring Boot 3', 'Redis', 'Docker'],
    imageUrl: PORTFOLIO_IMAGES.snip,
    imageAlt: 'Illustration of SNIP Redis-cached URL management platform',
    liveUrl: 'https://snip-short.vercel.app/',
    githubUrl: 'https://github.com/gaurang2456/SNIP',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: '0sec-labs',
    cohort: 'YC F26',
    cohortTone: 'accent',
    company: '0sec Labs',
    role: 'Open Source Contributor',
    focus: 'Concurrency & Lifecycle',
    prLinks: [
      { label: 'PR #235', url: 'https://github.com/0sec-labs/0security/pull/235' },
    ],
    bulletTone: 'secondary',
    bullets: [
      'Fixed a cancellation race where queued subagent tasks could still be dispatched after session cancellation.',
      'Updated concurrent task handling to halt undispatched work, preserve completed results, and release unused leases.',
      'Added test coverage for pre-schedule cancellation, mid-execution cancellation, and lease cleanup.',
    ],
  },
  {
    id: 'lucebox',
    cohort: 'YC W27',
    cohortTone: 'primary',
    company: 'Lucebox',
    role: 'Open Source Contributor',
    focus: 'Inference Caching',
    prLinks: [
      { label: 'PR #942', url: 'https://github.com/Luce-Org/lucebox/pull/942' },
    ],
    bulletTone: 'primary',
    bullets: [
      'Resolved Qwen4Exp prefix caching failing under concurrent workloads when snapshot budget was insufficient.',
      'Implemented dynamic minimum checkpoint sizing, budget validation, and safe cache disabling when storage is unavailable.',
      'Added unit tests covering snapshot budget boundaries, concurrent clamping, and cache disablement.',
    ],
  },
  {
    id: 'rowboat',
    cohort: 'YC S24',
    cohortTone: 'secondary',
    company: 'Rowboat',
    role: 'Open Source Contributor',
    focus: 'Distributed Sync',
    prLinks: [
      { label: 'PR #1156', url: 'https://github.com/rowboatlabs/rowboat/pull/1156' },
    ],
    bulletTone: 'secondary',
    bullets: [
      'Improved Outlook & Microsoft Graph rate-limit handling for background sync via shared Retry-After cooldowns.',
      'Added exponential backoff for unspecified throttling and coordinated cooldowns across mail, calendar, and contacts.',
      'Built comprehensive Outlook sync and rate-limit test suites verifying retry behavior and cooldown recovery.',
    ],
  },
  {
    id: 'runanywhere-ai',
    cohort: 'YC W26',
    cohortTone: 'accent',
    company: 'RunAnywhere AI',
    role: 'Open Source Contributor',
    focus: 'C++ ABI & Memory Safety',
    prLinks: [
      { label: 'PR #1288', url: 'https://github.com/RunanywhereAI/runanywhere-sdks/pull/1288' },
      { label: 'PR #1563', url: 'https://github.com/RunanywhereAI/runanywhere-sdks/pull/1563' },
      { label: 'PR #1566', url: 'https://github.com/RunanywhereAI/runanywhere-sdks/pull/1566' },
    ],
    bulletTone: 'primary',
    bullets: [
      'PR #1288: Fixed memory leaks in rac_lora_entry_from_proto() by safely freeing partially allocated LoRA fields when protobuf-to-C ABI conversion fails.',
      'PR #1563: Enabled memory-allocation failure injection tests for shared Linux builds, extending LoRA failure-path coverage beyond static builds.',
      'PR #1566: Introduced a reusable CMake helper to unify memory-interposition conditions across LoRA and non-LLM lifecycle tests, extending failure-injection coverage to shared Linux builds.',
    ],
  },
  {
    id: 'fluentd',
    cohort: 'CNCF',
    cohortTone: 'primary',
    company: 'Fluentd',
    role: 'Open Source Contributor',
    focus: 'TLS & Socket Cleanup',
    prLinks: [
      { label: 'PR #5825', url: 'https://github.com/fluent/fluentd/pull/5825' },
    ],
    bulletTone: 'secondary',
    bullets: [
      'Fixed a TCP socket file-descriptor leak during TLS setup, handshake, and certificate verification failures, ensuring proper socket cleanup while preserving the original exception.',
      'Added regression tests covering TLS initialization, handshake, certificate verification, cleanup errors, and successful connections.',
    ],
  },
];

export const ARSENAL_CARDS: ArsenalCard[] = [
  {
    id: 'languages',
    title: 'Languages',
    titleTone: 'primary',
    items: 'Java, TypeScript, JS, Python, SQL, C++',
  },
  {
    id: 'backend',
    title: 'Backend',
    titleTone: 'secondary',
    items: 'Spring Boot, Security, PostgreSQL, Redis, MySQL',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    titleTone: 'primary',
    items: 'React, Tailwind, Zustand, TanStack Query',
  },
  {
    id: 'ai-infra',
    title: 'AI & Infra',
    titleTone: 'secondary',
    items: 'RAG, Embeddings, AST, Gemini, Docker',
  },
];
