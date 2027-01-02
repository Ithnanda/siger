import { expect, test, type Locator, type Page } from "@playwright/test";

// overflow-wrap: anywhere mencegah luapan dengan memotong kata, jadi tes luapan tidak melihat kolom yang terlalu sempit.
test.use({ contextOptions: { reducedMotion: "reduce" } });

test.beforeEach(({}, info) => {
  test.skip(info.project.name !== "web", "lebar layar diatur per tes, cukup sekali");
});

async function buka(page: Page, alamat: string, lebar: number, pengaturan: { tema: string; ukuran: number }) {
  await page.setViewportSize({ width: lebar, height: 900 });
  await page.addInitScript((nilai) => {
    window.localStorage.setItem("siger:tampilan", nilai);
  }, JSON.stringify(pengaturan));
  await page.goto(alamat);
}

const kataTerpotong = (akar: Locator) =>
  akar.evaluate((el) => {
    const hasil: string[] = [];
    const jelajah = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let simpul = jelajah.nextNode(); simpul; simpul = jelajah.nextNode()) {
      if (!simpul.parentElement?.checkVisibility()) continue;
      for (const kata of (simpul.textContent ?? "").matchAll(/\S+/g)) {
        const rentang = document.createRange();
        rentang.setStart(simpul, kata.index);
        rentang.setEnd(simpul, kata.index + kata[0].length);
        const baris = new Set([...rentang.getClientRects()].map((k) => Math.round(k.top)));
        if (baris.size > 1) hasil.push(kata[0]);
      }
    }
    return hasil;
  });

for (const lebar of [360, 768, 1024, 1440]) {
  for (const tema of ["gading", "kontras"]) {
    test(`panel Aa di layar ${lebar} px, tema ${tema}: tidak ada kata terpotong`, async ({ page }) => {
      await buka(page, "/", lebar, { tema, ukuran: 100 });
      await page.getByRole("button", { name: /atur tampilan/i }).click();
      expect(await kataTerpotong(page.getByRole("dialog"))).toEqual([]);
    });
  }
}

for (const [lebar, ukuran] of [
  [1024, 100],
  [1024, 125],
  [1024, 150],
  [1024, 200],
  [1280, 200],
  [1440, 200],
] as const) {
  for (const alamat of ["/", "/museum"]) {
    test(`${alamat} di layar ${lebar} px, huruf ${ukuran}%: tidak ada kata terpotong atau luapan`, async ({ page }) => {
      await buka(page, alamat, lebar, { tema: "gading", ukuran });
      expect(await kataTerpotong(page.locator("body"))).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(lebar);
    });
  }
}

test("logo tidak gepeng di layar 360 px dengan huruf 200%", async ({ page }) => {
  await buka(page, "/", 360, { tema: "gading", ukuran: 200 });
  const logo = page.getByRole("banner").getByRole("img", { name: "SIGER" });
  const rasio = await logo.evaluate((el: HTMLImageElement) => {
    const { width, height } = el.getBoundingClientRect();
    return width / height;
  });
  expect(rasio).toBeCloseTo(480 / 112, 1);
});
