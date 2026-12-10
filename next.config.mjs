/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sin output: 'export': la ruta /api/contact necesita un servidor Node.js.
  images: { unoptimized: true },
};

export default nextConfig;
