"use client";

import { useActionState, type ReactNode } from "react";
import { DialogKonfirmasi } from "@/bersama/komponen/DialogKonfirmasi";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { teksDasbor } from "@/bersama/teks/dasbor";
import { aksiAturAktif, aksiAturUlangDuaLangkah, aksiUbahPeran, aksiUndangUlang } from "./aksi-kelola";
import { HasilAksi } from "./HasilAksi";
import type { AkunPetugas } from "./kelola";
import { PilihanPeran } from "./PilihanPeran";

const teks = teksDasbor.akun;
const AWAL = { galat: null };

export function KelolaAkun({ akun, milikSendiri }: { akun: AkunPetugas; milikSendiri: boolean }) {
  return (
    <div className="flex max-w-[40rem] flex-col gap-10">
      {milikSendiri ? <p>{teks.akunSendiri}</p> : <UbahPeran akun={akun} />}
      {akun.aktif && <UndangUlang akun={akun} />}
      <AturUlang akun={akun} />
      {!milikSendiri && <AturAktif akun={akun} />}
    </div>
  );
}

type PropBagian = { judul: string; keterangan: string; children: ReactNode };

function Bagian({ judul, keterangan, children }: PropBagian) {
  return (
    <section className="flex flex-col items-start gap-3 border-t border-garis pt-6">
      <h2 className="text-judul-3 font-semibold">{judul}</h2>
      <p className="text-teks-2">{keterangan}</p>
      {children}
    </section>
  );
}

const IdAkun = ({ id }: { id: string }) => <input type="hidden" name="akunId" value={id} />;

function UbahPeran({ akun }: { akun: AkunPetugas }) {
  const [keadaan, kirim, mengirim] = useActionState(aksiUbahPeran, AWAL);
  return (
    <form action={kirim} className="flex flex-col items-start gap-3">
      <IdAkun id={akun.id} />
      <PilihanPeran awal={akun.peran} />
      <button type="submit" disabled={mengirim} className={kelasTombol("utama")}>
        {teks.simpanPeran}
      </button>
      <HasilAksi keadaan={keadaan} />
    </form>
  );
}

function UndangUlang({ akun }: { akun: AkunPetugas }) {
  const [keadaan, kirim, mengirim] = useActionState(aksiUndangUlang, AWAL);
  return (
    <Bagian judul={teks.undangUlang.judul} keterangan={teks.undangUlang.keterangan}>
      <form action={kirim}>
        <IdAkun id={akun.id} />
        <button type="submit" disabled={mengirim} className={kelasTombol("kedua")}>
          {teks.undangUlang.tombol}
        </button>
      </form>
      <HasilAksi keadaan={keadaan} />
    </Bagian>
  );
}

function AturUlang({ akun }: { akun: AkunPetugas }) {
  const [keadaan, kirim] = useActionState(aksiAturUlangDuaLangkah, AWAL);
  return (
    <Bagian judul={teks.aturUlang.judul} keterangan={teks.aturUlang.keterangan}>
      {akun.duaLangkah ? (
        <DialogKonfirmasi
          pemicu={teks.aturUlang.tombol}
          judul={teks.aturUlang.tanya(akun.nama)}
          akibat={teks.aturUlang.akibat(akun.nama)}
          batal={teks.batal}
          aksi={kirim}
        >
          <IdAkun id={akun.id} />
        </DialogKonfirmasi>
      ) : (
        <p>{teks.belumTerpasang}</p>
      )}
      <HasilAksi keadaan={keadaan} />
    </Bagian>
  );
}

function AturAktif({ akun }: { akun: AkunPetugas }) {
  const [keadaan, kirim, mengirim] = useActionState(aksiAturAktif, AWAL);
  const isian = (
    <>
      <IdAkun id={akun.id} />
      <input type="hidden" name="aktif" value={akun.aktif ? "tidak" : "ya"} />
    </>
  );
  return (
    <Bagian judul={teks.matikan.judul} keterangan={teks.matikan.keterangan}>
      {akun.aktif ? (
        <DialogKonfirmasi
          pemicu={teks.matikan.tombol}
          judul={teks.matikan.tanya(akun.nama)}
          akibat={teks.matikan.akibat(akun.nama)}
          batal={teks.batal}
          aksi={kirim}
        >
          {isian}
        </DialogKonfirmasi>
      ) : (
        <form action={kirim}>
          {isian}
          <button type="submit" disabled={mengirim} className={kelasTombol("kedua")}>
            {teks.matikan.nyalakan}
          </button>
        </form>
      )}
      <HasilAksi keadaan={keadaan} />
    </Bagian>
  );
}
