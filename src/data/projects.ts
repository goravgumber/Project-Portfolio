export interface ProjectScreenshot {
  src: string
  alt: string
  caption: string
}

export interface Project {
  number: string
  slug: string
  title: string
  tagline: string
  category: string
  layout: "featured" | "tooling" | "engineering" | "collaborative"
  collaboration: string
  description: string
  contribution: string
  highlights: string[]
  tags: string[]
  github?: string
  live?: string
  download?: {
    label: string
    href: string
  }
  disclaimer?: string
  note?: string
  screenshots?: ProjectScreenshot[]
}

export const projects: Project[] = [
  {
    number: "01",
    slug: "researchlens",
    title: "ResearchLens",
    tagline: "Local-first desktop research workspace for evidence-linked answers.",
    category: "AI Systems & Desktop Architecture",
    layout: "featured",
    collaboration: "Collaborative Project · Project Lead, Technical Architect & RAG Lead",
    description:
      "A desktop research workspace for organizing academic and technical documents, searching their content, comparing information across sources, and reviewing evidence-backed answers on local CPU without mandatory cloud LLM APIs.",
    contribution:
      "Led overall system architecture and the hybrid retrieval pipeline combining SQLite FTS5, BM25, TF-IDF query expansion, reciprocal-rank fusion, and citation/provenance validation.",
    highlights: [
      "Local-first document research engine with Python & FastAPI backend",
      "Next.js 15 frontend packaged inside an Electron desktop application",
      "SQLite FTS5 full-text indexing with BM25 retrieval and TF-IDF query expansion",
      "Reciprocal-rank fusion and evidence-grounded extractive answer generation",
      "Citation and provenance validation with optional Ollama and cloud integrations",
      "Runs locally on CPU without requiring external cloud LLM APIs",
      "Validated with 473 passing backend/engine tests, 34 frontend tests, and a strict-offline network test",
    ],
    tags: [
      "Python",
      "FastAPI",
      "Next.js 15",
      "Electron",
      "SQLite FTS5",
      "BM25",
      "Hybrid RAG",
    ],
    github: "https://github.com/ResearchLens-Lab/ResearchAssistant",
    download: {
      label: "Desktop Release (v0.1.0-alpha.2)",
      href: "https://github.com/ResearchLens-Lab/ResearchAssistant/releases/latest",
    },
    screenshots: [
      {
        src: "/projects/researchlens/research-desk-qa.png",
        alt: "ResearchLens desktop Q&A workspace showing multi-source synthesis and citations",
        caption: "Research Desk Q&A with evidence-linked citations",
      },
      {
        src: "/projects/researchlens/evidence-inspector.png",
        alt: "ResearchLens evidence and citation inspector panel verifying source passages",
        caption: "Citation & provenance inspector",
      },
      {
        src: "/projects/researchlens/research-library.png",
        alt: "ResearchLens local document library view",
        caption: "Local-first document library",
      },
    ],
  },
  {
    number: "02",
    slug: "reuse-atlas",
    title: "ReuseAtlas",
    tagline: "Don't build it twice.",
    category: "AI Coding Agent Tooling",
    layout: "tooling",
    collaboration: "Open-Source Project · Creator & Maintainer",
    description:
      "An open-source, research-first Agent Skill that guides coding agents to discover existing software, inspect primary sources, compare capabilities and licenses, and map what can be reused before building a substantial project.",
    contribution:
      "Designed the bounded, read-only research workflow and portable Agent Skills specification producing source-backed implementation reuse maps with compatibility gap analysis.",
    highlights: [
      "Portable Agent Skills format (SKILL.md) using host-supplied search and read tools",
      "Structured capability decomposition and candidate project discovery",
      "Primary-source inspection with feature, architecture, and license comparison",
      "Outputs implementation reuse maps detailing compatibility gaps and remaining work",
      "Released v1.0.0 under the MIT license with bounded read-only research workflow",
    ],
    note: "Codex CLI compatibility tested with documented limitations in evals; Claude Code activation remains unverified.",
    tags: [
      "Agent Skills",
      "AI Tooling",
      "Open Source",
      "License Analysis",
      "Architecture Mapping",
    ],
    github: "https://github.com/goravgumber/reuse-atlas",
  },
  {
    number: "03",
    slug: "runnel",
    title: "Runnel",
    tagline: "Recovery inbox for asynchronous work.",
    category: "Backend Reliability & Queue Systems",
    layout: "engineering",
    collaboration: "Individual Project · Full-Stack & Backend Systems",
    description:
      "A recovery inbox for background tasks and outbound webhooks with execution lifecycle tracking, chronological attempt history, structured error diagnostics, and authenticated real-time updates.",
    contribution:
      "Engineered reliable retry and recovery mechanics with payload-hash idempotency, atomic state transitions, Redis-backed distributed locking, webhook SSRF safeguards, and 125 backend tests across 25 suites.",
    highlights: [
      "Node.js & Express.js API backed by MongoDB, Redis, and BullMQ queues",
      "Bounded retries, payload-hash idempotency, and atomic state transitions",
      "Redis-backed distributed locking and webhook SSRF safeguards",
      "Authenticated real-time execution updates via Socket.IO",
      "Containerized with Docker and Nginx; verified with 125 backend tests across 25 suites",
    ],
    tags: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "Docker",
      "Nginx",
    ],
    github: "https://github.com/goravgumber/Runnel",
    live: "https://runnel-frontend.onrender.com/",
    screenshots: [
      {
        src: "/projects/runnel/dashboard-desktop.png",
        alt: "Runnel execution overview dashboard and metrics",
        caption: "Execution overview & recovery metrics",
      },
      {
        src: "/projects/runnel/execution-details-attempts.png",
        alt: "Runnel chronological attempt history and structured error diagnostics drawer",
        caption: "Chronological attempt timeline & diagnostics",
      },
    ],
  },
  {
    number: "04",
    slug: "baysignal",
    title: "BaySignal",
    tagline: "Smart parking operations platform.",
    category: "Real-Time Operations & Event Pipelines",
    layout: "engineering",
    collaboration: "Individual Project · Full-Stack & Real-Time Backend",
    description:
      "A smart parking operations prototype featuring live facility maps, reservation lifecycles, device health monitoring, and real-time parking-bay state updates.",
    contribution:
      "Built the event-driven ingestion and reservation backend with facility-scoped RBAC, transaction-safe reservation conflict protection, MQTT-to-Socket.IO fan-out, and signed device ingestion requests.",
    highlights: [
      "React frontend with Node.js, Express.js, PostgreSQL, and Prisma",
      "Real-time event pipeline bridging MQTT ingestion and Socket.IO updates",
      "Facility-scoped roles and permissions with transaction-safe reservation updates",
      "Conflict protection and cryptographically signed device ingestion requests",
    ],
    disclaimer:
      "IoT and device activity in the prototype uses an explicit simulator recorded as simulation evidence, not live real-world parking sensors.",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "MQTT",
      "Socket.IO",
    ],
    github: "https://github.com/goravgumber/BaySignal",
    live: "https://smartpark-client.onrender.com/",
  },
  {
    number: "05",
    slug: "creative-ai-studio",
    title: "Creative AI Studio",
    tagline: "AI-powered content creation, design studio, and social management platform.",
    category: "Full-Stack Collaborative SaaS",
    layout: "collaborative",
    collaboration: "Collaborative Project · Backend & Full-Stack Contributor",
    description:
      "A multi-feature AI platform combining GPT-4 content generation, a template-based design studio, social media scheduling, performance analytics, and real-time collaboration.",
    contribution:
      "Contributed across the Next.js 14 / TypeScript frontend and Express.js / MongoDB backend, implementing real-time Socket.IO workflows, analytics views, and Dockerized service setup.",
    highlights: [
      "AI content generation using GPT-4 alongside a template-driven design studio",
      "Social media scheduling, management, and Recharts performance analytics",
      "Real-time collaboration powered by Socket.IO",
      "Next.js 14, React 18, TypeScript, and Tailwind CSS frontend with Express.js & MongoDB backend",
      "Containerized local and multi-service orchestration via Docker and Docker Compose",
    ],
    tags: [
      "Next.js 14",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Docker",
    ],
    github: "https://github.com/Creativeai-Studio-team/Creative-AI-Studio",
  },
  {
    number: "06",
    slug: "gtas",
    title: "GTAS — Gather Theory And Skills",
    tagline:
      "The developer growth platform that turns learning into proof. One platform. Real skills. Verified progress.",
    category: "Full-Stack Web Platform",
    layout: "collaborative",
    collaboration: "Collaborative Team Project · AI For Bharat Team Bhartiya",
    description:
      "A unified developer growth platform integrating structured learning paths, an in-browser coding IDE, community Q&A, and verified proof-of-work portfolios.",
    contribution:
      "Collaborated within Team Bhartiya (10 commits) on the full-stack TypeScript architecture using Next.js 14, Express.js, Prisma, and PostgreSQL.",
    highlights: [
      "Structured learning paths combining video, documentation, and practice",
      "In-browser IDE supporting multi-language code execution and real-time feedback",
      "Community Q&A with accepted answers, XP/streak tracking, and verified proof-of-work links",
      "Full-stack TypeScript architecture with Next.js 14, Express.js, Prisma, and PostgreSQL",
    ],
    tags: ["Next.js 14", "Express.js", "Prisma", "PostgreSQL", "TypeScript"],
    github: "https://github.com/AI-For-Bharat-Team-Bhartiya/bharatiya-dev-ai-platform",
  },
]
