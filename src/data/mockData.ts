export interface Product {
  id: string;
  name: string;
  nameAr?: string;
  brand: string;
  price: number;
  discount: number; // in percentage
  storage: string[]; // e.g., ["128GB", "256GB", "512GB"]
  ram: string[]; // e.g., ["8GB", "12GB"]
  camera: string;
  cameraAr?: string;
  battery: string;
  batteryAr?: string;
  processor: string;
  processorAr?: string;
  display: string;
  displayAr?: string;
  refreshRate: string;
  refreshRateAr?: string;
  colors: { name: string; nameAr?: string; hex: string }[];
  images: string[];
  stock: number;
  branchAvailability: string[];
  branchAvailabilityAr?: string[];
  isFeatured?: boolean;
}

export interface Offer {
  id: string;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  badge: string;
  badgeAr?: string;
  countdownDate?: string; // ISO format or date string
  discountLabel: string;
  discountLabelAr?: string;
  type: "installment" | "trade-in" | "cashback" | "gift";
  terms: string[];
  termsAr?: string[];
}

export interface Branch {
  id: string;
  name: string;
  nameAr?: string;
  city: string;
  cityAr?: string;
  address: string;
  addressAr?: string;
  workingHours: string;
  workingHoursAr?: string;
  phone: string;
  mapEmbedUrl: string; // placeholder map url
  whatsappNumber: string;
}

export interface Review {
  id: string;
  name: string;
  nameAr?: string;
  avatar: string;
  rating: number;
  comment: string;
  commentAr?: string;
  deviceBought: string;
  deviceBoughtAr?: string;
  date: string;
  dateAr?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  questionAr?: string;
  answer: string;
  answerAr?: string;
}

export const BRANDS = [
  "Apple",
  "Samsung",
  "Xiaomi",
  "Honor",
  "Oppo",
  "Realme",
  "Huawei",
  "Nothing",
  "Vivo",
  "Infinix",
  "Tecno"
];

