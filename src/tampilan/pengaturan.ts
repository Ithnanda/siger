import { z } from "zod";

// Modul ini ikut ke browser (panel Aa). Tanpa jitless, Zod mencoba `new Function` untuk mode JIT,
// dan CSP kita (tanpa unsafe-eval) mencatatnya sebagai pelanggaran.
z.config({ jitless: true });

// Pengaturan tampilan hanya disimpan di perangkat pengunjung, tidak pernah dikirim ke server.
// public/tema-awal.js menerapkan aturan nilai yang sama sebelum halaman digambar.
export const KUNCI_TAMPILAN = "siger:tampilan";

export const skemaPengaturanTampilan = z.object({
  tema: z.enum(["gading", "malam", "kontras"]),
  ukuran: z.union([z.literal(100), z.literal(125), z.literal(150), z.literal(200)]),
});

export type PengaturanTampilan = z.infer<typeof skemaPengaturanTampilan>;
export type Tema = PengaturanTampilan["tema"];
export type UkuranHuruf = PengaturanTampilan["ukuran"];

export const BAWAAN_TAMPILAN: PengaturanTampilan = { tema: "gading", ukuran: 100 };

export function bacaPengaturan(storage: Pick<Storage, "getItem"> | null): PengaturanTampilan | null {
  if (!storage) return null;
  try {
    const mentah = storage.getItem(KUNCI_TAMPILAN);
    if (mentah === null) return null;
    const hasil = skemaPengaturanTampilan.safeParse(JSON.parse(mentah));
    return hasil.success ? hasil.data : null;
  } catch {
    // Storage dilarang browser atau isinya bukan JSON: perlakukan sebagai belum ada pengaturan.
    return null;
  }
}

export function simpanPengaturan(storage: Pick<Storage, "setItem"> | null, p: PengaturanTampilan): boolean {
  if (!storage) return false;
  try {
    storage.setItem(KUNCI_TAMPILAN, JSON.stringify(p));
    return true;
  } catch {
    // Mode pribadi atau kuota penuh: pemanggil memberi tahu pengunjung lewat nilai false.
    return false;
  }
}

export function terapkanPengaturan(el: HTMLElement, p: PengaturanTampilan): void {
  el.setAttribute("data-tema", p.tema);
  el.setAttribute("data-ukuran", String(p.ukuran));
}

// Nilai yang sedang terpasang di <html> (dipasang tema-awal.js), dipakai saat panel dibuka.
export function bacaDariElemen(el: HTMLElement): PengaturanTampilan {
  const hasil = skemaPengaturanTampilan.safeParse({
    tema: el.getAttribute("data-tema"),
    ukuran: Number(el.getAttribute("data-ukuran")),
  });
  return hasil.success ? hasil.data : BAWAAN_TAMPILAN;
}
