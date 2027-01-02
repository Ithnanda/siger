import Link from "next/link";
import { z } from "zod";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { teksDasbor } from "@/bersama/teks/dasbor";
import { wajibPeran } from "@/fitur/akun/penjaga";
import { HalamanDasbor } from "@/fitur/dasbor/KerangkaDasbor";
import { ambilRiwayat } from "@/fitur/riwayat/ambil";
import { TabelRiwayat } from "@/fitur/riwayat/TabelRiwayat";

const teks = teksDasbor.riwayat;
const skemaHalaman = z.coerce.number().int().min(1).max(100_000).catch(1);

export default async function HalamanRiwayat({ searchParams }: PageProps<"/admin/riwayat">) {
  await wajibPeran("admin");
  const halaman = skemaHalaman.parse((await searchParams).halaman);
  const { baris, adaLagi } = await ambilRiwayat({ halaman });
  return (
    <HalamanDasbor judul={teks.judul} pengantar={teks.pengantar}>
      {baris.length > 0 ? <TabelRiwayat baris={baris} /> : <p>{halaman > 1 ? teks.kosongDiSini : teks.kosong}</p>}
      {(halaman > 1 || adaLagi) && (
        <nav aria-label={teks.halaman} className="mt-8 flex flex-wrap gap-3">
          {halaman > 1 && (
            <Link href={`/admin/riwayat?halaman=${halaman - 1}`} className={kelasTombol("kedua")}>
              {teks.lebihBaru}
            </Link>
          )}
          {adaLagi && (
            <Link href={`/admin/riwayat?halaman=${halaman + 1}`} className={kelasTombol("kedua")}>
              {teks.lebihLama}
            </Link>
          )}
        </nav>
      )}
    </HalamanDasbor>
  );
}
