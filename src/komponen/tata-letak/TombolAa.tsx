"use client";

import { useRef, useState } from "react";
import { teks } from "@/teks/id";
import { PanelTampilan } from "./PanelTampilan";

// Nama aksesibel diawali teks yang terlihat ("Aa") supaya perintah suara "klik Aa" tetap bekerja (WCAG 2.5.3).
export function TombolAa({ className = "" }: { className?: string }) {
  const [terbuka, setTerbuka] = useState(false);
  const tombol = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={tombol}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setTerbuka(true)}
        className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-teks font-judul text-xl text-latar hover:bg-teks-2 hover:underline active:translate-y-px ${className}`}
      >
        {teks.panelTampilan.tombolTerlihat}
        <span className="sr-only">{teks.panelTampilan.tombolNama}</span>
      </button>
      {terbuka && (
        <PanelTampilan
          onTutup={() => {
            setTerbuka(false);
            tombol.current?.focus();
          }}
        />
      )}
    </>
  );
}
