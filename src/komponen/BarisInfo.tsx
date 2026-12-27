import { Ikon, type NamaIkon } from "./ikon/Ikon";

// Satu baris info kunjungan; dipakai di dalam <dl> milik halaman.
// <dl> hanya boleh berisi satu lapis <div> berisi <dt>/<dd>, jadi ikon hiasan diletakkan di dalam <dt>.
export function BarisInfo({ ikon, judul, isi }: { ikon: NamaIkon; judul: string; isi: string }) {
  return (
    <div className="relative border-b border-ornamen py-4 pl-10">
      <dt className="text-kecil text-teks-2">
        <Ikon nama={ikon} className="absolute top-5 left-0 size-6 text-teks" />
        {judul}
      </dt>
      <dd className="[overflow-wrap:anywhere]">{isi}</dd>
    </div>
  );
}
