import { expect, test } from "@playwright/test";

test.beforeEach(({}, info) => {
  test.skip(info.project.name !== "hp", "diuji di layar HP 360 px");
});

test("panel Aa di huruf 200%: isinya tidak meluap dan halaman tidak melebar", async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem("siger:tampilan", JSON.stringify({ tema: "gading", ukuran: 200 }));
  });
  await page.goto("/");
  await page.getByRole("button", { name: /atur tampilan/i }).click();
  const dialog = page.getByRole("dialog", { name: "Atur tampilan" });
  await expect(dialog).toBeVisible();

  const ukur = await dialog.evaluate((el) => ({ luap: el.scrollWidth - el.clientWidth, layar: window.innerWidth }));
  expect(ukur).toEqual({ luap: 0, layar: page.viewportSize()!.width });
});

for (const ukuran of [100, 200]) {
  for (const alamat of ["/", "/museum", "/tidak-ada"]) {
    test(`${alamat} di huruf ${ukuran}%: tanpa geser ke samping dan target sentuh minimal 44 px`, async ({ page }) => {
      await page.addInitScript((nilai) => {
        window.localStorage.setItem("siger:tampilan", nilai);
      }, JSON.stringify({ tema: "gading", ukuran }));
      await page.goto(alamat);

      // Dibandingkan dengan lebar layar HP (360), bukan innerWidth: Chrome HP melebarkan viewport
      // mengikuti isi yang meluap, sehingga innerWidth ikut membesar dan luapan tidak terlihat.
      const lebarLayar = page.viewportSize()!.width;
      const lebar = await page.evaluate(() => ({ isi: document.documentElement.scrollWidth, layar: window.innerWidth }));
      expect(lebar).toEqual({ isi: lebarLayar, layar: lebarLayar });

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
