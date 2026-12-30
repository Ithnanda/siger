"""Memotong foto pembuka untuk HP (4:3) dan web (4:5). Pakai: potong-foto.py ASLI.jpg FOLDER_KELUARAN"""

import sys
from pathlib import Path

from PIL import Image, ImageOps

# (nama, y atas, y bawah, ukuran hasil) pada foto asli 2268x4032
POTONGAN = [
    ("siger-tapis-4x3.jpg", 568, 2269, (1200, 900)),
    ("siger-tapis-4x5.jpg", 600, 3435, (1080, 1350)),
]


def main():
    asli = ImageOps.exif_transpose(Image.open(sys.argv[1])).convert("RGB")
    for nama, atas, bawah, ukuran in POTONGAN:
        potongan = asli.crop((0, atas, asli.width, bawah)).resize(ukuran, Image.LANCZOS)
        potongan.save(
            Path(sys.argv[2]) / nama, quality=82, optimize=True, progressive=True
        )
        print(nama, ukuran)


main()
