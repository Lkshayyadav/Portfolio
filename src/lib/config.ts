import { socialsData } from "@/data/socials"
import { aboutData } from "@/data/about"
import {
  HERO_BIO,
  ABOUT_BIO,
  CLOSING_BIO,
  HERO_TITLE,
  BANNER_QUOTE,
  CTA_QUOTE,
  CTA_QUOTE_AUTHOR,
  CTA_TEXT,
  CTA_URL,
  CTA_PRE_TEXT,
} from "@/data/bio"

// ─── Profile / Site Identity ──────────────────────────────────────────────────

export const PERSONAL = {
  bio: HERO_BIO,
  name: "Lakshay Yadav",
  birthDate: "2005-12-13",
  formattedBirthDate: "Dec 13, 2005",
  get age() {
    const birth = new Date(this.birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  },
  title: "Full-Stack Developer • Applied AI & Mobile Engineer",
  location: "Alwar, Rajasthan, India",
  email: "lakshayyadav1010@gmail.com",
  phone: "+91 8824605971",
  heroTitle: HERO_TITLE,
  heroBio: HERO_BIO,
  aboutBio: ABOUT_BIO,
  closingBio: CLOSING_BIO,
  bannerQuote: BANNER_QUOTE,
  ctaQuote: CTA_QUOTE,
  ctaQuoteAuthor: CTA_QUOTE_AUTHOR,
  ctaText: CTA_TEXT,
  ctaUrl: CTA_URL,
  ctaPreText: CTA_PRE_TEXT,
  metaDescription:
    "Portfolio of Lakshay Yadav — Full-Stack, Applied AI & React Native Developer, and Open Source Contributor (18+ merged PRs). Building production-grade web, mobile, and LLM-powered applications.",
  domain: "https://lakshayyadav.dev",
  githubUsername: "Lkshayyadav",
  profileImage: "/assets/images/profile/profile.jpg",
  bannerImage: "/assets/images/profile/banner.jpg",
  aboutImage: "/assets/images/profile/about-me.jpg",
  resumePath: "/assets/resume/Lakshay_Yadav_Resume.pdf",
  resumeDownloadName: "Lakshay_Yadav_Resume.pdf",
  ogImage: "/assets/images/profile/og-image.png",
}

// ─── Social Links ─────────────────────────────────────────────────────────────

export const SOCIALS = socialsData

// ─── Typing Words (hero subtitle animation) ────────────────────────────────────

export const TYPING_WORDS = [
  "Full-Stack & Mobile Engineer",
  "Applied AI & LLM Engineer",
  "React Native & Next.js Architect",
  "Open Source Contributor (18+ PRs)",
]

// ─── Tech Stack Marquee ───────────────────────────────────────────────────────

export const TECH_STACK = [
  // Mobile & Frontend
  { name: "React Native", category: "mobile", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" },
  { name: "Expo", category: "mobile", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/expo/expo-original.svg" },
  { name: "React.js", category: "framework", icon: "/tech-icons/react.svg" },
  { name: "Next.js", category: "framework", icon: "/tech-icons/nextjs.svg" },
  { name: "Tailwind CSS", category: "framework", icon: "/tech-icons/tailwind.svg" },
  { name: "Redux Toolkit", category: "framework", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/redux/redux-original.svg" },

  // Languages
  { name: "TypeScript", category: "language", icon: "/tech-icons/typescript.svg" },
  { name: "JavaScript", category: "language", icon: "/tech-icons/javascript.svg" },
  { name: "Python", category: "language", icon: "/tech-icons/python.svg" },
  { name: "C++", category: "language", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/cplusplus/cplusplus-original.svg" },
  { name: "HTML5", category: "frontend", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" },
  { name: "CSS3", category: "frontend", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" },

  // AI & Voice
  { name: "Google Gemini API", category: "ai", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/google/google-original.svg" },
  { name: "ElevenLabs", category: "ai", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg" },
  { name: "Sarvam AI", category: "ai", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/google/google-original.svg" },

  // Backend & Real-time
  { name: "Node.js", category: "framework", icon: "/tech-icons/nodejs.svg" },
  { name: "Express.js", category: "framework", icon: "/tech-icons/express.svg" },
  { name: "Fastify", category: "framework", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/fastify/fastify-original.svg" },
  { name: "GraphQL", category: "backend", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/graphql/graphql-plain.svg" },
  { name: "WebSockets", category: "concept", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/socketio/socketio-original.svg" },
  { name: "REST APIs", category: "backend", icon: "/tech-icons/fastapi.svg" },

  // Databases & Headless
  { name: "PostgreSQL", category: "database", icon: "/tech-icons/postgresql.svg" },
  { name: "MongoDB", category: "database", icon: "/tech-icons/mongodb.svg" },
  { name: "Supabase", category: "database", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/supabase/supabase-original.svg" },
  { name: "Strapi CMS", category: "backend", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/strapi/strapi-original.svg" },
  { name: "Prisma ORM", category: "framework", icon: "/tech-icons/prisma.svg" },
  { name: "Redis", category: "database", icon: "/tech-icons/redis.svg" },

  // Production Tools & Infra
  { name: "PostHog", category: "tool", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postman/postman-original.svg" },
  { name: "Metabase", category: "tool", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg" },
  { name: "OneSignal", category: "tool", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/socketio/socketio-original.svg" },
  { name: "Docker", category: "tool", icon: "/tech-icons/docker.svg" },
  { name: "GitHub Actions", category: "tool", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/githubactions/githubactions-original.svg" },
  { name: "Git", category: "tool", icon: "/tech-icons/Git.svg" },
  { name: "GitHub", category: "tool", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg" },
  { name: "Postman", category: "tool", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postman/postman-original.svg" },
  { name: "Vercel", category: "tool", icon: "/tech-icons/vercel.svg" },
  { name: "Render", category: "tool", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/render/render-original.svg" },
]

// ─── About Section ────────────────────────────────────────────────────────────

export const ABOUT = aboutData

// ─── Experience ───────────────────────────────────────────────────────────────

export interface ExperienceItem {
  company: string
  position: string
  duration: string
  description: string
  achievements?: string[]
  href?: string
  logoUrl?: string
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Validd",
    position: "Full Stack & React Native Developer Intern",
    duration: "Jun 2026 – Nov 2026",
    description:
      "Engineered production features across React Native (Expo) mobile, Next.js web, and internal CRM portals for a live fintech platform, integrating AI voice-search, LLM pipelines, and real-time analytics.",
    achievements: [
      "Developed React Native (Expo) mobile and Next.js web features using TypeScript and Supabase across live user and admin applications.",
      "Integrated OneSignal push notifications and deep-link navigation to power notification-driven user journeys between admin and mobile apps.",
      "Built voice-search workflows using ElevenLabs and Sarvam AI alongside LLM-powered chatbot query pipelines in Node.js and Express.js.",
      "Implemented PostHog event tracking, Metabase BI dashboards, and Strapi headless CMS while shipping secure JWT/RBAC REST APIs across 5+ Git repositories via CI/CD.",
    ],
    logoUrl: "/assets/images/experience/validd.png",
  },
  {
    company: "Open Source Software Contributions",
    position: "Contributor — 18 Merged PRs across 10+ Production Repositories",
    duration: "GitHub",
    description:
      "Contributed TypeScript, Node.js/Express, React/Next.js, and React Native (Expo) fixes, API security hardening, and automated test coverage across 10+ active open-source repositories.",
    achievements: [
      "Shipped TypeScript/Node.js backend fixes in Divinity-Labs/Lens, adding strict data-source filtering and stale-price fallbacks across pricing pipelines.",
      "Hardened REST API security and input validation across Node.js/Express services (Konfirm-xyz, GateDelay, Agrocylo-Global): password re-authentication, JWT/OAuth token verification, and fail-closed env checks.",
      "Built TypeScript SDK utilities, schema validation, and wildcard event filtering (stellarlens, Agora-Events) alongside React/Next.js form and API validation.",
      "Refactored React Native (Expo) UI components (veil) to support dynamic light and dark themes across mobile modal sheets.",
    ],
    href: "https://github.com/Lkshayyadav",
  },
  {
    company: "Prodigy InfoTech",
    position: "Web Development Intern",
    duration: "Jul 2025 – Aug 2025",
    description: "Built 4+ responsive web applications using React.js, JavaScript (ES6+), HTML5, and CSS3.",
    achievements: [
      "Built 4+ responsive web applications using React.js, JavaScript (ES6+), HTML5, and CSS3.",
      "Integrated third-party REST APIs with asynchronous data handling, loading skeletons, and graceful error handling.",
    ],
    href: "https://www.linkedin.com/company/prodigy-infotech/",
    logoUrl: "/assets/images/experience/prodigy.png",
  },
]

// ─── Projects ─────────────────────────────────────────────────────────────────

export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  liveLink?: string
  githubLink?: string
  image: string
  screenshots?: string[]
  tags: string[]
  features?: string[]
  date?: string
  status?: string
}

export const PROJECTS: Project[] = [
  {
    id: "elevate-ai",
    title: "ElevateAI — AI-Powered Interview Preparation Platform",
    description:
      "Built an AI-powered interview preparation platform integrating Google Gemini API to generate tailored interview questions and structured candidate feedback.",
    longDescription:
      "ElevateAI leverages Google Gemini API alongside a Node.js, Express.js, and MongoDB backend with JWT authentication to generate role-specific technical interview questions, analyze responses, and deliver structured feedback tracks.",
    liveLink: "https://elevate-ai-zeta.vercel.app/",
    githubLink: "https://github.com/Lkshayyadav/ElevateAI",
    image: "/assets/projects/elevate-ai/dashboard.png",
    screenshots: ["/assets/projects/elevate-ai/dashboard.png"],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Google Gemini API"],
    date: "2026",
    status: "Completed",
    features: [
      "AI-driven interview question generation via Google Gemini API",
      "Structured feedback & targeted technical review tracks",
      "Express.js & MongoDB REST APIs for interview workflows",
      "Secure JWT authentication & user session management",
    ],
  },
  {
    id: "cex",
    title: "CEX — Centralized Crypto Exchange (Web & Mobile App)",
    description:
      "Full-stack centralized cryptocurrency exchange with a React web client and React Native mobile application, featuring real-time matching engine, live order books, and portfolio tracking.",
    longDescription: `CEX is an institutional-grade cryptocurrency exchange ecosystem consisting of an in-memory matching engine, a Next.js web trading terminal, and a React Native mobile application.
Features dual-stream real-time market feeds (Binance Spot WebSocket stream for 10 global assets + internal low-latency matching engine WebSocket), 8-timeframe TradingView interactive charts, zero-slippage instant swaps, and atomic ledger persistence with PostgreSQL and Redis.`,
    liveLink: "https://cex-frontend-gamma.vercel.app/",
    githubLink: "https://github.com/Lkshayyadav/CEX",
    image: "/assets/projects/cex/dashboard.png",
    screenshots: ["/assets/projects/cex/dashboard.png"],
    tags: ["React Native", "Expo", "React", "TypeScript", "Node.js", "Express.js", "Redis", "PostgreSQL", "WebSockets"],
    date: "2026",
    status: "Completed",
    features: [
      "In-memory FIFO order matching engine (<0.4ms latency)",
      "React Native mobile app with batched 500ms WebSocket stream",
      "Interactive 8-timeframe TradingView area charts",
      "Real-time bid/ask depth orderbook and candlestick charts",
      "Instant zero-slippage swap between USDT, BTC, ETH, and SOL",
      "Atomic balance locking and PostgreSQL ledger persistence",
    ],
  },
  {
    id: "job-tracker",
    title: "JobTrack — Career Search & Application Tracker",
    description:
      "Full-stack SaaS job application tracker extended into a React Native mobile application with Kanban workflows, analytics, search, filtering, and personalized dashboards.",
    longDescription:
      "JobTrack empowers developers and job seekers to organize their career pipeline across Web and Mobile with shared REST APIs, JWT authentication, push notifications, interview reminders, Kanban board management, and platform analytics.",
    liveLink: "https://job-tracker-eight-neon.vercel.app/",
    githubLink: "https://github.com/Lkshayyadav/JOB-TRACKER",
    image: "/assets/projects/job-tracker/dashboard.png",
    screenshots: ["/assets/projects/job-tracker/dashboard.png"],
    tags: ["Next.js", "React Native", "Expo", "TypeScript", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    date: "2026",
    status: "Completed",
    features: [
      "Cross-platform Web and React Native mobile application",
      "Kanban workflow & pipeline stage management",
      "Platform application analytics & response rate insights",
      "Push notifications & deep linking for interview reminders",
      "JWT authentication & synchronized cloud database",
    ],
  },
  {
    id: "second-brain",
    title: "Brainly — Second Brain Workspace",
    description:
      "A premium modern SaaS workspace to store YouTube videos, GitHub repos, Twitter threads, & PDFs in one unified hub.",
    longDescription:
      "Brainly is a premium, modern SaaS workspace built for productivity. Safely store resources, articles, notes, and media to retrieve them instantly with live website snapshots, Notion-style tags, and collapsible custom collections.",
    liveLink: "https://second-brain-hazel-nu.vercel.app/",
    githubLink: "https://github.com/Lkshayyadav/Second-brain",
    image: "/assets/projects/brainly/dashboard.png",
    screenshots: ["/assets/projects/brainly/dashboard.png"],
    tags: ["TypeScript", "React", "Node.js", "Express.js", "PostgreSQL", "Tailwind CSS"],
    date: "2026",
    status: "Completed",
    features: [
      "Store YouTube, GitHub, Twitter & PDFs in one hub",
      "Keep notes and documents organized with Notion-style tags",
      "Instant visual previews with live website snapshots",
      "Estimate reading time automatically & search across collections",
    ],
  },
  {
    id: "github-watcher",
    title: "RepoChecker — GitHub Repository Checker",
    description:
      "Paste any GitHub URL and get instant, beautiful insights powered by GitHub API, Gemini AI, and Portia AI.",
    longDescription:
      "RepoChecker connects via GitHub REST/GraphQL APIs and LLM analysis engines to parse stars, activity, contributors, README highlights, and intelligent code recommendations in real-time.",
    liveLink: "https://github.com/Lkshayyadav/GitHubWatcher",
    githubLink: "https://github.com/Lkshayyadav/GitHubWatcher",
    image: "/assets/projects/repo-checker/dashboard.png",
    screenshots: ["/assets/projects/repo-checker/dashboard.png"],
    tags: ["Node.js", "TypeScript", "GitHub API", "Gemini AI", "Portia AI", "Chart.js", "Tailwind"],
    date: "2026",
    status: "Completed",
    features: [
      "Live Repo Insights & metrics visualization",
      "Gemini AI code highlights & quality analysis",
      "Portia AI security & architecture review",
      "Multi-repository comparison mode",
    ],
  },
  {
    id: "portfolio",
    title: "Developer Portfolio — Interactive Workspace",
    description:
      "A modern, interactive developer portfolio built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and custom UI components.",
    longDescription:
      "A high-performance personal portfolio website featuring interactive dot grid canvas background, custom sound FX, GitHub activity calendar, dark mode, interactive command palette, and bio configuration engine.",
    liveLink: "https://lakshayyadav.dev",
    githubLink: "https://github.com/Lkshayyadav/Portfolio",
    image: "/assets/projects/portfolio/dashboard.png",
    screenshots: ["/assets/projects/portfolio/dashboard.png"],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React"],
    date: "2026",
    status: "Completed",
    features: [
      "Interactive dot-grid background canvas",
      "Custom Web Audio sound FX engine",
      "Real-time GitHub contribution activity calendar",
      "Configurable command palette modal",
      "Dark mode theme switcher",
    ],
  },
]

// ─── Thoughts / FAQs ──────────────────────────────────────────────────────────

export interface Thought {
  id: string
  question: string
  answer: string
}

export const THOUGHTS: Thought[] = [
  {
    id: "building-in-public",
    question: "Why I Build in Public",
    answer: `Building in public keeps me accountable and forces clarity.

When I document what I am working on, I think more carefully about my decisions.
When I share progress, I get feedback faster.
When I admit what broke, I learn what actually went wrong.`,
  },
  {
    id: "ai-as-tool",
    question: "How I Use AI as a Tool, Not a Crutch",
    answer: `AI is not my replacement — it is my force multiplier.

I use AI for exploring approaches, writing boilerplate, and stress-testing ideas.
If I cannot explain a piece of code in simple words, it does not go into production.`,
  },
]

// ─── Spotify / Music Player ───────────────────────────────────────────────────

export const MUSIC = {
  enabled: false,
  trackUrl: "https://open.spotify.com/",
  albumArt: "/assets/images/music/album-art.jpg",
  songName: "Song Name",
  artists: "Artist Name",
  audioSrc: "",
}

// ─── Sound Effects ────────────────────────────────────────────────────────────

export const SOUNDS_ENABLED = false

// ─── Footer ───────────────────────────────────────────────────────────────────

export const FOOTER = {
  credit: "Made with ♡ by Lakshay Yadav",
  year: "2026",
}

export const PROFILE = PERSONAL;
