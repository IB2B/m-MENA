// Diagnostics for the booking API routes (/api/booking, /api/booking/slots). Server-only.
//
// - Development: each failure is logged with its specific reason (e.g. upstream_401), GHL's HTTP
//   status and error message, and the same details go back in the response's `debug` field, which
//   the calendar shows under its error message.
// - Production: only the short reason code is logged (useful in Vercel's logs), and responses stay
//   generic ("unavailable", "failed"), with no `debug`.
// Never logged or returned anywhere: the token, the IDs in GHL paths, and what the visitor typed.

import type { BookingDebug } from "@/lib/booking"
import { GhlError, missingBookingEnv } from "@/lib/ghl"

const DEV = process.env.NODE_ENV === "development"

/** Strips anything that looks like a credential from text before it is logged or returned. */
function redact(text: string): string {
  let out = text
  const token = process.env.GHL_PRIVATE_TOKEN
  if (token) out = out.split(token).join("[redacted]")
  return out
    .replace(/Bearer\s+\S+/gi, "Bearer [redacted]")
    .replace(/\bpit-[\w-]+/g, "[redacted]") // GHL Private Integration tokens
    .replace(/\beyJ[\w-]+\.[\w-]+\.[\w-]+/g, "[redacted]") // JWTs
}

/** GHL's error message from a response body: its `message` (or `error`) field, else the start of the text. */
function upstreamMessage(body: string): string | undefined {
  if (!body) return undefined
  let message: unknown
  try {
    const json = JSON.parse(body) as { message?: unknown; error?: unknown }
    message = json.message ?? json.error
  } catch {
    message = body
  }
  const text = Array.isArray(message) ? message.join("; ") : typeof message === "string" ? message : JSON.stringify(message)
  return text ? redact(text).slice(0, 300) : undefined
}

/** The required variables are not set. */
export function missingConfig(): BookingDebug {
  return { code: "missing_config", missing: missingBookingEnv() }
}

/** The specific reason behind a thrown error. */
export function debugOf(e: unknown): BookingDebug {
  if (!(e instanceof GhlError)) return { code: "server_error", message: e instanceof Error ? redact(e.message).slice(0, 300) : undefined }
  const base = { endpoint: e.endpoint || undefined }
  switch (e.failure) {
    case "timeout":
      return { code: "timeout", ...base }
    case "network":
      return { code: "network", ...base, message: redact(e.message).slice(0, 300) }
    case "invalid_json":
      return { code: "upstream_invalid_json", status: e.status, ...base }
    case "unexpected":
      return { code: "upstream_unexpected", status: e.status, ...base }
    default:
      return { code: `upstream_${e.status}`, status: e.status, ...base, message: upstreamMessage(e.body) }
  }
}

/** Logs a failure: full details in development, the reason code only in production. */
export function logFailure(scope: string, debug: BookingDebug, level: "error" | "warn" = "error") {
  const log = level === "warn" ? console.warn : console.error
  if (!DEV) return log(`[${scope}] ${debug.code}`)

  const parts = [`[${scope}] ${debug.code}`]
  if (debug.missing?.length) {
    parts.push(`: ${debug.missing.join(", ")} not set. Add them to .env.local (see .env.example) and restart the dev server.`)
  }
  if (debug.endpoint) parts.push(` from ${debug.endpoint}`)
  if (debug.status) parts.push(` (HTTP ${debug.status})`)
  if (debug.message) parts.push(`: ${debug.message}`)
  log(parts.join(""))
}

/** Adds `debug` to an error response body in development; production bodies stay generic. */
export function withDebug<T extends object>(body: T, debug: BookingDebug): T & { debug?: BookingDebug } {
  return DEV ? { ...body, debug } : body
}
