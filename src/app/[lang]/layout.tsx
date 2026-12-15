import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Noto_Sans_Arabic } from "next/font/google";
import localFont from "next/font/local";
import "../globals.css";
import { siteName, siteUrl } from "@/content/site";
import { dirOf, isLocale, localizeHref, locales, ogLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

// One clean family for the whole page: Geist for Latin letters and digits, Noto Sans Arabic for Arabic
// letters (stacked in that order in globals.css). Self-hosted at build time, no request to Google from the
// browser. Geist comes from the geist package as a local file, without a size-adjusted fallback: that one
// (Arial) covers every letter, so Arabic would stop there and never reach Noto. next/font/google adds it
// even with adjustFontFallback: false.
const geist = localFont({
  src: "../../../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
});
const notoArabic = Noto_Sans_Arabic({ subsets: ["arabic"], variable: "--font-noto-arabic", display: "swap" });

// Arabic at / (served by src/proxy.ts), English at /en; any other first segment is a 404.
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
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, localizeHref(l, "/")])),
        "x-default": "/",
      },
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
      className={`${geist.variable} ${notoArabic.variable} h-full antialiased`}
    >
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) inject attributes on <body>. */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
