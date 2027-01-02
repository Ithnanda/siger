import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { TombolAa } from "@/fitur/tampilan/TombolAa";
import { teks } from "@/bersama/teks/id";

const html = document.documentElement;

beforeEach(() => {
  window.localStorage.clear();
  html.setAttribute("data-tema", "gading");
  html.setAttribute("data-ukuran", "100");
  html.setAttribute("data-warna", "emas");
  html.setAttribute("data-gerak", "biasa");
});

afterEach(() => {
  vi.restoreAllMocks();
});

async function bukaPanel() {
  const pengguna = userEvent.setup();
  render(<TombolAa />);
  await pengguna.click(screen.getByRole("button", { name: /atur tampilan/i }));
  return { pengguna, dialog: screen.getByRole("dialog", { name: "Atur tampilan" }) };
}

test("tombol Aa terlihat sebagai Aa dan bernama Atur tampilan", () => {
  render(<TombolAa />);
  const tombol = screen.getByRole("button", { name: /atur tampilan/i });
  expect(tombol).toHaveTextContent(/^Aa/);
  expect(tombol).toHaveAttribute("aria-haspopup", "dialog");
});

test("panel berisi empat kelompok pilihan dengan pilihan sekarang tercentang", async () => {
  const { dialog } = await bukaPanel();
  const KELOMPOK = {
    Tema: ["Terang", "Redup, untuk ruang gelap", "Kontras tinggi"],
    Warna: ["Emas", "Merah Tapis", "Hijau Hutan", "Biru Teluk"],
    "Ukuran huruf": ["100%", "125%", "150%", "200%"],
    Gerak: ["Biasa", "Kurangi"],
  };
  for (const [nama, pilihan] of Object.entries(KELOMPOK)) {
    const kelompok = within(within(dialog).getByRole("group", { name: nama }));
    expect(kelompok.getAllByRole("radio")).toEqual(pilihan.map((name) => kelompok.getByRole("radio", { name })));
    expect(kelompok.getByRole("radio", { name: pilihan[0] })).toBeChecked();
  }
});

test("memilih Hijau Hutan dan Kurangi langsung berlaku", async () => {
  const { pengguna, dialog } = await bukaPanel();
  await pengguna.click(within(dialog).getByRole("radio", { name: "Hijau Hutan" }));
  await pengguna.click(within(dialog).getByRole("radio", { name: "Kurangi" }));
  expect({ ...html.dataset }).toMatchObject({ warna: "hijau", gerak: "kurangi" });
});

test("catatan warna dan gerak dibacakan bersama kelompoknya", async () => {
  const { pengguna, dialog } = await bukaPanel();
  const warna = within(dialog).getByRole("group", { name: "Warna" });
  const gerak = within(dialog).getByRole("group", { name: "Gerak" });
  expect(warna).not.toHaveAccessibleDescription();
  expect(gerak).not.toHaveAccessibleDescription();
  await pengguna.click(within(dialog).getByRole("radio", { name: "Kontras tinggi" }));
  expect(warna).toHaveAccessibleDescription(teks.panelTampilan.catatanKontras);
});

test("catatan gerak hanya ada bila HP meminta gerak dikurangi", async () => {
  vi.stubGlobal("matchMedia", (kueri: string) => ({ matches: kueri === "(prefers-reduced-motion: reduce)" }));
  const { dialog } = await bukaPanel();
  expect(within(dialog).getByRole("group", { name: "Gerak" })).toHaveAccessibleDescription(teks.panelTampilan.catatanGerak);
  vi.unstubAllGlobals();
});

test("memilih Kontras tinggi langsung mengubah tampilan", async () => {
  const { pengguna, dialog } = await bukaPanel();
  await pengguna.click(within(dialog).getByRole("radio", { name: "Kontras tinggi" }));
  expect(html.dataset.tema).toBe("kontras");
});

test("Simpan menulis ke perangkat dan menutup panel", async () => {
  const { pengguna, dialog } = await bukaPanel();
  await pengguna.click(within(dialog).getByRole("radio", { name: "200%" }));
  await pengguna.click(within(dialog).getByRole("button", { name: "Simpan" }));
  expect(window.localStorage.getItem("siger:tampilan")).toBe('{"tema":"gading","ukuran":200,"warna":"emas","gerak":"biasa"}');
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(html.dataset.ukuran).toBe("200");
});

test("Batal mengembalikan tampilan sebelum panel dibuka tanpa menyimpan", async () => {
  const { pengguna, dialog } = await bukaPanel();
  await pengguna.click(within(dialog).getByRole("radio", { name: "Redup, untuk ruang gelap" }));
  await pengguna.click(within(dialog).getByRole("radio", { name: "Biru Teluk" }));
  await pengguna.click(within(dialog).getByRole("radio", { name: "Kurangi" }));
  await pengguna.click(within(dialog).getByRole("radio", { name: "150%" }));
  await pengguna.click(within(dialog).getByRole("button", { name: "Batal" }));
  expect({ ...html.dataset }).toMatchObject({ tema: "gading", ukuran: "100", warna: "emas", gerak: "biasa" });
  expect(window.localStorage.getItem("siger:tampilan")).toBeNull();
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

describe("perangkat menolak penyimpanan", () => {
  test("panel memberi tahu dan tampilan tetap berlaku di halaman ini", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("QuotaExceededError");
    });
    const { pengguna, dialog } = await bukaPanel();
    await pengguna.click(within(dialog).getByRole("radio", { name: "Kontras tinggi" }));
    await pengguna.click(within(dialog).getByRole("button", { name: "Simpan" }));

    expect(within(dialog).getByRole("alert")).toHaveTextContent(/^Gagal:/);
    await pengguna.click(within(dialog).getByRole("button", { name: "Tutup" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(html.dataset.tema).toBe("kontras");
  });
});
