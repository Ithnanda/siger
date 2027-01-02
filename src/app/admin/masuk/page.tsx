import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { FormulirMasuk } from "@/fitur/akun/FormulirMasuk";
import { KerangkaMasuk } from "@/fitur/akun/KerangkaMasuk";
import { periksaSesi } from "@/fitur/akun/penjaga";

export default async function HalamanMasuk({ searchParams }: PageProps<"/admin/masuk">) {
  if ((await periksaSesi(await headers())).jenis !== "ditolak") redirect("/admin");
  const { sandi } = await searchParams;
  return (
    <KerangkaMasuk>
      <FormulirMasuk sandiTersimpan={sandi === "tersimpan"} />
    </KerangkaMasuk>
  );
}
