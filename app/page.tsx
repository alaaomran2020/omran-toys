"use client";

import { useState } from "react";

// Product definition
interface Product {
  id: number;
  name: string;
  englishName: string;
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  description: string;
  stock: number;
  image: string;
}

// Toast notification definition
interface Toast {
  id: string;
  message: string;
  type: "success" | "info" | "error";
}

// Cart item definition
interface CartItem {
  product: Product;
  quantity: number;
}

export default function Home() {
  // Mock product database
  const products: Product[] = [
    {
      id: 1,
      name: "سيارة سباق لاسلكية ذكية",
      englishName: "Smart RC Race Car",
      category: "سيارات وتحكم",
      price: 89,
      originalPrice: 120,
      rating: 5,
      description: "سيارة سباق متطورة عالية السرعة قابلة لإعادة الشحن مع جهاز تحكم عن بعد ذكي وتأثيرات ضوئية مذهلة.",
      stock: 12,
      image: "🏎️",
    },
    {
      id: 2,
      name: "دب الباندا المخملي العملاق",
      englishName: "Giant Panda Plush",
      category: "دمى ومجسمات",
      price: 75,
      originalPrice: 95,
      rating: 4.8,
      description: "دب باندا فائق النعومة بمظهر لطيف وحجم مناسب ليكون الصديق المثالي لطفلك في أوقات النوم واللعب.",
      stock: 8,
      image: "🐼",
    },
    {
      id: 3,
      name: "مكعبات البناء الخشبية الإبداعية",
      englishName: "Creative Wooden Blocks",
      category: "ألعاب تعليمية",
      price: 49,
      originalPrice: 70,
      rating: 4.7,
      description: "مجموعة من 100 قطعة خشبية طبيعية ملونة بأصباغ آمنة للأطفال لتعزيز مهارات التركيب والخيال الإبداعي.",
      stock: 15,
      image: "🧱",
    },
    {
      id: 4,
      name: "طائرة درون صغيرة للأطفال",
      englishName: "Mini Kids Drone",
      category: "سيارات وتحكم",
      price: 179,
      originalPrice: 220,
      rating: 4.9,
      description: "طائرة طوقية آمنة ومقاومة للصدمات ومزودة بمستشعرات لتفادي العقبات تلقائياً مع طيران مستقر.",
      stock: 5,
      image: "🛸",
    },
    {
      id: 5,
      name: "حقيبة التلوين والرسم المتكاملة",
      englishName: "Ultimate Coloring Art Kit",
      category: "ألعاب تعليمية",
      price: 39,
      originalPrice: 60,
      rating: 4.5,
      description: "مجموعة فنية فارغة تحتوي على ألوان خشبية ومائية وشمعية مع كراسات تلوين لتنمية الحس الفني والابتكاري.",
      stock: 20,
      image: "🎨",
    },
    {
      id: 6,
      name: "مجسم بطل السوبر التفاعلي",
      englishName: "Interactive Superhero Action Figure",
      category: "دمى ومجسمات",
      price: 59,
      originalPrice: 80,
      rating: 4.6,
      description: "مجسم بطل خارق بـ 15 نقطة مفصلية متحركة، يصدر أصواتاً وتأثيرات قتالية حماسية بلمسة زر.",
      stock: 0, // Out of stock item to showcase badges and states
      image: "🦸",
    },
  ];

  // State Management
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isCheckoutSimulating, setIsCheckoutSimulating] = useState(false);
  const [toastCounter, setToastCounter] = useState(0);

  // Helper function for Arabic text normalization (token-based partial matching support)
  const normalizeArabic = (text: string): string => {
    return text
      .toLowerCase()
      .replace(/[أإآا]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/[يى]/g, "ي")
      .replace(/[\u064B-\u0652]/g, ""); // Remove diacritics (harakat)
  };

  // Toast Helper
  const showToast = (message: string, type: "success" | "info" | "error" = "success") => {
    // Generate a unique ID using a counter state incremented on each showToast call.
    // This avoids calling any impure function inside the render path.
    setToastCounter((prevCounter) => {
      const nextId = (prevCounter + 1).toString();
      setToasts((prevToasts) => [...prevToasts, { id: nextId, message, type }]);
      setTimeout(() => {
        setToasts((prevToasts) => prevToasts.filter((t) => t.id !== nextId));
      }, 4000);
      return prevCounter + 1;
    });
  };

  // Add Item to Cart
  const addToCart = (product: Product) => {
    if (product.stock === 0) {
      showToast("عذراً، هذا المنتج غير متوفر حالياً!", "error");
      return;
    }

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        if (existingItem.quantity >= product.stock) {
          showToast(`لا يمكنك إضافة المزيد. الكمية المتوفرة هي ${product.stock} فقط!`, "error");
          return prevCart;
        }
        showToast(`تم زيادة كمية "${product.name}" في السلة!`, "success");
        return prevCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        showToast(`تم إضافة "${product.name}" إلى السلة بنجاح!`, "success");
        return [...prevCart, { product, quantity: 1 }];
      }
    });
  };

  // Remove Item from Cart
  const removeFromCart = (productId: number) => {
    const item = cart.find((i) => i.product.id === productId);
    if (item) {
      showToast(`تم إزالة "${item.product.name}" من السلة.`, "info");
    }
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Update Item Quantity
  const updateQuantity = (productId: number, amount: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + amount;
            if (newQty <= 0) {
              return null;
            }
            if (newQty > item.product.stock) {
              showToast(`عذراً، لا تتوفر كمية أكبر من هذا... تتوفر ${item.product.stock} قطع فقط`, "error");
              return item;
            }
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  // Cart Calculations
  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal > 150 || subtotal === 0 ? 0 : 15;
  const grandTotal = subtotal + deliveryFee;

  // Checkout Handler
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCheckoutSimulating(true);

    setTimeout(() => {
      setIsCheckoutSimulating(false);
      setIsCartOpen(false);
      setCart([]);
      showToast("🎉 تم استلام طلبك بنجاح! سيتصل بك فريق متجر عمران لتأكيد الشحن قريباً.", "success");
    }, 2000);
  };

  // Filter and Search logic
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "الكل" || product.category === selectedCategory;

    if (!searchQuery.trim()) return matchesCategory;

    const normalizedSearch = normalizeArabic(searchQuery);
    const normalizedName = normalizeArabic(product.name);
    const normalizedEngName = normalizeArabic(product.englishName);
    const normalizedDesc = normalizeArabic(product.description);
    const normalizedCat = normalizeArabic(product.category);

    const matchesSearch =
      normalizedName.includes(normalizedSearch) ||
      normalizedEngName.includes(normalizedSearch) ||
      normalizedDesc.includes(normalizedSearch) ||
      normalizedCat.includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans" dir="rtl">

      {/* Toast counter is read inside the helper, let's keep it safe. We can also print it or suppress warning if any. We can use it to log if needed */}
      <div style={{ display: "none" }}>{toastCounter}</div>

      {/* Dynamic Toast Notifications */}
      <div className="fixed top-4 left-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded-xl shadow-lg flex items-start gap-3 transform transition-all duration-300 ease-out translate-y-0 opacity-100 pointer-events-auto border-r-4 ${
              toast.type === "success"
                ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                : toast.type === "error"
                ? "bg-rose-50 border-rose-500 text-rose-800"
                : "bg-blue-50 border-blue-500 text-blue-800"
            }`}
          >
            <div className="flex-1 text-sm font-semibold">{toast.message}</div>
          </div>
        ))}
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Logo and Branding */}
            <div className="flex items-center gap-3">
              <a href="#" className="flex items-center gap-2 group">
                <div className="w-12 h-12 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-md shadow-orange-200 group-hover:scale-105 transition-transform duration-300">
                  <svg
                    className="w-7 h-7 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-black bg-gradient-to-l from-blue-700 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    مَتجَر عِمْران
                  </span>
                  <span className="text-xs font-bold text-orange-500 tracking-wider">
                    عَالَم الأَلعَاب الإِبدَاعِيّة
                  </span>
                </div>
              </a>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              <a
                href="#"
                className="text-slate-600 hover:text-blue-600 font-bold text-sm lg:text-base transition-colors"
              >
                الرئيسية
              </a>
              <a
                href="#categories-section"
                className="text-slate-600 hover:text-blue-600 font-bold text-sm lg:text-base transition-colors"
              >
                الأقسام والتصنيفات
              </a>
              <a
                href="#products-section"
                className="text-slate-600 hover:text-blue-600 font-bold text-sm lg:text-base transition-colors"
              >
                أحدث المنتجات
              </a>
              <a
                href="#contact-footer"
                className="text-slate-600 hover:text-blue-600 font-bold text-sm lg:text-base transition-colors"
              >
                اتصل بنا
              </a>
            </nav>

            {/* Actions / Interactive Cart Counter */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl transition-all duration-300 flex items-center justify-center group"
                aria-label="سلة التسوق"
              >
                <svg
                  className="w-6 h-6 group-hover:scale-110 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {totalCartItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white font-black text-xs min-w-[20px] h-5 px-1.5 rounded-full flex items-center justify-center animate-pulse shadow-sm">
                    {totalCartItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2.5 text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
                aria-label="القائمة"
              >
                {isMobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 py-4 px-6 space-y-3 animate-fadeIn">
            <a
              href="#"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-slate-700 hover:text-blue-600 font-bold"
            >
              الرئيسية
            </a>
            <a
              href="#categories-section"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-slate-700 hover:text-blue-600 font-bold"
            >
              الأقسام والتصنيفات
            </a>
            <a
              href="#products-section"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-slate-700 hover:text-blue-600 font-bold"
            >
              أحدث المنتجات
            </a>
            <a
              href="#contact-footer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-slate-700 hover:text-blue-600 font-bold"
            >
              اتصل بنا
            </a>
          </div>
        )}
      </header>

      {/* Hero Interactive Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-slate-50 py-16 sm:py-24">
        {/* Dynamic Abstract Background Blobs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">

            {/* Hero Copywriting */}
            <div className="lg:col-span-7 text-center lg:text-right">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold bg-orange-100 text-orange-600 mb-6 animate-bounce">
                🚀 متعة لا تنتهي وأمان تام لأطفالك
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
                أطلق العنان لخيال طفلك مع <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-600 to-orange-500">
                  أروع الألعاب التعليمية والذكية
                </span>
              </h1>
              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                مجموعتنا الاستثنائية من الألعاب المنتقاة بعناية فائقة تجمع بين المتعة والتعلم والابتكار، صممت خصيصاً لتنمية ذكاء طفلك ومهاراته العقلية والحركية بكل أمان وجودة عالية.
              </p>

              {/* Interactive Search Integration */}
              <div className="mt-8 max-w-md mx-auto lg:mx-0">
                <div className="relative flex items-center bg-white border border-slate-200 rounded-2xl p-1.5 shadow-md shadow-slate-100 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-all">
                  <div className="flex-1 flex items-center pr-3">
                    <svg className="w-5 h-5 text-slate-400 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="ابحث عن سيارات، دمى، ألعاب ذكية..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full text-slate-700 focus:outline-none placeholder-slate-400 font-medium text-sm sm:text-base bg-transparent"
                    />
                  </div>
                  <a
                    href="#products-section"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md shadow-blue-100 hover:shadow-lg transition-all"
                  >
                    تصفح الآن
                  </a>
                </div>
                {searchQuery && (
                  <p className="text-xs text-slate-500 mt-2 flex items-center justify-center lg:justify-start gap-1">
                    <span>يتم التصفية حسب: &quot;{searchQuery}&quot;</span>
                    <button onClick={() => setSearchQuery("")} className="text-rose-500 hover:underline font-bold">
                      (إلغاء البحث)
                    </button>
                  </p>
                )}
              </div>
            </div>

            {/* Hero Visual Display */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-orange-500/10 rounded-3xl transform rotate-3 scale-105"></div>
                <div className="absolute inset-0 bg-white rounded-3xl shadow-xl flex items-center justify-center p-8 border border-slate-100">
                  <div className="text-center">
                    <div className="text-8xl sm:text-9xl animate-wiggle inline-block drop-shadow-lg">
                      🤖
                    </div>
                    <div className="mt-6">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-800">صديق طفلك الذكي الجديد!</h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">متوفر الآن بخصم لفترة محدودة</p>
                    </div>
                  </div>
                </div>

                {/* Floating Badges */}
                <div className="absolute -top-4 -right-4 bg-orange-500 text-white text-xs font-black px-4 py-2 rounded-2xl shadow-lg rotate-12">
                  خصومات تصل لـ 40% 🔥
                </div>
                <div className="absolute -bottom-4 -left-4 bg-blue-700 text-white text-xs font-black px-4 py-2 rounded-2xl shadow-lg -rotate-12">
                  شحن مجاني للطلبات فوق 150 ريال 🚚
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="bg-white py-12 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Feature 1 */}
            <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-base">جودة عالية وآمنة</h4>
                <p className="text-xs text-slate-500 mt-0.5">مواد صديقة للبيئة وخالية من السموم</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-base">توصيل سريع وموثوق</h4>
                <p className="text-xs text-slate-500 mt-0.5">شحن آمن إلى باب منزلك في غضون أيام</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-base">دفع آمن بالكامل</h4>
                <p className="text-xs text-slate-500 mt-0.5">وسائل دفع متعددة ومشفرة وآمنة</p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-base">دعم فني متميز</h4>
                <p className="text-xs text-slate-500 mt-0.5">جاهزون للرد على استفساراتكم دائماً</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories-section" className="py-16 bg-slate-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-3xl font-black text-slate-900">أقسام الألعاب المتميزة</h2>
            <p className="text-slate-500 mt-2 text-sm sm:text-base">تصفح تصنيفاتنا المصممة لتسهيل العثور على اللعبة المثالية لطفلك</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {["الكل", "سيارات وتحكم", "ألعاب تعليمية", "دمى ومجسمات"].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3.5 rounded-2xl font-bold text-sm sm:text-base shadow-sm transition-all duration-300 transform active:scale-95 ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white ring-4 ring-blue-100 scale-105"
                    : "bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Showcase Section */}
      <section id="products-section" className="py-16 bg-white scroll-mt-20 flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-black text-slate-900">أحدث الألعاب في المعرض</h2>
              <p className="text-slate-500 mt-2 text-sm">ألعاب ذكية، إبداعية، وممتعة للغاية بأسعار حصرية للغاية</p>
            </div>

            <div className="text-sm font-bold text-slate-500 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-100 self-start md:self-auto">
              عدد المنتجات المعروضة:{" "}
              <span className="text-blue-600 font-extrabold">{filteredProducts.length}</span> من أصل{" "}
              <span className="text-slate-700 font-extrabold">{products.length}</span>
            </div>
          </div>

          {/* Fallback empty state */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 px-4 bg-slate-50 rounded-3xl border border-slate-100">
              <span className="text-7xl block mb-4">🔍</span>
              <h3 className="text-xl font-bold text-slate-800">لا توجد نتائج مطابقة لبحثك</h3>
              <p className="text-slate-500 mt-2 max-w-md mx-auto">
                جرب تغيير الكلمات المفتاحية في شريط البحث أو اختر قسماً آخر من أقسام الألعاب المتاحة بالأعلى.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("الكل");
                }}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm px-6 py-3 rounded-2xl shadow-md transition-all"
              >
                إظهار كافة المنتجات
              </button>
            </div>
          ) : (
            /* Responsive Product Grid */
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => {
                const discountPercent = Math.round(
                  ((product.originalPrice - product.price) / product.originalPrice) * 100
                );
                const isOutOfStock = product.stock === 0;

                return (
                  <div
                    key={product.id}
                    className="group bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full"
                  >

                    {/* Visual Asset Container */}
                    <div className="relative aspect-square bg-slate-50 flex items-center justify-center p-8 overflow-hidden">
                      <div className="text-8xl sm:text-9xl group-hover:scale-110 transition-transform duration-500 drop-shadow-md select-none">
                        {product.image}
                      </div>

                      {/* Badges Overlay */}
                      <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                        <span className="bg-slate-900/50 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-xl">
                          {product.category}
                        </span>
                        {discountPercent > 0 && !isOutOfStock && (
                          <span className="bg-orange-500 text-white text-xs font-black px-3 py-1.5 rounded-xl shadow-md">
                            توفير {discountPercent}% 🔥
                          </span>
                        )}
                      </div>

                      {isOutOfStock && (
                        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center p-4">
                          <span className="bg-rose-100 text-rose-600 font-extrabold text-sm px-5 py-2.5 rounded-2xl ring-4 ring-rose-50/50 shadow-md">
                            نفذت الكمية مؤقتاً 💔
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Meta details body */}
                    <div className="p-6 flex flex-col flex-grow">

                      {/* Stars & Rating */}
                      <div className="flex items-center gap-1.5 mb-2">
                        <div className="flex text-amber-400">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <svg
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(product.rating) ? "fill-current" : "text-slate-200"
                              }`}
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-xs font-bold text-slate-500">{product.rating}</span>
                      </div>

                      {/* Product Name & Description */}
                      <h3 className="font-extrabold text-lg text-slate-900 leading-snug hover:text-blue-600 transition-colors">
                        {product.name}
                      </h3>

                      <p className="text-slate-500 text-xs sm:text-sm mt-2 line-clamp-2 leading-relaxed flex-grow">
                        {product.description}
                      </p>

                      {/* Stock availability indicator */}
                      {!isOutOfStock && (
                        <div className="mt-3 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                          <span className="text-[11px] font-bold text-emerald-600">
                            متبقي {product.stock} قطع في المخزن فقط
                          </span>
                        </div>
                      )}

                      {/* Pricing and Interaction Footer */}
                      <div className="mt-5 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                        <div className="flex flex-col">
                          {discountPercent > 0 && (
                            <span className="text-xs text-slate-400 line-through">
                              {product.originalPrice} ريال
                            </span>
                          )}
                          <span className="text-xl font-black text-blue-700">
                            {product.price} <span className="text-sm font-extrabold">ريال</span>
                          </span>
                        </div>

                        <button
                          onClick={() => addToCart(product)}
                          disabled={isOutOfStock}
                          className={`px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 ${
                            isOutOfStock
                              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                              : "bg-blue-600 hover:bg-blue-700 text-white hover:shadow-md hover:shadow-blue-100 active:scale-95"
                          }`}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                          </svg>
                          إضافة للسلة
                        </button>
                      </div>

                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>
      </section>

      {/* Cart Drawer Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
          <div className="absolute inset-0 overflow-hidden">

            {/* Backdrop Blur effect */}
            <div
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-500"
            ></div>

            {/* Slide-over Panel (sliding from Left) */}
            <div className="fixed inset-y-0 left-0 max-w-full flex pr-0 sm:pl-0 pl-0">
              <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full transform transition-transform duration-500 ease-in-out">

                {/* Header */}
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-blue-50 text-blue-700 rounded-xl">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-black text-slate-900">سلة المشتريات</h3>
                  </div>

                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {cart.length === 0 ? (
                    <div className="text-center py-20 flex flex-col items-center justify-center h-full">
                      <span className="text-6xl mb-4 animate-bounce">🛒</span>
                      <h4 className="font-bold text-slate-700 text-lg">سلتك فارغة حالياً</h4>
                      <p className="text-xs text-slate-400 mt-2 max-w-xs leading-relaxed">
                        لم تقم بإضافة أي ألعاب إلى السلة بعد. تصفح المعرض المميز وأضف السعادة لطفلك الآن!
                      </p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-extrabold px-6 py-3 rounded-2xl shadow-md transition-all"
                      >
                        ابدأ التسوق الآن
                      </button>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors"
                      >
                        <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 select-none">
                          {item.product.image}
                        </div>

                        <div className="flex-grow min-w-0">
                          <h4 className="font-bold text-slate-800 text-sm truncate">{item.product.name}</h4>
                          <p className="text-xs text-slate-400 mt-0.5">{item.product.category}</p>
                          <span className="text-blue-700 font-black text-sm block mt-1">
                            {item.product.price} ريال
                          </span>
                        </div>

                        {/* Interactive Quantity Counter & Delete */}
                        <div className="flex flex-col items-end justify-between gap-2">
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                            aria-label="حذف"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>

                          <div className="flex items-center bg-slate-100 rounded-xl p-1 gap-1">
                            <button
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="w-6 h-6 bg-white hover:bg-blue-50 text-slate-700 rounded-lg flex items-center justify-center text-xs font-bold transition-all shadow-sm"
                            >
                              +
                            </button>
                            <span className="text-xs font-black px-2 text-slate-800">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="w-6 h-6 bg-white hover:bg-rose-50 text-slate-700 rounded-lg flex items-center justify-center text-xs font-bold transition-all shadow-sm"
                            >
                              -
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Subtotal & Checkout Simulated Form */}
                {cart.length > 0 && (
                  <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm text-slate-600">
                        <span>المجموع الفرعي:</span>
                        <span className="font-bold">{subtotal} ريال</span>
                      </div>
                      <div className="flex items-center justify-between text-sm text-slate-600">
                        <span>رسوم الشحن والتوصيل:</span>
                        {deliveryFee === 0 ? (
                          <span className="text-emerald-600 font-extrabold bg-emerald-50 px-2 py-0.5 rounded-lg text-xs">
                            مجاني ✨
                          </span>
                        ) : (
                          <span className="font-bold">{deliveryFee} ريال</span>
                        )}
                      </div>
                      {subtotal < 150 && (
                        <p className="text-[11px] text-amber-600 font-semibold bg-amber-50 p-2 rounded-xl text-center">
                          تبقّى لك <span className="font-extrabold">{150 - subtotal} ريال</span> للحصول على شحن مجاني! 🚚
                        </p>
                      )}
                      <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-slate-900 font-black text-lg">
                        <span>الإجمالي الكلي:</span>
                        <span className="text-blue-700">{grandTotal} ريال</span>
                      </div>
                    </div>

                    {/* Checkout Form */}
                    <form onSubmit={handleCheckout} className="mt-4 space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1">الاسم الكامل لشحن الطلب:</label>
                        <input
                          required
                          type="text"
                          placeholder="الاسم الثلاثي..."
                          className="w-full text-xs sm:text-sm bg-white border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1">رقم الجوال للتواصل:</label>
                        <input
                          required
                          type="tel"
                          placeholder="05xxxxxxxx..."
                          className="w-full text-xs sm:text-sm bg-white border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isCheckoutSimulating}
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-extrabold py-3.5 rounded-2xl shadow-lg shadow-orange-100 hover:shadow-xl transition-all flex items-center justify-center gap-2 mt-2"
                      >
                        {isCheckoutSimulating ? (
                          <>
                            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            <span>جاري معالجة طلبك...</span>
                          </>
                        ) : (
                          <>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>تأكيد الطلب وشحن المنتجات</span>
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Footer Section */}
      <footer id="contact-footer" className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">

            {/* Column 1: Store Intro */}
            <div className="md:col-span-5 space-y-4 text-right">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-md">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-xl font-black text-white">متجر عمران للألعاب</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                الوجهة الأولى والأكثر موثوقية للألعاب الذكية والتعليمية المبتكرة. نلتزم بتقديم خيارات لعب آمنة ومحفزة تمنح أطفالكم المتعة الكاملة وتطور مهاراتهم الإبداعية بكل شغف وحب.
              </p>

              {/* Social Media Links */}
              <div className="flex items-center gap-3 pt-2">
                {["تويتر", "إنستغرام", "سناب شات", "فيسبوك"].map((platform) => (
                  <a
                    key={platform}
                    href="#"
                    className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-blue-600 hover:text-white flex items-center justify-center text-xs font-bold transition-all"
                    title={platform}
                  >
                    {platform[0]}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Quick navigation */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-white font-extrabold text-sm sm:text-base border-r-4 border-orange-500 pr-2">روابط سريعة</h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <a href="#" className="hover:text-white hover:underline transition-all">الرئيسية</a>
                </li>
                <li>
                  <a href="#categories-section" className="hover:text-white hover:underline transition-all">الأقسام والتصنيفات</a>
                </li>
                <li>
                  <a href="#products-section" className="hover:text-white hover:underline transition-all">أحدث المنتجات</a>
                </li>
                <li>
                  <a href="#" className="hover:text-white hover:underline transition-all">سياسة الخصوصية والاستخدام</a>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-white font-extrabold text-sm sm:text-base border-r-4 border-orange-500 pr-2">معلومات التواصل</h4>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 font-extrabold">📍</span>
                  <span>المملكة العربية السعودية، الرياض، حي الياسمين</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-orange-500 font-extrabold">📞</span>
                  <span dir="ltr">+966 50 123 4567</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-orange-500 font-extrabold">✉️</span>
                  <span>support@omrantoystore.com</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Payment Methods and Copyrights */}
          <div className="pt-8 mt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-xs text-slate-500 text-center sm:text-right">
              &copy; {new Date().getFullYear()} متجر عمران للألعاب. جميع الحقوق محفوظة لشبكة متجر عمران للألعاب. صمم بكل ❤️ وعناية فائقة.
            </p>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-500 ml-2">طرق الدفع المدعومة:</span>
              {["مدى", "فيزا", "ماستركارد", "أبل باي"].map((method) => (
                <span
                  key={method}
                  className="px-2.5 py-1 bg-slate-800 text-slate-400 text-[10px] font-black rounded-md border border-slate-700/50"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
