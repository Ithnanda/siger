import { skemaDataKoleksi, type DataKoleksi, type Koleksi } from "./skema.ts";

// Teks dalam kurung siku menunggu kurator museum, dan `foto: null` menunggu foto resmi.
// Divalidasi saat modul dimuat, jadi isi yang salah langsung gagal saat build.
const TEMA = "[Tema ruang dalam satu kalimat]";

function contoh(slug: string, nama: string, ruang: string, urutanUnggulan: number | null = null): Koleksi {
  return {
    slug,
    nama,
    ruang,
    urutanUnggulan,
    foto: null,
    ringkasan:
      "[Ringkasan dua sampai tiga kalimat dari catatan kurator: benda apa ini, dari mana asalnya, dan dipakai untuk apa.]",
    cerita: [
      "[Paragraf pertama dari catatan kurator: asal-usul benda dan siapa yang membuatnya.]",
      "[Paragraf kedua: cara benda ini dipakai dan pada acara apa.]",
      "[Paragraf ketiga: arti bentuk dan ragam hiasnya bagi masyarakat Lampung.]",
    ],
    contoh: true,
  };
}

export const dataKoleksi: DataKoleksi = skemaDataKoleksi.parse({
  ruang: [
    { slug: "etnografika", nama: "Etnografika", tema: TEMA },
    { slug: "teknografika", nama: "Teknografika", tema: TEMA },
    { slug: "filologika", nama: "Filologika", tema: TEMA },
    { slug: "keramologika", nama: "Keramologika", tema: TEMA },
    { slug: "seni-rupa", nama: "Seni Rupa", tema: TEMA },
  ],
  koleksi: [
    contoh("siger-pepadun", "Siger Pepadun", "etnografika", 1),
    contoh("sisir-hias", "Sisir hias", "etnografika"),
    contoh("meriam", "Meriam", "teknografika"),
    contoh("keris", "Keris", "teknografika"),
    contoh("pedang", "Pedang", "teknografika"),
    contoh("kain-tapis", "Kain tapis", "teknografika", 2),
    contoh("naskah-lipat", "Naskah lipat", "filologika", 3),
    contoh("tanduk", "Tanduk", "filologika"),
    contoh("mangkuk", "Piring dan mangkuk", "keramologika", 4),
    contoh("piring-arab", "Piring bertulisan Arab", "keramologika"),
    contoh("gong-gantung", "Gong gantung", "seni-rupa", 5),
    contoh("piring-hias", "Piring hias", "seni-rupa"),
    contoh("perangkat-gong", "Perangkat gong", "seni-rupa"),
  ],
});
