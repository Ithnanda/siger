import { Ikon, type NamaIkon } from "./ikon/Ikon";

// Satu baris info kunjungan; dipakai di dalam <dl> milik halaman.
export function BarisInfo({ ikon, judul, isi }: { ikon: NamaIkon; judul: string; isi: string }) {
  return (
    <div className="flex gap-4 border-b border-ornamen py-4">
      <Ikon nama={ikon} className="mt-1 size-6 shrink-0 text-teks" />
      <div className="min-w-0">
        <dt className="text-kecil text-teks-2">{judul}</dt>
        <dd className="[overflow-wrap:anywhere]">{isi}</dd>
      </div>
    </div>
  );
}
