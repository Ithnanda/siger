import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { BarisInfo } from "@/bersama/komponen/BarisInfo";
import { Ikon, type NamaIkon } from "@/bersama/ikon/Ikon";
import { kelasTombol } from "@/bersama/komponen/tombol";

const SEMUA_IKON: NamaIkon[] = ["beranda", "museum", "qr", "jam", "tiket", "lokasi", "koleksi", "cari", "panahKanan", "gambar", "film", "centang", "pasang", "akses"];

describe("Ikon", () => {
  test.each(SEMUA_IKON)("ikon %s tersembunyi dari pembaca layar dan punya gambar", (nama) => {
    const { container } = render(<Ikon nama={nama} />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("focusable", "false");
    expect(svg!.querySelectorAll("path, circle").length).toBeGreaterThan(0);
  });
});

describe("kelasTombol", () => {
  test("utama memakai warna aksi dan target sentuh 48 px", () => {
    const kelas = kelasTombol("utama").split(" ");
    expect(kelas).toEqual(
      expect.arrayContaining(["bg-aksi", "text-aksi-teks", "min-h-12", "rounded-full", "font-semibold", "tombol"]),
    );
  });

  test("kedua memakai latar lembut tanpa garis tepi dan tanpa warna aksi", () => {
    const kelas = kelasTombol("kedua").split(" ");
    expect(kelas).toEqual(expect.arrayContaining(["bg-permukaan", "text-teks", "min-h-12", "tombol"]));
    expect(kelas).not.toContain("bg-aksi");
    expect(kelas).not.toContain("border-2");
  });

  test("penuh membuat tombol selebar wadah", () => {
    expect(kelasTombol("utama", { penuh: true }).split(" ")).toContain("w-full");
    expect(kelasTombol("utama").split(" ")).not.toContain("w-full");
  });
});

test("BarisInfo merender pasangan istilah dan isi di dalam daftar", () => {
  render(
    <dl>
      <BarisInfo ikon="jam" judul="Jam buka" isi="[Jam buka dari museum]" />
    </dl>,
  );
  expect(screen.getByRole("term")).toHaveTextContent("Jam buka");
  expect(screen.getByRole("definition")).toHaveTextContent("[Jam buka dari museum]");
});
