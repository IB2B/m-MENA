"use client"

import { useEffect, useMemo, useState } from "react"
import { ChevronLeft, ChevronRight, ExternalLink, Globe, RotateCw } from "lucide-react"

import { SlotsSkeleton } from "@/components/booking/booking-skeleton"
import { BookingLink } from "@/components/landing/booking-link"
import { fmt } from "@/i18n/config"
import type { BookingDict } from "@/i18n/dictionaries/en"
import type { BookingDebug, BookingErrorCode } from "@/lib/booking"
import { cn } from "@/lib/utils"

import { allTimeZones, clockKey, dayKey, formatDay, formatTime, keyToDate, timeZoneLabel } from "./time"

export type SlotsState =
  | { status: "loading" }
  | { status: "error"; code: BookingErrorCode; debug?: BookingDebug }
  | { status: "ready"; slots: string[] }

type Props = {
  t: BookingDict
  /** Intl locale for dates and times, e.g. "en-GB". */
  intl: string
  timeZone: string
  onTimeZoneChange: (tz: string) => void
  state: SlotsState
  onRetry: () => void
  onPick: (slot: string) => void
  /** Shown above the calendar, e.g. "that time was just taken". */
  notice?: string
}

type Month = { year: number; month: number } // month: 0-11

function addMonths({ year, month }: Month, n: number): Month {
  const d = new Date(Date.UTC(year, month + n, 1))
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() }
}
const monthOf = (key: string): Month => ({ year: Number(key.slice(0, 4)), month: Number(key.slice(5, 7)) - 1 })
const monthIndex = (m: Month) => m.year * 12 + m.month

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
const pill = `inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors ${ring}`

