import Link from "next/link";
import { BarisTabel, SelTabel, Tabel } from "@/bersama/komponen/Tabel";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { teksDasbor } from "@/bersama/teks/dasbor";
import type { AkunPetugas } from "./kelola";

const teks = teksDasbor.akun;

export function DaftarAkun({ akun }: { akun: AkunPetugas[] }) {
  const { nama, peran, duaLangkah, keadaan, tindakan } = teks.kolom;
  return (
    <Tabel label={teks.judul} kolom={[nama, peran, duaLangkah, keadaan, tindakan]}>
      {akun.map((satu) => (
        <BarisTabel key={satu.id}>
          <SelTabel>
            <span className="block font-semibold">{satu.nama}</span>
            <span className="block text-kecil text-teks-2">{satu.email}</span>
          </SelTabel>
          <SelTabel>{teksDasbor.peran[satu.peran]}</SelTabel>
          <SelTabel>
            <span className="text-teks-2 dua-kolom:hidden">{duaLangkah}: </span>
            {satu.duaLangkah ? teks.terpasang : teks.belumTerpasang}
          </SelTabel>
          <SelTabel className={satu.aktif ? "" : "font-semibold text-bahaya-teks"}>
            {satu.aktif ? teks.aktif : teks.nonaktif}
          </SelTabel>
          <SelTabel>
            <Link href={`/admin/akun/${satu.id}`} className={kelasTombol("kedua")}>
              {teks.kelola}
              <span className="sr-only"> {satu.nama}</span>
            </Link>
          </SelTabel>
        </BarisTabel>
      ))}
    </Tabel>
  );
}
