// The visitor's cookie choice, shared by the cookie bar (cookie-consent.tsx) and the event tracking
// (lib/track.ts). Saved in this browser (localStorage). If storage is blocked the choice lives in
// memory for this visit only, so the bar asks again next time (and nothing is tracked without a yes).

const STORAGE_KEY = "torch-consent" // "granted" | "denied"

export type Choice = "granted" | "denied" | "ask"

let memory: Choice = "ask"
const listeners = new Set<() => void>()

export function readChoice(): Choice {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === "granted" || saved === "denied") return saved
  } catch {}
  return memory
}

export function saveChoice(value: "granted" | "denied") {
  memory = value
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {}
  listeners.forEach((listener) => listener())
}

/** For useSyncExternalStore: calls back when the choice changes here or in another tab. */
export function subscribeChoice(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

export const hasConsent = () => typeof window !== "undefined" && readChoice() === "granted"
