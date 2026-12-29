import { Ikon } from "@/komponen/ikon/Ikon";
import { JARAK_BAGIAN, JUDUL_BAGIAN, JUDUL_KARTU, WADAH } from "@/komponen/tata-letak/kelas";
import { infoMuseum } from "@/konten/museum";
import { teks } from "@/teks/id";

// Sampul diam tanpa tombol putar: pemutar animasi datang di F3.
export function CuplikanAnimasi() {
  return (
    <section aria-labelledby="judul-cuplikan-animasi" className={`${WADAH} ${JARAK_BAGIAN}`}>
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[640px_minmax(0,1fr)] lg:grid-rows-[1fr_auto_1fr] lg:gap-x-18">
        <h2 id="judul-cuplikan-animasi" className={`${JUDUL_BAGIAN} gulir lg:col-start-2 lg:self-end`}>
          {teks.beranda.cuplikanAnimasi}
        </h2>
        <div
          data-permukaan="gelap"
          className="gulir my-2 flex aspect-video flex-col items-center justify-center gap-2 rounded-foto bg-permukaan p-4 text-center text-kecil text-teks-2 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:my-0 kontras:border-3 kontras:border-teks"
        >
          <Ikon nama="film" className="size-9 shrink-0" />
          {teks.beranda.sampulAnimasi}
        </div>
        <h3 className={`${JUDUL_KARTU} gulir lg:col-start-2`}>{infoMuseum.animasi.judul}</h3>
        <p className="gulir text-teks-2 lg:col-start-2">{infoMuseum.animasi.keterangan}</p>
      </div>
    </section>
  );
}
