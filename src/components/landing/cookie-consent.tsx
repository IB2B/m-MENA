"use client"

import { useEffect, useSyncExternalStore } from "react"
import { Analytics } from "@vercel/analytics/next"

// Cookie banner: a slim bar at the bottom. Vercel Analytics loads only after "Allow"; the choice is
// remembered in this browser (localStorage). While the bar is open, <html data-consent-open> is set so
// the mobile sticky button stays out of its way.

const STORAGE_KEY = "torch-consent" // "granted" | "denied"

export type ConsentCopy = {
  label: string // for screen readers: names the bar
  text: string
  policy: { label: string; href: string }
  allow: string
  decline: string
}

type Choice = "granted" | "denied" | "ask"

// The saved choice, read from localStorage. If storage is blocked the choice lives in memory for this
// visit only, so the bar asks again next time (and analytics never loads without a yes).
let memory: Choice = "ask"
const listeners = new Set<() => void>()

function readChoice(): Choice {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === "granted" || saved === "denied") return saved
  } catch {}
  return memory
}

function saveChoice(value: "granted" | "denied") {
  memory = value
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {}
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener) // a choice made in another tab
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

export function CookieConsent({ copy }: { copy: ConsentCopy }) {
  // null on the server and in the first render, so nothing flashes for visitors who already chose
  const choice = useSyncExternalStore<Choice | null>(subscribe, readChoice, () => null)
  const choose = saveChoice

  useEffect(() => {
    const root = document.documentElement
    if (choice === "ask") root.dataset.consentOpen = ""
    else delete root.dataset.consentOpen
  }, [choice])

  if (choice === "granted") return <Analytics />
  if (choice !== "ask") return null

  return (
    <div
      role="region"
      aria-label={copy.label}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1080px] flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <p className="text-sm leading-relaxed text-body">
          {copy.text}{" "}
          <a href={copy.policy.href} className="text-ink underline underline-offset-4">
            {copy.policy.label}
          </a>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="h-11 flex-1 rounded-full px-5 text-sm font-medium text-ink transition-colors outline-none hover:bg-hairline-soft focus-visible:ring-2 focus-visible:ring-ink sm:flex-none"
          >
            {copy.decline}
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="h-11 flex-1 rounded-full bg-torch px-5 text-sm font-medium text-white transition-colors outline-none hover:bg-torch-hover focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 sm:flex-none"
          >
            {copy.allow}
          </button>
        </div>
      </div>
    </div>
  )
}
