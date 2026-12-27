import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { beforeEach, expect, test } from "vitest";

const SKRIP = readFileSync(join(process.cwd(), "public", "tema-awal.js"), "utf8");

type Simpanan = string | null | "melempar";

function jalankan(simpanan: Simpanan, gelap: boolean) {
  const window = {
    localStorage: {
      getItem(kunci: string) {
        if (simpanan === "melempar") throw new Error("SecurityError: localStorage dilarang");
        return kunci === "siger:tampilan" ? simpanan : null;
      },
    },
    matchMedia: (kueri: string) => ({ matches: gelap && kueri === "(prefers-color-scheme: dark)" }),
  };
  runInNewContext(SKRIP, { window, document });
  const html = document.documentElement;
  return [html.getAttribute("data-tema"), html.getAttribute("data-ukuran")];
}

beforeEach(() => {
  document.documentElement.removeAttribute("data-tema");
  document.documentElement.removeAttribute("data-ukuran");
});

test.each<[string, Simpanan, boolean, string, string]>([
  ["kosong, terang", null, false, "gading", "100"],
  ["kosong, gelap", null, true, "malam", "100"],
  ["kontras 150", '{"tema":"kontras","ukuran":150}', false, "kontras", "150"],
  ["pilihan tersimpan menang atas mode gelap HP", '{"tema":"gading","ukuran":125}', true, "gading", "125"],
  ["nilai asing", '{"tema":"merah","ukuran":999}', false, "gading", "100"],
  ["separuh valid ditolak seluruhnya", '{"tema":"malam","ukuran":110}', false, "gading", "100"],
  ["bukan JSON", "bukan json", false, "gading", "100"],
  ["JSON bukan objek", "null", false, "gading", "100"],
])("%s", (_nama, simpanan, gelap, tema, ukuran) => {
  expect(jalankan(simpanan, gelap)).toEqual([tema, ukuran]);
});

test("tawaran pemasangan yang datang sebelum React siap disimpan untuk tombol Pasang", () => {
  const pendengar: Record<string, (e: Event) => void> = {};
  const window = {
    localStorage: { getItem: () => null },
    matchMedia: () => ({ matches: false }),
    addEventListener: (nama: string, fn: (e: Event) => void) => {
      pendengar[nama] = fn;
    },
  } as Record<string, unknown>;
  runInNewContext(SKRIP, { window, document });

  const acara = new Event("beforeinstallprompt", { cancelable: true });
  pendengar.beforeinstallprompt?.(acara);
  expect(acara.defaultPrevented).toBe(true);
  expect(window.sigerTawaranPasang).toBe(acara);
});

test("localStorage yang melempar error tetap menghasilkan bawaan tanpa error keluar", () => {
  expect(() => jalankan("melempar", false)).not.toThrow();
  expect(jalankan("melempar", false)).toEqual(["gading", "100"]);
});
