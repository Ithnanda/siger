import { GAMBAR } from "@/bersama/aset/gambar";
import { infoMuseum } from "@/fitur/museum/isi";
import { teks } from "@/bersama/teks/id";
import { propGambar } from "@/bersama/komponen/propGambar";

const TAUTAN = "inline-flex min-h-11 items-center underline underline-offset-4";

// HP memakai potongan mendatar supaya judul dan tombol tetap terlihat; web memakai potongan tegak.
export function FotoPembuka({ className = "" }: { className?: string }) {
  const { alt, keterangan, fotografer, lisensi, urlSumber, urlLisensi } = infoMuseum.fotoPembuka;
  const web = propGambar({ ...GAMBAR.fotoPembuka45, alt, sizes: "30rem" });
  const hp = propGambar({
    ...GAMBAR.fotoPembuka43,
    alt,
    sizes: "(min-width: 37.5rem) calc(100vw - 64px), calc(100vw - 40px)",
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <figure className={className}>
      <picture>
        <source media="(min-width: 64rem)" srcSet={web.srcSet} sizes={web.sizes} width={web.width} height={web.height} />
        <img {...hp} alt={alt} className="aspect-[4/3] w-full rounded-foto bg-permukaan object-cover object-top dua-kolom:aspect-[4/5]" />
      </picture>
      <figcaption className="mt-3 text-kecil text-teks-2">
        {keterangan}
        <span className="flex flex-wrap gap-x-5">
          <a href={urlSumber} className={TAUTAN}>
            {teks.fotoPembuka.kredit(fotografer)}
          </a>
          <a href={urlLisensi} className={TAUTAN}>
            {teks.fotoPembuka.lisensi(lisensi)}
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
