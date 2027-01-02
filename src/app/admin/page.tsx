import { teksDasbor } from "@/bersama/teks/dasbor";
import { KerangkaMasuk, JUDUL_MASUK } from "@/fitur/akun/KerangkaMasuk";
import { wajibMasuk } from "@/fitur/akun/penjaga";
import { PenyegarSesi } from "@/fitur/akun/PenyegarSesi";
import { TombolKeluar } from "@/fitur/akun/TombolKeluar";

const teks = teksDasbor.beranda;

export default async function HalamanDasbor() {
  const petugas = await wajibMasuk();
  return (
    <KerangkaMasuk>
      <PenyegarSesi />
      <h1 className={JUDUL_MASUK}>{teks.judul(petugas.nama)}</h1>
      <p>{teks.masukSebagai(teksDasbor.peran[petugas.peran])}</p>
      <TombolKeluar />
    </KerangkaMasuk>
  );
}