// Step 1: a month calendar (days with free times are clickable), then the free times of the chosen day.
// Clicking a time goes straight to the details form.
export function SlotPicker({ t, intl, timeZone, onTimeZoneChange, state, onRetry, onPick, notice }: Props) {
  const [editingTz, setEditingTz] = useState(false)
  // The current time, updated every minute so times grey out as soon as they pass.
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 60_000)
    return () => window.clearInterval(id)
  }, [])

  // Future free slots grouped by day in the visitor's timezone.
  const byDay = useMemo(() => {
    const map = new Map<string, string[]>()
    if (state.status !== "ready" || !timeZone) return map
    for (const slot of state.slots) {
      if (Date.parse(slot) <= now) continue
      const key = dayKey(slot, timeZone)
      map.set(key, [...(map.get(key) ?? []), slot])
    }
    return map
  }, [state, timeZone, now])

  // Every time of day the calendar offers ("09:00", "09:30"…), taken from all free slots.
  // A day shows all of them; those without a free slot that day are booked or past, so they show disabled.
  const grid = useMemo(() => {
    const labels = new Map<string, string>()
    if (state.status !== "ready" || !timeZone) return labels
    for (const slot of state.slots) {
      const key = clockKey(slot, timeZone)
      if (!labels.has(key)) labels.set(key, formatTime(slot, timeZone, intl))
    }
    return new Map([...labels].sort(([a], [b]) => a.localeCompare(b)))
  }, [state, timeZone, intl])

  const days = [...byDay.keys()].sort()
  const firstDay = days[0]
  const lastDay = days[days.length - 1]

  const [pickedDay, setPickedDay] = useState<string | null>(null)
  const [shownMonth, setShownMonth] = useState<Month | null>(null)
  // Fall back to the first day with free times (also after a timezone change).
  const selectedDay = pickedDay && byDay.has(pickedDay) ? pickedDay : (firstDay ?? null)
  const month = shownMonth ?? (selectedDay ? monthOf(selectedDay) : monthOf(dayKey(now, timeZone || "UTC")))

  const canPrev = firstDay ? monthIndex(month) > monthIndex(monthOf(firstDay)) : false
  const canNext = lastDay ? monthIndex(month) < monthIndex(monthOf(lastDay)) : false

  const weekdays = useMemo(() => {
    const f = new Intl.DateTimeFormat(intl, { timeZone: "UTC", weekday: "short" })
    // 2024-01-01 is a Monday: weeks start on Monday.
    return Array.from({ length: 7 }, (_, i) => f.format(new Date(Date.UTC(2024, 0, 1 + i, 12))))
  }, [intl])

  const cells = useMemo(() => {
    const first = new Date(Date.UTC(month.year, month.month, 1))
    const lead = (first.getUTCDay() + 6) % 7 // Monday = 0
    const count = new Date(Date.UTC(month.year, month.month + 1, 0)).getUTCDate()
    const out: (string | null)[] = Array.from({ length: lead }, () => null)
    for (let d = 1; d <= count; d++) {
      out.push(`${month.year}-${String(month.month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`)
    }
    return out
  }, [month])

  const monthTitle = new Intl.DateTimeFormat(intl, { timeZone: "UTC", month: "long", year: "numeric" }).format(
    new Date(Date.UTC(month.year, month.month, 1, 12))
  )
  const today = dayKey(now, timeZone || "UTC")
  // The selected day's full grid: a free slot, or null when that time is taken or past.
  const freeByClock = new Map((selectedDay ? (byDay.get(selectedDay) ?? []) : []).map((s) => [clockKey(s, timeZone), s]))
  const times = selectedDay ? [...grid].map(([key, label]) => ({ key, label, slot: freeByClock.get(key) ?? null })) : []

  return (
    <div>
      {/* Timezone */}
      <div className="flex min-h-11 flex-wrap items-center gap-x-2 gap-y-1 text-sm text-body">
        <Globe className="size-4 shrink-0 text-mute" aria-hidden="true" />
        {!timeZone ? null : editingTz ? (
          <label className="flex min-w-0 flex-1 items-center gap-2">
            <span className="sr-only">{t.timezoneLabel}</span>
            <select
              autoFocus
              value={timeZone}
              onChange={(e) => {
                onTimeZoneChange(e.target.value)
                setEditingTz(false)
              }}
              onBlur={() => setEditingTz(false)}
              className="h-11 w-full max-w-sm min-w-0 rounded-xl border border-line bg-white px-3 text-base text-ink outline-none focus-visible:border-torch focus-visible:ring-3 focus-visible:ring-torch/20 md:text-sm"
            >
              {allTimeZones(timeZone).map((tz) => (
                <option key={tz} value={tz}>
                  {tz.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <>
            <span>
              {t.timesShownIn} <span className="font-medium text-ink">{timeZoneLabel(timeZone, intl)}</span>
            </span>
            <button
              type="button"
              onClick={() => setEditingTz(true)}
              className={`inline-flex min-h-11 cursor-pointer items-center rounded-md px-1 font-medium text-ink underline underline-offset-4 hover:text-torch-deep ${ring}`}
            >
              {t.changeTimezone}
            </button>
          </>
        )}
      </div>

      {notice ? (
        <p role="alert" className="mt-4 rounded-xl bg-cream px-4 py-3 text-sm font-medium text-ink">
          {notice}
        </p>
      ) : null}

      <div className="mt-6 min-h-[22rem]">
        {state.status === "loading" || !timeZone ? (
          <SlotsSkeleton label={t.loading} />
        ) : state.status === "error" ? (
          // Couldn't load the times (or online booking is off): retry, or book on the TORCH site.
          <div role="alert" className="flex flex-col items-start gap-4 py-10">
            <p className="max-w-[46ch] text-base leading-relaxed text-ink">
              {state.code === "unavailable" || state.code === "rate_limited" ? t.errors[state.code] : t.loadError}
            </p>
            {/* Development only (the API sends no debug in production): the exact reason, e.g. missing_config. */}
            {process.env.NODE_ENV === "development" && state.debug ? <DevReason debug={state.debug} /> : null}
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
              <button
                type="button"
                onClick={onRetry}
                className={`${pill} cursor-pointer border border-line bg-white text-ink hover:bg-hairline-soft`}
              >
                <RotateCw className="size-4" aria-hidden="true" />
                {t.retry}
              </button>
              <BookingLink
                href={t.bookingPageUrl}
                target="_blank"
                rel="noopener"
                data-event="cta_click"
                data-cta="book-fallback"
                className={`${pill} bg-torch text-white hover:bg-torch-hover`}
              >
                {t.openBookingPage}
                <ExternalLink className="size-4" aria-hidden="true" />
                <span className="sr-only"> {t.newTab}</span>
              </BookingLink>
            </div>
          </div>
        ) : days.length === 0 ? (
          <p className="py-10 text-base leading-relaxed text-body">{t.noSlots}</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-10">
            {/* Month calendar */}
            <div>
              <div className="flex items-center justify-between">
                <p className="text-base font-medium text-ink capitalize">{monthTitle}</p>
                <div className="flex gap-1">
                  <button
                    type="button"
                    disabled={!canPrev}
                    onClick={() => setShownMonth(addMonths(month, -1))}
                    aria-label={t.prevMonth}
                    className={`grid size-11 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-hairline-soft disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent ${ring}`}
                  >
                    <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={!canNext}
                    onClick={() => setShownMonth(addMonths(month, 1))}
                    aria-label={t.nextMonth}
                    className={`grid size-11 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-hairline-soft disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent ${ring}`}
                  >
                    <ChevronRight className="size-5 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-7 gap-1 text-center" aria-label={monthTitle} role="group">
                {weekdays.map((w) => (
                  <span key={w} aria-hidden="true" className="pb-1 text-xs text-mute">
                    {w}
                  </span>
                ))}
                {cells.map((key, i) => {
                  if (!key) return <span key={`empty-${i}`} aria-hidden="true" />
                  const free = byDay.has(key)
                  const selected = key === selectedDay
                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={!free}
                      aria-pressed={free ? selected : undefined}
                      aria-label={formatDay(key, intl)}
                      onClick={() => setPickedDay(key)}
                      className={cn(
                        "relative mx-auto flex aspect-square w-full max-w-11 items-center justify-center rounded-full text-sm tabular-nums transition-colors",
                        ring,
                        free ? "cursor-pointer font-medium" : "text-mute/50",
                        free && !selected && "bg-torch/10 text-ink hover:bg-torch/20",
                        selected && "bg-ink text-white",
                        key === today && !selected && "ring-1 ring-ink/20"
                      )}
                    >
                      {keyToDate(key).getUTCDate()}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Free times of the selected day */}
            <div>
              <p className="text-sm font-medium text-ink">
                {selectedDay ? fmt(t.timesOn, { date: formatDay(selectedDay, intl) }) : t.pickDay}
              </p>
              <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-2">
                {times.map(({ key, label, slot }) => (
                  <li key={key}>
                    <button
                      type="button"
                      disabled={!slot}
                      onClick={() => slot && onPick(slot)}
                      aria-label={slot ? label : `${label} · ${t.unavailable}`}
                      className={cn(
                        "h-11 w-full rounded-full border text-sm font-medium tabular-nums transition-colors",
                        ring,
                        slot
                          ? "cursor-pointer border-line bg-white text-ink hover:border-ink hover:bg-ink hover:text-white"
                          : "cursor-not-allowed border-transparent bg-neutral-100 text-mute/60 line-through"
                      )}
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/** "missing_config: GHL_PRIVATE_TOKEN, GHL_CALENDAR_ID" or "upstream_401 (GET /calendars/:id/free-slots): Invalid JWT". */
export function devReason(debug: BookingDebug): string {
  const where = debug.endpoint ? ` (${debug.endpoint})` : ""
  const why = debug.missing?.length ? debug.missing.join(", ") + " not set in .env.local" : (debug.message ?? "")
  return `${debug.code}${where}${why ? `: ${why}` : ""}`
}

/** Development only: why the times didn't load, under the visitor-facing message. */
function DevReason({ debug }: { debug: BookingDebug }) {
  return (
    <p className="max-w-full rounded-lg border border-dashed border-line px-3 py-2 font-mono text-xs leading-relaxed break-words text-body">
      dev · {devReason(debug)}
    </p>
  )
}
