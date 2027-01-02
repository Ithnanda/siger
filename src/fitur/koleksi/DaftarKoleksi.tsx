"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, type MouseEvent } from "react";
import { Ikon } from "@/bersama/ikon/Ikon";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { JUDUL_BAGIAN } from "@/bersama/tata-letak/kelas";
import { teks } from "@/bersama/teks/id";
import { DindingKoleksi } from "./DindingKoleksi";
import { PANJANG_CARI, saringKoleksi, type RingkasKoleksi } from "./saring";
import type { Ruang } from "./skema";

const ALAMAT = "/koleksi";
const alamatRuang = (slug: string) => (slug ? `${ALAMAT}?ruang=${slug}` : ALAMAT);

function SaringanRuang({ ruang, aktif, pilih }: { ruang: readonly Ruang[]; aktif: string; pilih: (slug: string) => void }) {
  // Tautan, bukan tombol: tetap bekerja saat JavaScript belum atau gagal dimuat.
  const tekan = (e: MouseEvent, slug: string) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    pilih(slug);
  };

  return (
    <nav aria-label={teks.koleksi.saringRuang} className="dua-kolom:col-span-2">
      <ul role="list" className="flex flex-wrap gap-2">
        {[{ slug: "", nama: teks.koleksi.semuaRuang }, ...ruang].map((r) => (
          <li key={r.slug}>
            <a
              href={alamatRuang(r.slug)}
              onClick={(e) => tekan(e, r.slug)}
              aria-current={r.slug === aktif ? "true" : undefined}
              className={`inline-flex min-h-12 items-center gap-1.5 rounded-full px-[18px] text-kecil kontras:border-3 kontras:border-teks ${
                r.slug === aktif ? "bg-teks font-semibold text-latar" : "bg-permukaan hover:bg-garis kontras:hover:bg-permukaan"
              }`}
            >
              {r.slug === aktif && <Ikon nama="centang" className="size-[18px] shrink-0" />}
              {r.nama}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// Semua koleksi sudah ada di HTML dari server; penyaringan terjadi di HP supaya tidak menunggu sinyal ruang pamer.
export function DaftarKoleksi({
  koleksi,
  ruang,
  cariAwal,
}: {
  koleksi: readonly RingkasKoleksi[];
  ruang: readonly Ruang[];
  cariAwal: string;
}) {
  const [cari, setCari] = useState(cariAwal);
  const kolomCari = useRef<HTMLInputElement>(null);
  const diminta = useSearchParams().get("ruang");
  const aktif = ruang.find((r) => r.slug === diminta)?.slug ?? "";
  const hasil = saringKoleksi(koleksi, cari, aktif);

  const pilihRuang = (slug: string) => window.history.replaceState(null, "", alamatRuang(slug));
  const hapus = () => {
    setCari("");
    pilihRuang("");
    kolomCari.current?.focus();
  };

  return (
    <>
      <div className="grid gap-5 dua-kolom:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] dua-kolom:items-end dua-kolom:gap-x-16 dua-kolom:gap-y-8">
        <div>
          <h1 className="font-judul text-judul-1 text-balance">{teks.koleksi.judul}</h1>
          <p className="mt-3 text-teks-2">{teks.koleksi.pengantar}</p>
        </div>
        <form action={ALAMAT} role="search" onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2">
          <label htmlFor="cari-koleksi" className="font-semibold">
            {teks.koleksi.cari}
          </label>
          <div className="relative">
            <Ikon nama="cari" className="pointer-events-none absolute top-1/2 left-[18px] size-6 -translate-y-1/2" />
            <input
              ref={kolomCari}
              id="cari-koleksi"
              name="cari"
              type="search"
              autoComplete="off"
              maxLength={PANJANG_CARI}
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              className="min-h-14 w-full rounded-pilihan border-2 border-teks-2 bg-latar pr-4 pl-[54px]"
            />
          </div>
          {aktif && <input type="hidden" name="ruang" value={aktif} />}
        </form>
        <SaringanRuang ruang={ruang} aktif={aktif} pilih={pilihRuang} />
      </div>

      <output className="mt-6 block text-kecil text-teks-2">{teks.koleksi.jumlah(hasil.length)}</output>

      {hasil.length === 0 && (
        <div className="flex flex-col items-start gap-4 pt-12">
          <h2 className={JUDUL_BAGIAN}>{teks.koleksi.kosong}</h2>
          <p className="text-teks-2">{teks.koleksi.kosongSaran}</p>
          <button type="button" onClick={hapus} className={kelasTombol("utama")}>
            {teks.koleksi.hapusPencarian}
          </button>
        </div>
      )}

      {ruang.map((r) => {
        const isi = hasil.filter((k) => k.ruang === r.slug);
        if (isi.length === 0) return null;
        return (
          <section
            key={r.slug}
            aria-labelledby={`ruang-${r.slug}`}
            className="pt-10 dua-kolom:grid dua-kolom:grid-cols-[14rem_minmax(0,1fr)] dua-kolom:gap-x-12 dua-kolom:pt-18"
          >
            <h2 id={`ruang-${r.slug}`} className={`${JUDUL_BAGIAN} mb-4 self-start dua-kolom:sticky dua-kolom:top-8 dua-kolom:mb-0`}>
              {r.nama}
            </h2>
            <DindingKoleksi koleksi={isi} />
          </section>
        );
      })}
    </>
  );
}