export const mockProducts: Product[] = [
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    nameAr: "آيفون 15 برو ماكس",
    brand: "Apple",
    price: 1399,
    discount: 10,
    storage: ["256GB", "512GB", "1TB"],
    ram: ["8GB"],
    camera: "48MP Main + 12MP Ultra Wide + 12MP 5x Telephoto",
    cameraAr: "كاميرا أساسية 48 ميجابكسل + 12 ميجابكسل الترا وايد + 12 ميجابكسل تليفوتوغرافي 5x",
    battery: "4441 mAh",
    batteryAr: "4441 مللي أمبير",
    processor: "A17 Pro Chip (3nm)",
    processorAr: "شريحة A17 برو (3 نانومتر)",
    display: "6.7-inch Super Retina XDR OLED",
    displayAr: "شاشة 6.7 بوصة سوبر ريتنا XDR OLED",
    refreshRate: "120Hz (ProMotion)",
    refreshRateAr: "120 هرتز (برو موشن)",
    colors: [
      { name: "Titanium Gray", nameAr: "رمادي تيتانيوم", hex: "#8E8E93" },
      { name: "Titanium Black", nameAr: "أسود تيتانيوم", hex: "#1C1C1E" },
      { name: "Titanium Blue", nameAr: "أزرق تيتانيوم", hex: "#2C3E50" },
      { name: "Titanium White", nameAr: "أبيض تيتانيوم", hex: "#F2F2F7" }
    ],
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1695048133031-6927956cf575?q=80&w=600&auto=format&fit=crop"
    ],
    stock: 12,
    branchAvailability: ["Downtown Cairo", "Alexandria Corniche", "Giza Pyramids"],
    branchAvailabilityAr: ["وسط البلد القاهرة", "كورنيش الإسكندرية", "أهرامات الجيزة"],
    isFeatured: true
  },
  {
    id: "samsung-s24-ultra",
    name: "Galaxy S24 Ultra",
    nameAr: "جالاكسي S24 الترا",
    brand: "Samsung",
    price: 1299,
    discount: 15,
    storage: ["256GB", "512GB", "1TB"],
    ram: ["12GB"],
    camera: "200MP Main + 50MP + 12MP + 10MP Quad Camera",
    cameraAr: "كاميرا رباعية 200 ميجابكسل + 50 ميجابكسل + 12 ميجابكسل + 10 ميجابكسل",
    battery: "5000 mAh",
    batteryAr: "5000 مللي أمبير",
    processor: "Snapdragon 8 Gen 3 for Galaxy",
    processorAr: "سنابدراجون 8 الجيل الثالث للجالاكسي",
    display: "6.8-inch Dynamic AMOLED 2X",
    displayAr: "شاشة 6.8 بوصة ديناميك أموليد 2X",
    refreshRate: "120Hz Adaptive",
    refreshRateAr: "120 هرتز تكيفي",
    colors: [
      { name: "Titanium Yellow", nameAr: "أصفر تيتانيوم", hex: "#EAD6B3" },
      { name: "Titanium Violet", nameAr: "بنفسجي تيتانيوم", hex: "#4E3E56" },
      { name: "Titanium Gray", nameAr: "رمادي تيتانيوم", hex: "#7A7C7E" },
      { name: "Titanium Black", nameAr: "أسود تيتانيوم", hex: "#2A2A2A" }
    ],
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=600&auto=format&fit=crop"
    ],
    stock: 8,
    branchAvailability: ["Downtown Cairo", "Giza Pyramids"],
    branchAvailabilityAr: ["وسط البلد القاهرة", "أهرامات الجيزة"],
    isFeatured: true
  },
  {
    id: "nothing-phone-2",
    name: "Nothing Phone (2)",
    nameAr: "نثينج فون (2)",
    brand: "Nothing",
    price: 699,
    discount: 5,
    storage: ["128GB", "256GB", "512GB"],
    ram: ["8GB", "12GB"],
    camera: "50MP Main + 50MP Ultra Wide",
    cameraAr: "كاميرا أساسية 50 ميجابكسل + 50 ميجابكسل الترا وايد",
    battery: "4700 mAh",
    batteryAr: "4700 مللي أمبير",
    processor: "Snapdragon 8+ Gen 1",
    processorAr: "سنابدراجون 8+ الجيل الأول",
    display: "6.7-inch LTPO OLED",
    displayAr: "شاشة 6.7 بوصة LTPO OLED",
    refreshRate: "120Hz",
    refreshRateAr: "120 هرتز",
    colors: [
      { name: "Dark Gray", nameAr: "رمادي داكن", hex: "#353535" },
      { name: "White", nameAr: "أبيض", hex: "#FFFFFF" }
    ],
    images: [
      "https://images.unsplash.com/photo-1691138243615-568eb8e622eb?q=80&w=600&auto=format&fit=crop"
    ],
    stock: 5,
    branchAvailability: ["Downtown Cairo", "Alexandria Corniche"],
    branchAvailabilityAr: ["وسط البلد القاهرة", "كورنيش الإسكندرية"],
    isFeatured: true
  },
  {
    id: "xiaomi-14-ultra",
    name: "Xiaomi 14 Ultra",
    nameAr: "شاومي 14 الترا",
    brand: "Xiaomi",
    price: 1199,
    discount: 8,
    storage: ["512GB"],
    ram: ["16GB"],
    camera: "50MP Leica Quad Camera with 1-inch sensor",
    cameraAr: "كاميرا لايكا رباعية 50 ميجابكسل بحساس 1 بوصة",
    battery: "5000 mAh",
    batteryAr: "5000 مللي أمبير",
    processor: "Snapdragon 8 Gen 3",
    processorAr: "سنابدراجون 8 الجيل الثالث",
    display: "6.73-inch WQHD+ AMOLED",
    displayAr: "شاشة 6.73 بوصة WQHD+ أموليد",
    refreshRate: "120Hz LTPO",
    refreshRateAr: "120 هرتز LTPO",
    colors: [
      { name: "Black", nameAr: "أسود", hex: "#000000" },
      { name: "White", nameAr: "أبيض", hex: "#FFFFFF" }
    ],
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop"
    ],
    stock: 3,
    branchAvailability: ["Alexandria Corniche"],
    branchAvailabilityAr: ["كورنيش الإسكندرية"],
    isFeatured: true
  },
  {
    id: "honor-magic-6-pro",
    name: "Honor Magic 6 Pro",
    nameAr: "هونر ماجيك 6 برو",
    brand: "Honor",
    price: 1099,
    discount: 12,
    storage: ["512GB"],
    ram: ["12GB"],
    camera: "180MP Telephoto + 50MP Main + 50MP Ultra Wide",
    cameraAr: "كاميرا تليفوتوغرافي 180 ميجابكسل + 50 ميجابكسل أساسية + 50 ميجابكسل الترا وايد",
    battery: "5600 mAh (Silicon-carbon)",
    batteryAr: "5600 مللي أمبير (سيليكون-كربون)",
    processor: "Snapdragon 8 Gen 3",
    processorAr: "سنابدراجون 8 الجيل الثالث",
    display: "6.8-inch LTPO Curved OLED",
    displayAr: "شاشة منحنية 6.8 بوصة LTPO OLED",
    refreshRate: "120Hz",
    refreshRateAr: "120 هرتز",
    colors: [
      { name: "Epi Green", nameAr: "أخضر ربيعي", hex: "#7E9080" },
      { name: "Black", nameAr: "أسود", hex: "#1C1C1E" }
    ],
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600&auto=format&fit=crop"
    ],
    stock: 6,
    branchAvailability: ["Downtown Cairo", "Giza Pyramids"],
    branchAvailabilityAr: ["وسط البلد القاهرة", "أهرامات الجيزة"],
    isFeatured: false
  },
  {
    id: "oppo-find-x7-ultra",
    name: "Oppo Find X7 Ultra",
    nameAr: "أوبو فايند X7 الترا",
    brand: "Oppo",
    price: 999,
    discount: 0,
    storage: ["256GB", "512GB"],
    ram: ["12GB", "16GB"],
    camera: "50MP Hasselblad Quad Main Camera",
    cameraAr: "كاميرا هاسيلبلاد رباعية بدقة 50 ميجابكسل",
    battery: "5000 mAh",
    batteryAr: "5000 مللي أمبير",
    processor: "Snapdragon 8 Gen 3",
    processorAr: "سنابدراجون 8 الجيل الثالث",
    display: "6.82-inch AMOLED 2K",
    displayAr: "شاشة 6.82 بوصة أموليد 2K",
    refreshRate: "120Hz LTPO",
    refreshRateAr: "120 هرتز LTPO",
    colors: [
      { name: "Ocean Blue", nameAr: "أزرق محيطي", hex: "#1A365D" },
      { name: "Sepia Brown", nameAr: "بني خريفي", hex: "#5C4033" },
      { name: "Tailored Black", nameAr: "أسود كربوني", hex: "#1E1E1E" }
    ],
    images: [
      "https://images.unsplash.com/photo-1565849906661-ca9608b8d896?q=80&w=600&auto=format&fit=crop"
    ],
    stock: 4,
    branchAvailability: ["Downtown Cairo", "Alexandria Corniche", "Giza Pyramids"],
    branchAvailabilityAr: ["وسط البلد القاهرة", "كورنيش الإسكندرية", "أهرامات الجيزة"],
    isFeatured: false
  },
  {
    id: "realme-gt-5-pro",
    name: "Realme GT 5 Pro",
    nameAr: "ريلمي GT 5 برو",
    brand: "Realme",
    price: 649,
    discount: 10,
    storage: ["256GB", "512GB"],
    ram: ["12GB", "16GB"],
    camera: "50MP Main + 50MP Periscope + 8MP Wide",
    cameraAr: "كاميرا 50 ميجابكسل أساسية + 50 ميجابكسل بيريسكوب + 8 ميجابكسل وايد",
    battery: "5400 mAh",
    batteryAr: "5400 مللي أمبير",
    processor: "Snapdragon 8 Gen 3",
    processorAr: "سنابدراجون 8 الجيل الثالث",
    display: "6.78-inch AMOLED 1.5K",
    displayAr: "شاشة 6.78 بوصة أموليد 1.5K",
    refreshRate: "144Hz",
    refreshRateAr: "144 هرتز",
    colors: [
      { name: "Red Rock", nameAr: "أحمر صخري", hex: "#B85A3C" },
      { name: "Bright Moon", nameAr: "أبيض قمري", hex: "#EAEAEA" },
      { name: "Starry Night", nameAr: "ليل نجومي", hex: "#232323" }
    ],
    images: [
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=600&auto=format&fit=crop"
    ],
    stock: 15,
    branchAvailability: ["Giza Pyramids"],
    branchAvailabilityAr: ["أهرامات الجيزة"],
    isFeatured: false
  }
];

