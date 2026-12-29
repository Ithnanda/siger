import type { Metadata } from "next";
import { Ikon } from "@/komponen/ikon/Ikon";
import { InfoKunjungan } from "@/komponen/InfoKunjungan";
import { TempatFoto } from "@/komponen/TempatFoto";
import { IsiHalaman } from "@/komponen/tata-letak/IsiHalaman";
import { JARAK_BAGIAN, JUDUL_BAGIAN, JUDUL_KARTU, SAPAAN, WADAH } from "@/komponen/tata-letak/kelas";
import { infoMuseum } from "@/konten/museum";
import { teks } from "@/teks/id";

export const metadata: Metadata = {
  title: "Tentang Museum Lampung, SIGER",
};

// Judul di kolom kiri mulai 1024 px, isi di kanan. Lebar kolom dalam px: di huruf 200% hanya teks yang membesar.
const DUA_KOLOM = "lg:grid lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-x-16";

function Pembuka() {
  return (
    <section aria-labelledby="judul-museum" className={`${WADAH} flex flex-col gap-4 pt-6 lg:gap-5 lg:pt-14`}>
      <h1 id="judul-museum" className="font-judul text-judul-1 text-balance">
        <span className={`${SAPAAN} masuk jeda-0 mb-3 block font-isi text-isi lg:mb-4`}>{teks.museum.sapaan} </span>
        <span className="masuk jeda-1 block">{teks.museum.judul}</span>
      </h1>
      <p className="masuk jeda-2 max-w-[46ch] text-teks-2">{infoMuseum.pengantarTentang}</p>
      <TempatFoto label={teks.museum.fotoGedung} className="masuk jeda-3 mt-4 aspect-video lg:mt-8 lg:aspect-[21/9]" />
    </section>
  );
}

function Kisah() {
  return (
    <section aria-labelledby="judul-kisah" className={`${WADAH} ${JARAK_BAGIAN} ${DUA_KOLOM}`}>
      <h2 id="judul-kisah" className={`${JUDUL_BAGIAN} gulir`}>
        {teks.museum.kisah}
      </h2>
      <div className="mt-4 flex flex-col gap-4 lg:mt-0">
        {infoMuseum.kisah.map((paragraf) => (
          <p key={paragraf} className="gulir max-w-cerita">
            {paragraf}
          </p>
        ))}
      </div>
    </section>
  );
}

function RuangPamer() {
  return (
    <section aria-labelledby="judul-ruang-pamer-museum" className={`${WADAH} ${JARAK_BAGIAN} ${DUA_KOLOM}`}>
      <div className="gulir">
        <h2 id="judul-ruang-pamer-museum" className={JUDUL_BAGIAN}>
          {teks.museum.ruangPamer}
        </h2>
        <p className="mt-2 text-kecil text-teks-2">{teks.museum.ruangPamerKeterangan}</p>
      </div>
      {/* Belum berupa tautan: daftar koleksi per ruang datang di F4. role="list": Safari menghapus makna daftar
          bila list-style none; nomornya hiasan karena urutan sudah dibacakan dari <ol>. */}
      <ol role="list" className="mt-7 grid gap-x-10 gap-y-7 lg:mt-0 lg:grid-cols-2">
        {infoMuseum.ruangPamer.map((ruang, i) => (
          <li key={`${ruang.nama}-${i}`} className="gulir flex items-baseline gap-4">
            <span aria-hidden="true" className="shrink-0 font-judul text-[2.25rem] leading-none text-aksen-teks">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex min-w-0 flex-col gap-1">
              <span className={JUDUL_KARTU}>{ruang.nama}</span>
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
    <div className={`${WADAH} ${JARAK_BAGIAN} grid gap-16 lg:grid-cols-2 lg:items-start lg:gap-24`}>
      <section aria-labelledby="judul-rencanakan" className="gulir flex flex-col gap-6">
        <h2 id="judul-rencanakan" className={JUDUL_BAGIAN}>
          {teks.museum.rencanakan}
        </h2>
        <InfoKunjungan />
      </section>
      <section
        aria-labelledby="judul-akses"
        className="gulir flex flex-col gap-4 rounded-blok bg-sorot px-[20px] py-6 text-sorot-teks lg:p-10 kontras:border-3 kontras:border-teks"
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
