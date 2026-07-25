"use client";

import React, { useState, useTransition, useMemo } from "react";
import Image from "next/image";
import {
  categories,
  products,
  offers,
  reviews,
  features,
  Product,
} from "../data/products";

// Inline custom SVGs for toy illustrations, features, and social icons to ensure premium look and 0 external network dependecy

function ToyIcon({ type, className = "w-12 h-12" }: { type: string; className?: string }) {
  if (type === "magnet-blocks") {
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="15" y="15" width="30" height="30" rx="6" fill="#4D96FF" />
        <rect x="55" y="15" width="30" height="30" rx="6" fill="#FF6B6B" />
        <rect x="15" y="55" width="30" height="30" rx="6" fill="#FFD166" />
        <rect x="55" y="55" width="30" height="30" rx="6" fill="#06D6A0" />
        <circle cx="30" cy="30" r="4" fill="white" />
        <circle cx="70" cy="30" r="4" fill="white" />
        <circle cx="30" cy="70" r="4" fill="white" />
        <circle cx="70" cy="70" r="4" fill="white" />
        <path d="M40 30H60" stroke="white" strokeWidth="4" strokeDasharray="2 2" />
        <path d="M40 70H60" stroke="white" strokeWidth="4" strokeDasharray="2 2" />
        <path d="M30 40V60" stroke="white" strokeWidth="4" strokeDasharray="2 2" />
        <path d="M70 40V60" stroke="white" strokeWidth="4" strokeDasharray="2 2" />
      </svg>
    );
  }
  if (type === "giant-bear") {
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="35" r="14" fill="#C29B7C" />
        <circle cx="30" cy="35" r="7" fill="#FFCCD5" />
        <circle cx="70" cy="35" r="14" fill="#C29B7C" />
        <circle cx="70" cy="35" r="7" fill="#FFCCD5" />
        <circle cx="50" cy="55" r="32" fill="#D4AD8C" />
        <ellipse cx="50" cy="62" rx="14" ry="10" fill="#F5EBE0" />
        <path d="M46 60 C48 57 52 57 54 60 Z" fill="#3D2612" />
        <circle cx="40" cy="48" r="4" fill="#3D2612" />
        <circle cx="60" cy="48" r="4" fill="#3D2612" />
      </svg>
    );
  }
  if (type === "rc-car") {
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 60C15 50 30 45 50 45C70 45 85 50 85 60C85 68 70 72 50 72C30 72 15 68 15 60Z" fill="#06D6A0" />
        <path d="M35 45C40 32 60 32 65 45Z" fill="#E8F1F5" />
        <circle cx="32" cy="68" r="10" fill="#2B2D42" />
        <circle cx="32" cy="68" r="4" fill="#F8F9FA" />
        <circle cx="68" cy="68" r="10" fill="#2B2D42" />
        <circle cx="68" cy="68" r="4" fill="#F8F9FA" />
        <path d="M75 42L82 25" stroke="#FFD166" strokeWidth="3" strokeLinecap="round" />
        <circle cx="82" cy="25" r="3" fill="#FFD166" />
      </svg>
    );
  }
  if (type === "drawing-board") {
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="15" y="15" width="70" height="60" rx="8" fill="#FF6B6B" />
        <rect x="23" y="23" width="54" height="44" rx="4" fill="#FFFFFF" />
        <path d="M30 35 C40 30 45 55 55 40 C65 25 60 60 70 50" stroke="#FFD166" strokeWidth="4" strokeLinecap="round" />
        <rect x="35" y="80" width="30" height="6" rx="3" fill="#E5E7EB" />
        <circle cx="50" cy="83" r="1.5" fill="#9CA3AF" />
      </svg>
    );
  }
  if (type === "smart-scooter") {
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M30 25H60" stroke="#4D96FF" strokeWidth="6" strokeLinecap="round" />
        <path d="M45 25V75" stroke="#4D96FF" strokeWidth="6" strokeLinecap="round" />
        <path d="M25 75H70" stroke="#FFD166" strokeWidth="8" strokeLinecap="round" />
        <circle cx="30" cy="80" r="10" fill="#FF6B6B" />
        <circle cx="30" cy="80" r="4" fill="white" />
        <circle cx="65" cy="80" r="10" fill="#FF6B6B" />
        <circle cx="65" cy="80" r="4" fill="white" />
      </svg>
    );
  }
  if (type === "classic-board") {
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="15" y="15" width="70" height="70" rx="10" fill="#8338EC" />
        <rect x="23" y="23" width="54" height="54" rx="4" fill="#FFFFFF" />
        <rect x="23" y="23" width="27" height="27" fill="#E5E7EB" />
        <rect x="50" y="50" width="27" height="27" fill="#E5E7EB" />
        <circle cx="36" cy="36" r="6" fill="#FF6B6B" />
        <circle cx="63" cy="63" r="6" fill="#4D96FF" />
      </svg>
    );
  }
  if (type === "wooden-train") {
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="15" y="45" width="30" height="25" rx="4" fill="#FFD166" />
        <rect x="48" y="45" width="30" height="25" rx="4" fill="#06D6A0" />
        <rect x="35" y="30" width="10" height="15" fill="#FF6B6B" />
        <circle cx="23" cy="74" r="8" fill="#2B2D42" />
        <circle cx="37" cy="74" r="8" fill="#2B2D42" />
        <circle cx="56" cy="74" r="8" fill="#2B2D42" />
        <circle cx="70" cy="74" r="8" fill="#2B2D42" />
        <path d="M45 58H48" stroke="#4D96FF" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "puppet-family") {
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="35" cy="40" r="14" fill="#FFD166" />
        <path d="M23 54C23 48 47 48 47 54V75H23V54Z" fill="#4D96FF" />
        <circle cx="65" cy="45" r="12" fill="#FFD166" />
        <path d="M55 57C55 52 75 52 75 57V75H55V57Z" fill="#FF6B6B" />
        <circle cx="35" cy="38" r="2" fill="#3D2612" />
        <circle cx="65" cy="43" r="2" fill="#3D2612" />
      </svg>
    );
  }
  return (
    <div className={`${className} bg-amber-100 rounded-full flex items-center justify-center text-2xl`}>
      🧸
    </div>
  );
}

