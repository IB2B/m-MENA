// English text of the page, section by section (Arabic, the main language: ar.ts, same keys). Links that
// are the same in every language and switches are not here: they live in src/content/.
// {name}-style placeholders are filled in by the page; keep them as they are.
//
// Written for UAE / Gulf agency owners (Dec 2026): British spelling (enquiry), no shaming or
// "you're losing" hooks, no pressure or countdowns, the AI never replaces the team.
// The 14-day free trial (hero, FAQ, booking) is the CRM site's offer: trialDays in crm-lp/src/content/pricing.ts.
// Kept short on purpose (Dec 2026): one idea per section; the full feature list is on the CRM site.

export type InsideCardKey = "answer" | "book" | "followup"
export type HowTone = "cream" | "dark" | "orange"

export const en = {
  // Search engines and link previews
  meta: {
    title: "TORCH for agencies | The CRM we set up for you",
    description:
      "The CRM we set up for you. Calls, WhatsApp, bookings and reviews in one app. Live in a week, no contracts.",
  },

  // Top bar
  header: {
    brand: { name: "TORCH", by: "by Intelligent B2B", homeLabel: "TORCH by Intelligent B2B, home" },
    navCta: "Book a call",
    language: "Language", // names the language menu's list for screen readers
  },

  // Links to the CRM site (header, under the hero button, under the three jobs, footer)
  crm: {
    href: "https://crm.intelligentb2b.com/en",
    label: "See the CRM",
    more: "See everything TORCH does",
  },

  // Shared by every main button
  cta: {
    label: "Book your free setup call",
    // Note under the main buttons when MONEY_BACK_CONFIRMED is on (src/content/flags.ts)
    moneyBackNote: "20 minutes · No contracts · 30-day money-back guarantee",
  },

  hero: {
    eyebrow: "For marketing and sales agencies",
    headline: {
      lead: "Clients choose the agency that answers first.", // first line, black
      rest: "With TORCH, that's always you.", // second line, grey
      underline: "always", // one word that gets the orange underline ("" for none), on either line
    },
    sub: "TORCH answers every enquiry in seconds, books the call and follows up for you. Our team sets it all up in a week.",
    // Screen-reader description of the app screenshot under the headline (HERO_MEDIA = "screenshot")
    screenshotAlt:
      "TORCH team inbox: unread conversations on the left, an email thread in the middle and the contact's details on the right, with names blurred.",
    video: {
      playLabel: "Play the video with sound: how agencies sign more clients with TORCH",
      posterTitle: "How agencies sign more clients with TORCH", // on the title card (no cover image)
      languageNote: "", // beside the length on the cover, when the video isn't in the page's language
      length: "0:31", // on the cover
      lengthLabel: "Length: 31 seconds", // read by screen readers
      // The player's own buttons once it plays (screen readers and tooltips)
      controls: {
        play: "Play",
        pause: "Pause",
        replay: "Play again",
        mute: "Mute",
        unmute: "Turn sound on",
        fullscreen: "Full screen",
        exitFullscreen: "Exit full screen",
        seek: "Video position",
      },
    },
    note: "14-day free trial. No contracts. Support in Arabic and English.",
    trust: "Set up by a real team, not a ticket queue.", // beside the team photos, once they exist
    teamLabel: "Our setup team", // names the row of faces for screen readers
    founder: {
      line: "In the video: {name}, {role}",
      role: "TODO role", // e.g. "Founder of Intelligent B2B"
    },
  },

  inside: {
    title: {
      lead: "TORCH does the chasing.", // black
      rest: "You close the deals.", // grey
    },
    // Exactly 3, in this order (icons by key in inside-section.tsx)
    cards: [
      {
        key: "answer",
        title: "Answers in seconds",
        text: "WhatsApp, Instagram, email and your website in one inbox. An AI assistant replies at once, then your team takes over.",
      },
      {
        key: "book",
        title: "Books the call",
        text: "Leads pick a time in your calendar and get WhatsApp reminders, so they don't forget.",
      },
      {
        key: "followup",
        title: "Follows up until they reply",
        text: "No proposal goes cold. Follow-ups go out on WhatsApp and email automatically.",
      },
    ] as { key: InsideCardKey; title: string; text: string }[],
    // One sourced number (link in inside-section.tsx). The report's name and year stay as published.
    stat: "85% of UAE residents want businesses to offer WhatsApp.",
    statSource: "Zbooni & YouGov, 2024",
  },

  how: {
    title: {
      lead: "Live in a week.", // warm white
      rest: "We do the hard part.", // muted
    },
    // In order. `tone` picks the card colours.
    steps: [
      {
        tone: "cream",
        label: "Day 1",
        title: "Book a 20-minute call",
        text: "We look at how leads reach you today.",
      },
      {
        tone: "dark",
        label: "Days 2–6",
        title: "We set everything up",
        text: "WhatsApp, Instagram, email, calendar and follow-ups. You don't touch anything.",
      },
      {
        tone: "orange",
        label: "Day 7",
        title: "You go live",
        text: "Every new lead gets an answer in seconds. You take the calls.",
      },
    ] as { tone: HowTone; label: string; title: string; text: string }[],
  },

  // Hidden (SHOW_PROOF in src/content/flags.ts) until every TODO holds a real agency's words and numbers.
  proof: {
    eyebrow: "Agencies using TORCH",
    title: { lead: "Real agencies.", rest: "Real numbers." },
    results: [
      { value: "TODO", label: "TODO e.g. discovery calls booked in the first month" },
      { value: "TODO", label: "TODO" },
      { value: "TODO", label: "TODO" },
    ],
    cards: [
      { quote: "TODO quote (2 lines max)", name: "TODO name", role: "TODO role", agency: "TODO agency", city: "TODO city" },
      { quote: "TODO quote", name: "TODO name", role: "TODO role", agency: "TODO agency", city: "TODO city" },
      { quote: "TODO quote", name: "TODO name", role: "TODO role", agency: "TODO agency", city: "TODO city" },
    ],
  },

  faq: {
    title: "Questions agencies ask us.",
    // `id` marks the answers the switches in src/content/flags.ts add to
    items: [
      {
        q: "We already use a CRM. Why switch?",
        a: "Most agencies we talk to have leads spread across WhatsApp, DMs, email and a spreadsheet. TORCH puts them in one inbox and follows up for you, so nothing slips.",
      },
      {
        q: "Do I have to set anything up myself?",
        a: "No. Our team sets everything up in a week. On day 7 we walk you through it and you start using it.",
      },
      {
        q: "Does it work with WhatsApp?",
        a: "Yes. WhatsApp is the heart of TORCH. We connect it for you during setup.",
      },
      {
        id: "price",
        q: "How much does it cost?",
        a: "You start with a 14-day free trial. Cancel before it ends and you pay nothing; otherwise your monthly plan begins, with setup included and no contract. We'll show you the right plan for your agency on the call.",
      },
      {
        id: "contract",
        q: "Is there a contract?",
        a: "No. Cancel anytime.",
      },
    ] as { id?: "price" | "contract"; q: string; a: string }[],
    priceFrom: "From €{price}/month, setup included.", // starts the price answer when PRICE_FROM is set
    moneyBack: "If it's not for you in the first 30 days, you get your money back.", // ends the contract answer when MONEY_BACK_CONFIRMED
  },

  book: {
    title: {
      lead: "Your next client is already looking for you.", // black
      rest: "Be the first to answer.", // grey
    },
    sub: "Pick a time for a free 20-minute call.",
    whatsapp: "Or message us on WhatsApp",
    note: "14-day free trial · Setup included · Cancel anytime",
  },

  // The calendar in #book (components/booking/*): steps, form, errors, confirmation
  booking: {
    bookingPageUrl: "https://crm.intelligentb2b.com/en/book?source=agency-landing", // error fallback, opens in a new tab
    steps: ["Pick a time", "Your details", "Confirmed"],
    stepsShort: ["Time", "Details", "Confirm"], // the same steps on phones, one word each

    // Step 1
    timesShownIn: "Times shown in",
    changeTimezone: "Change",
    timezoneLabel: "Your timezone",
    loading: "Loading available times…",
    noSlots: "No free times in the next 30 days. Message us on WhatsApp and we'll find one for you.",
    loadError: "We couldn't load the available times.",
    retry: "Try again",
    openBookingPage: "Open the booking page",
    newTab: "(opens in a new tab)", // read by screen readers after the link
    prevMonth: "Previous month",
    nextMonth: "Next month",
    pickDay: "Pick a day to see the free times.",
    timesOn: "Free times on {date}",
    unavailable: "Not available",
    slotTaken: "Sorry, that time was just booked by someone else. Please pick another one.",

    // Step 2
    yourCall: "Your call",
    changeTime: "Change time",
    firstName: "First name",
    lastName: "Last name",
    company: "Agency name",
    email: "Email",
    phone: "Phone (WhatsApp)",
    countryCode: "Country code",
    message: "Anything we should know before the call?",
    optional: "optional",
    consent: "I agree to receive messages from TORCH by WhatsApp, SMS and email. I can stop them anytime. See the {privacy}.",
    privacyLink: "Privacy Policy",
    privacyHref: "https://crm.intelligentb2b.com/en/privacy",
    submit: "Confirm my call",
    submitting: "Booking your call…",

    // Field and form errors
    fieldErrors: {
      required: "Please fill this in.",
      invalid: "Please check this.",
      invalidEmail: "Please enter a valid email address.",
      invalidPhone: "Please enter a valid phone number.",
      tooLong: "This is too long.",
    },
    errors: {
      invalid: "Please check the highlighted fields.",
      slot_taken: "Sorry, that time was just booked by someone else. Please pick another one.",
      rate_limited: "Too many bookings from this connection. Please try again later or message us on WhatsApp.",
      unavailable: "Online booking isn't available right now. Open the booking page or message us on WhatsApp.",
      failed: "Something went wrong and your call wasn't booked. Please try again.",
    },

    // Step 3
    confirmedTitle: "Thank you, {name}! Your call is booked.",
    confirmedText:
      "We'll send you a confirmation on WhatsApp and email, and a reminder before the call. On the call we look at how leads reach you today and plan your setup.",
    confirmedChange: "Need to change the time? Just reply to our WhatsApp message.",
    dateLabel: "Date",
    timeLabel: "Time",
    timezoneLabelShort: "Timezone",
    addToCalendar: "Add to calendar",
    icsTitle: "TORCH setup call with Intelligent B2B",
    icsDescription: "Your free TORCH setup call. We'll contact you on WhatsApp or email.",
  },

  footer: {
    tagline: "The CRM we set up for you. Calls, WhatsApp, bookings and reviews in one app.",
    company:
      "© 2026 TORCH by Intelligent B2B Group SRL · Aleea Avrig, Nr. 3, Sector 2, 021851 Bucharest, Romania · VAT RO51222966",
    links: [
      { label: "Privacy policy", href: "https://crm.intelligentb2b.com/en/privacy" },
      { label: "Cookie policy", href: "https://crm.intelligentb2b.com/en/cookie-policy" },
    ],
  },

  consent: {
    label: "Cookie choice", // names the bar for screen readers
    text: "We use analytics to see how this page is used. Only if you allow it.",
    policy: { label: "Cookie policy", href: "https://crm.intelligentb2b.com/en/cookie-policy" },
    allow: "Allow",
    decline: "No thanks",
  },
}

export type Dictionary = typeof en
export type BookingDict = Dictionary["booking"]
