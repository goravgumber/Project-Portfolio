import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  number: string
  label: string
  title: string
  subtitle?: string
  dark?: boolean
  className?: string
}

export function SectionHeader({
  number,
  label,
  title,
  subtitle,
  dark = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("border-b pb-8", dark ? "border-dark-border" : "border-border", className)}>
      <div className="flex items-center gap-3 mb-4">
        <span
          className={cn(
            "font-mono text-xs tracking-wider uppercase",
            dark ? "text-blue-400" : "text-accent"
          )}
        >
          {number}
        </span>
        <span
          className={cn(
            "h-px w-6",
            dark ? "bg-dark-border" : "bg-border-strong"
          )}
          aria-hidden="true"
        />
        <span
          className={cn(
            "font-mono text-xs tracking-wider uppercase",
            dark ? "text-zinc-400" : "text-ink-muted"
          )}
        >
          {label}
        </span>
      </div>
      <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
        <h2
          className={cn(
            "font-display text-3xl sm:text-4xl font-bold tracking-tight lg:col-span-7",
            dark ? "text-white" : "text-ink"
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              "text-base leading-relaxed lg:col-span-5",
              dark ? "text-zinc-300" : "text-ink-secondary"
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
