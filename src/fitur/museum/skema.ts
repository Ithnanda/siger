import { z } from "zod";

// Isi museum sementara berupa data bertipe; F11 menggantinya dengan data dari database dengan skema yang sama.
const teksIsi = z.string().trim().min(1);
const urlAman = z.url({ protocol: /^https$/ });

export const skemaInfoMuseum = z.object({
  sapaan: teksIsi,
  pengantarBeranda: teksIsi,
  fotoPembuka: z.object({
    alt: teksIsi,
    keterangan: teksIsi,
    fotografer: teksIsi,
    lisensi: teksIsi,
    urlSumber: urlAman,
    urlLisensi: urlAman,
  }),
  jamBuka: teksIsi,
  hargaTiket: teksIsi,
  alamat: teksIsi,
  ringkasanTentang: teksIsi,
  pengantarTentang: teksIsi,
  kisah: z.array(teksIsi).min(1),
  ruangPamer: z.array(z.object({ nama: teksIsi, tema: teksIsi })).min(1),
  fasilitasAkses: teksIsi,
  animasi: z.object({ judul: teksIsi, keterangan: teksIsi }),
  koleksiUnggulan: z
    .array(
      z.object({
        slug: z.string().regex(/^[a-z0-9-]+$/),
        nama: teksIsi,
        ruang: teksIsi,
      }),
    )
    .min(1)
    .max(5),
});

export type InfoMuseum = z.infer<typeof skemaInfoMuseum>;
