import type { Metadata } from "next";
import { headers } from "next/headers";
import { fontIsi, fontJudul } from "@/bersama/fonts";
import { KakiHalaman } from "@/bersama/tata-letak/KakiHalaman";
import { KepalaHalaman } from "@/bersama/tata-letak/KepalaHalaman";
import { PenandaPindah } from "@/bersama/tata-letak/PenandaPindah";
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
        {/* Sengaja sinkron: tema harus terpasang sebelum halaman digambar. File kecil, tanpa impor. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/tema-awal.js" nonce={nonce} />
      </head>
      {/* Padding bawah setinggi nav bawah supaya isi terakhir tidak tertutup di HP (tanpa nav bawah di layar pendek). */}
      <body className="pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0 layar-pendek:pb-0">
        <PenandaPindah />
        <KepalaHalaman />
        {children}
        <KakiHalaman />
      </body>
    </html>
  );
}
