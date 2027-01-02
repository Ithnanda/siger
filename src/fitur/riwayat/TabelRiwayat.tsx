import { BarisTabel, SelTabel, Tabel } from "@/bersama/komponen/Tabel";
import { teksDasbor } from "@/bersama/teks/dasbor";
import type { BarisRiwayat } from "./ambil";
import { kalimatRiwayat, waktuWib } from "./kalimat";

const teks = teksDasbor.riwayat;

export function TabelRiwayat({ baris }: { baris: BarisRiwayat[] }) {
  return (
    <Tabel label={teks.judul} kolom={[teks.kolom.waktu, teks.kolom.siapa, teks.kolom.apa]}>
      {baris.map((satu) => (
        <BarisTabel key={satu.id}>
          <SelTabel className="text-teks-2 dua-kolom:whitespace-nowrap">
            <time dateTime={satu.waktu.toISOString()}>{waktuWib(satu.waktu)}</time>
          </SelTabel>
          <SelTabel className="font-semibold">{satu.namaPelaku}</SelTabel>
          <SelTabel>{kalimatRiwayat(satu)}</SelTabel>
        </BarisTabel>
      ))}
    </Tabel>
  );
}
