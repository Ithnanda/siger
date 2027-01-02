"use client";

import { useState } from "react";
import { teksDasbor } from "@/bersama/teks/dasbor";
import { kirimAuth } from "./klien";

export function TombolKeluar() {
  const [gagal, setGagal] = useState(false);

  async function keluar() {
    const jawaban = await kirimAuth("/sign-out", {});
    if (jawaban.ok) window.location.replace("/admin/masuk");
    else setGagal(true);
  }

  return (
    <div>
      <button type="button" onClick={keluar} className="min-h-11 underline underline-offset-4">
        {teksDasbor.beranda.keluar}
      </button>
      {gagal && (
        <p role="alert" className="text-bahaya-teks">
          {teksDasbor.galatUmum}
        </p>
      )}
    </div>
  );
}
