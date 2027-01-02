import { z } from "zod";
import type { KoleksiBeruang } from "./sumber";

// Yang dikirim ke HP hanya yang dipakai daftar; cerita lengkap tetap di halaman koleksinya.
export type RingkasKoleksi = Pick<KoleksiBeruang, "slug" | "nama" | "foto"> & { ruang: string };

export const PANJANG_CARI = 80;

// Alamat bisa diketik siapa saja: nilai yang aneh dianggap tidak ada, bukan galat.
export const skemaSaringan = z.object({
  cari: z.string().max(PANJANG_CARI).catch(""),
  ruang: z.string().max(PANJANG_CARI).catch(""),
});

export function saringKoleksi<K extends RingkasKoleksi>(koleksi: readonly K[], cari: string, ruang: string): K[] {
  const kata = cari.trim().toLowerCase().split(/\s+/);
  return koleksi.filter((k) => {
    const nama = k.nama.toLowerCase();
    return (!ruang || k.ruang === ruang) && kata.every((satu) => nama.includes(satu));
  });
}
