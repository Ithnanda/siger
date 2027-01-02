"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState, type ReactNode } from "react";
import { Ikon } from "@/bersama/ikon/Ikon";
import { teksDasbor } from "@/bersama/teks/dasbor";
import type { ButirMenu } from "./menu";

const teks = teksDasbor.menu;

// `children` adalah bagian bawah menu: nama petugas dan tombol keluar.
export function MenuDasbor({ menu, children }: { menu: ButirMenu[]; children: ReactNode }) {
  const jalur = usePathname();
  const id = useId();
  // Yang disimpan alamat tempat menu dibuka, jadi pindah halaman otomatis menutupnya.
  const [dibukaDi, setDibukaDi] = useState<string | null>(null);
  const terbuka = dibukaDi === jalur;

  return (
    <>
      <button
        type="button"
        aria-expanded={terbuka}
        aria-controls={id}
        onClick={() => setDibukaDi(terbuka ? null : jalur)}
        className="tombol inline-flex min-h-12 items-center rounded-full bg-latar px-5 font-semibold dua-kolom:hidden"
      >
        {teks.buka}
      </button>
      <div
        id={id}
        className={`${terbuka ? "flex" : "hidden"} basis-full flex-col gap-4 dua-kolom:flex dua-kolom:flex-1 dua-kolom:basis-auto`}
      >
        {menu.length > 0 && (
          <nav aria-label={teks.nama}>
            <ul className="flex flex-col gap-1">
              {menu.map(({ href, label, ikon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={jalur === href || jalur.startsWith(`${href}/`) ? "page" : undefined}
                    className="flex min-h-12 items-center gap-3 rounded-pilihan px-3 py-2 hover:bg-garis aria-[current]:bg-teks aria-[current]:font-semibold aria-[current]:text-latar kontras:hover:bg-permukaan kontras:aria-[current]:hover:bg-teks"
                  >
                    <Ikon nama={ikon} className="size-[22px] shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="px-3 dua-kolom:mt-auto">{children}</div>
      </div>
    </>
  );
}
