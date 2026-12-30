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
  qr: [
    {
      jenis: "jalur",
      d: "M5 5 L13 5 L13 13 L5 13 Z M19 5 L27 5 L27 13 L19 13 Z M5 19 L13 19 L13 27 L5 27 Z M19 19 L22 19 L22 22 M27 19 L27 23 M19 26 L19 27 L27 27",
    },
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
} as const satisfies Record<string, readonly BentukIkon[]>;
