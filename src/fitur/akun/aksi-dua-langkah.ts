"use server";

import { APIError } from "better-auth/api";
import { headers } from "next/headers";
import { z } from "zod";
import { teksDasbor } from "@/bersama/teks/dasbor";
import { ambilAuth } from "./auth";
import { periksaSesi } from "./penjaga";
import { buatQr, type GambarQr } from "./qr";

export type KeadaanPasang =
  | { langkah: "sandi"; galat: string | null }
  | { langkah: "pindai"; qr: GambarQr; rahasia: string; kodeCadangan: string[] };

const skemaSandi = z.string().min(1).max(128);

export async function mulaiDuaLangkah(_: KeadaanPasang, formulir: FormData): Promise<KeadaanPasang> {
  const header = await headers();
  const gagal = (galat: string): KeadaanPasang => ({ langkah: "sandi", galat });
  if ((await periksaSesi(header)).jenis !== "belum_2fa") return gagal(teksDasbor.galatUmum);

  const sandi = skemaSandi.safeParse(formulir.get("sandi"));
  if (!sandi.success) return gagal(teksDasbor.pasang.sandiSalah);
  try {
    const hasil = await ambilAuth().api.enableTwoFactor({ body: { password: sandi.data, method: "totp" }, headers: header });
    if (hasil.method !== "totp") return gagal(teksDasbor.galatUmum);
    const rahasia = new URL(hasil.totpURI).searchParams.get("secret") ?? "";
    return { langkah: "pindai", qr: buatQr(hasil.totpURI), rahasia, kodeCadangan: hasil.backupCodes };
  } catch (galat) {
    if (galat instanceof APIError && galat.body?.code === "INVALID_PASSWORD") return gagal(teksDasbor.pasang.sandiSalah);
    console.error("Pemasangan dua langkah gagal:", galat instanceof Error ? galat.message : "tidak dikenal");
    return gagal(teksDasbor.galatUmum);
  }
}
