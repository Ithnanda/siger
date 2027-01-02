import { describe, expect, test } from "vitest";
import { infoMuseum } from "@/fitur/museum/isi";
import { skemaInfoMuseum } from "@/fitur/museum/skema";

test("isi museum sementara lolos skema dan dimulai dari Siger Pepadun", () => {
  expect(skemaInfoMuseum.safeParse(infoMuseum).success).toBe(true);
  expect(infoMuseum.koleksiUnggulan[0]?.nama).toBe("Siger Pepadun");
});

describe("skema menolak isi yang salah", () => {
  const sah = () => structuredClone(infoMuseum);

  test("tanpa koleksi unggulan", () => {
    expect(skemaInfoMuseum.safeParse({ ...sah(), koleksiUnggulan: [] }).success).toBe(false);
  });

  test("lebih dari lima koleksi unggulan", () => {
    const satu = { slug: "koleksi-x", nama: "[Nama koleksi]", ruang: "Ruang [nama]" };
    const enam = Array.from({ length: 6 }, (_, i) => ({ ...satu, slug: `koleksi-${i}` }));
    expect(skemaInfoMuseum.safeParse({ ...sah(), koleksiUnggulan: enam }).success).toBe(false);
  });

  test("slug yang bukan huruf kecil, angka, dan tanda hubung", () => {
    const isi = sah();
    isi.koleksiUnggulan[0]!.slug = "Siger Pepadun";
    expect(skemaInfoMuseum.safeParse(isi).success).toBe(false);
  });

  test.each(["", "   "])("teks kosong atau spasi saja (%j)", (kosong) => {
    expect(skemaInfoMuseum.safeParse({ ...sah(), jamBuka: kosong }).success).toBe(false);
    expect(skemaInfoMuseum.safeParse({ ...sah(), kisah: [kosong] }).success).toBe(false);
  });

  test.each(["urlSumber", "urlLisensi"])("kredit foto dengan %s bukan https", (kunci) => {
    const isi = sah();
    const fotoPembuka = { ...isi.fotoPembuka, [kunci]: "http://contoh.id" };
    expect(skemaInfoMuseum.safeParse({ ...isi, fotoPembuka }).success).toBe(false);
  });

  test("tanpa ruang pamer atau kisah", () => {
    expect(skemaInfoMuseum.safeParse({ ...sah(), ruangPamer: [] }).success).toBe(false);
    expect(skemaInfoMuseum.safeParse({ ...sah(), kisah: [] }).success).toBe(false);
  });
});
