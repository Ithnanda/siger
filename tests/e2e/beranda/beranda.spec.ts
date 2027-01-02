import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("satu judul utama dan urutan bagian", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(["Museum Lampung"]);
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "Sedang di ruang pamer?",
    "Koleksi unggulan",
    "Cuplikan animasi",
    "Tentang Museum Lampung",
    "Sebelum berangkat",
  ]);
});

test("tombol utama membuka daftar koleksi dan hanya ada satu tombol utama", async ({ page }) => {
  await expect(page.locator(".bg-aksi:visible")).toHaveCount(1);
  await page.getByRole("link", { name: "Cari koleksi" }).click();
  await expect(page).toHaveURL("/koleksi");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Koleksi");
});

test("tempat foto pembuka memakai rasio yang sama dengan foto resminya nanti", async ({ page }, info) => {
  const kotak = (await page.getByText("[Foto pembuka dari museum]").boundingBox())!;
  const rasio = info.project.name === "web" ? 5 / 4 : 3 / 4;
  expect(Math.abs(kotak.height - kotak.width * rasio)).toBeLessThanOrEqual(2);
});

test("langkah di ruang pamer berupa daftar bernomor dua langkah", async ({ page }) => {
  const langkah = page.locator("ol:visible");
  await expect(langkah).toHaveCount(1);
  await expect(langkah.locator("> li")).toHaveText([
    "Arahkan kamera HP ke kode QR di label artefak.",
    "Halaman artefak terbuka. Pilih lihat AR, tonton video, atau dengarkan ceritanya.",
  ]);
});

test("info kunjungan berupa daftar istilah", async ({ page }) => {
  const info = page.getByRole("region", { name: "Sebelum berangkat" }).locator("dl");
  await expect(info.locator("dt")).toHaveText(["Jam buka", "Harga tiket", "Alamat"]);
});

test("tautan ke halaman Tentang Museum", async ({ page }) => {
  await expect(page.getByRole("link", { name: "Baca tentang museum" })).toHaveAttribute("href", "/museum");
});

test("lima kartu unggulan menuju halaman koleksinya dan ditandai contoh", async ({ page }) => {
  const unggulan = page.getByRole("region", { name: "Koleksi unggulan" });
  await expect(unggulan.getByRole("article")).toHaveCount(5);
  await expect(unggulan.getByText(/^Contoh demo/)).toBeVisible();
  await unggulan.getByRole("link", { name: "Siger Pepadun" }).click();
  await expect(page).toHaveURL("/koleksi/siger-pepadun");
});

test("sampul animasi belum bisa diklik sampai F3", async ({ page }) => {
  const animasi = page.getByRole("region", { name: "Cuplikan animasi" });
  await expect(animasi.getByText("[Gambar sampul animasi]")).toBeVisible();
  await expect(animasi.getByRole("button")).toHaveCount(0);
  await expect(animasi.getByRole("link")).toHaveCount(0);
});
