"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ikon, type NamaIkon } from "@/bersama/ikon/Ikon";
import { teks } from "@/bersama/teks/id";

const TUJUAN: { href: string; ikon: NamaIkon; labelHp: string; labelWeb: string }[] = [
  { href: "/", ikon: "beranda", labelHp: teks.nav.beranda, labelWeb: teks.nav.beranda },
  { href: "/koleksi", ikon: "koleksi", labelHp: teks.nav.koleksi, labelWeb: teks.nav.koleksi },
  { href: "/museum", ikon: "museum", labelHp: teks.nav.museum, labelWeb: teks.nav.tentangMuseum },
];

// Di bawah 1024 px menempel di bawah layar (tinggi 4.5rem, ikut membesar dengan tombol Aa);
// mulai 1024 px berada di kepala halaman tanpa ikon. Di layar pendek, saat nav bawah akan memakan lebih dari
// seperempat tinggi layar, nav menjadi baris biasa di kepala halaman dengan ikon di samping label.
// Di huruf besar pil ikon tetap dalam px dan label nav bawah berhenti di 26 px (sekitar 160%): lebih besar dari itu,
// tiga label tidak muat di layar 360 px (di layar pendek hanya tersisa 320 px) dan katanya terpotong.
// Nama transisinya sendiri membuat nav tetap di atas isi halaman selama transisi berjalan.
export function NavUtama({ className = "" }: { className?: string }) {
  const jalur = usePathname();

  return (
    <nav
      aria-label={teks.nav.label}
      className={`[view-transition-name:nav-utama] fixed inset-x-0 bottom-0 z-10 bg-latar pb-[env(safe-area-inset-bottom)] shadow-nav lg:static lg:pb-0 lg:shadow-none layar-pendek:static layar-pendek:pb-0 layar-pendek:shadow-none kontras:shadow-none kontras:border-t-3 kontras:border-teks lg:kontras:border-t-0 ${className}`}
    >
      <ul className="mx-auto flex h-[4.5rem] max-w-isi lg:gap-2 layar-pendek:h-auto">
        {TUJUAN.map((t) => {
          // Halaman satu koleksi tetap berada di bawah tujuan Koleksi.
          const aktif = jalur === t.href || (t.href !== "/" && jalur.startsWith(`${t.href}/`));
          return (
            <li key={t.href} className="flex-auto basis-0 huruf-besar:basis-auto lg:flex-none">
              <Link
                href={t.href}
                aria-current={jalur === t.href ? "page" : aktif ? "true" : undefined}
                className={`relative flex h-full flex-col items-center justify-center gap-0.5 px-0.5 text-kecil hover:underline lg:min-h-12 lg:flex-row lg:px-4 max-lg:huruf-besar:text-[min(1rem,26px)] layar-pendek:min-h-12 sm:layar-pendek:flex-row sm:layar-pendek:gap-2 ${
                  aktif ? "font-semibold text-teks" : "text-teks-2"
                }`}
              >
                <span
                  className={`grid h-8 w-16 huruf-besar:w-[80px] place-items-center rounded-full lg:hidden ${
                    aktif ? "animate-[pil_260ms_var(--ease-mudah)] bg-sorot text-sorot-teks kontras:border-2 kontras:border-teks" : ""
                  }`}
                >
                  <Ikon nama={t.ikon} className="size-6" />
                </span>
                <span className="lg:hidden">{t.labelHp}</span>
                <span className="hidden lg:inline">{t.labelWeb}</span>
                {aktif && (
                  <span aria-hidden="true" className="absolute inset-x-4 bottom-1.5 hidden h-0.5 bg-teks lg:block" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
