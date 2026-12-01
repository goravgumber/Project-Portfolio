# Gorav Gumber — Engineering Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

Live site: [https://project-portfolio-gorav.vercel.app/](https://project-portfolio-gorav.vercel.app/)

## Sections

- **Hero** — Positioning, summary headline, primary links, and an engineering snapshot.
- **01 / About** — Engineering focus across backend APIs, data reliability, retrieval systems, and full-stack delivery.
- **02 / Technical Skills** — Categorized stack across Languages, CS Fundamentals, Frontend, Backend, Databases & ORM, AI & Retrieval, Infrastructure & Deployment, and Developer Tools.
- **03 / Experience** — Full Stack Developer Intern at **Gharpayy** and Software Development Intern at **Infotact Solutions**.
- **04 / Selected Projects** — Multi-layout showcase featuring:
  1. **ResearchLens** — Offline-first desktop research workspace (Project Lead, Technical Architect & RAG Lead)
  2. **ReuseAtlas** — Portable, read-only Agent Skill for implementation reuse mapping
  3. **Runnel** — Recovery inbox for asynchronous work and webhooks
  4. **BaySignal** — Smart parking operations prototype
  5. **Creative AI Studio** — Collaborative AI content, design, and analytics platform
  6. **GTAS — Gather Theory And Skills** — Collaborative developer growth platform
- **05 / Education & Achievements** — B.Tech CSE at Government Engineering College, Ajmer, verified achievements, and certifications.
- **06 / Contact** — Direct `mailto:` link and verified developer profiles.

## Technology Stack

- **Framework:** Next.js 16.2.6 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React + custom SVG icons
- **Fonts:** Plus Jakarta Sans, Inter, JetBrains Mono (`next/font/google`)
- **Deployment:** Vercel

## SEO & Accessibility

- Canonical URL, Open Graph (`public/og.svg`), and Twitter card metadata
- `Person` JSON-LD structured data, `/sitemap.xml`, and `/robots.txt`
- Skip-to-content link, semantic landmarks, keyboard-accessible mobile menu, and `prefers-reduced-motion` support

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build & Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```
