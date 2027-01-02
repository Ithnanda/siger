"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { teksDasbor } from "@/bersama/teks/dasbor";
import { aturAktif, aturUlangDuaLangkah, buatAkun, ubahPeran, undangUlang, type HasilKelola } from "./kelola";
import { wajibPeran } from "./penjaga";
import { PERAN } from "./peran";

const teks = teksDasbor.akun;
const akunId = z.string().min(1).max(100);
const peran = z.enum(PERAN);
const skemaBaru = z.object({
  nama: z.string().trim().min(1, teks.galat.nama).max(100, teks.galat.nama),
  email: z.email(teks.galat.email).max(254, teks.galat.email),
  peran,
});

export type KeadaanKelola = { galat: string | null; pesan?: string; tautan?: string };

function keKeadaan(hasil: HasilKelola, pesan: string): KeadaanKelola {
  if (!hasil.ok) return { galat: teks.sebab[hasil.sebab] };
  revalidatePath("/admin/akun", "layout");
  return { galat: null, pesan, tautan: hasil.tautan };
}

const isianSalah = (galat: z.ZodError): KeadaanKelola => ({ galat: galat.issues[0]?.message ?? teksDasbor.galatUmum });

export async function aksiBuatAkun(_: KeadaanKelola, formulir: FormData): Promise<KeadaanKelola> {
  const pelaku = await wajibPeran("admin");
  const isian = skemaBaru.safeParse(Object.fromEntries(formulir));
  if (!isian.success) return isianSalah(isian.error);
  return keKeadaan(await buatAkun(pelaku, isian.data), teks.pesan.dibuat(isian.data.nama));
}

export async function aksiUbahPeran(_: KeadaanKelola, formulir: FormData): Promise<KeadaanKelola> {
  const pelaku = await wajibPeran("admin");
  const isian = z.object({ akunId, peran }).safeParse(Object.fromEntries(formulir));
  if (!isian.success) return isianSalah(isian.error);
  return keKeadaan(await ubahPeran(pelaku, isian.data.akunId, isian.data.peran), teks.pesan.peran);
}

export async function aksiAturAktif(_: KeadaanKelola, formulir: FormData): Promise<KeadaanKelola> {
  const pelaku = await wajibPeran("admin");
  const isian = z.object({ akunId, aktif: z.enum(["ya", "tidak"]) }).safeParse(Object.fromEntries(formulir));
  if (!isian.success) return isianSalah(isian.error);
  const aktif = isian.data.aktif === "ya";
  return keKeadaan(await aturAktif(pelaku, isian.data.akunId, aktif), aktif ? teks.pesan.aktif : teks.pesan.nonaktif);
}

export async function aksiAturUlangDuaLangkah(_: KeadaanKelola, formulir: FormData): Promise<KeadaanKelola> {
  const pelaku = await wajibPeran("admin");
  const isian = z.object({ akunId }).safeParse(Object.fromEntries(formulir));
  if (!isian.success) return isianSalah(isian.error);
  return keKeadaan(await aturUlangDuaLangkah(pelaku, isian.data.akunId), teks.pesan.duaLangkah);
}

export async function aksiUndangUlang(_: KeadaanKelola, formulir: FormData): Promise<KeadaanKelola> {
  const pelaku = await wajibPeran("admin");
  const isian = z.object({ akunId }).safeParse(Object.fromEntries(formulir));
  if (!isian.success) return isianSalah(isian.error);
  return keKeadaan(await undangUlang(pelaku, isian.data.akunId), teks.pesan.undangan);
}
