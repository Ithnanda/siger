// Membuat klaster, user, dan database SIGER di laptop pengembang. Tidak menghapus atau menimpa apa pun.
import { randomBytes } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import pg from "pg";
import { FILE_SANDI_SUPER, FOLDER_DATA, jalankan, nyalakan, PORT } from "./klaster.ts";

const FILE_ENV = ".env.local";
const NAMA_DATABASE = ["siger_dev", "siger_uji"] as const;

const sandiAcak = () => randomBytes(24).toString("base64url");
const alamat = (user: string, sandi: string, database: string) =>
  `postgres://${user}:${sandi}@127.0.0.1:${PORT}/${database}`;

function berhentiBilaSudahAda() {
  const sudahAda = [
    existsSync(FOLDER_DATA) && FOLDER_DATA,
    existsSync(FILE_ENV) && readFileSync(FILE_ENV, "utf8").includes("SIGER_DB_") && FILE_ENV,
  ].filter(Boolean);
  if (sudahAda.length === 0) return;
  console.error(`Sudah pernah disiapkan: ${sudahAda.join(", ")}. Tidak ada yang diubah.`);
  process.exit(1);
}

function buatKlaster(): string {
  const sandiSuper = sandiAcak();
  mkdirSync(path.dirname(FILE_SANDI_SUPER), { recursive: true });
  writeFileSync(FILE_SANDI_SUPER, sandiSuper, { mode: 0o600 });
  const kode = jalankan("initdb", [
    ...["-D", FOLDER_DATA, "-U", "siger_super", "-E", "UTF8", "--locale=C", "-A", "scram-sha-256"],
    `--pwfile=${FILE_SANDI_SUPER}`,
  ]);
  if (kode !== 0) throw new Error("initdb gagal.");
  appendFileSync(
    path.join(FOLDER_DATA, "postgresql.conf"),
    `\nlisten_addresses = '127.0.0.1'\nport = ${PORT}\ntimezone = 'UTC'\n`,
  );
  return sandiSuper;
}

async function buatUserDanDatabase(sandiSuper: string, sandiPemilik: string, sandiApp: string) {
  const klien = new pg.Client({ connectionString: alamat("siger_super", sandiSuper, "postgres") });
  await klien.connect();
  try {
    // Kata sandi base64url tidak memuat kutip; CREATE ROLE tidak menerima parameter.
    await klien.query(`CREATE ROLE siger_pemilik LOGIN PASSWORD '${sandiPemilik}'`);
    await klien.query(`CREATE ROLE siger_app LOGIN PASSWORD '${sandiApp}'`);
    for (const nama of NAMA_DATABASE) {
      await klien.query(`CREATE DATABASE ${nama} OWNER siger_pemilik`);
      await klien.query(`REVOKE ALL ON DATABASE ${nama} FROM PUBLIC`);
      await klien.query(`GRANT CONNECT ON DATABASE ${nama} TO siger_app`);
    }
  } finally {
    await klien.end();
  }
}

berhentiBilaSudahAda();
const sandiSuper = buatKlaster();
nyalakan();
const [sandiPemilik, sandiApp] = [sandiAcak(), sandiAcak()];
await buatUserDanDatabase(sandiSuper, sandiPemilik, sandiApp);

const isiEnv = [
  "# Hanya untuk laptop pengembang. Dibuat oleh npm run db:siapkan.",
  `SIGER_DB_APLIKASI=${alamat("siger_app", sandiApp, "siger_dev")}`,
  `SIGER_DB_MIGRASI=${alamat("siger_pemilik", sandiPemilik, "siger_dev")}`,
  `SIGER_DB_UJI_APLIKASI=${alamat("siger_app", sandiApp, "siger_uji")}`,
  `SIGER_DB_UJI_MIGRASI=${alamat("siger_pemilik", sandiPemilik, "siger_uji")}`,
  `SIGER_AUTH_RAHASIA=${randomBytes(32).toString("base64url")}`,
  "SIGER_ALAMAT_DASBOR=http://localhost:3001",
  "",
].join("\n");
appendFileSync(FILE_ENV, isiEnv, { mode: 0o600 });
console.log(`Selesai. Alamat database ditulis ke ${FILE_ENV}. Lanjutkan dengan npm run db:migrasi.`);
