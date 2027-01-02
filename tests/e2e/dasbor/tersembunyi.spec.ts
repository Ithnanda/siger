import { expect, test } from "@playwright/test";

const HEADER_PENGECOH: Record<string, string>[] = [
  {},
  { "next-router-prefetch": "1" },
  { purpose: "prefetch" },
  { RSC: "1" },
  { RSC: "1", "next-router-prefetch": "1" },
];

for (const alamat of ["/", "/koleksi", "/koleksi/siger-pepadun", "/museum", "/tidak-ada", "/manifest.webmanifest", "/robots.txt", "/sitemap.xml"]) {
  test(`${alamat} tidak menyebut dasbor`, async ({ request }) => {
    const isi = (await (await request.get(alamat)).text()).toLowerCase();
    expect(isi).not.toContain("admin");
    expect(isi).not.toContain("dasbor");
  });
}

test("halaman pengunjung tetap boleh diindeks mesin pencari", async ({ request }) => {
  expect((await request.get("/")).headers()["x-robots-tag"]).toBeUndefined();
});

for (const headers of HEADER_PENGECOH) {
  test(`dasbor tanpa login tertutup dan tidak diindeks, header ${JSON.stringify(headers)}`, async ({ request }) => {
    for (const alamat of ["/admin", "/admin/akun", "/admin/riwayat", "/admin/apa-saja"]) {
      const jawaban = await request.get(alamat, { headers, maxRedirects: 0 });
      const isi = await jawaban.text();
      expect(jawaban.status() === 307 || isi.includes("/admin/masuk"), alamat).toBe(true);
      expect(isi, alamat).not.toContain("Anda masuk sebagai");
      expect(isi, alamat).not.toContain("<table");
      expect(jawaban.headers()["x-robots-tag"], alamat).toBe("noindex, nofollow");
      expect(jawaban.headers()["cache-control"], alamat).toContain("no-store");
    }
  });
}