export const mockOffers: Offer[] = [
  {
    id: "timer-offer-1",
    title: "Summer Flash Deal: iPhone 15 Pro Max",
    titleAr: "عرض الصيف السريع: آيفون 15 برو ماكس",
    description: "Get a direct 10% discount + a free Apple 20W charger adapter and an original silicon case.",
    descriptionAr: "احصل على خصم مباشر 10% + رأس شاحن أصلي من أبل بقوة 20 واط وكفر سيليكون هدية.",
    badge: "Limited Time",
    badgeAr: "وقت محدود",
    countdownDate: (() => {
      const d = new Date();
      d.setDate(d.getDate() + 3);
      return d.toISOString();
    })(),
    discountLabel: "Save $140",
    discountLabelAr: "وفر 140$",
    type: "gift",
    terms: ["Offer valid while stocks last", "Applicable on cash and installment payments", "Cannot be combined with other offers"],
    termsAr: ["العرض ساري حتى نفاد الكمية", "قابل للتطبيق على الكاش والتقسيط", "لا يمكن دمجه مع عروض أخرى"]
  },
  {
    id: "installment-offer-1",
    title: "0% Interest Installment Scheme",
    titleAr: "برنامج تقسيط بدون فوائد 0%",
    description: "Upgrade your phone today and pay over 12 months with absolute zero interest, zero down payment, and zero admin fees.",
    descriptionAr: "امتلك هاتف أحلامك اليوم وقسّط على 12 شهراً بـ 0% فوائد، 0% مقدم، وبدون مصاريف إدارية.",
    badge: "Smart Financing",
    badgeAr: "تمويل ذكي",
    discountLabel: "0% Interest",
    discountLabelAr: "0% فوائد",
    type: "installment",
    terms: ["Available for selected bank cards (CIB, ValU, NBE, Banque Misr)", "Minimum purchase of $500", "Valid for all brands"],
    termsAr: ["متاح لبطاقات بنوك محددة (CIB، فاليو، البنك الأهلي، بنك مصر)", "الحد الأدنى للشراء 500 دولار", "ساري على جميع البراندات"]
  },
  {
    id: "tradein-offer-1",
    title: "Supreme Trade-In Offer",
    titleAr: "العرض الفائق لاستبدال الهواتف",
    description: "Bring in your old phone (in any condition) and get an extra valuation bonus of up to $200 towards any new device.",
    descriptionAr: "هات تلفونك القديم (بأي حالة) واحصل على بونص إضافي لتقييمه يصل لـ 200 دولار يُخصم من سعر هاتفك الجديد.",
    badge: "Trade & Upgrade",
    badgeAr: "استبدل ورقِّي",
    discountLabel: "+$200 Valuation",
    discountLabelAr: "+200$ بونص تقييم",
    type: "trade-in",
    terms: ["Evaluation is subject to store inspection", "Valuation deducted from the new device price", "Valid at all branch locations"],
    termsAr: ["التقييم خاضع للفحص الفني داخل الفرع", "يُخصم بونص التقييم من سعر الجهاز الجديد", "ساري في جميع الفروع"]
  },
  {
    id: "cashback-offer-1",
    title: "Cyan Cashback Weekend",
    titleAr: "عطلة الكاش باك من سيان",
    description: "Buy any Samsung Galaxy or Nothing phone and receive an instant 5% cashback directly into your mobile wallet.",
    descriptionAr: "اشترِ أي هاتف سامسونج جالاكسي أو نثينج واحصل فوراً على كاش باك 5% على محفظتك الإلكترونية.",
    badge: "Cashback",
    badgeAr: "كاش باك",
    discountLabel: "5% Instant Cash",
    discountLabelAr: "5% كاش باك فوري",
    type: "cashback",
    terms: ["Applicable on Saturdays and Sundays only", "Max cashback amount is $75 per purchase", "Cashback sent via Instapay or Vodafone Cash"],
    termsAr: ["يسري يومي السبت والأحد فقط", "الحد الأقصى للكاش باك 75 دولار للمشتري الواحد", "يتم التحويل عبر إنستاباي أو فودافون كاش"]
  }
];

