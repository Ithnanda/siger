import Link from "next/link";
import { teks } from "@/teks/id";
import { WADAH } from "./kelas";
import { NavUtama } from "./NavUtama";
import { TombolAa } from "./TombolAa";

// Urutan DOM = urutan fokus: tombol Aa, lewati ke isi, logo, nav. Tampilan: logo kiri, nav tengah, Aa kanan.
// Di layar pendek nav turun ke baris kedua selebar kepala halaman (lihat layar-pendek di globals.css).
export function KepalaHalaman() {
  return (
    <header className="border-b border-ornamen bg-latar">
      <div
        className={`${WADAH} relative flex min-h-16 items-center justify-between gap-4 lg:min-h-[4.5rem] layar-pendek:flex-wrap layar-pendek:gap-y-2 layar-pendek:pt-2`}
      >
        <TombolAa className="order-3" />
        <a
          href="#isi"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-20 focus:rounded-tombol focus:bg-latar focus:px-4 focus:py-3 focus:font-semibold"
        >
          {teks.kepala.langsungKeIsi}
        </a>
        <Link href="/" className="order-1 inline-flex min-h-12 items-center font-judul text-2xl">
          {teks.kepala.logo}
        </Link>
        <NavUtama className="lg:order-2 layar-pendek:order-4 layar-pendek:basis-full" />
      </div>
    </header>
  );
}
