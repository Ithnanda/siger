import { z } from "zod";
import { skemaFoto } from "../../bersama/foto/skema.ts";

// Bentuknya mengikuti tabel koleksi, cerita_koleksi, dan media di PRD; F11 mengganti sumbernya dengan database.
// Impor relatif berakhiran .ts supaya `npm run qr` bisa membaca data ini langsung dengan Node.
const teksIsi = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);

export const skemaRuang = z.object({ slug, nama: teksIsi, tema: teksIsi });

export const skemaKoleksi = z.object({
  // Tercetak di kode QR: tidak boleh diubah setelah labelnya dipasang, walau nama koleksinya berubah.
  slug,
  nama: teksIsi,
  ruang: slug,
  urutanUnggulan: z.int().positive().nullable(),
  foto: skemaFoto.nullable(),
  ringkasan: teksIsi,
  cerita: z.array(teksIsi).min(1),
  // Isi yang belum diperiksa kurator. Halamannya menampilkan label "Contoh demo".
  contoh: z.boolean(),
});

const unik = (nilai: readonly (string | number)[]) => new Set(nilai).size === nilai.length;

export const skemaDataKoleksi = z
  .object({ ruang: z.array(skemaRuang).min(1), koleksi: z.array(skemaKoleksi).min(1) })
  .refine((d) => unik(d.ruang.map((r) => r.slug)), "slug ruang harus unik")
  .refine((d) => unik(d.koleksi.map((k) => k.slug)), "slug koleksi harus unik")
  .refine((d) => unik(d.koleksi.flatMap((k) => k.urutanUnggulan ?? [])), "urutan unggulan harus unik")
  .refine((d) => d.koleksi.every((k) => d.ruang.some((r) => r.slug === k.ruang)), "ruang koleksi harus terdaftar");

export type Ruang = z.infer<typeof skemaRuang>;
export type Koleksi = z.infer<typeof skemaKoleksi>;
export type DataKoleksi = z.infer<typeof skemaDataKoleksi>;
