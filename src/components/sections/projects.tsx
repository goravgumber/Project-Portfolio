"use client"

import { useState } from "react"
import Image from "next/image"
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  ExternalLink,
  Info,
} from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { GitHubIcon } from "@/components/ui/icons"
import { projects, type Project } from "@/data/projects"
import { cn } from "@/lib/utils"

function ScreenshotGallery({
  screenshots,
  priority = false,
}: {
  screenshots: NonNullable<Project["screenshots"]>
  priority?: boolean
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = screenshots[activeIndex] ?? screenshots[0]

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-surface">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          priority={priority}
          className="object-cover object-top"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-ink-muted">{current.caption}</p>
        {screenshots.length > 1 && (
          <div className="flex items-center gap-1.5" role="group" aria-label="Project screenshots">
            {screenshots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                aria-pressed={idx === activeIndex}
                aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  idx === activeIndex
                    ? "w-6 bg-accent"
                    : "w-2 bg-border-strong hover:bg-ink-muted"
                )}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-card px-3.5 py-2 text-xs font-medium text-ink hover:border-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
          Source Code
          <ArrowUpRight className="h-3 w-3 text-ink-muted" aria-hidden="true" />
        </a>
      )}

      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md bg-ink px-3.5 py-2 text-xs font-medium text-white hover:bg-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          Live Demo
        </a>
      )}

      {project.download && (
        <a
          href={project.download.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3.5 py-2 text-xs font-medium text-white hover:bg-accent-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          {project.download.label}
        </a>
      )}
    </div>
  )
}

function TechnicalDetailsToggle({ project }: { project: Project }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-t border-border pt-4">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-ink hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm py-1"
      >
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
        {open ? "Hide technical highlights" : "Inspect technical highlights"}
      </button>

      {open && (
        <ul className="mt-3 space-y-2">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
            >
              <span
                className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
        >
          {tag}
        </span>
      ))}
    </div>
  )
}

const reuseAtlasSteps = [
  "01. Requirements",
  "02. Decompose",
  "03. Discover",
  "04. Primary Sources",
  "05. License & Fit",
  "06. Reuse Map",
]

