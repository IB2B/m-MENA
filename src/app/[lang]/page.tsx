import { notFound } from "next/navigation";

import { AgencyHero } from "@/components/landing/agency-hero";
import { BookSection } from "@/components/landing/book-section";
import { CookieConsent, type ConsentCopy } from "@/components/landing/cookie-consent";
import { FaqSection } from "@/components/landing/faq-section";
import { Divider } from "@/components/landing/frame";
import { HowSection } from "@/components/landing/how-section";
import { InsideSection } from "@/components/landing/inside-section";
import { ProofSection } from "@/components/landing/proof-section";
import { SiteFooter } from "@/components/landing/site-footer";
import { StatsSection } from "@/components/landing/stats-section";
import { StickyCta } from "@/components/landing/sticky-cta";
import { isLocale, type Locale } from "@/i18n/config";

// ─── Edit everything here (page-wide pieces; each section has its own config) ───────────────────
const en = {
  sticky: { label: "Book a free setup call", href: "#book" }, // phones only, see sticky-cta.tsx
  consent: {
    label: "Cookie choice",
    text: "We use analytics to see how this page is used. Only if you allow it.",
    policy: { label: "Cookie policy", href: "https://crm.intelligentb2b.com/en/cookie-policy" },
    allow: "Allow",
    decline: "No thanks",
  } satisfies ConsentCopy,
};

const copies: Record<Locale, typeof en> = { en };
// ────────────────────────────────────────────────────────────────────────────────────────────────

// Sections in page order. Every "Book a free setup call" button scrolls to #book (BookSection).
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = copies[lang];

  return (
    <>
      <main id="main" tabIndex={-1} className="flex-1 bg-white outline-none">
        <AgencyHero lang={lang} />
        <Divider />
        <StatsSection lang={lang} />
        <InsideSection lang={lang} />
        <HowSection lang={lang} />
        <ProofSection lang={lang} />
        <FaqSection lang={lang} />
        <BookSection lang={lang} />
      </main>
      <SiteFooter lang={lang} />
      <StickyCta label={copy.sticky.label} href={copy.sticky.href} />
      <CookieConsent copy={copy.consent} />
    </>
  );
}
