// Booking rules shared by the booking calendar in #book (browser) and /api/booking (server):
// meeting length, validation schema and error codes. Same GHL calendar as the TORCH site (crm-lp).
import { z } from "zod"

import { locales, type Locale } from "@/i18n/config"
import { isValidEmail } from "@/lib/email"

/** Length of a booking call, in minutes (matches the GHL calendar's slot length). */
export const MEETING_MINUTES = 30
/** How far ahead visitors can book. GHL's free-slots API allows at most 31 days per request. */
export const BOOKING_DAYS = 30

/** Languages the booking calendar speaks (dates, errors). */
export const BOOKING_LANGS = locales
export type BookingLang = Locale

/**
 * Values of the GHL contact custom field "plan_interest" (shared with the TORCH site). They must match
 * the field's options in GoHighLevel exactly. This page never shows a plan choice: every booking from it
 * is saved with AGENCY_PLAN, set on the server.
 */
export const PLAN_OPTIONS = ["Starter", "Growth", "Agency (white-label)", "Not sure yet"] as const
export type PlanOption = (typeof PLAN_OPTIONS)[number]
export const AGENCY_PLAN: PlanOption = "Not sure yet"

/** GHL custom field key for the plan. */
export const PLAN_FIELD_KEY = "plan_interest"

/**
 * Where a booking came from, as the CRM records it: the contact's Source (new contacts; an existing
 * contact is never changed) and the first line of the appointment's note (every booking).
 */
export const BOOKING_SOURCE = "agency-landing"

/** Tags added to every contact that books here (on top of the ones the contact already has). */
export const BOOKING_TAGS = ["website-booking", BOOKING_SOURCE, "plan-not-sure-yet"]

/** True for a timezone the runtime knows, e.g. "Europe/Rome". */
export function isValidTimeZone(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 64) return false
  try {
    new Intl.DateTimeFormat("en", { timeZone: value })
    return true
  } catch {
    return false
  }
}

/** Arabic keyboards type ٠١٢ (or ۰۱۲): the same digits as 012. */
export function latinDigits(value: string): string {
  return value.replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) & 0xf))
}

/**
 * International phone number: "+", country code, then digits (E.164: 8 to 15 digits in total).
 * Spaces, dashes, dots and brackets are removed first, and Arabic digits (٠-٩, ۰-۹) become 0-9.
 */
export function normalizePhone(value: string): string {
  return latinDigits(value).replace(/[\s\-.()]/g, "")
}
export function isValidPhone(value: unknown): value is string {
  return typeof value === "string" && /^\+[1-9]\d{7,14}$/.test(normalizePhone(value))
}

/** Every reason a booking can fail; the calendar shows a translated message for each. */
export type BookingErrorCode = "invalid" | "slot_taken" | "rate_limited" | "unavailable" | "failed"

/** Field-level problems the form can show next to a field. */
export type BookingFieldError = "required" | "invalid" | "too_long"

const text = (max: number) =>
  z
    .string({ error: "required" })
    .trim()
    .min(1, { error: "required" })
    .max(max, { error: "too_long" })

export const bookingSchema = z.object({
  firstName: text(60),
  lastName: text(60),
  company: text(100),
  email: z
    .string({ error: "required" })
    .trim()
    .toLowerCase()
    .min(1, { error: "required" })
    .refine(isValidEmail, { error: "invalid" }),
  phone: z
    .string({ error: "required" })
    .trim()
    .min(1, { error: "required" })
    .refine(isValidPhone, { error: "invalid" })
    .transform(normalizePhone),
  message: z.string().trim().max(2000, { error: "too_long" }).optional().default(""),
  consent: z.boolean().optional().default(false),
  /** Slot start as an ISO date string (any offset). */
  slot: z
    .string({ error: "required" })
    .refine((v) => !Number.isNaN(Date.parse(v)), { error: "invalid" }),
  timezone: z.string().refine(isValidTimeZone, { error: "invalid" }),
  lang: z.enum(BOOKING_LANGS, { error: "invalid" }).optional().default("en"),
  /** Honeypot: hidden from people, bots fill it in. Must stay empty. */
  website: z.string().optional().default(""),
})

export type BookingInput = z.input<typeof bookingSchema>
export type BookingData = z.output<typeof bookingSchema>

/** Zod issues → { field: code } (first problem per field). */
export function fieldErrors(error: z.ZodError): Partial<Record<keyof BookingData, BookingFieldError>> {
  const out: Partial<Record<keyof BookingData, BookingFieldError>> = {}
  for (const issue of error.issues) {
    const field = issue.path[0] as keyof BookingData | undefined
    if (!field || out[field]) continue
    const code = issue.message as BookingFieldError
    out[field] = code === "required" || code === "too_long" ? code : "invalid"
  }
  return out
}

/**
 * Development only (never sent in production): the specific reason behind an error, so a failure is
 * easy to diagnose. `code` is one of: missing_config, upstream_<HTTP status> (e.g. upstream_401,
 * upstream_404), timeout, network, upstream_invalid_json, upstream_unexpected, server_error.
 * Never holds the token or what the visitor typed.
 */
export type BookingDebug = {
  code: string
  /** HTTP status GHL answered with. */
  status?: number
  /** e.g. "GET /calendars/:id/free-slots" (IDs left out). */
  endpoint?: string
  /** GHL's own error message, shortened. */
  message?: string
  /** missing_config: the variables that are not set (names only). */
  missing?: string[]
}

/** Response of POST /api/booking. */
export type BookingResponse =
  | { ok: true; start: string; end: string }
  | {
      ok: false
      code: BookingErrorCode
      fields?: Partial<Record<keyof BookingData, BookingFieldError>>
      debug?: BookingDebug
    }

/** Response of GET /api/booking/slots. */
export type SlotsResponse = { ok: true; slots: string[] } | { ok: false; code: BookingErrorCode; debug?: BookingDebug }
