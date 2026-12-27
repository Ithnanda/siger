import { GarisBerlian } from "@/komponen/motif/GarisBerlian";
import { teks } from "@/teks/id";
import { WADAH } from "./kelas";

// Kaki halaman selalu gelap (dokumen 06), jadi memakai palet langsung, bukan token tema.
// Tautan umpan balik menyusul di F10.
export function KakiHalaman() {
  return (
    <footer className="bg-tinta text-gading">
      <div className={`${WADAH} py-12 lg:py-16`}>
        <GarisBerlian />
        <div className="mt-8 grid gap-6 text-kecil lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16">
          <div className="flex flex-col gap-3">
            <p className="font-judul text-judul-2">{teks.kaki.logo}</p>
            <p className="text-salem">{teks.kaki.kepanjangan}</p>
            <p>{teks.kaki.privasi}</p>
          </div>
          <p className="text-salem lg:self-end">{teks.kaki.pendanaan}</p>
        </div>
      </div>
    </footer>
  );
}
