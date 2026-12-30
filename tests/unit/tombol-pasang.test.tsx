import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { TombolPasang } from "@/komponen/tata-letak/TombolPasang";

function acaraPasang() {
  const acara = new Event("beforeinstallprompt", { cancelable: true }) as Event & {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
  };
  acara.prompt = vi.fn(() => Promise.resolve());
  acara.userChoice = Promise.resolve({ outcome: "dismissed" });
  return acara;
}

test("tombol tidak tampil di browser yang tidak menawarkan pemasangan (misalnya Safari iPhone)", () => {
  render(<TombolPasang />);
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});

test("tombol tampil setelah browser menawarkan pemasangan dan membuka dialog pasang saat diklik", async () => {
  render(<TombolPasang />);
  const acara = acaraPasang();
  act(() => {
    window.dispatchEvent(acara);
  });

  expect(acara.defaultPrevented).toBe(true);
  const tombol = screen.getByRole("button", { name: "Pasang SIGER di layar HP" });
  await userEvent.setup().click(tombol);
  expect(acara.prompt).toHaveBeenCalledTimes(1);
});

test("tawaran yang datang sebelum komponen siap (ditangkap tema-awal.js) tetap memunculkan tombol", () => {
  const acara = acaraPasang();
  (window as unknown as { sigerTawaranPasang?: Event }).sigerTawaranPasang = acara;
  render(<TombolPasang />);
  expect(screen.getByRole("button", { name: "Pasang SIGER di layar HP" })).toBeInTheDocument();
  delete (window as unknown as { sigerTawaranPasang?: Event }).sigerTawaranPasang;
});

test("tawaran yang sudah dipakai tidak memunculkan tombol lagi saat kembali ke Beranda", async () => {
  (window as unknown as { sigerTawaranPasang?: Event }).sigerTawaranPasang = acaraPasang();
  const { unmount } = render(<TombolPasang />);
  await userEvent.setup().click(screen.getByRole("button", { name: "Pasang SIGER di layar HP" }));
  unmount();

  render(<TombolPasang />);
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});

test("tombol hilang setelah aplikasi terpasang", () => {
  render(<TombolPasang />);
  act(() => {
    window.dispatchEvent(acaraPasang());
  });
  expect(screen.getByRole("button", { name: "Pasang SIGER di layar HP" })).toBeInTheDocument();

  act(() => {
    window.dispatchEvent(new Event("appinstalled"));
  });
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});
