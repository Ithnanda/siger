import Link from "next/link";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { teksDasbor } from "@/bersama/teks/dasbor";
import { JUDUL_MASUK, KerangkaMasuk } from "@/fitur/akun/KerangkaMasuk";

const teks = teksDasbor.tidakAda;

export default function DasborTidakDitemukan() {
  return (
    <KerangkaMasuk>
      <h1 className={JUDUL_MASUK}>{teks.judul}</h1>
      <p>{teks.keterangan}</p>
      <Link href="/admin" className={kelasTombol("utama", { penuh: true })}>
        {teks.kembali}
      </Link>
    </KerangkaMasuk>
  );
}
