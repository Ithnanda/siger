import type { ReactNode } from "react";
import { Ikon } from "@/komponen/ikon/Ikon";
import { JARAK_BAGIAN, JUDUL_BAGIAN, JUDUL_KARTU, WADAH } from "@/komponen/tata-letak/kelas";
import { teks } from "@/teks/id";

// Kartu QR: dua langkah saja karena memang hanya dua (pindai, pilih). Di HP judulnya h2, di web h3.
function KartuQr({ judul, Judul, id, tambahan }: { judul: string; Judul: "h2" | "h3"; id: string; tambahan?: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 rounded-petak bg-permukaan px-[20px] py-5 lg:p-6">
      <div className="flex flex-wrap items-start gap-4">
        <span className="flex size-16 shrink-0 items-center justify-center rounded-tombol border-2 border-teks">
          <Ikon nama="qr" className="size-8" />
        </span>
        {/* basis 11rem: di huruf besar teks turun ke bawah ikon, bukan menyempit sampai beberapa huruf per baris. */}
        <div className="flex min-w-0 grow basis-[11rem] flex-col gap-1">
          <Judul id={id} className={JUDUL_KARTU}>
            {judul}
          </Judul>
          <p className="text-kecil text-teks-2">{teks.beranda.tanpaAplikasi}</p>
        </div>
      </div>
      {/* Nomor bawaan <ol> (bukan list-style: none) supaya Safari dan VoiceOver tetap membacanya sebagai daftar. */}
      <ol className="flex list-decimal flex-col gap-3 pl-8 marker:font-judul marker:text-judul-3 marker:text-aksen-teks">
        {teks.beranda.langkahQr.map((langkah) => (
          <li key={langkah} className="pl-[8px]">
            {langkah}
          </li>
        ))}
      </ol>
      {tambahan}
    </div>
  );
}

export function PintuMasuk({ tambahanHp }: { tambahanHp?: ReactNode }) {
  return (
    <>
      <section aria-labelledby="judul-ruang-pamer" className={`${WADAH} ${JARAK_BAGIAN} lg:hidden`}>
        <KartuQr judul={teks.beranda.diRuangPamerHp} Judul="h2" id="judul-ruang-pamer" tambahan={tambahanHp} />
      </section>

      <section aria-labelledby="judul-dua-pintu" className={`${WADAH} ${JARAK_BAGIAN} hidden lg:block`}>
        <h2 id="judul-dua-pintu" className={JUDUL_BAGIAN}>
          {teks.beranda.duaPintu}
        </h2>
        <p className="mt-2 max-w-[600px] text-teks-2">{teks.beranda.duaPintuKeterangan}</p>
        <div className="mt-8 grid grid-cols-2 items-start gap-6">
          <KartuQr judul={teks.beranda.diRuangPamerWeb} Judul="h3" id="judul-di-ruang-pamer" />
          <div className="flex flex-col gap-4 rounded-petak border-2 border-ornamen p-6">
            <h3 className={JUDUL_KARTU}>{teks.beranda.dariRumah}</h3>
            <p>{teks.beranda.dariRumahPengantar}</p>
            {/* role="list": Safari menghapus makna daftar bila list-style none; penandanya belah ketupat hiasan. */}
            <ul role="list" className="flex flex-col gap-3">
              {teks.beranda.dariRumahButir.map((butir) => (
                <li key={butir} className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="size-2 shrink-0 -translate-y-0.5 rotate-45 bg-teks" />
                  <span>{butir}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
