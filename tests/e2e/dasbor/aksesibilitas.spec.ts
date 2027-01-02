import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { kodeTotp } from "../../../scripts/akun/totp";
import { buatAkunE2e, buatUndanganE2e, masukCepat, pakaiIpSendiri, SANDI } from "./bantu";

const TAG_WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const LEBAR = [390, 1280];

test.use({ contextOptions: { reducedMotion: "reduce" } });

async function pasangTampilan(page: Page, tema: string, ukuran: number) {
  await page.addInitScript((nilai) => {
    window.localStorage.setItem("siger:tampilan", nilai);
  }, JSON.stringify({ tema, ukuran, warna: "emas", gerak: "biasa" }));
}

// Mengumpulkan pelanggaran CSP dari konsol selama tes berjalan.
function catatCsp(page: Page): string[] {
  const pelanggaran: string[] = [];
  page.on("console", (pesan) => {
    if (/content security policy/i.test(pesan.text())) pelanggaran.push(pesan.text());
  });
  return pelanggaran;
}

async function siapkanAlamat(page: Page): Promise<{ luar: string[]; dalam: string[] }> {
  const { jalur } = await buatUndanganE2e("Sari Uji");
  const admin = await buatAkunE2e("admin", "Nama Petugas Museum Yang Cukup Panjang");
  const lain = await buatAkunE2e("staf");
  await pakaiIpSendiri(page);
  return {
    luar: ["/admin/masuk", jalur, "/admin/undangan/tidak-berlaku"],
    dalam: await masukCepat(page, admin).then(() => [
      "/admin",
      "/admin/akun",
      "/admin/akun/baru",
      `/admin/akun/${lain.id}`,
      `/admin/akun/${admin.id}`,
      "/admin/riwayat",
      "/admin/apa-saja",
    ]),
  };
}

async function kunjungi(page: Page, periksa: (label: string) => Promise<void>) {
  const { luar, dalam } = await siapkanAlamat(page);
  for (const alamat of [...dalam, ...luar]) {
    if (alamat === luar[0]) await page.context().clearCookies();
    await page.goto(alamat);
    for (const width of LEBAR) {
      await page.setViewportSize({ width, height: 800 });
      await periksa(`${alamat.replace(/undangan\/.{20,}/, "undangan/token")} ${width}px`);
    }
  }
}

for (const tema of ["gading", "malam", "kontras"]) {
  test(`semua layar dasbor lolos WCAG 2.2 AA di tema ${tema}`, async ({ page }) => {
    test.setTimeout(90_000);
    await pasangTampilan(page, tema, 100);
    const csp = catatCsp(page);
    await kunjungi(page, async (label) => {
      const { violations } = await new AxeBuilder({ page }).withTags(TAG_WCAG).analyze();
      expect.soft(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), label).toEqual([]);
    });
    expect(csp).toEqual([]);
  });
}

test("tidak ada luapan ke samping di ukuran huruf 200%", async ({ page }) => {
  test.setTimeout(60_000);
  await pasangTampilan(page, "gading", 200);
  await kunjungi(page, async (label) => {
    const lebih = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect.soft(lebih, label).toBeLessThanOrEqual(0);
  });
});

test("dialog konfirmasi lolos WCAG 2.2 AA dan mengembalikan fokus", async ({ page }) => {
  const [admin, staf] = await Promise.all([buatAkunE2e("admin"), buatAkunE2e("staf")]);
  await masukCepat(page, admin);
  await page.goto(`/admin/akun/${staf.id}`);
  const pemicu = page.getByRole("button", { name: "Atur ulang dua langkah" });
  await pemicu.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("button", { name: "Batal" })).toBeFocused();
  const { violations } = await new AxeBuilder({ page }).withTags(TAG_WCAG).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(pemicu).toBeFocused();
});

test("masuk bisa dilakukan hanya dengan keyboard, tombol Aa lebih dulu", async ({ page }) => {
  const akun = await buatAkunE2e("admin");
  await pakaiIpSendiri(page);
  await page.goto("/admin/masuk");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: /atur tampilan/i })).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.type(akun.email);
  await page.keyboard.press("Tab");
  await page.keyboard.type(SANDI);
  await page.keyboard.press("Enter");
  await expect(page.getByLabel("Kode 6 angka")).toBeFocused();
  await page.keyboard.type(kodeTotp(akun.kunciTotp));
  await page.keyboard.press("Enter");
  await expect(page.getByText("Anda masuk sebagai Admin.")).toBeVisible();
  await page.reload();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: /atur tampilan/i })).toBeFocused();
});
