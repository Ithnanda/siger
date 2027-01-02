import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { GAMBAR } from "@/bersama/aset/gambar";
import { Foto } from "@/bersama/foto/Foto";
import { skemaFoto } from "@/bersama/foto/skema";
import { Logo } from "@/bersama/komponen/Logo";
import { dataKoleksi } from "@/fitur/koleksi/isi";
import { infoMuseum } from "@/fitur/museum/isi";

function ukuranFile(src: string) {
  const isi = readFileSync(join(process.cwd(), "public", src));
  if (src.endsWith(".png")) return { width: isi.readUInt32BE(16), height: isi.readUInt32BE(20) };
  // JPEG: lompati segmen sampai SOF0 (C0) atau SOF2 (C2), yang memuat tinggi lalu lebar.
  let i = 2;
  while (isi[i + 1] !== 0xc0 && isi[i + 1] !== 0xc2) i += 2 + isi.readUInt16BE(i + 2);
  return { width: isi.readUInt16BE(i + 7), height: isi.readUInt16BE(i + 5) };
}

test.each(Object.entries(GAMBAR))("ukuran %s sama dengan file di public", (_nama, { src, width, height }) => {
  expect(ukuranFile(src)).toEqual({ width, height });
});

test("logo kata punya versi gelap dan terang yang bertukar menurut tema", () => {
  const { container } = render(<Logo jenis="kata" />);
  const gambar = screen.getAllByRole("img", { name: "SIGER" });
  expect(gambar).toHaveLength(2);
  const [gelap, terang] = container.querySelectorAll("picture");
  expect(gelap).toHaveClass("tema-gelap:hidden");
  expect(terang).toHaveClass("hidden", "tema-gelap:block");
});

test("logo penuh hanya versi terang", () => {
  render(<Logo jenis="penuh" />);
  expect(screen.getAllByRole("img")).toHaveLength(1);
  expect(screen.getByRole("img", { name: "SIGER, Sistem Interaktif Guide Experience Reality" })).toBeInTheDocument();
});

test("gambar tidak membawa atribut style yang diblokir CSP", () => {
  const { container } = render(
    <>
      <Logo jenis="kata" />
      <Logo jenis="penuh" />
    </>,
  );
  expect(container.querySelectorAll("[style]")).toHaveLength(0);
});

test("foto yang terdaftar di data ada di public dengan ukuran yang benar", () => {
  const foto = [infoMuseum.fotoPembuka, ...dataKoleksi.koleksi.map((k) => k.foto)].filter((f) => f !== null);
  for (const { src, width, height } of foto) expect(ukuranFile(src), src).toEqual({ width, height });
});

describe("Foto", () => {
  const foto = { src: "/foto/koleksi/keris.jpg", width: 900, height: 1200, alt: "Dua keris bersarung kayu", kredit: "Foto: Museum Lampung" };

  test("belum ada foto: tempat kosong berlabel", () => {
    render(<Foto foto={null} label="[Foto koleksi]" sizes="50vw" />);
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByText("[Foto koleksi]")).toBeInTheDocument();
  });

  test("foto utama punya alt, dimuat lebih dulu, dan tanpa atribut style", () => {
    const { container } = render(<Foto foto={foto} label="[Foto koleksi]" sizes="50vw" utama />);
    expect(screen.getByRole("img", { name: foto.alt })).toHaveAttribute("fetchpriority", "high");
    expect(container.querySelectorAll("[style]")).toHaveLength(0);
  });

  test("foto hiasan tidak dibacakan dan dimuat belakangan", () => {
    const { container } = render(<Foto foto={foto} label="[Foto koleksi]" sizes="50vw" hiasan />);
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
    expect(container.querySelector("img")).toHaveAttribute("loading", "lazy");
  });

  test.each(["/foto/../rahasia.jpg", "https://contoh.id/a.jpg", "/foto/keris.svg", "/logo/kata.jpg"])("skema menolak alamat %s", (src) => {
    expect(skemaFoto.safeParse({ ...foto, src }).success).toBe(false);
  });
});
