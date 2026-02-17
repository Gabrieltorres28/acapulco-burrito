/**
 * UTILIDADES DE LA APLICACIÓN
 */

import { CartItem, Order, OrderItem } from "@/types";

// ─── Formato de moneda ────────────────────────────────────────────────────────

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

// ─── Generador de ID único ────────────────────────────────────────────────────

export function generateOrderId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ACB-${timestamp}-${random}`;
}

// ─── Cálculo de carrito ───────────────────────────────────────────────────────

export const TAX_RATE = 0.0925; // Nashville, TN sales tax

export function calculateCartTotals(items: CartItem[]): {
  subtotal: number;
  tax: number;
  total: number;
} {
  const subtotal = items.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity,
    0
  );
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    tax: Math.round(tax * 100) / 100,
    total: Math.round(total * 100) / 100,
  };
}

// ─── Convertir carrito a items de pedido ─────────────────────────────────────

export function cartItemsToOrderItems(cartItems: CartItem[]): OrderItem[] {
  return cartItems.map((item) => ({
    menuItemId: item.menuItem.id,
    name: item.menuItem.name,
    price: item.menuItem.price,
    quantity: item.quantity,
    subtotal: Math.round(item.menuItem.price * item.quantity * 100) / 100,
  }));
}

// ─── Generador de mensaje WhatsApp ────────────────────────────────────────────

export function generateWhatsAppMessage(order: Order): string {
  const dateStr = new Date(order.date).toLocaleString("es-MX", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const itemsList = order.items
    .map((item) => `  • ${item.quantity}x ${item.name} — ${formatCurrency(item.subtotal)}`)
    .join("\n");

  return `🌮 *NUEVO PEDIDO - Acapulco Burrito*
─────────────────────────
📋 *Pedido:* ${order.id}
📅 *Fecha:* ${dateStr}
─────────────────────────
👤 *Cliente:* ${order.customer.name}
📱 *Teléfono:* ${order.customer.phone}
${order.customer.notes ? `📝 *Notas:* ${order.customer.notes}\n` : ""}─────────────────────────
🛒 *Productos:*
${itemsList}
─────────────────────────
💰 *Subtotal:* ${formatCurrency(order.subtotal)}
🏛️ *Impuesto (9.25%):* ${formatCurrency(order.tax)}
✅ *TOTAL: ${formatCurrency(order.total)}*
─────────────────────────
Estado: ⏳ ${order.status.toUpperCase()}`;
}

// ─── Formato de fecha ─────────────────────────────────────────────────────────

export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleString("es-MX", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
