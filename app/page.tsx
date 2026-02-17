/**
 * PÁGINA PRINCIPAL - MENÚ PÚBLICO
 * 
 * Página de inicio del restaurante con:
 * 1. Navbar con carrito
 * 2. Hero section con imagen y branding
 * 3. Navegación de categorías sticky
 * 4. Menú por categorías
 * 5. Footer
 */

import Navbar from "@/components/ui/Navbar";
import CartSidebar from "@/components/cart/CartSidebar";
import MenuSection from "@/components/menu/MenuSection";
import CategoryNav from "@/components/menu/CategoryNav";
import { menuItems } from "@/lib/data";
import { MenuCategory } from "@/types";

const CATEGORIES: MenuCategory[] = ["Tacos", "Burritos", "Bebidas", "Especialidades"];

export default function HomePage() {
  // Agrupar items por categoría
  const itemsByCategory = CATEGORIES.reduce((acc, cat) => {
    acc[cat] = menuItems.filter((item) => item.category === cat && item.available);
    return acc;
  }, {} as Record<MenuCategory, typeof menuItems>);

  return (
    <>
      <Navbar />
      <CartSidebar />

      <main>
        {/* ─── HERO SECTION ─────────────────────────────────────────────── */}
        <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden pt-16">
          
          {/* Imagen de fondo */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1600&q=80)",
            }}
          />
          
          {/* Overlay con gradiente mexicano */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#C0392B]/85 via-[#E8571A]/75 to-[#5C3317]/80" />
          
          {/* Patrón decorativo azteca */}
          <div className="absolute inset-0 aztec-pattern opacity-20" />

          {/* Contenido del hero */}
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            
            {/* Badge de ubicación */}
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 text-white/90 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Nashville, TN
            </div>

            {/* Nombre del restaurante */}
            <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white text-shadow leading-none mb-4">
              Acapulco
              <span className="block text-[#E8C547] italic">Burrito</span>
            </h1>

            {/* Tagline */}
            <p className="text-white/90 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-3 text-shadow-sm">
              Sabores auténticos de México en el corazón de Nashville.
              <br className="hidden sm:block" />
              <span className="text-[#E8C547] font-semibold">Ingredientes frescos, recetas de siempre.</span>
            </p>

            {/* Info del restaurante */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-white/80 text-sm mb-8">
              <span className="flex items-center gap-1.5">
                <span>🕐</span> Lun–Dom: 11am – 10pm
              </span>
              <span className="w-1 h-1 rounded-full bg-white/40 hidden sm:block" />
              <span className="flex items-center gap-1.5">
                <span>📞</span> (615) 555-0198
              </span>
            </div>

            {/* CTA */}
            <a
              href="#menu"
              className="inline-flex items-center gap-2 bg-white text-[#E8571A] hover:bg-[#E8C547] hover:text-[#5C3317] font-bold px-8 py-4 rounded-2xl text-base transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
            >
              🌮 Ver Menú Completo
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>

          {/* Onda decorativa al fondo */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0V40Z"
                fill="#FBF5E6"
              />
            </svg>
          </div>
        </section>

        {/* ─── CATEGORÍAS STICKY ───────────────────────────────────────── */}
        <CategoryNav />

        {/* ─── MENÚ POR CATEGORÍAS ─────────────────────────────────────── */}
        <section id="menu" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
          
          {/* Header del menú */}
          <div className="text-center">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-[#5C3317] mb-2">
              Nuestro Menú
            </h2>
            <p className="text-[#8B5E3C] max-w-lg mx-auto">
              Cada platillo preparado con ingredientes frescos y recetas auténticas de México
            </p>
          </div>

          {/* Secciones por categoría */}
          {CATEGORIES.map((category) => (
            <MenuSection
              key={category}
              category={category}
              items={itemsByCategory[category]}
            />
          ))}
        </section>

        {/* ─── FOOTER ──────────────────────────────────────────────────── */}
        <footer className="bg-[#5C3317] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Logo y descripción */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E8571A] to-[#C0392B] flex items-center justify-center">
                    <span className="text-xl">🌮</span>
                  </div>
                  <span className="font-display font-bold text-xl">Acapulco Burrito</span>
                </div>
                <p className="text-white/70 text-sm leading-relaxed">
                  Auténtica comida mexicana moderna en Nashville, TN. Visítanos o realiza tu pedido en línea.
                </p>
              </div>

              {/* Contacto */}
              <div>
                <h3 className="font-semibold text-[#E8C547] mb-3 text-sm uppercase tracking-wider">Contacto</h3>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li className="flex items-center gap-2">
                    <span>📍</span> Nashville, TN
                  </li>
                  <li className="flex items-center gap-2">
                    <span>📞</span> (615) 555-0198
                  </li>
                  <li className="flex items-center gap-2">
                    <span>🕐</span> Lun–Dom: 11am – 10pm
                  </li>
                </ul>
              </div>

              {/* Links */}
              <div>
                <h3 className="font-semibold text-[#E8C547] mb-3 text-sm uppercase tracking-wider">Sistema</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="/admin" className="text-white/70 hover:text-[#E8C547] transition-colors flex items-center gap-2">
                      <span>🔐</span> Panel Administrativo
                    </a>
                  </li>
                </ul>
                <div className="mt-4 pt-4 border-t border-white/10">
                  <p className="text-white/40 text-xs">
                    Demo SaaS — MenuDigital v1.0
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 mt-8 pt-6 text-center text-white/40 text-xs">
              © {new Date().getFullYear()} Acapulco Burrito. Nashville, TN. Todos los derechos reservados.
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
