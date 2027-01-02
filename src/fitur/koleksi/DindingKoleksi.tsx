import Link from "next/link";
import { ViewTransition } from "react";
import { Foto } from "@/bersama/foto/Foto";
import type { DataFoto } from "@/bersama/foto/skema";
import { teks } from "@/bersama/teks/id";
import type { RingkasKoleksi } from "./saring";

// Lebar kartu sebanding dengan rasio fotonya, jadi foto dalam satu baris sama tinggi.
// --h tinggi baris terkecil, --batas tinggi terbesar. Di huruf besar lebarnya mengikuti huruf supaya kata tetap utuh.
const KARTU =
  "min-w-0 [flex:var(--r)_1_calc(var(--r)*var(--h))] max-w-[calc(var(--r)*var(--batas))] huruf-besar:basis-[min(100%,15rem)] huruf-besar:max-w-[min(100%,20rem)]";

const BENTUK = {
  lebar: { kartu: "[--r:1.3333]", foto: "aspect-[4/3]" },
  persegi: { kartu: "[--r:1]", foto: "aspect-square" },
  tegak: { kartu: "[--r:0.75]", foto: "aspect-[3/4]" },
} as const;

export function bentukFoto(foto: DataFoto | null): keyof typeof BENTUK {
  if (!foto) return "persegi";
  const rasio = foto.width / foto.height;
  if (rasio > 1.15) return "lebar";
  return rasio < 0.87 ? "tegak" : "persegi";
}

export function DindingKoleksi({ koleksi }: { koleksi: readonly Pick<RingkasKoleksi, "slug" | "nama" | "foto">[] }) {
  return (
    // role="list": Safari menghapus makna daftar bila list-style none.
    <ul
      role="list"
      className="flex w-full flex-wrap gap-x-3 gap-y-7 [--batas:215px] [--h:130px] dua-kolom:gap-x-6 dua-kolom:gap-y-9 dua-kolom:[--batas:390px] dua-kolom:[--h:205px]"
    >
      {koleksi.map((k) => {
        const bentuk = BENTUK[bentukFoto(k.foto)];
        return (
          <li key={k.slug} className={`${KARTU} ${bentuk.kartu}`}>
            <Link href={`/koleksi/${k.slug}`} className="block leading-snug font-semibold hover:underline">
              <ViewTransition name={`foto-${k.slug}`} share="foto-koleksi" default="none">
                {/* inline-block: garis bawah tautan hanya mengenai nama, bukan label tempat foto. */}
                <span className="mb-2.5 inline-block w-full align-top">
                  <Foto
                    foto={k.foto}
                    label={teks.koleksi.fotoMenunggu}
                    sizes="(min-width: 64rem) 30rem, 60vw"
                    hiasan
                    className={`w-full ${bentuk.foto}`}
                  />
                </span>
              </ViewTransition>
              {k.nama}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
