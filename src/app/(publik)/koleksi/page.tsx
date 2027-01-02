import type { Metadata } from "next";
import { IsiHalaman } from "@/bersama/tata-letak/IsiHalaman";
import { WADAH } from "@/bersama/tata-letak/kelas";
import { CatatanDemo } from "@/fitur/koleksi/CatatanDemo";
import { DaftarKoleksi } from "@/fitur/koleksi/DaftarKoleksi";
import { skemaSaringan } from "@/fitur/koleksi/saring";
import { ambilSemuaKoleksi, ambilSemuaRuang } from "@/fitur/koleksi/sumber";

export const metadata: Metadata = {
  title: "Koleksi Museum Lampung, SIGER",
};

export default async function HalamanKoleksi({ searchParams }: PageProps<"/koleksi">) {
  const [{ cari }, koleksi, ruang] = await Promise.all([
    searchParams.then((alamat) => skemaSaringan.parse(alamat)),
    ambilSemuaKoleksi(),
    ambilSemuaRuang(),
  ]);

  return (
    <IsiHalaman className={`${WADAH} pt-6 dua-kolom:pt-14`}>
      <DaftarKoleksi
        koleksi={koleksi.map(({ slug, nama, foto, ruang: r }) => ({ slug, nama, foto, ruang: r.slug }))}
        ruang={ruang}
        cariAwal={cari}
      />
      {koleksi.some((k) => k.contoh) && <CatatanDemo className="mt-14 border-t border-garis pt-5" />}
    </IsiHalaman>
  );
}
