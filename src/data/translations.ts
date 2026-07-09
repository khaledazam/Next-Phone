export type Language = "en" | "ar";

export interface TranslationDictionary {
  // Navbar
  navProducts: string;
  navOffers: string;
  navCompare: string;
  navInstallments: string;
  navAIAssistant: string;
  navBranches: string;
  navFAQ: string;
  navWhatsApp: string;
  navBook: string;

  // Hero
  heroBadge: string;
  heroTitle1: string;
  heroTitleGradient: string;
  heroTitle2: string;
  heroTitle3: string;
  heroTitle4: string;
  heroTitleGradient2: string;
  heroDesc: string;
  heroBtnProducts: string;
  heroBtnWhatsApp: string;
  heroStatsClients: string;
  heroStatsDevices: string;
  heroStatsBranches: string;
  heroStatsYears: string;
  heroCertBadge: string;
  heroCertText: string;

  // Brands
  brandsBadge: string;

  // Features (Why Choose Us)
  featuresBadge: string;
  featuresTitle: string;
  featuresDesc: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
  feature4Title: string;
  feature4Desc: string;
  feature5Title: string;
  feature5Desc: string;
  feature6Title: string;
  feature6Desc: string;

  // Products
  prodBadge: string;
  prodTitle: string;
  prodDesc: string;
  prodDiscountBadge: string;
  prodStockIn: string;
  prodStockLow: string;
  prodColorLabel: string;
  prodStorageLabel: string;
  prodBookBtn: string;
  prodBookTitle: string;
  prodBookDesc: string;
  prodFormName: string;
  prodFormNamePl: string;
  prodFormPhone: string;
  prodFormPhonePl: string;
  prodFormBranch: string;
  prodFormBranchPl: string;
  prodFormNotes: string;
  prodFormNotesPl: string;
  prodFormSubmit: string;
  prodFormSuccessTitle: string;
  prodFormSuccessDesc: string;
  prodFormClose: string;
  prodFormCode: string;

  // Compare
  compBadge: string;
  compTitle: string;
  compDesc: string;
  compDevice1: string;
  compDevice2: string;
  compDevice3: string;
  compSelectPl: string;
  compHeaderSpec: string;
  compRowBrand: string;
  compRowPrice: string;
  compRowProcessor: string;
  compRowDisplay: string;
  compRowRefresh: string;
  compRowRam: string;
  compRowStorage: string;
  compRowCamera: string;
  compRowBattery: string;
  compRowAI: string;
  compBookBtn: string;

  // Offers
  offersBadge: string;
  offersTitle: string;
  offersDesc: string;
  offersTimerLabel: string;
  offersTimerDesc: string;
  offersTimerDays: string;
  offersTimerHours: string;
  offersTimerMins: string;
  offersTimerSecs: string;
  offersTimerExpired: string;
  offersTermsLabel: string;
  offersPromoLabel: string;
  offersCopyBtn: string;
  offersCopiedBtn: string;
  offersClaimBtn: string;

  // Installments
  instBadge: string;
  instTitle: string;
  instDesc: string;
  instCalculatorTitle: string;
  instSelectPhone: string;
  instSelectPartner: string;
  instSelectDuration: string;
  instMonthlyFee: string;
  instCalculatorDesc: string;
  instSubmitBtn: string;
  instTimelineTitle: string;
  instTimelineDesc: string;
  instFormTitle: string;
  instFormDesc: string;
  instFormNationalId: string;
  instFormNationalIdPl: string;
  instFormSubmitSuccessTitle: string;
  instFormSubmitSuccessDesc: string;
  instDocTitle: string;
  instDoc1Title: string;
  instDoc1Desc: string;
  instDoc2Title: string;
  instDoc2Desc: string;
  instDoc3Title: string;
  instDoc3Desc: string;
  instPartnersTitle: string;

  // AI Assistant
  aiBadge: string;
  aiTitle: string;
  aiDesc: string;
  aiWelcomeMsg: string;
  aiErrorMessage: string;
  aiSampleQ1: string;
  aiSampleQ2: string;
  aiSampleQ3: string;
  aiSampleQ4: string;
  aiHeaderName: string;
  aiOnlineStatus: string;
  aiLoaderText: string;
  aiInputPl: string;
  aiResetChat: string;