export function Projects() {
  const featured = projects[0]
  const reuseAtlas = projects[1]
  const engineeringPair = projects.slice(2, 4)
  const collaborativePair = projects.slice(4, 6)

  return (
    <section id="projects" className="py-20 sm:py-24 border-b border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="04"
          label="Selected Projects"
          title="Systems and products built"
          subtitle="Focused on local-first retrieval, developer tooling, fault-tolerant async infrastructure, and full-stack collaboration."
        />

        {/* 01 — Featured Project: ResearchLens */}
        <article
          id={`project-${featured.slug}`}
          className="mt-12 rounded-xl border border-border bg-background p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-accent">
                {featured.number}
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                {featured.category}
              </span>
            </div>
            <span className="font-mono text-xs text-ink-secondary">
              {featured.collaboration}
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink mb-2">
                  {featured.title}
                </h3>
                <p className="text-sm font-medium text-accent">
                  {featured.tagline}
                </p>
              </div>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {featured.description}
              </p>

              <div className="rounded-lg border border-border bg-card p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1">
                  Primary Contribution
                </p>
                <p className="text-sm text-ink leading-relaxed">
                  {featured.contribution}
                </p>
              </div>

              <TagList tags={featured.tags} />
              <ProjectLinks project={featured} />
              <TechnicalDetailsToggle project={featured} />
            </div>

            <div className="lg:col-span-7">
              {featured.screenshots && (
                <ScreenshotGallery screenshots={featured.screenshots} priority />
              )}
            </div>
          </div>
        </article>

        {/* 02 — Distinctive AI/Tooling Presentation: ReuseAtlas */}
        <article
          id={`project-${reuseAtlas.slug}`}
          className="mt-8 rounded-xl border border-dark-border bg-dark text-white p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dark-border pb-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-blue-400">
                {reuseAtlas.number}
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                {reuseAtlas.category}
              </span>
            </div>
            <span className="font-mono text-xs text-zinc-400">
              {reuseAtlas.collaboration}
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                  {reuseAtlas.title}
                </h3>
                <p className="font-mono text-sm text-blue-400">
                  &ldquo;{reuseAtlas.tagline}&rdquo;
                </p>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {reuseAtlas.description}
              </p>

              <p className="text-sm text-zinc-400 leading-relaxed">
                <span className="text-zinc-200 font-medium">Engineering focus: </span>
                {reuseAtlas.contribution}
              </p>

              {reuseAtlas.note && (
                <p className="flex items-start gap-2 rounded-md border border-dark-border bg-dark-surface px-3.5 py-2.5 text-xs text-zinc-300">
                  <Info className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{reuseAtlas.note}</span>
                </p>
              )}

              <div className="flex flex-wrap gap-1.5">
                {reuseAtlas.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-dark-border bg-dark-surface px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {reuseAtlas.github && (
                <div className="pt-1">
                  <a
                    href={reuseAtlas.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-xs font-semibold text-ink hover:bg-blue-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    Inspect Skill Repository
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-dark-border bg-dark-surface p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-4">
                  Bounded Read-Only Research Workflow
                </p>
                <ol className="grid grid-cols-2 gap-2.5">
                  {reuseAtlasSteps.map((step) => (
                    <li
                      key={step}
                      className="rounded border border-dark-border bg-dark px-3 py-2.5 font-mono text-xs text-zinc-200"
                    >
                      {step}
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-xs text-zinc-400 leading-relaxed">
                  Output: Implementation reuse map categorizing what to use, integrate, adapt, or build from scratch.
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* 03 & 04 — Engineering Systems: Runnel & BaySignal */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {engineeringPair.map((project) => (
            <article
              key={project.slug}
              id={`project-${project.slug}`}
              className="flex flex-col justify-between rounded-xl border border-border bg-background p-6 sm:p-8"
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-medium text-accent">
                      {project.number}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-ink mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-accent">
                    {project.tagline}
                  </p>
                </div>

                {project.screenshots && (
                  <ScreenshotGallery screenshots={project.screenshots} />
                )}

                <p className="text-sm text-ink-secondary leading-relaxed">
                  {project.description}
                </p>

                <div className="rounded-lg border border-border bg-card p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1">
                    Engineering Focus
                  </p>
                  <p className="text-sm text-ink leading-relaxed">
                    {project.contribution}
                  </p>
                </div>

                {project.disclaimer && (
                  <p className="flex items-start gap-2 rounded-md border border-amber-300/70 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
                    <Info className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{project.disclaimer}</span>
                  </p>
                )}

                <TagList tags={project.tags} />
              </div>

              <div className="mt-6 space-y-4">
                <ProjectLinks project={project} />
                <TechnicalDetailsToggle project={project} />
              </div>
            </article>
          ))}
        </div>

        {/* 05 & 06 — Collaborative Platforms: Creative AI Studio & GTAS */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {collaborativePair.map((project) => (
            <article
              key={project.slug}
              id={`project-${project.slug}`}
              className="flex flex-col justify-between rounded-xl border border-border bg-background p-6 sm:p-8"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-medium text-accent">
                      {project.number}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      {project.category}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {project.collaboration}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-accent font-medium">
                    {project.tagline}
                  </p>
                </div>

                <p className="text-sm text-ink-secondary leading-relaxed">
                  {project.description}
                </p>

                <p className="text-sm text-ink leading-relaxed">
                  <span className="font-medium">Role: </span>
                  {project.contribution}
                </p>

                <TagList tags={project.tags} />
              </div>

              <div className="mt-6 space-y-4">
                <ProjectLinks project={project} />
                <TechnicalDetailsToggle project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
