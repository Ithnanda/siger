import { expect, test } from "@playwright/test";

test("manifest PWA tersedia beserta tiga ikonnya", async ({ page, request }) => {
  const respons = await request.get("/manifest.webmanifest");
  expect(respons.status()).toBe(200);
  const manifest = (await respons.json()) as { short_name: string; lang: string; icons: { src: string; purpose: string }[] };
  expect(manifest.short_name).toBe("SIGER");
  expect(manifest.lang).toBe("id");
  expect(manifest.icons.map((i) => i.purpose)).toEqual(["any", "any", "maskable"]);
  for (const ikon of manifest.icons) {
    expect((await request.get(ikon.src)).status(), ikon.src).toBe(200);
  }

  await page.goto("/");
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute("href", "/manifest.webmanifest");
});

test("tanpa tawaran pemasangan dari browser, tombol Pasang tidak ada", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Pasang SIGER di layar HP" })).toHaveCount(0);
});

test("HP: tombol Pasang muncul di kartu QR setelah browser menawarkan pemasangan", async ({ page }, info) => {
  test.skip(info.project.name !== "hp", "kartu QR dengan tombol Pasang hanya di HP");
  await page.goto("/");
  await page.evaluate(() => {
    const acara = new Event("beforeinstallprompt", { cancelable: true });
    Object.assign(acara, { prompt: () => Promise.resolve() });
    window.dispatchEvent(acara);
  });
  const kartu = page.getByRole("region", { name: "Sedang di ruang pamer?" });
  await expect(kartu.getByRole("button", { name: "Pasang SIGER di layar HP" })).toBeVisible();
});

test("alamat yang tidak ada menampilkan halaman 404 yang jelas", async ({ page }) => {
  const respons = await page.goto("/tidak-ada");
  expect(respons?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Halaman tidak ditemukan");
  await expect(page.getByRole("link", { name: "Kembali ke Beranda" })).toHaveAttribute("href", "/");
  await expect(page.getByText("404", { exact: true })).toBeVisible();
  await expect(page.locator(".bg-aksi:visible")).toHaveCount(1);
});
