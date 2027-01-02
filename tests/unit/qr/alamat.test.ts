import { describe, expect, test } from "vitest";
import { alamatKoleksi, asalSitus } from "../../../scripts/qr/alamat";

describe("alamat situs untuk QR", () => {
  test.each([
    ["https://contoh.id", "https://contoh.id"],
    ["https://contoh.id/", "https://contoh.id"],
    ["http://192.168.1.7:3000", "http://192.168.1.7:3000"],
    ["http://localhost:3000", "http://localhost:3000"],
  ])("menerima %s", (masukan, asal) => expect(asalSitus(masukan)).toBe(asal));

  test.each([
    undefined,
    "",
    "contoh.id",
    "http://contoh.id",
    "http://192.168.1.7.contoh.id",
    "ftp://contoh.id",
    "https://contoh.id/koleksi",
    "https://contoh.id/?a=1",
    "https://staf:sandi@contoh.id",
  ])("menolak %s", (masukan) => expect(() => asalSitus(masukan)).toThrow());

  test("alamat koleksi tetap", () => {
    expect(alamatKoleksi("https://contoh.id", "keris")).toBe("https://contoh.id/koleksi/keris");
  });
});
