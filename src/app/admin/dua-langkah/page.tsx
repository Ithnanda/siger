import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { KerangkaMasuk } from "@/fitur/akun/KerangkaMasuk";
import { PasangDuaLangkah } from "@/fitur/akun/PasangDuaLangkah";
import { periksaSesi } from "@/fitur/akun/penjaga";

export default async function HalamanDuaLangkah() {
  const { jenis } = await periksaSesi(await headers());
  if (jenis === "ditolak") redirect("/admin/masuk");
  if (jenis === "masuk") redirect("/admin");
  return (
    <KerangkaMasuk>
      <PasangDuaLangkah />
    </KerangkaMasuk>
  );
}
