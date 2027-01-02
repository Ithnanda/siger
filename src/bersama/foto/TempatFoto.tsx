import { Ikon } from "@/bersama/ikon/Ikon";

const LATAR = { terang: "bg-permukaan", etalase: "bg-latar" } as const;

// Pengganti foto yang belum dikirim museum. Rasionya diberikan pemanggil, sama dengan foto aslinya nanti.
export function TempatFoto({
  label,
  latar = "terang",
  hiasan = false,
  className = "",
}: {
  label: string;
  latar?: keyof typeof LATAR;
  hiasan?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden={hiasan || undefined}
      className={`flex flex-col items-center justify-center gap-2 rounded-foto p-4 text-center text-kecil font-normal text-teks-2 kontras:border-3 kontras:border-teks ${LATAR[latar]} ${className}`}
    >
      <Ikon nama="gambar" className="size-8 shrink-0" />
      {label}
    </div>
  );
}
