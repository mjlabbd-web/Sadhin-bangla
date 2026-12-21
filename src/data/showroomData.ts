export type Language = 'bn' | 'en';

export type ThemeId = 'pearl' | 'midnight' | 'emerald';

export interface ThemeOption {
  id: ThemeId;
  nameBn: string;
  nameEn: string;
  swatchBg: string;
  swatchAccent: string;
}

export const THEMES: ThemeOption[] = [
  {
    id: 'pearl',
    nameBn: 'কোবাল্ট পার্ল',
    nameEn: 'Cobalt Pearl',
    swatchBg: '#FFFFFF',
    swatchAccent: '#1D4ED8',
  },
  {
    id: 'midnight',
    nameBn: 'অবসিডিয়ান গোল্ড',
    nameEn: 'Obsidian Gold',
    swatchBg: '#0A0E17',
    swatchAccent: '#E2AD42',
  },
  {
    id: 'emerald',
    nameBn: 'এমেরাল্ড আইভরি',
    nameEn: 'Emerald Ivory',
    swatchBg: '#F3F6F4',
    swatchAccent: '#0F6A4A',
  },
];

export type ProductCategory = 'all' | 'smartphone' | 'refrigerator' | 'tv' | 'appliance';

export interface ShowroomProduct {
  id: string;
  category: Exclude<ProductCategory, 'all'>;
  brand: string;
  nameBn: string;
  nameEn: string;
  specsBn: string;
  specsEn: string;
  price: number;
  minDownPayment: number;
  availabilityBn: string;
  availabilityEn: string;
  image: string;
  imageAltBn: string;
  imageAltEn: string;
  highlightsBn: string[];
  highlightsEn: string[];
}

export const SHOWROOM_LINKS = {
  facebook: 'https://www.facebook.com/share/1AQ12bZGv1/',
  googleMaps: 'https://maps.app.goo.gl/DRH3VSudGk1di6RQ9?g_st=ac',
  storefrontImage: '/assets/showroom_front.jpg',
  phoneDisplay: '+880 1789-988433',
  telUrl: 'tel:+8801789988433',
  whatsappNumber: '8801789988433',
  whatsappUrl: 'https://wa.me/8801789988433',
};

