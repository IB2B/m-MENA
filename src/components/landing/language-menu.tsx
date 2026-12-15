"use client"

import { useEffect, useRef } from "react"
import { Check, ChevronDown, Globe } from "lucide-react"

import { localeNames, localizeHref, locales, type Locale } from "@/i18n/config"

// Language menu in the top bar: a globe, the current language written in full, and an arrow, in a
// bordered pill so it clearly reads as a menu. A native <details> with plain links, so it works without
// JavaScript and search engines can follow it; the effect only adds "close on outside click / Escape".
// The switch keeps the campaign parameters (utm_*) and the #section the visitor was on.

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-torch focus-visible:ring-offset-2"

export function LanguageMenu({ lang, label }: { lang: Locale; label: string }) {
  const ref = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) ref.current.open = false
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !ref.current?.open) return
      ref.current.open = false
      ref.current.querySelector("summary")?.focus()
    }
    document.addEventListener("pointerdown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [])

  return (
    <details ref={ref} className="group relative">
      {/* 36px tall; the ::after strip makes the tap area 44px. */}
      <summary
        className={`relative flex h-9 cursor-pointer list-none items-center gap-1.5 rounded-full border border-line bg-white px-3 text-sm font-medium whitespace-nowrap text-ink transition-colors select-none after:absolute after:inset-x-0 after:-inset-y-1 group-open:bg-hairline-soft hover:bg-hairline-soft [&::-webkit-details-marker]:hidden ${ring}`}
      >
        <Globe aria-hidden="true" className="size-4" strokeWidth={1.75} />
        {/* In both languages, so whoever can't read the page still finds the menu */}
        <span className="sr-only">
          {label} / <span lang={lang === "ar" ? "en" : "ar"}>{lang === "ar" ? "Language" : "اللغة"}</span>:{" "}
        </span>
        {localeNames[lang]}
        <ChevronDown
          aria-hidden="true"
          className="size-3.5 transition-transform group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>

      <ul aria-label={label} className="absolute end-0 top-full z-50 mt-2 min-w-40 rounded-2xl border border-line bg-white p-1.5">
        {locales.map((l) => (
          <li key={l}>
            <a
              href={localizeHref(l, "/")}
              hrefLang={l}
              lang={l}
              aria-current={l === lang ? "true" : undefined}
              onClick={(e) => {
                const { search, hash } = window.location
                e.currentTarget.href = `${localizeHref(l, "/")}${search}${hash}`
              }}
              className={`flex h-11 items-center justify-between gap-3 rounded-xl px-3 text-[15px] text-ink transition-colors hover:bg-hairline-soft ${
                l === lang ? "font-medium" : ""
              } ${ring} focus-visible:ring-offset-0`}
            >
              {localeNames[l]}
              {l === lang && <Check aria-hidden="true" className="size-4 text-torch" />}
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}
