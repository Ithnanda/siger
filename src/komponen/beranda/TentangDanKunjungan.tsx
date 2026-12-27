import Link from "next/link";
import { InfoKunjungan } from "@/komponen/InfoKunjungan";
import { Ceruk } from "@/komponen/KartuCeruk";
import { JARAK_BAGIAN, JUDUL_BAGIAN, WADAH } from "@/komponen/tata-letak/kelas";
import { kelasTombol } from "@/komponen/tombol";
import { infoMuseum } from "@/konten/museum";
import { teks } from "@/teks/id";

export function TentangDanKunjungan() {
  return (
    <div className={`${WADAH} ${JARAK_BAGIAN} grid gap-12 lg:grid-cols-[minmax(0,1fr)_30rem] lg:gap-16`}>
      <section aria-labelledby="judul-tentang" className="flex flex-col gap-6">
        <h2 id="judul-tentang" className={JUDUL_BAGIAN}>
          {teks.beranda.tentang}
        </h2>
        <Ceruk label={teks.beranda.fotoGedung} className="h-[13.5rem] px-8 lg:h-[20rem]" />
        <p className="max-w-cerita">{infoMuseum.ringkasanTentang}</p>
        <Link href="/museum" className={`${kelasTombol("kedua")} self-start`}>
          {teks.beranda.bacaTentang}
        </Link>
      </section>
      <section aria-labelledby="judul-sebelum-berangkat" className="flex flex-col gap-2">
        <h2 id="judul-sebelum-berangkat" className={JUDUL_BAGIAN}>
          {teks.beranda.sebelumBerangkat}
        </h2>
        <InfoKunjungan />
      </section>
    </div>
  );
}
