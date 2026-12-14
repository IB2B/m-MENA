import type { BookingDict } from "@/i18n/dictionaries/en"

// Placeholders of the booking calendar, shaped like the real thing so nothing jumps when it arrives:
// - BookingSkeleton: the whole calendar, shown until #book is near the screen and its code has loaded.
// - SlotsSkeleton: the month grid and the times column, shown while the free times load.
// Grey blocks that pulse gently (still with reduced motion).

const block = "animate-pulse rounded-full bg-neutral-100 motion-reduce:animate-none"

/**
 * The three steps above the calendar; `current` is highlighted with an orange line under it.
 * Phones show the one-word labels (`short`, e.g. "Orario · Dati · Conferma") so the row never wraps.
 */
export function StepsHeader({ steps, short, current }: { steps: string[]; short: string[]; current: number }) {
  return (
    // The orange line sits on the bottom border.
    <ol className="flex gap-x-5 border-b border-line text-sm sm:gap-x-6">
      {steps.map((label, i) => (
        <li
          key={label}
          aria-current={i === current ? "step" : undefined}
          className={`relative pb-4 leading-snug ${
            i === current
              ? "font-medium text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-torch"
              : "text-mute"
          }`}
        >
          <span className="tabular-nums">{i + 1}.</span> <span className="sm:hidden">{short[i] ?? label}</span>
          <span className="hidden sm:inline">{label}</span>
        </li>
      ))}
    </ol>
  )
}

export function SlotsSkeleton({ label }: { label: string }) {
  return (
    <div role="status" className="grid gap-8 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-10">
      <span className="sr-only">{label}</span>
      <div aria-hidden="true">
        <div className="flex h-11 items-center justify-between">
          <span className={`${block} h-4 w-32`} />
          <span className="flex gap-1">
            <span className={`${block} size-11`} />
            <span className={`${block} size-11`} />
          </span>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1">
          {Array.from({ length: 35 }, (_, i) => (
            <span key={i} className={`${block} mx-auto aspect-square w-full max-w-11`} />
          ))}
        </div>
      </div>
      <div aria-hidden="true">
        <span className={`${block} block h-4 w-40`} />
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-2">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={`${block} h-11`} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function BookingSkeleton({ t }: { t: BookingDict }) {
  return (
    <div>
      <StepsHeader steps={t.steps} short={t.stepsShort} current={0} />
      <div className="pt-8">
        <div aria-hidden="true" className="flex min-h-11 items-center">
          <span className={`${block} h-4 w-56`} />
        </div>
        <div className="mt-6 min-h-[22rem]">
          <SlotsSkeleton label={t.loading} />
        </div>
      </div>
    </div>
  )
}
