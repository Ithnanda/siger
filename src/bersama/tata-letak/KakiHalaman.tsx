import { Logo } from "@/bersama/komponen/Logo";
import { teks } from "@/bersama/teks/id";
import { WADAH } from "./kelas";

// Tautan umpan balik menyusul di F10.
export function KakiHalaman() {
  return (
    <footer
      data-permukaan="gelap"
      className="mt-24 rounded-t-[32px] bg-permukaan text-teks lg:mt-36 lg:rounded-t-[40px] kontras:border-t-3 kontras:border-teks"
    >
      <div
        className={`${WADAH} grid gap-4 py-10 text-kecil lg:grid-cols-[minmax(0,1fr)_minmax(0,384px)] lg:items-end lg:gap-x-16 lg:py-16`}
      >
        <div className="flex max-w-cerita flex-col gap-4">
          <Logo jenis="penuh" className="mb-2 h-auto w-[200px] lg:w-[240px]" />
          <p className="text-teks-2">{teks.kaki.kepanjangan}</p>
          <p>{teks.kaki.privasi}</p>
        </div>
        <p className="text-teks-2">{teks.kaki.pendanaan}</p>
      </div>
    </footer>
  );
}
