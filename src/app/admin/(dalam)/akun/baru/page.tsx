import { teksDasbor } from "@/bersama/teks/dasbor";
import { FormulirAkun } from "@/fitur/akun/FormulirAkun";
import { KembaliKeDaftar } from "@/fitur/akun/KembaliKeDaftar";
import { wajibPeran } from "@/fitur/akun/penjaga";
import { HalamanDasbor } from "@/fitur/dasbor/KerangkaDasbor";

export default async function HalamanAkunBaru() {
  await wajibPeran("admin");
  return (
    <HalamanDasbor judul={teksDasbor.akun.tambah}>
      <FormulirAkun />
      <KembaliKeDaftar />
    </HalamanDasbor>
  );
}
