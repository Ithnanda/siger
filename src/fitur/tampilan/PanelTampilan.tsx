"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Ikon } from "@/bersama/ikon/Ikon";
import { kelasTombol } from "@/bersama/komponen/tombol";
import {
  PILIHAN_GERAK,
  PILIHAN_TEMA,
  PILIHAN_UKURAN,
  PILIHAN_WARNA,
  bacaDariElemen,
  simpanPengaturan,
  terapkanPengaturan,
  type PengaturanTampilan,
} from "@/fitur/tampilan/pengaturan";
import { teks } from "@/bersama/teks/id";

function penyimpananPerangkat(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    // Safari dengan cookie diblokir melempar error saat localStorage dibaca.
    return null;
  }
}

// Contoh memakai warna tetap: setiap pilihan harus terlihat seperti hasilnya, apa pun tema yang sedang aktif.
const CONTOH_TEMA = {
  gading: "bg-[#fbf8f3] text-[#1f1611]",
  malam: "bg-[#15110e] text-[#f5efe7]",
  kontras: "bg-[#000000] text-[#ffde59]",
};
const CONTOH_WARNA = { emas: "bg-[#e9a23b]", merah: "bg-[#9b2c2c]", hijau: "bg-[#2e6b4e]", biru: "bg-[#1f5f8b]" };
const CONTOH_UKURAN = { 100: "text-[18px]", 125: "text-[22px]", 150: "text-[27px]", 200: "text-[34px]" };

function ContohAa({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`shrink-0 font-judul leading-none ${className}`}>
      Aa
    </span>
  );
}

type PropPilihan = { nama: string; terpilih: boolean; onPilih: () => void; label: string; contoh?: ReactNode };

function Pilihan({ nama, terpilih, onPilih, label, contoh }: PropPilihan) {
  return (
    <label className="relative flex min-h-12 items-center gap-[8px] rounded-pilihan bg-permukaan px-[10px] py-2 outline-offset-2 outline-teks hover:bg-garis has-checked:ring-3 has-checked:ring-teks has-checked:ring-inset has-focus-visible:outline-3 kontras:border kontras:border-teks kontras:hover:bg-permukaan">
      {/* Tak terlihat tetapi menutupi seluruh kartu, supaya TalkBack dan VoiceOver menemukannya saat kartu disentuh. */}
      <input
        type="radio"
        name={nama}
        checked={terpilih}
        onChange={onPilih}
        className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0"
      />
      {contoh}
      <span className="min-w-0">{label}</span>
      <Ikon nama="centang" className="invisible ml-auto size-[18px] shrink-0 peer-checked:visible" />
    </label>
  );
}

type PropKelompok = { judul: string; catatan?: string | false; kolom?: boolean; children: ReactNode };

function Kelompok({ judul, catatan, kolom, children }: PropKelompok) {
  const idCatatan = useId();
  return (
    <fieldset className="mt-6 min-w-0" aria-describedby={catatan ? idCatatan : undefined}>
      <legend className="mb-2 font-semibold">{judul}</legend>
      <div className={kolom ? "grid grid-cols-[repeat(auto-fill,minmax(min(100%,9.5rem),1fr))] gap-2 lg:grid-cols-2" : "flex flex-col gap-2"}>
        {children}
      </div>
      {catatan && (
        <p id={idCatatan} className="mt-3 text-kecil text-teks-2">
          {catatan}
        </p>
      )}
    </fieldset>
  );
}

