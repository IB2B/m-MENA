/*
 * What TORCH does: five steps as a plain numbered list, one line each, then a peach band with
 * the trial button, then "Book a call" for more features and the full feature list on the CRM site. Kept this simple on purpose:
 * no drawings or bullet lists here. Text: src/i18n/dictionaries/ (features, crm).
 */

import { ArrowUpRight } from "lucide-react"

import { BookingLink } from "@/components/landing/booking-link"
import { Frame } from "@/components/landing/frame"
import { Eyebrow, outlinePill, TrialCta } from "@/components/landing/trial-cta"
import type { Dictionary } from "@/i18n"

export function FeaturesSection({ copy, t }: { copy: Dictionary["features"]; t: Dictionary }) {
  return (
    <section id="inside" aria-labelledby="inside-title" className="scroll-mt-[68px] bg-white">
      <Frame className="px-5 py-[72px] sm:px-10 lg:py-[104px]">
        <div className="fade-in-view">
          <div className="text-center">
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <h2
              id="inside-title"
              className="text-[32px] leading-[1.1] font-light tracking-[-0.04em] text-balance text-ink sm:text-[40px] lg:text-[44px] rtl:leading-[1.35]"
            >
              <span className="block">{copy.title.lead}</span>{" "}
              <span className="block text-mute">{copy.title.rest}</span>
            </h2>
          </div>

          <ol className="mx-auto mt-12 max-w-[880px] border-t border-line">
            {copy.steps.map((step, i) => (
              <li
                key={step.title}
                className="grid grid-cols-[40px_1fr] items-baseline gap-y-1.5 border-b border-line py-6 sm:grid-cols-[64px_260px_1fr] sm:py-7"
              >
                <span aria-hidden="true" className="text-sm font-medium text-torch-deep tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-2xl leading-snug font-light tracking-[-0.03em] text-ink sm:text-[28px]">{step.title}</h3>
                <p className="col-start-2 text-base leading-relaxed text-body sm:col-start-3">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mx-auto mt-12 flex max-w-[880px] flex-col gap-6 rounded-[22px] bg-peach p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <p className="max-w-[440px] text-2xl leading-snug font-light tracking-[-0.02em] text-balance text-ink">
              {copy.closing}
            </p>
            <TrialCta label={copy.cta} location="inside" className="shrink-0" />
          </div>

          <p className="mt-10 text-center text-base text-body">{copy.more.text}</p>
          <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <BookingLink
              href={t.trial.call.href}
              target="_blank"
              rel="noopener"
              data-event="cta_click"
              data-cta="inside_call"
              className={outlinePill}
            >
              {copy.more.link}
              <span className="sr-only"> {t.booking.newTab}</span>
            </BookingLink>
            <BookingLink
              href={t.crm.href}
              target="_blank"
              rel="noopener"
              data-event="crm_click"
              data-cta="inside"
              className={`${outlinePill} gap-1.5`}
            >
              {t.crm.more}
              <ArrowUpRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
              <span className="sr-only"> {t.booking.newTab}</span>
            </BookingLink>
          </div>
        </div>
      </Frame>
    </section>
  )
}
