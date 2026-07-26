{
  "name": "update-e-commerce-homepage",
  "arguments": {
    "files": [
      "app/page.tsx"
    ]
  }
}
<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->



// دالة إتمام الطلب ومحاكاة عملية الشفع / الحفظ
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsCheckoutSimulating(true);

    setTimeout(() => {
      setIsCheckoutSimulating(false);
      alert("تم إتمام طلبك بنجاح! شكراً لتسوقك في متجر عمران للألعاب. سيتم التواصل معك قريباً لتأكيد الشحن.");
      setCart([]);
      setIsCartOpen(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans" dir="rtl">
      
      {/* شريط الإعلانات العلوي */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white py-2 px-4 text-center text-xs sm:text-sm font-semibold shadow-xs">
        <span>🎉 خصم حصري 20% على كافة الألعاب التعليمية والذكية لفترة محدودة! استخدم الكود: <span className="bg-white/20 px-2 py-0.5 rounded font-mono font-bold">OMRAN20</span></span>
      </div>

      {/* الشريط العلوي للتنقل (Navbar) */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* شعار المتجر */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setSelectedCategory("الكل")}>
            <div className="w-12 h-12 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-md shadow-orange-200">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">مَتجَر عِمْران</h1>
              <p className="text-[11px] font-bold text-slate-400 tracking-wider">عالم الطفل المبتكر</p>
            </div>
          </div>

          {/* شريط البحث السريع في الهيدر */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="ابحث عن ألعاب، سيارات، دمي..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-100/80 border border-slate-200/80 rounded-2xl py-2.5 pr-11 pl-4 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
              <svg className="w-5 h-5 text-slate-400 absolute right-3.5 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* أزرار الإجراءات (سلة التسوق والمفضلة) */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 p-3 rounded-2xl transition-all flex items-center gap-2 font-bold text-sm"
              aria-label="فتح سلة التسوق"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="hidden sm:inline">السلة</span>
              {totalCartItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white text-[11px] font-black w-6 h-6 rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>

        </div>
      </header>

      {/* القسم الرئيسي (Hero Section) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-900 via-indigo-900 to-slate-900 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-right">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              أفضل تشكيلة ألعاب أطفال في مصر والمنطقة
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              اجعل طفولة أطفالك أكثر <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">بهجة وإبداعاً</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-medium">
              اكتشف تشكيلتنا المختارة بعناية من الألعاب التعليمية، الدمى المخملية الآمنة، وسيارات التحكم عن بعد المصممة لتنمية مهارات طفلك وإسعاد قلبه.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#products-section"
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black px-8 py-4 rounded-2xl shadow-lg shadow-orange-500/30 transition-all transform hover:-translate-y-0.5"
              >
                تصفح المنتجات الآن
              </a>
              <a
                href="#categories-section"
                className="bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-2xl backdrop-blur-md border border-white/10 transition-all"
              >
                استكشف الأقسام
              </a>
            </div>
          </div>

          {/* بطاقة ترويجية بصرية في الهيرو */}
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-md bg-gradient-to-tr from-white/10 to-white/5 p-6 rounded-3xl backdrop-blur-xl border border-white/15 shadow-2xl">
              <div className="absolute -top-4 -right-4 bg-amber-500 text-slate-900 font-black text-xs px-4 py-2 rounded-2xl shadow-lg">
                الأكثر مبيعاً ⭐
              </div>
              <div className="text-8xl text-center py-8 bg-white/5 rounded-2xl mb-6 shadow-inner">
                🚀
              </div>
              <h3 className="text-xl font-bold text-white mb-2">مكعبات البناء الذكية الابتكارية</h3>
              <p className="text-slate-300 text-sm mb-4">تساعد على تنمية التفكير الهندسي والإبداعي للأطفال فوق 5 سنوات.</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-amber-400">140 ريال</span>
                <span className="text-xs text-emerald-400 font-bold bg-emerald-500/20 px-3 py-1 rounded-xl">متوفر في المخزون</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* قسم تصفح الأقسام (Categories) */}
      <section id="categories-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-black text-slate-900 mb-3">تسوق حسب القسم</h2>
          <p className="text-slate-500 text-sm">اختر القسم المناسب لاحتياجات طفلك وتعرف على أحدث الإصدارات</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.name)}
              className={`p-6 rounded-3xl text-center transition-all flex flex-col items-center gap-3 border ${
                selectedCategory === cat.name
                  ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200 scale-102"
                  : "bg-white text-slate-700 border-slate-100 hover:border-slate-300 hover:shadow-md"
              }`}
            >
              <span className="text-4xl">{cat.icon}</span>
              <span className="font-bold text-sm sm:text-base">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* قسم عرض المنتجات (Products Section) */}
      <section id="products-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-20">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {selectedCategory === "الكل" ? "جميع الألعاب والمنتجات" : `قسم: ${selectedCategory}`}
            </h2>
            <p className="text-slate-500 text-sm mt-1">عرض {filteredProducts.product.length} منتج متاح حالياً</p>
          </div>

          {/* شريط بحث فرعي داخل المنتجات */}
          <div className="w-full md:w-72">
            <input
              type="text"
              placeholder="ابحث في المنتجات المعروضة..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-xs"
            />
          </div>
        </div>

        {/* شبكة المنتجات */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-slate-100 shadow-sm">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-bold text-slate-800 text-lg">عذراً، لم نجد نتائج مطابقة</h3>
            <p className="text-slate-500 text-sm mt-1">جرب البحث بكلمات أخرى أو تصفح قسم آخر.</p>
            <button
              onClick={() => { setSelectedCategory("الكل"); setSearchQuery(""); }}
              className="mt-6 bg-blue-600 text-white font-bold text-sm px-6 py-2.5 rounded-xl hover:bg-blue-750 transition-colors shadow-sm"
            >
              عرض كافة المنتجات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => {
              const isOutOfStock = product.stock === 0;
              return (
                <div
                  key={product.id}
                  className={`bg-white rounded-3xl border border-slate-100 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group ${
                    isOutOfStock ? "opacity-75" : ""
                  }`}
                >
                  {/* صورة / رمز المنتج */}
                  <div className="relative bg-gradient-to-b from-slate-50 to-slate-100/50 p-8 flex items-center justify-center text-7xl transition-transform duration-300 group-hover:scale-105">
                    {product.image}
                    
                    {/* شارة التخفيض أو الحالة */}
                    {product.originalPrice > product.price && (
                      <span className="absolute top-4 right-4 bg-rose-500 text-white text-[11px] font-black px-3 py-1 rounded-full shadow-sm">
                        تخفيض
                      </span>
                    )}

                    {isOutOfStock && (
                      <span className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center text-white font-black text-sm">
                        نفذت الكمية
                      </span>
                    )}
                  </div>

                  {/* تفاصيل المنتج */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5 font-semibold">
                        <span>{product.category}</span>
                        <span>{isOutOfStock ? <span className="text-rose-500">غير متوفر</span> : <span className="text-emerald-600">متوفر ({product.stock})</span>}</span>
                      </div>
                      <h3 className="font-extrabold text-slate-900 text-base sm:text-lg line-clamp-1 group-hover:text-blue-600 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-slate-500 text-xs mt-1 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* السعر وزر الإضافة */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">