"use client";

/**
 * PÁGINA DE CONFIRMACIÓN DE PEDIDO
 * 
 * Muestra:
 * - Confirmación exitosa del pedido
 * - Resumen de items y totales
 * - Datos del cliente
 * - Mensaje WhatsApp listo para copiar
 * - Estado actual del pedido
 */

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Order } from "@/types";
import { formatCurrency, formatDate, generateWhatsAppMessage } from "@/lib/utils";
import { ORDER_STATUS_CONFIG } from "@/types";

export default function OrderConfirmationClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("id");

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!orderId) {
      router.push("/");
      return;
    }

    // Fetch del pedido
    fetch(`/api/orders/${orderId}`)
      .then((res) => res.json())
      .then((data) => {
        setOrder(data.order);
        setLoading(false);
      })
      .catch(() => {
        router.push("/");
      });
  }, [orderId, router]);

  const handleCopyWhatsApp = () => {
    if (!order) return;
    const msg = generateWhatsAppMessage(order);
    navigator.clipboard.writeText(msg).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FBF5E6] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#E8571A]/20 border-t-[#E8571A] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#8B5E3C] font-medium">Cargando tu pedido...</p>
        </div>
      </div>
    );
  }

  if (!order) return null;

  const statusConfig = ORDER_STATUS_CONFIG[order.status];

  return (
    <div className="min-h-screen bg-[#FBF5E6]">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-[#C0392B] to-[#E8571A] text-white py-8 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-5xl mb-3 animate-bounce-in">🎉</div>
          <h1 className="font-display font-bold text-3xl md:text-4xl mb-2">
            ¡Pedido Confirmado!
          </h1>
          <p className="text-white/80 text-lg">
            Gracias, <strong>{order.customer.name}</strong>. Tu pedido está en camino.
          </p>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-5">

        {/* Estado del pedido */}
        <div className="bg-white rounded-3xl p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-[#5C3317] text-lg">
              Estado del Pedido
            </h2>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold border ${statusConfig.color}`}>
              {statusConfig.emoji} {statusConfig.label}
            </span>
          </div>
          
          {/* Progress bar */}
          <div className="flex items-center gap-1">
            {(["pendiente", "preparando", "listo", "entregado"] as const).map((status, idx) => {
              const statuses = ["pendiente", "preparando", "listo", "entregado"];
              const currentIdx = statuses.indexOf(order.status);
              const isCompleted = idx <= currentIdx;
              
              return (
                <div key={status} className="flex items-center flex-1">
                  <div className={`flex-1 h-2 rounded-full transition-all ${isCompleted ? "bg-[#E8571A]" : "bg-[#F0E6CC]"}`} />
                  {idx < 3 && <div className="w-1" />}
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-1.5 text-xs text-[#8B5E3C]">
            <span>Pendiente</span>
            <span>Preparando</span>
            <span>Listo</span>
            <span>Entregado</span>
          </div>
        </div>

        {/* ID y fecha del pedido */}
        <div className="bg-[#F0E6CC] rounded-3xl p-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[#8B5E3C] uppercase tracking-wider mb-1">Número de pedido</p>
              <p className="font-display font-bold text-[#5C3317] text-sm">{order.id}</p>
            </div>
            <div>
              <p className="text-xs text-[#8B5E3C] uppercase tracking-wider mb-1">Fecha y hora</p>
              <p className="font-semibold text-[#5C3317] text-sm">{formatDate(order.date)}</p>
            </div>
          </div>
        </div>

        {/* Resumen de items */}
        <div className="bg-white rounded-3xl p-5 shadow-card">
          <h2 className="font-display font-bold text-[#5C3317] text-lg mb-4">
            🛒 Tu Pedido
          </h2>
          <div className="space-y-3">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-[#F0E6CC] last:border-0">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 bg-[#E8571A] text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                    {item.quantity}
                  </span>
                  <span className="font-medium text-[#5C3317] text-sm">{item.name}</span>
                </div>
                <span className="text-[#8B5E3C] font-medium text-sm">
                  {formatCurrency(item.subtotal)}
                </span>
              </div>
            ))}
          </div>

          {/* Totales */}
          <div className="mt-4 pt-4 border-t border-[#F0E6CC] space-y-2">
            <div className="flex justify-between text-sm text-[#8B5E3C]">
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-[#8B5E3C]">
              <span>Impuesto (9.25%)</span>
              <span>{formatCurrency(order.tax)}</span>
            </div>
            <div className="flex justify-between font-display font-bold text-[#5C3317] text-xl">
              <span>Total</span>
              <span className="text-[#E8571A]">{formatCurrency(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Datos del cliente */}
        <div className="bg-white rounded-3xl p-5 shadow-card">
          <h2 className="font-display font-bold text-[#5C3317] text-lg mb-3">
            👤 Datos del Cliente
          </h2>
          <div className="space-y-2 text-sm">
            <div className="flex gap-2">
              <span className="text-[#8B5E3C] w-20">Nombre:</span>
              <span className="font-medium text-[#5C3317]">{order.customer.name}</span>
            </div>
            <div className="flex gap-2">
              <span className="text-[#8B5E3C] w-20">Teléfono:</span>
              <span className="font-medium text-[#5C3317]">{order.customer.phone}</span>
            </div>
            {order.customer.notes && (
              <div className="flex gap-2">
                <span className="text-[#8B5E3C] w-20">Notas:</span>
                <span className="font-medium text-[#5C3317]">{order.customer.notes}</span>
              </div>
            )}
          </div>
        </div>

        {/* Botón WhatsApp */}
        <div className="bg-[#25D366]/10 border border-[#25D366]/30 rounded-3xl p-5">
          <div className="flex items-start gap-3 mb-4">
            <span className="text-2xl">💬</span>
            <div>
              <h3 className="font-display font-bold text-[#5C3317] text-base">
                Mensaje para WhatsApp
              </h3>
              <p className="text-sm text-[#8B5E3C]">
                Copia el mensaje y envíalo al restaurante para confirmar tu pedido
              </p>
            </div>
          </div>

          {/* Preview del mensaje */}
          <div className="bg-white rounded-2xl p-4 mb-3 text-xs font-mono text-[#5C3317] whitespace-pre-wrap border border-[#25D366]/20 max-h-48 overflow-y-auto scrollbar-none">
            {generateWhatsAppMessage(order)}
          </div>

          <button
            onClick={handleCopyWhatsApp}
            className={`w-full py-3 rounded-2xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
              copied
                ? "bg-[#25D366] text-white"
                : "bg-[#5C3317] hover:bg-[#4A2912] text-white"
            }`}
          >
            {copied ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                ¡Copiado al portapapeles!
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copiar Mensaje WhatsApp
              </>
            )}
          </button>
        </div>

        {/* Acciones */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/"
            className="bg-white border border-[#E8C547]/50 text-[#5C3317] hover:bg-[#F0E6CC] py-3.5 rounded-2xl font-semibold text-sm text-center transition-colors"
          >
            ← Volver al Menú
          </Link>
          <Link
            href="/admin"
            className="bg-[#5C3317] hover:bg-[#4A2912] text-white py-3.5 rounded-2xl font-semibold text-sm text-center transition-colors"
          >
            Panel Admin 🔐
          </Link>
        </div>
      </div>
    </div>
  );
}
