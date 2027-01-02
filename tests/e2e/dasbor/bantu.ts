import { createHash, randomBytes, randomInt, randomUUID } from "node:crypto";
import { expect, type Page } from "@playwright/test";
import { hashPassword, symmetricEncrypt } from "better-auth/crypto";
import pg from "pg";
import { kodeTotp } from "../../../scripts/akun/totp";

export const SANDI = "sandi-uji-yang-panjang";
export type Peran = "staf" | "kurator" | "admin";
export type AkunE2e = { id: string; nama: string; email: string; kunciTotp: Buffer };

async function denganDatabase<T>(kerja: (klien: pg.Client) => Promise<T>): Promise<T> {
  const alamat = process.env.SIGER_DB_UJI_APLIKASI ?? "";
  if (!alamat.endsWith("/siger_uji")) throw new Error("Tes browser dasbor hanya boleh memakai siger_uji.");
  const klien = new pg.Client({ connectionString: alamat });
  await klien.connect();
  try {
    return await kerja(klien);
  } finally {
    await klien.end();
  }
}

export async function buatUndanganE2e(nama: string): Promise<{ email: string; jalur: string }> {
  const id = randomUUID();
  const token = randomBytes(32).toString("base64url");
  await denganDatabase(async (klien) => {
    await klien.query(`INSERT INTO "user" (id, name, email, peran) VALUES ($1, $2, $3, 'staf')`, [id, nama, `${id}@uji.id`]);
    await klien.query(
      `INSERT INTO undangan (akun_id, jenis, hash_token, kedaluwarsa) VALUES ($1, 'baru', $2, now() + interval '1 hour')`,
      [id, createHash("sha256").update(token).digest("hex")],
    );
  });
  return { email: `${id}@uji.id`, jalur: `/admin/undangan/${token}` };
}

export async function buatAkunE2e(peran: Peran, nama = `Petugas ${randomInt(1e6)}`): Promise<AkunE2e> {
  const id = randomUUID();
  const email = `${id}@uji.id`;
  const kunciTotp = randomBytes(16).toString("hex");
  const key = process.env.SIGER_AUTH_RAHASIA ?? "";
  const [sandi, rahasia, cadangan] = await Promise.all([
    hashPassword(SANDI),
    symmetricEncrypt({ key, data: kunciTotp }),
    symmetricEncrypt({ key, data: "[]" }),
  ]);
  await denganDatabase(async (klien) => {
    await klien.query(
      `INSERT INTO "user" (id, name, email, peran, two_factor_enabled) VALUES ($1, $2, $3, $4, true)`,
      [id, nama, email, peran],
    );
    await klien.query(
      `INSERT INTO account (id, account_id, provider_id, user_id, password) VALUES ($1, $2, 'credential', $2, $3)`,
      [randomUUID(), id, sandi],
    );
    await klien.query(`INSERT INTO two_factor (id, secret, backup_codes, user_id) VALUES ($1, $2, $3, $4)`, [
      randomUUID(),
      rahasia,
      cadangan,
      id,
    ]);
  });
  return { id, nama, email, kunciTotp: Buffer.from(kunciTotp) };
}

// Alamat IP acak supaya batas percobaan login satu tes tidak memblokir tes lain.
export async function pakaiIpSendiri(page: Page): Promise<void> {
  const ip = [10, randomInt(256), randomInt(256), randomInt(1, 255)].join(".");
  await page.context().setExtraHTTPHeaders({ "x-real-ip": ip });
}

export async function masukCepat(page: Page, akun: AkunE2e): Promise<void> {
  await pakaiIpSendiri(page);
  const headers = { origin: "http://localhost:3100" };
  const satu = await page.request.post("/api/auth/sign-in/email", { headers, data: { email: akun.email, password: SANDI } });
  expect(satu.status()).toBe(200);
  const dua = await page.request.post("/api/auth/two-factor/verify-totp", {
    headers,
    data: { code: kodeTotp(akun.kunciTotp) },
  });
  expect(dua.status()).toBe(200);
}
