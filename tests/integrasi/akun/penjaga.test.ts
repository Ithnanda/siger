import { eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ambilDb } from "@/bersama/database/koneksi";
import { session, user } from "@/bersama/database/skema";
import { periksaSesi } from "@/fitur/akun/penjaga";
import { buatAkunUji, PerambanUji } from "../bantu/akun";
import { kosongkan } from "../bantu/data";

beforeEach(kosongkan);
afterEach(() => vi.unstubAllEnvs());

async function masukLengkap(peran: "staf" | "admin" = "staf") {
  const akun = await buatAkunUji({ peran });
  const peramban = new PerambanUji();
  await peramban.masuk(akun.email);
  await peramban.pasangDuaLangkah();
  return { akun, peramban };
}

describe("periksaSesi", () => {
  it("menolak permintaan tanpa cookie", async () => {
    expect(await periksaSesi(new Headers())).toEqual({ jenis: "ditolak" });
  });

  it("membedakan akun yang belum memasang dua langkah", async () => {
    const akun = await buatAkunUji();
    const peramban = new PerambanUji();
    await peramban.masuk(akun.email);
    expect(await periksaSesi(peramban.headers)).toMatchObject({ jenis: "belum_2fa", petugas: { id: akun.id } });
  });

  it("mengenali petugas yang sudah masuk lengkap", async () => {
    const { akun, peramban } = await masukLengkap();
    expect(await periksaSesi(peramban.headers)).toEqual({
      jenis: "masuk",
      petugas: { id: akun.id, nama: akun.nama, email: akun.email, peran: "staf" },
    });
  });

  it("langsung menolak akun yang dinonaktifkan saat sedang masuk", async () => {
    const { akun, peramban } = await masukLengkap();
    await ambilDb().update(user).set({ aktif: false }).where(eq(user.id, akun.id));
    expect(await periksaSesi(peramban.headers)).toEqual({ jenis: "ditolak" });
  });

  it("langsung mengikuti peran yang baru", async () => {
    const { akun, peramban } = await masukLengkap("admin");
    await ambilDb().update(user).set({ peran: "staf" }).where(eq(user.id, akun.id));
    expect(await periksaSesi(peramban.headers)).toMatchObject({ jenis: "masuk", petugas: { peran: "staf" } });
  });

  it("menolak sesi yang sudah lewat waktunya", async () => {
    const { peramban } = await masukLengkap();
    await ambilDb().update(session).set({ expiresAt: new Date(Date.now() - 1000) });
    expect(await periksaSesi(peramban.headers)).toEqual({ jenis: "ditolak" });
  });

  it("tidak menghabiskan jatah perpanjangan cookie, yang hanya bisa dikirim lewat get-session", async () => {
    const { peramban } = await masukLengkap();
    const sepuluhMenitLalu = Date.now() - 10 * 60 * 1000;
    await ambilDb().update(session).set({ expiresAt: new Date(sepuluhMenitLalu + 8 * 60 * 60 * 1000) });
    await periksaSesi(peramban.headers);
    const kue = (await peramban.kirim("/get-session")).headers.getSetCookie().join();
    expect(kue).toMatch(/session_token=[^,]*max-age=28800/i);
  });

  it("menolak cookie sah di server publik", async () => {
    const { peramban } = await masukLengkap("admin");
    vi.stubEnv("SIGER_PINTU", "");
    expect(await periksaSesi(peramban.headers)).toEqual({ jenis: "ditolak" });
  });
});
