// Membuat akun contoh untuk mencoba dasbor di laptop, lalu mencetak cara masuknya. Aman dijalankan berulang kali.
// Pemakaian: npm run akun:contoh
import { createHmac, randomUUID } from "node:crypto";
import { hashPassword, symmetricEncrypt } from "better-auth/crypto";
import pg from "pg";
import { kodeTotp } from "./totp.ts";

const AKUN = [
  { nama: "Contoh Admin", email: "admin@siger.test", peran: "admin" },
  { nama: "Contoh Kurator", email: "kurator@siger.test", peran: "kurator" },
  { nama: "Contoh Staf", email: "staf@siger.test", peran: "staf" },
];

const { SIGER_DB_APLIKASI: database, SIGER_AUTH_RAHASIA: rahasia, SIGER_ALAMAT_SITUS: situs, NODE_ENV } = process.env;
if (!database || !rahasia || !situs) {
  console.error("Isi .env.local dulu dengan npm run db:siapkan.");
  process.exit(1);
}
const { hostname, pathname } = new URL(database);
if (NODE_ENV === "production" || hostname !== "127.0.0.1" || pathname !== "/siger_dev") {
  console.error("Akun contoh hanya boleh dibuat di database siger_dev di laptop.");
  process.exit(1);
}

// Diturunkan dari kunci laptop ini, jadi tidak ada kata sandi yang tertulis di repo publik.
const turunan = (guna: string) => createHmac("sha256", rahasia).update(`akun-contoh:${guna}`).digest("hex");
const sandi = `siger-${turunan("sandi").slice(0, 10)}`;
const kunciTotp = turunan("totp").slice(0, 32);

async function pasang(klien: pg.Client, akun: (typeof AKUN)[number], kunci: string, cadangan: string) {
  const { rows } = await klien.query<{ id: string; baru: boolean }>(
    `INSERT INTO "user" (id, name, email, peran, two_factor_enabled) VALUES ($1, $2, $3, $4, true)
     ON CONFLICT (email) DO UPDATE SET peran = EXCLUDED.peran, aktif = true, two_factor_enabled = true
     RETURNING id, xmax = 0 AS baru`,
    [randomUUID(), akun.nama, akun.email, akun.peran],
  );
  const { id, baru } = rows[0]!;
  await klien.query("DELETE FROM two_factor WHERE user_id = $1", [id]);
  await klien.query(
    `INSERT INTO account (id, account_id, provider_id, user_id, password) VALUES ($1, $2, 'credential', $2, $3)
     ON CONFLICT (id) DO UPDATE SET password = EXCLUDED.password`,
    [`contoh-${akun.peran}`, id, await hashPassword(sandi)],
  );
  await klien.query(`INSERT INTO two_factor (id, secret, backup_codes, user_id) VALUES ($1, $2, $3, $4)`, [
    randomUUID(),
    kunci,
    cadangan,
    id,
  ]);
  if (!baru) return;
  await klien.query(`INSERT INTO log_audit (nama_pelaku, aksi, objek, rincian) VALUES ('Sistem', 'akun.buat', $1, $2)`, [
    akun.nama,
    { peran: akun.peran },
  ]);
}

const klien = new pg.Client({ connectionString: database });
await klien.connect();
try {
  const [kunci, cadangan] = await Promise.all([
    symmetricEncrypt({ key: rahasia, data: kunciTotp }),
    symmetricEncrypt({ key: rahasia, data: "[]" }),
  ]);
  await klien.query("BEGIN");
  for (const akun of AKUN) await pasang(klien, akun, kunci, cadangan);
  await klien.query("COMMIT");
} finally {
  await klien.end();
}

const sisaDetik = 30 - (Math.floor(Date.now() / 1000) % 30);
console.log(`Buka       : ${new URL("/admin", situs).href}`);
for (const { email, peran } of AKUN) console.log(`${peran.padEnd(11)}: ${email}`);
console.log(`Kata sandi : ${sandi}  (sama untuk ketiganya)`);
console.log(`Kode       : ${kodeTotp(Buffer.from(kunciTotp))}  (berganti dalam ${sisaDetik} detik)`);
console.log("Kode sudah berganti? Jalankan perintah ini lagi.");
