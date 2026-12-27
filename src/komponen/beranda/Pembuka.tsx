import Link from "next/link";
import { Ceruk } from "@/komponen/KartuCeruk";
import { SiluetAtap } from "@/komponen/motif/SiluetAtap";
import { kelasTombol } from "@/komponen/tombol";
import { infoMuseum } from "@/konten/museum";
import { teks } from "@/teks/id";

// Pembuka beratap: siluet atap museum dari logo di atas blok gelap. Satu-satunya tombol emas di Beranda.
export function Pembuka() {
  return (
    <section data-permukaan="gelap" aria-labelledby="judul-beranda">
      <SiluetAtap />
      <div className="bg-permukaan px-4 pt-2 pb-10 text-teks sm:px-8 lg:px-[max(2rem,calc((100%-75rem)/2))] lg:pt-4 lg:pb-20">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_30rem] lg:items-center lg:gap-16">
          <div className="flex flex-col gap-4">
            <p className="font-semibold text-aksen-teks">{infoMuseum.sapaan}</p>
            <h1 id="judul-beranda" className="font-judul text-judul-1 [overflow-wrap:break-word]">
              {teks.beranda.judul}
            </h1>
            <p className="max-w-[600px] text-teks-2">{infoMuseum.pengantarBeranda}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <a href="#koleksi-unggulan" className={`${kelasTombol("utama")} w-full sm:w-auto`}>
                {teks.beranda.keKoleksiUnggulan}
              </a>
              {/* Pembungkus karena kelas tombol sudah memakai inline-flex, yang mengalahkan hidden. */}
              <div className="hidden lg:block">
                <Link href="/museum" className={kelasTombol("kedua")}>
                  {teks.beranda.keTentangMuseum}
                </Link>
              </div>
            </div>
          </div>
          <figure className="hidden lg:block">
            <Ceruk label={teks.beranda.fotoPembuka} className="h-[27.5rem] px-12" />
            <figcaption className="mt-3 text-kecil text-teks-2">{teks.beranda.keteranganFotoPembuka}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
