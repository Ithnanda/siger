import { expect, test } from "@playwright/test";

test("tidak ada kode yang dilanggar CSP di Beranda dan panel Aa", async ({ page }) => {
  // Pelanggaran yang ditangkap browser (misalnya percobaan eval) tidak selalu muncul di konsol.
  await page.addInitScript(() => {
    const catatan: string[] = [];
    (window as unknown as { pelanggaranCsp: string[] }).pelanggaranCsp = catatan;
    document.addEventListener("securitypolicyviolation", (e) => {
      catatan.push(`${e.violatedDirective} ${e.blockedURI} ${e.sourceFile}:${e.lineNumber}`);
    });
  });
  await page.goto("/");
  await page.getByRole("button", { name: /atur tampilan/i }).click();
  await page.getByRole("dialog", { name: "Atur tampilan" }).getByRole("radio", { name: "Kontras tinggi" }).check();
  await page.waitForLoadState("networkidle");

  const pelanggaran = await page.evaluate(() => (window as unknown as { pelanggaranCsp: string[] }).pelanggaranCsp);
  expect(pelanggaran).toEqual([]);
});

test("beranda dikirim dengan CSP bernonce dan header keamanan", async ({ page }) => {
  const pesanCsp: string[] = [];
  page.on("console", (pesan) => {
    if (pesan.text().includes("Content Security Policy")) pesanCsp.push(pesan.text());
  });

  const response = await page.goto("/");
  expect(response).not.toBeNull();
  const header = response!.headers();

  const csp = header["content-security-policy"] ?? "";
  expect(csp).toMatch(/'nonce-[A-Za-z0-9+/=]+'/);
  expect(csp).not.toContain("unsafe-eval");

  expect(header["strict-transport-security"]).toBe("max-age=63072000; includeSubDomains; preload");
  expect(header["x-content-type-options"]).toBe("nosniff");
  expect(header["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(header["permissions-policy"]).toBe(
    "camera=(), microphone=(), geolocation=(), xr-spatial-tracking=(), payment=(), usb=()",
  );
  expect(header["cross-origin-opener-policy"]).toBe("same-origin");
  expect(header["x-powered-by"]).toBeUndefined();

  // Browser menyembunyikan atribut nonce setelah HTML diurai; nilainya tetap ada di properti `nonce`.
  const nonceSkrip = await page.locator("script").evaluateAll((skrip) =>
    skrip.map((s) => (s as HTMLScriptElement).nonce),
  );
  expect(nonceSkrip.length).toBeGreaterThan(0);
  for (const nonce of nonceSkrip) expect(nonce).not.toBe("");

  await page.waitForLoadState("networkidle");
  expect(pesanCsp).toEqual([]);
});
