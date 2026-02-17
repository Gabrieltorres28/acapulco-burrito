/**
 * API ROUTE: /api/orders/[id]
 * 
 * PATCH - Actualiza el estado de un pedido específico
 * GET   - Obtiene un pedido por ID
 */

import { NextRequest, NextResponse } from "next/server";
import { ordersStore } from "@/lib/data";
import { OrderStatus } from "@/types";

// GET /api/orders/[id] — Obtener pedido específico
export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const order = ordersStore.find((o) => o.id === params.id);

  if (!order) {
    return NextResponse.json({ error: "Pedido no encontrado" }, { status: 404 });
  }

  return NextResponse.json({ order });
}

// PATCH /api/orders/[id] — Actualizar estado del pedido
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { status } = await req.json();

    // Validar que el estado sea válido
    const validStatuses: OrderStatus[] = ["pendiente", "preparando", "listo", "entregado"];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: "Estado inválido" }, { status: 400 });
    }

    const orderIndex = ordersStore.findIndex((o) => o.id === params.id);

    if (orderIndex === -1) {
      return NextResponse.json({ error: "Pedido no encontrado" }, { status: 404 });
    }

    // Actualizar estado en el store
    ordersStore[orderIndex] = { ...ordersStore[orderIndex], status };

    return NextResponse.json({ order: ordersStore[orderIndex] });
  } catch (error) {
    console.error("Error actualizando pedido:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
