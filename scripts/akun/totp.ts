import { createHmac } from "node:crypto";

const ABJAD = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

function dariBase32(teks: string): Buffer {
  const bit = [...teks.replace(/[\s=]/g, "").toUpperCase()]
    .map((huruf) => ABJAD.indexOf(huruf).toString(2).padStart(5, "0"))
    .join("");
  return Buffer.from((bit.match(/.{8}/g) ?? []).map((delapan) => parseInt(delapan, 2)));
}

// TOTP standar (RFC 6238): SHA-1, 30 detik, 6 angka, sama dengan aplikasi autentikator di HP.
export function kodeTotp(rahasia: string | Buffer, sekarang = Date.now()): string {
  const kunci = typeof rahasia === "string" ? dariBase32(rahasia) : rahasia;
  const langkah = Buffer.alloc(8);
  langkah.writeBigUInt64BE(BigInt(Math.floor(sekarang / 30_000)));
  const ringkas = createHmac("sha1", kunci).update(langkah).digest();
  const geser = ringkas[ringkas.length - 1]! & 0xf;
  return ((ringkas.readUInt32BE(geser) & 0x7fffffff) % 1_000_000).toString().padStart(6, "0");
}
