import { notFound } from "next/navigation";

import { isLocale } from "@/i18n/config";

// Sections are added here in the reference order as their content arrives: hero → testimonials →
// pain points → what you get → technology → FAQ + dark "book a call" band → footer.
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <main id="main" tabIndex={-1} className="flex flex-1 items-center justify-center bg-white px-6 outline-none">
      <p className="text-sm text-muted-foreground">[Landing page sections go here]</p>
    </main>
  );
}
