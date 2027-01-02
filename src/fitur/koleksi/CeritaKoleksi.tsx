import { JUDUL_BAGIAN, WADAH } from "@/bersama/tata-letak/kelas";
import { teks } from "@/bersama/teks/id";
import type { KoleksiBeruang } from "./sumber";

export function CeritaKoleksi({ koleksi }: { koleksi: KoleksiBeruang }) {
  return (
    <div
      className={`${WADAH} grid gap-9 pt-9 dua-kolom:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] dua-kolom:items-start dua-kolom:gap-x-22 dua-kolom:pt-20`}
    >
      <p className="text-[1.375rem] leading-normal dua-kolom:sticky dua-kolom:top-8 dua-kolom:text-[1.625rem] dua-kolom:leading-snug">
        {koleksi.ringkasan}
      </p>
      <section aria-labelledby="judul-cerita" className="flex max-w-cerita flex-col gap-4">
        <h2 id="judul-cerita" className={JUDUL_BAGIAN}>
          {teks.koleksi.ceritaLengkap}
        </h2>
        {koleksi.cerita.map((paragraf) => (
          <p key={paragraf}>{paragraf}</p>
        ))}
      </section>
    </div>
  );
}
