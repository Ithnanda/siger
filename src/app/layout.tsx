import type { Metadata } from "next";
import { headers } from "next/headers";
import { fontIsi, fontJudul } from "@/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIGER, pemandu Museum Lampung",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Membaca header membuat setiap halaman dirender per permintaan, sesuai nonce CSP dari src/proxy.ts.
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    // tema-awal.js mengubah data-tema dan data-ukuran sebelum React hidrasi.
    <html lang="id" className={`${fontJudul.variable} ${fontIsi.variable}`} suppressHydrationWarning>
      <head>
        <script src="/tema-awal.js" nonce={nonce} />
      </head>
      <body>{children}</body>
    </html>
  );
}
