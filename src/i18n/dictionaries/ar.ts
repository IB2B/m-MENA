// Arabic text of the page: the main language, shown at / (English, same keys: en.ts, at /en).
// Modern Standard Arabic for UAE / Gulf agency owners, with the same wording as the Arabic CRM site
// (crm-lp). Western digits (20, 85%), as business pages in the Gulf use. The rules in en.ts apply here too.

import type { Dictionary } from "@/i18n/dictionaries/en"

export const ar: Dictionary = {
  meta: {
    title: "TORCH للوكالات | نظام CRM نجهّزه لك بالكامل",
    description: "نظام CRM نجهّزه لك بالكامل. المكالمات وواتساب والحجوزات والتقييمات في تطبيق واحد. جاهز خلال أسبوع، بلا عقود.",
  },

  header: {
    brand: { name: "TORCH", by: "من Intelligent B2B", homeLabel: "TORCH من Intelligent B2B، الصفحة الرئيسية" },
    navCta: "احجز مكالمة",
    language: "اللغة",
  },

  crm: {
    href: "https://crm.intelligentb2b.com/ar",
    label: "شاهد نظام CRM",
    more: "شاهد كل ما يقدّمه TORCH",
  },

  cta: {
    label: "احجز مكالمة إعداد مجانية",
    moneyBackNote: "20 دقيقة · بلا عقود · ضمان استرداد المال خلال 30 يومًا",
  },

  hero: {
    eyebrow: "لوكالات التسويق والمبيعات",
    headline: {
      lead: "العميل يختار الوكالة التي ترد أولًا.",
      rest: "ومع TORCH، أنت الأول دائمًا.",
      underline: "دائمًا",
    },
    sub: "يرد TORCH على كل استفسار خلال ثوانٍ، ويحجز المكالمة، ويتابع العميل نيابةً عنك. وفريقنا يجهّز لك كل شيء خلال أسبوع.",
    screenshotAlt:
      "صندوق الوارد المشترك في TORCH: المحادثات غير المقروءة، ومحادثة بريد إلكتروني في الوسط، وبيانات جهة الاتصال، مع إخفاء الأسماء.",
    video: {
      playLabel: "شغّل الفيديو مع الصوت: كيف تكسب الوكالات عملاء أكثر مع TORCH",
      posterTitle: "كيف تكسب الوكالات عملاء أكثر مع TORCH",
      languageNote: "بالإنجليزية",
      length: "0:31",
      lengthLabel: "المدة: 31 ثانية",
      controls: {
        play: "تشغيل",
        pause: "إيقاف مؤقت",
        replay: "إعادة التشغيل",
        mute: "كتم الصوت",
        unmute: "تشغيل الصوت",
        fullscreen: "ملء الشاشة",
        exitFullscreen: "الخروج من ملء الشاشة",
        seek: "موضع الفيديو",
      },
    },
    note: "تجربة مجانية لمدة 14 يومًا. بلا عقود. دعم بالعربية والإنجليزية.",
    trust: "يجهّزه لك فريق حقيقي، لا نظام تذاكر.",
    teamLabel: "فريق الإعداد لدينا",
    founder: {
      line: "في الفيديو: {name}، {role}",
      role: "TODO role",
    },
  },

  inside: {
    title: {
      lead: "TORCH يتابع العملاء.",
      rest: "وأنت تُتمّ الصفقات.",
    },
    cards: [
      {
        key: "answer",
        title: "يرد خلال ثوانٍ",
        text: "واتساب وإنستغرام والبريد وموقعك في صندوق وارد واحد. مساعد ذكي يرد فورًا، ثم يستلم فريقك المحادثة.",
      },
      {
        key: "book",
        title: "يحجز المكالمة",
        text: "يختار العميل وقتًا من تقويمك، وتصله تذكيرات على واتساب حتى لا ينسى الموعد.",
      },
      {
        key: "followup",
        title: "يتابع حتى يرد العميل",
        text: "لن يُنسى أي عرض أرسلته. رسائل المتابعة تصل تلقائيًا عبر واتساب والبريد.",
      },
    ],
    stat: "85% من سكان الإمارات يريدون من الشركات أن توفّر التواصل عبر واتساب.",
    statSource: "Zbooni & YouGov, 2024",
  },

  how: {
    title: {
      lead: "جاهز خلال أسبوع.",
      rest: "ونحن نتولى الجزء الصعب.",
    },
    steps: [
      {
        tone: "cream",
        label: "اليوم 1",
        title: "احجز مكالمة من 20 دقيقة",
        text: "ننظر معًا كيف يصل إليك العملاء اليوم.",
      },
      {
        tone: "dark",
        label: "الأيام 2–6",
        title: "نجهّز كل شيء",
        text: "واتساب وإنستغرام والبريد والتقويم والمتابعات. لا تحتاج إلى فعل أي شيء.",
      },
      {
        tone: "orange",
        label: "اليوم 7",
        title: "تبدأ العمل",
        text: "كل عميل جديد يصله رد خلال ثوانٍ. وأنت تتولى المكالمات.",
      },
    ],
  },

  // Hidden until every TODO holds a real agency's words and numbers (SHOW_PROOF in src/content/flags.ts)
  proof: {
    eyebrow: "وكالات تستخدم TORCH",
    title: { lead: "وكالات حقيقية.", rest: "أرقام حقيقية." },
    results: [
      { value: "TODO", label: "TODO" },
      { value: "TODO", label: "TODO" },
      { value: "TODO", label: "TODO" },
    ],
    cards: [
      { quote: "TODO quote", name: "TODO name", role: "TODO role", agency: "TODO agency", city: "TODO city" },
      { quote: "TODO quote", name: "TODO name", role: "TODO role", agency: "TODO agency", city: "TODO city" },
      { quote: "TODO quote", name: "TODO name", role: "TODO role", agency: "TODO agency", city: "TODO city" },
    ],
  },

  faq: {
    title: "أسئلة تطرحها علينا الوكالات.",
    items: [
      {
        q: "لدينا نظام CRM بالفعل. لماذا ننتقل؟",
        a: "معظم الوكالات التي نتحدث معها يتوزع عملاؤها المحتملون بين واتساب والرسائل الخاصة والبريد وجدول بيانات. يجمعهم TORCH في صندوق وارد واحد ويتابعهم نيابةً عنك، فلا يضيع أحد.",
      },
      {
        q: "هل عليّ إعداد أي شيء بنفسي؟",
        a: "لا. يجهّز فريقنا كل شيء خلال أسبوع. وفي اليوم السابع نشرح لك كل شيء وتبدأ باستخدامه.",
      },
      {
        q: "هل يعمل مع واتساب؟",
        a: "نعم. واتساب هو قلب TORCH، ونربطه لك أثناء الإعداد.",
      },
      {
        id: "price",
        q: "كم التكلفة؟",
        a: "تبدأ بتجربة مجانية لمدة 14 يومًا. إذا ألغيت قبل انتهائها فلن تدفع شيئًا، وإلا تبدأ خطتك الشهرية، شاملة الإعداد وبلا عقود. نوضح لك الخطة المناسبة لوكالتك خلال المكالمة.",
      },
      {
        id: "contract",
        q: "هل هناك عقد؟",
        a: "لا. يمكنك الإلغاء في أي وقت.",
      },
    ],
    priceFrom: "ابتداءً من {price} يورو شهريًا، شاملة الإعداد.",
    moneyBack: "وإذا لم يناسبك خلال أول 30 يومًا، نعيد إليك مالك.",
  },

  book: {
    title: {
      lead: "عميلك القادم يبحث عنك الآن.",
      rest: "كن أول من يرد.",
    },
    sub: "اختر وقتًا لمكالمة مجانية مدتها 20 دقيقة.",
    whatsapp: "أو راسلنا على واتساب",
    note: "تجربة مجانية لمدة 14 يومًا · الإعداد مشمول · إلغاء في أي وقت",
  },

  booking: {
    bookingPageUrl: "https://crm.intelligentb2b.com/ar/book?source=agency-landing",
    steps: ["اختر الوقت", "بياناتك", "تم التأكيد"],
    stepsShort: ["الوقت", "بياناتك", "التأكيد"],

    timesShownIn: "الأوقات معروضة بتوقيت",
    changeTimezone: "تغيير",
    timezoneLabel: "منطقتك الزمنية",
    loading: "جارٍ تحميل الأوقات المتاحة…",
    noSlots: "لا توجد أوقات متاحة خلال الثلاثين يومًا القادمة. راسلنا على واتساب وسنجد لك موعدًا.",
    loadError: "تعذّر تحميل الأوقات المتاحة.",
    retry: "حاول مرة أخرى",
    openBookingPage: "افتح صفحة الحجز",
    newTab: "(يُفتح في علامة تبويب جديدة)",
    prevMonth: "الشهر السابق",
    nextMonth: "الشهر التالي",
    pickDay: "اختر يومًا لعرض الأوقات المتاحة.",
    timesOn: "الأوقات المتاحة يوم {date}",
    unavailable: "غير متاح",
    slotTaken: "عذرًا، حجز شخص آخر هذا الوقت للتو. يرجى اختيار وقت آخر.",

    yourCall: "مكالمتك",
    changeTime: "تغيير الوقت",
    firstName: "الاسم الأول",
    lastName: "اسم العائلة",
    company: "اسم الوكالة",
    email: "البريد الإلكتروني",
    phone: "الهاتف (واتساب)",
    countryCode: "رمز الدولة",
    message: "هل هناك شيء يجب أن نعرفه قبل المكالمة؟",
    optional: "اختياري",
    consent: "أوافق على تلقي رسائل من TORCH عبر واتساب والرسائل النصية والبريد الإلكتروني. يمكنني إيقافها في أي وقت. راجع {privacy}.",
    privacyLink: "سياسة الخصوصية",
    privacyHref: "https://crm.intelligentb2b.com/ar/privacy",
    submit: "تأكيد المكالمة",
    submitting: "جارٍ حجز مكالمتك…",

    fieldErrors: {
      required: "يرجى ملء هذا الحقل.",
      invalid: "يرجى التحقق من هذا الحقل.",
      invalidEmail: "يرجى إدخال بريد إلكتروني صالح.",
      invalidPhone: "يرجى إدخال رقم هاتف صالح.",
      tooLong: "النص طويل جدًا.",
    },
    errors: {
      invalid: "يرجى التحقق من الحقول المحددة.",
      slot_taken: "عذرًا، حجز شخص آخر هذا الوقت للتو. يرجى اختيار وقت آخر.",
      rate_limited: "حجوزات كثيرة جدًا من هذا الاتصال. حاول لاحقًا أو راسلنا على واتساب.",
      unavailable: "الحجز عبر الإنترنت غير متاح حاليًا. افتح صفحة الحجز أو راسلنا على واتساب.",
      failed: "حدث خطأ ولم يتم حجز مكالمتك. يرجى المحاولة مرة أخرى.",
    },

    confirmedTitle: "شكرًا لك يا {name}! تم حجز مكالمتك.",
    confirmedText:
      "سنرسل لك تأكيدًا على واتساب وعبر البريد الإلكتروني، وتذكيرًا قبل المكالمة. خلال المكالمة ننظر كيف يصل إليك العملاء اليوم ونخطط لإعداد حسابك.",
    confirmedChange: "تحتاج إلى تغيير الموعد؟ فقط رد على رسالتنا على واتساب.",
    dateLabel: "التاريخ",
    timeLabel: "الوقت",
    timezoneLabelShort: "المنطقة الزمنية",
    addToCalendar: "أضف إلى التقويم",
    icsTitle: "مكالمة إعداد TORCH مع Intelligent B2B",
    icsDescription: "مكالمتك المجانية لإعداد TORCH. سنتواصل معك عبر واتساب أو البريد الإلكتروني.",
  },

  footer: {
    tagline: "نظام CRM نجهّزه لك بالكامل. المكالمات وواتساب والحجوزات والتقييمات في تطبيق واحد.",
    // Registered company details: the same in every language, shown left to right (site-footer.tsx)
    company:
      "© 2026 TORCH by Intelligent B2B Group SRL · Aleea Avrig, Nr. 3, Sector 2, 021851 Bucharest, Romania · VAT RO51222966",
    links: [
      { label: "سياسة الخصوصية", href: "https://crm.intelligentb2b.com/ar/privacy" },
      { label: "سياسة ملفات تعريف الارتباط", href: "https://crm.intelligentb2b.com/ar/cookie-policy" },
    ],
  },

  consent: {
    label: "اختيار ملفات تعريف الارتباط",
    text: "نستخدم أدوات التحليل لمعرفة كيف تُستخدم هذه الصفحة، وفقط إذا سمحت بذلك.",
    policy: { label: "سياسة ملفات تعريف الارتباط", href: "https://crm.intelligentb2b.com/ar/cookie-policy" },
    allow: "السماح",
    decline: "لا، شكرًا",
  },
}
