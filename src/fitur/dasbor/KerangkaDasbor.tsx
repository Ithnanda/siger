import type { ReactNode } from "react";
import { Logo } from "@/bersama/komponen/Logo";
import { teksDasbor } from "@/bersama/teks/dasbor";
import type { Petugas } from "@/fitur/akun/penjaga";
import { PenyegarSesi } from "@/fitur/akun/PenyegarSesi";
import { TombolKeluar } from "@/fitur/akun/TombolKeluar";
import { TombolAa } from "@/fitur/tampilan/TombolAa";
import { MenuDasbor } from "./MenuDasbor";
import { menuUntuk } from "./menu";

export function KerangkaDasbor({ petugas, children }: { petugas: Petugas; children: ReactNode }) {
  return (
    <div className="dua-kolom:grid dua-kolom:min-h-dvh dua-kolom:grid-cols-[17rem_minmax(0,1fr)]">
      <PenyegarSesi />
      <header className="flex flex-wrap items-center gap-3 bg-permukaan px-[20px] py-3 kontras:border-b-3 kontras:border-teks dua-kolom:sticky dua-kolom:top-0 dua-kolom:h-dvh dua-kolom:flex-col dua-kolom:flex-nowrap dua-kolom:items-stretch dua-kolom:gap-6 dua-kolom:overflow-y-auto dua-kolom:px-[14px] dua-kolom:py-6 dua-kolom:kontras:border-r-3 dua-kolom:kontras:border-b-0">
        <div className="flex flex-1 items-center gap-3 dua-kolom:flex-none dua-kolom:justify-between dua-kolom:pl-3">
          <TombolAa className="dua-kolom:order-last" />
          <Logo jenis="kata" className="h-auto w-[7.5rem] max-w-[40vw]" />
        </div>
        <MenuDasbor menu={menuUntuk(petugas.peran)}>
          <p className="font-semibold wrap-anywhere">{petugas.nama}</p>
          <p className="text-teks-2">{teksDasbor.peran[petugas.peran]}</p>
          <TombolKeluar />
        </MenuDasbor>
      </header>
      {children}
    </div>
  );
}

type PropHalaman = { judul: string; pengantar?: string; aksi?: ReactNode; children?: ReactNode };

export function HalamanDasbor({ judul, pengantar, aksi, children }: PropHalaman) {
  return (
    <main id="isi" className="w-full max-w-[70rem] min-w-0 px-[20px] pt-8 pb-20 dua-kolom:px-12 dua-kolom:pt-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-judul text-judul-2 text-balance wrap-anywhere">{judul}</h1>
          {pengantar && <p className="mt-2 max-w-cerita text-teks-2">{pengantar}</p>}
        </div>
        {aksi}
      </div>
      {children}
    </main>
  );
}
