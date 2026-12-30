import { KartuCeruk } from "@/komponen/KartuCeruk";
import { JARAK_BAGIAN_BAWAH, JUDUL_BAGIAN, WADAH } from "@/komponen/tata-letak/kelas";
import { infoMuseum } from "@/konten/museum";
import { teks } from "@/teks/id";

// Satu kartu besar untuk pilihan utama kurator, sisanya kecil: hierarki mengikuti isi, bukan kisi seragam.
export function KoleksiUnggulan() {
  const [utama, ...lainnya] = infoMuseum.koleksiUnggulan;
  return (
    <section id="koleksi-unggulan" aria-labelledby="judul-koleksi-unggulan" className={`${WADAH} ${JARAK_BAGIAN_BAWAH}`}>
      <h2 id="judul-koleksi-unggulan" className={JUDUL_BAGIAN}>
        {teks.beranda.koleksiUnggulan}
      </h2>
      <p className="mt-2 text-kecil text-teks-2">{teks.beranda.koleksiUnggulanKeterangan}</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[35rem_minmax(0,1fr)] lg:gap-6">
        {utama && <KartuCeruk nama={utama.nama} ruang={utama.ruang} ukuran="besar" unggulan />}
        <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:content-start lg:gap-6">
          {lainnya.map((k) => (
            <KartuCeruk key={k.slug} nama={k.nama} ruang={k.ruang} ukuran="kecil" />
          ))}
        </div>
      </div>
    </section>
  );
}
