import { expect, test, type Page } from "@playwright/test";
import { kodeTotp } from "../../../scripts/akun/totp";
import { buatAkunE2e, buatUndanganE2e, masukCepat, pakaiIpSendiri, SANDI } from "./bantu";

test.beforeEach(({ page }) => pakaiIpSendiri(page));

async function isiMasuk(page: Page, email: string, sandi: string) {
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Kata sandi", { exact: true }).fill(sandi);
  await page.getByRole("button", { name: "Lanjut" }).click();
}

test("petugas baru: undangan, kata sandi, dua langkah, keluar, masuk lagi", async ({ page }) => {
  const sandi = "kalimat pendek milik sari";
  const { email, jalur } = await buatUndanganE2e("Sari Uji");

  await page.goto(jalur);
  await expect(page.getByText("Halo Sari Uji.")).toBeVisible();
  await page.getByLabel("Kata sandi baru").fill("pendek");
  await page.getByRole("button", { name: "Simpan kata sandi" }).click();
  await expect(page.getByText("Kata sandi minimal 12 karakter.")).toBeVisible();
  await page.getByLabel("Kata sandi baru").fill(sandi);
  await page.getByRole("button", { name: "Simpan kata sandi" }).click();
  await expect(page.getByText("Kata sandi tersimpan. Silakan masuk.")).toBeVisible();

  await isiMasuk(page, email, sandi);
  await expect(page.getByRole("heading", { name: "Pasang kode dua langkah" })).toBeVisible();
  await page.getByLabel("Ketik kata sandi Anda sekali lagi").fill(sandi);
  await page.getByRole("button", { name: "Mulai" }).click();
  await expect(page.getByRole("img", { name: /Kode QR/ })).toBeVisible();
  const rahasia = await page.locator("code").innerText();
  await page.getByLabel("Kode 6 angka").fill(kodeTotp(rahasia));
  await page.getByRole("button", { name: "Periksa kode" }).click();

  await expect(page.getByRole("heading", { name: "Simpan kode cadangan" })).toBeVisible();
  const cadangan = await page.getByRole("listitem").first().innerText();
  const lanjut = page.getByRole("button", { name: "Masuk ke dasbor" });
  await expect(lanjut).toBeDisabled();
  await page.getByLabel("Saya sudah menyimpan kode ini").check();
  await lanjut.click();
  await expect(page.getByText("Anda masuk sebagai Staf.")).toBeVisible();

  await page.getByRole("button", { name: "Keluar" }).click();
  await expect(page.getByRole("heading", { name: "Masuk ke dasbor" })).toBeVisible();
  await isiMasuk(page, email, sandi);
  await expect(page.getByRole("heading", { name: "Kode dua langkah" })).toBeVisible();
  await page.getByRole("button", { name: "Pakai kode cadangan" }).click();
  await page.getByLabel("Kode cadangan").fill(cadangan);
  await page.getByRole("button", { name: "Masuk", exact: true }).click();
  await expect(page.getByText("Anda masuk sebagai Staf.")).toBeVisible();

  await page.goto(jalur);
  await expect(page.getByRole("heading", { name: "Tautan ini tidak berlaku" })).toBeVisible();
});

test("kata sandi salah dan kode salah memberi pesan yang jelas", async ({ page }) => {
  const akun = await buatAkunE2e("staf");
  await page.goto("/admin/masuk");
  await isiMasuk(page, akun.email, "bukan-kata-sandinya");
  await expect(page.getByText("Email atau kata sandi salah.")).toBeVisible();
  await isiMasuk(page, akun.email, SANDI);
  await page.getByLabel("Kode 6 angka").fill("000000");
  await page.getByRole("button", { name: "Masuk", exact: true }).click();
  await expect(page.getByText(/Kode salah/)).toBeVisible();
});

test("kode dari aplikasi bisa ditempel, termasuk yang berspasi", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const akun = await buatAkunE2e("kurator");
  await page.goto("/admin/masuk");
  await isiMasuk(page, akun.email, SANDI);
  await page.getByLabel("Kode 6 angka").focus();
  await page.evaluate((kode) => navigator.clipboard.writeText(`${kode.slice(0, 3)} ${kode.slice(3)}`), kodeTotp(akun.kunciTotp));
  await page.keyboard.press("ControlOrMeta+V");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Anda masuk sebagai Kurator.")).toBeVisible();
});

test("cookie sesi HttpOnly dan SameSite Lax", async ({ page, context }) => {
  await masukCepat(page, await buatAkunE2e("admin"));
  const sesi = (await context.cookies()).find((kue) => kue.name.includes("session_token"));
  expect(sesi).toMatchObject({ httpOnly: true, sameSite: "Lax" });
});

test("tanpa sesi, halaman dasbor mengarah ke login", async ({ page }) => {
  for (const alamat of ["/admin", "/admin/dua-langkah"]) {
    await page.goto(alamat);
    await expect(page).toHaveURL(/\/admin\/masuk$/);
  }
});
