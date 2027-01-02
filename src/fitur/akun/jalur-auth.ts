// Better Auth menyediakan puluhan jalur. Yang tidak dipakai dasbor ditutup semuanya.
const TERBUKA = new Set([
  "POST /sign-in/email",
  "POST /sign-out",
  "POST /two-factor/enable",
  "POST /two-factor/verify-totp",
  "POST /two-factor/verify-backup-code",
  "GET /get-session",
]);

export function jalurDiizinkan(metode: string, jalur: string): boolean {
  return TERBUKA.has(`${metode} ${jalur}`);
}
