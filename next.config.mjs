/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disabled in dev to keep R3F's render loop stable
  // (Strict Mode double-mounts the Canvas, which interferes with
  // its internal ResizeObserver + frameloop in dev).
  reactStrictMode: false,

  // Static export — produces /out folder for drag-drop deploy
  // (Netlify, Cloudflare Pages, S3, GitHub Pages, etc.).
  output: 'export',

  // next/image's optimizer needs a Node server; the static export disables it.
  // unoptimized: true lets <Image> still work, just without on-the-fly transforms.
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'plus.unsplash.com' },
    ],
  },

  // Skip trailing slashes — Netlify handles both styles
  trailingSlash: false,

  experimental: {
    optimizePackageImports: ['@phosphor-icons/react', 'motion'],
  },
};

export default nextConfig;
