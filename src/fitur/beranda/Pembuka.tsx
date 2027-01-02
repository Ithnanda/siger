import Link from "next/link";
import { FotoPembuka } from "@/fitur/beranda/FotoPembuka";
import { Ikon } from "@/bersama/ikon/Ikon";
import { SAPAAN, WADAH } from "@/bersama/tata-letak/kelas";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { infoMuseum } from "@/fitur/museum/isi";
import { teks } from "@/bersama/teks/id";

// Satu-satunya tombol utama di Beranda. Teks lebih dulu, supaya terbaca sebelum foto selesai dimuat.
export function Pembuka() {
  return (
    <section
      aria-labelledby="judul-beranda"
      className={`${WADAH} pt-6 dua-kolom:grid dua-kolom:grid-cols-[minmax(0,1fr)_480px] dua-kolom:items-center dua-kolom:gap-24 dua-kolom:pt-14`}
    >
      <div className="flex flex-col gap-4 dua-kolom:gap-5">
        <p className={`${SAPAAN} masuk jeda-0`}>{infoMuseum.sapaan}</p>
        <h1 id="judul-beranda" className="masuk jeda-1 font-judul text-judul-1 text-balance">
          {teks.beranda.judul}
        </h1>
        <p className="masuk jeda-2 max-w-[34ch] text-teks-2">{infoMuseum.pengantarBeranda}</p>
        <div className="masuk jeda-3 mt-2 flex flex-wrap gap-3">
          {/* Panah ke bawah: tombol ini menggulir halaman, bukan membuka halaman lain. */}
          <a href="#koleksi-unggulan" className={kelasTombol("utama")}>
            {teks.beranda.keKoleksiUnggulan}
            <Ikon nama="panahBawah" className="size-5 shrink-0" />
          </a>
          {/* Pembungkus karena kelas tombol sudah memakai inline-flex, yang mengalahkan hidden. */}
          <div className="hidden dua-kolom:block">
            <Link href="/museum" className={kelasTombol("kedua")}>
              {teks.beranda.keTentangMuseum}
            </Link>
          </div>
        </div>
      </div>
      <FotoPembuka className="masuk jeda-4 mt-10 dua-kolom:mt-0" />
    </section>
  );
}
