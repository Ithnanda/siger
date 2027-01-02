# Database SIGER

Di laptop, SIGER memakai klaster PostgreSQL sendiri di `C:\siger-aset\database`, port 5433, hanya bisa dihubungi dari laptop itu. Server PostgreSQL lain di port 5432 tidak dipakai.

| Perintah | Guna |
|---|---|
| `npm run db:siapkan` | Sekali saja: membuat klaster, user, `siger_dev`, `siger_uji`, dan `.env.local` |
| `npm run db:nyala` | Menyalakan database, perlu setiap kali laptop baru dihidupkan |
| `npm run db:mati` | Mematikan database |
| `npm run db:buat-migrasi` | Membuat file SQL dari perubahan `src/bersama/database/skema.ts` |
| `npm run db:migrasi` | Memasang migrasi ke `siger_dev` dan `siger_uji` |

`siger_pemilik` hanya untuk migrasi. Aplikasi memakai `siger_app`, yang tidak bisa mengubah struktur tabel dan hanya bisa membaca serta menambah baris di `log_audit`.
Tabel baru perlu `GRANT` sendiri di migrasinya.

## Mencoba dasbor di laptop

1. `npm run db:nyala`
2. `npm run dev`
3. `npm run akun:contoh`, lalu buka alamat yang tercetak dan masuk dengan email, kata sandi, dan kode di situ.

Akun contoh hanya bisa dibuat di `siger_dev` di laptop. Kata sandinya diturunkan dari `SIGER_AUTH_RAHASIA`, jadi berbeda di setiap laptop. Kode berganti setiap 30 detik; jalankan perintahnya lagi untuk kode baru. Perintah ini juga mengembalikan ketiga akun ke keadaan awal.

## Admin sungguhan pertama

`npm run akun:admin-pertama -- "Nama Lengkap" email@contoh.id` mencetak tautan undangan yang berlaku 24 jam. Buka tautannya, buat kata sandi, lalu pasang kode dua langkah dan simpan kode cadangannya. Perintah ini menolak bila sudah ada admin aktif, termasuk admin contoh. Akun berikutnya dibuat dari menu Akun di dasbor.

## Syarat pemasangan di VPS

- `SIGER_ALAMAT_SITUS` memakai `https://`, supaya cookie sesi hanya dikirim lewat HTTPS.
- Aplikasi hanya mendengarkan di `127.0.0.1`. Yang terbuka ke internet hanya reverse proxy.
- Reverse proxy wajib **menimpa** `X-Real-IP` dengan alamat pengunjung sebenarnya. Batas percobaan login memakai header ini; bila kiriman pengunjung diteruskan begitu saja, batas itu bisa dilewati.
- `siger_pemilik` hanya dipakai saat migrasi dan tidak ada di env aplikasi.
- Jangan memakai nama database `siger_dev` di VPS: nama itu yang mengizinkan akun contoh.
