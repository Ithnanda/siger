import { wajibMasuk } from "@/fitur/akun/penjaga";
import { KerangkaDasbor } from "@/fitur/dasbor/KerangkaDasbor";

// Bukan penjaga: layout tidak dirender ulang saat pindah halaman, jadi setiap halaman tetap memeriksa sendiri.
export default async function LayoutDalam({ children }: LayoutProps<"/admin">) {
  return <KerangkaDasbor petugas={await wajibMasuk()}>{children}</KerangkaDasbor>;
}
