import { Foto } from "@/bersama/foto/Foto";
import { teks } from "@/bersama/teks/id";
import { infoMuseum } from "@/fitur/museum/isi";

// HP memakai kotak mendatar supaya judul dan tombol tetap terlihat; web memakai kotak tegak.
export function FotoPembuka({ className = "" }: { className?: string }) {
  const foto = infoMuseum.fotoPembuka;
  return (
    <figure className={className}>
      <Foto
        foto={foto}
        label={teks.beranda.fotoPembuka}
        sizes="(min-width: 64rem) 30rem, calc(100vw - 40px)"
        utama
        className="aspect-[4/3] w-full dua-kolom:aspect-[4/5]"
      />
      {foto && <figcaption className="mt-3 text-kecil text-teks-2">{foto.kredit}</figcaption>}
    </figure>
  );
}