  // Branches
  branchBadge: string;
  branchTitle: string;
  branchDesc: string;
  branchActiveView: string;
  branchDirections: string;
  branchWhatsApp: string;
  branchHoursLabel: string;
  branchPhoneLabel: string;

  // Testimonials
  testBadge: string;
  testTitle: string;
  testDesc: string;
  testBoughtLabel: string;

  // FAQ
  faqBadge: string;
  faqTitle: string;
  faqDesc: string;

  // CTA
  ctaBadge: string;
  ctaTitle: string;
  ctaDesc: string;
  ctaBtnWhatsApp: string;
  ctaBtnCall: string;

  // Footer
  footerAbout: string;
  footerStayUpgraded: string;
  footerEmailPl: string;
  footerExploreTitle: string;
  footerExploreLink1: string;
  footerExploreLink2: string;
  footerExploreLink3: string;
  footerExploreLink4: string;
  footerBranchesTitle: string;
  footerLegalTitle: string;
  footerLegalLink1: string;
  footerLegalLink2: string;
  footerLegalLink3: string;
  footerLegalLink4: string;
  footerCopyright: string;
  footerSuccessSub: string;
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    navProducts: "Products",
    navOffers: "Offers",
    navCompare: "Compare",
    navInstallments: "Installments",
    navAIAssistant: "AI Assistant",
    navBranches: "Branches",
    navFAQ: "FAQ",
    navWhatsApp: "WhatsApp Sales",
    navBook: "Book Device",

    heroBadge: "Luxury Tech Experience",
    heroTitle1: "The",
    heroTitleGradient: "Smartest",
    heroTitle2: "Place",
    heroTitle3: "To Buy Your Next",
    heroTitle4: "Phone",
    heroTitleGradient2: "Phone",
    heroDesc: "Skip the markup. Order direct from Egypt's premium verified smartphone hub. Secure booking, custom zero-interest bank installments, and live AI advice at your fingertips.",
    heroBtnProducts: "View Products",
    heroBtnWhatsApp: "WhatsApp Sales",
    heroStatsClients: "Clients Served",
    heroStatsDevices: "Devices Sold",
    heroStatsBranches: "Branches",
    heroStatsYears: "Years Active",
    heroCertBadge: "Cyan Certified",
    heroCertText: "100% Original Device",

    brandsBadge: "Authorized Partner & Certified Reseller",

    featuresBadge: "Why Choose Us",
    featuresTitle: "Certified Store Excellence",
    featuresDesc: "We are dedicated to providing the ultimate buying experience, merging virtual booking flexibility with physical store trust.",
    feature1Title: "100% Original Devices",
    feature1Desc: "Every device in our inventory is factory sealed, official local/international stock, and certified authentic.",
    feature2Title: "Official Agent Warranty",
    feature2Desc: "All products come covered with a certified 12 to 24-month local brand agent warranty for peace of mind.",
    feature3Title: "Express Same-Day Delivery",
    feature3Desc: "Order online and get your phone delivered straight to your doorstep within 3-6 hours inside Cairo, Giza, and Alex.",
    feature4Title: "Top Trade-In Valuation",
    feature4Desc: "Swap your older smartphone for a new device and receive an additional valuation bonus of up to $200 instantly.",
    feature5Title: "Certified Luxury Stores",
    feature5Desc: "Experience premier physical service. Our lounges offer device testing tables and coffee lounges.",
    feature6Title: "Elite After-Sale Support",
    feature6Desc: "Our dedicated support team is available 24/7 on WhatsApp and phone calls to assist with setups and inquiries.",

