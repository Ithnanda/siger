import { CuplikanAnimasi } from "@/komponen/beranda/CuplikanAnimasi";
import { KoleksiUnggulan } from "@/komponen/beranda/KoleksiUnggulan";
import { Pembuka } from "@/komponen/beranda/Pembuka";
import { RuangPamer } from "@/komponen/beranda/RuangPamer";
import { TentangDanKunjungan } from "@/komponen/beranda/TentangDanKunjungan";
import { IsiHalaman } from "@/komponen/tata-letak/IsiHalaman";

export default function Beranda() {
  return (
    <IsiHalaman>
      <Pembuka />
      <RuangPamer />
      <KoleksiUnggulan />
      <CuplikanAnimasi />
      <TentangDanKunjungan />
    </IsiHalaman>
  );
}
