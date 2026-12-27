import { describe, expect, test } from "vitest";
import { bacaPengaturan, simpanPengaturan, terapkanPengaturan } from "@/tampilan/pengaturan";

function penyimpanan(isi: string | null) {
  return { getItem: (kunci: string) => (kunci === "siger:tampilan" ? isi : null) };
}

describe("bacaPengaturan", () => {
  test("mengembalikan pengaturan yang valid", () => {
    expect(bacaPengaturan(penyimpanan('{"tema":"malam","ukuran":125}'))).toEqual({ tema: "malam", ukuran: 125 });
  });

  test.each([
    ["tidak ada", null],
    ["JSON rusak", "{"],
    ["tema asing", '{"tema":"merah","ukuran":100}'],
    ["ukuran asing", '{"tema":"malam","ukuran":110}'],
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
    expect(simpanPengaturan(storage, { tema: "kontras", ukuran: 200 })).toBe(true);
    expect(tulisan).toEqual([["siger:tampilan", '{"tema":"kontras","ukuran":200}']]);
  });

  test("false bila setItem melempar error atau storage tidak ada", () => {
    const penuh = {
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
    };
    expect(simpanPengaturan(penuh, { tema: "gading", ukuran: 100 })).toBe(false);
    expect(simpanPengaturan(null, { tema: "gading", ukuran: 100 })).toBe(false);
  });
});

test("terapkanPengaturan memasang data-tema dan data-ukuran", () => {
  const el = document.createElement("html");
  terapkanPengaturan(el, { tema: "malam", ukuran: 150 });
  expect(el.getAttribute("data-tema")).toBe("malam");
  expect(el.getAttribute("data-ukuran")).toBe("150");
});