    prodBadge: "Certified Stock",
    prodTitle: "Featured Flagships",
    prodDesc: "Inspect premium smartphones and book instantly. Pay securely inside the store upon device pick up.",
    prodDiscountBadge: "OFF",
    prodStockIn: "In Stock",
    prodStockLow: "Only {stock} left",
    prodColorLabel: "Color",
    prodStorageLabel: "Storage capacity",
    prodBookBtn: "Book Device",
    prodBookTitle: "Reserve Device",
    prodBookDesc: "Fill in your details below to hold this phone. No online payment required.",
    prodFormName: "Full Name",
    prodFormNamePl: "e.g. Ahmed Ali",
    prodFormPhone: "Mobile Number",
    prodFormPhonePl: "e.g. +20 100 000 0000",
    prodFormBranch: "Pickup Location",
    prodFormBranchPl: "Select physical branch",
    prodFormNotes: "Additional requests (Optional)",
    prodFormNotesPl: "e.g. Please call me before confirmation",
    prodFormSubmit: "Confirm Reservation",
    prodFormSuccessTitle: "Device Booked!",
    prodFormSuccessDesc: "Your booking was registered with our CRM. Use code {code} upon pickup. We hold device for 24 hours.",
    prodFormClose: "Close",
    prodFormCode: "Booking Code",

    compBadge: "Specifications Battle",
    compTitle: "Compare Flagships",
    compDesc: "Select side-by-side models to analyze hardware specs, battery limits, cameras, and embedded AI engines.",
    compDevice1: "Device 1",
    compDevice2: "Device 2",
    compDevice3: "Device 3",
    compSelectPl: "Select Phone",
    compHeaderSpec: "Spec Dimension",
    compRowBrand: "Brand",
    compRowPrice: "Base Price",
    compRowProcessor: "Processor",
    compRowDisplay: "Display Size",
    compRowRefresh: "Refresh Rate",
    compRowRam: "RAM Support",
    compRowStorage: "Storage Tiers",
    compRowCamera: "Camera Specs",
    compRowBattery: "Battery Capacity",
    compRowAI: "AI Capabilities",
    compBookBtn: "Book",

    offersBadge: "Exclusive Promotions",
    offersTitle: "Offers & Deals",
    offersDesc: "Claim exclusive discount rewards, trade-in valuation bonuses, and zero-fee financing programs.",
    offersTimerLabel: "Flash Deal Ends In",
    offersTimerDesc: "Limited quantities remaining. Act fast.",
    offersTimerDays: "D",
    offersTimerHours: "H",
    offersTimerMins: "M",
    offersTimerSecs: "S",
    offersTimerExpired: "Offer Expired!",
    offersTermsLabel: "Terms & Rules",
    offersPromoLabel: "Use Promo Code",
    offersCopyBtn: "Copy Code",
    offersCopiedBtn: "Copied!",
    offersClaimBtn: "Claim Offer",

    instBadge: "Smart Financing",
    instTitle: "Flexible Installments",
    instDesc: "Upgrade your smartphone today with zero hassle. Select terms that fit your budget with Egypt's largest banks.",
    instCalculatorTitle: "Installment Calculator",
    instSelectPhone: "Select Smartphone",
    instSelectPartner: "Financing Partner",
    instSelectDuration: "Duration (Months)",
    instMonthlyFee: "Monthly Fee",
    instCalculatorDesc: "Calculated for {product} over {months} months via {bank}.",
    instSubmitBtn: "Submit Installment Request",
    instTimelineTitle: "Smart Financing Process",
    instTimelineDesc: "Upgrade step by step.",
    instFormTitle: "Apply for Installments",
    instFormDesc: "Please provide your contact and validation details to begin the credit scoring process.",
    instFormNationalId: "National ID (14 digits)",
    instFormNationalIdPl: "29012345678901",
    instFormSubmitSuccessTitle: "Request Submitted!",
    instFormSubmitSuccessDesc: "Your installment proposal has been logged with code {code}. Our credit coordinators will contact you within 2 hours.",
    instDocTitle: "Required Documentation",
    instDoc1Title: "Valid National ID",
    instDoc1Desc: "Must be valid for at least 3 months. Photocopy accepted.",
    instDoc2Title: "Credit Card or Income Verification",
    instDoc2Desc: "For banking plans. Or ValU active account profile.",
    instDoc3Title: "Utility Bill (Optional)",
    instDoc3Desc: "Electricity or water bill dated within last 3 months if credit score requires.",
    instPartnersTitle: "Financing Providers",

