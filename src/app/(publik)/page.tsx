import { CuplikanAnimasi } from "@/fitur/beranda/CuplikanAnimasi";
import { KoleksiUnggulan } from "@/fitur/beranda/KoleksiUnggulan";
import { Pembuka } from "@/fitur/beranda/Pembuka";
import { RuangPamer } from "@/fitur/beranda/RuangPamer";
import { TentangDanKunjungan } from "@/fitur/beranda/TentangDanKunjungan";
import { IsiHalaman } from "@/bersama/tata-letak/IsiHalaman";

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
