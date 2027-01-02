"use client";

import { useState } from "react";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { teksDasbor } from "@/bersama/teks/dasbor";
import type { KeadaanKelola } from "./aksi-kelola";

const teks = teksDasbor.akun.tautan;

export function HasilAksi({ keadaan }: { keadaan: KeadaanKelola }) {
  return (
    <>
      {keadaan.galat && (
        <p role="alert" className="font-semibold text-bahaya-teks">
          {keadaan.galat}
        </p>
      )}
      <p role="status" className="font-semibold empty:hidden">
        {keadaan.pesan}
      </p>
      {keadaan.tautan && <TautanUndangan key={keadaan.tautan} tautan={keadaan.tautan} />}
    </>
  );
}

function TautanUndangan({ tautan }: { tautan: string }) {
  const [status, setStatus] = useState("");

  async function salin() {
    try {
      await navigator.clipboard.writeText(tautan);
      setStatus(teks.tersalin);
    } catch {
      setStatus(teks.gagalSalin);
    }
  }

  return (
    <section className="flex flex-col items-start gap-3 rounded-blok bg-sorot p-[20px] text-sorot-teks kontras:border-3 kontras:border-teks">
      <h2 className="text-judul-3 font-semibold">{teks.judul}</h2>
      <p>{teks.keterangan}</p>
      <p className="font-semibold break-all select-all">{tautan}</p>
      <button type="button" onClick={salin} className={kelasTombol("utama")}>
        {teks.salin}
      </button>
      <p role="status" className="empty:hidden">
        {status}
      </p>
    </section>
  );
}
