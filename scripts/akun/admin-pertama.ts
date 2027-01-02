// Membuat akun admin pertama dan mencetak tautan undangannya.
// Pemakaian: npm run akun:admin-pertama -- "Nama Lengkap" email@contoh.id
import { createHash, randomBytes, randomUUID } from "node:crypto";
import pg from "pg";
import { z } from "zod";

const isian = z
  .tuple([z.string().trim().min(1).max(100), z.email().toLowerCase()])
  .safeParse(process.argv.slice(2));
const { SIGER_DB_APLIKASI: database, SIGER_ALAMAT_DASBOR: dasbor } = process.env;
if (!isian.success || !database || !dasbor) {
  console.error('Pakai: npm run akun:admin-pertama -- "Nama Lengkap" email@contoh.id');
  console.error("Variabel SIGER_DB_APLIKASI dan SIGER_ALAMAT_DASBOR harus terisi.");
  process.exit(1);
}

const [nama, email] = isian.data;
const id = randomUUID();
const token = randomBytes(32).toString("base64url");
const klien = new pg.Client({ connectionString: database });
await klien.connect();
try {
  const { rowCount } = await klien.query(`SELECT 1 FROM "user" WHERE peran = 'admin' AND aktif LIMIT 1`);
  if (rowCount) {
    console.error("Sudah ada admin aktif. Tambah akun lain lewat menu Akun di dasbor.");
    process.exitCode = 1;
  } else {
    await klien.query("BEGIN");
    await klien.query(`INSERT INTO "user" (id, name, email, peran) VALUES ($1, $2, $3, 'admin')`, [id, nama, email]);
    await klien.query(
      `INSERT INTO undangan (akun_id, jenis, hash_token, kedaluwarsa) VALUES ($1, 'baru', $2, now() + interval '24 hours')`,
      [id, createHash("sha256").update(token).digest("hex")],
    );
    await klien.query(
      `INSERT INTO log_audit (nama_pelaku, aksi, objek, rincian) VALUES ('Sistem', 'akun.buat', $1, '{"peran":"admin"}')`,
      [nama],
    );
    await klien.query("COMMIT");
    console.log(`Akun dibuat. Buka tautan ini dalam 24 jam untuk membuat kata sandi:`);
    console.log(new URL(`/admin/undangan/${token}`, dasbor).href);
  }
} finally {
  await klien.end();
}
