import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const TAG_WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// Teks yang masih memudar masuk bukan keadaan akhir, jadi kontras diperiksa tanpa gerak.
test.use({ contextOptions: { reducedMotion: "reduce" } });

const PALET = ["emas", "merah", "hijau", "biru"];
// Kontras tinggi mengabaikan palet.
const TAMPILAN = [
  ...["gading", "malam"].flatMap((tema) => PALET.map((warna) => ({ tema, warna }))),
  { tema: "kontras", warna: "emas" },
];

async function pasangTampilan(page: Page, tema: string, warna: string) {
  await page.addInitScript((nilai) => {
    window.localStorage.setItem("siger:tampilan", nilai);
  }, JSON.stringify({ tema, ukuran: 100, warna, gerak: "biasa" }));
}

async function periksa(page: Page) {
  const hasil = await new AxeBuilder({ page }).withTags(TAG_WCAG).analyze();
  const ringkas = hasil.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
  expect(ringkas).toEqual([]);
}

for (const { tema, warna } of TAMPILAN) {
  for (const alamat of ["/", "/museum", "/koleksi", "/koleksi/siger-pepadun", "/tidak-ada"]) {
    test(`${alamat} lolos WCAG 2.2 AA di tema ${tema}, warna ${warna}`, async ({ page }) => {
      await pasangTampilan(page, tema, warna);
      await page.goto(alamat);
      await periksa(page);
    });
  }
}

for (const tema of ["gading", "malam", "kontras"]) {
  test(`panel Aa terbuka lolos WCAG 2.2 AA di tema ${tema}`, async ({ page }) => {
    await pasangTampilan(page, tema, "emas");
    await page.goto("/");
    await page.getByRole("button", { name: /atur tampilan/i }).click();
    await expect(page.getByRole("dialog", { name: "Atur tampilan" })).toBeVisible();
    await periksa(page);
  });
}
