import { notFound } from "next/navigation";

import { AgencyHero } from "@/components/landing/agency-hero";
import { isLocale } from "@/i18n/config";

// Only the hero is built so far. The sections below it come later; for now they are empty anchor
// targets so the hero's in-page links (#earnings) already have somewhere to land.
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <main id="main" tabIndex={-1} className="flex-1 bg-white outline-none">
      <AgencyHero lang={lang} />
      <div id="earnings" />
    </main>
  );
}
