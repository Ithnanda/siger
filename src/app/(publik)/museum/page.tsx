import type { Metadata } from "next";
import Link from "next/link";
import { Ikon } from "@/bersama/ikon/Ikon";
import { InfoKunjungan } from "@/fitur/museum/InfoKunjungan";
import { TempatFoto } from "@/bersama/foto/TempatFoto";
import { IsiHalaman } from "@/bersama/tata-letak/IsiHalaman";
import { JARAK_BAGIAN, JUDUL_BAGIAN, JUDUL_KARTU, SAPAAN, WADAH } from "@/bersama/tata-letak/kelas";
import { CatatanDemo } from "@/fitur/koleksi/CatatanDemo";
import { ambilSemuaKoleksi, ambilSemuaRuang } from "@/fitur/koleksi/sumber";
import { infoMuseum } from "@/fitur/museum/isi";
import { teks } from "@/bersama/teks/id";

export const metadata: Metadata = {
  title: "Tentang Museum Lampung, SIGER",
};

// Judul di kolom kiri mulai 1024 px, isi di kanan. Lebar kolom dalam px: di huruf 200% hanya teks yang membesar.
const DUA_KOLOM = "dua-kolom:grid dua-kolom:grid-cols-[400px_minmax(0,1fr)] dua-kolom:gap-x-16";

function Pembuka() {
  return (
    <section aria-labelledby="judul-museum" className={`${WADAH} flex flex-col gap-4 pt-6 dua-kolom:gap-5 dua-kolom:pt-14`}>
      <h1 id="judul-museum" className="font-judul text-judul-1 text-balance">
        <span className={`${SAPAAN} masuk jeda-0 mb-3 block font-isi text-isi dua-kolom:mb-4`}>{teks.museum.sapaan} </span>
        <span className="masuk jeda-1 block">{teks.museum.judul}</span>
      </h1>
      <p className="masuk jeda-2 max-w-[46ch] text-teks-2">{infoMuseum.pengantarTentang}</p>
      <TempatFoto label={teks.museum.fotoGedung} className="masuk jeda-3 mt-4 aspect-video dua-kolom:mt-8 dua-kolom:aspect-[21/9]" />
    </section>
  );
}

function Kisah() {
  return (
    <section aria-labelledby="judul-kisah" className={`${WADAH} ${JARAK_BAGIAN} ${DUA_KOLOM}`}>
      <h2 id="judul-kisah" className={`${JUDUL_BAGIAN} gulir`}>
        {teks.museum.kisah}
      </h2>
      <div className="mt-4 flex flex-col gap-4 dua-kolom:mt-0">
        {infoMuseum.kisah.map((paragraf) => (
          <p key={paragraf} className="gulir max-w-cerita">
            {paragraf}
          </p>
        ))}
      </div>
    </section>
  );
}

async function RuangPamer() {
  const [semuaRuang, koleksi] = await Promise.all([ambilSemuaRuang(), ambilSemuaKoleksi()]);
  return (
    <section aria-labelledby="judul-ruang-pamer-museum" className={`${WADAH} ${JARAK_BAGIAN} ${DUA_KOLOM}`}>
      <div className="gulir">
        <h2 id="judul-ruang-pamer-museum" className={JUDUL_BAGIAN}>
          {teks.museum.ruangPamer}
        </h2>
        <p className="mt-2 text-kecil text-teks-2">{teks.museum.ruangPamerKeterangan}</p>
        {koleksi.some((k) => k.contoh) && <CatatanDemo className="mt-2" />}
      </div>
      {/* role="list": Safari menghapus makna daftar
          bila list-style none; nomornya hiasan karena urutan sudah dibacakan dari <ol>. */}
      <ol role="list" className="mt-7 grid gap-x-10 gap-y-7 dua-kolom:mt-0 dua-kolom:grid-cols-[repeat(auto-fill,minmax(min(100%,max(13.5rem,40%)),1fr))]">
        {semuaRuang.map((ruang, i) => (
          <li key={ruang.slug} className="gulir flex items-baseline gap-4">
            <span aria-hidden="true" className="shrink-0 font-judul text-[2.25rem] leading-none text-aksen-teks">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex min-w-0 flex-col gap-1">
              <Link
                href={`/koleksi?ruang=${ruang.slug}`}
                className={`${JUDUL_KARTU} inline-flex min-h-11 items-center self-start underline decoration-aksen-teks decoration-2 underline-offset-[0.3em]`}
              >
                {ruang.nama}
              </Link>
              <span className="text-kecil text-teks-2">{ruang.tema}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function RencanaDanAkses() {
  return (
    <div className={`${WADAH} ${JARAK_BAGIAN} grid gap-16 dua-kolom:grid-cols-2 dua-kolom:items-start dua-kolom:gap-24`}>
      <section aria-labelledby="judul-rencanakan" className="gulir flex flex-col gap-6">
        <h2 id="judul-rencanakan" className={JUDUL_BAGIAN}>
          {teks.museum.rencanakan}
        </h2>
        <InfoKunjungan />
      </section>
      <section
        aria-labelledby="judul-akses"
        className="gulir flex flex-col gap-4 rounded-blok bg-sorot px-[20px] py-6 text-sorot-teks dua-kolom:p-10 kontras:border-3 kontras:border-teks"
      >
        <Ikon nama="akses" className="size-10" />
        <h2 id="judul-akses" className={JUDUL_KARTU}>
          {teks.museum.akses}
        </h2>
        <p>{infoMuseum.fasilitasAkses}</p>
        <p className="text-kecil">{teks.museum.aksesTombolAa}</p>
      </section>
    </div>
  );
}

export default function TentangMuseum() {
  return (
    <IsiHalaman>
      <Pembuka />
      <Kisah />
      <RuangPamer />
      <RencanaDanAkses />
    </IsiHalaman>
  );
}
