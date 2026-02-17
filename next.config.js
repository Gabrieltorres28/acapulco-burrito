/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuración optimizada para demo y despliegue en Vercel
  images: {
    // Permitir imágenes de servicios externos para el menú demo
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'source.unsplash.com',
      },
    ],
  },
};

module.exports = nextConfig;
