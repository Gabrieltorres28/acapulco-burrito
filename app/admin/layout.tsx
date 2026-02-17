/**
 * LAYOUT DEL PANEL ADMIN
 * Layout separado para el área admin (sin Navbar del cliente)
 */

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | Acapulco Burrito",
  description: "Panel de administración de pedidos",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {children}
    </div>
  );
}
