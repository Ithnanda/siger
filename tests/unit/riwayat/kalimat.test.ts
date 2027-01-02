import { expect, it } from "vitest";
import { kalimatRiwayat, waktuWib } from "@/fitur/riwayat/kalimat";

it.each([
  ["akun.buat", { peran: "staf" }, "Membuat akun Sari sebagai Staf"],
  ["akun.ubah_peran", { dari: "staf", ke: "kurator" }, "Mengubah peran Sari dari Staf menjadi Kurator"],
  ["akun.nonaktifkan", {}, "Menonaktifkan akun Sari"],
  ["akun.pasang_2fa", {}, "Memasang kode dua langkah"],
  ["aksi.masa_depan", {}, "aksi.masa_depan: Sari"],
])("%s dibaca sebagai kalimat", (aksi, rincian, kalimat) => {
  expect(kalimatRiwayat({ aksi, objek: "Sari", rincian })).toBe(kalimat);
});

it("menampilkan waktu WIB, apa pun zona waktu server", () => {
  expect(waktuWib(new Date("2027-01-02T18:05:00Z"))).toBe("3 Jan 2027, 01.05 WIB");
});
