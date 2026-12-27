import { CuplikanAnimasi } from "@/komponen/beranda/CuplikanAnimasi";
import { KoleksiUnggulan } from "@/komponen/beranda/KoleksiUnggulan";
import { Pembuka } from "@/komponen/beranda/Pembuka";
import { PintuMasuk } from "@/komponen/beranda/PintuMasuk";
import { TentangDanKunjungan } from "@/komponen/beranda/TentangDanKunjungan";

// Urutan mengikuti mockup v2 HP-01 dan Web-01.
export default function Beranda() {
  return (
    <main id="isi">
      <Pembuka />
      <PintuMasuk />
      <KoleksiUnggulan />
      <CuplikanAnimasi />
      <TentangDanKunjungan />
    </main>
  );
}
