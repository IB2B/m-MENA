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
    navCta: "ابدأ مجانًا",
    language: "اللغة",
  },

  crm: {
    href: "https://crm.intelligentb2b.com/ar",
    label: "شاهد نظام CRM",
    more: "شاهد كل ما يقدّمه TORCH",
  },

  cta: {
    label: "ابدأ تجربتي المجانية لمدة 14 يومًا",
    moneyBackNote: "20 دقيقة · بلا عقود · ضمان استرداد المال خلال 30 يومًا",
  },

  trial: {
    topBar: {
      text: "14 يومًا مجانًا · الإعداد مشمول · بلا عقود · دعم بالعربية و",
      otherLanguage: "English",
      link: "ابدأ تجربتك المجانية",
    },
    call: { label: "احجز مكالمة إعداد", href: "https://crm.intelligentb2b.com/ar/book?source=agency-landing" },
    heroChecks: ["وصول كامل لمدة 14 يومًا", "الإعداد مشمول", "بلا عقود", "دعم بالعربية والإنجليزية"],
    book: {
      formTitle: "ابدأ تجربتك المجانية لمدة 14 يومًا",
      talkFirst: "تفضّل أن نتحدث أولًا؟",
      talkLink: "احجز مكالمة إعداد من 20 دقيقة",
      checks: ["14 يومًا مجانًا", "الإعداد مشمول", "بلا عقود"],
    },
  },

  hero: {
    eyebrow: "لوكالات التسويق والمبيعات في الإمارات",
    headline: {
      lead: "رد على كل عميل خلال ثوانٍ.",
      rest: "وأتمّ الصفقة قبل أن يرد منافسوك.",
      underline: "",
    },
    sub: "يرد TORCH فورًا على كل استفسار عبر واتساب وإنستغرام وموقعك، ويحجز المكالمة، ويتابع العميل حتى يوافق. جرّب النظام الكامل مجانًا لمدة 14 يومًا، وفريقنا يجهّزه لك.",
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
    trust: "يجهّزه لك فريق حقيقي، لا نظام تذاكر.",
    teamLabel: "فريق الإعداد لدينا",
    founder: {
      line: "في الفيديو: {name}، {role}",
      role: "TODO role",
    },
  },

  stats: {
    title: { lead: "في الإمارات، السرعة تكسب العميل.", rest: "وهذا هو الدليل." },
    items: [
      { value: "85%", label: "من سكان الإمارات يريدون التواصل مع الشركات عبر واتساب." },
      { value: "88%", label: "يرون أن واتساب أسهل طريقة للحصول على رد سريع ودقيق." },
      { value: "87%", label: "يفضّلون شخصًا حقيقيًا على روبوت. يرد TORCH بسرعة، ثم يسلّمك المحادثة." },
      { value: "21x", label: "فرصة أعلى لتأهيل العميل عندما ترد خلال 5 دقائق بدلًا من 30." },
    ],
    sources: {
      label: "المصادر:",
      linked: "Zbooni & YouGov، 1,000 من سكان الإمارات، 2024",
      rest: "Lead Response Management Study (Oldroyd / InsideSales.com)",
    },
    cta: "جرّبه مجانًا لمدة 14 يومًا",
  },

  features: {
    eyebrow: "من أول رسالة حتى توقيع العميل",
    title: { lead: "كل ما تحتاجه لكسب العميل.", rest: "في تطبيق واحد." },
    steps: [
      { title: "الرد", text: "مساعدك يرد خلال ثوانٍ، ليلًا ونهارًا." },
      { title: "الحجز", text: "يختار العميل موعدًا من المحادثة مباشرة." },
      { title: "المتابعة", text: "متابعة تلقائية عبر واتساب والبريد حتى يرد العميل." },
      { title: "إتمام الصفقة", text: "كل صفقاتك في مسار واحد، مع قيمة كل صفقة." },
      { title: "التوصية بك", text: "طلب تقييم على Google بعد كل مشروع." },
    ],
    closing: "فريقنا يجهّز كل شيء. وأنت لا تلمس أي إعداد تقني.",
    cta: "ابدأ تجربتي المجانية",
    more: { text: "تريد معرفة المزيد من الميزات؟", link: "احجز مكالمة" },
  },

  compare: {
    title: { lead: "لماذا تختار الوكالات TORCH؟", rest: "مقارنة مباشرة." },
    feature: "الميزة",
    yes: "نعم",
    columns: ["TORCH", "CRM تجهّزه بنفسك", "العمل اليدوي"],
    rows: [
      { name: "يرد على واتساب خلال ثوانٍ", torch: "", diy: "إضافة مدفوعة", hand: "عندما تتفرغ" },
      { name: "يحجز المكالمة لك", torch: "", diy: "إذا أعددته بنفسك", hand: "رسائل ذهابًا وإيابًا" },
      { name: "يتابع حتى يرد العميل", torch: "", diy: "إذا أعددته بنفسك", hand: "إذا تذكرت" },
      { name: "يُجهَّز لك", torch: "خلال 7 أيام", diy: "أسابيع من عملك", hand: "أبدًا" },
      { name: "دعم بالعربية والإنجليزية", torch: "أشخاص حقيقيون", diy: "نظام تذاكر", hand: "لا يوجد" },
    ],
    cta: "جرّب TORCH مجانًا",
  },

  how: {
    title: {
      lead: "جاهز خلال 7 أيام.",
      rest: "ونحن نتولى الجزء الصعب.",
    },
    steps: [
      {
        tone: "cream",
        label: "اليوم 1",
        title: "مكالمة من 20 دقيقة",
        text: "أخبرنا كيف تصلك الاستفسارات اليوم، ونفتح حسابك خلال المكالمة.",
      },
      {
        tone: "dark",
        label: "الأيام 2–6",
        title: "نجهّز كل شيء",
        text: "واتساب وإنستغرام والبريد والتقويم والمتابعات، يربطها لك فريقنا.",
      },
      {
        tone: "orange",
        label: "اليوم 7 · جاهز للعمل",
        title: "أنت أول من يرد",
        text: "كل استفسار يُرد عليه ويُحجز ويُتابع. وأنت تتدخل لإتمام الصفقة.",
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

  offer: {
    eyebrow: "العرض",
    title: { lead: "كل شيء، جاهز لك.", rest: "مجانًا لمدة 14 يومًا." },
    text: "استخدم النظام الكامل لمدة 14 يومًا. إذا لم يناسبك، ألغِ قبل انتهاء التجربة ولن تدفع شيئًا. وبعدها أيضًا لا يوجد أي عقد.",
    receipt: {
      title: { lead: "12 أداة.", rest: "دخول واحد. فاتورة واحدة." },
      text: "CRM هنا، وتقويم هناك، وروبوت محادثة لم يُكمل أحد إعداده. TORCH يحل محلها جميعًا.",
      label: "ما ستتوقف عن الدفع مقابله",
      tools: [
        "CRM ومسار المبيعات",
        "صندوق وارد مشترك",
        "تقويم الحجوزات",
        "مساعد محادثة ذكي",
        "حملات البريد",
        "أداة واتساب",
        "جدولة المنشورات",
        "منشئ صفحات البيع",
        "طلبات التقييم",
        "الفواتير",
        "الأتمتة",
        "التقارير",
      ],
      total: { label: "TORCH، نجهّزه لك", value: "خطة واحدة" },
    },
    card: {
      title: "TORCH لوكالتك",
      badge: "14 يومًا مجانًا",
      points: [
        "حساب TORCH خاص بك، يجهّزه فريقنا",
        "واتساب وإنستغرام وماسنجر والبريد في صندوق وارد واحد",
        "ردود فورية وحجز مكالمات على مدار الساعة",
        "مسار المبيعات والمتابعات والفواتير والمدفوعات",
        "الحملات وتقييمات Google والتقارير",
        "تطبيق جوال لنظامي iOS وAndroid",
        "دعم من أشخاص حقيقيين، بالعربية والإنجليزية",
      ],
      footer: "الإعداد: مشمول · العقد: لا يوجد · الخطة: نختارها معك خلال المكالمة",
      cta: "احصل على 14 يومًا مجانًا",
    },
  },

  faq: {
    title: { lead: "لديك أسئلة؟", rest: "إجابات واضحة." },
    items: [
      {
        q: "لدينا نظام CRM بالفعل. لماذا ننتقل؟",
        a: "هل يرد نظامك على واتساب عند منتصف الليل، ويحجز المكالمة، ويتابع العميل حتى يرد؟ إن لم يكن كذلك، فهو مجرد قائمة جهات اتصال. TORCH يقوم بالعمل، وفريقنا يجهّزه لك.",
      },
      {
        q: "هل عليّ إعداد أي شيء؟",
        a: "لا. يجهّز فريقنا كل شيء خلال 7 أيام. وأنت ترد على العملاء وتحضر المكالمات.",
      },
      {
        q: "هل سيشعر العملاء بأنهم يتحدثون إلى روبوت؟",
        a: "لا. يرد مساعدك فورًا ويحجز المكالمة، ثم تتولى أنت المحادثة عندما يكون الأمر مهمًا.",
      },
      {
        q: "هل يعمل مع واتساب؟",
        a: "نعم. نربط واتساب الخاص بك أثناء الإعداد.",
      },
      {
        id: "price",
        q: "كم التكلفة؟",
        a: "أول 14 يومًا مجانًا. بعدها خطة شهرية واحدة تشمل الإعداد، نختارها معك خلال المكالمة.",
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
      lead: "عميلك القادم يراسلك الآن.",
      rest: "كن أول من يرد، من اليوم.",
    },
    sub: "وصول كامل لمدة 14 يومًا. فريقنا يجهّزه معك. ألغِ قبل اليوم 14 ولن تدفع شيئًا.",
    whatsapp: "أو راسلنا على واتساب",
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
