import { expect, test } from "@playwright/test";
import { buatAkunE2e, masukCepat } from "./bantu";

for (const peran of ["staf", "kurator"] as const) {
  test(`${peran} tidak melihat dan tidak bisa membuka menu admin`, async ({ page }) => {
    await masukCepat(page, await buatAkunE2e(peran));
    await page.goto("/admin");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Halo");
    await expect(page.getByRole("link", { name: "Akun" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Riwayat" })).toHaveCount(0);
    for (const alamat of ["/admin/akun", "/admin/akun/baru", "/admin/akun/apa-saja", "/admin/riwayat", "/admin/apa-saja"]) {
      expect((await page.goto(alamat))?.status(), alamat).toBe(404);
      await expect(page.getByRole("heading", { name: "Halaman tidak ditemukan" })).toBeVisible();
    }
  });
}

test("admin menambah akun, mengubahnya, dan semuanya tercatat di Riwayat", async ({ page }) => {
  const admin = await buatAkunE2e("admin");
  const nama = `Sari ${admin.id.slice(0, 8)}`;
  await masukCepat(page, admin);
  await page.goto("/admin");
  await page.getByRole("link", { name: "Akun", exact: true }).click();
  await page.getByRole("link", { name: "Tambah akun" }).click();

  await page.getByLabel("Nama lengkap").fill(nama);
  await page.getByLabel("Email").fill(admin.email);
  await page.getByRole("radio", { name: /^Staf/ }).check();
  await page.getByRole("button", { name: "Buat akun" }).click();
  await expect(page.getByText("Email ini sudah dipakai akun lain.")).toBeVisible();
  await expect(page.getByLabel("Nama lengkap")).toHaveValue(nama);
  await page.getByLabel("Email").fill(`baru-${admin.email}`);
  await page.getByRole("button", { name: "Buat akun" }).click();
  await expect(page.getByText(`Akun ${nama} dibuat.`)).toBeVisible();
  await expect(page.getByText(/^http:\/\/localhost:3101\/admin\/undangan\//)).toBeVisible();

  await page.getByRole("link", { name: "Kembali ke daftar akun" }).click();
  await page.getByRole("link", { name: `Kelola ${nama}` }).click();
  await page.getByRole("radio", { name: /^Kurator/ }).check();
  await page.getByRole("button", { name: "Simpan peran" }).click();
  await expect(page.getByText("Peran diubah.")).toBeVisible();
  await expect(page.getByRole("radio", { name: /^Kurator/ })).toBeChecked();

  await page.getByRole("button", { name: "Nonaktifkan akun" }).click();
  const dialog = page.getByRole("dialog", { name: `Nonaktifkan akun ${nama}?` });
  await dialog.getByRole("button", { name: "Batal" }).click();
  await expect(dialog).toBeHidden();
  await page.getByRole("button", { name: "Nonaktifkan akun" }).click();
  await dialog.getByRole("button", { name: "Nonaktifkan akun" }).click();
  await expect(page.getByText("Akun dinonaktifkan.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Aktifkan akun" })).toBeVisible();

  await page.getByRole("link", { name: "Riwayat", exact: true }).click();
  for (const kalimat of [
    `Membuat akun ${nama} sebagai Staf`,
    `Mengubah peran ${nama} dari Staf menjadi Kurator`,
    `Menonaktifkan akun ${nama}`,
  ]) {
    await expect(page.getByRole("row").filter({ hasText: kalimat })).toContainText(admin.nama);
    await expect(page.getByRole("row").filter({ hasText: kalimat })).toContainText(/\d{2}\.\d{2} WIB/);
  }
});

test("admin tidak bisa mengubah peran atau menonaktifkan dirinya", async ({ page }) => {
  const admin = await buatAkunE2e("admin");
  await masukCepat(page, admin);
  await page.goto(`/admin/akun/${admin.id}`);
  await expect(page.getByText(/Ini akun Anda/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Simpan peran" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Nonaktifkan akun" })).toHaveCount(0);
});

test("tombol kembali setelah keluar tidak memperlihatkan isi dasbor", async ({ page }) => {
  await masukCepat(page, await buatAkunE2e("admin"));
  await page.goto("/admin/akun");
  await page.getByRole("link", { name: "Riwayat", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Riwayat" })).toBeVisible();
  await page.getByRole("button", { name: "Keluar" }).click();
  await expect(page).toHaveURL(/\/admin\/masuk$/);
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Masuk ke dasbor" })).toBeVisible();
  await expect(page.getByRole("table")).toHaveCount(0);
});

test("di layar sempit menu dibuka dengan tombol dan tertutup setelah pindah halaman", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await masukCepat(page, await buatAkunE2e("admin"));
  await page.goto("/admin/akun");
  const tombol = page.getByRole("button", { name: "Menu" });
  await expect(tombol).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("link", { name: "Riwayat", exact: true })).toBeHidden();
  await tombol.click();
  await page.getByRole("link", { name: "Riwayat", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Riwayat" })).toBeVisible();
  await expect(tombol).toHaveAttribute("aria-expanded", "false");
});

test("atur ulang dua langkah memberi kabar dan mengeluarkan petugasnya", async ({ page, browser }) => {
  const [admin, staf] = await Promise.all([buatAkunE2e("admin"), buatAkunE2e("staf")]);
  const lain = await (await browser.newContext({ baseURL: "http://localhost:3101" })).newPage();
  await masukCepat(lain, staf);
  await masukCepat(page, admin);
  await page.goto(`/admin/akun/${staf.id}`);
  await page.getByRole("button", { name: "Atur ulang dua langkah" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Atur ulang dua langkah" }).click();
  await expect(page.getByText("Kode dua langkah diatur ulang.")).toBeVisible();
  await expect(page.getByText("Belum dipasang")).toBeVisible();
  await lain.goto("/admin");
  await expect(lain).toHaveURL(/\/admin\/masuk$/);
  await lain.context().close();
});
