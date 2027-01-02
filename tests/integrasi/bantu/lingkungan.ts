import { existsSync } from "node:fs";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const alamatUji = process.env.SIGER_DB_UJI_APLIKASI;
if (!alamatUji || new URL(alamatUji).pathname !== "/siger_uji") {
  throw new Error("Tes integrasi hanya boleh memakai database siger_uji. Jalankan npm run db:siapkan dan db:nyala.");
}
process.env.SIGER_DB_APLIKASI = alamatUji;
process.env.SIGER_ALAMAT_SITUS = "http://localhost:3000";
