import { Ikon } from "@/bersama/ikon/Ikon";
import { JARAK_BAGIAN, JUDUL_BAGIAN, JUDUL_KARTU, WADAH } from "@/bersama/tata-letak/kelas";
import { infoMuseum } from "@/fitur/museum/isi";
import { teks } from "@/bersama/teks/id";

// Sampul diam tanpa tombol putar: pemutar animasi datang di F3.
export function CuplikanAnimasi() {
  return (
    <section aria-labelledby="judul-cuplikan-animasi" className={`${WADAH} ${JARAK_BAGIAN}`}>
      <div className="flex flex-col gap-4 dua-kolom:grid dua-kolom:grid-cols-[640px_minmax(0,1fr)] dua-kolom:grid-rows-[1fr_auto_1fr] dua-kolom:gap-x-18">
        <h2 id="judul-cuplikan-animasi" className={`${JUDUL_BAGIAN} gulir dua-kolom:col-start-2 dua-kolom:self-end`}>
          {teks.beranda.cuplikanAnimasi}
        </h2>
        <div
          data-permukaan="gelap"
          className="gulir my-2 flex aspect-video flex-col items-center justify-center gap-2 rounded-foto bg-permukaan p-4 text-center text-kecil text-teks-2 dua-kolom:col-start-1 dua-kolom:row-span-3 dua-kolom:row-start-1 dua-kolom:my-0 kontras:border-3 kontras:border-teks"
        >
          <Ikon nama="film" className="size-9 shrink-0" />
          {teks.beranda.sampulAnimasi}
        </div>
        <h3 className={`${JUDUL_KARTU} gulir dua-kolom:col-start-2`}>{infoMuseum.animasi.judul}</h3>
        <p className="gulir text-teks-2 dua-kolom:col-start-2">{infoMuseum.animasi.keterangan}</p>
      </div>
    </section>
  );
}
