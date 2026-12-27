import type { Metadata } from "next";
import { InfoKunjungan } from "@/komponen/InfoKunjungan";
import { Ceruk } from "@/komponen/KartuCeruk";
import { GarisBerlian } from "@/komponen/motif/GarisBerlian";
import { PembukaBeratap } from "@/komponen/PembukaBeratap";
import { JARAK_BAGIAN, JUDUL_BAGIAN, JUDUL_KARTU, WADAH } from "@/komponen/tata-letak/kelas";
import { infoMuseum } from "@/konten/museum";
import { teks } from "@/teks/id";

export const metadata: Metadata = {
  title: "Tentang Museum Lampung, SIGER",
};

// Judul di kolom kiri 25rem mulai 1024 px, isi di kanan (mockup Web-03).
const DUA_KOLOM = "lg:grid lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-x-16";

function Kisah() {
  return (
    <section aria-labelledby="judul-kisah" className={`${WADAH} ${JARAK_BAGIAN} ${DUA_KOLOM}`}>
      <Ceruk label={teks.museum.fotoGedung} className="mb-6 h-[13.5rem] px-8 lg:hidden" />
      <h2 id="judul-kisah" className={JUDUL_BAGIAN}>
        {teks.museum.kisah}
      </h2>
      <div className="mt-4 flex flex-col gap-4 lg:mt-0">
        {infoMuseum.kisah.map((paragraf) => (
          <p key={paragraf} className="max-w-cerita">
            {paragraf}
          </p>
        ))}
        <GarisBerlian className="mt-4 max-w-cerita" />
      </div>
    </section>
  );
}

function RuangPamer() {
  return (
    <section aria-labelledby="judul-ruang-pamer-museum" className={`${WADAH} pb-12 sm:pb-16 lg:pb-24 ${DUA_KOLOM}`}>
      <div>
        <h2 id="judul-ruang-pamer-museum" className={JUDUL_BAGIAN}>
          {teks.museum.ruangPamer}
        </h2>
        <p className="mt-2 text-kecil text-teks-2">{teks.museum.ruangPamerKeterangan}</p>
      </div>
      {/* Belum berupa tautan: daftar koleksi per ruang datang di F4. */}
      <ul role="list" className="mt-6 border-t border-ornamen lg:mt-0">
        {infoMuseum.ruangPamer.map((ruang, i) => (
          <li key={`${ruang.nama}-${i}`} className="flex flex-col gap-1 border-b border-ornamen py-5">
            <span className={JUDUL_KARTU}>{ruang.nama}</span>
            <span className="text-kecil text-teks-2">{ruang.tema}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RencanaDanAkses() {
  return (
    <div className={`${WADAH} pb-12 sm:pb-16 lg:pb-24 grid gap-12 lg:grid-cols-[minmax(0,1fr)_32.5rem] lg:items-start lg:gap-20`}>
      <section aria-labelledby="judul-rencanakan" className="flex flex-col gap-2">
        <h2 id="judul-rencanakan" className={JUDUL_BAGIAN}>
          {teks.museum.rencanakan}
        </h2>
        <InfoKunjungan />
      </section>
      <section aria-labelledby="judul-akses" className="flex flex-col gap-4 rounded-petak bg-sorot p-6 text-sorot-teks lg:p-8">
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
    <main id="isi">
      <PembukaBeratap
        idJudul="judul-museum"
        lebarSamping="35rem"
        samping={<Ceruk label={teks.museum.fotoGedung} className="h-[22.5rem] px-12" />}
      >
        <h1 id="judul-museum" className="font-judul text-judul-1 [overflow-wrap:break-word]">
          {teks.museum.judul}
        </h1>
        <p className="max-w-[600px] text-teks-2">{infoMuseum.pengantarTentang}</p>
      </PembukaBeratap>
      <Kisah />
      <RuangPamer />
      <RencanaDanAkses />
    </main>
  );
}
