import { notFound } from "next/navigation";

import { AgencyHero } from "@/components/landing/agency-hero";
import { Divider } from "@/components/landing/frame";
import { HowSection } from "@/components/landing/how-section";
import { InsideSection } from "@/components/landing/inside-section";
import { isLocale } from "@/i18n/config";

// Sections in page order, split by the MaxMed hairline dividers. #earnings is still an empty anchor
// for the earnings section to come.
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <main id="main" tabIndex={-1} className="flex-1 bg-white outline-none">
      <AgencyHero lang={lang} />
      <Divider />
      <InsideSection lang={lang} />
      <HowSection lang={lang} />
      <div id="earnings" />
    </main>
  );
}
