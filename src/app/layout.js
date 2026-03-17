"use client";
import "./globals.css";
import { useEffect, useState } from "react";

export default function RootLayout({ children }) {

  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {

    const updateCart = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      setCartCount(cart.length);
    };

    updateCart();

    window.addEventListener("cartUpdated", updateCart);

    return () => {
      window.removeEventListener("cartUpdated", updateCart);
    };

  }, []);

  return (
    <html lang="en">
      <body className="bg-[#fffaf3] text-gray-800">

        <nav className="sticky top-0 bg-white shadow-sm z-50">

          <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

            <a href="/" className="text-2xl font-bold text-amber-700">
              SLO Flower Shop
            </a>

            <div className="flex gap-6 font-medium items-center">

              <a href="/" className="hover:text-amber-600 transition">Home</a>
              <a href="/shop" className="hover:text-amber-600 transition">Shop</a>
              <a href="/about" className="hover:text-amber-600 transition">About</a>
              <a href="/contact" className="hover:text-amber-600 transition">Contact</a>

              <a
                href="/cart"
                className="bg-amber-400 px-4 py-2 rounded-lg hover:bg-amber-500 transition"
              >
                Cart ({cartCount})
              </a>

            </div>

          </div>

        </nav>

        <main className="min-h-screen">
          {children}
        </main>

        <footer className="bg-amber-50 border-t mt-20">
          <div className="max-w-6xl mx-auto px-6 py-8 text-center text-gray-600">
            © 2026 SLO Flower Shop • San Luis Obispo, CA
          </div>
        </footer>

      </body>
    </html>
  );
}