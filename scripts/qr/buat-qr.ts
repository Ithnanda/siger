import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { toString as buatSvg } from "qrcode";
import { dataKoleksi } from "../../src/fitur/koleksi/isi.ts";
import { alamatKoleksi, asalSitus } from "./alamat.ts";

const FOLDER = "keluaran-qr";

async function utama() {
  const asal = asalSitus(process.argv[2]);
  await mkdir(FOLDER, { recursive: true });
  for (const { slug } of dataKoleksi.koleksi) {
    const alamat = alamatKoleksi(asal, slug);
    // Tingkat Q: tetap terbaca walau seperempat label tergores atau terkena pantulan kaca. Tepi 4 modul sesuai standar QR.
    const svg = await buatSvg(alamat, { type: "svg", errorCorrectionLevel: "Q", margin: 4 });
    await writeFile(join(FOLDER, `${slug}.svg`), svg);
    console.log(`${slug}.svg  ${alamat}`);
  }
  console.log(`\n${dataKoleksi.koleksi.length} kode QR ada di folder ${FOLDER}/.`);
  console.log("Cetak label permanen hanya setelah domain dan daftar koleksinya pasti.");
}

utama().catch((galat: unknown) => {
  console.error(galat instanceof Error ? galat.message : galat);
  process.exitCode = 1;
});
