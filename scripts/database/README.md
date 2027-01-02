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
