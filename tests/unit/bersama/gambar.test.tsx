import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { GAMBAR } from "@/bersama/aset/gambar";
import { FotoPembuka } from "@/fitur/beranda/FotoPembuka";
import { Logo } from "@/bersama/komponen/Logo";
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
      <FotoPembuka />
    </>,
  );
  expect(container.querySelectorAll("[style]")).toHaveLength(0);
});

test("foto pembuka punya alt, keterangan, kredit, dan lisensi yang bertaut", () => {
  const { container } = render(<FotoPembuka />);
  const foto = infoMuseum.fotoPembuka;
  expect(screen.getByRole("img", { name: foto.alt })).toHaveAttribute("fetchpriority", "high");
  expect(container.querySelector('source[media="(min-width: 64rem)"]')).not.toBeNull();
  expect(container.querySelector("figcaption")).toHaveTextContent(foto.keterangan);
  expect(screen.getByRole("link", { name: /Foto: Xiangliangzai/ })).toHaveAttribute("href", foto.urlSumber);
  expect(screen.getByRole("link", { name: /CC BY-SA 4\.0/ })).toHaveAttribute("href", foto.urlLisensi);
});
