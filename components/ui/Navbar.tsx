"use client";

/**
 * NAVBAR
 * Barra de navegación con logo, nombre del restaurante y botón del carrito
 * Muestra el contador de items en el carrito
 */

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function Navbar() {
  const { itemCount, toggleCart } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#FBF5E6]/95 backdrop-blur-sm border-b border-[#E8C547]/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo y nombre */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#E8571A] to-[#C0392B] flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <span className="text-white text-lg">🌮</span>
            </div>
            <div>
              <span className="font-display font-bold text-lg text-[#5C3317] leading-none block">
                Acapulco Burrito
              </span>
              <span className="text-xs text-[#8B5E3C] leading-none">
                Nashville, TN
              </span>
            </div>
          </Link>

          {/* Acciones */}
          <div className="flex items-center gap-3">
            {/* Link al admin - discreto */}
            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#8B5E3C] hover:text-[#5C3317] transition-colors px-3 py-1.5 rounded-full hover:bg-[#F0E6CC]"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Admin
            </Link>

            {/* Botón del carrito */}
            <button
              onClick={toggleCart}
              className="relative flex items-center gap-2 bg-[#E8571A] hover:bg-[#C4421A] text-white px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="hidden sm:inline">Carrito</span>
              
              {/* Badge contador */}
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#D4A017] text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce-in">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
