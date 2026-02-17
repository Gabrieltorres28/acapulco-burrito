/**
 * TIPOS GLOBALES DE LA APLICACIÓN
 * Diseñados para soportar multi-restaurante desde el inicio
 * El restaurantId permite escalar a múltiples negocios
 */

// ─── Restaurante ────────────────────────────────────────────────────────────

export interface Restaurant {
  id: string;                    // Identificador único (ej: "acapulco-burrito")
  name: string;
  description: string;
  location: string;
  phone: string;
  whatsapp: string;              // Número para mensajes de pedido
  cuisine: string;
  openHours: string;
  logo?: string;
  coverImage?: string;
}

// ─── Menú ────────────────────────────────────────────────────────────────────

export type MenuCategory = "Tacos" | "Burritos" | "Bebidas" | "Especialidades";

export interface MenuItem {
  id: string;
  restaurantId: string;          // FK al restaurante (preparado para multi-restaurante)
  name: string;
  description: string;
  price: number;                 // En USD
  category: MenuCategory;
  image: string;                 // URL de imagen
  available: boolean;
  popular?: boolean;             // Badge de "Popular"
  spicy?: boolean;               // Indicador de picante
}

// ─── Carrito ─────────────────────────────────────────────────────────────────

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Cart {
  restaurantId: string;
  items: CartItem[];
  total: number;
}

// ─── Pedidos ─────────────────────────────────────────────────────────────────

export type OrderStatus = "pendiente" | "preparando" | "listo" | "entregado";

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: string;                    // UUID generado al crear pedido
  restaurantId: string;          // FK restaurante (multi-restaurante ready)
  date: string;                  // ISO timestamp
  items: OrderItem[];
  subtotal: number;
  tax: number;                   // Impuesto calculado (8.5% Nashville TN)
  total: number;
  customer: {
    name: string;
    phone: string;
    notes?: string;
  };
  status: OrderStatus;
}

// ─── Admin ───────────────────────────────────────────────────────────────────

export interface AdminSession {
  authenticated: boolean;
  restaurantId: string;
}

// ─── Configuración de estado de pedido ───────────────────────────────────────

export const ORDER_STATUS_CONFIG: Record<OrderStatus, {
  label: string;
  color: string;
  nextStatus?: OrderStatus;
  nextLabel?: string;
  emoji: string;
}> = {
  pendiente: {
    label: "Pendiente",
    color: "bg-amber-100 text-amber-800 border-amber-200",
    nextStatus: "preparando",
    nextLabel: "Iniciar preparación",
    emoji: "⏳",
  },
  preparando: {
    label: "Preparando",
    color: "bg-blue-100 text-blue-800 border-blue-200",
    nextStatus: "listo",
    nextLabel: "Marcar como listo",
    emoji: "👨‍🍳",
  },
  listo: {
    label: "Listo",
    color: "bg-green-100 text-green-800 border-green-200",
    nextStatus: "entregado",
    nextLabel: "Marcar como entregado",
    emoji: "✅",
  },
  entregado: {
    label: "Entregado",
    color: "bg-gray-100 text-gray-600 border-gray-200",
    emoji: "🎉",
  },
};
