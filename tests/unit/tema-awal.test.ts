import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { beforeEach, expect, test } from "vitest";

const SKRIP = readFileSync(join(process.cwd(), "public", "tema-awal.js"), "utf8");

const ATRIBUT = ["data-tema", "data-ukuran", "data-warna", "data-gerak"];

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
  return ATRIBUT.map((nama) => html.getAttribute(nama));
}

beforeEach(() => {
  for (const nama of ATRIBUT) document.documentElement.removeAttribute(nama);
});

test.each<[string, Simpanan, boolean, string, string, string, string]>([
  ["kosong, terang", null, false, "gading", "100", "emas", "biasa"],
  ["kosong, gelap", null, true, "malam", "100", "emas", "biasa"],
  ["kontras 150", '{"tema":"kontras","ukuran":150}', false, "kontras", "150", "emas", "biasa"],
  ["pilihan tersimpan menang atas mode gelap HP", '{"tema":"gading","ukuran":125}', true, "gading", "125", "emas", "biasa"],
  ["nilai asing", '{"tema":"merah","ukuran":999}', false, "gading", "100", "emas", "biasa"],
  ["separuh valid ditolak seluruhnya", '{"tema":"malam","ukuran":110}', false, "gading", "100", "emas", "biasa"],
  ["bukan JSON", "bukan json", false, "gading", "100", "emas", "biasa"],
  ["JSON bukan objek", "null", false, "gading", "100", "emas", "biasa"],
  ["warna dan gerak tersimpan", '{"tema":"malam","ukuran":125,"warna":"biru","gerak":"kurangi"}', false, "malam", "125", "biru", "kurangi"],
  ["data lama tanpa warna dan gerak", '{"tema":"kontras","ukuran":150}', false, "kontras", "150", "emas", "biasa"],
  ["warna asing ditolak seluruhnya", '{"tema":"malam","ukuran":125,"warna":"ungu"}', false, "gading", "100", "emas", "biasa"],
  ["warna null ditolak seluruhnya", '{"tema":"malam","ukuran":125,"warna":null}', false, "gading", "100", "emas", "biasa"],
  ["gerak asing ditolak seluruhnya", '{"tema":"malam","ukuran":125,"gerak":"diam"}', false, "gading", "100", "emas", "biasa"],
])("%s", (_nama, simpanan, gelap, ...harapan) => {
  expect(jalankan(simpanan, gelap)).toEqual(harapan);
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
  expect(jalankan("melempar", false)).toEqual(["gading", "100", "emas", "biasa"]);
});
