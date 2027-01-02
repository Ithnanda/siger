"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const JEDA = 5 * 60 * 1000;

// Halaman yang dirender server tidak bisa memperpanjang cookie sesi. Hanya kegiatan nyata yang dihitung,
// supaya tab yang ditinggal terbuka tetap berakhir setelah 8 jam.
export function PenyegarSesi() {
  const jalur = usePathname();
  const terakhir = useRef(0);

  useEffect(() => {
    function segarkan() {
      if (Date.now() - terakhir.current < JEDA) return;
      terakhir.current = Date.now();
      fetch("/api/auth/get-session").catch(() => {
        terakhir.current = 0;
      });
    }
    segarkan();
    window.addEventListener("keydown", segarkan);
    window.addEventListener("pointerdown", segarkan);
    return () => {
      window.removeEventListener("keydown", segarkan);
      window.removeEventListener("pointerdown", segarkan);
    };
  }, [jalur]);

  return null;
}
