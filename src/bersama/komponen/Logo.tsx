import { GAMBAR } from "@/bersama/aset/gambar";
import { teks } from "@/bersama/teks/id";
import { propGambar } from "./propGambar";

const UKURAN = { kata: "(min-width: 64rem) 171px, 137px", penuh: "(min-width: 64rem) 240px, 200px" };

// Logo resmi. `kata` mengikuti tema: tulisan cokelat di latar terang, krem di latar gelap.
// `penuh` (dengan tagline) hanya untuk kaki halaman yang selalu gelap.
// Versi yang disembunyikan tidak diunduh karena loading="lazy".
export function Logo({ jenis, className = "" }: { jenis: "kata" | "penuh"; className?: string }) {
  if (jenis === "penuh") {
    return (
      <picture>
        <img
          {...propGambar({ ...GAMBAR.logoPenuhTerang, alt: teks.logo.penuh, sizes: UKURAN.penuh })}
          alt={teks.logo.penuh}
          className={className}
        />
      </picture>
    );
  }
  return (
    <>
      <picture className="tema-gelap:hidden">
        <img
          {...propGambar({ ...GAMBAR.logoKataGelap, alt: teks.logo.kata, sizes: UKURAN.kata })}
          alt={teks.logo.kata}
          className={className}
        />
      </picture>
      <picture className="hidden tema-gelap:block">
        <img
          {...propGambar({ ...GAMBAR.logoKataTerang, alt: teks.logo.kata, sizes: UKURAN.kata })}
          alt={teks.logo.kata}
          className={className}
        />
      </picture>
    </>
  );
}
