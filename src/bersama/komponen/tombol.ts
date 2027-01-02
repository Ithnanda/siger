// Kelas `tombol` dipakai CSS tema Kontras Tinggi untuk garis tepi 3 px (globals.css).
const DASAR =
  "tombol inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center font-semibold transition-[scale,background-color] duration-150 ease-out active:scale-[.97]";

const JENIS = {
  utama: "bg-aksi text-aksi-teks hover:bg-aksi-tekan active:bg-aksi-tekan",
  kedua: "bg-permukaan text-teks hover:bg-garis kontras:hover:bg-permukaan kontras:hover:underline",
} as const;

export function kelasTombol(jenis: keyof typeof JENIS, opsi: { penuh?: boolean } = {}): string {
  return [DASAR, JENIS[jenis], opsi.penuh ? "w-full" : ""].filter(Boolean).join(" ");
}