    aiBadge: "AI Recommendation Engine",
    aiTitle: "Cyan Tech Assistant",
    aiDesc: "Discuss your requirements with our simulator bot. It cross-references specs to find your ideal phone.",
    aiWelcomeMsg: "Hello! I am your Cyan AI Assistant. Describe your needs (e.g., 'Best camera under $800' or 'I want a gaming phone') and I'll find your perfect flagship.",
    aiErrorMessage: "Sorry, I ran into a CRM server query timeout. Please try again.",
    aiSampleQ1: "I need a great gaming phone.",
    aiSampleQ2: "Best camera under $800.",
    aiSampleQ3: "Which phone has the best battery?",
    aiSampleQ4: "Show me Nothing phones.",
    aiHeaderName: "Cyan AI Agent",
    aiOnlineStatus: "Online CRM Simulator",
    aiLoaderText: "Analyzing specs...",
    aiInputPl: "Ask anything about phones...",
    aiResetChat: "Reset Chat",

    branchBadge: "Physical Lounges",
    branchTitle: "Store Locations",
    branchDesc: "Visit our physical locations to inspect mockups, finalize trade-ins, and receive expert support.",
    branchActiveView: "Active View",
    branchDirections: "Directions",
    branchWhatsApp: "WhatsApp",
    branchHoursLabel: "Daily",
    branchPhoneLabel: "Phone",

    testBadge: "Customer Reviews",
    testTitle: "What Clients Say",
    testDesc: "Check real experiences from verified customers who bought devices or requested installment financing plans.",
    testBoughtLabel: "Bought",

    faqBadge: "Support Desk",
    faqTitle: "Frequently Asked",
    faqDesc: "Got questions? We have answers. If you need immediate assistance, speak directly to our branch managers via WhatsApp.",

    ctaBadge: "Premium Upgrade",
    ctaTitle: "Ready to Upgrade Your Smartphone Experience?",
    ctaDesc: "Reserve your device online for free, compute custom monthly installments, or talk to our certified support agents for direct purchase advice.",
    ctaBtnWhatsApp: "Chat on WhatsApp",
    ctaBtnCall: "Call +20 2 2392 0000",