export const mockBranches: Branch[] = [
  {
    id: "cairo-downtown",
    name: "Downtown Cairo Branch",
    nameAr: "فرع وسط البلد القاهرة",
    city: "Cairo",
    cityAr: "القاهرة",
    address: "12 Talaat Harb Street, Downtown Cairo, Egypt",
    addressAr: "12 شارع طلعت حرب، وسط البلد، القاهرة، مصر",
    workingHours: "Daily: 10:00 AM - 11:00 PM",
    workingHoursAr: "يومياً: 10:00 صباحاً - 11:00 مساءً",
    phone: "+20 2 2392 0000",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.649363189918!2d31.238466184884873!3d30.046894081881745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145840c2688046ff%3A0xf69c0d3810ec5a02!2sTalaat%20Harb%2C%20Bab%20Al%20Louq%2C%20Abdeen%2C%20Cairo%20Governorate%2C%20Egypt!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s",
    whatsappNumber: "+201000000001"
  },
  {
    id: "alex-corniche",
    name: "Alexandria Corniche Branch",
    nameAr: "فرع كورنيش الإسكندرية",
    city: "Alexandria",
    cityAr: "الإسكندرية",
    address: "244 El Geish Road, Stanley, Alexandria, Egypt",
    addressAr: "244 طريق الجيش، ستانلي، الإسكندرية، مصر",
    workingHours: "Daily: 11:00 AM - 12:00 AM",
    workingHoursAr: "يومياً: 11:00 صباحاً - 12:00 منتصف الليل",
    phone: "+20 3 546 0000",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3412.352495208643!2d29.9535091848569!3d31.231922681466037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f5c4e97eb6ebfb%3A0x6a2b0e7740f90e54!2sStanley%20Bridge!5e0!3m2!1sen!2s!4v1700000000001!5m2!1sen!2s",
    whatsappNumber: "+201000000002"
  },
  {
    id: "giza-pyramids",
    name: "Giza Pyramids Branch",
    nameAr: "فرع أهرامات الجيزة",
    city: "Giza",
    cityAr: "الجيزة",
    address: "88 Pyramids Road, Giza, Egypt",
    addressAr: "88 شارع الهرم، الجيزة، مصر",
    workingHours: "Daily: 10:00 AM - 11:00 PM",
    workingHoursAr: "يومياً: 10:00 صباحاً - 11:00 مساءً",
    phone: "+20 2 3570 0000",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.2185566373787!2d31.186358384885232!3d30.03056088188031!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1458469a489110a1%3A0x11029c017d84a7e8!2sAl%20Haram%2C%20Giza%2C%20Giza%20Governorate%2C%20Egypt!5e0!3m2!1sen!2s!4v1700000000002!5m2!1sen!2s",
    whatsappNumber: "+201000000003"
  }
];

