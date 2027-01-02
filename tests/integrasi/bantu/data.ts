import pg from "pg";

// Membersihkan tabel butuh hak pemilik: siger_app sengaja tidak bisa menghapus riwayat.
export async function kosongkan(): Promise<void> {
  const alamat = process.env.SIGER_DB_UJI_MIGRASI;
  if (!alamat || new URL(alamat).pathname !== "/siger_uji") throw new Error("Bukan database uji.");
  const klien = new pg.Client({ connectionString: alamat });
  await klien.connect();
  try {
    await klien.query(
      'TRUNCATE log_audit, undangan, two_factor, session, account, verification, rate_limit, "user" RESTART IDENTITY',
    );
  } finally {
    await klien.end();
  }
}
