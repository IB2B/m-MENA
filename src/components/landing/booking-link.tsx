"use client"

import { useEffect, useRef, type ComponentProps } from "react"

import { withUtm } from "@/lib/utm"

// A link to the booking page that takes the page's utm_* parameters along. They are added once the
// page has loaded; without JavaScript the plain link still works.
export function BookingLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  const ref = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const link = ref.current
    if (link) link.href = withUtm(href, window.location.search, window.location.href)
  }, [href])

  return <a ref={ref} href={href} {...props} />
}
