export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string; // Tailwind icon or custom illustration representation
  color: string; // Tailwind class background color
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  rating: number;
  reviewsCount: number;
  tag?: string; // e.g. "متميز", "خصم 20%", "الأكثر مبيعاً"
  icon: string; // Beautiful rich SVG representation inside code or standard illustration keyword
  stock: number;
}

export interface Offer {
  id: string;
  title: string;
  discount: string;
  expiryText: string;
  product: Product;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatarColor: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconType: "shipping" | "quality" | "support" | "security";
}

export const categories: Category[] = [
  {
    id: "educational",
    name: "ألعاب تعليمية",
    description: "نمي مهارات طفلك الذهنية والابتكارية",
    icon: "🧩",
    color: "bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100",
  },
  {
    id: "figures-action",
    name: "مجسمات وحركية",
    description: "مغامرات خيالية مع مجسمات الأبطال",
    icon: "🦸‍♂️",
    color: "bg-red-50 text-red-600 border-red-100 hover:bg-red-100",
  },
  {
    id: "dolls",
    name: "عرائس ودمى",
    description: "دمى محشوة ناعمة وعرائس جميلة للأطفال",
    icon: "🧸",
    color: "bg-pink-50 text-pink-600 border-pink-100 hover:bg-pink-100",
  },
  {
    id: "outdoor",
    name: "ألعاب خارجية وركوب",
    description: "نشاط ومتعة في الهواء الطلق",
    icon: "🚲",
    color: "bg-green-50 text-green-600 border-green-100 hover:bg-green-100",
  },
  {
    id: "board-games",
    name: "ألعاب لوحية وجماعية",
    description: "أجمل الأوقات لجميع أفراد العائلة",
    icon: "🎲",
    color: "bg-purple-50 text-purple-600 border-purple-100 hover:bg-purple-100",
  },
];

export const products: Product[] = [
  {
    id: "prod-1",
    name: "مجموعة مكعبات البناء المغناطيسية (100 قطعة)",
    price: 149,
    originalPrice: 199,
    description: "مكعبات بناء مغناطيسية ثلاثية الأبعاد تنمي الإبداع والتفكير الهندسي والمنطقي لدى الأطفال.",
    category: "educational",
    rating: 4.9,
    reviewsCount: 42,
    tag: "الأكثر مبيعاً",
    icon: "magnet-blocks",
    stock: 15,
  },
  {
    id: "prod-2",
    name: "دبدوب الفرو العملاق ناعم الملمس",
    price: 89,
    description: "دبدوب كبير مصنوع من خامات فائقة النعومة وصديقة لبشرة الأطفال، رفيق مثالي لوقت النوم.",
    category: "dolls",
    rating: 4.8,
    reviewsCount: 38,
    tag: "متميز",
    icon: "giant-bear",
    stock: 8,
  },
  {
    id: "prod-3",
    name: "سيارة السباق اللاسلكية ذات السرعة الفائقة",
    price: 119,
    originalPrice: 159,
    description: "سيارة تحكم عن بعد ذكية تدور 360 درجة مع إضاءة LED مذهلة وبطارية قابلة لإعادة الشحن.",
    category: "figures-action",
    rating: 4.7,
    reviewsCount: 29,
    tag: "عرض خاص",
    icon: "rc-car",
    stock: 12,
  },
  {
    id: "prod-4",
    name: "لوح الرسم والتلوين المغناطيسي المضيء",
    price: 59,
    description: "شجع مهارات الرسم لدى طفلك دون فوضى أو ألوان متسخة. شاشة ملونة مع أقلام مغناطيسية سهلة المسح.",
    category: "educational",
    rating: 4.6,
    reviewsCount: 17,
    icon: "drawing-board",
    stock: 20,
  },
  {
    id: "prod-5",
    name: "سكوتر الأطفال ثلاثي العجلات الذكي مع إضاءة للعجلات",
    price: 179,
    originalPrice: 220,
    description: "سكوتر آمن وقابل لتعديل الارتفاع مع عجلات تضيء ذاتياً عند الحركة لمنح طفلك توازناً ومرحاً رائعاً.",
    category: "outdoor",
    rating: 4.9,
    reviewsCount: 51,
    tag: "شحن مجاني",
    icon: "smart-scooter",
    stock: 6,
  },
  {
    id: "prod-6",
    name: "لعبة الطاولة اللوحية الكلاسيكية لتحدي الذكاء",
    price: 45,
    description: "مجموعة ممتازة من الألعاب اللوحية التي تجمع العائلة والأصدقاء لقضاء أوقات حافلة بالضحك والذكاء.",
    category: "board-games",
    rating: 4.5,
    reviewsCount: 14,
    icon: "classic-board",
    stock: 25,
  },
  {
    id: "prod-7",
    name: "قطار الحروف الخشبي التعليمي الملون",
    price: 69,
    originalPrice: 89,
    description: "قطار خشبي كلاسيكي عالي الجودة لتعليم الأطفال الحروف العربية والأرقام بطريقة تفاعلية ممتعة.",
    category: "educational",
    rating: 4.8,
    reviewsCount: 31,
    tag: "موصى به",
    icon: "wooden-train",
    stock: 18,
  },
  {
    id: "prod-8",
    name: "طقم العرائس القماشية للعائلة (6 شخصيات)",
    price: 75,
    description: "عرائس أصابع ودمى يدوية لطيفة لسرد القصص الهادفة وتطوير المهارات التعبيرية للطفل.",
    category: "dolls",
    rating: 4.7,
    reviewsCount: 22,
    icon: "puppet-family",
    stock: 14,
  },
];

