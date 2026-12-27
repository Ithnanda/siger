import { JARAK_BAGIAN, JUDUL_BAGIAN, JUDUL_KARTU, WADAH } from "@/komponen/tata-letak/kelas";
import { infoMuseum } from "@/konten/museum";
import { teks } from "@/teks/id";

// Poster diam tanpa tombol putar: pemutar animasi datang di F3. Poster selalu gelap (dokumen 06).
export function CuplikanAnimasi() {
  return (
    <section aria-labelledby="judul-cuplikan-animasi" className={`bg-permukaan ${JARAK_BAGIAN}`}>
      <div className={`${WADAH} flex flex-col gap-4 lg:grid lg:grid-cols-[40rem_minmax(0,1fr)] lg:grid-rows-[1fr_auto_1fr] lg:gap-x-12 lg:gap-y-3`}>
        <h2 id="judul-cuplikan-animasi" className={`${JUDUL_BAGIAN} lg:col-start-2 lg:self-end`}>
          {teks.beranda.cuplikanAnimasi}
        </h2>
        <div className="flex aspect-video items-center justify-center rounded-petak bg-tinta p-4 text-center text-kecil text-gading lg:col-start-1 lg:row-span-3 lg:row-start-1">
          {teks.beranda.sampulAnimasi}
        </div>
        <h3 className={`${JUDUL_KARTU} lg:col-start-2`}>{infoMuseum.animasi.judul}</h3>
        <p className="text-teks-2 lg:col-start-2 lg:self-start">{infoMuseum.animasi.keterangan}</p>
      </div>
    </section>
  );
}
