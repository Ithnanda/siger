import { expect, test, type Page } from "@playwright/test";

async function bukaDenganPengaturan(page: Page, pengaturan: { tema: string; ukuran: number }) {
  await page.addInitScript((nilai) => {
    window.localStorage.setItem("siger:tampilan", nilai);
    document.addEventListener("DOMContentLoaded", () => {
      const html = document.documentElement;
      (window as unknown as { atributSaatDcl: string[] }).atributSaatDcl = [
        html.getAttribute("data-tema") ?? "",
        html.getAttribute("data-ukuran") ?? "",
      ];
    });
  }, JSON.stringify(pengaturan));
  await page.goto("/");
}

const KASUS = [
  { tema: "gading", latarHalaman: "rgb(255, 247, 229)", latarGelap: "rgb(66, 24, 10)" },
  { tema: "malam", latarHalaman: "rgb(42, 15, 6)", latarGelap: "rgb(66, 24, 10)" },
  { tema: "kontras", latarHalaman: "rgb(0, 0, 0)", latarGelap: "rgb(0, 0, 0)" },
];

for (const { tema, latarHalaman, latarGelap } of KASUS) {
  test(`tema ${tema} terpasang sebelum halaman digambar`, async ({ page }) => {
    await bukaDenganPengaturan(page, { tema, ukuran: 100 });

    const atributSaatDcl = await page.evaluate(
      () => (window as unknown as { atributSaatDcl: string[] }).atributSaatDcl,
    );
    expect(atributSaatDcl).toEqual([tema, "100"]);

    const latarBody = await page.locator("body").evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(latarBody).toBe(latarHalaman);

    const latarBagianGelap = await page
      .locator('[data-permukaan="gelap"] .bg-permukaan')
      .first()
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(latarBagianGelap).toBe(latarGelap);
  });
}

test("ukuran huruf 200% menggandakan ukuran dasar", async ({ page }) => {
  await bukaDenganPengaturan(page, { tema: "gading", ukuran: 200 });
  const ukuran = await page.locator("html").evaluate((el) => getComputedStyle(el).fontSize);
  expect(ukuran).toBe("32px");
});
