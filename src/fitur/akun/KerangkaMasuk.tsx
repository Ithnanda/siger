import type { ReactNode } from "react";
import { Logo } from "@/bersama/komponen/Logo";
import { TombolAa } from "@/fitur/tampilan/TombolAa";

export function KerangkaMasuk({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col px-[20px] pb-16">
      <div className="flex justify-end py-4">
        <TombolAa />
      </div>
      <main id="isi" className="mx-auto my-auto flex w-full max-w-[26rem] flex-col gap-6">
        <Logo jenis="kata" className="h-auto w-[9.5rem]" />
        {children}
      </main>
    </div>
  );
}

export const JUDUL_MASUK = "font-judul text-judul-2 text-balance";
