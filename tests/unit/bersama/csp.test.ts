import { describe, expect, test } from "vitest";
import { buatCsp, HEADER_KEAMANAN } from "@/bersama/keamanan/csp";

describe("buatCsp produksi", () => {
  const csp = buatCsp("abc", false);

  test.each([
    "default-src 'self'",
    "script-src 'self' 'nonce-abc' 'strict-dynamic'",
    "style-src 'self' 'nonce-abc'",
    "font-src 'self'",
    "img-src 'self' blob: data:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ])("memuat direktif %s", (direktif) => {
    expect(csp).toContain(direktif);
  });

  test.each(["unsafe-eval", "unsafe-inline", "upgrade-insecure-requests"])(
    "tidak memuat %s",
    (dilarang) => {
      expect(csp).not.toContain(dilarang);
    },
  );

  test("tanpa spasi ganda atau baris baru", () => {
    expect(csp).not.toMatch(/\s{2,}|\n/);
  });
});

test("buatCsp pengembangan mengizinkan unsafe-eval untuk React dev", () => {
  expect(buatCsp("abc", true)).toContain("script-src 'self' 'nonce-abc' 'strict-dynamic' 'unsafe-eval'");
});

test("HEADER_KEAMANAN berisi header selain CSP", () => {
  expect(HEADER_KEAMANAN).toEqual({
    "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), xr-spatial-tracking=(), payment=(), usb=()",
    "Cross-Origin-Opener-Policy": "same-origin",
  });
});
