// Semua salinan antarmuka bahasa Indonesia. F8 nanti menambah en.ts dengan bentuk yang sama.
export const teks = {
  kepala: {
    langsungKeIsi: "Langsung ke isi halaman",
    logo: "SIGER",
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
      gading: "Gading, untuk ruang terang",
      malam: "Malam, untuk ruang redup",
      kontras: "Kontras tinggi",
    },
    ukuranHuruf: "Ukuran huruf",
    simpan: "Simpan",
    batal: "Batal",
    tutup: "Tutup",
    gagalSimpan:
      "Gagal: browser ini tidak mengizinkan SIGER menyimpan pengaturan. Tampilan ini tetap berlaku sampai halaman ditutup.",
  },
  kaki: {
    logo: "SIGER",
    kepanjangan: "Sistem Interaktif Guide Experience Reality. Pemandu digital Museum Lampung.",
    privasi:
      "SIGER tidak meminta akun dan tidak melacak kunjungan Anda. Pengaturan tampilan hanya disimpan di perangkat ini.",
    pendanaan: "Didukung Dana Indonesiana, Dana Abadi Kebudayaan 2026.",
  },
  beranda: {
    judul: "Museum Lampung",
    keKoleksiUnggulan: "Lihat koleksi unggulan",
    keTentangMuseum: "Tentang museum",
    fotoPembuka: "[Foto koleksi unggulan, versi tampilan bertanda air Museum Lampung]",
    keteranganFotoPembuka: "Siger Pepadun, Ruang [nama ruang pamer]",
    diRuangPamerHp: "Sedang di ruang pamer?",
    diRuangPamerWeb: "Di ruang pamer",
    tanpaAplikasi: "Cukup kamera HP, tanpa memasang aplikasi.",
    langkahQr: [
      "Arahkan kamera HP ke kode QR di label artefak.",
      "Halaman artefak terbuka. Pilih lihat AR, tonton video, atau dengarkan ceritanya.",
    ],
    duaPintu: "Satu pemandu, dua pintu masuk",
    duaPintuKeterangan: "Halaman artefak yang sama terbuka dari QR di museum maupun dari daftar koleksi di sini.",
    dariRumah: "Dari rumah atau sekolah",
    dariRumahPengantar: "Buka koleksi lewat daftar dan pencarian. Yang bisa dilakukan di layar ini:",
    dariRumahButir: [
      "Dengarkan cerita koleksi, dengan teks yang ikut tampil",
      "Putar model 3D di layar (AR di ruangan hanya di HP)",
      "Tonton animasi cara koleksi dulu dipakai",
    ],
    koleksiUnggulan: "Koleksi unggulan",
    koleksiUnggulanKeterangan: "Pilihan kurator untuk kunjungan pertama.",
    cuplikanAnimasi: "Cuplikan animasi",
    sampulAnimasi: "[Gambar sampul animasi]",
    tentang: "Tentang Museum Lampung",
    fotoGedung: "[Foto gedung museum dari pihak museum]",
    bacaTentang: "Baca tentang museum",
    sebelumBerangkat: "Sebelum berangkat",
  },
  museum: {
    judul: "Tentang Museum Lampung",
    fotoGedung: "[Foto gedung museum dari pihak museum]",
    kisah: "Kisah museum",
    ruangPamer: "Ruang pamer",
    ruangPamerKeterangan: "Koleksi yang ada di SIGER punya kode QR di labelnya.",
    rencanakan: "Rencanakan kunjungan",
    akses: "Akses untuk semua pengunjung",
    // F6 menambah suara dan bahasa sederhana ke kalimat ini begitu panel Aa lengkap.
    aksesTombolAa: "Di setiap halaman SIGER, tombol Aa di pojok kanan atas mengatur ukuran huruf dan kontras warna.",
  },
  pasang: {
    tombol: "Pasang SIGER di layar HP",
  },
  tidakDitemukan: {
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