    footerAbout: "Experience smartphone shopping redefined. We offer original certified devices, custom financial structures, and AI-assisted selections across our physical stores and high-converting CRM portal.",
    footerStayUpgraded: "Stay Upgraded",
    footerEmailPl: "Enter your email",
    footerExploreTitle: "Explore Store",
    footerExploreLink1: "Featured Phones",
    footerExploreLink2: "Exclusive Offers",
    footerExploreLink3: "Compare Specs",
    footerExploreLink4: "Installment Matrix",
    footerBranchesTitle: "Our Branches",
    footerLegalTitle: "Legal Info",
    footerLegalLink1: "Privacy Policy",
    footerLegalLink2: "Terms of Service",
    footerLegalLink3: "Warranty Policy",
    footerLegalLink4: "Sitemap",
    footerCopyright: "Cyan Mobile. All rights reserved.",
    footerSuccessSub: "Success! You have been subscribed.",
  },
  ar: {
    navProducts: "المنتجات",
    navOffers: "العروض",
    navCompare: "المقارنة",
    navInstallments: "التقسيط",
    navAIAssistant: "المساعد الذكي",
    navBranches: "الفروع",
    navFAQ: "الأسئلة الشائعة",
    navWhatsApp: "مبيعات واتساب",
    navBook: "حجز جهاز",

    heroBadge: "تجربة تكنولوجية فاخرة",
    heroTitle1: "المكان",
    heroTitleGradient: "الأذكى",
    heroTitle2: "لشراء",
    heroTitle3: "هاتفك الذكي",
    heroTitle4: "القادم",
    heroTitleGradient2: "الهاتف",
    heroDesc: "تسوّق مباشرة من الموزّع المعتمد والأول في مصر. حجز آمن للأجهزة، خطط تقسيط بنكي بدون فوائد، ومساعد ذكي يبسط لك اختيار مواصفاتك.",
    heroBtnProducts: "عرض المنتجات",
    heroBtnWhatsApp: "مبيعات واتساب",
    heroStatsClients: "عميل يثق بنا",
    heroStatsDevices: "هاتف تم بيعه",
    heroStatsBranches: "فروع نشطة",
    heroStatsYears: "عام من الخبرة",
    heroCertBadge: "معتمد من سيان",
    heroCertText: "أجهزة أصلية 100%",

    brandsBadge: "شريك رسمي وموزع معتمد",

    featuresBadge: "لماذا تختارنا",
    featuresTitle: "تميز المتجر المعتمد",
    featuresDesc: "نحن ملتزمون بتقديم أفضل تجربة شراء تجمع بين مرونة الحجز الإلكتروني وموثوقية المعارض الفعلية.",
    feature1Title: "أجهزة أصلية 100%",
    feature1Desc: "جميع الهواتف في مخازننا جديدة تماماً، ومصممة للوكيل المحلي أو الدولي ومعتمدة بالكامل.",
    feature2Title: "ضمان الوكيل الرسمي",
    feature2Desc: "جميع المنتجات مشمولة بضمان رسمي من وكيل الماركة لمدة تتراوح بين 12 إلى 24 شهراً.",
    feature3Title: "شحن سريع في نفس اليوم",
    feature3Desc: "احجز هاتف أونلاين واحصل عليه على باب منزلك في غضون 3-6 ساعات داخل القاهرة والجيزة والإسكندرية.",
    feature4Title: "أعلى تقييم للاستبدال",
    feature4Desc: "استبدل هاتفك القديم بآخر جديد واحصل على بونص إضافي يصل لـ 200 دولار فوراً.",
    feature5Title: "صالات عرض فاخرة",
    feature5Desc: "عش التجربة بنفسك في فروعنا الفاخرة التي توفر منصات لتجربة الأجهزة واستراحات مخصصة للعملاء.",
    feature6Title: "دعم فني متميز بعد البيع",
    feature6Desc: "فريق الدعم الفني متواجد لمساعدتك 24/7 عبر واتساب والاتصال لتوجيهك في إعداد جهازك.",

    prodBadge: "مخزون معتمد",
    prodTitle: "أقوى الهواتف الرائدة",
    prodDesc: "تصفح أحدث الهواتف واحجز جهازك فوراً. الدفع والاستلام يتم بأمان داخل صالات العرض.",
    prodDiscountBadge: "خصم",
    prodStockIn: "متوفر بالمخزن",
    prodStockLow: "متبقي {stock} قطع فقط",
    prodColorLabel: "اللون",
    prodStorageLabel: "المساحة التخزينية",
    prodBookBtn: "حجز الجهاز الآن",
    prodBookTitle: "حجز وتأكيد الجهاز",
    prodBookDesc: "املأ بياناتك أدناه لحجز الهاتف. لا يتطلب أي دفع إلكتروني مسبق.",
    prodFormName: "الاسم بالكامل",
    prodFormNamePl: "مثال: أحمد مهدي",
    prodFormPhone: "رقم الموبايل",
    prodFormPhonePl: "مثال: 01000000000",
    prodFormBranch: "مكان الاستلام",
    prodFormBranchPl: "اختر الفرع الأقرب إليك",
    prodFormNotes: "طلبات إضافية (اختياري)",
    prodFormNotesPl: "مثال: يرجى الاتصال بي قبل تأكيد الحجز",
    prodFormSubmit: "تأكيد الحجز",
    prodFormSuccessTitle: "تم حجز الجهاز بنجاح!",
    prodFormSuccessDesc: "تم تسجيل حجزك في نظام الـ CRM بنجاح. كود الحجز الخاص بك هو {code}. يسري الحجز لمدة 24 ساعة.",
    prodFormClose: "إغلاق",
    prodFormCode: "كود الحجز",

    compBadge: "صراع المواصفات",
    compTitle: "مقارنة الهواتف الرائدة",
    compDesc: "اختر وقارن المواصفات التقنية، الشاشة، البطارية، الكاميرا، ومعالجات الذكاء الاصطناعي جنباً إلى جنب.",
    compDevice1: "الهاتف الأول",
    compDevice2: "الهاتف الثاني",
    compDevice3: "الهاتف الثالث",
    compSelectPl: "اختر الهاتف",
    compHeaderSpec: "المواصفات التقنية",
    compRowBrand: "العلامة التجارية",
    compRowPrice: "السعر الأساسي",
    compRowProcessor: "المعالج",
    compRowDisplay: "حجم الشاشة",
    compRowRefresh: "معدل التحديث",
    compRowRam: "الذاكرة العشوائية (RAM)",
    compRowStorage: "السعات التخزينية",
    compRowCamera: "الكاميرات",
    compRowBattery: "البطارية",
    compRowAI: "ميزات الذكاء الاصطناعي",
    compBookBtn: "حجز",

    offersBadge: "خصومات حصرية",
    offersTitle: "العروض والتصفيات",
    offersDesc: "استفد من كوبونات الخصم الفورية، بونص الاستبدال الهائل، وبرامج التمويل بدون فوائد.",
    offersTimerLabel: "ينتهي العرض السريع خلال",
    offersTimerDesc: "الكمية المتاحة محدودة جداً. احجز الآن.",
    offersTimerDays: "يوم",
    offersTimerHours: "ساعة",
    offersTimerMins: "دقيقة",
    offersTimerSecs: "ثانية",
    offersTimerExpired: "انتهى العرض!",
    offersTermsLabel: "الشروط والأحكام",
    offersPromoLabel: "استخدم كود الخصم",
    offersCopyBtn: "نسخ الكود",
    offersCopiedBtn: "تم النسخ!",
    offersClaimBtn: "طلب العرض الآن",

    instBadge: "تمويل ذكي",
    instTitle: "خطط تقسيط مرنة",
    instDesc: "احصل على هاتفك الآن وسدد لاحقاً بخطط سداد تناسب ميزانيتك عبر كبرى البنوك والجهات التمويلية بمصر.",
    instCalculatorTitle: "حاسبة التقسيط",
    instSelectPhone: "اختر الهاتف",
    instSelectPartner: "جهة التقسيط",
    instSelectDuration: "مدة التقسيط (أشهر)",
    instMonthlyFee: "القسط الشهري",
    instCalculatorDesc: "محسوب لجهاز {product} على {months} شهراً عبر {bank}.",
    instSubmitBtn: "تقديم طلب تقسيط",
    instTimelineTitle: "خطوات التمويل الذكي",
    instTimelineDesc: "امتلك هاتفك بخطوات بسيطة.",
    instFormTitle: "طلب تقسيط جهاز",
    instFormDesc: "يرجى ملء بيانات الاتصال والتحقق الشخصي لبدء تقييم الحد الائتماني الخاص بك.",
    instFormNationalId: "الرقم القومي (14 رقم)",
    instFormNationalIdPl: "29012345678901",
    instFormSubmitSuccessTitle: "تم تقديم طلبك بنجاح!",
    instFormSubmitSuccessDesc: "تم تسجيل طلب التقسيط برقم {code}. سيتواصل معك منسق الائتمان خلال ساعتين كحد أقصى.",
    instDocTitle: "المستندات المطلوبة",
    instDoc1Title: "بطاقة الرقم القومي",
    instDoc1Desc: "يجب أن تكون سارية لمدة 3 أشهر على الأقل. تقبل صورة البطاقة.",
    instDoc2Title: "إثبات الدخل أو بطاقة الائتمان",
    instDoc2Desc: "لخطط التقسيط البنكي. أو حساب مفعل على تطبيق ValU.",
    instDoc3Title: "إيصال مرافق (اختياري)",
    instDoc3Desc: "إيصال كهرباء أو مياه حديث إذا تطلب التقييم الائتماني ذلك.",
    instPartnersTitle: "شركاء التمويل والتقسيط",

    aiBadge: "محرك توصيات الذكاء الاصطناعي",
    aiTitle: "مساعد سيان الذكي",
    aiDesc: "تحدث مع المساعد الافتراضي الخاص بنا، وسيقوم بتحليل احتياجاتك وترشيح الهاتف الأمثل لك.",
    aiWelcomeMsg: "مرحباً بك! أنا مساعدك الذكي في متجر سيان. أخبرني بما تبحث عنه (مثال: 'أفضل كاميرا تحت 800 دولار' أو 'أريد هاتفاً قوياً للألعاب') وسأرشح لك أفضل الخيارات.",
    aiErrorMessage: "نعتذر، واجهنا مشكلة في الاتصال بنظام CRM. يرجى المحاولة مجدداً.",
    aiSampleQ1: "أريد هاتفاً ممتازاً للألعاب والسرعة.",
    aiSampleQ2: "أريد أفضل كاميرا تحت 800 دولار.",
    aiSampleQ3: "أي هاتف يمتلك أفضل عمر بطارية؟",
    aiSampleQ4: "اعرض لي هواتف براند Nothing.",
    aiHeaderName: "مساعد سيان الذكي",
    aiOnlineStatus: "نظام محاكاة الـ CRM",
    aiLoaderText: "جاري تحليل المواصفات...",
    aiInputPl: "اسألني أي شيء عن الهواتف...",
    aiResetChat: "إعادة ضبط المحادثة",

    branchBadge: "صالات العرض الفعلية",
    branchTitle: "عناوين فروعنا",
    branchDesc: "شرفنا بزيارة فروعنا لمعاينة الهواتف، إتمام صفقات الاستبدال، والحصول على دعم مباشر.",
    branchActiveView: "الفرع المعروض حالياً",
    branchDirections: "الاتجاهات (خرائط Google)",
    branchWhatsApp: "مراسلة واتساب",
    branchHoursLabel: "يومياً",
    branchPhoneLabel: "التليفون",

    testBadge: "آراء العملاء",
    testTitle: "قالوا عن متجر سيان",
    testDesc: "شاهد تقييمات وتجارب عملائنا الفعليين الذين قاموا بحجز هواتف أو الاستفادة من برامج التقسيط المريح.",
    testBoughtLabel: "اشترى هاتف",

    faqBadge: "مكتب الدعم المباشر",
    faqTitle: "الأسئلة الأكثر شيوعاً",
    faqDesc: "لديك استفسارات؟ لدينا إجابات كافية. إذا كنت بحاجة لمساعدة فورية، راسل مدراء فروعنا مباشرة عبر واتساب.",

    ctaBadge: "ترقية حصرية",
    ctaTitle: "هل أنت مستعد لترقية هاتفك الذكي وتجربتك اليوم؟",
    ctaDesc: "احجز جهازك المفضل مجاناً، أو احسب قسطك الشهري، أو تحدث مباشرة مع مستشاري التبيعة لتحديد خيارك الأمثل.",
    ctaBtnWhatsApp: "مراسلة مبيعات واتساب",
    ctaBtnCall: "اتصل بنا: 23920000 2 20+",

    footerAbout: "تسوّق ذكي وشراء موثوق للأجهزة الذكية الأصلية. نوفر أجهزة رائدة معتمدة، أنظمة تقسيط مريحة، وترشيحات قائمة على الذكاء الاصطناعي عبر معارضنا ونظام الـ CRM المتكامل.",
    footerStayUpgraded: "ابق على اطلاع بالأحدث",
    footerEmailPl: "أدخل بريدك الإلكتروني",
    footerExploreTitle: "أقسام المتجر",
    footerExploreLink1: "الهواتف الرائدة",
    footerExploreLink2: "العروض الحالية",
    footerExploreLink3: "مقارنة المواصفات",
    footerExploreLink4: "حاسبة التقسيط",
    footerBranchesTitle: "فروعنا المعتمدة",
    footerLegalTitle: "الشروط والأحكام",
    footerLegalLink1: "سياسة الخصوصية",
    footerLegalLink2: "شروط الاستخدام",
    footerLegalLink3: "سياسات الضمان",
    footerLegalLink4: "خريطة الموقع",
    footerCopyright: "سيان موبايل. جميع الحقوق محفوظة.",
    footerSuccessSub: "نجاح! تم تسجيل بريدك الإلكتروني بنجاح.",
  },
};
