"use client";

import { useActionState } from "react";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { teksDasbor } from "@/bersama/teks/dasbor";
import { pasangSandi } from "./aksi-undangan";
import { KolomSandi } from "./KolomSandi";

const teks = teksDasbor.undangan;

export function FormulirSandi({ token }: { token: string }) {
  const [keadaan, kirim, mengirim] = useActionState(pasangSandi, { galat: null });
  return (
    <form action={kirim} className="flex flex-col gap-5">
      <input type="hidden" name="token" value={token} />
      <KolomSandi label={teks.sandi} keterangan={teks.keterangan} galat={keadaan.galat} autoComplete="new-password" />
      <button type="submit" disabled={mengirim} className={kelasTombol("utama", { penuh: true })}>
        {teks.simpan}
      </button>
    </form>
  );
}
