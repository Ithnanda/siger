"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { bacaPintu } from "@/bersama/keamanan/pintu";
import { teksDasbor } from "@/bersama/teks/dasbor";
import { SANDI_MINIMAL } from "./auth";
import { pakaiUndangan } from "./undangan";

const teks = teksDasbor.undangan;
const skemaIsian = z.object({
  token: z.string().min(1).max(100),
  sandi: z.string().min(SANDI_MINIMAL, teks.terlaluPendek).max(128, teks.terlaluPanjang),
});

export type KeadaanSandi = { galat: string | null };

// Tanpa sesi: haknya berasal dari token undangan.
export async function pasangSandi(_: KeadaanSandi, formulir: FormData): Promise<KeadaanSandi> {
  if (bacaPintu(process.env.SIGER_PINTU) !== "dasbor") return { galat: teksDasbor.galatUmum };
  const isian = skemaIsian.safeParse(Object.fromEntries(formulir));
  if (!isian.success) return { galat: isian.error.issues[0]?.message ?? teksDasbor.galatUmum };
  const hasil = await pakaiUndangan(isian.data.token, isian.data.sandi);
  if (hasil === "tidak_berlaku") return { galat: teks.sebabTidakBerlaku };
  redirect("/admin/masuk?sandi=tersimpan");
}
