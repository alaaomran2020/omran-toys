"use client";

import React, { useState, useMemo } from "react";

// define interface for products
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  ageTag: string;
  image: string;
  bgIconColor: string;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [cartCount, setCartCount] = useState(0);
  const [addedProductId, setAddedProductId] = useState<number | null>(null);

  // Omran Toys products data
  const products: Product[] = useMemo(() => [
    {
      id: 1,
      name: "حقيبة التلوين والرسم الآمنة",
      description: "ألوان غير سامة وقابلة للغسل بسهولة، تطلق طاقة الإبداع لدى طفلك.",
      price: 55,
      currency: "ج.م",
      category: "إبداع ورسم",
      ageTag: "عمر 2+ سنوات",
      image: "🎨",
      bgIconColor: "bg-red-50 text-red-500",
    },
    {
      id: 2,
      name: "سيارة سباق الطرق الوعرة RC",
      description: "مقاومة للصدمات ومزودة ببطارية قابلة للشحن لتحمل أقوى المغامرات.",
      price: 110,
      currency: "ج.م",
      category: "حركة وروبوتات",
      ageTag: "عمر 5+ سنوات",
      image: "🏎️",
      bgIconColor: "bg-amber-50 text-amber-500",
    },
    {
      id: 3,
      name: "روبوت تفاعلي ذكي بالريموت",
      description: "أصوات وإضاءات مبهرة مع وضع الاستكشاف لتنمية شغف التكنولوجيا والأجهزة.",
      price: 140,
      currency: "ج.م",
      category: "حركة وروبوتات",
      ageTag: "عمر 6+ سنوات",
      image: "🤖",
      bgIconColor: "bg-cyan-50 text-cyan-500",
    },
    {
      id: 4,
      name: "مجموعة المكعبات الخشبية التعليمية",
      description: "مكعبات عالية الجودة لتطوير الذكاء الهندسي وتنمية المهارات الحركية الدقيقة.",
      price: 85,
      currency: "ج.م",
      category: "تعليمية",
      ageTag: "عمر 3+ سنوات",
      image: "🧱",
      bgIconColor: "bg-slate-50 text-slate-600",
    },
    {
      id: 5,
      name: "مجهر المستكشف الصغير العلمي",
      description: "ميكروسكوب ممتع مخصص للأطفال لرؤية تفاصيل الكائنات والأشياء من حولهم.",
      price: 190,
      currency: "ج.م",
      category: "تعليمية",
      ageTag: "عمر 8+ سنوات",
      image: "🔬",
      bgIconColor: "bg-emerald-50 text-emerald-500",
    },
    {
      id: 6,
      name: "لوح الكتابة والتعلم التفاعلي LCD",
      description: "شاشة حماية للعين مخصصة للكتابة والرسم اللانهائي بلمسة زر واحدة للمسح.",
      price: 65,
      currency: "ج.م",
      category: "إبداع ورسم",
      ageTag: "عمر 3+ سنوات",
      image: "📝",
      bgIconColor: "bg-purple-50 text-purple-500",
    }
  ], []);

  // Filtered categories lists
  const categories = ["الكل", "تعليمية", "حركة وروبوتات", "إبداع ورسم"];

  // Normalize Arabic and English text for professional search
  const normalizeText = (text: string): string => {
    if (!text) return "";
    return text
      .toLowerCase()
      .trim()
      // Normalize different Alif shapes to standard bare Alif
      .replace(/[أإآا]/g, "ا")
      // Normalize Teh Marbuta to Heh
      .replace(/ة/g, "ه")
      // Normalize Alif Maqsura to Yeh
      .replace(/ى/g, "ي")
      // Remove Arabic diacritics (Fatha, Damma, Kasra, Shadda, Sukun, Tanween)
      .replace(/[\u064B-\u0652]/g, "")
      // Convert multiple spaces to a single space
      .replace(/\s+/g, " ");
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = normalizeText(searchQuery);
    const queryTokens = normalizedQuery.split(" ").filter(Boolean);

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "الكل" || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (queryTokens.length === 0) return true;

      const normalizedName = normalizeText(product.name);
      const normalizedDesc = normalizeText(product.description);
      const normalizedCat = normalizeText(product.category);

      // Support search-as-you-type where every token in the query must match at least one product field
      return queryTokens.every(
        (token) =>
          normalizedName.includes(token) ||
          normalizedDesc.includes(token) ||
          normalizedCat.includes(token)
      );
    });
  }, [products, searchQuery, selectedCategory]);

  const handleAddToCart = (productId: number) => {
    setCartCount((prev) => prev + 1);
    setAddedProductId(productId);
    setTimeout(() => {
      setAddedProductId(null);
    }, 1500);
  };

  const getWhatsAppLink = (productName: string) => {
    const text = encodeURIComponent(
      `مرحباً شركة عمران للألعاب، أود طلب منتج: [${productName}] والاستفسار عن تفاصيل التوصيل.`
    );
    return `https://wa.me/201555570269?text=${text}`;
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#1e293b] flex flex-col antialiased">
      {/* HEADER SECTION */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo and Badge */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
            <div className="text-center sm:text-right">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                عمران <span className="text-[#f95738]">للألعاب</span>
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 mt-1 rounded-md text-xs font-bold bg-sky-50 text-[#0369a1] border border-sky-100">
                🇪🇬 التوصيل داخل مصر فقط (طنطا)
              </span>
            </div>
          </div>

          {/* Smart Search Bar */}
          <div className="w-full md:max-w-md relative">
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
              🔍
            </div>
            <input
              type="text"
              placeholder="ابحث عن لعبة، مهارة، أو نوع الألعاب..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-[#f95738] focus:bg-white transition-all duration-200"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 left-3 flex items-center text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            )}
          </div>

          {/* Interactive Cart */}
          <div className="flex items-center gap-4">
            <div className="relative inline-flex items-center px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl font-bold text-sm text-slate-800 shadow-2xs">
              <span className="ml-2">🛒</span> السلة
              <span className="absolute -top-2 -left-2 bg-[#f95738] text-white text-xs font-extrabold px-2 py-0.5 rounded-full shadow-md animate-pulse">
                {cartCount}
              </span>
            </div>
            <a
              href="https://wa.me/201555570269"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#25d366] hover:bg-[#20ba5a] text-white rounded-xl text-sm font-bold flex items-center gap-1.5 shadow-sm transition-colors"
            >
              💬 واتساب
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-500/10 via-[#f95738]/5 to-sky-500/10 py-16 sm:py-20 lg:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Copywriting Column */}
            <div className="lg:col-span-7 text-center lg:text-right space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f95738]/10 text-[#f95738] text-xs sm:text-sm font-extrabold">
                ✨ جودة، أمان، وتميز تعليمي وحركي
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight text-slate-900">
                عالم السعادة <br />
                <span className="text-[#f95738]">والابتكار لطفلك</span> 🧸
              </h2>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                شركة عمران التجارية تقدم لكم أحدث مستلزمات التعليم الإبداعي وألعاب التنمية الذكية والآمنة 100% التي تجمع بين المرح والتفكير الهندسي والحركي.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <a
                  href="#products-list"
                  className="px-8 py-3.5 bg-[#f95738] hover:bg-[#e04324] text-white font-extrabold rounded-xl shadow-lg shadow-[#f95738]/20 transition-all duration-200 transform hover:-translate-y-0.5 text-center"
                >
                  🎯 تصفح ألعابنا المميزة
                </a>
                <a
                  href="https://wa.me/201555570269"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-extrabold rounded-xl shadow-xs transition-all duration-200 text-center flex items-center justify-center gap-2"
                >
                  📞 اطلب مباشرة عبر الهاتف
                </a>
              </div>
            </div>

            {/* Graphic Badge Column */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#f95738]/25 to-amber-400/20 flex items-center justify-center border-4 border-white shadow-2xl animate-bounce duration-[4s]">
                <div className="text-8xl sm:text-9xl filter drop-shadow-lg">🧸</div>
                <div className="absolute -top-4 -right-4 bg-amber-400 text-slate-900 text-xs sm:text-sm font-black px-4 py-2 rounded-2xl shadow-lg rotate-12">
                  عروض قوية! 🔥
                </div>
                <div className="absolute -bottom-4 -left-4 bg-sky-400 text-white text-xs sm:text-sm font-black px-4 py-2 rounded-2xl shadow-lg -rotate-12">
                  آمنة وغير سامة 🧪
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE PROP BANNER */}
      <section className="bg-white py-8 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
              <div className="text-4xl bg-rose-50 p-3 rounded-xl">🛡️</div>
              <div>
                <h4 className="font-extrabold text-slate-800">أمان تام وجودة معتمدة</h4>
                <p className="text-xs text-slate-500 mt-1">جميع الألعاب مصنعة من مواد صديقة للبيئة وغير سامة للأطفال.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
              <div className="text-4xl bg-amber-50 p-3 rounded-xl">💡</div>
              <div>
                <h4 className="font-extrabold text-slate-800">ألعاب ذكية وتعليمية</h4>
                <p className="text-xs text-slate-500 mt-1">منتجات مختارة لتطوير التركيز والذكاء والمهارات الحركية والتفاعل.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
              <div className="text-4xl bg-emerald-50 p-3 rounded-xl">🚚</div>
              <div>
                <h4 className="font-extrabold text-slate-800">توصيل سريع وموثوق</h4>
                <p className="text-xs text-slate-500 mt-1">شحن مباشر وسريع داخل جمهورية مصر العربية مع فحص المنتج قبل الاستلام.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TODAY'S OFFERS BANNER */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-amber-500 to-[#f95738] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
            <div className="absolute right-0 top-0 opacity-10 text-[18rem] pointer-events-none translate-x-12 -translate-y-12">
              🎁
            </div>
            <div className="relative z-10 max-w-2xl space-y-4">
              <span className="bg-white/20 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                ⚡ عرض خاص بفرع طنطا
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold">خصم خاص بمناسبة موسم الأعياد والإجازات!</h3>
              <p className="text-sm sm:text-base text-white/95 leading-relaxed">
                اطلب أي لعبتين من الموقع اليوم واحصل على خصم فوري ومميز بالإضافة لشحن خاص ومباشر حتى باب منزلك في طنطا وجميع المحافظات. الدفع عند الاستلام بعد التأكد التام من الجودة.
              </p>
              <div className="pt-2">
                <a
                  href="https://wa.me/201555570269?text=مرحباً%20عمران%20للألعاب،%20أريد%20الاستفسار%20عن%20عروض%20اليوم"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-amber-50 text-slate-900 font-extrabold rounded-xl shadow-md transition-all duration-200 text-sm"
                >
                  🏷️ اضغط هنا لتفعيل العرض عبر واتساب
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN PRODUCTS SECTION (WITH INTERACTIVE CATEGORY SELECTOR AND SEARCH) */}
      <section className="py-16 bg-[#f8fafc] scroll-mt-20" id="products-list">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div className="text-center md:text-right space-y-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">الأكثر مبيعاً وتميزاً 🌟</h3>
              <p className="text-slate-500 text-sm max-w-md">ألعاب تعليمية وإبداعية ممتازة بأسعار منافسة تناسب كل الفئات العمرية.</p>
            </div>

            {/* Interactive Category Selector Tabs */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 ${
                    selectedCategory === cat
                      ? "bg-[#f95738] text-white shadow-md shadow-[#f95738]/20"
                      : "bg-white hover:bg-slate-50 text-slate-600 border border-slate-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col group"
                >
                  {/* Image/Emoji Box */}
                  <div className="bg-slate-50 py-12 flex items-center justify-center text-7xl select-none group-hover:scale-105 transition-transform duration-300 relative">
                    <span className="relative z-10">{product.image}</span>
                    <div className="absolute inset-0 bg-radial from-slate-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Product Details */}
                  <div className="p-6 flex flex-col flex-1 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-amber-50 text-amber-600 border border-amber-100">
                        {product.ageTag}
                      </span>
                      <span className="text-xs text-slate-400 font-bold">
                        {product.category}
                      </span>
                    </div>

                    <div className="space-y-1.5 flex-1">
                      <h4 className="text-lg font-extrabold text-slate-900 group-hover:text-[#f95738] transition-colors">
                        {product.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="border-t border-slate-100 pt-4 flex items-center justify-between gap-4">
                      <div>
                        <span className="text-2xl font-black text-[#f95738]">{product.price}</span>
                        <span className="text-xs font-bold text-slate-400 mr-1">{product.currency}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleAddToCart(product.id)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${
                            addedProductId === product.id
                              ? "bg-emerald-500 text-white"
                              : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                          }`}
                        >
                          {addedProductId === product.id ? "✓ تمت الإضافة" : "🛒 أضف للسلة"}
                        </button>
                        <a
                          href={getWhatsAppLink(product.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2 bg-[#f95738] hover:bg-[#e04324] text-white rounded-xl text-xs font-extrabold shadow-sm hover:shadow-md transition-all text-center"
                        >
                          ⚡ اطلب الآن
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center max-w-md mx-auto space-y-4">
              <div className="text-5xl">🔎</div>
              <h4 className="font-extrabold text-slate-800">لا توجد ألعاب مطابقة</h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                لم نجد أي لعبة تطابق بحثك حالياً. يمكنك إعادة كتابة الكلمة أو اختيار تصنيف آخر للبحث.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("الكل");
                }}
                className="px-4 py-2 bg-[#f95738] hover:bg-[#e04324] text-white font-bold rounded-xl text-xs"
              >
                إعادة ضبط البحث
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CALL TO ACTION (CTA) SECTION */}
      <section className="bg-[#0f172a] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute left-0 bottom-0 opacity-10 text-[20rem] pointer-events-none translate-y-16 -translate-x-16">
          🤖
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <h3 className="text-3xl sm:text-4xl font-extrabold">هل تبحث عن لعبة مخصصة أو تريد كميات؟</h3>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            شركة عمران التجارية توفر خدمة مخصصة لاستيراد وتوزيع الألعاب التعليمية والترفيهية للمدارس، الحضانات، والهدايا الخاصة بأسعار جملة منافسة.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://wa.me/201555570269?text=مرحباً%20عمران%20للألعاب،%20أود%20الاستفسار%20عن%20طلب%20كميات"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-[#f95738] hover:bg-[#e04324] text-white font-extrabold rounded-xl shadow-lg shadow-[#f95738]/20 transition-all duration-200"
            >
              📞 تواصل مباشر واتساب
            </a>
            <a
              href="tel:201555570269"
              className="px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-extrabold rounded-xl border border-slate-700 transition-all duration-200"
            >
              📱 اتصال هاتفي مباشر
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="bg-[#0f172a] text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Store Bio Column */}
            <div className="lg:col-span-6 space-y-6">
              <h4 className="text-xl sm:text-2xl font-black">
                عمران <span className="text-[#f95738]">للألعاب</span>
              </h4>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-md">
                شركة عمران التجارية — متخصصون في استيراد وتوزيع أجود أنواع ألعاب الأطفال والألعاب التعليمية بأعلى معايير الجودة والأمان (متاح الشحن داخل مصر فقط).
              </p>
              <div className="space-y-3">
                <p className="text-sm text-slate-300 flex items-center gap-2">
                  📍 <strong className="text-white">المعرض الرئيسي:</strong> طنطا، ميدان السيد البدوي
                </p>
                <p className="text-sm text-slate-300 flex items-center gap-2">
                  📍 <strong className="text-white">الفرع الثاني:</strong> شارع درب الابشيهي (قريباً تحت التجديد)
                </p>
                <p className="text-sm text-slate-300 flex items-center gap-2">
                  📍 <strong className="text-white">علامة مميزة:</strong> أمام بوابة نادي سيتي كلوب ومطعم سي السيد
                </p>
              </div>
            </div>

            {/* Payment & Contact Column */}
            <div className="lg:col-span-6 space-y-6">
              <h4 className="text-lg font-extrabold relative pb-2 border-b border-slate-800">
                طرق الدفع المتاحة بالمتجر 💳
              </h4>
              <p className="text-slate-400 text-sm">نوفر طرق دفع إلكترونية متعددة لتسهيل الشراء الآمن:</p>
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-red-950/40 text-red-400 border border-red-900/30">
                  🔴 فودافون كاش
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-950/40 text-sky-400 border border-sky-900/30">
                  🔵 إنستا باي (InstaPay)
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-slate-400 border border-slate-800">
                  💵 دفع نقدًا عند الاستلام
                </span>
              </div>

              <div className="pt-4 space-y-2">
                <p className="text-sm text-slate-300">
                  📞 <strong className="text-white">الهاتف والواتساب:</strong>{" "}
                  <a href="https://wa.me/201555570269" className="text-sky-400 font-extrabold hover:underline">
                    01555570269
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
            <p>
              جميع الحقوق محفوظة © 2026 لـ <strong>شركة عمران التجارية لتجارة لعب الأطفال</strong>.
            </p>
            <p>
              تصميم وتطوير: <span className="text-[#f95738] font-bold">Alaa Omran</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
