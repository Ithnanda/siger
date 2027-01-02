import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/museum");
});

test("judul halaman dan urutan bagian", async ({ page }) => {
  await expect(page).toHaveTitle("Tentang Museum Lampung, SIGER");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(["Tentang Museum Lampung"]);
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "Kisah museum",
    "Ruang pamer",
    "Rencanakan kunjungan",
    "Akses untuk semua pengunjung",
  ]);
});

test("ruang pamer bernomor tanpa tautan sampai F4", async ({ page }) => {
  const ruang = page.getByRole("region", { name: "Ruang pamer" });
  await expect(ruang.getByRole("list").getByRole("listitem")).toHaveCount(2);
  await expect(ruang.getByText(/^\d\d$/)).toHaveText(["01", "02"]);
  await expect(ruang.locator("a")).toHaveCount(0);
});

test("info kunjungan berupa daftar istilah", async ({ page }) => {
  const info = page.getByRole("region", { name: "Rencanakan kunjungan" }).locator("dl");
  await expect(info.locator("dt")).toHaveText(["Jam buka", "Harga tiket", "Alamat"]);
});

test("panel akses menjelaskan tombol Aa", async ({ page }) => {
  const akses = page.getByRole("region", { name: "Akses untuk semua pengunjung" });
  await expect(akses).toContainText("tombol Aa di pojok kanan atas mengatur tema, warna, ukuran huruf, dan gerak");
});

test("tautan Museum ditandai sebagai halaman aktif", async ({ page }, info) => {
  const nama = info.project.name === "web" ? "Tentang Museum" : "Museum";
  const nav = page.getByRole("navigation", { name: "Navigasi utama" });
  await expect(nav.getByRole("link", { name: nama, exact: true })).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: "Beranda" })).not.toHaveAttribute("aria-current");
});
