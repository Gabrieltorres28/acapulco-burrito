"use client";

/**
 * CATEGORY NAV
 * Navegación sticky por categorías del menú
 * Permite saltar directamente a cada sección
 */

import { MenuCategory } from "@/types";

const CATEGORIES: { name: MenuCategory; icon: string }[] = [
  { name: "Tacos", icon: "🌮" },
  { name: "Burritos", icon: "🌯" },
  { name: "Bebidas", icon: "🥤" },
  { name: "Especialidades", icon: "⭐" },
];

export default function CategoryNav() {
  const scrollToCategory = (category: string) => {
    const el = document.getElementById(`categoria-${category.toLowerCase()}`);
    if (el) {
      const offset = 80; // Compensar navbar fija
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-16 z-30 bg-[#FBF5E6]/95 backdrop-blur-sm border-b border-[#E8C547]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-1 overflow-x-auto scrollbar-none py-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => scrollToCategory(cat.name)}
              className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-[#5C3317] hover:bg-[#E8571A] hover:text-white transition-all duration-200 border border-[#E8C547]/40 hover:border-[#E8571A]"
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
