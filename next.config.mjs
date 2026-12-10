/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sin output: 'export': la ruta /api/contact necesita un servidor Node.js.
  images: { unoptimized: true },
  // Permite abrir el modo desarrollo desde el celular por la IP del PC en la red local
  // (por ejemplo http://192.168.x.x:3000). Sin esto Next.js bloquea los scripts y el menú no abre.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
};

export default nextConfig;
