// Klaster PostgreSQL khusus SIGER di laptop pengembang. Server PostgreSQL lain di laptop ini tidak disentuh.
import { spawnSync } from "node:child_process";
import path from "node:path";

export const FOLDER_ASET = process.env.SIGER_FOLDER_ASET ?? "C:/siger-aset";
export const FOLDER_DATA = path.join(FOLDER_ASET, "database");
export const FILE_SANDI_SUPER = path.join(FOLDER_ASET, "rahasia", "postgres-super.txt");
export const PORT = 5433;

const FOLDER_PROGRAM = process.env.SIGER_FOLDER_POSTGRES ?? "C:/Program Files/PostgreSQL/18/bin";

export function jalankan(program: "initdb" | "pg_ctl", argumen: string[]): number {
  // stdio "ignore" untuk pg_ctl start: server mewarisi pipa dan membuat perintah ini tidak pernah selesai.
  const hasil = spawnSync(path.join(FOLDER_PROGRAM, program), argumen, {
    stdio: program === "pg_ctl" ? "ignore" : "inherit",
    windowsHide: true,
  });
  if (hasil.error) throw hasil.error;
  return hasil.status ?? 1;
}

export function menyala(): boolean {
  return jalankan("pg_ctl", ["status", "-D", FOLDER_DATA]) === 0;
}

export function nyalakan(): void {
  if (menyala()) return;
  const kode = jalankan("pg_ctl", ["start", "-w", "-D", FOLDER_DATA, "-l", path.join(FOLDER_ASET, "database.log")]);
  if (kode !== 0) throw new Error(`Database tidak bisa dinyalakan. Lihat ${path.join(FOLDER_ASET, "database.log")}`);
}

export function matikan(): void {
  if (menyala()) jalankan("pg_ctl", ["stop", "-w", "-m", "fast", "-D", FOLDER_DATA]);
}
