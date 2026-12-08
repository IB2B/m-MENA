// Campaign tracking: the utm_* parameters a visitor arrived with are carried over to booking links, so
// the campaign stays with the booking.

/** Longest utm value passed on (anything longer is cut). */
const MAX_UTM_LENGTH = 200

/**
 * Adds every utm_* parameter of `search` (e.g. location.search) to `href`, keeping href's own
 * parameters: withUtm("https://x.com/book?plan=agency", "?utm_source=meta") →
 * "https://x.com/book?plan=agency&utm_source=meta". `base` resolves a relative href.
 */
export function withUtm(href: string, search: string, base?: string): string {
  const url = new URL(href, base)
  for (const [key, value] of new URLSearchParams(search)) {
    if (/^utm_[a-z0-9_]{1,40}$/i.test(key) && value) url.searchParams.set(key, value.slice(0, MAX_UTM_LENGTH))
  }
  return url.toString()
}
