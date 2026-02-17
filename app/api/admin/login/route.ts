/**
 * API ROUTE: /api/admin/login
 * 
 * POST - Login simulado para el panel admin
 * Credenciales demo: admin / acapulco2024
 * 
 * En producción: usar NextAuth.js o similar con JWT/sesiones reales
 */

import { NextRequest, NextResponse } from "next/server";

// Credenciales demo (en producción usar hash + DB)
const DEMO_CREDENTIALS = {
  username: "admin",
  password: "acapulco2024",
  restaurantId: "acapulco-burrito",
};

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    if (
      username === DEMO_CREDENTIALS.username &&
      password === DEMO_CREDENTIALS.password
    ) {
      return NextResponse.json({
        success: true,
        restaurantId: DEMO_CREDENTIALS.restaurantId,
        message: "Login exitoso",
      });
    }

    return NextResponse.json(
      { success: false, error: "Credenciales incorrectas" },
      { status: 401 }
    );
  } catch {
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
