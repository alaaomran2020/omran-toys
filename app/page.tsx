<div className="flex items-baseline gap-2">
                          <span className="text-xl font-black text-slate-900">
                            {product.price} <span className="text-xs font-bold text-slate-500">ريال</span>
                          </span>
                        </div>
                        {product.originalPrice > product.price && (
                          <span className="text-xs text-slate-400 line-through font-semibold">
                            {product.originalPrice} ريال
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => addToCart(product)}
                        disabled={isOutOfStock}
                        className={`px-4 py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-sm ${
                          isOutOfStock
                            ? "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none"
                            : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-100 hover:shadow-lg active:scale-95"
                        }`}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                          />
                        </svg>
                        <span>{isOutOfStock ? "غير متوفر" : "أضف للسلة"}</span>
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

    {/* Shopping Cart Slide-over Drawer / Modal */}
    {isCartOpen && (
      <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
          onClick={() => setIsCartOpen(false)}
        ></div>

        <div className="absolute inset-y-0 left-0 max-w-full flex pr-10">
          <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out">

            {/* Cart Header */}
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
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 rounded-xl transition-colors"
                aria-label="إغلاق السلة"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Cart Body Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20">
                  <div className="text-6xl mb-4">🛒</div>
                  <h4 className="font-bold text-slate-800 text-lg">سلة التسوق فارغة</h4>
                  <p className="text-slate-500 text-sm mt-1">لم تقم بإضافة أي ألعاب إلى السلة حتى الآن.</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 bg-blue-600 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md hover:bg-blue-700 transition-colors"
                  >
                    ابدأ التسوق الآن
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all"
                  >
                    <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center text-3xl flex-shrink-0">
                      {item.product.image}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-900 text-sm truncate">{item.product.name}</h4>
                      <p className="text-blue-600 font-extrabold text-sm mt-0.5">
                        {item.product.price * item.quantity} ريال
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden shadow-xs">
                          <button
                            onClick={() => updateQuantity(item.product.id, -1)}
                            className="px-2.5 py-1 text-slate-600 hover:bg-slate-100 font-bold transition-colors"
                          >
                            -
                          </button>
                          <span className="px-3 text-xs font-black text-slate-800">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, 1)}
                            className="px-2.5 py-1 text-slate-600 hover:bg-slate-100 font-bold transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-slate-400 hover:text-rose-500 p-2 rounded-lg hover:bg-rose-50 transition-colors"
                      title="حذف المنتج"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer / Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-slate-600 font-medium">
                    <span>مجموع المنتجات:</span>
                    <span className="font-bold text-slate-800">{subtotal} ريال</span>
                  </div>
                  <div className="flex justify-between text-slate-600 font-medium">
                    <span>رسوم الشحن:</span>
                    <span>
                      {deliveryFee === 0 ? (
                        <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">مجاني 🎉</span>
                      ) : (
                        <span className="font-bold text-slate-800">{deliveryFee} ريال</span>
                      )}
                    </span>
                  </div>
                  {subtotal > 0 && subtotal < 150 && (
                    <p className="text-[11px] text-orange-600 bg-orange-50 p-2 rounded-lg font-semibold">
                      أضف منتجات بقيمة {150 - subtotal} ريال أخرى لتحصل على شحن مجاني!
                    </p>
                  )}
                  <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-black text-slate-900">
                    <span>المجموع الكلي:</span>
                    <span className="text-blue-600 text-lg">{grandTotal} ريال</span>
                  </div>
                </div>

                <form onSubmit={handleCheckout}>
                  <button
                    type="submit"
                    disabled={isCheckoutSimulating}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black py-3.5 rounded-2xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2"
                  >
                    {isCheckoutSimulating ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>جاري إتمام الطلب...</span>
                      </>
                    ) : (
                      <>
                        <span>تأكيد وإتمام الطلب الآن</span>
                        <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

          </div>
        </div>
      </div>
    )}

    {/* Footer Contact and Info Section */}
    <footer id="contact-footer" className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Col 1: Brand info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-xl font-black text-white">مَتجَر عِمْران</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              وجهتك الأولى لأفضل وأروع الألعاب التعليمية، الذكية، والترفيهية المصممة بعناية لتنمية قدرات وإبداعات أطفالك بكل أمان.
            </p>
          </div>

          {/* Col 2: Quick links */}
          <div>
            <h4 className="text-white font-bold text-base mb-4">روابط سريعة</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">الرئيسية</a>
              </li>
              <li>
                <a href="#categories-section" className="hover:text-white transition-colors">الأقسام والتصنيفات</a>
              </li>
              <li>
                <a href="#products-section" className="hover:text-white transition-colors">أحدث الألعاب والمنتجات</a>
              </li>
              <li>
                <a href="#contact-footer" className="hover:text-white transition-colors">اتصل بنا والدعم</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div>
            <h4 className="text-white font-bold text-base mb-4">تصنيفات المتجر</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => { setSelectedCategory("سيارات وتحكم"); }} className="hover:text-white transition-colors text-right">
                  سيارات وتحكم عن بعد
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory("ألعاب تعليمية"); }} className="hover:text-white transition-colors text-right">
                  ألعاب تعليمية وابتكارية
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory("دمى ومجسمات"); }} className="hover:text-white transition-colors text-right">
                  دمى ومجسمات مخملية
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div>
            <h4 className="text-white font-bold text-base mb-4">تواصل معنا</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>المملكة العربية السعودية / مصر</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span dir="ltr">+966 50 000 0000</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>support@omran-store.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 مَتجَر عِمْران للألعاب. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">سياسة الشروط والأحكام</a>
            <a href="#" className="hover:text-slate-400 transition-colors">سياسة الخصوصية والاسترجاع</a>
          </div>
        </div>

      </div>
    </footer>

  </div>
  );
}<div className="flex items-baseline gap-2">
                          <span className="text-xl font-black text-slate-900">
                            {product.price} <span className="text-xs font-bold text-slate-500">ريال</span>
                          </span>
                        </div>
                        {product.originalPrice > product.price && (
                          <span className="text-xs text-slate-400 line-through font-semibold">
                            {product.originalPrice} ريال
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => addToCart(product)}
                        disabled={isOutOfStock}
                        className={`px-4 py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-sm ${
                          isOutOfStock
                            ? "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none"
                            : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-100 hover:shadow-lg active:scale-95"
                        }`}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                          />
                        </svg>
                        <span>{isOutOfStock ? "غير متوفر" : "أضف للسلة"}</span>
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

    {/* Footer Contact and Info Section */}
    <footer id="contact-footer" className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Col 1: Brand info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-xl font-black text-white">مَتجَر عِمْران</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              وجهتك الأولى لأفضل وأروع الألعاب التعليمية، الذكية، والترفيهية المصممة بعناية لتنمية قدرات وإبداعات أطفالك بكل أمان.
            </p>
          </div>

          {/* Col 2: Quick links */}
          <div>
            <h4 className="text-white font-bold text-base mb-4">روابط سريعة</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">الرئيسية</a>
              </li>
              <li>
                <a href="#categories-section" className="hover:text-white transition-colors">الأقسام والتصنيفات</a>
              </li>
              <li>
                <a href="#products-section" className="hover:text-white transition-colors">أحدث الألعاب والمنتجات</a>
              </li>
              <li>
                <a href="#contact-footer" className="hover:text-white transition-colors">اتصل بنا والدعم</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div>
            <h4 className="text-white font-bold text-base mb-4">تصنيفات المتجر</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => { setSelectedCategory("سيارات وتحكم"); }} className="hover:text-white transition-colors text-right">
                  سيارات وتحكم عن بعد
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory("ألعاب تعليمية"); }} className="hover:text-white transition-colors text-right">
                  ألعاب تعليمية وابتكارية
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory("دمى ومجسمات"); }} className="hover:text-white transition-colors text-right">
                  دمى ومجسمات مخملية
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div>
            <h4 className="text-white font-bold text-base mb-4">تواصل معنا</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>المملكة العربية السعودية / مصر</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span dir="ltr">+966 50 000 0000</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>support@omran-store.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 مَتجَر عِمْران للألعاب. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">سياسة الشروط والأحكام</a>
            <a href="#" className="hover:text-slate-400 transition-colors">سياسة الخصوصية والاسترجاع</a>
          </div>
        </div>

      </div>
    </footer>

  </div>
  );
}