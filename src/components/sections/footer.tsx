import { personalInfo } from "@/data/info"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-dark-border bg-dark text-zinc-400 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <p>
          &copy; {year} {personalInfo.name}.
        </p>
        <p className="font-mono text-zinc-500">
          {personalInfo.positioning}
        </p>
      </div>
    </footer>
  )
}
