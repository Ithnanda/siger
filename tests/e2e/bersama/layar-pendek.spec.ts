import { expect, test, type Page } from "@playwright/test";

// Nav bawah setinggi 4.5rem ikut membesar dengan tombol Aa. Ia hanya menempel bila tingginya paling banyak
// seperempat tinggi layar; bila lebih, ia pindah ke kepala halaman supaya tidak menutupi isi saat dibaca.
const TINGGI_NAV_100 = 72;
const LEBAR_MIRING = 640;

test.beforeEach(({}, info) => {
  test.skip(info.project.name !== "hp", "nav bawah hanya di bawah 1024 px");
});

async function bukaDenganUkuran(page: Page, ukuran: number, lebar: number, tinggi: number) {
  await page.setViewportSize({ width: lebar, height: tinggi });
  await page.addInitScript((nilai) => {
    window.localStorage.setItem("siger:tampilan", nilai);
  }, JSON.stringify({ tema: "gading", ukuran }));
  await page.goto("/");
}

const navUtama = (page: Page) => page.getByRole("navigation", { name: "Navigasi utama" });

for (const ukuran of [100, 125, 150, 200]) {
  for (const tinggi of [280, 360, 480, 600]) {
    const menempel = (TINGGI_NAV_100 * ukuran) / 100 <= tinggi / 4;
    test(`huruf ${ukuran}%, layar ${LEBAR_MIRING}x${tinggi}: nav ${menempel ? "menempel di bawah" : "di kepala halaman"}`, async ({ page }) => {
      await bukaDenganUkuran(page, ukuran, LEBAR_MIRING, tinggi);
      await expect(navUtama(page)).toHaveCSS("position", menempel ? "fixed" : "static");
    });
  }
}

for (const [lebar, tinggi, ukuran] of [
  [640, 360, 200],
  [568, 320, 200],
  [640, 360, 150],
] as const) {
  test(`layar pendek ${lebar}x${tinggi} huruf ${ukuran}%: nav di kepala halaman, tanpa ruang kosong di bawah`, async ({ page }) => {
    await bukaDenganUkuran(page, ukuran, lebar, tinggi);
    const nav = navUtama(page);
    await expect(nav).toHaveCSS("position", "static");

    const kotakKepala = (await page.getByRole("banner").boundingBox())!;
    const kotakNav = (await nav.boundingBox())!;
    expect(kotakNav.y).toBeGreaterThanOrEqual(kotakKepala.y);
    expect(kotakNav.y + kotakNav.height).toBeLessThanOrEqual(kotakKepala.y + kotakKepala.height);

    const ukur = await page.evaluate(() => ({
      luap: document.documentElement.scrollWidth - window.innerWidth,
      padBawah: getComputedStyle(document.querySelector("header")!.parentElement!).paddingBottom,
      scrollPadBawah: getComputedStyle(document.documentElement).scrollPaddingBottom,
    }));
    expect(ukur).toEqual({ luap: 0, padBawah: "0px", scrollPadBawah: "0px" });

    for (const tautan of await nav.getByRole("link").all()) {
      const kotak = (await tautan.boundingBox())!;
      expect(kotak.width).toBeGreaterThanOrEqual(44);
      expect(kotak.height).toBeGreaterThanOrEqual(44);
    }
  });
}
