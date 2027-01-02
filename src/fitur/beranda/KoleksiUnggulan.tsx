import { JARAK_BAGIAN, JUDUL_BAGIAN, WADAH } from "@/bersama/tata-letak/kelas";
import { teks } from "@/bersama/teks/id";
import { CatatanDemo } from "@/fitur/koleksi/CatatanDemo";
import { ambilUnggulan } from "@/fitur/koleksi/sumber";
import { KartuUnggulan } from "./KartuUnggulan";

// Satu kartu besar untuk pilihan utama kurator, sisanya kecil: hierarki mengikuti isi, bukan kisi seragam.
export async function KoleksiUnggulan() {
  const unggulan = await ambilUnggulan();
  return (
    <section id="koleksi-unggulan" aria-labelledby="judul-koleksi-unggulan" className={`${WADAH} ${JARAK_BAGIAN}`}>
      <h2 id="judul-koleksi-unggulan" className={`${JUDUL_BAGIAN} gulir`}>
        {teks.beranda.koleksiUnggulan}
      </h2>
      <p className="gulir mt-2 text-teks-2">{teks.beranda.koleksiUnggulanKeterangan}</p>
      <div className="mt-7 grid grid-cols-2 gap-x-3.5 gap-y-7 huruf-besar:grid-cols-1 dua-kolom:mt-10 dua-kolom:grid-cols-[1.25fr_1fr_1fr] dua-kolom:gap-x-7 dua-kolom:gap-y-10">
        {unggulan.map((k, i) => (
          <KartuUnggulan key={k.slug} koleksi={k} utama={i === 0} />
        ))}
      </div>
      {unggulan.some((k) => k.contoh) && <CatatanDemo className="mt-7" />}
    </section>
  );
}
