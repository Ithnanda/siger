import Link from "next/link";
import { FotoPembuka } from "@/komponen/FotoPembuka";
import { Ikon } from "@/komponen/ikon/Ikon";
import { SAPAAN, WADAH } from "@/komponen/tata-letak/kelas";
import { kelasTombol } from "@/komponen/tombol";
import { infoMuseum } from "@/konten/museum";
import { teks } from "@/teks/id";

// Satu-satunya tombol utama di Beranda. Teks lebih dulu, supaya terbaca sebelum foto selesai dimuat.
export function Pembuka() {
  return (
    <section
      aria-labelledby="judul-beranda"
      className={`${WADAH} pt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_480px] lg:items-center lg:gap-24 lg:pt-14`}
    >
      <div className="flex flex-col gap-4 lg:gap-5">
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
          <div className="hidden lg:block">
            <Link href="/museum" className={kelasTombol("kedua")}>
              {teks.beranda.keTentangMuseum}
            </Link>
          </div>
        </div>
      </div>
      <FotoPembuka className="masuk jeda-4 mt-10 lg:mt-0" />
    </section>
  );
}
