# Logo SIGER

`public/logo/` dibuat sekali dari logo resmi, lalu hasilnya di-commit. Sumbernya `docs/Assets/Judul (3).png` (2000x2000, latar putih), yang hanya ada di laptop tim dan tidak masuk git.

```bash
py -3.13 scripts/logo/olah-logo.py "docs/Assets/Judul (3).png" public/logo   # butuh Pillow
```

- `kata-gelap.png`: tulisan dan lengkung emas, untuk latar terang.
- `kata-terang.png`: sama, untuk tema Redup dan Kontras tinggi.
- `penuh-terang.png`: dengan tagline, untuk kaki halaman yang selalu gelap.

Bila ukurannya berubah, sesuaikan `src/bersama/aset/gambar.ts` (diperiksa `tests/unit/bersama/gambar.test.tsx`).
