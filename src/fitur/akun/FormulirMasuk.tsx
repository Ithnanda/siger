"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { KolomIsian } from "@/bersama/komponen/KolomIsian";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { teksDasbor } from "@/bersama/teks/dasbor";
import { FormulirKode } from "./FormulirKode";
import { JUDUL_MASUK } from "./KerangkaMasuk";
import { kirimAuth, pesanGagal } from "./klien";
import { KolomSandi } from "./KolomSandi";

const teks = teksDasbor.masuk;

export function FormulirMasuk({ sandiTersimpan }: { sandiTersimpan: boolean }) {
  const router = useRouter();
  const keDasbor = () => router.replace("/admin");
  const [langkah, setLangkah] = useState<"sandi" | "kode">("sandi");
  const [galat, setGalat] = useState<string | null>(null);
  const [mengirim, setMengirim] = useState(false);

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const isian = new FormData(e.currentTarget);
    setMengirim(true);
    setGalat(null);
    const jawaban = await kirimAuth("/sign-in/email", { email: isian.get("email"), password: isian.get("sandi") });
    if (jawaban.ok && !jawaban.perluKode) return keDasbor();
    setMengirim(false);
    if (jawaban.ok) setLangkah("kode");
    else setGalat(pesanGagal(jawaban, teks.salah));
  }

  if (langkah === "kode") {
    return (
      <>
        <h1 className={JUDUL_MASUK}>{teksDasbor.kode.judul}</h1>
        <FormulirKode
          labelKirim={teksDasbor.kode.masuk}
          adaCadangan
          onBerhasil={keDasbor}
          onHabis={() => {
            setLangkah("sandi");
            setGalat(teksDasbor.kode.habis);
          }}
        />
      </>
    );
  }

  return (
    <>
      <h1 className={JUDUL_MASUK}>{teks.judul}</h1>
      {sandiTersimpan && !galat && <p role="status">{teks.sandiTersimpan}</p>}
      {/* method="post" supaya kata sandi tidak pernah masuk ke alamat bila formulir terkirim sebelum JavaScript siap. */}
      <form method="post" onSubmit={kirim} className="flex flex-col gap-5">
        {galat && (
          <p role="alert" className="font-semibold text-bahaya-teks">
            {galat}
          </p>
        )}
        <KolomIsian name="email" type="email" label={teks.email} required autoComplete="username" />
        <KolomSandi label={teks.sandi} autoComplete="current-password" />
        <button type="submit" disabled={mengirim} className={kelasTombol("utama", { penuh: true })}>
          {teks.lanjut}
        </button>
      </form>
      <p className="text-teks-2">{teks.lupa}</p>
    </>
  );
}
