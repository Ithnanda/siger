import { notFound } from "next/navigation";
import { KelolaAkun } from "@/fitur/akun/KelolaAkun";
import { KembaliKeDaftar } from "@/fitur/akun/KembaliKeDaftar";
import { ambilAkun } from "@/fitur/akun/kelola";
import { wajibPeran } from "@/fitur/akun/penjaga";
import { HalamanDasbor } from "@/fitur/dasbor/KerangkaDasbor";

export default async function HalamanKelolaAkun({ params }: PageProps<"/admin/akun/[id]">) {
  const petugas = await wajibPeran("admin");
  const akun = await ambilAkun((await params).id);
  if (!akun) notFound();
  return (
    <HalamanDasbor judul={akun.nama} pengantar={akun.email}>
      <KelolaAkun akun={akun} milikSendiri={akun.id === petugas.id} />
      <KembaliKeDaftar />
    </HalamanDasbor>
  );
}
