import { expect, test, type Page } from "@playwright/test";
import { hexPenuh, rasioKontras } from "../bantu/kontras";

const WARNA = ["emas", "merah", "hijau", "biru"] as const;

async function bukaDenganPengaturan(page: Page, pengaturan: Record<string, string | number>) {
  await page.addInitScript((nilai) => {
    window.localStorage.setItem("siger:tampilan", nilai);
    document.addEventListener("DOMContentLoaded", () => {
      (window as unknown as { atributSaatDcl: DOMStringMap }).atributSaatDcl = { ...document.documentElement.dataset };
    });
  }, JSON.stringify(pengaturan));
  await page.goto("/");
}

async function bacaToken(page: Page, tema: string, warna: string, bagianGelap = false) {
  const token = await page.evaluate(
    ([tema, warna, gelap]) => {
      const html = document.documentElement;
      html.dataset.tema = tema;
      html.dataset.warna = warna;
      const el = document.createElement("div");
      if (gelap) el.dataset.permukaan = "gelap";
      document.body.append(el);
      const gaya = getComputedStyle(el);
      const nama = ["latar", "permukaan", "teks", "teks-2", "aksi", "aksi-teks", "aksi-tekan", "aksen-teks", "sorot", "sorot-teks", "bahaya-teks"];
      const hasil = Object.fromEntries(nama.map((n) => [n, gaya.getPropertyValue(`--color-${n}`)]));
      el.remove();
      return hasil;
    },
    [tema, warna, bagianGelap] as const,
  );
  return (nama: string) => hexPenuh(token[nama] ?? "");
}

const LATAR = { gading: "rgb(251, 248, 243)", malam: "rgb(21, 17, 14)", kontras: "rgb(0, 0, 0)" };

for (const [tema, latar] of Object.entries(LATAR)) {
  test(`tema ${tema} terpasang sebelum halaman digambar`, async ({ page }) => {
    await bukaDenganPengaturan(page, { tema, ukuran: 100, warna: "biru", gerak: "kurangi" });
    const atribut = await page.evaluate(() => (window as unknown as { atributSaatDcl: DOMStringMap }).atributSaatDcl);
    expect(atribut).toMatchObject({ tema, ukuran: "100", warna: "biru", gerak: "kurangi" });
    await expect(page.locator("body")).toHaveCSS("background-color", latar);
  });
}

test("warna aksi tiap palet sesuai rancangan", async ({ page }) => {
  await page.goto("/");
  const AKSI = {
    gading: { emas: "#e9a23b", merah: "#9b2c2c", hijau: "#2e6b4e", biru: "#1f5f8b" },
    malam: { emas: "#f2b551", merah: "#f08c7e", hijau: "#7fc8a2", biru: "#82bde6" },
    kontras: { emas: "#ffde59", merah: "#ffde59", hijau: "#ffde59", biru: "#ffde59" },
  };
  for (const [tema, palet] of Object.entries(AKSI)) {
    for (const [warna, aksi] of Object.entries(palet)) {
      expect((await bacaToken(page, tema, warna))("aksi"), `${tema} ${warna}`).toBe(aksi);
    }
  }
});

test("bagian gelap memakai nilai Redup dari palet yang dipilih, kecuali di Kontras", async ({ page }) => {
  await page.goto("/");
  const hijau = await bacaToken(page, "gading", "hijau", true);
  expect([hijau("aksi"), hijau("latar")]).toEqual(["#7fc8a2", "#15110e"]);
  const kontras = await bacaToken(page, "kontras", "hijau", true);
  expect([kontras("aksi"), kontras("latar")]).toEqual(["#ffde59", "#000000"]);
});

test("semua pasangan teks lolos 4,5:1 di setiap tema dan palet", async ({ page }) => {
  await page.goto("/");
  const PASANGAN = [
    ["teks", ["latar", "permukaan"]],
    ["teks-2", ["latar", "permukaan"]],
    ["aksi-teks", ["aksi", "aksi-tekan"]],
    ["aksen-teks", ["latar", "permukaan", "sorot"]],
    ["sorot-teks", ["sorot"]],
    ["bahaya-teks", ["latar"]],
  ] as const;
  const gagal: string[] = [];
  for (const tema of Object.keys(LATAR)) {
    for (const warna of WARNA) {
      const token = await bacaToken(page, tema, warna);
      for (const [depan, latar] of PASANGAN) {
        for (const l of latar) {
          const rasio = rasioKontras(token(depan), token(l));
          if (rasio < 4.5) gagal.push(`${tema} ${warna}: ${depan} di atas ${l} ${rasio.toFixed(2)}`);
        }
      }
    }
  }
  expect(gagal).toEqual([]);
});

test("ukuran huruf 200% menggandakan ukuran dasar", async ({ page }) => {
  await bukaDenganPengaturan(page, { tema: "gading", ukuran: 200 });
  await expect(page.locator("html")).toHaveCSS("font-size", "32px");
});
