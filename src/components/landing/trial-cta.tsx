/*
 * The trial offer's shared pieces: the main orange button, the outlined secondary button, the row
 * of checks and the small label above a title. Buttons are 48px tall and full width on phones. The label
 * comes from the language file; the arrow is added here.
 */

import { ArrowRight, Check } from "lucide-react"

import { cn } from "@/lib/utils"

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-torch focus-visible:ring-offset-2"

export const outlinePill = `inline-flex min-h-12 w-full items-center justify-center rounded-full border border-line bg-white px-5 text-base font-medium text-ink transition-colors hover:bg-hairline-soft sm:w-auto sm:px-7 ${ring}`

/** Main button, scrolls to #book. `location` is its name in analytics; `wide` keeps it full width on every screen. */
export function TrialCta({
  label,
  location,
  wide = false,
  className,
}: {
  label: string
  location: string
  wide?: boolean
  className?: string
}) {
  return (
    <div className={cn("text-center", className)}>
      <a
        href="#book"
        data-event="cta_click"
        data-cta={location}
        className={cn(
          "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-torch px-5 py-2 text-base font-medium text-white transition-colors hover:bg-torch-hover",
          !wide && "sm:w-auto sm:px-7",
          ring,
        )}
      >
        {label}
        <ArrowRight aria-hidden="true" className="size-4 shrink-0 rtl:rotate-180" />
      </a>
    </div>
  )
}

export function CheckRow({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-body", className)}>
      {items.map((item) => (
        <li key={item} className="inline-flex items-center gap-1.5">
          <Check aria-hidden="true" className="size-4 shrink-0 text-torch" />
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Small label with an orange dot above a section title, as in the hero. */
export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-body">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-torch" />
      {children}
    </p>
  )
}