function FeatureIcon({ type }: { type: string }) {
  if (type === "shipping") {
    return (
      <svg className="w-8 h-8 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    );
  }
  if (type === "quality") {
    return (
      <svg className="w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    );
  }
  if (type === "support") {
    return (
      <svg className="w-8 h-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    );
  }
  if (type === "security") {
    return (
      <svg className="w-8 h-8 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    );
  }
  return null;
}

export default function Home() {
  // Navigation / Filter / Search and UI states
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [tempSearchQuery, setTempSearchQuery] = useState<string>("");
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [notification, setNotification] = useState<string | null>(null);

  const [, startTransition] = useTransition();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTempSearchQuery(val);
    startTransition(() => {
      setSearchQuery(val);
    });
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      const matchesSearch =
        product.name.includes(searchQuery) ||
        product.description.includes(searchQuery);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Cart operations
  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
    triggerNotification(`تم إضافة "${product.name}" إلى السلة بنجاح!`);
  };

  const updateQuantity = (productId: string, amount: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + amount;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is { product: Product; quantity: number } => item !== null)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const triggerNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Smooth scroll to element helper
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">

      {/* Dynamic Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-amber-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce border-2 border-white">
          <span className="text-xl">🎉</span>
          <p className="font-bold text-sm md:text-base">{notification}</p>
        </div>
      )}

      {/* HEADER SECTION */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-amber-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Logo and Brand Name */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection("hero")}>
              <div className="relative w-12 h-12 bg-amber-400 rounded-full flex items-center justify-center shadow-md transform hover:rotate-12 transition-all">
                <span className="text-2xl font-black text-white">ع</span>
                <span className="absolute -bottom-1 -right-1 text-base">🧸</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-blue-600">
                  عمران <span className="text-amber-500">تويز</span>
                </span>
                <span className="text-[10px] text-gray-500 font-bold -mt-1">OMRAN TOYS</span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8 text-gray-600 font-bold">
              <button onClick={() => scrollToSection("hero")} className="hover:text-blue-600 transition-colors">الرئيسية</button>
              <button onClick={() => scrollToSection("categories")} className="hover:text-blue-600 transition-colors">التصنيفات</button>
              <button onClick={() => scrollToSection("featured")} className="hover:text-blue-600 transition-colors">المنتجات المميزة</button>
              <button onClick={() => scrollToSection("offers")} className="hover:text-blue-600 transition-colors">عروض اليوم</button>
              <button onClick={() => scrollToSection("why-us")} className="hover:text-blue-600 transition-colors">لماذا نحن؟</button>
              <button onClick={() => scrollToSection("reviews")} className="hover:text-blue-600 transition-colors">آراء العملاء</button>
            </nav>

            {/* Header Interactive Actions */}
            <div className="flex items-center gap-4">

              {/* Search Toggle Button */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2.5 rounded-full hover:bg-amber-50 text-gray-700 hover:text-amber-500 transition-all relative group"
                aria-label="بحث"
              >
                <svg className="w-6 h-6 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Cart Toggle Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2.5 rounded-full hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-all relative group"
                aria-label="سلة التسوق"
              >
                <svg className="w-6 h-6 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/3 -translate-y-1/3 bg-red-500 rounded-full border-2 border-white">
                    {cartItemCount}
                  </span>
                )}
              </button>

            </div>

          </div>
        </div>

        {/* Dynamic Expandable Search Bar */}
        {isSearchOpen && (
          <div className="bg-amber-50 border-t border-amber-100 py-4 animate-fade-in">
            <div className="max-w-4xl mx-auto px-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="ابحث عن لعبتك المفضلة (مثال: مكعبات، دبدوب، سكوتر)..."
                  value={tempSearchQuery}
                  onChange={handleSearchChange}
                  className="w-full bg-white border-2 border-amber-200 focus:border-amber-400 rounded-2xl px-12 py-3 text-right focus:outline-none text-gray-800 placeholder-gray-400 font-medium shadow-inner transition-all"
                  autoFocus
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                {tempSearchQuery && (
                  <button
                    onClick={() => {
                      setTempSearchQuery("");
                      startTransition(() => setSearchQuery(""));
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-amber-50 via-white to-transparent pt-12 pb-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-12 items-center">

            {/* Hero Left/Main Content (Text & CTA) */}
            <div className="md:col-span-6 text-right space-y-6 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 font-extrabold text-xs md:text-sm shadow-sm animate-pulse">
                ✨ تشكيلة جديدة ومثيرة وصلت حديثاً!
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
                عالم من <span className="text-blue-600 relative inline-block">الفرح <span className="absolute bottom-1 right-0 left-0 h-2 bg-blue-100 -z-10 rounded"></span></span> والابتكار لطفلك!
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 font-medium leading-relaxed">
                في متجر <strong className="text-amber-500 font-black">عمران للألعاب</strong>، نهتم بتقديم أفضل الألعاب التعليمية والدمى والمجسمات التي تدعم ذكاء وإبداع أطفالكم بأعلى معايير الأمان والجودة العالمية.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4 justify-start">
                {/* Shop Now Action */}
                <button
                  onClick={() => scrollToSection("featured")}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-black px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:translate-y-[-2px] transition-all duration-300 text-base md:text-lg flex items-center gap-3 cursor-pointer"
                >
                  🚀 تسوّق الآن
                </button>
                {/* WhatsApp Chat Action */}
                <a
                  href="https://wa.me/966500000000?text=مرحباً%20متجر%20عمران%20للألعاب،%20أرغب%20في%20الاستفسار%20عن%20ألعابكم%20المميزة"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-black px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:translate-y-[-2px] transition-all duration-300 text-base md:text-lg flex items-center gap-3"
                >
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  تواصل معنا
                </a>
              </div>

              {/* Highlighting metrics */}
              <div className="flex items-center gap-6 pt-6 justify-start text-right">
                <div className="border-r-4 border-amber-400 pr-3">
                  <span className="block text-2xl font-black text-gray-900">+1000</span>
                  <span className="text-xs text-gray-500 font-bold">طفل سعيد أبهجناهم</span>
                </div>
                <div className="border-r-4 border-blue-500 pr-3">
                  <span className="block text-2xl font-black text-gray-900">100%</span>
                  <span className="text-xs text-gray-500 font-bold">آمنة وموثوقة</span>
                </div>
              </div>
            </div>

            {/* Hero Right Content (Vector Illustration) */}
            <div className="md:col-span-6 flex justify-center items-center relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-amber-200 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob"></div>
              <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob animation-delay-2000"></div>

              <div className="relative w-full max-w-[500px] h-[350px] transform hover:scale-[1.02] transition-transform duration-500 shadow-2xl rounded-3xl overflow-hidden border-4 border-white bg-amber-50">
                <Image
                  src="/assets/hero-banner.svg"
                  alt="مجموعة ألعاب عمران تويز المميزة"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                  className="object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROMOTIONAL BANNER */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white py-6 overflow-hidden shadow-lg">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-right">
            <span className="text-3xl animate-bounce">🎁</span>
            <div>
              <h2 className="text-lg md:text-xl font-black">شحن مجاني لكافة مناطق المملكة!</h2>
              <p className="text-sm text-blue-100 font-bold">عند شراء أي منتجين أو أكثر، العرض متاح طوال هذا الأسبوع فقط.</p>
            </div>
          </div>
          <button
            onClick={() => scrollToSection("featured")}
            className="bg-amber-400 hover:bg-amber-300 text-gray-950 font-black px-6 py-2.5 rounded-xl text-sm md:text-base transition-all hover:scale-105 shadow-md flex items-center gap-2"
          >
            🛒 تسوق العرض الآن
          </button>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section id="categories" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-blue-600 font-black text-xs md:text-sm bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">بوابة طفلك للمرح</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900">تصفّح ألعابنا حسب التصنيف</h2>
            <div className="h-1.5 w-24 bg-amber-400 mx-auto rounded-full"></div>
            <p className="text-gray-500 font-medium text-sm md:text-base">اخترنا لكم تصنيفات متنوعة ومدروسة تناسب كافة اهتمامات الأطفال وأعمارهم المختلفة.</p>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">

            {/* "All" Toggle Option */}
            <div
              onClick={() => setSelectedCategory("all")}
              className={`p-6 rounded-2xl border-2 text-center cursor-pointer transition-all duration-300 ${
                selectedCategory === "all"
                  ? "border-blue-500 bg-blue-50 text-blue-600 shadow-lg scale-105"
                  : "border-gray-100 hover:border-amber-300 hover:bg-amber-50/50"
              }`}
            >
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="font-black text-base md:text-lg mb-1">الكل</h3>
              <p className="text-xs text-gray-500 font-bold">استعرض كافة ألعابنا</p>
            </div>

            {categories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`p-6 rounded-2xl border-2 text-center cursor-pointer transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? "border-blue-500 bg-blue-50 text-blue-600 shadow-lg scale-105"
                    : `border-gray-100 ${cat.color}`
                }`}
              >
                <div className="text-4xl mb-4">{cat.icon}</div>
                <h3 className="font-black text-base md:text-lg mb-1">{cat.name}</h3>
                <p className="text-xs text-gray-500 font-bold">{cat.description}</p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* FEATURED PRODUCTS SECTION */}
      <section id="featured" className="py-20 bg-[#F9FAFB] border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 text-right">
            <div className="space-y-4">
              <span className="text-amber-600 font-black text-xs md:text-sm bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">اختياراتنا المفضلة</span>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900">ألعابنا المميزة والأكثر مبيعاً</h2>
              <p className="text-gray-500 font-medium text-sm md:text-base max-w-xl">اخترنا لطفلك باقة من الألعاب عالية الجودة التي لاقت رواجاً كبيراً وحازت على رضا وإعجاب الأمهات والآباء.</p>
            </div>
            {/* Desktop Filters Info */}
            {selectedCategory !== "all" && (
              <button
                onClick={() => setSelectedCategory("all")}
                className="self-start md:self-auto bg-amber-100 text-amber-800 font-bold px-4 py-2 rounded-xl text-sm border border-amber-200 transition-all hover:bg-amber-200"
              >
                عرض كافة المنتجات ({products.length})
              </button>
            )}
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl border border-gray-100 hover:border-amber-200 hover:shadow-2xl transition-all duration-300 flex flex-col overflow-hidden group relative"
                >

                  {/* Tag/Badge if exists */}
                  {product.tag && (
                    <span className="absolute top-4 right-4 z-10 bg-amber-500 text-white font-extrabold text-[10px] md:text-xs px-2.5 py-1 rounded-full shadow">
                      {product.tag}
                    </span>
                  )}

                  {/* Rating Badge */}
                  <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md font-bold text-xs px-2.5 py-1 rounded-full text-amber-500 shadow-sm flex items-center gap-1">
                    <span>⭐</span>
                    <span>{product.rating}</span>
                  </div>

                  {/* Playful Vector Image Box */}
                  <div className="aspect-square bg-amber-50/50 p-6 flex items-center justify-center relative overflow-hidden group-hover:bg-amber-100/30 transition-colors">
                    <ToyIcon type={product.icon} className="w-36 h-36 transition-transform duration-500 group-hover:scale-110" />
                  </div>

                  {/* Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4 text-right">

                    <div className="space-y-2">
                      <span className="text-xs font-bold text-blue-500">
                        {categories.find((c) => c.id === product.category)?.name || "قسم الألعاب"}
                      </span>
                      <h3 className="font-extrabold text-base md:text-lg text-gray-900 line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2">
                      {/* Price Tag */}
                      <div className="flex items-baseline gap-2 justify-start">
                        <span className="text-2xl font-black text-gray-900">{product.price} ر.س</span>
                        {product.originalPrice && (
                          <span className="text-sm font-bold text-gray-400 line-through">{product.originalPrice} ر.س</span>
                        )}
                      </div>

                      {/* Add to Cart Button */}
                      <button
                        onClick={() => addToCart(product)}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-3 rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer group-hover:translate-y-[-1px]"
                      >
                        <span>🛒</span>
                        <span>أضف إلى السلة</span>
                      </button>
                    </div>

                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-3xl border-2 border-dashed border-gray-100 max-w-lg mx-auto">
              <span className="text-5xl block mb-4">🧸</span>
              <h3 className="font-bold text-xl text-gray-700">لم نجد أي ألعاب متطابقة</h3>
              <p className="text-gray-500 text-sm mt-1">امسح البحث أو اختر تصنيفاً آخر لاستكشاف الألعاب المتاحة لدينا.</p>
              <button
                onClick={() => {
                  setTempSearchQuery("");
                  startTransition(() => {
                    setSearchQuery("");
                  });
                  setSelectedCategory("all");
                }}
                className="mt-6 bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold"
              >
                عرض كل الألعاب
              </button>
            </div>
          )}

        </div>
      </section>

      {/* TODAY'S OFFERS */}
      <section id="offers" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-red-600 font-black text-xs md:text-sm bg-red-50 px-3 py-1.5 rounded-full border border-red-100">فرصة للتوفير</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900">عروض اليوم الحصرية 🔥</h2>
            <div className="h-1.5 w-24 bg-red-400 mx-auto rounded-full"></div>
            <p className="text-gray-500 font-medium text-sm md:text-base">وفر أكثر مع عروضنا المميزة والحصرية اليومية على تشكيلات مختارة بعناية.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-8 border border-amber-200/50 hover:shadow-xl transition-all flex flex-col md:flex-row items-center gap-6 text-right"
              >

                {/* Offer Image Graphic */}
                <div className="bg-white rounded-2xl p-4 shadow-sm w-36 h-36 flex items-center justify-center shrink-0 border border-amber-100">
                  <ToyIcon type={offer.product.icon} className="w-24 h-24" />
                </div>

                <div className="flex-1 space-y-4">

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 justify-start">
                      <span className="bg-red-500 text-white font-extrabold text-xs px-2.5 py-1 rounded-full">{offer.discount}</span>
                      <span className="text-xs font-bold text-red-600 animate-pulse">⏰ {offer.expiryText}</span>
                    </div>
                    <h3 className="font-extrabold text-lg md:text-xl text-gray-900">{offer.title}</h3>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed">{offer.product.name}</p>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-gray-900">{offer.product.price} ر.س</span>
                      {offer.product.originalPrice && (
                        <span className="text-xs font-bold text-gray-400 line-through">{offer.product.originalPrice} ر.س</span>
                      )}
                    </div>

                    <button
                      onClick={() => addToCart(offer.product)}
                      className="bg-gray-900 hover:bg-gray-800 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>🛒</span>
                      <span>اشتري العرض</span>
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* WHY OMRAN TOYS */}
      <section id="why-us" className="py-20 bg-[#F9FAFB] border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-blue-600 font-black text-xs md:text-sm bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">سر تميزنا</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900">لماذا يختار الآباء والأمهات عمران تويز؟</h2>
            <div className="h-1.5 w-24 bg-blue-400 mx-auto rounded-full"></div>
            <p className="text-gray-500 font-medium text-sm md:text-base">ملتزمون بتقديم قيم حقيقية ومزايا فريدة تضمن لكم تجربة تسوق راقية لراحة عائلتكم.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="bg-white p-8 rounded-3xl border border-gray-100 text-center hover:translate-y-[-4px] hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-amber-100">
                  <FeatureIcon type={feature.iconType} />
                </div>
                <h3 className="font-extrabold text-lg text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-sm text-gray-500 font-medium leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CUSTOMER REVIEWS SECTION */}
      <section id="reviews" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-amber-600 font-black text-xs md:text-sm bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">آراء وشهادات</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900">سعداء بثقة عملائنا الغالية 💝</h2>
            <div className="h-1.5 w-24 bg-amber-400 mx-auto rounded-full"></div>
            <p className="text-gray-500 font-medium text-sm md:text-base">كلمات عملائنا الكرام تملؤنا فخراً وتدفعنا دائماً لمزيد من الإتقان والتميز.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-amber-50/40 p-8 rounded-3xl border border-amber-100/50 flex flex-col justify-between text-right relative"
              >

                <span className="absolute top-6 left-6 text-5xl text-amber-200 font-serif opacity-70">”</span>

                <div className="space-y-4 relative z-10">

                  {/* Rating */}
                  <div className="flex items-center gap-1 justify-start">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <span key={idx} className="text-lg">
                        {idx < review.rating ? "⭐" : "☆"}
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-700 text-sm md:text-base font-medium leading-relaxed">
                    {review.comment}
                  </p>

                </div>

                <div className="flex items-center gap-3 pt-6 border-t border-amber-100/60 mt-6 justify-start">
                  <div className={`w-10 h-10 rounded-full ${review.avatarColor} flex items-center justify-center text-white font-extrabold`}>
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900">{review.name}</h4>
                    <span className="text-[10px] text-gray-400 font-bold">{review.date}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CALL TO ACTION SECTION */}
      <section className="py-16 bg-gradient-to-br from-amber-400 to-orange-500 text-white relative overflow-hidden shadow-2xl">
        {/* Playful background shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/4"></div>

        <div className="max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
          <span className="text-4xl md:text-5xl block animate-bounce">🎈</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white">هل أنت مستعد لمفاجأة طفلك؟</h2>
          <p className="text-base sm:text-lg lg:text-xl text-amber-50 font-medium max-w-2xl mx-auto">
            احصل على ألعابنا المميزة والآمنة الآن واصنع ذكريات لا تُنسى من السعادة والابتكار لطفلك في بضع نقرات بسيطة.
          </p>
          <div className="pt-4 flex justify-center">
            <button
              onClick={() => scrollToSection("featured")}
              className="bg-white hover:bg-amber-50 text-orange-600 font-black px-10 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all text-base md:text-lg cursor-pointer transform hover:scale-105"
            >
              🛍️ تصفح المنتجات الآن
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t border-gray-800 text-right font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-gray-800">

            {/* Brand column */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 justify-start">
                <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center shadow-md">
                  <span className="text-xl font-black text-white">ع</span>
                </div>
                <span className="text-xl font-black text-white">
                  عمران <span className="text-amber-400">تويز</span>
                </span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-bold">
                عالم من الفرح والإبداع لتقديم ألعاب أطفال تفاعلية، آمنة ومدروسة تدعم الفضول وحب الاستكشاف والتطور الذهني بأجود الخامات والمواصفات.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-white font-extrabold text-sm md:text-base border-r-4 border-blue-500 pr-2">روابط سريعة</h3>
              <ul className="space-y-2.5 text-xs text-gray-400 font-bold">
                <li><button onClick={() => scrollToSection("hero")} className="hover:text-amber-400 transition-colors">الرئيسية</button></li>
                <li><button onClick={() => scrollToSection("categories")} className="hover:text-amber-400 transition-colors">التصنيفات</button></li>
                <li><button onClick={() => scrollToSection("featured")} className="hover:text-amber-400 transition-colors">المنتجات المميزة</button></li>
                <li><button onClick={() => scrollToSection("offers")} className="hover:text-amber-400 transition-colors">عروض اليوم</button></li>
              </ul>
            </div>

            {/* Categories links */}
            <div className="space-y-4">
              <h3 className="text-white font-extrabold text-sm md:text-base border-r-4 border-amber-400 pr-2">تصنيفات الألعاب</h3>
              <ul className="space-y-2.5 text-xs text-gray-400 font-bold">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        scrollToSection("featured");
                      }}
                      className="hover:text-amber-400 transition-colors"
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              <h3 className="text-white font-extrabold text-sm md:text-base border-r-4 border-red-500 pr-2">تواصل معنا</h3>
              <ul className="space-y-2.5 text-xs text-gray-400 font-bold">
                <li className="flex items-center gap-2 justify-start">
                  <span>📍</span>
                  <span>المملكة العربية السعودية، الرياض</span>
                </li>
                <li className="flex items-center gap-2 justify-start">
                  <span>📞</span>
                  <span dir="ltr">+966 50 000 0000</span>
                </li>
                <li className="flex items-center gap-2 justify-start">
                  <span>✉️</span>
                  <span>support@omran-toys.example.com</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Sub-footer copyright */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-bold">
            <p>© {new Date().getFullYear()} متجر عمران للألعاب. كافة الحقوق محفوظة.</p>
            <p>صُمم بكل ❤️ لابتسامة طفلك.</p>
          </div>

        </div>
      </footer>

      {/* CLIENT SIDE CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" aria-modal="true" role="dialog">

          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          ></div>

          <div className="absolute inset-y-0 left-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full transform transition-all animate-slide-in text-right">

              {/* Drawer Header */}
              <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between gap-4 bg-amber-50">
                <div className="flex items-center gap-2.5 justify-start">
                  <span className="text-2xl">🛒</span>
                  <h3 className="font-extrabold text-lg text-gray-900">سلة التسوق ({cartItemCount})</h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 focus:outline-none hover:bg-amber-100 rounded-full"
                >
                  <span className="text-lg font-bold">✕</span>
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length > 0 ? (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center gap-4 py-4 border-b border-gray-100 justify-start"
                      >

                        {/* Product Illustration */}
                        <div className="w-16 h-16 bg-amber-50 rounded-xl p-2 flex items-center justify-center shrink-0 border border-amber-100">
                          <ToyIcon type={item.product.icon} className="w-12 h-12" />
                        </div>

                        {/* Product Details & Actions */}
                        <div className="flex-1 space-y-1">
                          <h4 className="font-extrabold text-sm text-gray-900 line-clamp-2 leading-snug">
                            {item.product.name}
                          </h4>
                          <span className="text-xs font-bold text-gray-500">
                            سعر القطعة: {item.product.price} ر.س
                          </span>

                          {/* Quantity control */}
                          <div className="flex items-center gap-3 pt-2 justify-start">
                            <button
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="w-7 h-7 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center font-bold text-sm text-gray-700"
                            >
                              -
                            </button>
                            <span className="font-black text-sm text-gray-900 w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="w-7 h-7 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center font-bold text-sm text-gray-700"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Total price & remove option */}
                        <div className="text-left flex flex-col justify-between h-full items-end gap-3 min-w-[70px]">
                          <span className="font-black text-sm text-gray-900">
                            {item.product.price * item.quantity} ر.س
                          </span>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-xs text-red-500 hover:text-red-700 font-bold"
                          >
                            حذف
                          </button>
                        </div>

                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 space-y-4">
                    <span className="text-6xl block">🛒</span>
                    <h4 className="font-bold text-lg text-gray-700">سلتك لا تزال فارغة!</h4>
                    <p className="text-xs text-gray-400 font-bold max-w-xs mx-auto">
                      ابدأ في تصفح الألعاب والدمى المفضلة لطفلك وأضفها إلى السلة لتراها هنا.
                    </p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="mt-6 bg-blue-600 text-white font-bold px-6 py-2.5 rounded-xl text-sm"
                    >
                      متابعة التسوق
                    </button>
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              {cart.length > 0 && (
                <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-4">
                  <div className="flex items-center justify-between font-black text-gray-900 text-base md:text-lg">
                    <span>إجمالي السلة:</span>
                    <span>{cartTotal} ر.س</span>
                  </div>
                  <p className="text-[10px] text-gray-400 font-bold leading-normal">
                    * تشمل الأسعار المعروضة ضريبة القيمة المضافة والشحن مجاني بالكامل لطلبك اليوم!
                  </p>

                  <a
                    href={`https://wa.me/966500000000?text=${encodeURIComponent(
                      `مرحباً متجر عمران للألعاب، أود إرسال طلب جديد لشرائه:\n\n` +
                      cart
                        .map(
                          (item) =>
                            `- ${item.product.name} (الكمية: ${item.quantity}) - السعر: ${item.product.price * item.quantity} ر.س`
                        )
                        .join("\n") +
                      `\n\nإجمالي مبلغ الطلب: ${cartTotal} ر.س (شامل التوصيل المجاني)`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-4 rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>💬</span>
                    <span>إرسال الطلب عبر الواتساب</span>
                  </a>
                </div>
              )}

            </div>
          </div>

        </div>
      )}

    </div>
  );
}
