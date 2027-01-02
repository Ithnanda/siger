# Ikon PWA sementara

Ikon di `public/ikon/` adalah **penanda sementara**: tulisan `SIGER` (Fraunces 700, `#FFF7E5`) di atas kotak `#42180A`. Ganti dengan bangunan museum dari logo resmi (dokumen 06 bagian 12: bangunan `tinta` di atas `gading`, maskable dengan ruang aman) begitu file logo diterima dari museum.

Dibuat sekali dengan Pillow di venv terpisah di luar repo (bukan dependensi aplikasi), lalu hasilnya di-commit.

```bash
# Di Windows pakai Python Windows (`py -3 -m venv`); Python MinGW bawaan Git Bash tidak punya wheel Pillow.
python -m venv /tmp/venv-ikon
/tmp/venv-ikon/bin/pip install pillow fonttools brotli   # Windows: /tmp/venv-ikon/Scripts/pip

# Pillow butuh TTF: ubah subset woff2 dari src/bersama/fonts menjadi TTF sementara
# Fraunces sudah tidak dipakai aplikasi; ambil dari riwayat git
git show 05bc5e0:src/fonts/fraunces-700.woff2 > /tmp/fraunces-700.woff2
/tmp/venv-ikon/bin/python -c "from fontTools.ttLib import TTFont; f=TTFont('/tmp/fraunces-700.woff2'); f.flavor=None; f.save('/tmp/fraunces-700.ttf')"

# Salin blok Python di bawah ke /tmp/buat_ikon.py, lalu dari akar repo:
/tmp/venv-ikon/bin/python /tmp/buat_ikon.py /tmp/fraunces-700.ttf public/ikon
```

```python
# /tmp/buat_ikon.py
import sys
from PIL import Image, ImageDraw, ImageFont

font_ttf, folder = sys.argv[1], sys.argv[2]
LATAR, TULISAN = "#42180A", "#FFF7E5"


def buat(ukuran, lebar_tulisan, nama):
    gambar = Image.new("RGB", (ukuran, ukuran), LATAR)
    gambar_tulis = ImageDraw.Draw(gambar)
    besar = ukuran
    while True:
        huruf = ImageFont.truetype(font_ttf, besar)
        kiri, atas, kanan, bawah = gambar_tulis.textbbox((0, 0), "SIGER", font=huruf)
        if kanan - kiri <= ukuran * lebar_tulisan:
            break
        besar -= 2
    x = (ukuran - (kanan - kiri)) / 2 - kiri
    y = (ukuran - (bawah - atas)) / 2 - atas
    gambar_tulis.text((x, y), "SIGER", font=huruf, fill=TULISAN)
    gambar.save(f"{folder}/{nama}", optimize=True)


buat(192, 0.78, "siger-192.png")
buat(512, 0.78, "siger-512.png")
# Maskable: tulisan di dalam 60% tengah (ruang aman 20% tiap sisi), supaya tidak terpotong masker bulat.
buat(512, 0.60, "siger-maskable-512.png")
```
