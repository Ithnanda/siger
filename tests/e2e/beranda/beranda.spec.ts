import { expect, test } from "@playwright/test";
import { infoMuseum } from "../../../src/fitur/museum/isi";

const foto = infoMuseum.fotoPembuka;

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

test("tombol utama menuju koleksi unggulan dan hanya ada satu tombol utama", async ({ page }) => {
  await expect(page.locator(".bg-aksi:visible")).toHaveCount(1);
  await page.getByRole("link", { name: "Lihat koleksi unggulan" }).click();
  await expect(page.getByRole("heading", { name: "Koleksi unggulan" })).toBeInViewport();
});

test("foto pembuka termuat dengan kredit dan lisensi", async ({ page }) => {
  const gambar = page.getByRole("img", { name: foto.alt });
  await expect.poll(() => gambar.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByRole("link", { name: /Foto: Xiangliangzai/ })).toHaveAttribute("href", foto.urlSumber);
  await expect(page.getByRole("link", { name: /CC BY-SA 4\.0/ })).toHaveAttribute("href", foto.urlLisensi);
});

test("foto pembuka gagal dimuat: ruang dan kreditnya tetap ada", async ({ page }, info) => {
  await page.route("**/_next/image**", (rute) => rute.abort());
  await page.reload();
  const kotak = (await page.getByRole("img", { name: foto.alt }).boundingBox())!;
  const rasio = info.project.name === "web" ? 5 / 4 : 3 / 4;
  expect(Math.abs(kotak.height - kotak.width * rasio)).toBeLessThanOrEqual(2);
  await expect(page.getByText(foto.keterangan)).toBeVisible();
  await expect(page.getByRole("link", { name: /Foto: Xiangliangzai/ })).toBeVisible();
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

test("kartu koleksi dan sampul animasi belum bisa diklik sampai F3 dan F4", async ({ page }) => {
  await expect(page.locator("#koleksi-unggulan article")).toHaveCount(5);
  await expect(page.locator("#koleksi-unggulan a")).toHaveCount(0);
  const animasi = page.getByRole("region", { name: "Cuplikan animasi" });
  await expect(animasi.getByText("[Gambar sampul animasi]")).toBeVisible();
  await expect(animasi.getByRole("button")).toHaveCount(0);
  await expect(animasi.getByRole("link")).toHaveCount(0);
});
