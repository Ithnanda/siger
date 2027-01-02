// Menjalankan Next.js sebagai server dasbor, terpisah dari server publik. Pemakaian: node scripts/dasbor/jalankan.ts dev|start
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const mode = process.argv[2];
if (mode !== "dev" && mode !== "start") {
  console.error("Pakai: node scripts/dasbor/jalankan.ts dev|start");
  process.exit(1);
}

const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
// Hanya 127.0.0.1: dari luar, dasbor hanya bisa dicapai lewat reverse proxy.
const anak = spawn(process.execPath, [next, mode, "--port", "3001", "--hostname", "127.0.0.1"], {
  stdio: "inherit",
  env: { ...process.env, SIGER_PINTU: "dasbor" },
});
anak.on("exit", (kode) => process.exit(kode ?? 1));
