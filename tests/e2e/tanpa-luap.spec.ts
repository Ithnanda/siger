import { expect, test } from "@playwright/test";

test.beforeEach(({}, info) => {
  test.skip(info.project.name !== "hp", "diuji di layar HP 360 px");
});

for (const ukuran of [100, 200]) {
  for (const alamat of ["/", "/museum"]) {
    test(`${alamat} di huruf ${ukuran}%: tanpa geser ke samping dan target sentuh minimal 44 px`, async ({ page }) => {
      await page.addInitScript((nilai) => {
        window.localStorage.setItem("siger:tampilan", nilai);
      }, JSON.stringify({ tema: "gading", ukuran }));
      await page.goto(alamat);

      const lebar = await page.evaluate(() => ({
        isi: document.documentElement.scrollWidth,
        layar: window.innerWidth,
      }));
      expect(lebar.isi).toBeLessThanOrEqual(lebar.layar);

      const terlaluKecil = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>("a[href], button")]
          .filter((el) => el.checkVisibility() && el.getBoundingClientRect().width > 1)
          .map((el) => ({ teks: el.textContent?.trim() ?? "", kotak: el.getBoundingClientRect() }))
          .filter(({ kotak }) => kotak.width < 44 || kotak.height < 44)
          .map(({ teks, kotak }) => `${teks} (${Math.round(kotak.width)}x${Math.round(kotak.height)})`),
      );
      expect(terlaluKecil).toEqual([]);
    });
  }
}
