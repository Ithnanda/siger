import "server-only";
import { z } from "zod";

const skemaEnv = z.object({ SIGER_DB_APLIKASI: z.url({ protocol: /^postgres(ql)?$/ }) });

// Dibaca saat pertama dipakai, bukan saat diimpor: build dan server publik berjalan tanpa variabel ini.
export function bacaAlamatDatabase(): string {
  const hasil = skemaEnv.safeParse(process.env);
  if (!hasil.success) throw new Error("Variabel SIGER_DB_APLIKASI kosong atau bukan alamat PostgreSQL.");
  return hasil.data.SIGER_DB_APLIKASI;
}
