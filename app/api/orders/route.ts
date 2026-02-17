/**
 * API ROUTE: /api/orders
 * 
 * POST - Crea un nuevo pedido
 * GET  - Lista pedidos (para admin)
 * 
 * El store en memoria persiste durante la sesión del servidor.
 * En producción, reemplazar con llamadas a DB.
 */

import { NextRequest, NextResponse } from "next/server";
import { ordersStore } from "@/lib/data";
import { Order } from "@/types";
import { generateOrderId } from "@/lib/utils";

// POST /api/orders — Crear nuevo pedido
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { items, customer, restaurantId, subtotal, tax, total } = body;

    // Validación básica
    if (!items?.length || !customer?.name || !customer?.phone) {
      return NextResponse.json(
        { error: "Datos incompletos del pedido" },
        { status: 400 }
      );
    }

    const newOrder: Order = {
      id: generateOrderId(),
      restaurantId: restaurantId || "acapulco-burrito",
      date: new Date().toISOString(),
      items,
      customer,
      subtotal,
      tax,
      total,
      status: "pendiente",
    };

    // Guardar en el store en memoria
    ordersStore.push(newOrder);

    return NextResponse.json({ order: newOrder }, { status: 201 });
  } catch (error) {
    console.error("Error creando pedido:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}

// GET /api/orders — Listar todos los pedidos (requiere restaurantId en query)
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const restaurantId = searchParams.get("restaurantId") || "acapulco-burrito";

  const orders = ordersStore
    .filter((o) => o.restaurantId === restaurantId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return NextResponse.json({ orders });
}
