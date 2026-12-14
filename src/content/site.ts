// Business details that aren't translated (links, phone). More are added as the content arrives.

/** Public URL of the site, used for share images and metadata. Set NEXT_PUBLIC_SITE_URL on Vercel. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://agency.intelligentb2b.com"

/** Shown as the site name in link previews. */
export const siteName = "Torch"

/**
 * WhatsApp chat link: "Or message us on WhatsApp" under the booking calendar.
 * The number is the phone listed on intelligentb2b.com: +39 339 562 2204.
 */
export const whatsappUrl = "https://wa.me/393395622204"

/** Footer contact details. */
export const supportEmail = "support@intelligentb2b.com"
export const phoneDisplay = "+212 721 676 436"
export const phoneHref = "tel:+212721676436"
