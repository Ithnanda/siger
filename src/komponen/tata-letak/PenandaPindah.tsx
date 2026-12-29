"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

// Menandai <html> begitu pengunjung pindah halaman, supaya animasi pembuka hanya diputar saat SIGER baru dibuka.
// Efek layout: penanda harus terpasang sebelum halaman baru digambar.
export function PenandaPindah() {
  const jalur = usePathname();
  const awal = useRef(jalur);

  useLayoutEffect(() => {
    if (jalur !== awal.current) document.documentElement.dataset.pindah = "1";
  }, [jalur]);

  return null;
}
