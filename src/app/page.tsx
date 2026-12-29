import { CuplikanAnimasi } from "@/komponen/beranda/CuplikanAnimasi";
import { KoleksiUnggulan } from "@/komponen/beranda/KoleksiUnggulan";
import { Pembuka } from "@/komponen/beranda/Pembuka";
import { RuangPamer } from "@/komponen/beranda/RuangPamer";
import { TentangDanKunjungan } from "@/komponen/beranda/TentangDanKunjungan";

export default function Beranda() {
  return (
    <main id="isi">
      <Pembuka />
      <RuangPamer />
      <KoleksiUnggulan />
      <CuplikanAnimasi />
      <TentangDanKunjungan />
    </main>
  );
}
