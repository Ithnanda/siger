import { expect, test, type Page } from "@playwright/test";

// React memakai animasi berdurasi 0 untuk menyembunyikan salinan akar halaman; itu bukan gerak yang terlihat.
const jumlahAnimasi = (page: Page) =>
  page.evaluate(() => document.getAnimations().filter((a) => a.effect?.getComputedTiming().duration !== 0).length);

const samar = (page: Page, pemilih: string) =>
  page.locator(pemilih).evaluateAll((semua) => semua.filter((el) => getComputedStyle(el).opacity !== "1").map((el) => el.textContent));

async function simpanGerak(page: Page, gerak: string) {
  await page.addInitScript((nilai) => {
    window.localStorage.setItem("siger:tampilan", nilai);
  }, JSON.stringify({ tema: "gading", ukuran: 100, warna: "emas", gerak }));
}

async function pindahKeMuseum(page: Page) {
  const nav = page.getByRole("navigation", { name: "Navigasi utama" });
  await nav.getByRole("link", { name: /Museum/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Tentang Museum Lampung");
}

test.describe("gerak biasa", () => {
  test("logo dan pembuka bergerak saat halaman dibuka, lalu terlihat penuh", async ({ page }) => {
    await page.goto("/", { waitUntil: "commit" });
    await page.waitForSelector(".masuk");
    const nama = await page.evaluate(() => document.getAnimations().map((a) => (a as CSSAnimation).animationName));
    expect(nama).toEqual(expect.arrayContaining(["ungkap", "muncul"]));
    await expect.poll(() => samar(page, ".masuk")).toEqual([]);
  });

  // Pengunjung bisa berhenti menggulir kapan saja: teks di tepi bawah layar tidak boleh tertinggal samar.
  test("bagian naik saat digulir ke layar tanpa pernah samar", async ({ page }) => {
    await page.goto("/");
    expect(await samar(page, ".gulir")).toEqual([]);
    const bagian = page.getByRole("region", { name: "Sebelum berangkat" });
    await expect(bagian).toHaveCSS("translate", "0px 32px");
    await bagian.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await expect(bagian).toHaveCSS("translate", /^(none|0px)$/);
  });

  test("setelah logo terungkap, cincin fokusnya tidak terpotong", async ({ page }) => {
    await page.goto("/");
    const logo = page.getByRole("banner").getByRole("link", { name: "SIGER" });
    await expect(logo).toHaveCSS("clip-path", "none");
  });

  test("menyalakan gerak lagi di panel tidak memutar ulang animasi masuk", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /atur tampilan/i }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("radio", { name: "Kurangi" }).check();
    await dialog.getByRole("radio", { name: "Biasa" }).check();
    const nama = await page.evaluate(() => document.getAnimations().map((a) => (a as CSSAnimation).animationName));
    expect(nama.filter((n) => ["naik", "tumbuh", "pudar", "muncul", "ungkap"].includes(n))).toEqual([]);
  });

  test("dasar halaman: tidak ada isi yang tertinggal samar", async ({ page }) => {
    await page.goto("/museum");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect.poll(() => samar(page, ".gulir, .masuk")).toEqual([]);
  });

  test("pindah halaman: isi berganti dengan transisi, kepala tetap, pembuka tidak diputar ulang", async ({ page }) => {
    const galat: string[] = [];
    page.on("console", (pesan) => pesan.type() === "error" && galat.push(pesan.text()));
    page.on("pageerror", (e) => galat.push(e.message));
    await page.goto("/");
    // Tunggu animasi pembuka selesai, supaya yang dicatat hanya gerak karena pindah halaman.
    await page.evaluate(() =>
      Promise.all([...document.querySelectorAll(".masuk, .ungkap")].flatMap((el) => el.getAnimations().map((a) => a.finished))),
    );
    await page.evaluate(() => {
      const catatan: string[] = [];
      (window as unknown as { catatan: string[] }).catatan = catatan;
      document.addEventListener("animationstart", (e) => catatan.push(`${e.animationName}:${(e.target as Element).className}`), true);
      const asli = document.startViewTransition.bind(document);
      document.startViewTransition = ((...a: Parameters<typeof asli>) => {
        const transisi = asli(...a);
        void transisi.ready.then(() => {
          catatan.push(`akar:${getComputedStyle(document.documentElement, "::view-transition-group(root)").opacity}`);
          for (const animasi of document.getAnimations()) {
            if (animasi.effect?.getComputedTiming().duration !== 0) catatan.push((animasi.effect as KeyframeEffect).pseudoElement ?? "");
          }
        });
        return transisi;
      }) as typeof document.startViewTransition;
    });
    await pindahKeMuseum(page);
    await expect(page.locator("html")).toHaveAttribute("data-pindah", "1");
    const baca = () => page.evaluate(() => (window as unknown as { catatan: string[] }).catatan);
    await expect.poll(async () => (await baca()).some((n) => n.startsWith("::view-transition-new"))).toBe(true);
    const catatan = await baca();
    // Salinan akar halaman (kepala dan kaki) disembunyikan, jadi yang terlihat adalah aslinya yang diam.
    expect(catatan).toContain("akar:0");
    expect(catatan.filter((n) => /^(ungkap|muncul):.*(ungkap|masuk)/.test(n))).toEqual([]);
    expect(await samar(page, ".masuk")).toEqual([]);
    expect(galat).toEqual([]);
  });
});

test.describe("HP meminta gerak dikurangi", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("tanpa animasi dan semua isi langsung terlihat", async ({ page }) => {
    await page.goto("/");
    expect(await jumlahAnimasi(page)).toBe(0);
    expect(await samar(page, ".gulir, .masuk")).toEqual([]);
  });

  test("pilihan Biasa tidak menyalakannya kembali dan panel menjelaskan sebabnya", async ({ page }) => {
    await simpanGerak(page, "biasa");
    await page.goto("/");
    expect(await jumlahAnimasi(page)).toBe(0);
    await page.getByRole("button", { name: /atur tampilan/i }).click();
    await expect(page.getByText("HP Anda meminta gerak dikurangi, jadi gerak tetap mati.")).toBeVisible();
  });
});

test.describe("pilihan Kurangi di panel Aa", () => {
  test.beforeEach(({ page }) => simpanGerak(page, "kurangi"));

  test("tanpa animasi dan semua isi langsung terlihat", async ({ page }) => {
    await page.goto("/");
    expect(await jumlahAnimasi(page)).toBe(0);
    expect(await samar(page, ".gulir, .masuk")).toEqual([]);
  });

  test("pindah halaman tanpa animasi", async ({ page }) => {
    await page.goto("/");
    await pindahKeMuseum(page);
    expect(await jumlahAnimasi(page)).toBe(0);
  });
});
