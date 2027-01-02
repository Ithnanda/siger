import "server-only";
import { randomUUID } from "node:crypto";
import { and, asc, eq } from "drizzle-orm";
import { ambilDb, type Transaksi } from "@/bersama/database/koneksi";
import { account, session, twoFactor, user } from "@/bersama/database/skema";
import { catat } from "@/fitur/riwayat/catat";
import { bacaEnvAuth } from "./env";
import type { Petugas } from "./penjaga";
import type { Peran } from "./peran";
import { buatUndangan } from "./undangan";

export type SebabGagal = "email_terpakai" | "admin_terakhir" | "diri_sendiri" | "tidak_ada";
export type HasilKelola = { ok: true; tautan?: string } | { ok: false; sebab: SebabGagal };
export type AkunPetugas = Pick<typeof user.$inferSelect, "id" | "email" | "peran" | "aktif"> & {
  nama: string;
  duaLangkah: boolean;
};

const KOLOM_AKUN = {
  id: user.id,
  nama: user.name,
  email: user.email,
  peran: user.peran,
  aktif: user.aktif,
  duaLangkah: user.twoFactorEnabled,
};

const gagal = (sebab: SebabGagal): HasilKelola => ({ ok: false, sebab });
const tautanUndangan = (token: string) => new URL(`/admin/undangan/${token}`, bacaEnvAuth().alamat).href;

export function daftarAkun(): Promise<AkunPetugas[]> {
  return ambilDb().select(KOLOM_AKUN).from(user).orderBy(asc(user.name), asc(user.id));
}

export async function ambilAkun(id: string): Promise<AkunPetugas | null> {
  const [akun] = await ambilDb().select(KOLOM_AKUN).from(user).where(eq(user.id, id));
  return akun ?? null;
}

export function buatAkun(pelaku: Petugas, isi: { nama: string; email: string; peran: Peran }): Promise<HasilKelola> {
  return ambilDb().transaction(async (tx) => {
    const [akun] = await tx
      .insert(user)
      .values({ id: randomUUID(), name: isi.nama, email: isi.email.toLowerCase(), peran: isi.peran })
      .onConflictDoNothing({ target: user.email })
      .returning({ id: user.id });
    if (!akun) return gagal("email_terpakai");
    const token = await buatUndangan(tx, akun.id, "baru");
    await catat(tx, { pelakuId: pelaku.id, aksi: "akun.buat", objek: isi.nama, rincian: { peran: isi.peran } });
    return { ok: true, tautan: tautanUndangan(token) };
  });
}

export function ubahPeran(pelaku: Petugas, akunId: string, peran: Peran): Promise<HasilKelola> {
  return ambilDb().transaction(async (tx) => {
    const adminAktif = await kunciAdminAktif(tx);
    const akun = await kunciAkun(tx, akunId);
    if (!akun) return gagal("tidak_ada");
    if (akunId === pelaku.id) return gagal("diri_sendiri");
    if (akun.peran === peran) return { ok: true };
    if (satuSatunya(adminAktif, akunId)) return gagal("admin_terakhir");
    await tx.update(user).set({ peran, updatedAt: new Date() }).where(eq(user.id, akunId));
    await catat(tx, {
      pelakuId: pelaku.id,
      aksi: "akun.ubah_peran",
      objek: akun.nama,
      rincian: { dari: akun.peran, ke: peran },
    });
    return { ok: true };
  });
}

export function aturAktif(pelaku: Petugas, akunId: string, aktif: boolean): Promise<HasilKelola> {
  return ambilDb().transaction(async (tx) => {
    const adminAktif = await kunciAdminAktif(tx);
    const akun = await kunciAkun(tx, akunId);
    if (!akun) return gagal("tidak_ada");
    if (akunId === pelaku.id) return gagal("diri_sendiri");
    if (akun.aktif === aktif) return { ok: true };
    if (!aktif && satuSatunya(adminAktif, akunId)) return gagal("admin_terakhir");
    await tx.update(user).set({ aktif, updatedAt: new Date() }).where(eq(user.id, akunId));
    if (!aktif) await tx.delete(session).where(eq(session.userId, akunId));
    await catat(tx, { pelakuId: pelaku.id, aksi: aktif ? "akun.aktifkan" : "akun.nonaktifkan", objek: akun.nama });
    return { ok: true };
  });
}

// Untuk petugas yang kehilangan HP dan kode cadangannya: pemasangan diulang dari awal saat masuk berikutnya.
export function aturUlangDuaLangkah(pelaku: Petugas, akunId: string): Promise<HasilKelola> {
  return ambilDb().transaction(async (tx) => {
    const akun = await kunciAkun(tx, akunId);
    if (!akun) return gagal("tidak_ada");
    await tx.delete(twoFactor).where(eq(twoFactor.userId, akunId));
    await tx.delete(session).where(eq(session.userId, akunId));
    await tx.update(user).set({ twoFactorEnabled: false, updatedAt: new Date() }).where(eq(user.id, akunId));
    await catat(tx, { pelakuId: pelaku.id, aksi: "akun.atur_ulang_2fa", objek: akun.nama });
    return { ok: true };
  });
}

export function undangUlang(pelaku: Petugas, akunId: string): Promise<HasilKelola> {
  return ambilDb().transaction(async (tx) => {
    const akun = await kunciAkun(tx, akunId);
    if (!akun?.aktif) return gagal("tidak_ada");
    const [sandi] = await tx.select({ id: account.id }).from(account).where(eq(account.userId, akunId));
    const token = await buatUndangan(tx, akunId, sandi ? "atur_ulang" : "baru");
    await catat(tx, { pelakuId: pelaku.id, aksi: "akun.undang_ulang", objek: akun.nama });
    return { ok: true, tautan: tautanUndangan(token) };
  });
}

async function kunciAkun(tx: Transaksi, id: string): Promise<AkunPetugas | undefined> {
  const [akun] = await tx.select(KOLOM_AKUN).from(user).where(eq(user.id, id)).for("update");
  return akun;
}

// Dikunci sebelum dihitung: dua admin yang saling menurunkan harus antre, supaya tidak tersisa nol admin.
// Urutan id membuat kedua transaksi mengunci dengan urutan sama, jadi tidak saling menunggu.
async function kunciAdminAktif(tx: Transaksi): Promise<string[]> {
  const baris = await tx
    .select({ id: user.id })
    .from(user)
    .where(and(eq(user.peran, "admin"), eq(user.aktif, true)))
    .orderBy(asc(user.id))
    .for("update");
  return baris.map(({ id }) => id);
}

const satuSatunya = (admin: string[], id: string) => admin.length === 1 && admin[0] === id;
