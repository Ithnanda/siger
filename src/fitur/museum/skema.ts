import { z } from "zod";
import { skemaFoto } from "@/bersama/foto/skema";

// Isi museum sementara berupa data bertipe; F11 menggantinya dengan data dari database dengan skema yang sama.
const teksIsi = z.string().trim().min(1);

export const skemaInfoMuseum = z.object({
  sapaan: teksIsi,
  pengantarBeranda: teksIsi,
  fotoPembuka: skemaFoto.nullable(),
  jamBuka: teksIsi,
  hargaTiket: teksIsi,
  alamat: teksIsi,
  ringkasanTentang: teksIsi,
  pengantarTentang: teksIsi,
  kisah: z.array(teksIsi).min(1),
  fasilitasAkses: teksIsi,
  animasi: z.object({ judul: teksIsi, keterangan: teksIsi }),
});

export type InfoMuseum = z.infer<typeof skemaInfoMuseum>;
