import { SectionHeader } from "@/components/ui/section-header"
import { skillCategories } from "@/data/tech-stack"

export function TechStack() {
  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="02"
          label="Technical Skills"
          title="Core engineering stack"
          subtitle="Technologies and fundamentals applied across production backend services, full-stack products, and AI retrieval systems."
        />

        <div className="mt-12 divide-y divide-border border-t border-b border-border">
          {skillCategories.map((category, idx) => (
            <div
              key={category.id}
              className="py-6 grid gap-4 md:grid-cols-12 md:items-baseline"
            >
              <div className="md:col-span-4 flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-base font-semibold text-ink">
                  {category.title}
                </h3>
              </div>

              <ul className="md:col-span-8 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium text-ink-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
