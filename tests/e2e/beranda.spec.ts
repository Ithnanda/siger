import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("satu judul utama dan urutan bagian sesuai mockup", async ({ page }, info) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(["Museum Lampung"]);

  const pintuMasuk = info.project.name === "web" ? "Satu pemandu, dua pintu masuk" : "Sedang di ruang pamer?";
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    pintuMasuk,
    "Koleksi unggulan",
    "Cuplikan animasi",
    "Tentang Museum Lampung",
    "Sebelum berangkat",
  ]);

  if (info.project.name === "web") {
    const bagian = page.getByRole("region", { name: "Satu pemandu, dua pintu masuk" });
    await expect(bagian.getByRole("heading", { level: 3 })).toHaveText(["Di ruang pamer", "Dari rumah atau sekolah"]);
  }
});

test("tombol utama menuju koleksi unggulan dan hanya ada satu tombol emas", async ({ page }) => {
  const tautan = page.getByRole("link", { name: "Lihat koleksi unggulan" });
  await expect(tautan).toHaveAttribute("href", "#koleksi-unggulan");
  await expect(page.locator("#koleksi-unggulan")).toHaveCount(1);
  await expect(page.locator(".bg-aksi:visible")).toHaveCount(1);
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

test("kartu koleksi dan poster animasi belum bisa diklik sampai F3 dan F4", async ({ page }) => {
  await expect(page.locator("#koleksi-unggulan article")).toHaveCount(5);
  await expect(page.locator("#koleksi-unggulan a")).toHaveCount(0);
  const animasi = page.getByRole("region", { name: "Cuplikan animasi" });
  await expect(animasi.getByText("[Gambar sampul animasi]")).toBeVisible();
  await expect(animasi.getByRole("button")).toHaveCount(0);
  await expect(animasi.getByRole("link")).toHaveCount(0);
});
