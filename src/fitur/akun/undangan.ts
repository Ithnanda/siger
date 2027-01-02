import "server-only";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { and, eq, gt, isNull } from "drizzle-orm";
import { ambilDb, type Transaksi } from "@/bersama/database/koneksi";
import { account, session, undangan, user } from "@/bersama/database/skema";
import { catat } from "@/fitur/riwayat/catat";
import { ambilAuth } from "./auth";

const SATU_HARI = 24 * 60 * 60 * 1000;

const hash = (token: string) => createHash("sha256").update(token).digest("hex");
const masihBerlaku = (token: string) =>
  and(eq(undangan.hashToken, hash(token)), isNull(undangan.dipakaiPada), gt(undangan.kedaluwarsa, new Date()));

// Token hanya dikembalikan di sini, sekali. Database menyimpan hash-nya saja.
export async function buatUndangan(tx: Transaksi, akunId: string, jenis: "baru" | "atur_ulang"): Promise<string> {
  await tx
    .update(undangan)
    .set({ kedaluwarsa: new Date() })
    .where(and(eq(undangan.akunId, akunId), isNull(undangan.dipakaiPada), gt(undangan.kedaluwarsa, new Date())));
  const token = randomBytes(32).toString("base64url");
  await tx
    .insert(undangan)
    .values({ akunId, jenis, hashToken: hash(token), kedaluwarsa: new Date(Date.now() + SATU_HARI) });
  return token;
}

// Tidak mengubah apa pun: pratinjau tautan di aplikasi pesan ikut membuka halaman ini.
export async function cekUndangan(token: string): Promise<{ nama: string } | null> {
  const [baris] = await ambilDb()
    .select({ nama: user.name })
    .from(undangan)
    .innerJoin(user, eq(user.id, undangan.akunId))
    .where(and(masihBerlaku(token), eq(user.aktif, true)));
  return baris ?? null;
}

export async function pakaiUndangan(token: string, sandi: string): Promise<"berhasil" | "tidak_berlaku"> {
  if (!(await cekUndangan(token))) return "tidak_berlaku";
  const { password } = await ambilAuth().$context;
  const hashSandi = await password.hash(sandi);

  return ambilDb().transaction(async (tx) => {
    // UPDATE bersyarat ini yang menjamin sekali pakai: dari dua permintaan bersamaan, hanya satu mendapat baris.
    const [dipakai] = await tx
      .update(undangan)
      .set({ dipakaiPada: new Date() })
      .where(masihBerlaku(token))
      .returning({ akunId: undangan.akunId });
    if (!dipakai) return "tidak_berlaku";

    const { akunId } = dipakai;
    const [akun] = await tx.select({ nama: user.name }).from(user).where(eq(user.id, akunId));
    await simpanSandi(tx, akunId, hashSandi);
    await tx.delete(session).where(eq(session.userId, akunId));
    await catat(tx, { pelakuId: akunId, aksi: "akun.pasang_sandi", objek: akun!.nama });
    return "berhasil";
  });
}

async function simpanSandi(tx: Transaksi, akunId: string, hashSandi: string): Promise<void> {
  const diubah = await tx
    .update(account)
    .set({ password: hashSandi, updatedAt: new Date() })
    .where(and(eq(account.userId, akunId), eq(account.providerId, "credential")))
    .returning({ id: account.id });
  if (diubah.length > 0) return;
  await tx
    .insert(account)
    .values({ id: randomUUID(), accountId: akunId, providerId: "credential", userId: akunId, password: hashSandi });
}
