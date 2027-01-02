import { randomUUID } from "node:crypto";
import { ambilDb } from "@/bersama/database/koneksi";
import { account, user } from "@/bersama/database/skema";
import { ambilAuth } from "@/fitur/akun/auth";
import { kodeTotp } from "../../../scripts/akun/totp";

export const SANDI = "sandi-uji-yang-panjang";

type AkunUji = { id: string; nama: string; email: string };

export async function buatAkunUji(
  isi: { nama?: string; peran?: "staf" | "kurator" | "admin"; aktif?: boolean } = {},
): Promise<AkunUji> {
  const id = randomUUID();
  const akun = { id, nama: isi.nama ?? "Petugas Uji", email: `${id}@uji.id` };
  const { password } = await ambilAuth().$context;
  await ambilDb()
    .insert(user)
    .values({ id, name: akun.nama, email: akun.email, peran: isi.peran ?? "staf", aktif: isi.aktif ?? true });
  await ambilDb()
    .insert(account)
    .values({ id: randomUUID(), accountId: id, providerId: "credential", userId: id, password: await password.hash(SANDI) });
  return akun;
}

let nomorIp = 0;
// Setiap peramban uji memakai alamat sendiri supaya batas percobaan tes lain tidak ikut terhitung.
export class PerambanUji {
  private kue = new Map<string, string>();
  constructor(private ip = `10.0.${Math.floor(++nomorIp / 250)}.${(nomorIp % 250) + 1}`) {}

  get headers(): Headers {
    const headers = new Headers({ "x-real-ip": this.ip, origin: "http://localhost:3000" });
    if (this.kue.size > 0) headers.set("cookie", [...this.kue].map(([k, v]) => `${k}=${v}`).join("; "));
    return headers;
  }

  async kirim(jalur: string, isi?: object): Promise<Response> {
    const headers = this.headers;
    if (isi) headers.set("content-type", "application/json");
    const jawaban = await ambilAuth().handler(
      new Request(`http://localhost:3000/api/auth${jalur}`, {
        method: isi ? "POST" : "GET",
        headers,
        body: isi && JSON.stringify(isi),
      }),
    );
    for (const kue of jawaban.headers.getSetCookie()) {
      const [nama = "", ...sisa] = (kue.split(";")[0] ?? "").split("=");
      const nilai = sisa.join("=");
      if (nilai === "" || /max-age=0/i.test(kue)) this.kue.delete(nama);
      else this.kue.set(nama, nilai);
    }
    return jawaban;
  }

  masuk(email: string, password = SANDI) {
    return this.kirim("/sign-in/email", { email, password });
  }

  async pasangDuaLangkah(): Promise<{ rahasia: string; kodeCadangan: string[] }> {
    const jawaban = await (await this.kirim("/two-factor/enable", { password: SANDI })).json();
    const rahasia = new URL(jawaban.totpURI).searchParams.get("secret")!;
    const hasil = await this.kirim("/two-factor/verify-totp", { code: kodeTotp(rahasia) });
    if (!hasil.ok) throw new Error(`Pemasangan dua langkah gagal: ${hasil.status}`);
    return { rahasia, kodeCadangan: jawaban.backupCodes };
  }
}
