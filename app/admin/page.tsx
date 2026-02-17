"use client";

/**
 * PANEL ADMINISTRATIVO
 * 
 * Funcionalidades:
 * 1. Login simulado (admin / acapulco2024)
 * 2. Vista de todos los pedidos
 * 3. Actualización de estado en tiempo real
 * 4. Filtros por estado
 * 5. Stats del dashboard
 */

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Order, OrderStatus } from "@/types";
import { ORDER_STATUS_CONFIG } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils";

// ─── COMPONENTE LOGIN ─────────────────────────────────────────────────────────

function LoginForm({ onLogin }: { onLogin: (restaurantId: string) => void }) {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      const data = await res.json();

      if (data.success) {
        // Guardar sesión en sessionStorage
        sessionStorage.setItem("adminSession", JSON.stringify({
          authenticated: true,
          restaurantId: data.restaurantId,
        }));
        onLogin(data.restaurantId);
      } else {
        setError("Usuario o contraseña incorrectos");
      }
    } catch {
      setError("Error de conexión. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#5C3317] flex items-center justify-center px-4">
      {/* Patrón decorativo */}
      <div className="absolute inset-0 aztec-pattern opacity-10" />

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E8571A] to-[#C0392B] flex items-center justify-center shadow-xl mx-auto mb-4">
            <span className="text-3xl">🌮</span>
          </div>
          <h1 className="font-display font-bold text-2xl text-white">
            Panel Admin
          </h1>
          <p className="text-white/60 text-sm mt-1">Acapulco Burrito — Nashville, TN</p>
        </div>

        {/* Formulario */}
        <div className="bg-white rounded-3xl p-6 shadow-2xl">
          <h2 className="font-display font-bold text-[#5C3317] text-lg mb-5 text-center">
            Iniciar Sesión
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#5C3317] mb-1.5">
                Usuario
              </label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                placeholder="admin"
                className="w-full px-4 py-3 rounded-xl border border-[#E8C547]/50 bg-[#FBF5E6] text-[#5C3317] placeholder-[#8B5E3C]/40 focus:outline-none focus:ring-2 focus:ring-[#E8571A]/30 focus:border-[#E8571A] text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#5C3317] mb-1.5">
                Contraseña
              </label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-[#E8C547]/50 bg-[#FBF5E6] text-[#5C3317] placeholder-[#8B5E3C]/40 focus:outline-none focus:ring-2 focus:ring-[#E8571A]/30 focus:border-[#E8571A] text-sm"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl text-center">
                {error}
              </div>
            )}

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-[#E8571A] hover:bg-[#C4421A] disabled:bg-[#E8571A]/50 text-white py-3 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verificando...
                </>
              ) : (
                "Entrar al Panel"
              )}
            </button>
          </div>

          {/* Hint de credenciales demo */}
          <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
            <p className="text-amber-700 text-xs font-medium">Demo: admin / acapulco2024</p>
          </div>
        </div>

        <p className="text-center mt-5">
          <Link href="/" className="text-white/60 hover:text-white text-sm transition-colors">
            ← Volver al menú público
          </Link>
        </p>
      </div>
    </div>
  );
}

// ─── COMPONENTE TARJETA DE PEDIDO ────────────────────────────────────────────

