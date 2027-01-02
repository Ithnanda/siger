import "server-only";
import { eq } from "drizzle-orm";
import type { Transaksi } from "@/bersama/database/koneksi";
import { logAudit, user } from "@/bersama/database/skema";
import type { Aksi } from "./aksi";

const SISTEM = "Sistem";

type IsiCatatan = { pelakuId: string | null; aksi: Aksi; objek: string; rincian?: Record<string, string> };

// Meminta transaksi, bukan koneksi biasa, supaya perubahan dan catatannya selalu tersimpan atau batal bersama.
export async function catat(tx: Transaksi, { pelakuId, aksi, objek, rincian = {} }: IsiCatatan): Promise<void> {
  let namaPelaku = SISTEM;
  if (pelakuId !== null) {
    const [pelaku] = await tx.select({ nama: user.name }).from(user).where(eq(user.id, pelakuId));
    if (!pelaku) throw new Error("Pelaku riwayat tidak ditemukan.");
    namaPelaku = pelaku.nama;
  }
  await tx.insert(logAudit).values({ pelakuId, namaPelaku, aksi, objek, rincian });
}
