import Link from "next/link";
import { ViewTransition } from "react";
import { Foto } from "@/bersama/foto/Foto";
import { JUDUL_KARTU } from "@/bersama/tata-letak/kelas";
import { teks } from "@/bersama/teks/id";
import type { KoleksiBeruang } from "@/fitur/koleksi/sumber";

// Seluruh kartu bisa ditekan lewat ::after milik tautan, tetapi pembaca layar hanya membacakan nama koleksinya.
export function KartuUnggulan({ koleksi, utama = false }: { koleksi: KoleksiBeruang; utama?: boolean }) {
  return (
    <article
      className={`gulir group relative flex min-w-0 flex-col gap-1 ${utama ? "col-span-2 huruf-besar:col-span-1 dua-kolom:col-span-1 dua-kolom:row-span-2" : ""}`}
    >
      <ViewTransition name={`foto-${koleksi.slug}`} share="foto-koleksi" default="none">
        <div className={`mb-2 flex flex-col ${utama ? "dua-kolom:grow" : ""}`}>
          <Foto
            foto={koleksi.foto}
            label={teks.koleksi.fotoMenunggu}
            sizes={utama ? "(min-width: 64rem) 28rem, 100vw" : "(min-width: 64rem) 22rem, 50vw"}
            hiasan
            className={`w-full ${utama ? "aspect-[4/3] dua-kolom:aspect-auto dua-kolom:min-h-0 dua-kolom:flex-1" : "aspect-[3/4] dua-kolom:aspect-[4/3]"}`}
          />
        </div>
      </ViewTransition>
      {utama && (
        <p className="mb-1 self-start rounded-full bg-sorot px-3 text-kecil font-semibold text-sorot-teks kontras:border-2 kontras:border-teks">
          {teks.beranda.unggulan}
        </p>
      )}
      <h3 className={JUDUL_KARTU}>
        <Link
          href={`/koleksi/${koleksi.slug}`}
          className="inline-block min-h-11 min-w-11 content-center group-hover:underline after:absolute after:inset-0 after:rounded-foto"
        >
          {koleksi.nama}
        </Link>
      </h3>
      <p className="text-kecil text-teks-2">{teks.koleksi.ruang(koleksi.ruang.nama)}</p>
    </article>
  );
}
