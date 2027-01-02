import { ViewTransition } from "react";
import { Foto } from "@/bersama/foto/Foto";
import { teks } from "@/bersama/teks/id";
import { bentukFoto } from "./DindingKoleksi";
import type { KoleksiBeruang } from "./sumber";

const BENTUK = {
  lebar: "aspect-[4/3] w-full",
  persegi: "aspect-square w-full dua-kolom:max-w-[576px]",
  tegak: "aspect-[3/4] w-full dua-kolom:max-w-[480px]",
} as const;

// Selalu gelap seperti lemari pajang. Nama ditulis lebih dulu supaya terbaca sebelum fotonya termuat.
export function EtalaseKoleksi({ koleksi }: { koleksi: KoleksiBeruang }) {
  const { foto } = koleksi;
  return (
    <div
      data-permukaan="gelap"
      className="mx-2 grid gap-5 rounded-[24px] bg-permukaan px-4 pt-6 pb-5 text-teks lg:mx-[max(24px,calc((100%-82rem)/2))] dua-kolom:min-h-[640px] dua-kolom:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] dua-kolom:gap-14 dua-kolom:rounded-[32px] dua-kolom:p-8 dua-kolom:pl-14 kontras:border-3 kontras:border-teks"
    >
      <div className="flex flex-col gap-2 px-1 dua-kolom:gap-4 dua-kolom:self-end dua-kolom:px-0 dua-kolom:pb-7">
        <p className="font-semibold text-aksen-teks">{teks.koleksi.ruang(koleksi.ruang.nama)}</p>
        <h1 className="font-judul text-[clamp(3rem,2rem+4.4vw,5.75rem)] leading-none text-balance huruf-besar:text-judul-2">
          {koleksi.nama}
        </h1>
      </div>
      <figure className="w-full dua-kolom:flex dua-kolom:flex-col dua-kolom:items-end dua-kolom:justify-center">
        <ViewTransition name={`foto-${koleksi.slug}`} share="foto-koleksi" default="none">
          <div className="flex w-full justify-end">
            <Foto
              foto={foto}
              label={teks.koleksi.fotoMenunggu}
              latar="etalase"
              sizes="(min-width: 64rem) 44rem, calc(100vw - 48px)"
              utama
              className={BENTUK[bentukFoto(foto)]}
            />
          </div>
        </ViewTransition>
        {(koleksi.contoh || foto) && (
          <figcaption className="mt-3 w-full px-1 text-kecil text-teks-2 dua-kolom:text-right">
            {koleksi.contoh && <span>{teks.koleksi.contohDemo} </span>}
            {foto?.kredit}
          </figcaption>
        )}
      </figure>
    </div>
  );
}
