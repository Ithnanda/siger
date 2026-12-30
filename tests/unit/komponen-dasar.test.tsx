import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { BarisInfo } from "@/komponen/BarisInfo";
import { Ikon, type NamaIkon } from "@/komponen/ikon/Ikon";
import { KartuCeruk } from "@/komponen/KartuCeruk";
import { GarisBerlian } from "@/komponen/motif/GarisBerlian";
import { LengkungEmas } from "@/komponen/motif/LengkungEmas";
import { SiluetAtap } from "@/komponen/motif/SiluetAtap";
import { kelasTombol } from "@/komponen/tombol";
import { teks } from "@/teks/id";

const SEMUA_IKON: NamaIkon[] = ["beranda", "museum", "qr", "jam", "tiket", "lokasi"];

describe("Ikon", () => {
  test.each(SEMUA_IKON)("ikon %s tersembunyi dari pembaca layar dan punya gambar", (nama) => {
    const { container } = render(<Ikon nama={nama} />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("focusable", "false");
    expect(svg!.querySelectorAll("path, circle").length).toBeGreaterThan(0);
  });
});

describe("motif hiasan", () => {
  test.each([
    ["SiluetAtap", SiluetAtap],
    ["LengkungEmas", LengkungEmas],
    ["GarisBerlian", GarisBerlian],
  ])("%s tidak dibacakan pembaca layar", (_nama, Motif) => {
    const { container } = render(<Motif />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });
});

describe("kelasTombol", () => {
  test("utama memakai warna aksi dan target sentuh 48 px", () => {
    const kelas = kelasTombol("utama").split(" ");
    expect(kelas).toEqual(
      expect.arrayContaining(["bg-aksi", "text-aksi-teks", "min-h-12", "rounded-tombol", "font-semibold", "tombol"]),
    );
  });

  test("kedua bergaris tepi dan tidak memakai warna aksi", () => {
    const kelas = kelasTombol("kedua").split(" ");
    expect(kelas).toEqual(expect.arrayContaining(["border-2", "border-teks", "text-teks", "min-h-12", "tombol"]));
    expect(kelas).not.toContain("bg-aksi");
  });

  test("penuh membuat tombol selebar wadah", () => {
    expect(kelasTombol("utama", { penuh: true }).split(" ")).toContain("w-full");
    expect(kelasTombol("utama").split(" ")).not.toContain("w-full");
  });
});

describe("KartuCeruk", () => {
  test("koleksi unggulan menampilkan pita dan nama sebagai judul", () => {
    render(<KartuCeruk nama="Siger Pepadun" ruang="Ruang [nama ruang pamer]" ukuran="besar" unggulan />);
    expect(screen.getByText("Unggulan")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Siger Pepadun" })).toBeInTheDocument();
    expect(screen.getByText("Ruang [nama ruang pamer]")).toBeInTheDocument();
  });

  test("koleksi biasa tanpa pita dan bukan tautan", () => {
    const { container } = render(<KartuCeruk nama="[Nama koleksi]" ruang="Ruang [nama]" ukuran="kecil" />);
    expect(screen.queryByText("Unggulan")).not.toBeInTheDocument();
    expect(container.querySelector("a")).toBeNull();
    expect(container.querySelector("article")).not.toBeNull();
  });

  // F8 menerjemahkan dengan mengganti teks/id.ts, jadi tidak boleh ada salinan yang ditulis langsung di komponen.
  test("pita dan penanda foto diambil dari teks antarmuka", () => {
    render(
      <>
        <KartuCeruk nama="A" ruang="B" ukuran="besar" unggulan />
        <KartuCeruk nama="C" ruang="D" ukuran="kecil" />
      </>,
    );
    expect(screen.getByText(teks.kartuKoleksi.unggulan)).toBeInTheDocument();
    expect(screen.getByText(teks.kartuKoleksi.fotoBesar)).toBeInTheDocument();
    expect(screen.getByText(teks.kartuKoleksi.fotoKecil)).toBeInTheDocument();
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