export function buildWhatsAppLink(message: string): string {
  return `${SHOWROOM_LINKS.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES: { id: ProductCategory; labelBn: string; labelEn: string }[] = [
  { id: 'all', labelBn: 'সব পণ্য', labelEn: 'All Products' },
  { id: 'smartphone', labelBn: 'স্মার্টফোন', labelEn: 'Smartphones' },
  { id: 'refrigerator', labelBn: 'ফ্রিজ', labelEn: 'Refrigerators' },
  { id: 'tv', labelBn: 'স্মার্ট টিভি', labelEn: 'Smart TVs' },
  { id: 'appliance', labelBn: 'ফ্যান ও অ্যাপ্লায়েন্স', labelEn: 'Fans & Appliances' },
];

export const SHOWROOM_PRODUCTS: ShowroomProduct[] = [
  {
    id: 'realme-series',
    category: 'smartphone',
    brand: 'realme',
    nameBn: 'realme স্মার্টফোন কালেকশন',
    nameEn: 'realme Smartphone Collection',
    specsBn: 'অফিসিয়াল ওয়ারেন্টি · ফাস্ট চার্জিং · 4G/5G',
    specsEn: 'Official Warranty · Fast Charging · 4G/5G',
    price: 18500,
    minDownPayment: 2000,
    availabilityBn: 'শোরুমে উপলব্ধ',
    availabilityEn: 'In Showroom',
    image: '/src/assets/images/product_phone_realme_1797828585585.jpg',
    imageAltBn: 'সোনালী রঙের realme স্মার্টফোনের স্টুডিও ছবি',
    imageAltEn: 'Golden amber realme-style smartphone studio photograph',
    highlightsBn: [
      'সর্বশেষ realme C, Narzo ও Number সিরিজের মডেল',
      'বক্স-প্যাক অফিসিয়াল বাংলাদেশ ওয়ারেন্টি সহ',
      'সহজ কিস্তি ও ক্যাশব্যাক অফার প্রযোজ্য',
    ],
    highlightsEn: [
      'Latest realme C, Narzo & Number series models',
      'Sealed box with official Bangladesh warranty',
      'Available on easy installments & seasonal offers',
    ],
  },
  {
    id: 'vivo-series',
    category: 'smartphone',
    brand: 'vivo',
    nameBn: 'vivo স্মার্টফোন কালেকশন',
    nameEn: 'vivo Smartphone Collection',
    specsBn: 'ক্লিয়ার ক্যামেরা · দীর্ঘস্থায়ী ব্যাটারি',
    specsEn: 'Portrait Camera · Long Battery Life',
    price: 22900,
    minDownPayment: 2500,
    availabilityBn: 'শোরুমে উপলব্ধ',
    availabilityEn: 'In Showroom',
    image: '/src/assets/images/product_phone_vivo_1797828586394.jpg',
    imageAltBn: 'নীল রঙের vivo স্মার্টফোনের স্টুডিও ছবি',
    imageAltEn: 'Cobalt blue vivo-style smartphone studio photograph',
    highlightsBn: [
      'অথরাইজড vivo শো-রুম ডিসপ্লে ও লাইভ ট্রায়াল',
      'Y এবং V সিরিজের সকল জনপ্রিয় ভ্যারিয়েন্ট',
      'সহজ ডকুমেন্টেশনে দ্রুত কিস্তি অনুমোদন',
    ],
    highlightsEn: [
      'Authorized vivo display counter for hands-on testing',
      'Popular Y and V series storage variants in stock',
      'Quick installment approval with minimal paperwork',
    ],
  },
  {
    id: 'infinix-series',
    category: 'smartphone',
    brand: 'Infinix',
    nameBn: 'Infinix বাজেট ও গেমিং ফোন',
    nameEn: 'Infinix Budget & Gaming Phones',
    specsBn: 'বড় ডিসপ্লে · সাশ্রয়ী মূল্য · ১ বছর ওয়ারেন্টি',
    specsEn: 'Large Display · Great Value · 1 Year Warranty',
    price: 15500,
    minDownPayment: 1500,
    availabilityBn: 'শোরুমে উপলব্ধ',
    availabilityEn: 'In Showroom',
    image: '/assets/product_infinix_clean.jpg',
    imageAltBn: 'Infinix গেমিং ও বাজেট স্মার্টফোনের স্টুডিও ছবি',
    imageAltEn: 'Infinix-style gaming smartphone studio photograph',
    highlightsBn: [
      'Hot ও Smart সিরিজের দৈনন্দিন ব্যবহারের সেরা ফোন',
      'ছাত্র-ছাত্রী ও পরিবারের জন্য বাজেট-বান্ধব রেঞ্জ',
      'ফ্রি গ্লাস ও কভারের পাশাপাশি অফিসিয়াল সার্ভিস সাপোর্ট',
    ],
    highlightsEn: [
      'Hot & Smart series models built for daily performance',
      'Budget-friendly range for students and families',
      'Official service warranty and genuine accessories',
    ],
  },
  {
    id: 'glass-door-fridge',
    category: 'refrigerator',
    brand: 'Glass Door Fridge',
    nameBn: 'টেম্পার্ড গ্লাস ডোর ফ্রিজ',
    nameEn: 'Tempered Glass Door Refrigerator',
    specsBn: 'এনার্জি সেভিং · ফ্লোরাল গ্লাস · কম্প্রেসার ওয়ারেন্টি',
    specsEn: 'Energy Saving · Floral Glass · Compressor Warranty',
    price: 38500,
    minDownPayment: 1000,
    availabilityBn: 'কিস্তি অফার চালু',
    availabilityEn: 'EMI Offer Active',
    image: '/src/assets/images/product_fridge_floral_1797828584052.jpg',
    imageAltBn: 'লাল ফ্লোরাল টেম্পার্ড গ্লাস ডোর ফ্রিজের বাস্তব ছবি',
    imageAltEn: 'Ruby-red floral tempered glass door refrigerator studio photograph',
    highlightsBn: [
      'মাত্র ১,০০০ টাকা জমা দিয়ে সহজ কিস্তি শুরু',
      'বাংলাদেশের বিদ্যুৎ সাশ্রয়ী ও দ্রুত কুলিং প্রযুক্তি',
      'বিভিন্ন সাইজ ও আকর্ষণীয় রঙের কালেকশন শোরুমে',
    ],
    highlightsEn: [
      'Easy installment starts from just ৳1,000 down payment',
      'Energy-saving cooling built for local voltage conditions',
      'Multiple capacities and glass finishes ready to inspect',
    ],
  },
  {
    id: 'smart-led-tv',
    category: 'tv',
    brand: 'Smart Display',
    nameBn: 'ফ্রেমলেস স্মার্ট LED টিভি',
    nameEn: 'Frameless Smart LED Television',
    specsBn: '32" / 43" / 50" · HD ও 4K · YouTube ও ওয়াইফাই',
    specsEn: '32" / 43" / 50" · HD & 4K · Built-in Wi-Fi',
    price: 26500,
    minDownPayment: 1000,
    availabilityBn: 'কিস্তি অফার চালু',
    availabilityEn: 'EMI Offer Active',
    image: '/src/assets/images/product_smart_tv_1797828586307.jpg',
    imageAltBn: 'ফ্রেমলেস 4K স্মার্ট LED টিভির বাস্তব ছবি',
    imageAltEn: 'Frameless 4K Smart LED television studio photograph',
    highlightsBn: [
      'ক্রিস্টাল ক্লিয়ার পিকচার ও চমৎকার সাউন্ড কোয়ালিটি',
      'মাত্র ১,০০০ টাকা জমা দিয়ে কিস্তিতে নেওয়ার সুবিধা',
      'শোরুমে সরাসরি চালিয়ে দেখে নেওয়ার সুযোগ',
    ],
    highlightsEn: [
      'Vivid display clarity with balanced room-filling sound',
      'Installment plans starting from ৳1,000 down payment',
      'Live in-store demonstration before purchase',
    ],
  },
  {
    id: 'cooling-fans',
    category: 'appliance',
    brand: 'Home Comfort',
    nameBn: 'হাই-স্পিড ও রিচার্জেবল ফ্যান',
    nameEn: 'High-Speed & Rechargeable Fans',
    specsBn: 'দীর্ঘ ব্যাটারি ব্যাকআপ · কম বিদ্যুৎ খরচ · মজবুত কয়েল',
    specsEn: 'Long Battery Backup · Low Power · Copper Winding',
    price: 4500,
    minDownPayment: 1000,
    availabilityBn: 'শোরুমে উপলব্ধ',
    availabilityEn: 'In Showroom',
    image: '/src/assets/images/product_cooling_fan_1797828586417.jpg',
    imageAltBn: 'হাই-স্পিড রিচার্জেবল টেবিল ফ্যানের বাস্তব ছবি',
    imageAltEn: 'High-speed rechargeable cooling fan studio photograph',
    highlightsBn: [
      'লোডশেডিংয়ে দীর্ঘ ব্যাকআপসহ রিচার্জেবল অপশন',
      'খাঁটি কপার কয়েল ও টেকসই মোটর ওয়ারেন্টি',
      'রাইস কুকার, ব্লেন্ডারসহ অন্যান্য অ্যাপ্লায়েন্সও শোরুমে উপলব্ধ',
    ],
    highlightsEn: [
      'Long-backup rechargeable models ready for power cuts',
      'Durable motor winding with showroom warranty support',
      'Rice cookers, blenders & kitchen appliances also in store',
    ],
  },
];

export const SHOWROOM_PILLARS = [
  {
    number: '01',
    titleBn: 'মাত্র ১,০০০ টাকায় সহজ কিস্তি',
    titleEn: 'Installments Starting at ৳1,000',
    descBn: 'বাজেটের চাপ ছাড়াই ফ্রিজ, স্মার্টফোন বা টিভি নিন সহজ মাসিক কিস্তিতে। শোরুমে এসে দ্রুত ডকুমেন্টেশনেই অনুমোদন পান।',
    descEn: 'Bring home refrigerators, smartphones, or LED TVs without straining your monthly budget through quick showroom installment plans.',
  },
  {
    number: '02',
    titleBn: 'অফিসিয়াল ওয়ারেন্টি ও আসল পণ্য',
    titleEn: 'Genuine Products & Warranty',
    descBn: 'realme, vivo ও Infinix সহ সকল মোবাইল ও হোম অ্যাপ্লায়েন্স সিলপ্যাক বক্স এবং নির্ধারিত অফিসিয়াল ওয়ারেন্টিসহ বিক্রি করা হয়।',
    descEn: 'Every realme, vivo, Infinix smartphone and appliance is sold sealed with official warranty coverage and transparent after-sales guidance.',
  },
  {
    number: '03',
    titleBn: 'বিজয় দিবস লটারী ও গ্রাহক সম্মাননা',
    titleEn: 'Community Draws & Customer Rewards',
    descBn: 'নিয়মিত গ্রাহকদের জন্য ১৬ই ডিসেম্বর বিজয় দিবস লটারী ড্র, প্রতিষ্ঠাবার্ষিকী ছাড় ও নানা উপহার অনুষ্ঠানের আয়োজন করা হয়।',
    descEn: 'Regular buyers are celebrated through annual Victory Day lucky draws, anniversary cashback offers, and live showroom prize ceremonies.',
  },
  {
    number: '04',
    titleBn: '৫.০ স্টার বিশ্বস্ত স্থানীয় সেবা',
    titleEn: '5.0-Star Local Reputation',
    descBn: 'দিঘিরপাড় ও কালিয়াকৈর এলাকার অসংখ্য সন্তুষ্ট পরিবারের আস্থাই আমাদের সবচেয়ে বড় অর্জন। ব্যবহারের আগে সরাসরি দেখে কিনুন।',
    descEn: 'Trusted by families across Dighirpar and Kaliakoir for honest advice, fair pricing, and welcoming hands-on counter service.',
  },
];

export const FAQ_ITEMS = [
  {
    qBn: 'কিস্তিতে পণ্য নিতে কী কী কাগজপত্র লাগে?',
    qEn: 'What documents are needed for installment purchases?',
    aBn: 'সাধারণত ক্রেতার জাতীয় পরিচয়পত্র (NID), পাসপোর্ট সাইজের ছবি ও একজন স্থানীয় জামিনদারের তথ্য প্রয়োজন হয়। নির্দিষ্ট পণ্যের শর্ত ও ডাউন পেমেন্ট শোরুমে বা ফেসবুক পেজে মেসেজ করে নিশ্চিত করে নিতে পারেন।',
    aEn: 'Typically your National ID (NID), passport-size photos, and a local guarantor reference are required. Exact down payment and terms vary by product and can be confirmed at the showroom or via Facebook.',
  },
  {
    qBn: 'সত্যিই কি ১,০০০ টাকা জমা দিয়ে ফ্রিজ বা টিভি নেওয়া যায়?',
    qEn: 'Can refrigerators or TVs really start from ৳1,000 down payment?',
    aBn: 'হ্যাঁ, শোরুমের চলমান বিশেষ কিস্তির অফারের আওতায় নির্দিষ্ট মডেলগুলোতে মাত্র ১,০০০ টাকা প্রাথমিক জমা দিয়ে কিস্তি শুরু করার সুযোগ থাকে। অফারের মেয়াদ ও স্টক সম্পর্কে জানতে ভিজিট করুন।',
    aEn: 'Yes, under the showroom’s active installment banner, selected refrigerator, mobile, and TV models qualify to start with a ৳1,000 initial deposit. Visit the showroom to verify eligible models in stock.',
  },
  {
    qBn: 'ওয়েবসাইটে দেখানো দাম কি চূড়ান্ত?',
    qEn: 'Are the prices displayed on the website final?',
    aBn: 'না, এখানে দেখানো মূল্যগুলো আনুমানিক রেফারেন্স মাত্র। বর্তমান বাজারমূল্য, স্টক, চলমান ক্যাশব্যাক বা উৎসবের ছাড় জানতে সরাসরি শোরুমে অথবা আমাদের ফেসবুক পেজে যোগাযোগ করুন।',
    aEn: 'Prices shown here are indicative reference figures only. Please check with the showroom or our official Facebook page for live stock pricing, seasonal discounts, and bundle gifts.',
  },
  {
    qBn: 'শোরুমে কীভাবে সহজে পৌঁছাবো?',
    qEn: 'How can I reach the showroom easily?',
    aBn: 'দিঘিরপাড় বটতলা, পল্লী বিদ্যুৎ (চান্দুরা), কালিয়াকৈর, গাজীপুর। উপরের "ম্যাপে দেখুন" বাটনে ক্লিক করলেই গুগল ম্যাপে সরাসরি লোকেশন ও ডিরেকশন খুলে যাবে।',
    aEn: 'We are located at Dighirpar Bottola, Palli Bidyut (Chandura), Kaliakoir, Gazipur. Tap "View on Map" at any time to open turn-by-turn directions in Google Maps.',
  },
];

export function formatBDT(amount: number, lang: Language): string {
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  if (lang === 'bn') {
    const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return `৳${formatted.replace(/\d/g, (d) => bnDigits[Number(d)])}`;
  }
  return `৳${formatted}`;
}

export function formatNumber(value: number, lang: Language): string {
  if (lang === 'bn') {
    const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(value).replace(/\d/g, (d) => bnDigits[Number(d)]);
  }
  return String(value);
}
