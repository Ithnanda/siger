import { Ikon } from "@/bersama/ikon/Ikon";

// Pengganti foto yang belum dikirim museum. Rasionya diberikan pemanggil, sama dengan foto aslinya nanti.
export function TempatFoto({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 rounded-foto bg-permukaan p-4 text-center text-kecil text-teks-2 kontras:border-3 kontras:border-teks ${className}`}
    >
      <Ikon nama="gambar" className="size-8 shrink-0" />
      {label}
    </div>
  );
}
