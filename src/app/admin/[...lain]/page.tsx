import { notFound } from "next/navigation";
import { wajibMasuk } from "@/fitur/akun/penjaga";

// Tanpa rute ini, alamat /admin yang tidak dikenal memakai halaman 404 pengunjung lengkap dengan navigasinya.
export default async function AlamatTidakDikenal() {
  await wajibMasuk();
  notFound();
}
