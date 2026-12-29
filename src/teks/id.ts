// Semua salinan antarmuka bahasa Indonesia. F8 nanti menambah en.ts dengan bentuk yang sama.
export const teks = {
  kepala: {
    langsungKeIsi: "Langsung ke isi halaman",
  },
  logo: {
    kata: "SIGER",
    penuh: "SIGER, Sistem Interaktif Guide Experience Reality",
  },
  fotoPembuka: {
    kredit: (fotografer: string) => `Foto: ${fotografer}, Wikimedia Commons (dipotong)`,
    lisensi: (lisensi: string) => `Lisensi ${lisensi}`,
  },
  nav: {
    label: "Navigasi utama",
    beranda: "Beranda",
    museum: "Museum",
    tentangMuseum: "Tentang Museum",
  },
  panelTampilan: {
    tombolTerlihat: "Aa",
    tombolNama: ", atur tampilan",
    judul: "Atur tampilan",
    tema: "Tema",
    pilihanTema: {
      gading: "Terang",
      malam: "Redup, untuk ruang gelap",
      kontras: "Kontras tinggi",
    },
    warna: "Warna",
    pilihanWarna: {
      emas: "Emas",
      merah: "Merah Tapis",
      hijau: "Hijau Hutan",
      biru: "Biru Teluk",
    },
    catatanKontras: "Di tema Kontras tinggi, warna aksen selalu emas.",
    ukuranHuruf: "Ukuran huruf",
    gerak: "Gerak",
    pilihanGerak: {
      biasa: "Biasa",
      kurangi: "Kurangi",
    },
    catatanGerak: "HP Anda meminta gerak dikurangi, jadi gerak tetap mati.",
    simpan: "Simpan",
    batal: "Batal",
    tutup: "Tutup",
    gagalSimpan:
      "Gagal: browser ini tidak mengizinkan SIGER menyimpan pengaturan. Tampilan ini tetap berlaku sampai halaman ditutup.",
  },
  kaki: {
    kepanjangan: "Sistem Interaktif Guide Experience Reality. Pemandu digital Museum Lampung.",
    privasi:
      "SIGER tidak meminta akun dan tidak melacak kunjungan Anda. Pengaturan tampilan hanya disimpan di perangkat ini.",
    pendanaan: "Didukung Dana Indonesiana, Dana Abadi Kebudayaan 2026.",
  },
  beranda: {
    judul: "Museum Lampung",
    keKoleksiUnggulan: "Lihat koleksi unggulan",
    keTentangMuseum: "Tentang museum",
    ruangPamer: "Sedang di ruang pamer?",
    tanpaAplikasi: "Cukup kamera HP, tanpa memasang aplikasi.",
    langkahQr: [
      "Arahkan kamera HP ke kode QR di label artefak.",
      "Halaman artefak terbuka. Pilih lihat AR, tonton video, atau dengarkan ceritanya.",
    ],
    koleksiUnggulan: "Koleksi unggulan",
    koleksiUnggulanKeterangan: "Pilihan kurator untuk kunjungan pertama.",
    cuplikanAnimasi: "Cuplikan animasi",
    sampulAnimasi: "[Gambar sampul animasi]",
    tentang: "Tentang Museum Lampung",
    bacaTentang: "Baca tentang museum",
    sebelumBerangkat: "Sebelum berangkat",
  },
  museum: {
    sapaan: "Tentang",
    judul: "Museum Lampung",
    fotoGedung: "[Foto gedung museum dari pihak museum]",
    kisah: "Kisah museum",
    ruangPamer: "Ruang pamer",
    ruangPamerKeterangan: "Koleksi yang ada di SIGER punya kode QR di labelnya.",
    rencanakan: "Rencanakan kunjungan",
    akses: "Akses untuk semua pengunjung",
    // F6 menambah kecepatan suara dan bahasa sederhana ke kalimat ini begitu keduanya ada di panel Aa.
    aksesTombolAa: "Di setiap halaman SIGER, tombol Aa di pojok kanan atas mengatur tema, warna, ukuran huruf, dan gerak.",
  },
  pasang: {
    tombol: "Pasang SIGER di layar HP",
  },
  tidakDitemukan: {
    kode: "404",
    judul: "Halaman tidak ditemukan",
    keterangan: "Alamat ini tidak ada di SIGER. Mungkin kode QR-nya sudah lama atau alamatnya salah ketik.",
    keBeranda: "Kembali ke Beranda",
  },
  kartuKoleksi: {
    unggulan: "Unggulan",
    fotoBesar: "[Foto koleksi]",
    fotoKecil: "[Foto]",
  },
  infoKunjungan: {
    jamBuka: "Jam buka",
    hargaTiket: "Harga tiket",
    alamat: "Alamat",
  },
} as const;
