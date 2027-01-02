import { dataKoleksi } from "./isi";
import type { Koleksi, Ruang } from "./skema";

// Satu-satunya pintu halaman ke data koleksi: F11 cukup mengganti isi fungsi di sini dengan query database.
const MAKS_UNGGULAN = 5;

export type KoleksiBeruang = Omit<Koleksi, "ruang"> & { ruang: Ruang };

function denganRuang(koleksi: Koleksi): KoleksiBeruang {
  const ruang = dataKoleksi.ruang.find((r) => r.slug === koleksi.ruang);
  if (!ruang) throw new Error(`Ruang "${koleksi.ruang}" tidak terdaftar`);
  return { ...koleksi, ruang };
}

export async function ambilSemuaRuang(): Promise<Ruang[]> {
  return dataKoleksi.ruang;
}

export async function ambilSemuaKoleksi(): Promise<KoleksiBeruang[]> {
  return dataKoleksi.koleksi.map(denganRuang);
}

export async function ambilKoleksi(slug: string): Promise<KoleksiBeruang | null> {
  const koleksi = dataKoleksi.koleksi.find((k) => k.slug === slug);
  return koleksi ? denganRuang(koleksi) : null;
}

export async function ambilKoleksiLain(koleksi: KoleksiBeruang): Promise<KoleksiBeruang[]> {
  return (await ambilSemuaKoleksi()).filter((k) => k.ruang.slug === koleksi.ruang.slug && k.slug !== koleksi.slug);
}

export async function ambilUnggulan(): Promise<KoleksiBeruang[]> {
  return (await ambilSemuaKoleksi())
    .filter((k) => k.urutanUnggulan !== null)
    .sort((a, b) => (a.urutanUnggulan ?? 0) - (b.urutanUnggulan ?? 0))
    .slice(0, MAKS_UNGGULAN);
}
