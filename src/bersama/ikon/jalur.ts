// Koordinat dalam kotak 32x32, sama dengan ikon di mockup v2 (FigCraft).
export type BentukIkon =
  | { jenis: "jalur"; d: string; putus?: string }
  | { jenis: "lingkaran"; cx: number; cy: number; r: number };

export const JALUR_IKON = {
  beranda: [{ jenis: "jalur", d: "M5 15 L16 6 L27 15 M8 13 L8 26 L24 26 L24 13 M14 26 L14 19 L18 19 L18 26" }],
  museum: [
    {
      jenis: "jalur",
      d: "M4 12 L16 5 L28 12 Z M8 15 L8 24 M13 15 L13 24 M19 15 L19 24 M24 15 L24 24 M4 27 L28 27",
    },
  ],
  koleksi: [
    {
      jenis: "jalur",
      d: "M12 5 L20 5 M13 5 L13 9 C8 11 6 15 6 18 C6 23 10 27 12 27 L20 27 C22 27 26 23 26 18 C26 15 24 11 19 9 L19 5 M6.5 16 L25.5 16",
    },
  ],
  cari: [
    { jenis: "lingkaran", cx: 14, cy: 14, r: 8.5 },
    { jenis: "jalur", d: "M20.5 20.5 L27 27" },
  ],
  qr: [
    {
      jenis: "jalur",
      d: "M5 5 L13 5 L13 13 L5 13 Z M19 5 L27 5 L27 13 L19 13 Z M5 19 L13 19 L13 27 L5 27 Z M19 19 L22 19 L22 22 M27 19 L27 23 M19 26 L19 27 L27 27",
    },
  ],
  akun: [
    { jenis: "lingkaran", cx: 16, cy: 11, r: 5 },
    { jenis: "jalur", d: "M6 27 C7 21 11 19 16 19 C21 19 25 21 26 27" },
  ],
  jam: [
    { jenis: "lingkaran", cx: 16, cy: 16, r: 11 },
    { jenis: "jalur", d: "M16 10 L16 16 L20 19" },
  ],
  tiket: [
    {
      jenis: "jalur",
      d: "M5 9 L27 9 L27 13 C25 13 24 14.5 24 16 C24 17.5 25 19 27 19 L27 23 L5 23 L5 19 C7 19 8 17.5 8 16 C8 14.5 7 13 5 13 Z",
    },
    { jenis: "jalur", d: "M19 12 L19 20", putus: "2 3" },
  ],
  lokasi: [
    { jenis: "jalur", d: "M16 28 C16 28 7 19.5 7 13 C7 8 11 4 16 4 C21 4 25 8 25 13 C25 19.5 16 28 16 28 Z" },
    { jenis: "lingkaran", cx: 16, cy: 13, r: 3 },
  ],
  panahKanan: [{ jenis: "jalur", d: "M6 16 L26 16 M18 8 L26 16 L18 24" }],
  gambar: [
    { jenis: "jalur", d: "M8 5 L24 5 C26 5 27 6 27 8 L27 24 C27 26 26 27 24 27 L8 27 C6 27 5 26 5 24 L5 8 C5 6 6 5 8 5 Z M9 27 L20 16 L27 22" },
    { jenis: "lingkaran", cx: 12, cy: 12, r: 2.5 },
  ],
  film: [
    { jenis: "jalur", d: "M7 6 L25 6 C27 6 28 7 28 9 L28 23 C28 25 27 26 25 26 L7 26 C5 26 4 25 4 23 L4 9 C4 7 5 6 7 6 Z M10 6 L10 26 M22 6 L22 26 M4 13 L10 13 M4 19 L10 19 M22 13 L28 13 M22 19 L28 19" },
  ],
  centang: [{ jenis: "jalur", d: "M6 17 L13 24 L26 9" }],
  pasang: [{ jenis: "jalur", d: "M16 5 L16 20 M9 13 L16 20 L23 13 M6 27 L26 27" }],
  akses: [
    { jenis: "lingkaran", cx: 16, cy: 6, r: 2.5 },
    { jenis: "jalur", d: "M6 12 C12 13.5 20 13.5 26 12 M16 13 L16 20 M16 20 L12 28 M16 20 L20 28" },
  ],
} as const satisfies Record<string, readonly BentukIkon[]>;
