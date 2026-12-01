import { SectionHeader } from "@/components/ui/section-header"
import { achievements, certifications, education } from "@/data/education"

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="05"
          label="Education & Achievements"
          title="Academic background & milestones"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-accent mb-3">
                Undergraduate Degree
              </p>
              <h3 className="font-display text-xl font-bold text-ink mb-2">
                {education.institution}
              </h3>
              <p className="text-sm sm:text-base font-medium text-ink-secondary mb-4">
                {education.degree}
              </p>
              <dl className="grid grid-cols-2 gap-4 border-t border-border pt-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1">
                    Duration
                  </dt>
                  <dd className="text-ink font-medium">{education.duration}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1">
                    CGPA
                  </dt>
                  <dd className="text-ink font-semibold">{education.cgpa}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 rounded-xl border border-border bg-card p-6 sm:p-8">
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-3">
                Certifications
              </h3>
              <ul className="space-y-2 text-sm text-ink">
                {certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                      aria-hidden="true"
                    />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-4">
              Verified Achievements
            </h3>
            <ol className="divide-y divide-border border-t border-b border-border">
              {achievements.map((item, idx) => (
                <li
                  key={item}
                  className="py-4 flex items-baseline gap-4 text-sm sm:text-base text-ink-secondary"
                >
                  <span className="font-mono text-xs text-accent shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-ink">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
