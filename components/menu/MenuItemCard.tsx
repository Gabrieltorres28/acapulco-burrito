"use client";

/**
 * MENU ITEM CARD
 * 
 * Tarjeta de producto del menú con:
 * - Imagen con overlay degradado
 * - Badge "Popular" y badge "🌶️ Picante"
 * - Nombre, descripción y precio
 * - Botón "Agregar al carrito" con animación
 */

import { useState } from "react";
import { MenuItem } from "@/types";
import { useCart } from "@/lib/cart-context";
import { formatCurrency } from "@/lib/utils";

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const { addItem, openCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(item);
    setAdded(true);
    
    // Feedback visual temporal
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col">
      
      {/* Imagen */}
      <div className="relative h-48 overflow-hidden bg-[#F0E6CC]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Overlay degradado */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {item.popular && (
            <span className="bg-[#D4A017] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              ⭐ Popular
            </span>
          )}
          {item.spicy && (
            <span className="bg-[#C0392B] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              🌶️ Picante
            </span>
          )}
        </div>

        {/* Precio flotante sobre imagen */}
        <div className="absolute bottom-3 right-3">
          <span className="bg-white/95 text-[#E8571A] font-display font-bold text-base px-3 py-1 rounded-xl shadow-sm">
            {formatCurrency(item.price)}
          </span>
        </div>
      </div>

      {/* Contenido */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-display font-bold text-[#5C3317] text-base leading-tight mb-1.5">
          {item.name}
        </h3>
        <p className="text-[#8B5E3C] text-sm leading-relaxed flex-1 line-clamp-2">
          {item.description}
        </p>

        {/* Botón agregar */}
        <button
          onClick={handleAddToCart}
          className={`mt-4 w-full py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
            added
              ? "bg-[#4A7C59] text-white scale-95"
              : "bg-[#E8571A] hover:bg-[#C4421A] text-white hover:shadow-md active:scale-95"
          }`}
        >
          {added ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
              ¡Agregado!
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 4v16m8-8H4" />
              </svg>
              Agregar al carrito
            </>
          )}
        </button>
      </div>
    </div>
  );
}
