import { describe, expect, test } from "vitest";
import { BAWAAN_TAMPILAN, bacaDariElemen, bacaPengaturan, simpanPengaturan, terapkanPengaturan } from "@/fitur/tampilan/pengaturan";

function penyimpanan(isi: string | null) {
  return { getItem: (kunci: string) => (kunci === "siger:tampilan" ? isi : null) };
}

describe("bacaPengaturan", () => {
  test("mengembalikan pengaturan yang valid", () => {
    const isi = { tema: "kontras", ukuran: 150, warna: "biru", gerak: "kurangi" };
    expect(bacaPengaturan(penyimpanan(JSON.stringify(isi)))).toEqual(isi);
  });

  test("data lama tanpa warna dan gerak tetap berlaku", () => {
    expect(bacaPengaturan(penyimpanan('{"tema":"malam","ukuran":125}'))).toEqual({
      tema: "malam",
      ukuran: 125,
      warna: "emas",
      gerak: "biasa",
    });
  });

  test.each([
    ["tidak ada", null],
    ["JSON rusak", "{"],
    ["tema asing", '{"tema":"merah","ukuran":100}'],
    ["ukuran asing", '{"tema":"malam","ukuran":110}'],
    ["warna asing", '{"tema":"malam","ukuran":125,"warna":"ungu"}'],
    ["warna null", '{"tema":"malam","ukuran":125,"warna":null}'],
    ["gerak asing", '{"tema":"malam","ukuran":125,"gerak":"diam"}'],
    ["ukuran berupa teks", '{"tema":"malam","ukuran":"125"}'],
  ])("null untuk %s", (_nama, isi) => {
    expect(bacaPengaturan(penyimpanan(isi))).toBeNull();
  });

  test("null bila storage melempar error atau tidak ada", () => {
    const dilarang = {
      getItem: () => {
        throw new Error("SecurityError");
      },
    };
    expect(bacaPengaturan(dilarang)).toBeNull();
    expect(bacaPengaturan(null)).toBeNull();
  });
});

describe("simpanPengaturan", () => {
  test("menulis JSON ke kunci siger:tampilan", () => {
    const tulisan: [string, string][] = [];
    const storage = { setItem: (k: string, v: string) => void tulisan.push([k, v]) };
    expect(simpanPengaturan(storage, { tema: "kontras", ukuran: 200, warna: "hijau", gerak: "kurangi" })).toBe(true);
    expect(tulisan).toEqual([["siger:tampilan", '{"tema":"kontras","ukuran":200,"warna":"hijau","gerak":"kurangi"}']]);
  });

  test("false bila setItem melempar error atau storage tidak ada", () => {
    const penuh = {
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
    };
    expect(simpanPengaturan(penuh, BAWAAN_TAMPILAN)).toBe(false);
    expect(simpanPengaturan(null, BAWAAN_TAMPILAN)).toBe(false);
  });
});

test("terapkanPengaturan memasang empat atribut yang bisa dibaca kembali", () => {
  const el = document.createElement("html");
  const isi = { tema: "malam", ukuran: 150, warna: "merah", gerak: "kurangi" } as const;
  terapkanPengaturan(el, isi);
  expect({ ...el.dataset }).toEqual({ tema: "malam", ukuran: "150", warna: "merah", gerak: "kurangi" });
  expect(bacaDariElemen(el)).toEqual(isi);
});

test("bacaDariElemen memakai bawaan untuk atribut warna dan gerak yang belum ada", () => {
  const el = document.createElement("html");
  el.dataset.tema = "malam";
  el.dataset.ukuran = "125";
  expect(bacaDariElemen(el)).toEqual({ tema: "malam", ukuran: 125, warna: "emas", gerak: "biasa" });
});
