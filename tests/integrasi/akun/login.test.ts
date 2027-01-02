import { eq } from "drizzle-orm";
import { beforeEach, describe, expect, it } from "vitest";
import { ambilDb } from "@/bersama/database/koneksi";
import { account, session, twoFactor } from "@/bersama/database/skema";
import { kodeTotp } from "../../../scripts/akun/totp";
import { buatAkunUji, PerambanUji, SANDI } from "../bantu/akun";
import { kosongkan } from "../bantu/data";

beforeEach(kosongkan);

const jumlahSesi = async () => (await ambilDb().select().from(session)).length;

describe("login", () => {
  it("menjawab sama untuk kata sandi salah dan email tak dikenal", async () => {
    const { email } = await buatAkunUji();
    const salahSandi = await new PerambanUji().masuk(email, "bukan-kata-sandinya");
    const takDikenal = await new PerambanUji().masuk("tidak-ada@uji.id", "bukan-kata-sandinya");
    expect(salahSandi.status).toBe(401);
    expect(takDikenal.status).toBe(401);
    expect(await takDikenal.text()).toBe(await salahSandi.text());
  });

  it("menolak percobaan keenam dari alamat yang sama", async () => {
    const peramban = new PerambanUji();
    const status: number[] = [];
    for (let i = 0; i < 6; i++) status.push((await peramban.masuk("x@uji.id", "salah-salah-salah")).status);
    expect(status).toEqual([401, 401, 401, 401, 401, 429]);
  });

  it("tidak memberi sesi ke akun nonaktif", async () => {
    const { email } = await buatAkunUji({ aktif: false });
    const jawaban = await new PerambanUji().masuk(email);
    expect(jawaban.ok).toBe(false);
    expect(jawaban.headers.getSetCookie().filter((kue) => kue.includes("session_token=") && !/max-age=0/i.test(kue))).toEqual([]);
    expect(await jumlahSesi()).toBe(0);
  });

  it("memasang cookie HttpOnly dan SameSite=Lax dengan masa 8 jam", async () => {
    const { email } = await buatAkunUji();
    const kue = (await new PerambanUji().masuk(email)).headers.getSetCookie().find((k) => k.includes("session_token="))!;
    expect(kue).toMatch(/httponly/i);
    expect(kue).toMatch(/samesite=lax/i);
    expect(kue).toMatch(/max-age=28800/i);
  });

  it("pendaftaran sendiri tertutup juga di dalam Better Auth", async () => {
    const jawaban = await new PerambanUji().kirim("/sign-up/email", { name: "X", email: "x@uji.id", password: SANDI });
    expect(jawaban.ok).toBe(false);
  });
});

describe("dua langkah", () => {
  it("meminta kode sebelum memberi sesi", async () => {
    const { email } = await buatAkunUji();
    const { rahasia } = await pasang(email);
    await ambilDb().delete(session);

    const peramban = new PerambanUji();
    const jawaban = await (await peramban.masuk(email)).json();
    expect(jawaban.twoFactorRedirect).toBe(true);
    expect(await jumlahSesi()).toBe(0);

    expect((await peramban.kirim("/two-factor/verify-totp", { code: kodeTotp(rahasia) })).status).toBe(200);
    expect(await jumlahSesi()).toBe(1);
  });

  it("menolak permintaan mengingat perangkat", async () => {
    const { email } = await buatAkunUji();
    const { rahasia } = await pasang(email);
    const peramban = new PerambanUji();
    await peramban.masuk(email);
    const jawaban = await peramban.kirim("/two-factor/verify-totp", { code: kodeTotp(rahasia), trustDevice: true });
    expect(jawaban.status).toBe(400);
  });

  it("tidak bisa dipasang ulang setelah aktif", async () => {
    const { email } = await buatAkunUji();
    const peramban = new PerambanUji();
    await peramban.masuk(email);
    await peramban.pasangDuaLangkah();
    const jawaban = await peramban.kirim("/two-factor/enable", { password: SANDI });
    expect(jawaban.status).toBe(400);
  });

  it("kode cadangan hanya berlaku sekali", async () => {
    const { email } = await buatAkunUji();
    const { kodeCadangan } = await pasang(email);
    const pakai = async () => {
      const peramban = new PerambanUji();
      await peramban.masuk(email);
      return (await peramban.kirim("/two-factor/verify-backup-code", { code: kodeCadangan[0] })).ok;
    };
    expect([await pakai(), await pakai()]).toEqual([true, false]);
  });
});

describe("penyimpanan", () => {
  it("tidak menyimpan kata sandi atau rahasia TOTP apa adanya", async () => {
    const { id, email } = await buatAkunUji();
    const { rahasia } = await pasang(email);
    const [akun] = await ambilDb().select().from(account).where(eq(account.userId, id));
    const [duaLangkah] = await ambilDb().select().from(twoFactor).where(eq(twoFactor.userId, id));
    expect(akun?.password).not.toContain(SANDI);
    expect(duaLangkah?.secret).toBeTruthy();
    expect(duaLangkah?.secret).not.toContain(rahasia);
  });
});

async function pasang(email: string) {
  const peramban = new PerambanUji();
  await peramban.masuk(email);
  return peramban.pasangDuaLangkah();
}
