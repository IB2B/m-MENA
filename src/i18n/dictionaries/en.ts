// All text of the page (English only), section by section. Numbers, stat
// sources, links and switches are not here: they live in the sections and in src/content/.
// {name}-style placeholders are filled in by the page; keep them as they are.
//
// Written for UAE / Gulf agency owners (Dec 2026): British spelling (enquiry), no shaming or
// "you're losing" hooks, no pressure or countdowns, the AI keeps the conversation warm until a person
// steps in, never replaces the team.

export type InsideCardKey = "inbox" | "bookings" | "followups" | "campaigns" | "reviews" | "payments"
export type HowTone = "cream" | "dark" | "orange"
export type StatKey = "whatsapp-wanted" | "whatsapp-fastest" | "real-person" | "trust"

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
    sub: "Every WhatsApp, Instagram and website enquiry answered in seconds, booked into your calendar and followed up for you. Our team sets it all up in a week.",
    intro: "Watch the short video to see how.", // shown only with the video (HERO_MEDIA = "video")
    // Screen-reader description of the app screenshot under the headline (HERO_MEDIA = "screenshot")
    screenshotAlt:
      "TORCH team inbox: unread conversations on the left, an email thread in the middle and the contact's details on the right, with names blurred.",
    video: {
      playLabel: "Play the video with sound: how agencies sign more clients with TORCH",
      posterTitle: "How agencies sign more clients with TORCH", // on the title card (no cover image)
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
    note: "20 minutes with our team. No contracts. Support in English and Arabic.",
    trust: "Set up by a real team, not a ticket queue.",
    teamLabel: "Our setup team", // names the row of faces for screen readers
    founder: {
      line: "In the video: {name}, {role}",
      role: "TODO role", // e.g. "Founder of Intelligent B2B"
    },
  },

  stats: {
    eyebrow: "The numbers",
    title: {
      lead: "You give clients your best work.", // black
      rest: "Your own growth deserves the same.", // grey
    },
    sub: "Client work comes first. TORCH makes sure new business never waits.",
    // The text after each number (numbers and links are in stats-section.tsx)
    items: {
      "whatsapp-wanted": "of UAE residents want businesses to offer WhatsApp.",
      "whatsapp-fastest": "say WhatsApp is the easiest way to get a quick, accurate answer from a business.",
      "real-person": "would rather deal with a real person than a chatbot.",
      trust: "say trust is important or critical when deciding what to buy.",
    } satisfies Record<StatKey, string>,
    // Source under each stat (links in stats-section.tsx). {people} is a number, formatted per language.
    // Report titles and years stay as published.
    sources: {
      "whatsapp-wanted": "Zbooni & YouGov, {people} UAE residents, 2024",
      "whatsapp-fastest": "Zbooni & YouGov, {people} UAE residents, 2024",
      "real-person": "Zbooni & YouGov, {people} UAE residents, 2024",
      trust: "Edelman Trust Barometer 2026, UAE edition",
    } satisfies Record<StatKey, string>,
    source: "Source:", // read by screen readers before each source
    newTab: "(opens in a new tab)", // read by screen readers after each source
    closing:
      "TORCH answers every enquiry in seconds, books the call while they're still interested and follows up until they reply. You take it from there.",
    link: "See what's inside",
  },

  inside: {
    eyebrow: "Inside TORCH",
    title: {
      lead: "Everything you need to sign more clients.", // black
      rest: "In one app.", // grey
    },
    sub: "Our team sets it all up in a week. You answer leads and close deals.",
    closeUp: "Close-up",
    pipeline: {
      title: "Every deal in sight",
      text: "A simple pipeline from first message to signed client.",
      columns: ["New lead", "Call booked", "Client signed"], // exactly 3
    },
    assistant: {
      title: "Leads answered at 11pm",
      text: "Your assistant replies instantly and books the call, so you step in when it matters.",
      steps: ["New lead", "AI replies", "Call booked"], // exactly 3, short: they sit in one row on phones
    },
    // 6 small tiles, in this order (icons by key in inside-section.tsx)
    cards: [
      { key: "inbox", title: "No lead lost in your DMs", text: "WhatsApp, Instagram, Facebook and email in one inbox. Missed calls get a text back." },
      { key: "bookings", title: "Discovery calls that happen", text: "Online booking with automatic WhatsApp reminders. Fewer no-shows." },
      { key: "followups", title: "No proposal goes cold", text: "Automatic follow-ups on WhatsApp and email until they reply." },
      { key: "campaigns", title: "Old leads come back", text: "WhatsApp, SMS and email campaigns to everyone who said 'not now'." },
      { key: "reviews", title: "More 5-star reviews", text: "Happy clients get asked for a Google review automatically." },
      { key: "payments", title: "Get paid on time", text: "Send payment links and invoices from the same app." },
    ] as { key: InsideCardKey; title: string; text: string }[],
    plus: "Plus websites and funnels, social media planner and a mobile app.",
  },

  how: {
    eyebrow: "How it works",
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
        text: "We look at how leads reach you today and build your first booking page live on the call.",
      },
      {
        tone: "dark",
        label: "Days 2–6",
        title: "We set everything up",
        text: "Your WhatsApp, Instagram, email and calendar connected. Pipeline, follow-ups and reminders ready. You don't touch anything.",
      },
      {
        tone: "orange",
        label: "Day 7 · Live",
        title: "You start closing",
        text: "Every new lead gets an answer in seconds and a follow-up until they reply. You just show up to the calls.",
      },
    ] as { tone: HowTone; label: string; title: string; text: string }[],
    // Note under the button: "Setup included · No contracts · Support in Italiano, English, Français and العربية"
    note: { before: "Setup included · No contracts · Support in", and: "and" },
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
    eyebrow: "FAQ",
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
        q: "We're a sales agency, not a marketing agency. Is it for us?",
        a: "Yes. If your job is turning conversations into booked calls and signed deals, TORCH is built for exactly that.",
      },
      {
        id: "price",
        q: "How much does it cost?",
        a: "One monthly plan, setup included, no contracts. We'll show you the right plan for your agency on the call.",
      },
      {
        id: "contract",
        q: "Is there a contract?",
        a: "No. Cancel anytime.",
      },
      {
        q: "Is my data safe?",
        a: "Yes. TORCH is GDPR compliant and your data stays yours.",
      },
      {
        q: "What language is support in?",
        a: "Real people, in Italiano, English, Français and العربية.",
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
    sub: "Book a 20-minute call. We set up your account live, and you're closing with TORCH in a week.",
    whatsapp: "Or message us on WhatsApp",
    note: "Setup included · No contracts · Cancel anytime",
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
      "We'll send you a confirmation on WhatsApp and email, and a reminder before the call. On the call we set up your TORCH account live with you.",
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
