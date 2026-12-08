/*
 * Footer: TORCH lockup and one line on the left, contact on the right, company details and policy
 * links at the bottom.
 */

import Image from "next/image"

import { phoneDisplay, phoneHref, supportEmail } from "@/content/site"
import type { Locale } from "@/i18n/config"

// ─── Edit everything here ───────────────────────────────────────────────────────────────────────
const en = {
  brand: { name: "TORCH", by: "by Intelligent B2B" },
  tagline: "The CRM we set up for you. Calls, WhatsApp, bookings and reviews in one app.",
  company:
    "© 2026 TORCH by Intelligent B2B Group SRL · Aleea Avrig, Nr. 3, Sector 2, 021851 Bucharest, Romania · VAT RO51222966",
  // TORCH's own policy pages (on the booking site).
  links: [
    { label: "Privacy policy", href: "https://crm.intelligentb2b.com/en/privacy" },
    { label: "Cookie policy", href: "https://crm.intelligentb2b.com/en/cookie-policy" },
  ],
}

const copies: Record<Locale, typeof en> = { en }
// ────────────────────────────────────────────────────────────────────────────────────────────────

const link =
  "rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"

export function SiteFooter({ lang }: { lang: Locale }) {
  const copy = copies[lang]

  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-[1080px] px-5 py-12 sm:px-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-[420px]">
            <p className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-md border border-hairline bg-white">
                <Image src="/brand/torch-mark.png" alt="" width={20} height={20} className="size-5" />
              </span>
              <span className="text-[15px] font-semibold tracking-[-0.03em] text-ink">{copy.brand.name}</span>
              <span aria-hidden="true" className="h-4 w-px bg-hairline" />
              <span className="text-sm text-mute">{copy.brand.by}</span>
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-body">{copy.tagline}</p>
          </div>
          <p className="flex flex-col gap-1 text-[15px] text-ink sm:items-end">
            <a href={`mailto:${supportEmail}`} className={`inline-flex min-h-11 items-center ${link}`}>
              {supportEmail}
            </a>
            <a href={phoneHref} className={`inline-flex min-h-11 items-center ${link}`}>
              {phoneDisplay}
            </a>
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-sm leading-relaxed text-mute lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <p>{copy.company}</p>
          <p className="flex shrink-0 gap-5">
            {copy.links.map((item) => (
              <a key={item.href} href={item.href} className={`inline-flex min-h-11 items-center ${link}`}>
                {item.label}
              </a>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
