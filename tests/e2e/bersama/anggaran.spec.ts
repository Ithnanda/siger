import { expect, test } from "@playwright/test";

// Janji di Rancangan v2 bagian 5: halaman awal tanpa 3D < 1 MB.
test("Beranda dengan cache kosong di bawah 1 MB", async ({ page }) => {
  const ukuran: Promise<number>[] = [];
  page.on("response", (respons) => {
    ukuran.push(
      respons
        .body()
        .then((isi) => isi.length)
        .catch(() => 0),
    );
  });

  await page.goto("/", { waitUntil: "networkidle" });
  const total = (await Promise.all(ukuran)).reduce((a, b) => a + b, 0);
  console.log(`Total Beranda: ${total} byte`);
  expect(total).toBeLessThan(1_000_000);
});
