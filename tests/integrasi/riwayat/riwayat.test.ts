import { beforeEach, describe, expect, it } from "vitest";
import { ambilDb, ambilPool } from "@/bersama/database/koneksi";
import { user } from "@/bersama/database/skema";
import { ambilRiwayat } from "@/fitur/riwayat/ambil";
import { catat } from "@/fitur/riwayat/catat";
import { kosongkan } from "../bantu/data";

beforeEach(kosongkan);

describe("hak siger_app", () => {
  it.each([
    ["UPDATE log_audit SET aksi = 'x'", /permission denied/],
    ["DELETE FROM log_audit", /permission denied/],
    ["TRUNCATE log_audit", /permission denied/],
    ["DROP TABLE log_audit", /must be owner/],
    ["CREATE TABLE coba (id int)", /permission denied/],
  ])("%s ditolak", async (perintah, pesan) => {
    await expect(ambilPool().query(perintah)).rejects.toThrow(pesan);
  });
});

describe("catat", () => {
  it("tidak meninggalkan baris bila transaksinya batal", async () => {
    const batal = ambilDb().transaction(async (tx) => {
      await catat(tx, { pelakuId: null, aksi: "akun.buat", objek: "Uji" });
      throw new Error("batal");
    });
    await expect(batal).rejects.toThrow("batal");
    expect((await ambilRiwayat({ halaman: 1 })).baris).toEqual([]);
  });

  it("menyalin nama pelaku, dan menulis Sistem bila tanpa pelaku", async () => {
    await ambilDb().insert(user).values({ id: "a1", name: "Admin Uji", email: "a@uji.id", peran: "admin" });
    await ambilDb().transaction(async (tx) => {
      await catat(tx, { pelakuId: null, aksi: "akun.buat", objek: "Admin Uji" });
      await catat(tx, { pelakuId: "a1", aksi: "akun.ubah_peran", objek: "Staf Uji", rincian: { ke: "kurator" } });
    });
    const { baris } = await ambilRiwayat({ halaman: 1 });
    expect(baris.map((b) => [b.namaPelaku, b.aksi, b.objek, b.rincian])).toEqual([
      ["Admin Uji", "akun.ubah_peran", "Staf Uji", { ke: "kurator" }],
      ["Sistem", "akun.buat", "Admin Uji", {}],
    ]);
  });
});

describe("ambilRiwayat", () => {
  it("membagi 51 baris menjadi 50 dan 1, terbaru dulu", async () => {
    await ambilDb().transaction(async (tx) => {
      for (let i = 1; i <= 51; i++) await catat(tx, { pelakuId: null, aksi: "akun.buat", objek: `Akun ${i}` });
    });
    const pertama = await ambilRiwayat({ halaman: 1 });
    const kedua = await ambilRiwayat({ halaman: 2 });
    expect([pertama.baris.length, pertama.adaLagi, pertama.baris[0]?.objek]).toEqual([50, true, "Akun 51"]);
    expect([kedua.baris.length, kedua.adaLagi, kedua.baris[0]?.objek]).toEqual([1, false, "Akun 1"]);
  });
});
