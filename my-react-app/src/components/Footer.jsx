
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* لوگو */}
          <div>
            <h1 className="text-3xl font-bold text-red-500">
              Digi Shop
            </h1>

            <p className="text-gray-300 mt-4 leading-7">
              فروشگاه آنلاین خرید موبایل، کنسول بازی، هدفون،
              پاوربانک و لوازم جانبی با بهترین قیمت.
            </p>
          </div>

          {/* لینک‌ها */}
          <div>
            <h2 className="text-xl font-bold mb-4">
              دسترسی سریع
            </h2>

            <div className="flex flex-col gap-3">
              <Link to="/" className="hover:text-red-500">
                صفحه اصلی
              </Link>

              <Link to="/shopingcart" className="hover:text-red-500">
                سبد خرید
              </Link>

              <Link to="/MoreProductsMobail" className="hover:text-red-500">
                موبایل
              </Link>

              <Link to="/MoreProductsConsole" className="hover:text-red-500">
                کنسول بازی
              </Link>

              
              <Link to="/MoreProductsBlototh" className="hover:text-red-500">
               اسپیکر و بلوتوث
              </Link>

              
              <Link to="/MoreProductsBatry" className="hover:text-red-500">
                 بانک باتری
              </Link>

              
              <Link to="/MoreProductsJanbi" className="hover:text-red-500">
                جانبی موبایل
              </Link>

              
              <Link to="/MoreProductsHedphone" className="hover:text-red-500">
                    هدفون و هدست
              </Link>
            </div>
          </div>

          {/* تماس */}
          <div>
            <h2 className="text-xl font-bold mb-4">
              ارتباط با ما
            </h2>

            <p className="mb-2">📧mohammadjavadniknafs82@gmail.com</p>
            <p className="mb-2">📞 09922446397</p>
            <p>📍 کرمان ایران</p>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
          © 2026 Digi Shop | تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
}

export default Footer;