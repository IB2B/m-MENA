/*
 * FAQ: an accordion of native <details> sharing one name, so opening one closes the other (no
 * JavaScript; browsers without the shared name just let several stay open). The same questions go to
 * search engines as FAQPage structured data.
 */

import { Frame } from "@/components/landing/frame"
import type { Locale } from "@/i18n/config"

// ─── Edit everything here ───────────────────────────────────────────────────────────────────────
const en = {
  eyebrow: "FAQ",
  title: "Questions agencies ask us.",
  items: [
    {
      q: "We already use a CRM. Why switch?",
      a: "Most agencies we talk to have leads spread across WhatsApp, DMs, email and a spreadsheet. TORCH puts them in one inbox and follows up for you, so nothing slips.",
    },
    {
      q: "Do I have to set anything up myself?",
      a: "No. Our team sets everything up in a week. On day 7 we walk you through it and you start using it.",
    },
    {
      q: "Does it work with WhatsApp?",
      a: "Yes. WhatsApp is the heart of TORCH. We connect it for you during setup.",
    },
    {
      q: "We're a sales agency, not a marketing agency. Is it for us?",
      a: "Yes. If your job is turning conversations into booked calls and signed deals, TORCH is built for exactly that.",
    },
    {
      q: "How much does it cost?",
      a: "One monthly plan, setup included, no contracts. We'll show you the right plan for your agency on the call.",
    },
    {
      q: "Is there a contract?",
      a: "No. Cancel anytime. If it's not for you in the first 30 days, you get your money back.",
    },
    {
      q: "Is my data safe?",
      a: "Yes. TORCH is GDPR compliant and your data stays yours.",
    },
    {
      q: "What language is support in?",
      a: "Real people, in Italiano, English, Français and العربية.",
    },
  ],
}

const copies: Record<Locale, typeof en> = { en }
// ────────────────────────────────────────────────────────────────────────────────────────────────

export function FaqSection({ lang }: { lang: Locale }) {
  const copy = copies[lang]
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }

  return (
    <section aria-labelledby="faq-title" className="bg-canvas-faq">
      <script
        type="application/ld+json"
        // Our own config text only; "<" is escaped so it can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Frame className="px-5 py-[72px] sm:px-10 lg:py-[120px]">
        <div className="fade-in-view">
          <div className="text-center">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-body uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-torch" />
              {copy.eyebrow}
            </p>
            <h2
              id="faq-title"
              className="mt-5 text-[32px] leading-[1.1] font-semibold tracking-[-0.045em] text-balance text-ink sm:text-[40px] lg:text-[44px]"
            >
              {copy.title}
            </h2>
          </div>

          <div className="mx-auto mt-12 max-w-[760px] border-t border-line lg:mt-16">
            {copy.items.map((item) => (
              <details key={item.q} name="faq" className="group border-b border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg leading-snug font-medium text-ink outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  {/* + turns into − when open */}
                  <span aria-hidden="true" className="relative grid size-5 shrink-0 place-items-center">
                    <span className="absolute h-0.5 w-3.5 rounded-full bg-ink" />
                    <span className="absolute h-3.5 w-0.5 rounded-full bg-ink transition-transform group-open:scale-y-0 motion-reduce:transition-none" />
                  </span>
                </summary>
                <p className="pr-10 pb-6 text-base leading-relaxed text-body">
                  {/* The Arabic language name in the support answer is marked right-to-left */}
                  {item.a.includes("العربية") ? (
                    <>
                      {item.a.replace(/ ?العربية\.?$/, " ")}
                      <span lang="ar" dir="rtl">
                        العربية
                      </span>
                      .
                    </>
                  ) : (
                    item.a
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Frame>
    </section>
  )
}
