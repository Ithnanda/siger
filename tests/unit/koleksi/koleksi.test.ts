import { describe, expect, test } from "vitest";
import { bentukFoto } from "@/fitur/koleksi/DindingKoleksi";
import { dataKoleksi } from "@/fitur/koleksi/isi";
import { saringKoleksi, skemaSaringan } from "@/fitur/koleksi/saring";
import { skemaDataKoleksi } from "@/fitur/koleksi/skema";
import { ambilKoleksi, ambilKoleksiLain, ambilUnggulan } from "@/fitur/koleksi/sumber";

const sah = () => structuredClone(dataKoleksi);
const lolos = (data: unknown) => skemaDataKoleksi.safeParse(data).success;

describe("skema data koleksi", () => {
  test("isi sementara lolos dan semuanya ditandai contoh", () => {
    expect(lolos(dataKoleksi)).toBe(true);
    expect(dataKoleksi.koleksi.every((k) => k.contoh)).toBe(true);
  });

  test.each(["Siger Pepadun", "siger_pepadun", "-siger", "siger--pepadun", "../siger"])("menolak slug %s", (slug) => {
    const data = sah();
    data.koleksi[0]!.slug = slug;
    expect(lolos(data)).toBe(false);
  });

  test("menolak slug kembar, ruang tak dikenal, dan urutan unggulan kembar", () => {
    const kembar = sah();
    kembar.koleksi[1]!.slug = kembar.koleksi[0]!.slug;
    const ruangAsing = sah();
    ruangAsing.koleksi[0]!.ruang = "gudang";
    const urutanKembar = sah();
    urutanKembar.koleksi[1]!.urutanUnggulan = urutanKembar.koleksi[0]!.urutanUnggulan;
    expect([kembar, ruangAsing, urutanKembar].map(lolos)).toEqual([false, false, false]);
  });
});

describe("sumber", () => {
  test("unggulan berurutan, dimulai dari Siger Pepadun, paling banyak lima", async () => {
    const unggulan = await ambilUnggulan();
    expect(unggulan.map((k) => k.urutanUnggulan)).toEqual([1, 2, 3, 4, 5]);
    expect(unggulan[0]?.nama).toBe("Siger Pepadun");
  });

  test("koleksi lain satu ruang tanpa dirinya sendiri", async () => {
    const keris = (await ambilKoleksi("keris"))!;
    expect((await ambilKoleksiLain(keris)).map((k) => k.slug)).toEqual(["meriam", "pedang", "kain-tapis"]);
  });

  test("slug yang tidak dikenal menghasilkan null", async () => {
    expect(await ambilKoleksi("tidak-ada")).toBeNull();
  });
});

describe("saringan", () => {
  const daftar = dataKoleksi.koleksi;
  const slug = (cari: string, ruang = "") => saringKoleksi(daftar, cari, ruang).map((k) => k.slug);

  test("tanpa saringan semua tampil", () => expect(slug("  ")).toHaveLength(daftar.length));
  test("huruf besar dan spasi berlebih diabaikan", () => expect(slug("  SIGER ")).toEqual(["siger-pepadun"]));
  test("urutan kata bebas", () => expect(slug("arab piring")).toEqual(["piring-arab"]));
  test("nama dan ruang digabung", () => expect(slug("piring", "seni-rupa")).toEqual(["piring-hias"]));
  test("tidak ada yang cocok", () => expect(slug("candi")).toEqual([]));
  test("nilai alamat yang aneh dianggap kosong", () => {
    expect(skemaSaringan.parse({ cari: ["a", "b"], ruang: "x".repeat(200) })).toEqual({ cari: "", ruang: "" });
  });
});

test.each([
  [1200, 900, "lebar"],
  [900, 1200, "tegak"],
  [1000, 1000, "persegi"],
])("foto %i x %i berbentuk %s", (width, height, bentuk) => {
  expect(bentukFoto({ src: "/foto/a.jpg", width, height, alt: "a", kredit: "a" })).toBe(bentuk);
});
