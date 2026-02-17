"use client";

/**
 * CARRITO LATERAL (SIDEBAR)
 * 
 * Panel deslizante desde la derecha que muestra:
 * - Items del carrito con controles de cantidad
 * - Subtotal, impuesto y total
 * - Formulario de datos del cliente
 * - Botón para enviar pedido
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import { formatCurrency } from "@/lib/utils";
import { cartItemsToOrderItems } from "@/lib/utils";

export default function CartSidebar() {
  const router = useRouter();
  const { items, isOpen, closeCart, removeItem, updateQuantity, totals, itemCount, clearCart } =
    useCart();

  const [customer, setCustomer] = useState({ name: "", phone: "", notes: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState<"cart" | "checkout">("cart");

  const handleSubmitOrder = async () => {
    if (!customer.name.trim() || !customer.phone.trim()) {
      setError("Por favor ingresa tu nombre y teléfono.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const orderPayload = {
        restaurantId: "acapulco-burrito",
        items: cartItemsToOrderItems(items),
        customer,
        subtotal: totals.subtotal,
        tax: totals.tax,
        total: totals.total,
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload),
      });

      if (!res.ok) throw new Error("Error al crear el pedido");

      const { order } = await res.json();

      // Limpiar carrito y redirigir
      clearCart();
      closeCart();
      setStep("cart");
      setCustomer({ name: "", phone: "", notes: "" });

      router.push(`/order-confirmation?id=${order.id}`);
    } catch (err) {
      setError("Hubo un error al enviar tu pedido. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 cart-overlay"
        onClick={closeCart}
      />

      {/* Panel lateral */}
      <div className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#FBF5E6] shadow-cart flex flex-col animate-slide-in">
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8C547]/30 bg-[#FBF5E6]">
          <div className="flex items-center gap-2">
            <span className="text-xl">🛒</span>
            <h2 className="font-display font-bold text-[#5C3317] text-lg">
              Tu Pedido
            </h2>
            {itemCount > 0 && (
              <span className="bg-[#E8571A] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {itemCount}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="p-2 rounded-full hover:bg-[#F0E6CC] text-[#8B5E3C] hover:text-[#5C3317] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs de navegación (solo si hay items) */}
        {items.length > 0 && (
          <div className="flex border-b border-[#E8C547]/30 bg-[#FBF5E6]">
            <button
              onClick={() => setStep("cart")}
              className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                step === "cart"
                  ? "text-[#E8571A] border-b-2 border-[#E8571A]"
                  : "text-[#8B5E3C] hover:text-[#5C3317]"
              }`}
            >
              1. Items
            </button>
            <button
              onClick={() => setStep("checkout")}
              className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                step === "checkout"
                  ? "text-[#E8571A] border-b-2 border-[#E8571A]"
                  : "text-[#8B5E3C] hover:text-[#5C3317]"
              }`}
            >
              2. Confirmar
            </button>
          </div>
        )}

        {/* Contenido scrollable */}
        <div className="flex-1 overflow-y-auto">
          
          {/* Carrito vacío */}
          {items.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full gap-4 px-8 text-center">
              <div className="text-6xl">🌮</div>
              <p className="font-display font-semibold text-[#5C3317] text-xl">
                Tu carrito está vacío
              </p>
              <p className="text-[#8B5E3C] text-sm">
                Agrega algo delicioso del menú
              </p>
              <button
                onClick={closeCart}
                className="bg-[#E8571A] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#C4421A] transition-colors"
              >
                Ver Menú
              </button>
            </div>
          )}

          {/* STEP 1: Lista de items */}
          {items.length > 0 && step === "cart" && (
            <div className="p-4 space-y-3">
              {items.map((cartItem) => (
                <div
                  key={cartItem.menuItem.id}
                  className="bg-white rounded-2xl p-3 shadow-sm border border-[#F0E6CC] flex gap-3"
                >
                  {/* Imagen miniatura */}
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[#F0E6CC]">
                    <img
                      src={cartItem.menuItem.image}
                      alt={cartItem.menuItem.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#5C3317] text-sm truncate">
                      {cartItem.menuItem.name}
                    </p>
                    <p className="text-[#E8571A] font-bold text-sm">
                      {formatCurrency(cartItem.menuItem.price)}
                    </p>

                    {/* Controles de cantidad */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(cartItem.menuItem.id, cartItem.quantity - 1)
                        }
                        className="w-7 h-7 rounded-full bg-[#F0E6CC] hover:bg-[#E8C547]/30 text-[#5C3317] flex items-center justify-center font-bold text-sm transition-colors"
                      >
                        −
                      </button>
                      <span className="w-6 text-center font-semibold text-[#5C3317] text-sm">
                        {cartItem.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(cartItem.menuItem.id, cartItem.quantity + 1)
                        }
                        className="w-7 h-7 rounded-full bg-[#E8571A] hover:bg-[#C4421A] text-white flex items-center justify-center font-bold text-sm transition-colors"
                      >
                        +
                      </button>

                      {/* Subtotal */}
                      <span className="ml-auto text-[#8B5E3C] text-sm font-medium">
                        {formatCurrency(cartItem.menuItem.price * cartItem.quantity)}
                      </span>

                      {/* Eliminar */}
                      <button
                        onClick={() => removeItem(cartItem.menuItem.id)}
                        className="text-[#C0392B] hover:text-red-700 transition-colors ml-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 2: Formulario de checkout */}
          {items.length > 0 && step === "checkout" && (
            <div className="p-5 space-y-4">
              <h3 className="font-display font-bold text-[#5C3317] text-base">
                Datos de contacto
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-[#5C3317] mb-1">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    placeholder="Tu nombre"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E8C547]/50 bg-white text-[#5C3317] placeholder-[#8B5E3C]/50 focus:outline-none focus:ring-2 focus:ring-[#E8571A]/30 focus:border-[#E8571A] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#5C3317] mb-1">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="+1 (615) 555-0000"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E8C547]/50 bg-white text-[#5C3317] placeholder-[#8B5E3C]/50 focus:outline-none focus:ring-2 focus:ring-[#E8571A]/30 focus:border-[#E8571A] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#5C3317] mb-1">
                    Notas especiales (opcional)
                  </label>
                  <textarea
                    value={customer.notes}
                    onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                    placeholder="Ej: Sin cebolla, extra picante..."
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E8C547]/50 bg-white text-[#5C3317] placeholder-[#8B5E3C]/50 focus:outline-none focus:ring-2 focus:ring-[#E8571A]/30 focus:border-[#E8571A] text-sm resize-none"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                  {error}
                </div>
              )}

              {/* Resumen del pedido */}
              <div className="bg-[#F0E6CC] rounded-2xl p-4 space-y-2">
                <p className="text-xs font-semibold text-[#8B5E3C] uppercase tracking-wider mb-3">
                  Resumen
                </p>
                {items.map((item) => (
                  <div key={item.menuItem.id} className="flex justify-between text-sm text-[#5C3317]">
                    <span>{item.quantity}x {item.menuItem.name}</span>
                    <span>{formatCurrency(item.menuItem.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer con totales y botón */}
        {items.length > 0 && (
          <div className="border-t border-[#E8C547]/30 bg-[#FBF5E6] p-4 space-y-3">
            {/* Desglose de precios */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-sm text-[#8B5E3C]">
                <span>Subtotal</span>
                <span>{formatCurrency(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-[#8B5E3C]">
                <span>Impuesto (9.25%)</span>
                <span>{formatCurrency(totals.tax)}</span>
              </div>
              <div className="flex justify-between font-display font-bold text-[#5C3317] text-lg border-t border-[#E8C547]/30 pt-2">
                <span>Total</span>
                <span className="text-[#E8571A]">{formatCurrency(totals.total)}</span>
              </div>
            </div>

            {/* Botones de acción */}
            {step === "cart" ? (
              <button
                onClick={() => setStep("checkout")}
                className="w-full bg-[#E8571A] hover:bg-[#C4421A] text-white py-3.5 rounded-2xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-98"
              >
                Continuar al pago
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ) : (
              <button
                onClick={handleSubmitOrder}
                disabled={loading}
                className="w-full bg-[#4A7C59] hover:bg-[#3d6849] disabled:bg-[#4A7C59]/50 text-white py-3.5 rounded-2xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-98"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Enviando pedido...
                  </>
                ) : (
                  <>
                    🌮 Enviar Pedido
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
