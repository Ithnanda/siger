import Link from "next/link";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { teksDasbor } from "@/bersama/teks/dasbor";
import { DaftarAkun } from "@/fitur/akun/DaftarAkun";
import { daftarAkun } from "@/fitur/akun/kelola";
import { wajibPeran } from "@/fitur/akun/penjaga";
import { HalamanDasbor } from "@/fitur/dasbor/KerangkaDasbor";

const teks = teksDasbor.akun;

export default async function HalamanAkun() {
  await wajibPeran("admin");
  const tambah = (
    <Link href="/admin/akun/baru" className={kelasTombol("utama")}>
      {teks.tambah}
    </Link>
  );
  return (
    <HalamanDasbor judul={teks.judul} pengantar={teks.pengantar} aksi={tambah}>
      <DaftarAkun akun={await daftarAkun()} />
    </HalamanDasbor>
  );
}
