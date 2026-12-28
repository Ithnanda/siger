import { teks } from "@/teks/id";

// Kartu koleksi dengan foto di dalam ceruk melengkung (guci di ceruk pada logo, dokumen 06 bagian 7).
// Belum berupa tautan: halaman artefak datang di F4.

type Ukuran = "besar" | "kecil";

const TATA = {
  besar: {
    kartu: "flex flex-col gap-3",
    ceruk: "h-[260px] lg:h-[492px]",
  },
  kecil: {
    kartu: "flex gap-4 border-b border-ornamen pb-4 lg:flex-col lg:gap-3 lg:border-b-0 lg:pb-0",
    ceruk: "h-[5.5rem] w-[4.5rem] shrink-0 lg:h-[220px] lg:w-full",
  },
} as const;

export function Ceruk({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-ceruk border-2 border-ornamen bg-sorot p-2 text-center text-kecil text-sorot-teks ${className}`}
    >
      {label}
    </div>
  );
}

export function KartuCeruk({
  nama,
  ruang,
  ukuran,
  unggulan = false,
}: {
  nama: string;
  ruang: string;
  ukuran: Ukuran;
  unggulan?: boolean;
}) {
  const tata = TATA[ukuran];
  return (
    <article className={tata.kartu}>
      <Ceruk label={ukuran === "besar" ? teks.kartuKoleksi.fotoBesar : teks.kartuKoleksi.fotoKecil} className={tata.ceruk} />
      <div className="flex min-w-0 flex-col gap-1">
        {unggulan && (
          <p className="self-start rounded-sm bg-pita px-2 font-judul text-kecil tracking-[0.08em] text-sorot-teks [font-variant-caps:small-caps]">
            {teks.kartuKoleksi.unggulan}
          </p>
        )}
        <h3 className="font-judul text-judul-3">{nama}</h3>
        <p className="text-kecil text-teks-2">{ruang}</p>
      </div>
    </article>
  );
}
