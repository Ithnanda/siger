import { teksDasbor } from "@/bersama/teks/dasbor";
import { FormulirSandi } from "@/fitur/akun/FormulirSandi";
import { JUDUL_MASUK, KerangkaMasuk } from "@/fitur/akun/KerangkaMasuk";
import { cekUndangan } from "@/fitur/akun/undangan";

const teks = teksDasbor.undangan;

export default async function HalamanUndangan({ params }: PageProps<"/admin/undangan/[token]">) {
  const { token } = await params;
  const undangan = await cekUndangan(token);
  return (
    <KerangkaMasuk>
      <h1 className={JUDUL_MASUK}>{undangan ? teks.judul : teks.tidakBerlaku}</h1>
      <p>{undangan ? teks.sapaan(undangan.nama) : teks.sebabTidakBerlaku}</p>
      {undangan && <FormulirSandi token={token} />}
    </KerangkaMasuk>
  );
}
