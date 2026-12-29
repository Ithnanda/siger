// CSS hasil build memendekkan #ffffff menjadi #fff.
export function hexPenuh(warna: string): string {
  const hex = warna.trim().toLowerCase();
  return /^#[0-9a-f]{3}$/.test(hex) ? `#${[...hex.slice(1)].map((h) => h + h).join("")}` : hex;
}

function luminansi(warna: string): number {
  const hex = hexPenuh(warna);
  if (!/^#[0-9a-f]{6}$/.test(hex)) throw new Error(`Bukan warna hex: "${warna}"`);
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const kanal = parseInt(hex.slice(i, i + 2), 16) / 255;
    return kanal <= 0.04045 ? kanal / 12.92 : ((kanal + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Rasio kontras WCAG 2.x antara dua warna hex.
export function rasioKontras(a: string, b: string): number {
  const [x, y] = [luminansi(a), luminansi(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
