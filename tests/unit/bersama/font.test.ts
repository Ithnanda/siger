import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

const FOLDER = join(process.cwd(), "src", "bersama", "fonts");
const FONT = ["instrument-serif-400.woff2", "atkinson-400.woff2", "atkinson-600.woff2"];

test.each(FONT)("font %s di-host sendiri", (nama) => {
  expect(existsSync(join(FOLDER, nama))).toBe(true);
});

test("total ukuran font tetap dalam anggaran halaman < 1 MB (<= 150 KB)", () => {
  const total = FONT.reduce((jumlah, nama) => jumlah + statSync(join(FOLDER, nama)).size, 0);
  expect(total).toBeLessThanOrEqual(150 * 1024);
});

test.each(["OFL-InstrumentSerif.txt", "OFL-Atkinson.txt"])("lisensi %s ikut disertakan", (nama) => {
  expect(existsSync(join(FOLDER, nama))).toBe(true);
});
