import type { Metadata } from "next";
import { connection } from "next/server";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIGER, pemandu Museum Lampung",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Nonce CSP dibuat per permintaan di src/proxy.ts, jadi halaman tidak boleh dibuat statis saat build.
  await connection();

  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
