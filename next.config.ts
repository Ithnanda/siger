import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// cacheComponents dan partialPrefetching dari create-next-app sengaja tidak dipakai:
// CSP bernonce butuh setiap halaman dirender per permintaan, dan Partial Prerendering
// tidak cocok dengan nonce (panduan "Content Security Policy" Next.js 16).
const pengaturan: NextConfig = {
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

// Next mengunci folder kerja `next dev`, jadi server dasbor butuh foldernya sendiri supaya bisa jalan bersama server publik.
export default function nextConfig(fase: string): NextConfig {
  const devDasbor = fase === PHASE_DEVELOPMENT_SERVER && process.env.SIGER_PINTU === "dasbor";
  return devDasbor ? { ...pengaturan, distDir: ".next-dasbor" } : pengaturan;
}
