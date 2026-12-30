// upgrade-insecure-requests sengaja tidak dipakai: HTTPS dipaksa oleh HSTS dan reverse proxy,
// sedangkan direktif itu mengganggu uji di http://localhost.
export function buatCsp(nonce: string, dev: boolean): string {
  const skrip = ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'"];
  if (dev) skrip.push("'unsafe-eval'");

  return [
    "default-src 'self'",
    `script-src ${skrip.join(" ")}`,
    `style-src 'self' 'nonce-${nonce}'`,
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

// Permissions-Policy menolak semua fitur dulu; F2 (AR) dan F7 (mikrofon) membukanya nanti.
export const HEADER_KEAMANAN: Readonly<Record<string, string>> = Object.freeze({
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), xr-spatial-tracking=(), payment=(), usb=()",
  "Cross-Origin-Opener-Policy": "same-origin",
});
