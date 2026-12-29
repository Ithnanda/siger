"""Membuat logo transparan dari PNG resmi berlatar putih. Pakai: olah-logo.py SUMBER FOLDER_KELUARAN"""

import sys
from pathlib import Path

from PIL import Image

LEBAR_KATA = 480
LEBAR_PENUH = 440
KREM = (245, 239, 231)
EMAS = (242, 181, 81)


def putih_ke_alfa(gambar):
    """Latar putih menjadi transparan; warna dihitung balik supaya tepi huruf tidak berpinggir putih."""
    hasil = []
    for r, g, b in gambar.convert("RGB").getdata():
        alfa = 255 - min(r, g, b)
        if alfa < 8:
            hasil.append((0, 0, 0, 0))
            continue
        warna = (
            max(0, min(255, round(255 - (255 - k) * 255 / alfa))) for k in (r, g, b)
        )
        hasil.append((*warna, alfa))
    keluaran = Image.new("RGBA", gambar.size)
    keluaran.putdata(hasil)
    return keluaran


def versi_terang(logo):
    """Untuk latar gelap: huruf cokelat menjadi krem, lengkung emas dicerahkan."""
    hasil = []
    for r, g, b, a in logo.getdata():
        if r < 150 and g < 110:
            hasil.append((*KREM, a))
        else:
            hasil.append(
                (*(round(k + (e - k) * 0.45) for k, e in zip((r, g, b), EMAS)), a)
            )
    keluaran = Image.new("RGBA", logo.size)
    keluaran.putdata(hasil)
    return keluaran


def akhir_lengkung(logo):
    """Baris kosong pertama di bawah lengkung emas, sebelum tagline."""
    alfa = logo.getchannel("A")
    y = logo.height // 2
    while alfa.crop((0, y, logo.width, y + 1)).getextrema()[1] >= 20:
        y += 1
    return y


def simpan(gambar, lebar, tujuan):
    tinggi = round(gambar.height * lebar / gambar.width)
    gambar.resize((lebar, tinggi), Image.LANCZOS).save(tujuan, optimize=True)
    print(tujuan, lebar, tinggi)


def main():
    sumber, folder = Path(sys.argv[1]), Path(sys.argv[2])
    logo = putih_ke_alfa(Image.open(sumber))
    penuh = logo.crop(logo.getbbox())
    kata = logo.crop((0, 0, logo.width, akhir_lengkung(logo)))
    kata = kata.crop(kata.getbbox())
    simpan(kata, LEBAR_KATA, folder / "kata-gelap.png")
    simpan(versi_terang(kata), LEBAR_KATA, folder / "kata-terang.png")
    simpan(versi_terang(penuh), LEBAR_PENUH, folder / "penuh-terang.png")


main()