export const mockReviews: Review[] = [
  {
    id: "review-1",
    name: "Youssef Ibrahim",
    nameAr: "يوسف إبراهيم",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
    rating: 5,
    comment: "Absolutely elite service! I requested the installment application for the iPhone 15 Pro Max online, got approved in 2 hours, and picked up the device from the Giza branch the same evening. Outstanding workflow.",
    commentAr: "خدمة فوق الممتازة بصراحة! قدمت على طلب التقسيط للآيفون 15 برو ماكس أونلاين، وجالي الرد بالموافقة في ساعتين بس، واستلمت الجهاز من فرع الجيزة بالليل. نظام منسق ورائع.",
    deviceBought: "iPhone 15 Pro Max",
    deviceBoughtAr: "آيفون 15 برو ماكس",
    date: "June 25, 2026",
    dateAr: "25 يونيو 2026"
  },
  {
    id: "review-2",
    name: "Mariam El-Masry",
    nameAr: "مريم المصري",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    rating: 5,
    comment: "The comparison tool on this website helped me decide between the S24 Ultra and the Xiaomi 14 Ultra. I chose the Samsung S24 Ultra under the 0% interest installment program. Highly professional staff!",
    commentAr: "أداة المقارنة فادتني جداً إني أختار بين S24 الترا وشاومي 14 الترا. اخترت جالاكسي S24 الترا وقسطته ببرنامج الـ 0% فوائد. تعامل المبيعات راقي جداً.",
    deviceBought: "Galaxy S24 Ultra",
    deviceBoughtAr: "جالاكسي S24 الترا",
    date: "July 1, 2026",
    dateAr: "1 يوليو 2026"
  },
  {
    id: "review-3",
    name: "Sherif Nour",
    nameAr: "شريف نور",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    rating: 5,
    comment: "Fantastic trade-in evaluation. I swapped my older Nothing Phone (1) for a brand new Phone (2). They offered a great price and handled all transfer processes smoothly. Highly recommend.",
    commentAr: "أفضل تقييم للمستعمل جربته. بدلت نثينج فون 1 القديم بنثينج فون 2 الجديد. عرضوا سعر عادل جداً وسهلوا كل إجراءات النقل. أنصح بالتعامل معاهم بشدة.",
    deviceBought: "Nothing Phone (2)",
    deviceBoughtAr: "نثينج فون (2)",
    date: "July 4, 2026",
    dateAr: "4 يوليو 2026"
  },
  {
    id: "review-4",
    name: "Dina Farouk",
    nameAr: "دينا فاروق",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
    rating: 4,
    comment: "The AI recommendation assistant suggested exactly the right phone for my budget and requirements. Bought a Realme GT 5 Pro. The battery and display are brilliant.",
    commentAr: "مساعد التوصيات الذكي ساعدني اختار التلفون المناسب بالظبط لميزانيتي واحتياجاتي. اشتريت ريلمي GT 5 برو. البطارية والشاشة خرافية.",
    deviceBought: "Realme GT 5 Pro",
    deviceBoughtAr: "ريلمي GT 5 برو",
    date: "July 6, 2026",
    dateAr: "6 يوليو 2026"
  }
];

