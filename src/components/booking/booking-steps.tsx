"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { DirectionProvider } from "@base-ui/react/direction-provider"
import { CalendarPlus, Check } from "lucide-react"

import { StepsHeader } from "@/components/booking/booking-skeleton"
import { dirOf, fmt, intlLocale } from "@/i18n/config"
import type { BookingDict } from "@/i18n/dictionaries/en"
import type { BookingInput, BookingLang, BookingResponse, SlotsResponse } from "@/lib/booking"
import { track } from "@/lib/track"

import { DetailsForm, emptyDetails, fullPhone, type DetailsValues } from "./details-form"
import { downloadIcs } from "./ics"
import { SlotPicker, devReason, type SlotsState } from "./slot-picker"
import { browserTimeZone, formatLongDate, formatTime, timeZoneLabel } from "./time"

type Step = "time" | "details" | "done"
type Booked = { start: string; end: string }

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
const outlinePill = `inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-medium text-ink transition-colors hover:bg-hairline-soft ${ring}`

// The whole booking: pick a time → details → confirmation. Slots and bookings go through our own API
// routes (/api/booking/slots, /api/booking), which talk to GoHighLevel on the server. Loaded by
// BookingFlow (booking-flow.tsx) once #book is near the screen.
export default function BookingSteps({ t, lang }: { t: BookingDict; lang: BookingLang }) {
  const intl = intlLocale[lang]
  const [step, setStep] = useState<Step>("time")
  // Empty until the browser tells us its timezone (it is unknown during server rendering).
  const [timeZone, setTimeZone] = useState("")
  const [slots, setSlots] = useState<SlotsState>({ status: "loading" })
  const [slot, setSlot] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | undefined>()
  const [details, setDetails] = useState<DetailsValues>(() => emptyDetails(lang))
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState<string | undefined>()
  const [serverFields, setServerFields] = useState<Extract<BookingResponse, { ok: false }>["fields"]>()
  const [booked, setBooked] = useState<Booked | null>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)

  // `quiet`: refresh in the background, without the loading state (keeps the current times on errors).
  const loadSlots = useCallback(async (tz: string, quiet = false) => {
    if (!quiet) setSlots({ status: "loading" })
    try {
      const res = await fetch(`/api/booking/slots?timezone=${encodeURIComponent(tz)}`, { cache: "no-store" })
      const data = (await res.json()) as SlotsResponse
      if (data.ok) setSlots({ status: "ready", slots: data.slots })
      else if (!quiet) setSlots({ status: "error", code: data.code, debug: data.debug })
    } catch {
      if (!quiet) setSlots({ status: "error", code: "failed" })
    }
  }, [])

  // The browser's timezone is only known on the client, so the first load starts here.
  useEffect(() => {
    const tz = browserTimeZone()
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the browser timezone once on mount
    setTimeZone(tz)
    void loadSlots(tz)
  }, [loadSlots])

  // While the visitor is choosing, keep availability fresh (every 2 minutes and when they come back
  // to the tab), so times someone else just booked turn grey instead of failing later.
  useEffect(() => {
    if (step !== "time" || !timeZone) return
    const refresh = () => {
      if (document.visibilityState === "visible") void loadSlots(timeZone, true)
    }
    const id = window.setInterval(refresh, 120_000)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      window.clearInterval(id)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [step, timeZone, loadSlots])

  function goTo(next: Step) {
    setStep(next)
    // Keep the step in view on phones; on the confirmation, move focus to its title for screen readers.
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      if (next === "done") doneRef.current?.focus({ preventScroll: true })
    })
  }

  function toInput(values: DetailsValues): BookingInput {
    return {
      firstName: values.firstName,
      lastName: values.lastName,
      company: values.company,
      email: values.email,
      // Only the country code typed so far counts as empty, so the form says "required".
      phone: values.phoneLocal.trim() ? fullPhone(values) : "",
      message: values.message,
      consent: values.consent,
      slot: slot ?? "",
      timezone: timeZone,
      lang,
      website: values.website,
    }
  }

  async function submit(input: BookingInput) {
    setSubmitting(true)
    setServerError(undefined)
    setServerFields(undefined)
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      })
      const data = (await res.json()) as BookingResponse
      if (data.ok) {
        setBooked({ start: data.start, end: data.end })
        track("booking_complete") // only sent after cookie consent (lib/track.ts)
        goTo("done")
        return
      }
      if (data.code === "slot_taken") {
        // Someone else got that time: back to the calendar with fresh slots.
        setSlot(null)
        setNotice(t.slotTaken)
        void loadSlots(timeZone)
        goTo("time")
        return
      }
      setServerFields(data.fields)
      // Development only: add the exact reason (e.g. upstream_401) to the message.
      const reason = process.env.NODE_ENV === "development" && data.debug ? ` [dev: ${devReason(data.debug)}]` : ""
      setServerError(t.errors[data.code] + reason)
    } catch {
      setServerError(t.errors.failed)
    } finally {
      setSubmitting(false)
    }
  }

  const stepIndex = step === "time" ? 0 : step === "details" ? 1 : 2

  return (
    // DirectionProvider: the country list opens on the right side in Arabic
    <DirectionProvider direction={dirOf(lang)}>
      {/* scroll-mt keeps the steps clear of the sticky top bar */}
      <div ref={topRef} className="scroll-mt-[84px]">
        <StepsHeader steps={t.steps} short={t.stepsShort} current={stepIndex} />

        <div className="pt-8">
          {step === "time" ? (
            <SlotPicker
              t={t}
              intl={intl}
              timeZone={timeZone}
              onTimeZoneChange={setTimeZone}
              state={slots}
              onRetry={() => void loadSlots(timeZone)}
              notice={notice}
              onPick={(s) => {
                setSlot(s)
                setNotice(undefined)
                setServerError(undefined)
                goTo("details")
              }}
            />
          ) : null}

          {step === "details" && slot ? (
            <div>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-cream px-5 py-4">
                <div>
                  <p className="text-sm text-body">{t.yourCall}</p>
                  <p className="mt-0.5 text-base font-medium text-ink">
                    {formatLongDate(slot, timeZone, intl)} · {formatTime(slot, timeZone, intl)}
                  </p>
                  <p className="text-sm text-body">{timeZoneLabel(timeZone, intl)}</p>
                </div>
                <button
                  type="button"
                  className={outlinePill}
                  onClick={() => {
                    // Back to the calendar with fresh availability.
                    void loadSlots(timeZone, true)
                    goTo("time")
                  }}
                >
                  {t.changeTime}
                </button>
              </div>
              <DetailsForm
                t={t}
                intl={intl}
                values={details}
                onChange={setDetails}
                toInput={toInput}
                onSubmit={submit}
                submitting={submitting}
                serverError={serverError}
                serverFields={serverFields}
              />
            </div>
          ) : null}

          {step === "done" && booked ? (
            <div className="max-w-xl">
              <span className="flex size-12 items-center justify-center rounded-full bg-torch text-white">
                <Check className="size-6" aria-hidden="true" />
              </span>
              <h3
                ref={doneRef}
                tabIndex={-1}
                className="mt-5 text-3xl leading-tight font-light tracking-[-0.03em] text-ink outline-none sm:text-4xl"
              >
                {fmt(t.confirmedTitle, { name: details.firstName.trim() })}
              </h3>
              {/* Start time only: the page promises a 20-minute call, the calendar slot is longer */}
              <dl className="mt-6 grid gap-3 rounded-2xl bg-cream px-5 py-4 text-base">
                <div className="flex flex-wrap justify-between gap-x-4">
                  <dt className="text-body">{t.dateLabel}</dt>
                  <dd className="font-medium text-ink">{formatLongDate(booked.start, timeZone, intl)}</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-x-4">
                  <dt className="text-body">{t.timeLabel}</dt>
                  <dd className="font-medium text-ink tabular-nums">{formatTime(booked.start, timeZone, intl)}</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-x-4">
                  <dt className="text-body">{t.timezoneLabelShort}</dt>
                  <dd className="font-medium text-ink">{timeZoneLabel(timeZone, intl)}</dd>
                </div>
              </dl>
              <p className="mt-5 text-base leading-relaxed text-body">{t.confirmedText}</p>
              <p className="mt-3 text-sm text-body">{t.confirmedChange}</p>
              <button
                type="button"
                className={`${outlinePill} mt-6 h-12 px-6 text-base`}
                onClick={() =>
                  downloadIcs({ start: booked.start, end: booked.end, title: t.icsTitle, description: t.icsDescription })
                }
              >
                <CalendarPlus className="size-5" aria-hidden="true" />
                {t.addToCalendar}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </DirectionProvider>
  )
}
