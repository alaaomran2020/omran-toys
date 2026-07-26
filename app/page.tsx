"use client";

import React, { useState } from "react";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  image: string;
  inStock: boolean;
}

interface CartItem {
  product: Product;
  quantity: number;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "سيارة تحكم عن بعد عالية السرعة",
    category: "سيارات وتحكم",
    price: 450,
    originalPrice: 550,
    image: "🏎️",
    inStock: true,
  },
  {
    id: 2,
    name: "مجموعة مكعبات البناء الذكية",
    category: "ألعاب تعليمية",
    price: 320,
    originalPrice: 380,
    image: "🧩",
    inStock: true,
  },
  {
    id: 3,
    name: "دمية دبدوب مخملي كبير",
    category: "دمى ومجسمات",
    price: 280,
    originalPrice: 320,
    image: "🧸",
    inStock: false,
  },
  {
    id: 4,
    name: "طائرة درون صغيرة مع ريموت",
    category: "سيارات وتحكم",
    price: 850,
    originalPrice: 990,
    image: "🚁",
    inStock: true,
  },
  {
    id: 5,
    name: "لوحة رسم مغناطيسية للأطفال",
    category: "ألعاب تعليمية",
    price: 190,
    originalPrice: 240,
    image: "🎨",
    inStock: true,
  },
];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("الكل");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutSimulating, setIsCheckoutSimulating] = useState<boolean>(false);

  const filteredProducts =
    selectedCategory === "الكل"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const deliveryFee = subtotal > 0 ? (subtotal >= 150 ? 0 : 35) : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCheckoutSimulating(true);
    setTimeout(() => {
      setIsCheckoutSimulating(false);
      alert("تم استلام طلبك بنجاح! شكرًا لتسوقك من شركة عمران التجارية.");
      setCart([]);
      setIsCartOpen(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-md">
              ع
            </div>
            <div>
              <h1 className="font-black text-xl text-slate-900 leading-tight">شركة عمران التجارية</h1>
              <p className="text-xs text-slate-500 font-medium">عالم ألعاب الأطفال والجملة</p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-3 bg-slate-100 hover:bg-slate-200 rounded-2xl transition-colors font-bold flex items-center gap-2 text-slate-700"
          >
            <span>🛒 السلة</span>
            {totalCartItems > 0 && (
              <span className="bg-blue-600 text-white text-xs font-black px-2 py-0.5 rounded-full">
                {totalCartItems}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category Filter */}
        <div id="categories-section" className="mb-8 flex flex-wrap gap-3">
          {["الكل", "سيارات وتحكم", "ألعاب تعليمية", "دمى ومجسمات"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div id="products-section" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const isOutOfStock = !product.inStock;
            return (
              <div
                key={product.id}
                className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div className="p-6 text-center bg-slate-50/50 relative">
                  <span className="text-6xl block my-4">{product.image}</span>
                  {isOutOfStock && (
                    <span className="absolute top-3 left-3 bg-rose-100 text-rose-600 text-xs font-bold px-2.5 py-1 rounded-lg">
                      غير متوفر
                    </span>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                      {product.category}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base mt-2">{product.name}</h3>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-black text-slate-900">{product.price}</span>
                      <span className="text-xs font-bold text-slate-500">جنية</span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-slate-400 line-through font-semibold mr-1">
                          {product.originalPrice} جنية
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      disabled={isOutOfStock}
                      className={`px-4 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                        isOutOfStock
                          ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                          : "bg-blue-600 hover:bg-blue-700 text-white shadow-sm active:scale-95"
                      }`}
                    >
                      <span>{isOutOfStock ? "نفذت الكمية" : "أضف للسلة"}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Cart Modal / Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 max-w-full flex pr-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                    🛒
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-slate-900">سلة التسوق</h3>
                    <p className="text-xs text-slate-500">{totalCartItems} منتج في سلتك</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 rounded-xl"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-20">
                    <div className="text-6xl mb-4">🛒</div>
                    <h4 className="font-bold text-slate-800 text-lg">سلة التسوق فارغة</h4>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="mt-6 bg-blue-600 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md hover:bg-blue-700"
                    >
                      ابدأ التسوق الآن
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100"
                    >
                      <div className="text-3xl">{item.product.image}</div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-slate-900 text-sm truncate">{item.product.name}</h4>
                        <p className="text-blue-600 font-extrabold text-sm mt-0.5">
                          {item.product.price * item.quantity} جنية
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.product.id, -1)}
                            className="px-2 py-0.5 bg-white border border-slate-200 rounded font-bold"
                          >
                            -
                          </button>
                          <span className="text-xs font-black">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, 1)}
                            className="px-2 py-0.5 bg-white border border-slate-200 rounded font-bold"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-slate-400 hover:text-rose-500 text-sm font-bold"
                      >
                        حذف
                      </button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-slate-600">
                      <span>المجموع:</span>
                      <span className="font-bold text-slate-800">{subtotal} جنية</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>الشحن:</span>
                      <span className="font-bold text-slate-800">
                        {deliveryFee === 0 ? "مجاني 🎉" : `${deliveryFee} جنية`}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-black text-slate-900">
                      <span>الإجمالي الكلي:</span>
                      <span className="text-blue-600">{grandTotal} جنية</span>
                    </div>
                  </div>

                  <form onSubmit={handleCheckout}>
                    <button
                      type="submit"
                      disabled={isCheckoutSimulating}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-3.5 rounded-2xl shadow-lg transition-all"
                    >
                      {isCheckoutSimulating ? "جاري إتمام الطلب..." : "تأكيد وإتمام الطلب"}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer id="contact-footer" className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h3 className="text-xl font-black text-white">شركة عمران التجارية</h3>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            جمهورية مصر العربية - وجهتك الأولى لأفضل وأروع الألعاب والمنتجات التجاريّة.
          </p>
          <p className="text-xs text-slate-500 pt-4">© 2026 شركة عمران التجارية. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}