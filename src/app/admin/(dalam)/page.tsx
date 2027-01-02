import { teksDasbor } from "@/bersama/teks/dasbor";
import { wajibMasuk } from "@/fitur/akun/penjaga";
import { HalamanDasbor } from "@/fitur/dasbor/KerangkaDasbor";

const teks = teksDasbor.beranda;

export default async function HalamanAwalDasbor() {
  const { nama, peran } = await wajibMasuk();
  return <HalamanDasbor judul={teks.judul(nama)} pengantar={teks.masukSebagai(teksDasbor.peran[peran])} />;
}
