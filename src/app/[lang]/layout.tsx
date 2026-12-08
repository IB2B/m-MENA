import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DM_Sans } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { siteName, siteUrl } from "@/content/site";
import { defaultLocale, dirOf, isLocale, localizeHref, ogLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

// TORCH brand fonts (same as the TORCH site): DM Sans for everything, Geist Mono (font-mono) only for
// example figures and their "Example" labels.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
});

// Only the English pages are published (served at / by src/proxy.ts); any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: defaultLocale }];
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { title, description } = getDictionary(lang).common.meta;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: localizeHref(lang, "/"),
    },
    openGraph: {
      type: "website",
      url: localizeHref(lang, "/"),
      siteName,
      locale: ogLocale[lang],
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      dir={dirOf(lang)}
      // Keeps page-to-page navigation instant while in-page anchors scroll smoothly (globals.css).
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) inject attributes on <body>. */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
        {/* Vercel Web Analytics: page views only, no cookies. */}
        <Analytics />
      </body>
    </html>
  );
}
