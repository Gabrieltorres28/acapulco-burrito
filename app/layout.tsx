/**
 * ROOT LAYOUT
 * 
 * Layout raíz de la aplicación Next.js 14 (App Router)
 * Envuelve toda la app con el CartProvider para estado global
 */

import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";

export const metadata: Metadata = {
  title: "Acapulco Burrito | Restaurante Mexicano — Nashville, TN",
  description:
    "Auténtica comida mexicana moderna en Nashville, TN. Tacos, burritos, especialidades y más. Ordena en línea.",
  keywords: "restaurante mexicano, tacos, burritos, Nashville, comida mexicana",
  openGraph: {
    title: "Acapulco Burrito",
    description: "Auténtica comida mexicana moderna en Nashville, TN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        {/* Preconnect para fuentes de Google */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className="min-h-screen bg-[#FBF5E6]">
        {/* CartProvider envuelve toda la app para estado global del carrito */}
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
