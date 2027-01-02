import { skemaInfoMuseum, type InfoMuseum } from "./skema";

// Teks dalam kurung siku menunggu data dari pihak museum. Divalidasi saat modul dimuat,
// jadi isi yang salah langsung gagal saat build.
export const infoMuseum: InfoMuseum = skemaInfoMuseum.parse({
  sapaan: "Tabik pun, selamat datang di",
  pengantarBeranda:
    "Di ruang pamer, pindai kode QR di label artefak untuk melihat AR dan videonya. Di rumah, jelajahi koleksinya dari sini.",
  // Sementara, sampai foto resmi museum diterima. Lisensinya mewajibkan kredit tetap tampil.
  fotoPembuka: {
    alt: "Mahkota siger dari logam keperakan berukir sulur bunga, dipajang di atas kain tapis bergaris cokelat bersulam benang emas.",
    keterangan: "Siger di atas kain tapis, ruang Etnografika Museum Lampung.",
    fotografer: "Xiangliangzai",
    lisensi: "CC BY-SA 4.0",
    urlSumber: "https://commons.wikimedia.org/wiki/File:Etnografika_Museum_Lampung_(10).jpg",
    urlLisensi: "https://creativecommons.org/licenses/by-sa/4.0/deed.id",
  },
  jamBuka: "[Jam buka dari museum]",
  hargaTiket: "[Harga tiket dari museum]",
  alamat: "[Alamat lengkap dari museum]",
  ringkasanTentang:
    "[Dua sampai tiga kalimat tentang museum dari pihak museum: sejarah singkat dan apa yang disimpan di sini.]",
  pengantarTentang: "[Satu sampai dua kalimat pembuka tentang museum, ditulis pihak museum.]",
  kisah: [
    "[Sejarah singkat museum dari pihak museum: kapan berdiri, siapa yang merawat, dan apa tugasnya.]",
    "[Jenis koleksi yang disimpan dan hubungannya dengan budaya Lampung.]",
  ],
  ruangPamer: [
    { nama: "[Nama ruang pamer dari denah]", tema: "[Tema ruang dalam satu kalimat]" },
    { nama: "[Nama ruang pamer dari denah]", tema: "[Tema ruang dalam satu kalimat]" },
  ],
  fasilitasAkses:
    "[Fasilitas dari museum, misalnya jalur kursi roda, kursi roda pinjaman, toilet aksesibel, petugas pendamping.]",
  animasi: {
    judul: "[Judul animasi dari tim animasi]",
    keterangan: "Ada subtitle dan audio deskripsi. Tidak diputar otomatis, bisa dijeda kapan saja.",
  },
  koleksiUnggulan: [
    { slug: "siger-pepadun", nama: "Siger Pepadun", ruang: "Ruang [nama ruang pamer]" },
    { slug: "koleksi-1", nama: "[Nama koleksi]", ruang: "Ruang [nama]" },
    { slug: "koleksi-2", nama: "[Nama koleksi]", ruang: "Ruang [nama]" },
    { slug: "koleksi-3", nama: "[Nama koleksi]", ruang: "Ruang [nama]" },
    { slug: "koleksi-4", nama: "[Nama koleksi]", ruang: "Ruang [nama]" },
  ],
});
