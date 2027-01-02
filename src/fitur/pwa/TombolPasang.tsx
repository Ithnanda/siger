"use client";

import { useEffect, useState } from "react";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { teks } from "@/bersama/teks/id";

// Event `beforeinstallprompt` belum ada di tipe DOM bawaan TypeScript.
type AcaraPasang = Event & { prompt: () => Promise<void> };

// Tawaran yang datang sebelum komponen ini siap ditangkap public/tema-awal.js di sini.
type JendelaSiger = Window & { sigerTawaranPasang?: AcaraPasang };

// Hanya tampil bila browser menawarkan pemasangan (Chrome Android). Safari iPhone tidak punya event ini,
// jadi tombolnya tidak pernah muncul di sana, tanpa tombol mati.
export function TombolPasang() {
  const [acara, setAcara] = useState<AcaraPasang | null>(null);

  useEffect(() => {
    const jendela = window as JendelaSiger;
    function tawaran(e: Event) {
      e.preventDefault();
      setAcara(e as AcaraPasang);
    }
    function terpasang() {
      delete jendela.sigerTawaranPasang;
      setAcara(null);
    }
    if (jendela.sigerTawaranPasang) tawaran(jendela.sigerTawaranPasang);
    window.addEventListener("beforeinstallprompt", tawaran);
    window.addEventListener("appinstalled", terpasang);
    return () => {
      window.removeEventListener("beforeinstallprompt", tawaran);
      window.removeEventListener("appinstalled", terpasang);
    };
  }, []);

  if (!acara) return null;

  return (
    <button
      type="button"
      className={kelasTombol("kedua", { penuh: true })}
      onClick={() => {
        // Satu event hanya bisa dipakai sekali; browser mengirim yang baru bila pengunjung menolak.
        void acara.prompt();
        delete (window as JendelaSiger).sigerTawaranPasang;
        setAcara(null);
      }}
    >
      {teks.pasang.tombol}
    </button>
  );
}
