import { mockProducts, mockOffers, mockBranches, Product, Offer, Branch } from "@/data/mockData";

// Helper to simulate API network latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface BookDeviceInput {
  productId: string;
  color: string;
  storage: string;
  branchId: string;
  fullName: string;
  phone: string;
  email?: string;
  notes?: string;
}

export interface InstallmentRequestInput {
  productId: string;
  color: string;
  storage: string;
  fullName: string;
  phone: string;
  nationalId: string;
  bankName: string;
  months: number;
  monthlyInstallment: number;
}

export interface ContactInput {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export interface AIChatInput {
  message: string;
  history: { role: "user" | "assistant"; content: string }[];
}

export interface AIChatResponse {
  message: string;
  suggestedProducts?: Product[];
}

export const crmApi = {
  // GET /products
  getProducts: async (): Promise<Product[]> => {
    await delay(800);
    return [...mockProducts];
  },

  // GET /offers
  getOffers: async (): Promise<Offer[]> => {
    await delay(600);
    return [...mockOffers];
  },

  // GET /branches
  getBranches: async (): Promise<Branch[]> => {
    await delay(500);
    return [...mockBranches];
  },

  // POST /book-device
  bookDevice: async (data: BookDeviceInput): Promise<{ success: boolean; bookingId: string }> => {
    await delay(1200);
    console.log("CRM: Received device booking request:", data);
    return {
      success: true,
      bookingId: `BK-${Math.floor(100000 + Math.random() * 900000)}`
    };
  },

  // POST /installment-request
  submitInstallmentRequest: async (
    data: InstallmentRequestInput
  ): Promise<{ success: boolean; requestId: string }> => {
    await delay(1500);
    console.log("CRM: Received installment request:", data);
    return {
      success: true,
      requestId: `INST-${Math.floor(100000 + Math.random() * 900000)}`
    };
  },

  // POST /contact
  submitContact: async (data: ContactInput): Promise<{ success: boolean }> => {
    await delay(1000);
    console.log("CRM: Received contact submission:", data);
    return { success: true };
  },

  // POST /newsletter
  submitNewsletter: async (email: string): Promise<{ success: boolean }> => {
    await delay(800);
    console.log("CRM: Registered newsletter subscription:", email);
    return { success: true };
  },

  // POST /ai-chat
  sendAIChat: async (data: AIChatInput): Promise<AIChatResponse> => {
    await delay(1200);
    const query = data.message.toLowerCase();

    let responseMessage = "";
    let suggestedProducts: Product[] = [];

    // Check if the query has Arabic characters or keywords
    const isArabic = /[\u0600-\u06FF]/.test(query);

    if (
      query.includes("gaming") ||
      query.includes("performance") ||
      query.includes("fast") ||
      query.includes("ألعاب") ||
      query.includes("العاب") ||
      query.includes("ألعاب") ||
      query.includes("سرع") ||
      query.includes("أداء") ||
      query.includes("اداء")
    ) {
      responseMessage = isArabic
        ? "بناءً على اهتمامك بالأداء العالي والألعاب، نوصي بشدة بجهاز Galaxy S24 Ultra أو iPhone 15 Pro Max. كلاهما يتميز بمعالجات رائدة (Snapdragon 8 Gen 3 و A17 Pro) وشاشات بمعدل تحديث عالٍ."
        : "Based on your interest in high performance and gaming, I highly recommend the Galaxy S24 Ultra or the iPhone 15 Pro Max. They both feature cutting-edge processors (Snapdragon 8 Gen 3 and A17 Pro) and high refresh rate displays.";
      suggestedProducts = mockProducts.filter((p) => ["iphone-15-pro-max", "samsung-s24-ultra"].includes(p.id));
    } else if (
      query.includes("camera") ||
      query.includes("photo") ||
      query.includes("video") ||
      query.includes("كاميرا") ||
      query.includes("تصوير") ||
      query.includes("فيديو") ||
      query.includes("صور")
    ) {
      responseMessage = isArabic
        ? "للتصوير الفوتوغرافي والفيديو، يقدم هاتف iPhone 15 Pro Max تسجيل فيديو لا مثيل له، بينما يوفر هاتف Galaxy S24 Ultra وهاتف Xiaomi 14 Ultra قدرات تقريب هائلة بفضل الحساسات الكبيرة وعدسات لايكا الاحترافية."
        : "For photography and videography, the iPhone 15 Pro Max offers unbeatable video recording, whereas the Galaxy S24 Ultra and Xiaomi 14 Ultra offer incredible zoom capabilities with 200MP and Leica lenses respectively.";
      suggestedProducts = mockProducts.filter((p) => ["iphone-15-pro-max", "samsung-s24-ultra", "xiaomi-14-ultra"].includes(p.id));
    } else if (
      query.includes("battery") ||
      query.includes("charge") ||
      query.includes("بطارية") ||
      query.includes("شحن") ||
      query.includes("بطاريه")
    ) {
      responseMessage = isArabic
        ? "إذا كان عمر البطارية هو أولويتك القصوى، فإن Honor Magic 6 Pro ببطاريته الثورية من السيليكون والكربون بسعة 5600 مللي أمبير هو البطل المطلق، يليه هاتف Realme GT 5 Pro بسعة 5400 مللي أمبير."
        : "If battery life is your top priority, the Honor Magic 6 Pro with its revolutionary Silicon-carbon 5600 mAh battery is the ultimate champion, followed by the Realme GT 5 Pro's 5400 mAh cells.";
      suggestedProducts = mockProducts.filter((p) => ["honor-magic-6-pro", "realme-gt-5-pro"].includes(p.id));
    } else if (
      query.includes("nothing") ||
      query.includes("design") ||
      query.includes("glyph") ||
      query.includes("نثينج") ||
      query.includes("تصميم") ||
      query.includes("شكل") ||
      query.includes("اضاءة") ||
      query.includes("إضاءة")
    ) {
      responseMessage = isArabic
        ? "إذا كنت تريد هاتفاً متميزاً من الناحية الجمالية وله إضاءات خلفية فريدة (Glyph Interface)، ننصحك بتجربة Nothing Phone (2). فهو يعمل بنظام تشغيل نظيف ومظهر راقٍ للغاية."
        : "If you want a phone that stands out aesthetically and has unique glyph lights, you should check out the Nothing Phone (2). It runs clean software and looks premium.";
      suggestedProducts = mockProducts.filter((p) => p.brand === "Nothing");
    } else if (
      query.includes("cheap") ||
      query.includes("budget") ||
      query.includes("under 800") ||
      query.includes("under 700") ||
      query.includes("رخيص") ||
      query.includes("ميزانية") ||
      query.includes("ميزانيه") ||
      query.includes("سعر") ||
      query.includes("اقتصادي")
    ) {
      responseMessage = isArabic
        ? "للحصول على تجربة رائدة بميزانية معقولة تحت 800 دولار، يعتبر Nothing Phone (2) بسعر 699 دولار وهاتف Realme GT 5 Pro بسعر 649 دولار خيارات مذهلة تقدم أحدث المواصفات بتكلفة أقل."
        : "For a high-end experience under $800, the Nothing Phone (2) ($699) and Realme GT 5 Pro ($649) are incredible choices that offer flagship specs at a much lower cost.";
      suggestedProducts = mockProducts.filter((p) => p.price <= 800);
    } else {
      responseMessage = isArabic
        ? "مرحباً بك! أنا مساعدك التكنولوجي الذكي في متجر سيان. أخبرني بما تبحث عنه! على سبيل المثال: 'أي هاتف لديه أفضل كاميرا؟' أو 'اقترح هاتفاً تحت ميزانية 800 دولار' أو 'أريد هاتفاً قوياً للألعاب'."
        : "Hello! I am your luxury tech assistant. Tell me what you're looking for! For example: 'Which phone has the best camera?' or 'Recommend a phone under $800' or 'I need a great gaming phone'.";
    }

    return {
      message: responseMessage,
      suggestedProducts,
    };
  }
};
