import "server-only";
import { create } from "qrcode";

export type GambarQr = { lebar: number; jalur: string };

// Jalur SVG, bukan HTML jadi, supaya bisa digambar React tanpa dangerouslySetInnerHTML.
export function buatQr(isi: string): GambarQr {
  const { modules } = create(isi, { errorCorrectionLevel: "M" });
  const kotak: string[] = [];
  for (let baris = 0; baris < modules.size; baris++) {
    for (let kolom = 0; kolom < modules.size; kolom++) {
      if (modules.get(baris, kolom)) kotak.push(`M${kolom} ${baris}h1v1h-1z`);
    }
  }
  return { lebar: modules.size, jalur: kotak.join("") };
}
