# Foto pembuka

Foto sementara dari Wikimedia Commons sampai foto resmi museum diterima. Kredit dan lisensi: `public/foto/LISENSI.md`.

```bash
curl -fL -A "siger-dev/0.1" -o /tmp/siger-asli.jpg \
  "https://upload.wikimedia.org/wikipedia/commons/4/4f/Etnografika_Museum_Lampung_%2810%29.jpg"
py -3.13 scripts/foto/potong-foto.py /tmp/siger-asli.jpg public/foto   # butuh Pillow
```
