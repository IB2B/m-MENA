import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DM_Sans } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "../globals.css";
import { siteName, siteUrl } from "@/content/site";
import { dirOf, isLocale, localizeHref, locales, ogLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

// TORCH brand font: DM Sans for everything (self-hosted at build time, no request to Google from the
// browser). Geist Mono stays for the small uppercase labels (font-mono).
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

// English only, at / (served by src/proxy.ts); any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { title, description } = getDictionary(lang).meta;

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
      </body>
    </html>
  );
}
