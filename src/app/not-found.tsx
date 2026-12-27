import Link from "next/link";
import { JARAK_BAGIAN, WADAH } from "@/komponen/tata-letak/kelas";
import { kelasTombol } from "@/komponen/tombol";
import { teks } from "@/teks/id";

export default function TidakDitemukan() {
  return (
    <main id="isi" className={`${WADAH} ${JARAK_BAGIAN} flex flex-col items-start gap-4`}>
      <h1 className="font-judul text-judul-1 [overflow-wrap:break-word]">{teks.tidakDitemukan.judul}</h1>
      <p className="max-w-cerita">{teks.tidakDitemukan.keterangan}</p>
      <Link href="/" className={`${kelasTombol("utama")} mt-4`}>
        {teks.tidakDitemukan.keBeranda}
      </Link>
    </main>
  );
}
