import { eq } from "drizzle-orm";
import { beforeEach, describe, expect, it } from "vitest";
import { ambilDb } from "@/bersama/database/koneksi";
import { session, undangan, user } from "@/bersama/database/skema";
import { buatUndangan, cekUndangan, pakaiUndangan } from "@/fitur/akun/undangan";
import { ambilRiwayat } from "@/fitur/riwayat/ambil";
import { buatAkunUji, PerambanUji } from "../bantu/akun";
import { kosongkan } from "../bantu/data";

const SANDI_BARU = "kata-sandi-yang-baru";

beforeEach(kosongkan);

async function undang() {
  const akun = await buatAkunUji({ nama: "Sari Uji" });
  const token = await ambilDb().transaction((tx) => buatUndangan(tx, akun.id, "baru"));
  return { akun, token };
}

describe("undangan", () => {
  it("tidak habis karena halamannya dibuka berkali-kali", async () => {
    const { akun, token } = await undang();
    for (let i = 0; i < 3; i++) expect(await cekUndangan(token)).toEqual({ nama: "Sari Uji" });
    expect(await pakaiUndangan(token, SANDI_BARU)).toBe("berhasil");
    expect((await new PerambanUji().masuk(akun.email, SANDI_BARU)).status).toBe(200);
  });

  it("hanya bisa dipakai sekali", async () => {
    const { token } = await undang();
    await pakaiUndangan(token, SANDI_BARU);
    expect(await pakaiUndangan(token, "kata-sandi-lainnya")).toBe("tidak_berlaku");
    expect(await cekUndangan(token)).toBeNull();
  });

  it("tetap sekali pakai saat dikirim bersamaan", async () => {
    const { token } = await undang();
    const hasil = await Promise.all([pakaiUndangan(token, SANDI_BARU), pakaiUndangan(token, SANDI_BARU)]);
    expect(hasil.sort()).toEqual(["berhasil", "tidak_berlaku"]);
  });

  it("berlaku 24 jam", async () => {
    const { token } = await undang();
    const [baris] = await ambilDb().select().from(undangan);
    const jam = (baris!.kedaluwarsa.getTime() - Date.now()) / 3_600_000;
    expect(jam).toBeGreaterThan(23.9);
    expect(jam).toBeLessThanOrEqual(24);
    await ambilDb().update(undangan).set({ kedaluwarsa: new Date(Date.now() - 1000) });
    expect(await pakaiUndangan(token, SANDI_BARU)).toBe("tidak_berlaku");
  });

  it("dibatalkan oleh undangan yang lebih baru", async () => {
    const { akun, token } = await undang();
    const tokenBaru = await ambilDb().transaction((tx) => buatUndangan(tx, akun.id, "atur_ulang"));
    expect(await pakaiUndangan(token, SANDI_BARU)).toBe("tidak_berlaku");
    expect(await pakaiUndangan(tokenBaru, SANDI_BARU)).toBe("berhasil");
  });

  it("tidak berlaku untuk akun nonaktif", async () => {
    const { akun, token } = await undang();
    await ambilDb().update(user).set({ aktif: false }).where(eq(user.id, akun.id));
    expect(await cekUndangan(token)).toBeNull();
    expect(await pakaiUndangan(token, SANDI_BARU)).toBe("tidak_berlaku");
  });

  it("tidak menyimpan token apa adanya", async () => {
    const { token } = await undang();
    expect(JSON.stringify(await ambilDb().select().from(undangan))).not.toContain(token);
  });

  it("mengakhiri sesi lama dan tercatat di riwayat", async () => {
    const { akun, token } = await undang();
    await new PerambanUji().masuk(akun.email);
    await pakaiUndangan(token, SANDI_BARU);
    expect(await ambilDb().select().from(session)).toEqual([]);
    const { baris } = await ambilRiwayat({ halaman: 1 });
    expect(baris.map((b) => [b.namaPelaku, b.aksi])).toEqual([["Sari Uji", "akun.pasang_sandi"]]);
  });
});

it("pemasangan dua langkah tercatat di riwayat", async () => {
  const akun = await buatAkunUji({ nama: "Budi Uji" });
  const peramban = new PerambanUji();
  await peramban.masuk(akun.email);
  await peramban.pasangDuaLangkah();
  const { baris } = await ambilRiwayat({ halaman: 1 });
  expect(baris.map((b) => [b.namaPelaku, b.aksi])).toEqual([["Budi Uji", "akun.pasang_2fa"]]);
});
