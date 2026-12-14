/*
 * "Inside TORCH": what the agency gets in its own account, as a bento grid (layout taken from the
 * med spa site's "Scopri TORCH" box), in the TORCH palette: cream tiles on white with the same 20px
 * corners as the other cards on the page, one charcoal call tile, orange as the only accent.
 * No empty cells at any width:
 * - desktop, 4 columns: two 2×2 close-ups fill rows 1–2; 6 small tiles + the call tile (2 wide) fill rows 3–4.
 * - tablet, 2 columns: close-ups span both columns; 6 small tiles make 3 rows; the call tile spans the last row.
 * - phone, 1 column: everything stacks, close-ups first.
 * Motion: the section fades in as it scrolls into view (.fade-in-view), a deal card slides across the
 * pipeline (animate-pipeline), the assistant steps light up in turn (animate-pill-light), and small tiles
 * lift on hover. All of it stops for visitors who ask for reduced motion.
 *
 * Text: src/i18n/dictionaries/ (inside). Keep 6 small tiles so the grid stays a full rectangle.
 */

import {
  ArrowRight,
  CalendarCheck,
  CreditCard,
  MailCheck,
  Megaphone,
  MessagesSquare,
  Star,
  type LucideIcon,
} from "lucide-react"

import { Frame } from "@/components/landing/frame"
import type { Dictionary } from "@/i18n"
import type { InsideCardKey } from "@/i18n/dictionaries/en"

const ICONS: Record<InsideCardKey, LucideIcon> = {
  inbox: MessagesSquare,
  bookings: CalendarCheck,
  followups: MailCheck,
  campaigns: Megaphone,
  reviews: Star,
  payments: CreditCard,
}

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-torch focus-visible:ring-offset-2"

/** Small orange-dot label, same as the section eyebrows. */
function CloseUpLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-body uppercase">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-torch" />
      {children}
    </p>
  )
}

export function InsideSection({ t }: { t: Dictionary }) {
  const copy = t.inside

  return (
    <section id="inside" aria-labelledby="inside-title" className="scroll-mt-[68px] bg-white">
      <Frame className="px-5 py-[72px] sm:px-10 lg:py-[120px]">
        <div className="fade-in-view">
          <div className="text-center">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-body uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-torch" />
              {copy.eyebrow}
            </p>
            <h2
              id="inside-title"
              className="mt-5 text-[32px] leading-[1.1] font-light tracking-[-0.04em] text-balance text-ink sm:text-[40px] lg:text-[44px]"
            >
              <span className="block">{copy.title.lead}</span>{" "}
              <span className="block text-mute">{copy.title.rest}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[600px] text-lg leading-8 text-mute">{copy.sub}</p>
          </div>

          <ul className="mt-12 grid gap-2 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {/* Close-up 1: pipeline */}
            <li className="sm:col-span-2 lg:row-span-2">
              <div className="flex h-full flex-col rounded-[20px] bg-cream p-6 sm:p-8">
                <CloseUpLabel>{copy.closeUp}</CloseUpLabel>
                <h3 className="mt-4 text-2xl leading-tight font-medium tracking-[-0.02em] text-ink">{copy.pipeline.title}</h3>
                <p className="mt-3 max-w-sm text-xs leading-relaxed tracking-wide text-body uppercase">{copy.pipeline.text}</p>

                <div aria-hidden="true" className="mt-auto pt-8">
                  <div className="grid grid-cols-3 gap-2">
                    {copy.pipeline.columns.map((label) => (
                      <p key={label} className="truncate text-[10px] tracking-wide text-body uppercase">
                        {label}
                      </p>
                    ))}
                  </div>
                  {/* gap-2 must stay: animate-pipeline moves the card by 100% + 0.5rem per column */}
                  <div className="relative mt-2 grid grid-cols-3 gap-2">
                    {copy.pipeline.columns.map((label) => (
                      <div key={label} className="flex flex-col gap-1.5 rounded-[10px] bg-white p-1.5">
                        {[0, 1, 2].map((bar) => (
                          <div key={bar} className="h-7 rounded-[6px] bg-neutral-200/70" />
                        ))}
                      </div>
                    ))}
                    {/* The deal moving across: one column wide, sitting on the first bar */}
                    <div className="pointer-events-none absolute top-1.5 left-0 w-[calc((100%-1rem)/3)] animate-pipeline px-1.5 motion-reduce:animate-none">
                      <div className="flex h-7 items-center gap-1.5 rounded-[6px] bg-torch px-2">
                        <span className="size-1.5 rounded-full bg-white" />
                        <span className="h-1 flex-1 rounded-full bg-white/60" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>

            {/* Close-up 2: AI assistant */}
            <li className="sm:col-span-2 lg:row-span-2">
              <div className="flex h-full flex-col rounded-[20px] bg-cream p-6 sm:p-8">
                <CloseUpLabel>{copy.closeUp}</CloseUpLabel>
                <h3 className="mt-4 text-2xl leading-tight font-medium tracking-[-0.02em] text-ink">{copy.assistant.title}</h3>
                <p className="mt-3 max-w-sm text-xs leading-relaxed tracking-wide text-body uppercase">{copy.assistant.text}</p>

                <div aria-hidden="true" className="mt-auto flex items-center pt-8">
                  {copy.assistant.steps.map((step, i) => (
                    <div key={step} className="flex flex-1 items-center last:flex-none">
                      <span
                        className="shrink-0 animate-pill-light rounded-full border border-neutral-200 bg-white px-3 py-2 text-[10px] tracking-wide whitespace-nowrap text-neutral-500 uppercase motion-reduce:animate-none sm:px-4 sm:text-xs"
                        style={{ animationDelay: `${i}s` }}
                      >
                        {step}
                      </span>
                      {i < copy.assistant.steps.length - 1 ? <span className="h-px min-w-3 flex-1 bg-neutral-300" /> : null}
                    </div>
                  ))}
                </div>
              </div>
            </li>

            {/* Small tiles */}
            {copy.cards.map((card) => {
              const Icon = ICONS[card.key]
              return (
                <li key={card.key}>
                  <div className="group flex h-full min-h-44 flex-col rounded-[20px] bg-cream p-6 transition-transform duration-200 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <Icon
                      aria-hidden="true"
                      className="size-5 text-mute transition-colors duration-200 group-hover:text-torch"
                      strokeWidth={1.75}
                    />
                    <h3 className="mt-auto pt-6 text-[17px] leading-tight font-medium tracking-[-0.01em] text-ink">{card.title}</h3>
                    {/* text-body, not text-mute: #737373 is 4.2:1 on cream, under AA for small text */}
                    <p className="mt-2 text-[11px] leading-relaxed tracking-wide text-body uppercase">{card.text}</p>
                  </div>
                </li>
              )
            })}

            {/* Call tile: closes the grid into a rectangle (both columns on tablet, 2 of 4 on desktop) */}
            <li className="sm:col-span-2">
              <a
                href="#book"
                data-event="cta_click"
                data-cta="inside"
                className={`group flex h-full min-h-44 items-end justify-between gap-6 rounded-[20px] bg-charcoal p-6 text-warm transition-colors hover:bg-charcoal-card ${ring}`}
              >
                <span className="max-w-[16rem] text-2xl leading-tight font-light tracking-[-0.02em]">{t.cta.label}</span>
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-torch text-white transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                >
                  <ArrowRight className="size-4" />
                </span>
              </a>
            </li>
          </ul>

          <p className="mt-8 text-center text-sm text-mute">{copy.plus}</p>
        </div>
      </Frame>
    </section>
  )
}
