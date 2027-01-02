import { JUDUL_KARTU } from "@/bersama/tata-letak/kelas";
import { teks } from "@/bersama/teks/id";
import { TempatFoto } from "@/bersama/komponen/TempatFoto";

// Belum berupa tautan: halaman koleksi datang di F4.
export function KartuKoleksi({ nama, ruang, utama = false }: { nama: string; ruang: string; utama?: boolean }) {
  return (
    <article
      className={`gulir flex min-w-0 flex-col gap-1 ${utama ? "col-span-2 huruf-besar:col-span-1 dua-kolom:col-span-1 dua-kolom:row-span-2" : ""}`}
    >
      <TempatFoto
        label={utama ? teks.kartuKoleksi.fotoBesar : teks.kartuKoleksi.fotoKecil}
        className={`mb-2 ${utama ? "aspect-[4/3] dua-kolom:aspect-auto dua-kolom:grow" : "aspect-[3/4] dua-kolom:aspect-[4/3]"}`}
      />
      {utama && (
        <p className="mb-1 self-start rounded-full bg-sorot px-3 text-kecil font-semibold text-sorot-teks kontras:border-2 kontras:border-teks">
          {teks.kartuKoleksi.unggulan}
        </p>
      )}
      <h3 className={JUDUL_KARTU}>{nama}</h3>
      <p className="text-kecil text-teks-2">{ruang}</p>
    </article>
  );
}
