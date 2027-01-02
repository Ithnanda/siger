import Link from "next/link";
import { kelasTombol } from "@/bersama/komponen/tombol";
import { JARAK_BAGIAN, JUDUL_BAGIAN, WADAH } from "@/bersama/tata-letak/kelas";
import { teks } from "@/bersama/teks/id";
import { DindingKoleksi } from "./DindingKoleksi";
import type { KoleksiBeruang } from "./sumber";

export function KoleksiLain({ koleksi }: { koleksi: readonly KoleksiBeruang[] }) {
  const semua = (
    <Link href="/koleksi" className={kelasTombol("kedua")}>
      {teks.koleksi.lihatSemua}
    </Link>
  );
  if (koleksi.length === 0) return <div className={`${WADAH} ${JARAK_BAGIAN}`}>{semua}</div>;

  return (
    <section aria-labelledby="judul-koleksi-lain" className={`${WADAH} ${JARAK_BAGIAN} flex flex-col items-start gap-6`}>
      <h2 id="judul-koleksi-lain" className={JUDUL_BAGIAN}>
        {teks.koleksi.koleksiLain}
      </h2>
      <DindingKoleksi koleksi={koleksi} />
      {semua}
    </section>
  );
}
