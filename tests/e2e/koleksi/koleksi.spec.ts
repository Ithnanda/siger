import { expect, test, type Page } from "@playwright/test";

const kartu = (page: Page) => page.locator('main section a[href^="/koleksi/"]');
const status = (page: Page) => page.getByRole("status");
const cari = (page: Page) => page.getByRole("searchbox", { name: "Cari nama koleksi" });
const saringan = (page: Page) => page.getByRole("navigation", { name: "Saring menurut ruang" });

test.describe("daftar koleksi", () => {
  test("semua koleksi tampil per ruang dan ditandai contoh", async ({ page }) => {
    await page.goto("/koleksi");
    await expect(page).toHaveTitle("Koleksi Museum Lampung, SIGER");
    await expect(page.getByRole("heading", { level: 2 })).toHaveText(["Etnografika", "Teknografika", "Filologika", "Keramologika", "Seni Rupa"]);
    await expect(kartu(page)).toHaveCount(13);
    await expect(status(page)).toHaveText("13 koleksi");
    await expect(page.getByText(/^Contoh demo/)).toBeVisible();
  });

  test("mencari nama menyaring daftar tanpa memuat ulang, lalu bisa dihapus", async ({ page }) => {
    await page.goto("/koleksi");
    await expect(async () => {
      await cari(page).fill("gong");
      await expect(status(page)).toHaveText("2 koleksi", { timeout: 500 });
    }).toPass();
    await cari(page).press("Enter");
    await expect(kartu(page)).toHaveCount(2);

    await cari(page).fill("candi");
    await expect(page.getByRole("heading", { name: "Tidak ada koleksi yang cocok" })).toBeVisible();
    await page.getByRole("button", { name: "Hapus pencarian" }).click();
    await expect(status(page)).toHaveText("13 koleksi");
    await expect(cari(page)).toBeFocused();
    await expect(cari(page)).toHaveValue("");
  });

  test("saringan ruang ikut di alamat dan nav Koleksi mengembalikan semuanya", async ({ page }) => {
    await page.goto("/koleksi");
    await saringan(page).getByRole("link", { name: "Filologika" }).click();
    await expect(page).toHaveURL("/koleksi?ruang=filologika");
    await expect(status(page)).toHaveText("2 koleksi");
    await expect(saringan(page).locator('[aria-current="true"]')).toHaveText("Filologika");

    await page.reload();
    await expect(status(page)).toHaveText("2 koleksi");

    await page.getByRole("navigation", { name: "Navigasi utama" }).getByRole("link", { name: "Koleksi" }).click();
    await expect(page).toHaveURL("/koleksi");
    await expect(status(page)).toHaveText("13 koleksi");
  });

  test("ruang yang tidak dikenal di alamat diabaikan", async ({ page }) => {
    await page.goto("/koleksi?ruang=gudang&cari=a&cari=b");
    await expect(status(page)).toHaveText("13 koleksi");
  });
});

test.describe("tanpa JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("daftar, saringan ruang, dan pencarian tetap bekerja", async ({ page }) => {
    await page.goto("/koleksi");
    await expect(kartu(page)).toHaveCount(13);
    await saringan(page).getByRole("link", { name: "Seni Rupa" }).click();
    await expect(kartu(page)).toHaveCount(3);
    await cari(page).fill("piring");
    await cari(page).press("Enter");
    await expect(kartu(page)).toHaveCount(1);
    await expect(kartu(page)).toHaveAccessibleName("Piring hias");
  });
});

test.describe("halaman satu koleksi", () => {
  test("nama, ringkasan, cerita, dan koleksi lain di ruang yang sama", async ({ page }) => {
    await page.goto("/koleksi/keris");
    await expect(page).toHaveTitle("Keris, SIGER");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(["Keris"]);
    await expect(page.getByText("Ruang Teknografika")).toBeVisible();
    await expect(page.getByText("Contoh demo.")).toBeVisible();
    await expect(page.getByRole("region", { name: "Cerita lengkap" }).getByRole("paragraph")).toHaveCount(3);
    await expect(kartu(page)).toHaveCount(3);
    await expect(page.getByRole("link", { name: "Lihat semua koleksi" })).toHaveAttribute("href", "/koleksi");
  });

  test("tombol fitur yang belum jadi tidak ditampilkan", async ({ page }) => {
    await page.goto("/koleksi/keris");
    await expect(page.locator("main").getByRole("button")).toHaveCount(0);
  });

  test("nav menandai Koleksi", async ({ page }) => {
    await page.goto("/koleksi/keris");
    const nav = page.getByRole("navigation", { name: "Navigasi utama" });
    await expect(nav.locator("[aria-current]")).toHaveText(/Koleksi/);
  });

  test("slug yang tidak dikenal menampilkan 404", async ({ page }) => {
    const respons = await page.goto("/koleksi/candi");
    expect(respons?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Halaman tidak ditemukan");
  });

  test("dari daftar ke koleksi dan kembali tanpa galat atau pelanggaran CSP", async ({ page }) => {
    const galat: string[] = [];
    page.on("console", (pesan) => pesan.type() === "error" && galat.push(pesan.text()));
    page.on("pageerror", (e) => galat.push(e.message));
    await page.goto("/koleksi");
    await kartu(page).filter({ hasText: "Meriam" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Meriam");
    await page.goBack();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Koleksi");
    expect(galat).toEqual([]);
  });
});
