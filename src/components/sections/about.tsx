import { SectionHeader } from "@/components/ui/section-header"
import { personalInfo } from "@/data/info"

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="01"
          label="About"
          title="Engineering approach"
          subtitle="Practical backend architecture, full-stack product execution, and retrieval-based AI systems."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug">
              {personalInfo.about.lead}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {personalInfo.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base text-ink-secondary leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-6 grid gap-6 sm:grid-cols-2">
              {personalInfo.about.focusAreas.map((area) => (
                <div
                  key={area.label}
                  className="border-t border-border pt-4"
                >
                  <h3 className="text-sm font-semibold text-ink mb-1.5">
                    {area.label}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {area.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
