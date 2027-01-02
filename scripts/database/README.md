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

## Membuka dasbor pertama kali

1. `npm run db:nyala`
2. `npm run akun:admin-pertama -- "Nama Lengkap" email@contoh.id`, lalu simpan tautan yang tercetak. Tautan berlaku 24 jam.
3. `npm run dev:dasbor`
4. Buka tautan tadi, buat kata sandi, lalu pasang kode dua langkah. Simpan kode cadangannya.

Akun berikutnya dibuat dari menu Akun di dasbor.

## Syarat pemasangan di VPS

- Satu build, dua proses `next start`. Proses dasbor memakai `SIGER_PINTU=dasbor`; proses publik tidak memakai variabel itu.
- Proses publik tidak diberi `SIGER_DB_APLIKASI`, `SIGER_AUTH_RAHASIA`, maupun `SIGER_ALAMAT_DASBOR`.
- `SIGER_ALAMAT_DASBOR` memakai `https://`, supaya cookie sesi hanya dikirim lewat HTTPS.
- Kedua proses hanya mendengarkan di `127.0.0.1`. Yang terbuka ke internet hanya reverse proxy.
- Reverse proxy wajib **menimpa** `X-Real-IP` dengan alamat pengunjung sebenarnya. Batas percobaan login memakai header ini; bila kiriman pengunjung diteruskan begitu saja, batas itu bisa dilewati.
- Alamat dasbor tidak ditulis di repo, README, atau pesan commit.
- `siger_pemilik` hanya dipakai saat migrasi dan tidak ada di env kedua proses.
