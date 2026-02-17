/**
 * MENU SECTION
 * 
 * Sección del menú por categoría.
 * Muestra título de categoría y grid de items.
 */

import { MenuItem, MenuCategory } from "@/types";
import MenuItemCard from "./MenuItemCard";

const CATEGORY_ICONS: Record<MenuCategory, string> = {
  Tacos: "🌮",
  Burritos: "🌯",
  Bebidas: "🥤",
  Especialidades: "⭐",
};

const CATEGORY_DESCRIPTIONS: Record<MenuCategory, string> = {
  Tacos: "Tortillas artesanales con ingredientes frescos",
  Burritos: "Envueltos generosos para el hambre grande",
  Bebidas: "Refrescantes opciones para acompañar",
  Especialidades: "Platillos únicos de nuestra cocina",
};

interface MenuSectionProps {
  category: MenuCategory;
  items: MenuItem[];
}

export default function MenuSection({ category, items }: MenuSectionProps) {
  if (items.length === 0) return null;

  return (
    <section id={`categoria-${category.toLowerCase()}`} className="scroll-mt-20">
      {/* Encabezado de categoría */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{CATEGORY_ICONS[category]}</span>
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-[#5C3317]">
              {category}
            </h2>
            <p className="text-[#8B5E3C] text-sm">
              {CATEGORY_DESCRIPTIONS[category]}
            </p>
          </div>
        </div>
        {/* Línea decorativa */}
        <div className="flex-1 h-px bg-gradient-to-r from-[#E8C547]/60 to-transparent hidden sm:block" />
      </div>

      {/* Grid de productos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
