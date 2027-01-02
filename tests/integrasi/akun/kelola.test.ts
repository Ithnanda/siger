import { and, count, eq } from "drizzle-orm";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ambilDb } from "@/bersama/database/koneksi";
import { logAudit, session, twoFactor, user } from "@/bersama/database/skema";
import * as aksi from "@/fitur/akun/aksi-kelola";
import { aturAktif, aturUlangDuaLangkah, buatAkun, ubahPeran, undangUlang } from "@/fitur/akun/kelola";
import type { Petugas } from "@/fitur/akun/penjaga";
import type { Peran } from "@/fitur/akun/peran";
import { pakaiUndangan } from "@/fitur/akun/undangan";
import { ambilRiwayat } from "@/fitur/riwayat/ambil";
import { buatAkunUji, PerambanUji } from "../bantu/akun";
import { kosongkan } from "../bantu/data";

const permintaan = vi.hoisted(() => ({ headers: new Headers() }));
vi.mock("next/headers", () => ({ headers: async () => permintaan.headers }));
vi.mock("next/cache", () => ({ revalidatePath: () => undefined }));

beforeEach(kosongkan);

async function petugas(peran: Peran, nama = `Uji ${peran}`): Promise<Petugas> {
  return { ...(await buatAkunUji({ peran, nama })), peran };
}

const baca = async (id: string) => (await ambilDb().select().from(user).where(eq(user.id, id)))[0]!;
const jumlahCatatan = async () => (await ambilDb().select({ n: count() }).from(logAudit))[0]!.n;
const tokenDari = (tautan: string) => new URL(tautan).pathname.split("/").at(-1)!;

