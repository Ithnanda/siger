import type { MetadataRoute } from "next";

// Ikon masih penanda sementara (scripts/ikon/README.md) sampai logo resmi diterima.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SIGER, pemandu Museum Lampung",
    short_name: "SIGER",
    lang: "id",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#FBF8F3",
    theme_color: "#1F1611",
    icons: [
      { src: "/ikon/siger-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/ikon/siger-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/ikon/siger-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
