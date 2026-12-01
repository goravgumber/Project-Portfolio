import { ArrowDownRight, ArrowUpRight, FileText, Mail } from "lucide-react"
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons"
import { personalInfo } from "@/data/info"

export function Hero() {
  return (
    <section className="relative border-b border-border bg-editorial-grid">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs sm:text-sm tracking-wide text-accent mb-5">
              {personalInfo.positioning}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-ink leading-[1.08] mb-6">
              {personalInfo.headline}
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl mb-9">
              {personalInfo.supportingText}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-medium text-white hover:bg-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Explore Selected Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-card px-4 py-3 text-sm font-medium text-ink hover:border-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                Resume
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3.5 py-3 text-sm font-medium text-ink-secondary hover:text-ink hover:border-border-strong transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">GitHub</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3.5 py-3 text-sm font-medium text-ink-secondary hover:text-ink hover:border-border-strong transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send email"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3.5 py-3 text-sm font-medium text-ink-secondary hover:text-ink hover:border-border-strong transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Email</span>
              </a>
            </div>
          </div>

          <aside
            aria-label="Engineering summary"
            className="lg:col-span-4 rounded-lg border border-border bg-card p-6"
          >
            <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Snapshot
              </span>
              <span className="font-mono text-xs text-accent">2026</span>
            </div>

            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1">
                  Current Role
                </dt>
                <dd className="font-medium text-ink">
                  Full Stack Developer Intern · Gharpayy
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1">
                  Education
                </dt>
                <dd className="text-ink-secondary">
                  B.Tech CSE, GEC Ajmer (CGPA 8.86/10)
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1">
                  Core Stack
                </dt>
                <dd className="text-ink-secondary">
                  Node.js, Fastify, Express, FastAPI, Next.js, PostgreSQL, MongoDB, Redis
                </dd>
              </div>
              <div className="pt-2 border-t border-border">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2">
                  Featured Work
                </dt>
                <dd className="space-y-1.5">
                  <a
                    href="#project-researchlens"
                    className="group flex items-center justify-between text-xs font-medium text-ink hover:text-accent transition-colors"
                  >
                    <span>01 — ResearchLens</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted group-hover:text-accent" aria-hidden="true" />
                  </a>
                  <a
                    href="#project-reuse-atlas"
                    className="group flex items-center justify-between text-xs font-medium text-ink hover:text-accent transition-colors"
                  >
                    <span>02 — ReuseAtlas</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted group-hover:text-accent" aria-hidden="true" />
                  </a>
                  <a
                    href="#project-runnel"
                    className="group flex items-center justify-between text-xs font-medium text-ink hover:text-accent transition-colors"
                  >
                    <span>03 — Runnel</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted group-hover:text-accent" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
