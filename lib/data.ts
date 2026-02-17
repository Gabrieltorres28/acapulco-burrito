/**
 * DATA STORE - MOCK DATA
 * 
 * Arquitectura preparada para multi-restaurante:
 * - Cada restaurante tiene su propio ID único
 * - Los items del menú tienen restaurantId como foreign key
 * - En producción, esto se reemplazaría por una DB (Postgres, Supabase, etc.)
 * 
 * El array `restaurants` y `menuItems` pueden crecer para N restaurantes
 * sin cambiar la arquitectura.
 */

import { Restaurant, MenuItem, Order } from "@/types";

// ─── Configuración del restaurante ───────────────────────────────────────────

export const restaurants: Restaurant[] = [
  {
    id: "acapulco-burrito",
    name: "Acapulco Burrito",
    description:
      "Sabores auténticos de México en el corazón de Nashville. Ingredientes frescos, recetas tradicionales y un toque moderno que hace cada bocado memorable.",
    location: "Nashville, TN",
    phone: "+1 (615) 555-0198",
    whatsapp: "16155550198",
    cuisine: "Mexicana Moderna",
    openHours: "Lun–Dom: 11am – 10pm",
    coverImage: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1600&q=80",
  },
];

// ─── Menú del restaurante ─────────────────────────────────────────────────────

export const menuItems: MenuItem[] = [
  // TACOS
  {
    id: "taco-pastor",
    restaurantId: "acapulco-burrito",
    name: "Taco al Pastor",
    description: "Cerdo marinado en achiote y piña asada, cilantro, cebolla y salsa verde.",
    price: 4.5,
    category: "Tacos",
    image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=400&q=80",
    available: true,
    popular: true,
    spicy: true,
  },
  {
    id: "taco-birria",
    restaurantId: "acapulco-burrito",
    name: "Taco de Birria",
    description: "Res estofada en chile guajillo, consomé para dipping, queso Oaxaca derretido.",
    price: 5.5,
    category: "Tacos",
    image: "https://images.unsplash.com/photo-1701789382985-c6ce29c7c9a5?w=400&q=80",
    available: true,
    popular: true,
  },
  {
    id: "taco-pollo",
    restaurantId: "acapulco-burrito",
    name: "Taco de Pollo Asado",
    description: "Pollo marinado con especias mexicanas, pico de gallo, aguacate y crema.",
    price: 4.25,
    category: "Tacos",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&q=80",
    available: true,
  },
  {
    id: "taco-vegano",
    restaurantId: "acapulco-burrito",
    name: "Taco Vegano de Hongos",
    description: "Hongos portobello a la plancha, rajas de poblano, frijoles negros y salsa roja.",
    price: 4.25,
    category: "Tacos",
    image: "https://images.unsplash.com/photo-1624300629298-e9de39c13be5?w=400&q=80",
    available: true,
  },

  // BURRITOS
  {
    id: "burrito-clasico",
    restaurantId: "acapulco-burrito",
    name: "Burrito Acapulco",
    description: "Nuestro clásico: arroz, frijoles, guacamole, crema, queso y proteína a elegir.",
    price: 12.99,
    category: "Burritos",
    image: "https://images.unsplash.com/photo-1584031750577-15de7c696b15?w=400&q=80",
    available: true,
    popular: true,
  },
  {
    id: "burrito-california",
    restaurantId: "acapulco-burrito",
    name: "California Burrito",
    description: "Con papas fritas dentro, steak, guacamole, pico de gallo y crema agria.",
    price: 14.99,
    category: "Burritos",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80",
    available: true,
    spicy: true,
  },
  {
    id: "burrito-vegano",
    restaurantId: "acapulco-burrito",
    name: "Burrito Verde Vegano",
    description: "Quinoa, frijoles negros, maíz asado, aguacate, col morada y salsa verde.",
    price: 11.99,
    category: "Burritos",
    image: "https://images.unsplash.com/photo-1566740933430-b5e70b06d2d5?w=400&q=80",
    available: true,
  },

  // BEBIDAS
  {
    id: "agua-jamaica",
    restaurantId: "acapulco-burrito",
    name: "Agua de Jamaica",
    description: "Refrescante flor de jamaica con canela, perfectamente endulzada. 32 oz.",
    price: 3.5,
    category: "Bebidas",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80",
    available: true,
    popular: true,
  },
  {
    id: "horchata",
    restaurantId: "acapulco-burrito",
    name: "Horchata Tradicional",
    description: "Arroz, canela y vainilla. Cremosa y aromática, hecha en casa. 32 oz.",
    price: 3.5,
    category: "Bebidas",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&q=80",
    available: true,
  },
  {
    id: "margarita",
    restaurantId: "acapulco-burrito",
    name: "Margarita Clásica",
    description: "Tequila blanco, triple sec, limón fresco. En las rocas con sal. 12 oz.",
    price: 9.99,
    category: "Bebidas",
    image: "https://images.unsplash.com/photo-1576867757603-05b134ebc379?w=400&q=80",
    available: true,
  },
  {
    id: "refresco",
    restaurantId: "acapulco-burrito",
    name: "Refresco Jarritos",
    description: "Sabores: Mandarina, Limón, Tamarindo, Piña o Fresa. 12 oz.",
    price: 2.5,
    category: "Bebidas",
    image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400&q=80",
    available: true,
  },

  // ESPECIALIDADES
  {
    id: "enchiladas-verdes",
    restaurantId: "acapulco-burrito",
    name: "Enchiladas Verdes",
    description: "Tres enchiladas bañadas en salsa verde tatemada, queso cotija y crema. Incluye arroz y frijoles.",
    price: 15.99,
    category: "Especialidades",
    image: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=400&q=80",
    available: true,
    popular: true,
    spicy: true,
  },
  {
    id: "chile-relleno",
    restaurantId: "acapulco-burrito",
    name: "Chile Relleno",
    description: "Poblano relleno de queso Chihuahua, capeado y bañado en salsa roja. Incluye arroz.",
    price: 16.99,
    category: "Especialidades",
    image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=400&q=80",
    available: true,
  },
  {
    id: "plato-mixto",
    restaurantId: "acapulco-burrito",
    name: "Plato Mixto Acapulco",
    description: "Fajitas de res y pollo, tres tacos al pastor, guacamole, frijoles y arroz para dos.",
    price: 28.99,
    category: "Especialidades",
    image: "https://images.unsplash.com/photo-1582564286939-400a311013a2?w=400&q=80",
    available: true,
  },
];

// ─── Store de pedidos en memoria ──────────────────────────────────────────────
// En producción esto sería una base de datos
// Este store persiste durante la sesión del servidor (Next.js dev mode)

export const ordersStore: Order[] = [];

// Helper para obtener restaurante por ID
export function getRestaurantById(id: string): Restaurant | undefined {
  return restaurants.find((r) => r.id === id);
}

// Helper para obtener menú por restaurante
export function getMenuByRestaurant(restaurantId: string): MenuItem[] {
  return menuItems.filter((item) => item.restaurantId === restaurantId);
}

// Helper para obtener pedidos por restaurante
export function getOrdersByRestaurant(restaurantId: string): Order[] {
  return ordersStore.filter((order) => order.restaurantId === restaurantId);
}
