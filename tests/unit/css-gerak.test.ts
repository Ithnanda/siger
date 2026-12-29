import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

const CSS = readFileSync(join(process.cwd(), "src", "app", "globals.css"), "utf8");
const PENJAGA = "@supports (animation-timeline: view())";

// Isi setiap blok yang dibuka `awal`, sampai kurung tutup pasangannya.
function buangBlok(css: string, awal: string): string {
  let sisa = css;
  for (let mulai = sisa.indexOf(awal); mulai !== -1; mulai = sisa.indexOf(awal)) {
    let i = sisa.indexOf("{", mulai) + 1;
    for (let dalam = 1; dalam > 0; i++) {
      if (sisa[i] === "{") dalam++;
      if (sisa[i] === "}") dalam--;
    }
    sisa = sisa.slice(0, mulai) + sisa.slice(i);
  }
  return sisa;
}

test("animasi gulir hanya dipasang bila browser mendukungnya, supaya isi tidak hilang di browser lama", () => {
  expect(CSS).toContain(PENJAGA);
  expect(buangBlok(CSS, PENJAGA)).not.toMatch(/animation-(timeline|range)\s*:/);
});

test("tidak ada animasi yang berulang terus", () => {
  expect(CSS).not.toContain("infinite");
});
