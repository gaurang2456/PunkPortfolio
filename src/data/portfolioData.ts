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

export interface ExperienceItem {
  id: string;
  cohort: string;
  cohortTone: 'accent' | 'primary' | 'secondary';
  company: string;
  role: string;
  focus: string;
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
  metropolisGlobe:
    'https://lh3.googleusercontent.com/aida/ALJJyrC5I59It4CZ8a02tqaFxkuotlN8upb6fB5CZ7BJCw_NhUrntKzun9nJU9PNl15GcYqLQY8DIcc8SHtKhJhd5pdohQouGq3kh_zsDb7AByalXHPszXaqjfrHCNZJzhxVjg2v6wWIF9AApF6C8jTinZ6dYRXd83NPdsejW25eI7nTrt9tX7Ga_VE_eD2Kqz9NYTjr_YYHKngTFhORVXHYQBg04V1LKGY25Pis5cNpdI4Qm8ZTRrLsDL9WL7tIKchv6Vqr8w',
  heroKryptonPunk:
    'https://lh3.googleusercontent.com/aida/ALJJyrBJiK4iX3JanPbKPksvmeSxpIBsCLKP2kFZJ9GKHGSO3ROVoK4-QFSX4McZtUPFS3KxHRNEJeCnNk61eN9TpfBGuyMi_vqzHL0LN1-QRdrDMJ-VMHzCz7wIMQB8NXKzNp5Xc-IGjcgsvBIW7NXQVACzi02cPjWHci6huzcOKzH7cNVSy9mlTYVIRnyb4v8961nfiHtE2ihBBpmlcIMTkUAw5DihyiRpqxMR_RU52wHYaibOr5NHLe4fmxgLsQ',
  supermanKrypto:
    'https://lh3.googleusercontent.com/aida/ALJJyrC9MEkQFUiJLyDd4Erf13uvrlB9zmd2uHpf33Co-tocaT7HM6QpJfqMbnohYUOkeGXBeHLZO4GkTEDNtGajRUqzU5LBId3o4nU6vQyHPHu_Sl0Wws1sCtISscUYz46oxpbK071J-tELGqf8JRT_a_TbXEItdFTe0CSvX47dnsQJ2buEbJin2A3WqEMgjLcZkowCSzI7ySooWyXdbAK_pAiCKfNCudepmIhZxfDskAGVpEck5JmLr-uOzRXgUX2B3h1z',
  supergirlSketch:
    'https://lh3.googleusercontent.com/aida/ALJJyrCJ946sGVAfTStGONyTIv2gusrEHLhtwwl3la7eXm4TR4M56WBOn_HqXL_MTvRx91oIztCaGjTVBZEPRAuwErxBQssKf_IPk6Ay2U_NkGa4rBWJlpLABCrpEjM6rWruVnXkTTFxIdthK6kCffeXvf3pxwgbrsT-DL5kAAIWTJW90gKpVeOBmEIJA2sLkxrIuypoZgqe0XUbeSINBDzbZT2AaR6bVlCG8-N8yiWp-e7J_RQ4jw8ZEICZbrVEjrhq',
  codeGraph:
    'https://lh3.googleusercontent.com/aida/ALJJyrAu1ysLhon-2J1Q3csughLaoVY0F5YoNVR4EesrKmpWhwnvJ0m5ldIWHjYqKI-Vy7bRjOCfQ5iZwTfODTY7t0-_mqWF2Kk-FwbAFkpvr9JGmJqD1UT-vJlP5QF_Y3I9knj6UUzYGCFZeM-tYrVG7L8mMwYQuJbHvXUnm3wANtwmiDESQ-_hG_4APhyCqLQDRS3eYaBzQEcQSktea5olj4312OeGB3loLTBas4e16LytREZjabFyfEOuc2dB',
  voyager:
    'https://lh3.googleusercontent.com/aida/ALJJyrB5pJRQ9qPeD-saIXZ87dNjqgQgpPfMxyEGpSVcBr7huV3MysMTV_EzKnXqVOXDWGII9Bm4hsvZ3386WBosXiZof-hBBoSyQORJMbDR2XTmoySPu8CGzgY1UM-FPtQCuSijEA_3fTgPydid3peU6ofnArnAipiAHVLFReQGRwob6posLNQWLersEVD5_QH5-w7VmTsoSxfLqUVtvK_LiguiOqq9YkjYIMvXO5tf60Eo7ZHUxW7b15KQHME',
  snip:
    'https://lh3.googleusercontent.com/aida/ALJJyrCqYZg9A7vP3M2GS5Bu4UzKWFotVBiTX1uyZza85CQHQ-moK8l9UZOJ_lYliGNWRF4CG-S63U7-99h2Elk89EtESysNPF5Dj2QKoh31ZTSKkwJtJtHL06CkOigxZh_y9dutLfQuvIXMORlBGCVUrQLqeAcy6r8eNuv3wyG-fWY3QM2Ct8QcxnI9Dc_VjniTpmLLDSmS2fW2MQJ2IWE8LGzmSOH067B6SxIyGE10YvBpj1gZOCLo6g',
  jimmyOlsen:
    'https://lh3.googleusercontent.com/aida/ALJJyrCh5RifEBgBzKKsFpPmEkyEQLyImPtxziY1CTpUxmNmvpK8xvZdL17X8xRq4L2B4HzNT1CZs9waBv5CINAr2olcmLtZRl37GWpW-YZpHnt7yk6qwolodEhwG94lv1gVqFJeWQ0dxbl87zyhCyndm_ez3cLjwW6_lBY7xPyhLKzGiUWeOW_6ZH7Wcx1x7dtyux93va7-GsSEOJmchHc9HdCTrvBdxQYQ6QSLdto56InD0g8l7HqzKE2W6LLR1Q',
  dailyPlanet:
    'https://lh3.googleusercontent.com/aida/ALJJyrDzNXsx-cGo8Lp0BF_z4Dp97b9VaVhOveuxqWcVpScUHysRFMg--0186G0fSRPQmu1v48b8VmnqMiz7SCV1i_HZs2ZwvS8Sy9ijPPi2IUcmJaZ1_mN7yRNXJbhHqDYFPnxr0ygmszZ1aTIuOtmobhlk2XrXt-q8aNQKmgK0xjv1oYCx2Snys86bSi3m3_--Nhvi6MpkF07R3B96-jyLLtxeJtonyrocd9MnSiSWbf10aTziV_2riskHARSR_GrF',
  perryWhite:
    'https://lh3.googleusercontent.com/aida/ALJJyrBevauU7tB4w3vXVOBajlOphbLwdXEnKMtzmwgw1QCnOeHCN9OURbUmVTKisDkAkire5tkLAbc3juuXzs6zwvbzLRbv_p1Eah_-8jWT3ZxOhCQZ1fHIXt1u93u_FrQqM4Np6VdXVGXqUUQbBuaJmVzOAx7_wlS441yJvB92v7HWO-cW7jVOYUjxWRBLb5-LIg0vhVuAhyp0Z-IT0rEcJKc-OZWrBtlswNR27MZRGEvMyGtADNkeFg6iSe_m27w',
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
    liveUrl: 'https://code-graph-ivory.vercel.app/',
    githubUrl: 'https://github.com/gaurang2456/CodeGraph',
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
    liveUrl: 'https://voyager-3pd4.vercel.app/',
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
    liveUrl: 'https://snip-delta-two.vercel.app/',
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
    bulletTone: 'secondary',
    bullets: [
      'Improved Outlook & Microsoft Graph rate-limit handling for background sync via shared Retry-After cooldowns.',
      'Added exponential backoff for unspecified throttling and coordinated cooldowns across mail, calendar, and contacts.',
      'Built comprehensive Outlook sync and rate-limit test suites verifying retry behavior and cooldown recovery.',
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
