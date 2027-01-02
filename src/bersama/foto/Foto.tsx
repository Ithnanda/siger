import { propGambar } from "@/bersama/komponen/propGambar";
import type { DataFoto } from "./skema";
import { TempatFoto } from "./TempatFoto";

// Foto resmi bila sudah ada, tempat kosong berukuran sama bila belum.
// `hiasan`: nama koleksi sudah tertulis di sebelahnya, jadi foto atau tempat kosongnya tidak ikut dibacakan.
export function Foto({
  foto,
  label,
  sizes,
  latar,
  utama = false,
  hiasan = false,
  className = "",
}: {
  foto: DataFoto | null;
  label: string;
  sizes: string;
  latar?: "terang" | "etalase";
  utama?: boolean;
  hiasan?: boolean;
  className?: string;
}) {
  if (!foto) return <TempatFoto label={label} latar={latar} hiasan={hiasan} className={className} />;

  const alt = hiasan ? "" : foto.alt;
  const prop = propGambar({
    src: foto.src,
    width: foto.width,
    height: foto.height,
    alt,
    sizes,
    ...(utama ? { loading: "eager", fetchPriority: "high" } : {}),
  });
  return (
    <picture className="contents">
      <img {...prop} alt={alt} className={`rounded-foto bg-permukaan object-cover kontras:border-3 kontras:border-teks ${className}`} />
    </picture>
  );
}
