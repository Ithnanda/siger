// Pemakaian: node scripts/database/daya.ts nyala|mati
import { FOLDER_DATA, matikan, nyalakan, PORT } from "./klaster.ts";

const perintah = process.argv[2];
if (perintah === "nyala") {
  nyalakan();
  console.log(`Database SIGER menyala di 127.0.0.1:${PORT} (${FOLDER_DATA}).`);
} else if (perintah === "mati") {
  matikan();
  console.log("Database SIGER mati.");
} else {
  console.error("Pakai: node scripts/database/daya.ts nyala|mati");
  process.exit(1);
}
