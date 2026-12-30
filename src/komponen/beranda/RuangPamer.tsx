import { Ikon } from "@/komponen/ikon/Ikon";
import { JARAK_BAGIAN, JUDUL_KARTU, WADAH } from "@/komponen/tata-letak/kelas";
import { TombolPasang } from "@/komponen/tata-letak/TombolPasang";
import { teks } from "@/teks/id";

// Dua langkah saja karena memang hanya dua: pindai, lalu pilih.
export function RuangPamer() {
  return (
    <section aria-labelledby="judul-ruang-pamer" className={`${WADAH} ${JARAK_BAGIAN}`}>
      <div className="gulir flex flex-col gap-6 rounded-blok bg-permukaan px-[20px] py-6 dua-kolom:grid dua-kolom:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] dua-kolom:items-center dua-kolom:gap-12 dua-kolom:px-12 dua-kolom:py-10 kontras:border-3 kontras:border-teks">
        <div className="flex flex-wrap items-start gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sorot text-sorot-teks">
            <Ikon nama="qr" className="size-7" />
          </span>
          {/* basis 11rem: di huruf besar teks turun ke bawah ikon, bukan menyempit sampai beberapa huruf per baris. */}
          <div className="flex min-w-0 grow basis-[11rem] flex-col gap-1">
            <h2 id="judul-ruang-pamer" className={JUDUL_KARTU}>
              {teks.beranda.ruangPamer}
            </h2>
            <p className="text-kecil text-teks-2">{teks.beranda.tanpaAplikasi}</p>
          </div>
        </div>
        {/* Nomor bawaan <ol> (bukan list-style: none) supaya Safari dan VoiceOver tetap membacanya sebagai daftar. */}
        <ol className="flex list-decimal flex-col gap-3 pl-8 marker:font-judul marker:text-[1.4em] marker:text-aksen-teks dua-kolom:flex-row dua-kolom:gap-14">
          {teks.beranda.langkahQr.map((langkah) => (
            <li key={langkah} className="pl-[8px] dua-kolom:flex-1">
              {langkah}
            </li>
          ))}
        </ol>
        <div className="empty:hidden dua-kolom:hidden">
          <TombolPasang />
        </div>
      </div>
    </section>
  );
}
