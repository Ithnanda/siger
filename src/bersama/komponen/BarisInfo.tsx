import { Ikon, type NamaIkon } from "@/bersama/ikon/Ikon";

// Satu baris info kunjungan; dipakai di dalam <dl> milik halaman.
// <dl> hanya boleh berisi satu lapis <div> berisi <dt>/<dd>, jadi ikon hiasan diletakkan di dalam <dt>.
export function BarisInfo({ ikon, judul, isi }: { ikon: NamaIkon; judul: string; isi: string }) {
  return (
    <div className="relative min-h-11 pl-[60px]">
      <dt className="text-kecil text-teks-2">
        <span className="absolute top-1 left-0 grid size-[44px] place-items-center rounded-full bg-permukaan text-teks kontras:border-2 kontras:border-teks">
          <Ikon nama={ikon} className="size-[24px]" />
        </span>
        {judul}
      </dt>
      <dd>{isi}</dd>
    </div>
  );
}
