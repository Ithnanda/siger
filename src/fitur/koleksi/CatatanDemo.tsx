import { teks } from "@/bersama/teks/id";

// Tampil selama isinya belum diperiksa kurator, supaya contoh tidak disangka isi resmi museum.
export function CatatanDemo({ className = "" }: { className?: string }) {
  return <p className={`text-kecil text-teks-2 ${className}`}>{teks.koleksi.catatanDemo}</p>;
}
