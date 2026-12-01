import { ArrowUpRight, FileText, Mail } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { personalInfo } from "@/data/info"

const profiles = [
  {
    label: "GitHub",
    handle: "@goravgumber",
    href: personalInfo.github,
  },
  {
    label: "LinkedIn",
    handle: "gorav-gumber-9319a2342",
    href: personalInfo.linkedin,
  },
  {
    label: "LeetCode",
    handle: "gorav_gumber",
    href: personalInfo.leetcode,
  },
  {
    label: "GeeksforGeeks",
    handle: "goravgumber",
    href: personalInfo.gfg,
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24 bg-dark text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="06"
          label="Contact"
          title="Get in touch"
          subtitle="Available for software engineering discussions, backend and full-stack collaborations, and technical inquiries."
          dark
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-base text-zinc-300 leading-relaxed max-w-lg">
              The fastest way to reach me is by email. You can also explore my
              repositories, coding profiles, or download a copy of my resume.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {personalInfo.email}
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-dark-border bg-dark-surface px-4 py-3 text-sm font-medium text-zinc-200 hover:border-zinc-500 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <FileText className="h-4 w-4 text-blue-400" aria-hidden="true" />
                Resume (PDF)
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="divide-y divide-dark-border border-t border-b border-dark-border">
              {profiles.map((profile) => (
                <a
                  key={profile.label}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 transition-colors hover:bg-dark-surface/60 px-2 -mx-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <div>
                    <p className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">
                      {profile.label}
                    </p>
                    <p className="font-mono text-xs text-zinc-400">
                      {profile.handle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-zinc-500 group-hover:text-blue-400 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
