import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const TAG_WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function pasangTema(page: Page, tema: string) {
  await page.addInitScript((nilai) => {
    window.localStorage.setItem("siger:tampilan", nilai);
  }, JSON.stringify({ tema, ukuran: 100 }));
}

async function periksa(page: Page) {
  const hasil = await new AxeBuilder({ page }).withTags(TAG_WCAG).analyze();
  const ringkas = hasil.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
  expect(ringkas).toEqual([]);
}

for (const tema of ["gading", "malam", "kontras"]) {
  for (const alamat of ["/", "/museum", "/tidak-ada"]) {
    test(`${alamat} lolos WCAG 2.2 AA di tema ${tema}`, async ({ page }) => {
      await pasangTema(page, tema);
      await page.goto(alamat);
      await periksa(page);
    });
  }

  test(`panel Aa terbuka lolos WCAG 2.2 AA di tema ${tema}`, async ({ page }) => {
    await pasangTema(page, tema);
    await page.goto("/");
    await page.getByRole("button", { name: /atur tampilan/i }).click();
    await expect(page.getByRole("dialog", { name: "Atur tampilan" })).toBeVisible();
    await periksa(page);
  });
}
