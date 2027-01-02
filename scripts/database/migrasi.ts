// Menjalankan migrasi SQL di folder drizzle/ sebagai pemilik database. Pemakaian: node --env-file=.env.local scripts/database/migrasi.ts
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import pg from "pg";

const TUJUAN = ["SIGER_DB_MIGRASI", "SIGER_DB_UJI_MIGRASI"] as const;
// Di server hanya SIGER_DB_MIGRASI yang diisi.
const terisi = TUJUAN.filter((nama) => process.env[nama]);
if (terisi.length === 0) {
  console.error(`Isi salah satu: ${TUJUAN.join(", ")}`);
  process.exit(1);
}

for (const nama of terisi) {
  const klien = new pg.Client({ connectionString: process.env[nama] });
  await klien.connect();
  try {
    await migrate(drizzle(klien), { migrationsFolder: "drizzle" });
    console.log(`${klien.database}: migrasi terpasang.`);
  } finally {
    await klien.end();
  }
}
