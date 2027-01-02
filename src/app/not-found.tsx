import Link from "next/link";
import { KerangkaPublik } from "@/bersama/tata-letak/KerangkaPublik";
import { IsiHalaman } from "@/bersama/tata-letak/IsiHalaman";
import { JUDUL_BAGIAN, WADAH } from "@/bersama/tata-letak/kelas";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { teks } from "@/bersama/teks/id";

export default function TidakDitemukan() {
  return (
    <KerangkaPublik>
      <IsiHalaman className={`${WADAH} flex flex-col items-start gap-4 pt-10 lg:pt-24`}>
        <p className="font-judul text-judul-1 text-aksen-teks">{teks.tidakDitemukan.kode}</p>
        <h1 className={JUDUL_BAGIAN}>{teks.tidakDitemukan.judul}</h1>
        <p className="max-w-cerita text-teks-2">{teks.tidakDitemukan.keterangan}</p>
        <Link href="/" className={`${kelasTombol("utama")} mt-4`}>
          {teks.tidakDitemukan.keBeranda}
        </Link>
      </IsiHalaman>
    </KerangkaPublik>
  );
}
