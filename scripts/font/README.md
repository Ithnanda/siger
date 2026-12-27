# Subset font

Font di `src/fonts/` dibuat sekali dengan langkah ini, lalu hasilnya di-commit. Alat Python di sini bukan dependensi aplikasi; jalankan di venv terpisah di luar repo.

Sumber: repo resmi Google Fonts di GitHub (`google/fonts`), lisensi SIL Open Font License 1.1.

- `ofl/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf` dan `ofl/fraunces/OFL.txt`
- `ofl/atkinsonhyperlegiblenext/AtkinsonHyperlegibleNext[wght].ttf` dan `ofl/atkinsonhyperlegiblenext/OFL.txt`

## Langkah

```bash
python -m venv /tmp/venv-font
/tmp/venv-font/bin/pip install fonttools brotli   # Windows: /tmp/venv-font/Scripts/pip

mkdir -p /tmp/font-asli && cd /tmp/font-asli
BASE=https://raw.githubusercontent.com/google/fonts/main/ofl
curl -fLo Fraunces.ttf "$BASE/fraunces/Fraunces%5BSOFT,WONK,opsz,wght%5D.ttf"
curl -fLo OFL-Fraunces.txt "$BASE/fraunces/OFL.txt"
curl -fLo Atkinson.ttf "$BASE/atkinsonhyperlegiblenext/AtkinsonHyperlegibleNext%5Bwght%5D.ttf"
curl -fLo OFL-Atkinson.txt "$BASE/atkinsonhyperlegiblenext/OFL.txt"

# Instance: Fraunces tebal 700 tanpa SOFT/WONK (sumbu opsz tetap ada); Atkinson 400 dan 600
FT=/tmp/venv-font/bin/fonttools
$FT varLib.instancer Fraunces.ttf wght=700 SOFT=0 WONK=0 -o fraunces-700.ttf
$FT varLib.instancer Atkinson.ttf wght=400 -o atkinson-400.ttf
$FT varLib.instancer Atkinson.ttf wght=600 -o atkinson-600.ttf

# Subset Latin + Latin Extended + tanda baca umum + panah
UNI="U+0000-00FF,U+0100-024F,U+1E00-1EFF,U+2000-206F,U+20AC,U+2122,U+2190-2193"
for f in fraunces-700 atkinson-400 atkinson-600; do
  $FT subset "$f.ttf" --flavor=woff2 --layout-features='*' --unicodes="$UNI" --output-file="$f.woff2"
done

cp fraunces-700.woff2 atkinson-400.woff2 atkinson-600.woff2 OFL-Fraunces.txt OFL-Atkinson.txt <repo>/src/fonts/
```

`tests/unit/font.test.ts` memeriksa total ukuran ketiga file tetap <= 150 KB. Bila lewat, persempit rentang unicode dulu sebelum menaikkan batas.
