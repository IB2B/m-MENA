import { notFound } from "next/navigation";

import { AgencyHero } from "@/components/landing/agency-hero";
import { BookSection } from "@/components/landing/book-section";
import { CompareSection } from "@/components/landing/compare-section";
import { CookieConsent } from "@/components/landing/cookie-consent";
import { FaqSection } from "@/components/landing/faq-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HowSection } from "@/components/landing/how-section";
import { InsideSection } from "@/components/landing/inside-section";
import { OfferSection } from "@/components/landing/offer-section";
import { ProofSection } from "@/components/landing/proof-section";
import { SiteFooter } from "@/components/landing/site-footer";
import { StatsSection } from "@/components/landing/stats-section";
import { StickyCta } from "@/components/landing/sticky-cta";
import { TrackClicks } from "@/components/landing/track-clicks";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

// Sections in page order. All text: src/i18n/dictionaries/ (Arabic at /, English at /en).
// Content that isn't ready yet (video, photos, proof, guarantee, price): src/content/flags.ts.
// A section is left out when the language has no text for it: stats, features, compare and offer
// are English only, inside is Arabic only. Every main button scrolls to #book (BookSection).
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <main id="main" tabIndex={-1} className="flex-1 bg-white outline-none">
        <AgencyHero lang={lang} t={t} />
        {t.inside && <InsideSection copy={t.inside} t={t} />}
        {t.stats && <StatsSection copy={t.stats} newTab={t.booking.newTab} />}
        {t.features && <FeaturesSection copy={t.features} t={t} />}
        {t.compare && <CompareSection copy={t.compare} />}
        <HowSection t={t} />
        <ProofSection t={t} />
        {t.offer && <OfferSection copy={t.offer} />}
        <FaqSection lang={lang} t={t} />
        <BookSection lang={lang} t={t} />
      </main>
      <SiteFooter t={t} />
      {/* phones only, see sticky-cta.tsx */}
      <StickyCta label={t.cta.label} href="#book" />
      <CookieConsent copy={t.consent} />
      <TrackClicks />
    </>
  );
}
