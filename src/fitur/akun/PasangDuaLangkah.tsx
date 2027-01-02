"use client";

import { useRouter } from "next/navigation";
import { useActionState, useState } from "react";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { teksDasbor } from "@/bersama/teks/dasbor";
import { mulaiDuaLangkah, type KeadaanPasang } from "./aksi-dua-langkah";
import { FormulirKode } from "./FormulirKode";
import { JUDUL_MASUK } from "./KerangkaMasuk";
import { KolomSandi } from "./KolomSandi";

const teks = teksDasbor.pasang;
const AWAL: KeadaanPasang = { langkah: "sandi", galat: null };
// Jarak kosong di sekeliling QR, dalam kotak, sesuai standar QR.
const TEPI = 4;

export function PasangDuaLangkah() {
  const [keadaan, mulai, mengirim] = useActionState(mulaiDuaLangkah, AWAL);
  const [terpasang, setTerpasang] = useState(false);

  if (keadaan.langkah === "sandi") {
    return (
      <>
        <h1 className={JUDUL_MASUK}>{teks.judul}</h1>
        <p>{teks.pengantar}</p>
        <form action={mulai} className="flex flex-col gap-5">
          <KolomSandi label={teks.sandi} galat={keadaan.galat} autoComplete="current-password" />
          <button type="submit" disabled={mengirim} className={kelasTombol("utama", { penuh: true })}>
            {teks.mulai}
          </button>
        </form>
      </>
    );
  }
  if (terpasang) return <KodeCadangan kode={keadaan.kodeCadangan} />;
  return <Pindai {...keadaan} onBerhasil={() => setTerpasang(true)} />;
}

type PropPindai = Extract<KeadaanPasang, { langkah: "pindai" }> & { onBerhasil: () => void };

function Pindai({ qr, rahasia, onBerhasil }: PropPindai) {
  const sisi = qr.lebar + TEPI * 2;
  return (
    <>
      <h1 className={JUDUL_MASUK}>{teks.pindai}</h1>
      <p>{teks.caraPindai}</p>
      <svg
        role="img"
        aria-label={teks.altQr}
        viewBox={`${-TEPI} ${-TEPI} ${sisi} ${sisi}`}
        shapeRendering="crispEdges"
        className="w-full max-w-[15rem] self-center rounded-pilihan bg-[#ffffff] text-[#000000]"
      >
        <path d={qr.jalur} fill="currentColor" />
      </svg>
      <div>
        <p className="font-semibold">{teks.manual}</p>
        <code className="mt-1 block font-isi break-all select-all">{rahasia}</code>
      </div>
      <FormulirKode labelKirim={teks.periksa} onBerhasil={onBerhasil} />
    </>
  );
}

function KodeCadangan({ kode }: { kode: string[] }) {
  const router = useRouter();
  const [disimpan, setDisimpan] = useState(false);
  return (
    <>
      <h1 className={JUDUL_MASUK}>{teks.cadangan}</h1>
      <p>{teks.caraCadangan}</p>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,10rem),1fr))] gap-x-6 gap-y-2 rounded-blok bg-permukaan p-[20px] kontras:border kontras:border-teks">
        {kode.map((satu) => (
          <li key={satu} className="font-semibold">
            {satu}
          </li>
        ))}
      </ul>
      <label className="flex min-h-11 items-center gap-3">
        <input
          type="checkbox"
          checked={disimpan}
          onChange={(e) => setDisimpan(e.target.checked)}
          className="size-6 shrink-0 accent-teks"
        />
        {teks.sudahSimpan}
      </label>
      <button
        type="button"
        disabled={!disimpan}
        onClick={() => router.replace("/admin")}
        className={`${kelasTombol("utama", { penuh: true })} disabled:bg-permukaan disabled:text-teks-2`}
      >
        {teks.selesai}
      </button>
    </>
  );
}
