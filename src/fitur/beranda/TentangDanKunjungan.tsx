import Link from "next/link";
import { Ikon } from "@/bersama/ikon/Ikon";
import { InfoKunjungan } from "@/fitur/museum/InfoKunjungan";
import { JARAK_BAGIAN, JUDUL_BAGIAN, WADAH } from "@/bersama/tata-letak/kelas";
import { infoMuseum } from "@/fitur/museum/isi";
import { teks } from "@/bersama/teks/id";

export function TentangDanKunjungan() {
  return (
    <div className={`${WADAH} ${JARAK_BAGIAN} grid gap-16 dua-kolom:grid-cols-2 dua-kolom:gap-24`}>
      <section aria-labelledby="judul-tentang" className="gulir flex flex-col items-start gap-4">
        <h2 id="judul-tentang" className={JUDUL_BAGIAN}>
          {teks.beranda.tentang}
        </h2>
        <p className="max-w-[46ch]">{infoMuseum.ringkasanTentang}</p>
        <Link
          href="/museum"
          className="group inline-flex min-h-12 items-center gap-2 font-semibold underline decoration-aksen-teks decoration-2 underline-offset-[0.3em]"
        >
          {teks.beranda.bacaTentang}
          <Ikon nama="panahKanan" className="size-5 shrink-0 transition-[translate] duration-200 ease-mudah group-hover:translate-x-1" />
        </Link>
      </section>
      <section aria-labelledby="judul-sebelum-berangkat" className="gulir flex flex-col gap-6">
        <h2 id="judul-sebelum-berangkat" className={JUDUL_BAGIAN}>
          {teks.beranda.sebelumBerangkat}
        </h2>
        <InfoKunjungan />
      </section>
    </div>
  );
}
