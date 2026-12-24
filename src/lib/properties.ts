export type PropertyCategory = "villa" | "apartment" | "duplex";
export type PropertyFilter = "all" | PropertyCategory;

export interface Property {
  id: string;
  title: string;
  category: PropertyCategory;
  location: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  price: number;
  image: string;
  description: string;
  features: string[];
}

export const CATEGORY_LABELS: Record<PropertyCategory, string> = {
  villa: "فيلا",
  apartment: "شقة",
  duplex: "دوبلكس",
};

export const FILTERS: { value: PropertyFilter; label: string }[] = [
  { value: "all", label: "الكل" },
  { value: "villa", label: "فيلات" },
  { value: "apartment", label: "شقق" },
  { value: "duplex", label: "دوبلكس" },
];

const unsplash = (id: string, width = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

export const HERO_IMAGE = unsplash("1600585154340-be6161a56a0c", 2400);
export const WHY_IMAGE = unsplash("1600585154526-990dced4db0d", 1400);

export const PROPERTIES: Property[] = [
  {
    id: "villa-golden-square",
    title: "فيلا مودرن مستقلة بحمام سباحة",
    category: "villa",
    location: "المربع الذهبي، التجمع الخامس",
    area: 620,
    bedrooms: 6,
    bathrooms: 7,
    price: 48500000,
    image: unsplash("1613490493576-7fde63acd811"),
    description:
      "فيلا مستقلة بتصميم معماري معاصر وواجهات زجاجية بانورامية، حديقة خاصة وحمام سباحة، بتشطيب فندقي كامل.",
    features: ["حمام سباحة خاص", "حديقة 300 م²", "جراج لأربع سيارات", "نظام منزل ذكي"],
  },
  {
    id: "villa-katameya",
    title: "فيلا فاخرة على الجولف",
    category: "villa",
    location: "القطامية هايتس، التجمع الخامس",
    area: 540,
    bedrooms: 5,
    bathrooms: 6,
    price: 39900000,
    image: unsplash("1613977257363-707ba9348227"),
    description:
      "إطلالة مفتوحة على ملاعب الجولف، مساحات معيشة واسعة وتراسات خارجية، داخل كمبوند مغلق بخدمات متكاملة.",
    features: ["إطلالة جولف", "تراس علوي", "غرفة سينما", "أمن وحراسة 24/7"],
  },
  {
    id: "villa-narges",
    title: "فيلا تاون هاوس كورنر",
    category: "villa",
    location: "حي النرجس، التجمع الخامس",
    area: 380,
    bedrooms: 4,
    bathrooms: 5,
    price: 24750000,
    image: unsplash("1600596542815-ffad4c1539a9"),
    description:
      "تاون هاوس ناصية بواجهة مودرن وحديقة أمامية وخلفية، قريب من شارع التسعين ومحور المشير.",
    features: ["ناصية", "حديقة خاصة", "روف مجهز", "تشطيب سوبر لوكس"],
  },
  {
    id: "apartment-mivida",
    title: "شقة بانورامية بتشطيب فندقي",
    category: "apartment",
    location: "ميفيدا، التجمع الخامس",
    area: 215,
    bedrooms: 3,
    bathrooms: 3,
    price: 13200000,
    image: unsplash("1600210492486-724fe5c67fb0"),
    description:
      "شقة مشمسة بإطلالة على المساحات الخضراء، ريسبشن واسع ومطبخ مفتوح، استلام فوري بتشطيب كامل.",
    features: ["استلام فوري", "إطلالة لاندسكيب", "نادي صحي", "موقف خاص"],
  },
  {
    id: "apartment-fifth-square",
    title: "شقة مودرن بحديقة خاصة",
    category: "apartment",
    location: "فيفث سكوير، التجمع الخامس",
    area: 178,
    bedrooms: 3,
    bathrooms: 2,
    price: 10900000,
    image: unsplash("1600607687939-ce8a6c25118c"),
    description:
      "دور أرضي بحديقة خاصة وتصميم داخلي عصري، بالقرب من المنطقة التجارية والمدارس الدولية.",
    features: ["حديقة 80 م²", "تكييف مركزي", "كلوب هاوس", "تقسيط حتى 8 سنوات"],
  },
  {
    id: "apartment-ninety",
    title: "شقة تنفيذية على شارع التسعين",
    category: "apartment",
    location: "شارع التسعين الجنوبي، التجمع الخامس",
    area: 145,
    bedrooms: 2,
    bathrooms: 2,
    price: 8400000,
    image: unsplash("1545324418-cc1a3fa10c00"),
    description:
      "وحدة مثالية للاستثمار والإيجار، في برج سكني حديث على بعد دقائق من الجامعة الأمريكية.",
    features: ["عائد إيجاري مرتفع", "أمن 24/7", "جراج سفلي", "قريبة من الخدمات"],
  },
  {
    id: "duplex-lake-view",
    title: "دوبلكس بروف خاص",
    category: "duplex",
    location: "ليك فيو، التجمع الخامس",
    area: 340,
    bedrooms: 4,
    bathrooms: 4,
    price: 21500000,
    image: unsplash("1600047509807-ba8f99d2cdde"),
    description:
      "دوبلكس علوي بروف خاص وإطلالة على البحيرات، سقف مزدوج الارتفاع في الريسبشن وسلم داخلي أنيق.",
    features: ["روف 120 م²", "إطلالة بحيرات", "ريسبشن دبل هايت", "غرفة مربية"],
  },
  {
    id: "duplex-lotus",
    title: "دوبلكس أرضي بحديقة",
    category: "duplex",
    location: "حي اللوتس، التجمع الخامس",
    area: 295,
    bedrooms: 4,
    bathrooms: 3,
    price: 16800000,
    image: unsplash("1600566753190-17f0baa2a6c3"),
    description:
      "دوبلكس أرضي وأول بمدخل خاص وحديقة، في شارع هادئ قريب من محور محمد نجيب.",
    features: ["مدخل خاص", "حديقة 150 م²", "واجهة بحرية", "جاهز للسكن"],
  },
];

export function isPropertyFilter(value: unknown): value is PropertyFilter {
  return FILTERS.some((filter) => filter.value === value);
}

/** "all" shows every property; any other filter shows only that category. */
export function filterProperties(properties: Property[], filter: PropertyFilter): Property[] {
  return filter === "all" ? properties : properties.filter((p) => p.category === filter);
}

export function formatPrice(price: number): string {
  return `${price.toLocaleString("en-US")} ج.م`;
}

export function propertyInquiryMessage(property: Property): string {
  return `مرحبًا V.I.P، أرغب في الاستفسار عن: ${property.title} — ${property.location} (${property.area} م²) بسعر ${formatPrice(property.price)}.`;
}
