import "server-only";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { bacaPintu } from "@/bersama/keamanan/pintu";
import { ambilAuth } from "./auth";
import { bacaPeran, type Peran } from "./peran";

export type Petugas = { id: string; nama: string; email: string; peran: Peran };
export type Keadaan =
  | { jenis: "ditolak" }
  | { jenis: "belum_2fa"; petugas: Petugas }
  | { jenis: "masuk"; petugas: Petugas };

// Akun dibaca dari database setiap kali, jadi akun yang dinonaktifkan atau berganti peran langsung terasa.
export async function periksaSesi(header: Headers): Promise<Keadaan> {
  // Server action bisa dikirim ke alamat mana pun, termasuk server publik.
  if (bacaPintu(process.env.SIGER_PINTU) !== "dasbor") return { jenis: "ditolak" };

  // Perpanjangan di sini hanya sampai ke database, cookie-nya hilang. Itu tugas PenyegarSesi.
  const sesi = await ambilAuth().api.getSession({ headers: header, query: { disableRefresh: true } });
  const peran = bacaPeran(sesi?.user.peran);
  if (!sesi || !peran || sesi.user.aktif !== true) return { jenis: "ditolak" };

  const petugas = { id: sesi.user.id, nama: sesi.user.name, email: sesi.user.email, peran };
  return { jenis: sesi.user.twoFactorEnabled === true ? "masuk" : "belum_2fa", petugas };
}

export async function wajibMasuk(): Promise<Petugas> {
  const keadaan = await periksaSesi(await headers());
  if (keadaan.jenis === "ditolak") redirect("/admin/masuk");
  if (keadaan.jenis === "belum_2fa") redirect("/admin/dua-langkah");
  return keadaan.petugas;
}

// Peran yang tidak cocok mendapat 404, bukan "dilarang", supaya keberadaan halaman tidak terungkap.
export async function wajibPeran(...peran: [Peran, ...Peran[]]): Promise<Petugas> {
  const petugas = await wajibMasuk();
  if (!peran.includes(petugas.peran)) notFound();
  return petugas;
}
