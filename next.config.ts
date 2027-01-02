import type { NextConfig } from "next";

// cacheComponents dan partialPrefetching dari create-next-app sengaja tidak dipakai:
// CSP bernonce butuh setiap halaman dirender per permintaan, dan Partial Prerendering
// tidak cocok dengan nonce (panduan "Content Security Policy" Next.js 16).
const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [75] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
