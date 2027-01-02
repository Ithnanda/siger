"use client";

import { startTransition, useActionState, type FormEvent } from "react";
import { KolomIsian } from "@/bersama/komponen/KolomIsian";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { teksDasbor } from "@/bersama/teks/dasbor";
import { aksiBuatAkun } from "./aksi-kelola";
import { HasilAksi } from "./HasilAksi";
import { PilihanPeran } from "./PilihanPeran";

const teks = teksDasbor.akun;

export function FormulirAkun() {
  const [keadaan, kirim, mengirim] = useActionState(aksiBuatAkun, { galat: null });

  // Lewat onSubmit, bukan `action`: React mengosongkan formulir setelah `action`, juga saat isiannya ditolak.
  function kirimFormulir(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formulir = new FormData(e.currentTarget);
    startTransition(() => kirim(formulir));
  }

  if (keadaan.tautan) return <HasilAksi keadaan={keadaan} />;
  return (
    <form method="post" onSubmit={kirimFormulir} className="flex max-w-[32rem] flex-col gap-6">
      <HasilAksi keadaan={keadaan} />
      <KolomIsian name="nama" label={teks.nama} required maxLength={100} autoComplete="off" />
      <KolomIsian
        name="email"
        type="email"
        label={teks.email}
        keterangan={teks.keteranganEmail}
        required
        maxLength={254}
        autoComplete="off"
      />
      <PilihanPeran awal="staf" />
      <button type="submit" disabled={mengirim} className={`${kelasTombol("utama")} self-start`}>
        {teks.buat}
      </button>
    </form>
  );
}
