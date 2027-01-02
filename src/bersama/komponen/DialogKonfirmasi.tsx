"use client";

import { useId, useRef, type ReactNode } from "react";
import { kelasTombol } from "./tombol";

type Prop = { pemicu: string; judul: string; akibat: string; batal: string; aksi: (formulir: FormData) => void; children: ReactNode };

// `children` berisi kolom tersembunyi yang ikut dikirim. Fokus awal di tombol batal, bukan di tindakan yang berakibat.
export function DialogKonfirmasi({ pemicu, judul, akibat, batal, aksi, children }: Prop) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  return (
    <>
      <button type="button" aria-haspopup="dialog" className={kelasTombol("kedua")} onClick={() => dialog.current?.showModal()}>
        {pemicu}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-judul`}
        aria-describedby={`${id}-akibat`}
        className="m-auto w-[min(32rem,calc(100%-32px))] rounded-foto bg-latar p-[24px] text-teks shadow-panel backdrop:bg-[rgb(10_7_5/0.55)] kontras:border-3 kontras:border-teks"
      >
        <form
          action={(formulir) => {
            dialog.current?.close();
            aksi(formulir);
          }}
        >
          {children}
          <h2 id={`${id}-judul`} className="text-judul-3 font-semibold">
            {judul}
          </h2>
          <p id={`${id}-akibat`} className="mt-3">
            {akibat}
          </p>
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <button type="button" autoFocus className={kelasTombol("kedua")} onClick={() => dialog.current?.close()}>
              {batal}
            </button>
            <button type="submit" className={kelasTombol("utama")}>
              {pemicu}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
