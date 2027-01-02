// Jaringan lokal untuk uji pindai dengan HP di Wi-Fi yang sama.
const LOKAL = /^(localhost|127\.0\.0\.1|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)$/;

// QR permanen tidak bisa diperbaiki setelah dicetak, jadi alamat yang meragukan ditolak di sini.
export function asalSitus(masukan: string | undefined): string {
  if (!masukan || !URL.canParse(masukan)) {
    throw new Error("Tulis alamat situsnya, misalnya: npm run qr -- https://contoh.id");
  }
  const url = new URL(masukan);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && LOKAL.test(url.hostname))) {
    throw new Error("Alamat wajib https. http hanya boleh untuk uji di jaringan lokal.");
  }
  if (url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new Error("Tulis alamat utama saja, tanpa halaman atau tambahan lain di belakangnya.");
  }
  return url.origin;
}

export function alamatKoleksi(asal: string, slug: string): string {
  return `${asal}/koleksi/${slug}`;
}