function OrderCard({
  order,
  onStatusUpdate,
}: {
  order: Order;
  onStatusUpdate: (id: string, status: OrderStatus) => void;
}) {
  const [updating, setUpdating] = useState(false);
  const statusConfig = ORDER_STATUS_CONFIG[order.status];

  const handleStatusChange = async () => {
    if (!statusConfig.nextStatus) return;

    setUpdating(true);
    try {
      const res = await fetch(`/api/orders/${order.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: statusConfig.nextStatus }),
      });

      if (res.ok) {
        onStatusUpdate(order.id, statusConfig.nextStatus);
      }
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      {/* Header de la tarjeta */}
      <div className="flex items-center justify-between px-5 py-3 bg-gray-50 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <span className="font-mono font-bold text-gray-700 text-sm">{order.id}</span>
          <span className="text-gray-400 text-xs">·</span>
          <span className="text-gray-500 text-xs">{formatDate(order.date)}</span>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${statusConfig.color}`}
        >
          {statusConfig.emoji} {statusConfig.label}
        </span>
      </div>

      {/* Cuerpo */}
      <div className="p-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Cliente */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
              Cliente
            </p>
            <p className="font-semibold text-gray-800">{order.customer.name}</p>
            <p className="text-gray-500 text-sm">{order.customer.phone}</p>
            {order.customer.notes && (
              <p className="text-amber-600 text-xs mt-1 bg-amber-50 px-2 py-1 rounded-lg">
                📝 {order.customer.notes}
              </p>
            )}
          </div>

          {/* Items del pedido */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
              Items ({order.items.length})
            </p>
            <ul className="space-y-0.5">
              {order.items.map((item, idx) => (
                <li key={idx} className="text-sm text-gray-700">
                  <span className="font-semibold text-[#E8571A]">{item.quantity}x</span>{" "}
                  {item.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Total y acción */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                Total
              </p>
              <p className="font-display font-bold text-2xl text-[#E8571A]">
                {formatCurrency(order.total)}
              </p>
              <p className="text-gray-400 text-xs">
                Sub: {formatCurrency(order.subtotal)} + Tax: {formatCurrency(order.tax)}
              </p>
            </div>

            {/* Botón de cambio de estado */}
            {statusConfig.nextStatus ? (
              <button
                onClick={handleStatusChange}
                disabled={updating}
                className="mt-3 bg-[#5C3317] hover:bg-[#4A2912] disabled:bg-gray-300 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
              >
                {updating ? (
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    {statusConfig.nextLabel}
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>
            ) : (
              <div className="mt-3 text-center text-xs text-gray-400 font-medium py-2">
                ✅ Proceso completado
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PÁGINA PRINCIPAL DEL ADMIN ───────────────────────────────────────────────

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [restaurantId, setRestaurantId] = useState("acapulco-burrito");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState<OrderStatus | "todos">("todos");
  const [checkingSession, setCheckingSession] = useState(true);

  // Verificar sesión guardada al montar
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("adminSession");
      if (saved) {
        const session = JSON.parse(saved);
        if (session.authenticated) {
          setAuthenticated(true);
          setRestaurantId(session.restaurantId);
        }
      }
    } catch {
      // Ignorar
    }
    setCheckingSession(false);
  }, []);

  // Cargar pedidos cuando esté autenticado
  const loadOrders = useCallback(async () => {
    if (!authenticated) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/orders?restaurantId=${restaurantId}`);
      const data = await res.json();
      setOrders(data.orders || []);
    } finally {
      setLoading(false);
    }
  }, [authenticated, restaurantId]);

  useEffect(() => {
    loadOrders();
    // Auto-refresh cada 30 segundos
    const interval = setInterval(loadOrders, 30000);
    return () => clearInterval(interval);
  }, [loadOrders]);

  const handleLogin = (restId: string) => {
    setAuthenticated(true);
    setRestaurantId(restId);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminSession");
    setAuthenticated(false);
    setOrders([]);
  };

  const handleStatusUpdate = (id: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
    );
  };

  // Filtrar pedidos
  const filteredOrders =
    filterStatus === "todos"
      ? orders
      : orders.filter((o) => o.status === filterStatus);

  // Stats
  const stats = {
    total: orders.length,
    pendientes: orders.filter((o) => o.status === "pendiente").length,
    preparando: orders.filter((o) => o.status === "preparando").length,
    listos: orders.filter((o) => o.status === "listo").length,
    revenue: orders
      .filter((o) => o.status !== "pendiente")
      .reduce((sum, o) => sum + o.total, 0),
  };

  // Mostrar loading mientras verifica sesión
  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#5C3317] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  // Mostrar login si no está autenticado
  if (!authenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  // Panel principal
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Navbar Admin */}
      <nav className="bg-[#5C3317] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E8571A] to-[#C0392B] flex items-center justify-center">
                <span className="text-lg">🌮</span>
              </div>
              <div>
                <span className="font-display font-bold text-base leading-none block">
                  Panel Admin
                </span>
                <span className="text-white/60 text-xs leading-none">
                  Acapulco Burrito
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Botón de recarga */}
              <button
                onClick={loadOrders}
                disabled={loading}
                className="text-white/70 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
                title="Recargar pedidos"
              >
                <svg className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>

              <Link
                href="/"
                className="hidden sm:inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm transition-colors px-3 py-1.5 rounded-lg hover:bg-white/10"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Ver menú
              </Link>

              <button
                onClick={handleLogout}
                className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
              >
                Salir
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Contenido */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 col-span-2 lg:col-span-1">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total Pedidos</p>
            <p className="font-display font-bold text-3xl text-gray-800 mt-1">{stats.total}</p>
          </div>
          <div className="bg-amber-50 rounded-2xl p-4 shadow-sm border border-amber-100">
            <p className="text-xs text-amber-600 font-medium uppercase tracking-wider">⏳ Pendientes</p>
            <p className="font-display font-bold text-3xl text-amber-700 mt-1">{stats.pendientes}</p>
          </div>
          <div className="bg-blue-50 rounded-2xl p-4 shadow-sm border border-blue-100">
            <p className="text-xs text-blue-600 font-medium uppercase tracking-wider">👨‍🍳 Preparando</p>
            <p className="font-display font-bold text-3xl text-blue-700 mt-1">{stats.preparando}</p>
          </div>
          <div className="bg-green-50 rounded-2xl p-4 shadow-sm border border-green-100">
            <p className="text-xs text-green-600 font-medium uppercase tracking-wider">✅ Listos</p>
            <p className="font-display font-bold text-3xl text-green-700 mt-1">{stats.listos}</p>
          </div>
          <div className="bg-[#FBF5E6] rounded-2xl p-4 shadow-sm border border-[#E8C547]/30">
            <p className="text-xs text-[#8B5E3C] font-medium uppercase tracking-wider">💰 Ingresos</p>
            <p className="font-display font-bold text-2xl text-[#E8571A] mt-1">{formatCurrency(stats.revenue)}</p>
          </div>
        </div>

        {/* Filtros de estado */}
        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-none">
          {(["todos", "pendiente", "preparando", "listo", "entregado"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                filterStatus === status
                  ? "bg-[#5C3317] text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {status === "todos" ? "Todos" : ORDER_STATUS_CONFIG[status].emoji + " " + ORDER_STATUS_CONFIG[status].label}
              {status !== "todos" && (
                <span className="ml-1.5 text-xs opacity-70">
                  ({orders.filter((o) => o.status === status).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Lista de pedidos */}
        {loading && orders.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-10 h-10 border-4 border-[#E8571A]/20 border-t-[#E8571A] rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-500">Cargando pedidos...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-100">
            <div className="text-5xl mb-4">🌮</div>
            <p className="font-display font-bold text-gray-700 text-xl mb-2">
              {orders.length === 0 ? "Aún no hay pedidos" : "No hay pedidos con este estado"}
            </p>
            <p className="text-gray-500 text-sm">
              {orders.length === 0
                ? "Los pedidos aparecerán aquí cuando los clientes realicen órdenes"
                : "Prueba seleccionando otro filtro"}
            </p>
            {orders.length === 0 && (
              <Link
                href="/"
                className="inline-block mt-4 bg-[#E8571A] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#C4421A] transition-colors"
              >
                Ver menú público
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onStatusUpdate={handleStatusUpdate}
              />
            ))}
          </div>
        )}

        {/* Info de auto-refresh */}
        <p className="text-center text-gray-400 text-xs mt-6">
          🔄 Los pedidos se actualizan automáticamente cada 30 segundos
        </p>
      </div>
    </div>
  );
}
