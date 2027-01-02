import { z } from "zod";

// Modul ini ikut ke browser (panel Aa). Tanpa jitless, Zod mencoba `new Function` untuk mode JIT,
// dan CSP kita (tanpa unsafe-eval) mencatatnya sebagai pelanggaran.
z.config({ jitless: true });

// Pengaturan tampilan hanya disimpan di perangkat pengunjung, tidak pernah dikirim ke server.
// public/tema-awal.js menerapkan aturan nilai yang sama sebelum halaman digambar.
export const KUNCI_TAMPILAN = "siger:tampilan";

export const PILIHAN_TEMA = ["gading", "malam", "kontras"] as const;
export const PILIHAN_UKURAN = [100, 125, 150, 200] as const;
export const PILIHAN_WARNA = ["emas", "merah", "hijau", "biru"] as const;
export const PILIHAN_GERAK = ["biasa", "kurangi"] as const;

// Warna dan gerak punya bawaan: pengaturan yang tersimpan sebelum keduanya ada tetap berlaku.
export const skemaPengaturanTampilan = z.object({
  tema: z.enum(PILIHAN_TEMA),
  ukuran: z.literal(PILIHAN_UKURAN),
  warna: z.enum(PILIHAN_WARNA).default("emas"),
  gerak: z.enum(PILIHAN_GERAK).default("biasa"),
});

export type PengaturanTampilan = z.output<typeof skemaPengaturanTampilan>;
export type Tema = PengaturanTampilan["tema"];
export type UkuranHuruf = PengaturanTampilan["ukuran"];
export type Warna = PengaturanTampilan["warna"];
export type Gerak = PengaturanTampilan["gerak"];

export const BAWAAN_TAMPILAN: PengaturanTampilan = { tema: "gading", ukuran: 100, warna: "emas", gerak: "biasa" };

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
  el.setAttribute("data-warna", p.warna);
  el.setAttribute("data-gerak", p.gerak);
}

// Nilai yang sedang terpasang di <html> (dipasang tema-awal.js), dipakai saat panel dibuka.
export function bacaDariElemen(el: HTMLElement): PengaturanTampilan {
  const hasil = skemaPengaturanTampilan.safeParse({
    tema: el.getAttribute("data-tema"),
    ukuran: Number(el.getAttribute("data-ukuran")),
    warna: el.getAttribute("data-warna") ?? undefined,
    gerak: el.getAttribute("data-gerak") ?? undefined,
  });
  return hasil.success ? hasil.data : BAWAAN_TAMPILAN;
}
