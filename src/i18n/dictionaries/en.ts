// English text of the page, section by section (Arabic, the main language: ar.ts, same keys). Links that
// are the same in every language and switches are not here: they live in src/content/.
// {name}-style placeholders are filled in by the page; keep them as they are.
//
// Written for UAE / Gulf agency owners (Dec 2026): British spelling (enquiry), no shaming or
// "you're losing" hooks, no pressure or countdowns, the AI never replaces the team.
// The 14-day free trial (hero, FAQ, booking) is the CRM site's offer: trialDays in crm-lp/src/content/pricing.ts.
// The English page sells the 14-day trial and has more sections than the Arabic one: the blocks listed in
// EnglishOnly (bottom of this file) are English only, and `inside` is Arabic only.

export type InsideCardKey = "answer" | "book" | "followup"
export type TwoToneTitle = { lead: string; rest: string }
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
    navCta: "Start free trial",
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
    label: "Start my 14-day free trial",
    // Note under the main buttons when MONEY_BACK_CONFIRMED is on (src/content/flags.ts)
    moneyBackNote: "20 minutes · No contracts · 30-day money-back guarantee",
  },

  // English only: the trial offer's shared pieces
  trial: {
    // Thin light bar above the header; the whole bar is one link to #book
    topBar: {
      text: "14 days free · Setup included · No contracts · Support in English and",
      arabic: "العربية", // ends the line above, marked as Arabic for screen readers
      link: "Start your free trial",
    },
    // Secondary button: the booking page on the CRM site (opens in a new tab)
    call: { label: "Book a setup call", href: "https://crm.intelligentb2b.com/en/book?source=agency-landing" },
    heroChecks: ["Full access for 14 days", "Setup included", "No contracts", "English and Arabic support"],
    book: {
      formTitle: "Start your 14-day free trial", // above the calendar
      talkFirst: "Prefer to talk first?",
      talkLink: "Book a 20-minute setup call", // same link as `call`
      checks: ["14 days free", "Setup included", "No contracts"],
    },
  },

  hero: {
    eyebrow: "For marketing and sales agencies in the UAE",
    headline: {
      lead: "Answer every lead in seconds.", // first line, black
      rest: "Close them before your competitors reply.", // second line, orange
      underline: "", // one word that gets the orange underline ("" for none), on either line
    },
    sub: "TORCH replies to every WhatsApp, Instagram and website enquiry instantly, books the call and follows up until they say yes. Try the full system free for 14 days. Our team sets it up for you.",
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
    note: "", // the check row (trial.heroChecks) takes its place
    trust: "Set up by a real team, not a ticket queue.", // beside the team photos, once they exist
    teamLabel: "Our setup team", // names the row of faces for screen readers
    founder: {
      line: "In the video: {name}, {role}",
      role: "TODO role", // e.g. "Founder of Intelligent B2B"
    },
  },

  // English only. Four numbers on light grey (source link in stats-section.tsx).
  stats: {
    title: { lead: "In the UAE, speed wins the client.", rest: "Here's the proof." },
    items: [
      { value: "85%", label: "of UAE residents want businesses to be on WhatsApp." },
      { value: "88%", label: "say WhatsApp is the fastest way to get a clear answer." },
      { value: "87%", label: "prefer a real person to a bot. TORCH replies fast, then hands over to you." },
      { value: "21x", label: "more likely to qualify a lead when you reply in 5 minutes, not 30." },
    ],
    sources: {
      label: "Sources:",
      linked: "Zbooni & YouGov, 1,000 UAE residents, 2024",
      rest: "Lead Response Management Study (Oldroyd / InsideSales.com).",
    },
    cta: "Try it free for 14 days",
  },

  // English only. Five numbered steps, then the band with the button.
  features: {
    eyebrow: "From first message to signed client",
    title: { lead: "Everything you need to win the client.", rest: "In one app." },
    // One line each; the full list is on the CRM site (the link under it)
    steps: [
      { title: "Answer", text: "Your assistant replies in seconds, day and night." },
      { title: "Book", text: "Leads pick a time straight from the chat." },
      { title: "Follow up", text: "Automatic WhatsApp and email follow-ups until they reply." },
      { title: "Close", text: "Every deal on one pipeline, with its value." },
      { title: "Get recommended", text: "Google review requests after every project." },
    ],
    closing: "All of it set up by our team. You never touch the tech.",
    cta: "Start my free trial",
  },

  // English only. Each row: what it is, then one cell per column.
  compare: {
    title: { lead: "Why agencies pick TORCH.", rest: "Side by side." },
    feature: "Feature", // names the first column for screen readers (its header is blank)
    yes: "Yes", // read in place of a check mark on its own
    columns: ["TORCH", "A DIY CRM", "Doing it by hand"],
    // `torch`: the words after the check mark ("" for the check alone)
    rows: [
      { name: "Replies on WhatsApp in seconds", torch: "", diy: "Add-on", hand: "When you're free" },
      { name: "Books the call for you", torch: "", diy: "If you build it", hand: "Back and forth" },
      { name: "Follows up until they reply", torch: "", diy: "If you build it", hand: "If you remember" },
      { name: "Set up for you", torch: "In 7 days", diy: "Weeks, by you", hand: "Never" },
      { name: "Support in English and Arabic", torch: "Real people", diy: "Ticket queue", hand: "None" },
    ],
    cta: "Try TORCH free",
  },

  how: {
    title: {
      lead: "Live in 7 days.", // warm white
      rest: "We do the hard part.", // muted
    },
    // In order. `tone` picks the card colours.
    steps: [
      {
        tone: "cream",
        label: "Day 1",
        title: "A 20-minute call",
        text: "Tell us how enquiries reach you today. We open your account live.",
      },
      {
        tone: "dark",
        label: "Days 2–6",
        title: "We build everything",
        text: "WhatsApp, Instagram, email, calendar and follow-ups, connected by our team.",
      },
      {
        tone: "orange",
        label: "Day 7 · Live",
        title: "You answer first",
        text: "Every enquiry answered, booked and followed up. You step in to close.",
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

  // English only. Before the FAQ.
  offer: {
    eyebrow: "The offer",
    title: { lead: "Everything. Set up for you.", rest: "Free for 14 days." },
    text: "Use the full system for 14 days. If it's not for you, cancel before the trial ends and you pay nothing. No contract after that either.",
    // The tools TORCH replaces, crossed out
    receipt: {
      title: { lead: "12 tools.", rest: "One login. One bill." },
      text: "A CRM here, a calendar there, a chatbot nobody finished setting up. TORCH replaces the whole stack.",
      label: "What you stop paying for",
      tools: [
        "CRM & pipeline",
        "Shared inbox",
        "Booking calendar",
        "AI chat assistant",
        "Email campaigns",
        "WhatsApp tool",
        "Social planner",
        "Funnel builder",
        "Review requests",
        "Invoices",
        "Automations",
        "Reports",
      ],
      total: { label: "TORCH, set up for you", value: "One plan" },
    },
    // What you get, with the button
    card: {
      title: "TORCH for your agency",
      badge: "14 DAYS FREE",
      points: [
        "Your own TORCH account, built by our team",
        "WhatsApp, Instagram, Messenger and email in one inbox",
        "Instant replies and call booking, 24/7",
        "Pipeline, follow-ups, invoices and payments",
        "Campaigns, Google reviews and reports",
        "Mobile app for iOS and Android",
        "Real people on support, in English and Arabic",
      ],
      footer: "Setup: included · Contract: none · Plan: chosen with you on the call",
      cta: "Claim my 14 free days",
    },
  },

  faq: {
    title: { lead: "Questions?", rest: "Straight answers." } as string | TwoToneTitle,
    // `id` marks the answers the switches in src/content/flags.ts add to
    items: [
      {
        q: "We already have a CRM. Why switch?",
        a: "Does yours answer WhatsApp at midnight, book the call and chase the reply? If not, it's a contact list. TORCH does the work, and our team sets it up.",
      },
      {
        q: "Do I need to set anything up?",
        a: "No. Our team sets everything up in 7 days. You answer clients and show up to calls.",
      },
      {
        q: "Will clients feel they're talking to a bot?",
        a: "No. Your assistant replies instantly and books the call, then you take over when it matters.",
      },
      {
        q: "Does it work with WhatsApp?",
        a: "Yes. We connect your WhatsApp during setup.",
      },
      {
        id: "price",
        q: "How much does it cost?",
        a: "14 days free first. Then one monthly plan with setup included, picked with you on the call.",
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
      lead: "Your next client is messaging right now.", // black
      rest: "Start answering first today.", // orange
    },
    sub: "Full access for 14 days. Our team sets it up with you. Cancel before day 14 and you pay nothing.",
    whatsapp: "Or message us on WhatsApp",
    note: "", // the check row (trial.book.checks) takes its place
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

type EnglishOnly = "trial" | "stats" | "features" | "compare" | "offer"

/** The three cards and one number after the hero: the Arabic page only (the English one has stats + features). */
export type InsideCopy = {
  title: TwoToneTitle
  /** Exactly 3, in this order (icons by key in inside-section.tsx) */
  cards: { key: InsideCardKey; title: string; text: string }[]
  /** One sourced number (link in inside-section.tsx). The report's name and year stay as published. */
  stat: string
  statSource: string
}

export type Dictionary = Omit<typeof en, EnglishOnly> &
  Partial<Pick<typeof en, EnglishOnly>> & { inside?: InsideCopy }
export type BookingDict = Dictionary["booking"]
