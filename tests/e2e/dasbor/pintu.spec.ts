import { expect, test } from "@playwright/test";

const PUBLIK = "http://localhost:3100";

const HEADER_PENGECOH: Record<string, string>[] = [
  {},
  { "next-router-prefetch": "1" },
  { purpose: "prefetch" },
  { RSC: "1" },
  { RSC: "1", "next-router-prefetch": "1" },
  { Host: "localhost:3101" },
];

test.describe("server publik", () => {
  for (const alamat of ["/admin", "/admin/akun", "/api/auth/get-session"]) {
    for (const headers of HEADER_PENGECOH) {
      test(`${alamat} tidak ada, header ${JSON.stringify(headers)}`, async ({ request }) => {
        const jawaban = await request.get(PUBLIK + alamat, { headers, maxRedirects: 0 });
        expect(jawaban.status()).toBe(404);
      });
    }
  }

  test("/admin tampil sama dengan halaman yang memang tidak ada", async ({ page }) => {
    await page.goto(`${PUBLIK}/tidak-ada`);
    const isiBiasa = await page.locator("body").innerText();
    await page.goto(`${PUBLIK}/admin`);
    expect(await page.locator("body").innerText()).toBe(isiBiasa);
  });

  for (const alamat of ["/", "/koleksi", "/koleksi/siger-pepadun", "/museum", "/manifest.webmanifest"]) {
    test(`${alamat} tidak menyebut dasbor`, async ({ request }) => {
      const isi = (await (await request.get(PUBLIK + alamat)).text()).toLowerCase();
      expect(isi).not.toContain("admin");
      expect(isi).not.toContain("dasbor");
    });
  }
});

test.describe("server dasbor", () => {
  for (const alamat of ["/", "/koleksi"]) {
    test(`${alamat} diarahkan ke /admin`, async ({ request }) => {
      const jawaban = await request.get(alamat, { maxRedirects: 0 });
      expect(jawaban.status()).toBe(307);
      expect(new URL(jawaban.headers()["location"] ?? "", "http://localhost:3101").pathname).toBe("/admin");
    });
  }

  test("/admin melarang mesin pencari dan penyimpanan", async ({ request }) => {
    const header = (await request.get("/admin")).headers();
    expect(header["x-robots-tag"]).toBe("noindex, nofollow");
    expect(header["cache-control"]).toContain("private");
    expect(header["cache-control"]).toContain("no-store");
  });
});