export const mockFAQs: FAQItem[] = [
  {
    id: "faq-1",
    question: "Are all mobile devices sold in your branches original and under warranty?",
    questionAr: "هل جميع الهواتف المباعة في فروعكم أصلية وتحت الضمان؟",
    answer: "Absolutely. We are a certified dealer. All of our devices are 100% original, brand new, and come with a standard 1-year local or international warranty depending on the brand and model.",
    answerAr: "بكل تأكيد. نحن موزع معتمد وكيل رسمي لجميع الماركات المعروضة. كل الأجهزة لدينا أصلية 100%، جديدة تماماً بختم المصنع، ومشمولة بضمان رسمي من الوكيل المحلي لمدة عام أو أكثر."
  },
  {
    id: "faq-2",
    question: "How does the online device booking feature work?",
    questionAr: "كيف تعمل ميزة حجز الأجهزة عبر الموقع؟",
    answer: "Simply select your preferred phone, click 'Book Device', choose your closest branch, and fill in your details. We will hold the device for you for up to 24 hours. You can pay inside the branch upon collection.",
    answerAr: "ببساطة اختر الهاتف المفضل واللون والسعة، واضغط على 'حجز جهاز'، ثم حدد الفرع المناسب وأدخل بياناتك. سنقوم بحجز الجهاز باسمك وتعليقه في المخزن لمدة 24 ساعة، وتقوم بالدفع والاستلام مباشرة من الفرع."
  },
  {
    id: "faq-3",
    question: "What banks are available for the 0% interest installment plan?",
    questionAr: "ما هي البنوك والجهات المتاحة لخطط تقسيط الـ 0% فوائد؟",
    answer: "We support a wide range of payment and installment partners. You can split payments with CIB, National Bank of Egypt (NBE), Banque Misr, QNB, ValU, Aman, and Souhoola. Term options range from 6 to 36 months.",
    answerAr: "نوفر برامج تمويلية تناسب الجميع. يمكنك تقسيط مشترياتك عبر بطاقات ائتمان بنك CIB، البنك الأهلي المصري، بنك مصر، بنك QNB، بالإضافة لخدمات التقسيط الاستهلاكي مثل فاليو (ValU)، أمان (Aman)، وسهولة بمدد سداد تتراوح من 6 أشهر إلى 36 شهراً."
  },
  {
    id: "faq-4",
    question: "What documents are required to apply for a phone installment plan?",
    questionAr: "ما هي المستندات المطلوبة لإتمام طلب قسط الهاتف؟",
    answer: "For bank credit cards, no additional documents are needed—just checkout with your card. For services like ValU or Aman, you need a valid National ID, proof of income/employment, and a utility bill (electricity/water) dated within the last 3 months.",
    answerAr: "للتقسيط ببطاقة الائتمان لا تحتاج لأي أوراق، فقط يتم الحجز وتمرير الكارت داخل الفرع. لخدمات مثل فاليو أو أمان، ستحتاج فقط لبطاقة رقم قومي سارية، إثبات دخل أو مفردات مرتب، وإيصال مرافق (كهرباء/مياه) حديث لم يمر عليه 3 أشهر."
  },
  {
    id: "faq-5",
    question: "Can I trade in multiple old phones at the same time?",
    questionAr: "هل يمكنني استبدال أكثر من هاتف قديم في نفس الوقت؟",
    answer: "Yes, you can bring multiple devices to any of our branches. Our specialists will inspect each device and combine their valuations to reduce the price of your new premium smartphone.",
    answerAr: "نعم، يمكنك إحضار أكثر من هاتف لزيارتك في أي فرع. سيقوم خبير الاستبدال بفحص كل هاتف بدقة وتجميع قيم التقييم وتطبيق البونص ليخصم المبلغ الإجمالي بالكامل من قيمة هاتفك الجديد."
  }
];

export const mockStats = [
  { label: "Satisfied Customers", labelAr: "عميل يثق بنا", count: 85000, suffix: "+" },
  { label: "Devices Sold", labelAr: "هاتف تم بيعه", count: 120000, suffix: "+" },
  { label: "Active Branches", labelAr: "فروع نشطة", count: 3, suffix: "" },
  { label: "Years Experience", labelAr: "عام من الخبرة", count: 12, suffix: "+" }
];
