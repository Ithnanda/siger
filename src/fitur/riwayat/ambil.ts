import "server-only";
import { desc } from "drizzle-orm";
import { ambilDb } from "@/bersama/database/koneksi";
import { logAudit } from "@/bersama/database/skema";

const PER_HALAMAN = 50;

export type BarisRiwayat = Omit<typeof logAudit.$inferSelect, "pelakuId">;

export async function ambilRiwayat({ halaman }: { halaman: number }): Promise<{ baris: BarisRiwayat[]; adaLagi: boolean }> {
  const { id, namaPelaku, aksi, objek, rincian, waktu } = logAudit;
  // Satu baris tambahan diambil hanya untuk tahu apakah masih ada halaman berikutnya.
  const baris = await ambilDb()
    .select({ id, namaPelaku, aksi, objek, rincian, waktu })
    .from(logAudit)
    .orderBy(desc(waktu), desc(id))
    .limit(PER_HALAMAN + 1)
    .offset((halaman - 1) * PER_HALAMAN);
  return { baris: baris.slice(0, PER_HALAMAN), adaLagi: baris.length > PER_HALAMAN };
}
