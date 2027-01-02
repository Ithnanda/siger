import type { NamaIkon } from "@/bersama/ikon/Ikon";
import { teksDasbor } from "@/bersama/teks/dasbor";
import type { Peran } from "@/fitur/akun/peran";

export type ButirMenu = { href: string; label: string; ikon: NamaIkon };

const MENU: (ButirMenu & { untuk: readonly Peran[] })[] = [
  { href: "/admin/akun", label: teksDasbor.menu.akun, ikon: "akun", untuk: ["admin"] },
  { href: "/admin/riwayat", label: teksDasbor.menu.riwayat, ikon: "jam", untuk: ["admin"] },
];

// Menu hanya memudahkan. Yang menjaga akses adalah wajibPeran() di setiap halaman dan server action.
export function menuUntuk(peran: Peran): ButirMenu[] {
  return MENU.filter((m) => m.untuk.includes(peran)).map(({ href, label, ikon }) => ({ href, label, ikon }));
}
