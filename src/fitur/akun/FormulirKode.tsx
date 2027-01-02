"use client";

import { useState, type FormEvent } from "react";
import { KolomIsian } from "@/bersama/komponen/KolomIsian";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { teksDasbor } from "@/bersama/teks/dasbor";
import { kirimAuth, pesanGagal } from "./klien";

const teks = teksDasbor.kode;

type Prop = { labelKirim: string; onBerhasil: () => void; onHabis?: () => void; adaCadangan?: boolean };

export function FormulirKode({ labelKirim, onBerhasil, onHabis, adaCadangan = false }: Prop) {
  const [cadangan, setCadangan] = useState(false);
  const [galat, setGalat] = useState<string | null>(null);
  const [mengirim, setMengirim] = useState(false);

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const isian = String(new FormData(e.currentTarget).get("kode") ?? "").trim();
    setMengirim(true);
    setGalat(null);
    const jawaban = cadangan
      ? await kirimAuth("/two-factor/verify-backup-code", { code: isian })
      : await kirimAuth("/two-factor/verify-totp", { code: isian.replace(/\s/g, "") });
    if (jawaban.ok) return onBerhasil();
    setMengirim(false);
    if (jawaban.kode === "INVALID_TWO_FACTOR_COOKIE" && onHabis) return onHabis();
    setGalat(pesanGagal(jawaban, teks.salah));
  }

  return (
    <form method="post" onSubmit={kirim} className="flex flex-col gap-5">
      <KolomIsian
        key={cadangan ? "cadangan" : "aplikasi"}
        name="kode"
        label={cadangan ? teks.labelCadangan : teks.label}
        keterangan={cadangan ? teks.keteranganCadangan : teks.keterangan}
        galat={galat}
        required
        autoFocus
        autoComplete={cadangan ? "off" : "one-time-code"}
        inputMode={cadangan ? "text" : "numeric"}
      />
      <button type="submit" disabled={mengirim} className={kelasTombol("utama", { penuh: true })}>
        {labelKirim}
      </button>
      {adaCadangan && (
        <button
          type="button"
          onClick={() => {
            setCadangan(!cadangan);
            setGalat(null);
          }}
          className="min-h-11 self-start underline underline-offset-4"
        >
          {cadangan ? teks.pakaiAplikasi : teks.pakaiCadangan}
        </button>
      )}
    </form>
  );
}
