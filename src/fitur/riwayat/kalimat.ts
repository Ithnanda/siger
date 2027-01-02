import { teksDasbor } from "@/bersama/teks/dasbor";
import { bacaPeran } from "@/fitur/akun/peran";
import type { Aksi } from "./aksi";

type Isi = { aksi: string; objek: string; rincian: Record<string, string> };

function namaPeran(nilai: string | undefined): string {
  const peran = bacaPeran(nilai);
  return peran ? teksDasbor.peran[peran] : "peran tidak dikenal";
}

const KALIMAT: Record<Aksi, (isi: Isi) => string> = {
  "akun.buat": ({ objek, rincian }) => `Membuat akun ${objek} sebagai ${namaPeran(rincian.peran)}`,
  "akun.ubah_peran": ({ objek, rincian }) =>
    `Mengubah peran ${objek} dari ${namaPeran(rincian.dari)} menjadi ${namaPeran(rincian.ke)}`,
  "akun.nonaktifkan": ({ objek }) => `Menonaktifkan akun ${objek}`,
  "akun.aktifkan": ({ objek }) => `Mengaktifkan akun ${objek}`,
  "akun.undang_ulang": ({ objek }) => `Membuat tautan undangan baru untuk ${objek}`,
  "akun.atur_ulang_2fa": ({ objek }) => `Mengatur ulang kode dua langkah ${objek}`,
  "akun.pasang_sandi": () => "Membuat kata sandi dari tautan undangan",
  "akun.pasang_2fa": () => "Memasang kode dua langkah",
};

const dikenal = (aksi: string): aksi is Aksi => Object.hasOwn(KALIMAT, aksi);

export function kalimatRiwayat(isi: Isi): string {
  return dikenal(isi.aksi) ? KALIMAT[isi.aksi](isi) : `${isi.aksi}: ${isi.objek}`;
}

const FORMAT_WAKTU = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

export function waktuWib(waktu: Date): string {
  return `${FORMAT_WAKTU.format(waktu)} WIB`;
}
