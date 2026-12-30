"use client";

import { useEffect, useId, useRef, useState } from "react";
import { kelasTombol } from "@/komponen/tombol";
import {
  bacaDariElemen,
  simpanPengaturan,
  terapkanPengaturan,
  type PengaturanTampilan,
  type Tema,
  type UkuranHuruf,
} from "@/tampilan/pengaturan";
import { teks } from "@/teks/id";

const PILIHAN_TEMA: Tema[] = ["gading", "malam", "kontras"];
const PILIHAN_UKURAN: UkuranHuruf[] = [100, 125, 150, 200];

function penyimpananPerangkat(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    // Safari dengan cookie diblokir melempar error saat localStorage dibaca.
    return null;
  }
}

function Pilihan({ nama, terpilih, onPilih, label }: { nama: string; terpilih: boolean; onPilih: () => void; label: string }) {
  return (
    <label className="flex min-h-12 items-center gap-[12px] rounded-tombol px-[8px] hover:bg-permukaan">
      <input type="radio" name={nama} checked={terpilih} onChange={onPilih} className="size-6 shrink-0 accent-teks" />
      <span>{label}</span>
    </label>
  );
}

// Dialog asli dengan showModal(): fokus terkunci di dalam dan Escape membatalkan pratinjau.
export function PanelTampilan({ onTutup }: { onTutup: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [awal] = useState(() => bacaDariElemen(document.documentElement));
  const [pilihan, setPilihan] = useState<PengaturanTampilan>(awal);
  const [gagalSimpan, setGagalSimpan] = useState(false);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function pratinjau(p: PengaturanTampilan) {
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
      onCancel={batalkan}
      onClose={onTutup}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(100%-16px,32rem)] max-w-[calc(100%-16px)] overflow-y-auto rounded-petak bg-latar px-[16px] py-4 text-teks sm:p-6 backdrop:bg-tinta/70"
    >
      <h2 id={`${id}-judul`} className="font-judul text-judul-2">
        {teks.panelTampilan.judul}
      </h2>

      <fieldset className="mt-6">
        <legend className="font-semibold">{teks.panelTampilan.tema}</legend>
        <div className="mt-2 flex flex-col gap-1">
          {PILIHAN_TEMA.map((tema) => (
            <Pilihan
              key={tema}
              nama={`${id}-tema`}
              terpilih={pilihan.tema === tema}
              onPilih={() => pratinjau({ ...pilihan, tema })}
              label={teks.panelTampilan.pilihanTema[tema]}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="font-semibold">{teks.panelTampilan.ukuranHuruf}</legend>
        <div className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(min(100%,8rem),1fr))] gap-1">
          {PILIHAN_UKURAN.map((ukuran) => (
            <Pilihan
              key={ukuran}
              nama={`${id}-ukuran`}
              terpilih={pilihan.ukuran === ukuran}
              onPilih={() => pratinjau({ ...pilihan, ukuran })}
              label={`${ukuran}%`}
            />
          ))}
        </div>
      </fieldset>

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