export const offers: Offer[] = [
  {
    id: "offer-1",
    title: "عرض اليوم المميز على الألعاب المغناطيسية الإبداعية",
    discount: "خصم 25%",
    expiryText: "ينتهي العرض الليلة",
    product: products[0],
  },
  {
    id: "offer-2",
    title: "مجموعة المرح الخارجي والنشاط البدني الآمن",
    discount: "خصم 18%",
    expiryText: "متاح لفترة محدودة",
    product: products[4],
  },
];

export const reviews: Review[] = [
  {
    id: "rev-1",
    name: "أبو أحمد الشمري",
    rating: 5,
    comment: "المتجر ممتاز جداً! طلبت سكوتر الأطفال ومجموعة المكعبات، الجودة ممتازة والتوصيل كان سريعاً جداً في الرياض. سأكرر التجربة بالتأكيد.",
    date: "منذ يومين",
    avatarColor: "bg-blue-500",
  },
  {
    id: "rev-2",
    name: "أم سارة القرني",
    rating: 5,
    comment: "ألعاب تعليمية ذكية ومميزة غير موجودة في المحلات العادية. قطار الحروف الخشبي رائع ومفيد جداً لطفلتي. شكراً عمران تويز!",
    date: "منذ أسبوع",
    avatarColor: "bg-pink-500",
  },
  {
    id: "rev-3",
    name: "فيصل العتيبي",
    rating: 4,
    comment: "تجربة تسوق سلسة ورائعة. خدمة العملاء عبر الواتساب متجاوبون وسريعي الرد. السيارات اللاسلكية ممتازة وتتحمل الصدمات.",
    date: "منذ أسبوعين",
    avatarColor: "bg-teal-500",
  },
];

export const features: Feature[] = [
  {
    id: "feat-1",
    title: "توصيل سريع وآمن",
    description: "نشحن ألعابنا بكل حب إلى جميع مناطق ومحافظات المملكة بسرعة فائقة.",
    iconType: "shipping",
  },
  {
    id: "feat-2",
    title: "ألعاب آمنة 100%",
    description: "جميع منتجاتنا مصنوعة من خامات صديقة للبيئة وغير سامة ومطابقة للمواصفات العالمية.",
    iconType: "quality",
  },
  {
    id: "feat-3",
    title: "دعم فني متميز",
    description: "فريق الدعم الفني وخدمة العملاء متواجد دائماً للإجابة على استفساراتكم عبر الواتساب.",
    iconType: "support",
  },
  {
    id: "feat-4",
    title: "الدفع عند الاستلام",
    description: "نوفر لكم طرق دفع آمنة ومتعددة مع إمكانية الدفع نقداً أو بالبطاقة عند الاستلام.",
    iconType: "security",
  },
];
