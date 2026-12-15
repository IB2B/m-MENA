import { NextResponse, type NextRequest } from "next/server"

import { defaultLocale, isLocale } from "@/i18n/config"

// Arabic (the main language) is served at the root: / shows the /ar page without "/ar" in the address, and
// /ar/... redirects to the unprefixed address so each page has one URL. English is at /en. Any other first
// segment ends up on the 404 page.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const prefix = `/${defaultLocale}`

  if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(prefix.length) || "/"
    return NextResponse.redirect(url, 308)
  }

  const first = pathname.split("/")[1] ?? ""
  if (isLocale(first)) return NextResponse.next() // /en, /en/...

  const url = request.nextUrl.clone()
  url.pathname = `${prefix}${pathname === "/" ? "" : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  // Pages only: skip the API, Next.js internals, Vercel BotID's own routes (added by withBotId in
  // next.config.ts) and any file with an extension (images, icons…).
  matcher: ["/((?!api|_next|149e9513-01fa-4fb0-aad4-566afd725d1b|.*\\..*).*)"],
}
