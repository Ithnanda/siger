// Kelas `tombol` dipakai CSS tema Kontras Tinggi untuk garis tepi 3 px (globals.css).
const DASAR =
  "tombol inline-flex min-h-12 items-center justify-center gap-2 rounded-tombol px-6 py-3 text-center font-semibold [overflow-wrap:anywhere] transition-colors duration-150 ease-out active:translate-y-px motion-reduce:transition-none";

const JENIS = {
  utama: "bg-aksi text-aksi-teks hover:bg-aksi-tekan active:bg-aksi-tekan",
  kedua: "border-2 border-teks text-teks hover:bg-permukaan active:bg-permukaan",
} as const;

export function kelasTombol(jenis: keyof typeof JENIS, opsi: { penuh?: boolean } = {}): string {
  return [DASAR, JENIS[jenis], opsi.penuh ? "w-full" : ""].filter(Boolean).join(" ");
}
