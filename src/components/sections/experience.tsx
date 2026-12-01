import { SectionHeader } from "@/components/ui/section-header"
import { experiences } from "@/data/experience"

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="03"
          label="Experience"
          title="Production engineering experience"
          subtitle="Building and maintaining backend services, APIs, and full-stack workflows in team environments."
        />

        <div className="mt-12 space-y-10">
          {experiences.map((exp) => (
            <article
              key={`${exp.company}-${exp.duration}`}
              className="grid gap-6 lg:grid-cols-12 border-t border-border pt-8 first:border-t-0 first:pt-0"
            >
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-2.5">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {exp.company}
                  </h3>
                  {exp.current && (
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium text-ink-secondary">
                  {exp.role}
                </p>
                <p className="font-mono text-xs text-ink-muted">
                  {exp.location} · {exp.duration}
                </p>
              </div>

              <div className="lg:col-span-8 space-y-5">
                <ul className="space-y-2.5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-ink-secondary leading-relaxed"
                    >
                      <span
                        className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-card px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
