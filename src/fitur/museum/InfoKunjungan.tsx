import { infoMuseum } from "@/fitur/museum/isi";
import { teks } from "@/bersama/teks/id";
import { BarisInfo } from "@/bersama/komponen/BarisInfo";

// Jam buka, harga tiket, alamat: dipakai di Beranda dan Tentang Museum.
export function InfoKunjungan({ className = "" }: { className?: string }) {
  return (
    <dl className={`flex flex-col gap-5 ${className}`}>
      <BarisInfo ikon="jam" judul={teks.infoKunjungan.jamBuka} isi={infoMuseum.jamBuka} />
      <BarisInfo ikon="tiket" judul={teks.infoKunjungan.hargaTiket} isi={infoMuseum.hargaTiket} />
      <BarisInfo ikon="lokasi" judul={teks.infoKunjungan.alamat} isi={infoMuseum.alamat} />
    </dl>
  );
}
