# 🌮 Acapulco Burrito — Demo SaaS Menú Digital

Demo funcional de sistema de menú digital para restaurante, construido con **Next.js 14 App Router** y **Tailwind CSS**.

## ⚡ Inicio rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir en el navegador
# Menú público:  http://localhost:3000
# Panel admin:   http://localhost:3000/admin
```

**Credenciales admin:** `admin` / `acapulco2024`

---

## 🏗️ Estructura del proyecto

```
acapulco-burrito/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout (CartProvider global)
│   ├── page.tsx                 # Página pública del restaurante
│   ├── globals.css              # Estilos globales + fuentes
│   ├── order-confirmation/      # Página de confirmación de pedido
│   │   ├── page.tsx             # Wrapper con Suspense
│   │   └── OrderConfirmationClient.tsx  # Componente cliente
│   ├── admin/                   # Panel administrativo
│   │   ├── layout.tsx           # Layout del admin
│   │   └── page.tsx             # Página admin (login + gestión)
│   └── api/                     # API Routes (backend)
│       ├── orders/
│       │   ├── route.ts         # GET y POST /api/orders
│       │   └── [id]/route.ts    # GET y PATCH /api/orders/[id]
│       └── admin/
│           └── login/route.ts   # POST /api/admin/login
│
├── components/                  # Componentes reutilizables
│   ├── cart/
│   │   └── CartSidebar.tsx      # Panel lateral del carrito
│   ├── menu/
│   │   ├── MenuItemCard.tsx     # Tarjeta de producto
│   │   ├── MenuSection.tsx      # Sección por categoría
│   │   └── CategoryNav.tsx      # Nav sticky de categorías
│   └── ui/
│       └── Navbar.tsx           # Barra de navegación principal
│
├── lib/                         # Lógica de negocio
│   ├── data.ts                  # Data mock (restaurantes, menú, pedidos)
│   ├── utils.ts                 # Utilidades (formateo, cálculos, WhatsApp)
│   └── cart-context.tsx         # Contexto global del carrito (React Context)
│
├── types/                       # TypeScript types
│   └── index.ts                 # Tipos: Restaurant, MenuItem, Order, etc.
│
├── tailwind.config.ts           # Configuración Tailwind (paleta mexicana)
└── next.config.js               # Configuración Next.js
```

---

## ✨ Funcionalidades

### 🍽️ Menú Público (`/`)
- Hero con imagen, nombre y descripción del restaurante
- Navegación sticky por categorías (Tacos, Burritos, Bebidas, Especialidades)
- Grid de productos con imagen, descripción, precio y badges (Popular, Picante)
- Botón "Agregar al carrito" con feedback visual
- Carrito lateral deslizante con:
  - Control de cantidad por item
  - Cálculo automático de subtotal, impuesto (9.25% Nashville) y total
  - Persiste en localStorage
  - Formulario de datos del cliente
  - Botón "Enviar Pedido"

### ✅ Confirmación de Pedido (`/order-confirmation`)
- Resumen completo del pedido
- Estado visual con progress bar
- Datos del cliente
- Mensaje formateado tipo WhatsApp listo para copiar

### 🔐 Panel Administrativo (`/admin`)
- Login simulado (admin / acapulco2024)
- Dashboard con stats (total, pendientes, preparando, listos, ingresos)
- Lista de pedidos filtrable por estado
- Cambio de estado con un click: `pendiente → preparando → listo → entregado`
- Auto-refresh cada 30 segundos
- Sesión persistida en sessionStorage

---

## 🏗️ Arquitectura Multi-Restaurante

El sistema está diseñado para escalar a múltiples restaurantes:

- Cada `MenuItem` y `Order` tiene un campo `restaurantId`
- Los endpoints de API filtran por `restaurantId`
- El store de datos `lib/data.ts` tiene arrays de múltiples restaurantes
- Para agregar un nuevo restaurante:
  1. Agregar a `restaurants[]` en `lib/data.ts`
  2. Agregar sus items a `menuItems[]` con el nuevo `restaurantId`
  3. Crear una ruta dinámica `/[restaurantId]/page.tsx`

---

## 🚀 Despliegue en Vercel

```bash
# Opción 1: Vercel CLI
npm i -g vercel
vercel

# Opción 2: Conectar repositorio en vercel.com
# 1. Push a GitHub
# 2. Importar en vercel.com
# 3. Deploy automático
```

**Nota importante:** El store de pedidos es en memoria (se resetea al reiniciar). Para producción, integrar con Supabase, PlanetScale, o cualquier DB.

---

## 🎨 Diseño

- **Paleta:** Naranja (#E8571A), Rojo (#C0392B), Verde (#4A7C59), Crema (#FBF5E6), Café (#5C3317)
- **Tipografía:** Playfair Display (headings) + DM Sans (body)
- **Estética:** Mexicana moderna, cálida, profesional
- **Mobile-first:** Diseño responsivo en todos los breakpoints

---

## 🛠️ Tecnologías

- **Next.js 14** — App Router, Server Components, API Routes
- **TypeScript** — Tipado completo
- **Tailwind CSS** — Estilos sin librerías extra
- **React Context** — Estado global del carrito
- **localStorage** — Persistencia del carrito
- **sessionStorage** — Sesión admin

Sin dependencias externas innecesarias.
