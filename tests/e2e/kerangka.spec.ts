import { expect, test } from "@playwright/test";

const tombolAa = (page: import("@playwright/test").Page) => page.getByRole("button", { name: /atur tampilan/i });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("tombol Aa adalah elemen pertama yang menerima fokus", async ({ page }) => {
  await page.keyboard.press("Tab");
  await expect(tombolAa(page)).toBeFocused();
});

test("Escape membatalkan pratinjau dan mengembalikan fokus ke tombol Aa", async ({ page }) => {
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Atur tampilan" });
  await expect(dialog).toBeVisible();

  await dialog.getByRole("radio", { name: "Redup, untuk ruang gelap" }).check();
  await expect(page.locator("html")).toHaveAttribute("data-tema", "malam");

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.locator("html")).toHaveAttribute("data-tema", "gading");
  await expect(tombolAa(page)).toBeFocused();
});

test("ukuran huruf yang disimpan bertahan setelah halaman dimuat ulang", async ({ page }) => {
  await tombolAa(page).click();
  const dialog = page.getByRole("dialog", { name: "Atur tampilan" });
  await dialog.getByRole("radio", { name: "200%" }).check();
  await dialog.getByRole("button", { name: "Simpan" }).click();
  await expect(dialog).toBeHidden();

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-ukuran", "200");
});

test("tautan Beranda ditandai sebagai halaman aktif", async ({ page }) => {
  const nav = page.getByRole("navigation", { name: "Navigasi utama" });
  await expect(nav.getByRole("link", { name: "Beranda" })).toHaveAttribute("aria-current", "page");
});

test("HP: nav bawah tidak menutupi elemen terakhir yang difokus keyboard", async ({ page }, info) => {
  test.skip(info.project.name !== "hp", "nav bawah hanya di bawah 1024 px");
  const nav = page.getByRole("navigation", { name: "Navigasi utama" });
  await expect(nav).toHaveCSS("position", "fixed");
  // Hidrasi React membuang elemen uji yang disisipkan terlalu awal.
  await page.waitForLoadState("networkidle");

  // Tautan terakhir sengaja diletakkan 40 px dari bawah layar, tepat di bawah nav bawah:
  // browser menganggapnya sudah terlihat, jadi hanya scroll-padding yang membuatnya digulir keluar dari balik nav.
  await page.evaluate(() => {
    const main = document.querySelector("main")!;
    const pengisi = document.createElement("div");
    pengisi.style.height = "3000px";
    main.prepend(pengisi);
    const tautan = document.createElement("a");
    tautan.href = "#isi";
    tautan.textContent = "Tautan terakhir uji";
    main.append(tautan);
    const atasMutlak = tautan.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, atasMutlak - (window.innerHeight - 40));
  });

  await page.keyboard.press("Shift+Tab");
  const terakhir = page.getByRole("link", { name: "Tautan terakhir uji" });
  await expect(terakhir).toBeFocused();

  const kotakNav = (await nav.boundingBox())!;
  const kotakFokus = (await terakhir.boundingBox())!;
  expect(kotakFokus.y + kotakFokus.height).toBeLessThanOrEqual(kotakNav.y);
});

test("web: nav berada di dalam kepala halaman dan tidak menempel", async ({ page }, info) => {
  test.skip(info.project.name !== "web", "nav atas mulai 1024 px");
  const nav = page.getByRole("banner").getByRole("navigation", { name: "Navigasi utama" });
  await expect(nav).toBeVisible();
  await expect(nav).not.toHaveCSS("position", "fixed");
});

test("logo di kepala halaman bernama SIGER dan menuju Beranda", async ({ page }) => {
  await expect(page.getByRole("banner").getByRole("link", { name: "SIGER" })).toHaveAttribute("href", "/");
});

test("kaki halaman selalu gelap", async ({ page }) => {
  await expect(page.getByRole("contentinfo")).toHaveCSS("background-color", "rgb(35, 29, 24)");
});

test("mengganti tema ke Redup memuat logo versi terang", async ({ page }) => {
  await page.evaluate(() => {
    document.documentElement.dataset.tema = "malam";
  });
  const logo = page.getByRole("banner").getByRole("img", { name: "SIGER" });
  await expect(logo).toHaveCount(1);
  await expect(logo).toHaveAttribute("src", /kata-terang/);
  await expect.poll(() => logo.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
});

test("warna yang disimpan berlaku setelah halaman dimuat ulang", async ({ page }) => {
  await tombolAa(page).click();
  const dialog = page.getByRole("dialog", { name: "Atur tampilan" });
  await dialog.getByRole("radio", { name: "Biru Teluk" }).check();
  await dialog.getByRole("button", { name: "Simpan" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-warna", "biru");
  await expect(page.locator(".bg-aksi:visible")).toHaveCSS("background-color", "rgb(31, 95, 139)");
});

test("catatan warna hanya terlihat di tema Kontras tinggi", async ({ page }) => {
  await tombolAa(page).click();
  const dialog = page.getByRole("dialog", { name: "Atur tampilan" });
  const catatan = dialog.getByText("Di tema Kontras tinggi, warna aksen selalu emas.");
  await expect(catatan).toBeHidden();
  await dialog.getByRole("radio", { name: "Kontras tinggi" }).check();
  await expect(catatan).toBeVisible();
  await expect(dialog).toHaveCSS("box-shadow", /^(none|(rgba\(0, 0, 0, 0\) 0px 0px 0px 0px(, )?)+)$/);
});
