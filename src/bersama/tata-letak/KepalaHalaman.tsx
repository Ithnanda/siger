import Link from "next/link";
import { Logo } from "@/bersama/komponen/Logo";
import { teks } from "@/bersama/teks/id";
import { WADAH } from "./kelas";
import { NavUtama } from "./NavUtama";
import { TombolAa } from "@/fitur/tampilan/TombolAa";

// Urutan DOM = urutan fokus: tombol Aa, lewati ke isi, logo, nav. Tampilan: logo kiri, nav tengah, Aa kanan.
// Di layar pendek nav turun ke baris kedua selebar kepala halaman (lihat layar-pendek di globals.css).
export function KepalaHalaman() {
  return (
    <header>
      <div
        className={`${WADAH} relative flex min-h-16 items-center justify-between gap-4 py-2 lg:min-h-20 layar-pendek:flex-wrap layar-pendek:gap-y-2`}
      >
        <TombolAa className="order-3" />
        <a
          href="#isi"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-20 focus:rounded-full focus:bg-latar focus:px-4 focus:py-3 focus:font-semibold"
        >
          {teks.kepala.langsungKeIsi}
        </a>
        <Link href="/" className="ungkap order-1 inline-flex min-h-12 min-w-0 items-center">
          <Logo jenis="kata" className="h-auto w-[8.5rem] lg:w-[10.7rem]" />
        </Link>
        <NavUtama className="lg:order-2 layar-pendek:order-4 layar-pendek:basis-full" />
      </div>
    </header>
  );
}
