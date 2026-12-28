"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ikon, type NamaIkon } from "@/komponen/ikon/Ikon";
import { teks } from "@/teks/id";

// Hanya tujuan yang sudah ada. Koleksi menyusul di F4.
const TUJUAN: { href: string; ikon: NamaIkon; labelHp: string; labelWeb: string }[] = [
  { href: "/", ikon: "beranda", labelHp: teks.nav.beranda, labelWeb: teks.nav.beranda },
  { href: "/museum", ikon: "museum", labelHp: teks.nav.museum, labelWeb: teks.nav.tentangMuseum },
];

// Di bawah 1024 px menempel di bawah layar (tinggi 4.5rem, ikut membesar dengan tombol Aa);
// mulai 1024 px berada di kepala halaman tanpa ikon. Di layar pendek, saat nav bawah akan memakan lebih dari
// seperempat tinggi layar, nav menjadi baris biasa di kepala halaman dengan ikon di samping label.
export function NavUtama({ className = "" }: { className?: string }) {
  const jalur = usePathname();

  return (
    <nav
      aria-label={teks.nav.label}
      className={`fixed inset-x-0 bottom-0 z-10 border-t border-ornamen bg-latar pb-[env(safe-area-inset-bottom)] lg:static lg:border-0 lg:bg-transparent lg:pb-0 layar-pendek:static layar-pendek:pb-0 ${className}`}
    >
      <ul className="mx-auto flex h-[4.5rem] max-w-isi lg:gap-2 layar-pendek:h-auto">
        {TUJUAN.map((t) => {
          const aktif = jalur === t.href;
          return (
            <li key={t.href} className="flex-1 lg:flex-none">
              <Link
                href={t.href}
                aria-current={aktif ? "page" : undefined}
                className={`relative flex h-full flex-col items-center justify-center gap-1 px-2 text-kecil hover:underline lg:flex-row lg:px-4 lg:text-isi layar-pendek:min-h-12 layar-pendek:flex-row layar-pendek:gap-2 ${
                  aktif ? "font-bold text-teks" : "text-teks-2"
                }`}
              >
                <Ikon nama={t.ikon} className="size-6 lg:hidden" />
                <span className="lg:hidden">{t.labelHp}</span>
                <span className="hidden lg:inline">{t.labelWeb}</span>
                {aktif && (
                  <span aria-hidden="true" className="absolute inset-x-6 top-0 h-1 bg-teks lg:inset-x-2 lg:top-auto lg:bottom-0" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
