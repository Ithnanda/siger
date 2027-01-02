import { skemaInfoMuseum, type InfoMuseum } from "./skema";

// Teks dalam kurung siku menunggu data dari pihak museum. Divalidasi saat modul dimuat,
// jadi isi yang salah langsung gagal saat build.
export const infoMuseum: InfoMuseum = skemaInfoMuseum.parse({
  sapaan: "Tabik pun, selamat datang di",
  pengantarBeranda:
    "Di ruang pamer, pindai kode QR di label artefak untuk melihat AR dan videonya. Di rumah, jelajahi koleksinya dari sini.",
  // Menunggu foto resmi dari museum.
  fotoPembuka: null,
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
  fasilitasAkses:
    "[Fasilitas dari museum, misalnya jalur kursi roda, kursi roda pinjaman, toilet aksesibel, petugas pendamping.]",
  animasi: {
    judul: "[Judul animasi dari tim animasi]",
    keterangan: "Ada subtitle dan audio deskripsi. Tidak diputar otomatis, bisa dijeda kapan saja.",
  },
});
