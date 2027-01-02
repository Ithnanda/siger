import Link from "next/link";
import { teksDasbor } from "@/bersama/teks/dasbor";

export function KembaliKeDaftar() {
  return (
    <p className="mt-10">
      <Link href="/admin/akun" className="inline-flex min-h-11 items-center underline underline-offset-4">
        {teksDasbor.akun.kembali}
      </Link>
    </p>
  );
}
