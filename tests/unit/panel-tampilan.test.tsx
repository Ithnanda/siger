import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { TombolAa } from "@/komponen/tata-letak/TombolAa";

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

test("panel berisi pilihan tema dan ukuran huruf", async () => {
  const { dialog } = await bukaPanel();
  const tema = within(dialog).getByRole("group", { name: "Tema" });
  const ukuran = within(dialog).getByRole("group", { name: "Ukuran huruf" });
  expect(within(tema).getAllByRole("radio").map((r) => r.closest("label")?.textContent)).toEqual([
    "Gading, untuk ruang terang",
    "Malam, untuk ruang redup",
    "Kontras tinggi",
  ]);
  expect(within(ukuran).getAllByRole("radio").map((r) => r.closest("label")?.textContent)).toEqual([
    "100%",
    "125%",
    "150%",
    "200%",
  ]);
  expect(within(tema).getByRole("radio", { name: "Gading, untuk ruang terang" })).toBeChecked();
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
  await pengguna.click(within(dialog).getByRole("radio", { name: "Malam, untuk ruang redup" }));
  await pengguna.click(within(dialog).getByRole("radio", { name: "150%" }));
  await pengguna.click(within(dialog).getByRole("button", { name: "Batal" }));
  expect({ ...html.dataset }).toEqual({ tema: "gading", ukuran: "100", warna: "emas", gerak: "biasa" });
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