// Dialog asli dengan showModal(): fokus terkunci di dalam dan Escape membatalkan pratinjau.
export function PanelTampilan({ onTutup }: { onTutup: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [awal] = useState(() => bacaDariElemen(document.documentElement));
  const [pilihan, setPilihan] = useState<PengaturanTampilan>(awal);
  const [hpKurangiGerak] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  const [diam, setDiam] = useState(false);
  const [gagalSimpan, setGagalSimpan] = useState(false);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function pratinjau(p: PengaturanTampilan) {
    if (p.gerak !== pilihan.gerak) {
      // Menyalakan gerak lagi akan memutar ulang semua animasi masuk, termasuk panel yang sedang dipakai.
      setDiam(true);
      document.documentElement.setAttribute("data-pindah", "1");
    }
    setPilihan(p);
    terapkanPengaturan(document.documentElement, p);
  }

  function batalkan() {
    terapkanPengaturan(document.documentElement, awal);
  }

  function simpan() {
    if (simpanPengaturan(penyimpananPerangkat(), pilihan)) {
      dialog.current?.close();
    } else {
      setGagalSimpan(true);
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-judul`}
      data-diam={diam || undefined}
      onCancel={batalkan}
      onClose={onTutup}
      className="mx-0 mt-auto mb-0 max-h-[90dvh] w-full max-w-full animate-[naik_240ms_var(--ease-mudah)] overflow-y-auto rounded-t-foto bg-latar px-[20px] py-6 text-teks shadow-panel kontras:shadow-none data-diam:animate-none! data-diam:backdrop:animate-none! backdrop:animate-[pudar_200ms_ease-out] backdrop:bg-[rgb(10_7_5/0.55)] lg:m-auto lg:w-[34rem] lg:animate-[tumbuh_220ms_var(--ease-mudah)] lg:rounded-foto lg:p-8 kontras:border-3 kontras:border-teks"
    >
      <h2 id={`${id}-judul`} className="font-judul text-judul-2">
        {teks.panelTampilan.judul}
      </h2>

      <Kelompok judul={teks.panelTampilan.tema}>
        {PILIHAN_TEMA.map((tema) => (
          <Pilihan
            key={tema}
            nama={`${id}-tema`}
            terpilih={pilihan.tema === tema}
            onPilih={() => pratinjau({ ...pilihan, tema })}
            label={teks.panelTampilan.pilihanTema[tema]}
            contoh={
              <ContohAa
                className={`grid h-[32px] w-[44px] place-items-center rounded-lg border border-teks-2 text-[20px] ${CONTOH_TEMA[tema]}`}
              />
            }
          />
        ))}
      </Kelompok>

      <Kelompok
        judul={teks.panelTampilan.warna}
        kolom
        catatan={pilihan.tema === "kontras" && teks.panelTampilan.catatanKontras}
      >
        {PILIHAN_WARNA.map((warna) => (
          <Pilihan
            key={warna}
            nama={`${id}-warna`}
            terpilih={pilihan.warna === warna}
            onPilih={() => pratinjau({ ...pilihan, warna })}
            label={teks.panelTampilan.pilihanWarna[warna]}
            contoh={<span aria-hidden="true" className={`size-[32px] shrink-0 rounded-full ${CONTOH_WARNA[warna]}`} />}
          />
        ))}
      </Kelompok>

      <Kelompok judul={teks.panelTampilan.ukuranHuruf} kolom>
        {PILIHAN_UKURAN.map((ukuran) => (
          <Pilihan
            key={ukuran}
            nama={`${id}-ukuran`}
            terpilih={pilihan.ukuran === ukuran}
            onPilih={() => pratinjau({ ...pilihan, ukuran })}
            label={`${ukuran}%`}
            contoh={<ContohAa className={CONTOH_UKURAN[ukuran]} />}
          />
        ))}
      </Kelompok>

      <Kelompok
        judul={teks.panelTampilan.gerak}
        kolom
        catatan={hpKurangiGerak && teks.panelTampilan.catatanGerak}
      >
        {PILIHAN_GERAK.map((gerak) => (
          <Pilihan
            key={gerak}
            nama={`${id}-gerak`}
            terpilih={pilihan.gerak === gerak}
            onPilih={() => pratinjau({ ...pilihan, gerak })}
            label={teks.panelTampilan.pilihanGerak[gerak]}
          />
        ))}
      </Kelompok>

      {gagalSimpan && (
        <p role="alert" className="mt-6 text-bahaya-teks">
          {teks.panelTampilan.gagalSimpan}
        </p>
      )}

      <div className="mt-8 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          className={kelasTombol("kedua")}
          onClick={() => {
            batalkan();
            dialog.current?.close();
          }}
        >
          {teks.panelTampilan.batal}
        </button>
        {gagalSimpan ? (
          <button type="button" className={kelasTombol("utama")} onClick={() => dialog.current?.close()}>
            {teks.panelTampilan.tutup}
          </button>
        ) : (
          <button type="button" className={kelasTombol("utama")} onClick={simpan}>
            {teks.panelTampilan.simpan}
          </button>
        )}
      </div>
    </dialog>
  );
}
