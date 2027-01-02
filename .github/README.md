<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../public/logo/kata-terang.png">
  <img src="../public/logo/kata-gelap.png" alt="SIGER" width="300">
</picture>

### Pemandu digital Museum Lampung

Pindai QR di label artefak, lalu lihat koleksinya dalam AR, tonton animasinya, dan dengarkan ceritanya.<br>
Lewat browser HP, tanpa memasang aplikasi dan tanpa akun.

![Next.js 16](https://img.shields.io/badge/Next.js-16-1f1611?logo=nextdotjs&logoColor=white)
![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-1f5f8b?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-2e6b4e?logo=tailwindcss&logoColor=white)
![Target WCAG 2.2 AA](https://img.shields.io/badge/target-WCAG_2.2_AA-8a5300)
![Status: dalam pengembangan](https://img.shields.io/badge/status-dalam_pengembangan-9b2c2c)

[Status fitur](#status-fitur) · [Menjalankan](#menjalankan-di-komputer) · [Struktur kode](#struktur-kode) · [Berkontribusi](#berkontribusi) · [English](#english)

<img src="readme/beranda-web.png" alt="Beranda SIGER di layar komputer: judul Museum Lampung di kiri, tempat foto resmi museum di kanan" width="860">

</div>

## Tentang SIGER

SIGER adalah singkatan dari Sistem Interaktif Guide Experience Reality. Namanya diambil dari siger, mahkota yang dikenakan pengantin perempuan Lampung.

Aplikasi ini dibuat untuk pengunjung Museum Lampung, termasuk yang sulit melihat, sulit mendengar, atau memakai HP lama dengan sinyal lemah. Karena itu aksesibilitas dan ukuran halaman diuji otomatis bersama kodenya.

## Tampilan yang bisa diatur

Tombol **Aa** ada di setiap halaman dan menjadi elemen fokus pertama. Pengunjung bisa memilih tiga tema, empat warna, ukuran huruf sampai 200%, dan mengurangi gerak. Pilihannya hanya disimpan di perangkat.

| Terang | Redup, Hijau Hutan | Kontras tinggi | Panel Aa |
|:---:|:---:|:---:|:---:|
| <img src="readme/hp-terang.png" alt="Beranda di HP dengan tema Terang" width="200"> | <img src="readme/hp-redup.png" alt="Beranda di HP dengan tema Redup dan warna Hijau Hutan" width="200"> | <img src="readme/hp-kontras.png" alt="Beranda di HP dengan tema Kontras tinggi" width="200"> | <img src="readme/hp-panel.png" alt="Panel Atur tampilan berisi pilihan tema, warna, dan ukuran huruf" width="200"> |

## Status fitur

SIGER belum dirilis. Sebagian isi museum masih berupa penanda dalam kurung siku, misalnya `[Jam buka dari museum]`. Nama dan ruang koleksi masih contoh.

| Fitur | Status |
|---|---|
| Beranda dan halaman Tentang Museum | Selesai, menunggu isi dari museum |
| Tema, warna, ukuran huruf, dan gerak lewat tombol Aa | Selesai |
| Pemasangan ke layar HP (PWA) | Selesai |
| Daftar koleksi, halaman koleksi, dan kode QR | Selesai, menunggu foto dan cerita dari museum |
| AR, dengan tampilan 3D untuk HP yang tidak mendukung AR | Berikutnya |
| Animasi dengan subtitle | Direncanakan |
| Pemandu suara dan transkrip | Direncanakan |
| Tanya AI, hanya menjawab dari catatan kurator | Direncanakan |
| Bahasa Indonesia, Inggris, dan Lampung | Direncanakan |
| Mode offline dasar | Direncanakan |
| Umpan balik anonim | Direncanakan |
| Dasbor petugas museum | Sebagian: login dua langkah, akun, dan riwayat sudah ada. Mengisi koleksi dan tinjauan kurator berikutnya |

## Menjalankan di komputer

Butuh [Node.js](https://nodejs.org) 22.18 atau yang lebih baru di versi 22, dan npm.

```bash
git clone https://github.com/Ithnanda/siger.git
cd siger
npm ci
npm run dev
```

Buka <http://localhost:3000>. Situs pengunjung belum butuh variabel lingkungan atau database.

| Perintah | Kegunaan |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm run build` | Build produksi |
| `npm run start` | Menjalankan hasil build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Pemeriksaan tipe TypeScript |
| `npm test` | Tes unit dengan Vitest |
| `npm run test:integrasi` | Tes login, akun, dan riwayat dengan PostgreSQL sungguhan |
| `npm run test:e2e` | Tes browser dengan Playwright |
| `npm run qr -- https://alamat-situs` | Membuat kode QR untuk setiap koleksi |
| `npm run audit` | Pemeriksaan celah keamanan dependensi |

Sebelum tes browser pertama, pasang Chromium dengan `npx playwright install chromium`.

### Dasbor petugas

Dasbor ikut situs yang sama di `/admin`, tetapi halaman pengunjung tidak menautkannya. Semua isinya butuh login dan kode dua langkah. Dasbor, tes integrasi, dan tes browser dasbor butuh PostgreSQL 18; cara menyiapkannya ada di [`scripts/database`](../scripts/database/README.md).

| Perintah | Kegunaan |
|---|---|
| `npm run db:siapkan` | Sekali saja: menyiapkan database lokal dan `.env.local` |
| `npm run db:nyala` | Menyalakan database lokal |
| `npm run akun:contoh` | Membuat akun contoh di database lokal dan mencetak kata sandi serta kodenya |
| `npm run akun:admin-pertama -- "Nama" email` | Membuat admin pertama dan tautan undangannya |

## Struktur kode

Nama file dan variabel memakai bahasa Indonesia.

```text
src/
  app/            rute halaman, manifest PWA, dan token desain (globals.css)
  fitur/          satu folder per fitur
    beranda/      bagian-bagian halaman Beranda
    museum/       isi museum (divalidasi dengan Zod) dan info kunjungan
    koleksi/      data, daftar, pencarian, dan halaman koleksi
    tampilan/     tombol Aa: tema, warna, ukuran huruf, dan gerak
    pwa/          tombol pasang ke layar HP
    akun/         login dua langkah, undangan, peran, dan kelola akun petugas
    riwayat/      catatan perubahan di dasbor
    dasbor/       kerangka dan menu dasbor
  bersama/        dipakai lebih dari satu fitur
    komponen/     logo, tombol, baris info
    foto/         foto resmi dan tempat kosongnya
    tata-letak/   kepala, navigasi, dan kaki halaman
    ikon/         ikon antarmuka
    aset/         daftar gambar dan ukurannya
    fonts/        font beserta lisensinya
    teks/         semua salinan antarmuka
    keamanan/     Content Security Policy, dan header keamanan
    database/     skema dan koneksi PostgreSQL
  proxy.ts        memasang header keamanan di setiap permintaan halaman
public/           logo, ikon, dan skrip tema awal
drizzle/          migrasi database
scripts/          kode QR, font, logo, ikon, database, dan akun petugas
tests/            tes unit (unit/), integrasi (integrasi/), dan browser (e2e/), dikelompokkan per fitur
```

## Yang dijaga oleh tes

- **Aksesibilitas:** axe memeriksa aturan WCAG 2.2 AA di tiga tema dan empat warna. Pengujian dengan TalkBack, VoiceOver, dan HP asli belum dilakukan.
- **Huruf besar:** pada ukuran 200% di layar 360 px, halaman tidak bergeser ke samping dan target sentuh tetap minimal 44 px.
- **Ukuran:** Beranda harus di bawah 1 MB.
- **Keamanan:** halaman memakai CSP dengan nonce, tanpa `unsafe-inline` dan `unsafe-eval` di produksi.
- **Dasbor:** halaman pengunjung tidak menyebut atau menautkan dasbor, dan mesin pencari dilarang mengindeksnya. Sesi dan peran diperiksa di server pada setiap halaman dan tindakan.

SIGER tidak memakai analytics pihak ketiga dan tidak melacak pengunjung.

## Berkontribusi

Laporan bug dan saran bisa dikirim lewat [Issues](https://github.com/Ithnanda/siger/issues). Untuk masalah aksesibilitas, sebutkan perangkat, browser, dan pembaca layar yang dipakai.

Untuk mengubah kode:

1. Buka issue dulu supaya perubahannya bisa dibahas. Fitur versi pertama sudah disepakati dengan museum, jadi fitur baru di luar tabel di atas belum bisa diterima.
2. Fork repo ini dan buat branch, misalnya `fitur/nama-fitur` atau `fix/nama-masalah`.
3. Jalankan `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:integrasi`, dan `npm run test:e2e`.
4. Kirim pull request ke `main`. Sertakan tangkapan layar bila tampilannya berubah.

Jangan memasukkan kunci API, file `.env`, atau foto koleksi tanpa izin pemiliknya.

## Lisensi dan kredit

Lisensi untuk kode belum ditetapkan. Sampai file `LICENSE` ditambahkan, hak cipta kode tetap pada pembuatnya. Aset berikut punya ketentuan sendiri:

- **Font:** Instrument Serif dan Atkinson Hyperlegible Next, SIL Open Font License 1.1. Salinan lisensinya ada di [`src/bersama/fonts`](../src/bersama/fonts).
- **Logo SIGER:** identitas proyek ini, tidak untuk dipakai di proyek lain.

Didukung Dana Indonesiana, Dana Abadi Kebudayaan 2026.

## English

SIGER is a web-based guide for Museum Lampung in Indonesia. Visitors will scan a QR code on an artefact label to view the object in AR, watch a short animation, and listen to its story in the browser, with no app install or account.

The project is in development. The home page, the museum page, collection pages with search and QR codes, and the display settings (themes, colours, text size, reduced motion) work today. AR comes next. To run it, use Node.js 22.18 or later in the 22 line, then `npm ci` and `npm run dev`. Issues in English are welcome.
