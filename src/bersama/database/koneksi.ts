import "server-only";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { bacaAlamatDatabase } from "./env";
import * as skema from "./skema";

export type Database = NodePgDatabase<typeof skema>;
export type Transaksi = Parameters<Parameters<Database["transaction"]>[0]>[0];

// Disimpan di globalThis supaya muat ulang `next dev` tidak membuka kumpulan koneksi baru setiap kali.
const penyimpan = globalThis as typeof globalThis & { sigerPool?: Pool };

export function ambilPool(): Pool {
  penyimpan.sigerPool ??= new Pool({ connectionString: bacaAlamatDatabase(), max: 10 });
  return penyimpan.sigerPool;
}

let siap: Database | undefined;

export function ambilDb(): Database {
  siap ??= drizzle(ambilPool(), { schema: skema });
  return siap;
}