describe("buatAkun", () => {
  it("memberi tautan undangan yang bisa dipakai dan mencatatnya", async () => {
    const admin = await petugas("admin");
    const hasil = await buatAkun(admin, { nama: "Sari", email: "Sari@Uji.ID", peran: "staf" });
    if (!hasil.ok || !hasil.tautan) throw new Error("Tautan tidak dibuat.");
    expect(hasil.tautan).toMatch(/^http:\/\/localhost:3001\/admin\/undangan\//);
    expect(await pakaiUndangan(tokenDari(hasil.tautan), "kata-sandi-yang-baru")).toBe("berhasil");
    expect((await new PerambanUji().masuk("sari@uji.id", "kata-sandi-yang-baru")).status).toBe(200);
    const { baris } = await ambilRiwayat({ halaman: 1 });
    expect(baris.at(-1)).toMatchObject({ namaPelaku: admin.nama, aksi: "akun.buat", objek: "Sari", rincian: { peran: "staf" } });
  });

  it("menolak email yang sudah dipakai, tanpa membedakan huruf besar", async () => {
    const admin = await petugas("admin");
    const hasil = await buatAkun(admin, { nama: "Lain", email: admin.email.toUpperCase(), peran: "staf" });
    expect(hasil).toEqual({ ok: false, sebab: "email_terpakai" });
    expect(await jumlahCatatan()).toBe(0);
  });
});

describe("ubahPeran", () => {
  it("mengubah dan mencatat peran lama dan baru", async () => {
    const [admin, staf] = [await petugas("admin"), await petugas("staf")];
    expect(await ubahPeran(admin, staf.id, "kurator")).toEqual({ ok: true });
    expect((await baca(staf.id)).peran).toBe("kurator");
    const { baris } = await ambilRiwayat({ halaman: 1 });
    expect(baris).toHaveLength(1);
    expect(baris[0]).toMatchObject({ aksi: "akun.ubah_peran", rincian: { dari: "staf", ke: "kurator" } });
  });

  it("tidak mencatat bila perannya sama", async () => {
    const [admin, staf] = [await petugas("admin"), await petugas("staf")];
    expect(await ubahPeran(admin, staf.id, "staf")).toEqual({ ok: true });
    expect(await jumlahCatatan()).toBe(0);
  });

  it("menyisakan satu admin saat dua admin saling menurunkan", async () => {
    const [a, b] = [await petugas("admin", "A"), await petugas("admin", "B")];
    const hasil = await Promise.all([ubahPeran(a, b.id, "staf"), ubahPeran(b, a.id, "staf")]);
    expect(hasil.filter((h) => h.ok)).toHaveLength(1);
    const admin = await ambilDb().select().from(user).where(and(eq(user.peran, "admin"), eq(user.aktif, true)));
    expect(admin).toHaveLength(1);
    expect(await jumlahCatatan()).toBe(1);
  });
});

describe("aturAktif", () => {
  it("menonaktifkan, mengakhiri sesi, lalu mengaktifkan lagi", async () => {
    const [admin, staf] = [await petugas("admin"), await petugas("staf")];
    await new PerambanUji().masuk(staf.email);
    expect(await aturAktif(admin, staf.id, false)).toEqual({ ok: true });
    expect(await ambilDb().select().from(session)).toEqual([]);
    expect((await baca(staf.id)).aktif).toBe(false);
    expect(await aturAktif(admin, staf.id, true)).toEqual({ ok: true });
    expect((await ambilRiwayat({ halaman: 1 })).baris.map((b) => b.aksi)).toEqual(["akun.aktifkan", "akun.nonaktifkan"]);
  });
});

it("aturUlangDuaLangkah menghapus rahasia lama dan sesi", async () => {
  const [admin, staf] = [await petugas("admin"), await petugas("staf")];
  const peramban = new PerambanUji();
  await peramban.masuk(staf.email);
  await peramban.pasangDuaLangkah();
  expect(await aturUlangDuaLangkah(admin, staf.id)).toEqual({ ok: true });
  expect(await ambilDb().select().from(twoFactor)).toEqual([]);
  expect(await ambilDb().select().from(session)).toEqual([]);
  expect((await baca(staf.id)).twoFactorEnabled).toBe(false);
  expect((await ambilRiwayat({ halaman: 1 })).baris[0]).toMatchObject({ namaPelaku: admin.nama, aksi: "akun.atur_ulang_2fa" });
});

describe("undangUlang", () => {
  it("memberi tautan baru", async () => {
    const [admin, staf] = [await petugas("admin"), await petugas("staf")];
    const hasil = await undangUlang(admin, staf.id);
    if (!hasil.ok || !hasil.tautan) throw new Error("Tautan tidak dibuat.");
    expect(await jumlahCatatan()).toBe(1);
    expect(await pakaiUndangan(tokenDari(hasil.tautan), "kata-sandi-yang-baru")).toBe("berhasil");
  });

  it("menolak akun nonaktif", async () => {
    const admin = await petugas("admin");
    const { id } = await buatAkunUji({ aktif: false });
    expect(await undangUlang(admin, id)).toEqual({ ok: false, sebab: "tidak_ada" });
  });
});

it("menolak perubahan yang mengunci dasbor atau menuju akun yang tidak ada, tanpa mencatat", async () => {
  const [admin, staf] = [await petugas("admin"), await petugas("staf")];
  const tolak = (sebab: string) => ({ ok: false, sebab });
  expect(await ubahPeran(admin, admin.id, "staf")).toEqual(tolak("diri_sendiri"));
  expect(await aturAktif(admin, admin.id, false)).toEqual(tolak("diri_sendiri"));
  expect(await ubahPeran(staf, admin.id, "staf")).toEqual(tolak("admin_terakhir"));
  expect(await aturAktif(staf, admin.id, false)).toEqual(tolak("admin_terakhir"));
  expect(await ubahPeran(admin, "tidak-ada", "staf")).toEqual(tolak("tidak_ada"));
  expect(await aturAktif(admin, "tidak-ada", false)).toEqual(tolak("tidak_ada"));
  expect(await aturUlangDuaLangkah(admin, "tidak-ada")).toEqual(tolak("tidak_ada"));
  expect(await undangUlang(admin, "tidak-ada")).toEqual(tolak("tidak_ada"));
  expect(await jumlahCatatan()).toBe(0);
});

describe("server action kelola akun", () => {
  function formulir(isi: Record<string, string>): FormData {
    const data = new FormData();
    for (const [nama, nilai] of Object.entries(isi)) data.set(nama, nilai);
    return data;
  }

  async function sebagai(peran: Peran) {
    const akun = await petugas(peran);
    const peramban = new PerambanUji();
    await peramban.masuk(akun.email);
    await peramban.pasangDuaLangkah();
    permintaan.headers = peramban.headers;
  }

  it.each(["staf", "kurator"] as const)("ditolak untuk %s tanpa mengubah data", async (peran) => {
    const sasaran = await petugas("staf", "Sasaran");
    await sebagai(peran);
    const [akunAwal, catatanAwal] = [await ambilDb().select().from(user).orderBy(user.id), await jumlahCatatan()];
    const isi = formulir({ akunId: sasaran.id, nama: "X", email: "x@uji.id", peran: "admin", aktif: "tidak" });
    expect(Object.keys(aksi)).toHaveLength(5);
    for (const satu of Object.values(aksi)) {
      await expect(satu({ galat: null }, isi)).rejects.toMatchObject({ digest: expect.stringContaining("404") });
    }
    expect(await ambilDb().select().from(user).orderBy(user.id)).toEqual(akunAwal);
    expect(await jumlahCatatan()).toBe(catatanAwal);
  });

  it("berjalan untuk admin dan menolak isian tidak sah", async () => {
    await sebagai("admin");
    const awal = { galat: null };
    const baik = await aksi.aksiBuatAkun(awal, formulir({ nama: " Sari ", email: "sari@uji.id", peran: "staf" }));
    expect(baik).toMatchObject({ galat: null, tautan: expect.stringContaining("/admin/undangan/") });
    const buruk = await aksi.aksiBuatAkun(awal, formulir({ nama: "", email: "bukan-email", peran: "raja" }));
    expect(buruk.galat).toBeTruthy();
    expect(buruk.tautan).toBeUndefined();
  });
});
