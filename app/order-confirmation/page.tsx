/**
 * PÁGINA DE CONFIRMACIÓN DE PEDIDO
 * Envuelve el cliente component en Suspense (requerido por useSearchParams en Next.js 14)
 */

import { Suspense } from "react";
import OrderConfirmationClient from "./OrderConfirmationClient";

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-[#FBF5E6] flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[#E8571A]/20 border-t-[#E8571A] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#8B5E3C] font-medium">Cargando tu pedido...</p>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <OrderConfirmationClient />
    </Suspense>
  );
}
