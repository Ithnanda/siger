// Memasang tema, ukuran huruf, warna, dan gerak di <html> sebelum halaman digambar, supaya tidak ada kedipan warna.
// Aturan nilainya sama dengan skemaPengaturanTampilan di src/fitur/tampilan/pengaturan.ts:
// objek harus valid seluruhnya, kalau tidak dipakai bawaan.
(function () {
  var tema = "gading";
  var ukuran = "100";
  var warna = "emas";
  var gerak = "biasa";

  // Kunci yang belum ada (pengaturan lama) sah; kunci yang ada harus bernilai dikenal.
  function sahBilaAda(data, kunci, pilihan) {
    return !Object.prototype.hasOwnProperty.call(data, kunci) || pilihan.indexOf(data[kunci]) !== -1;
  }

  try {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) tema = "malam";
  } catch {
    // Browser tanpa matchMedia: tetap tema Gading.
  }

  try {
    var data = JSON.parse(window.localStorage.getItem("siger:tampilan"));
    if (
      data &&
      ["gading", "malam", "kontras"].indexOf(data.tema) !== -1 &&
      [100, 125, 150, 200].indexOf(data.ukuran) !== -1 &&
      sahBilaAda(data, "warna", ["emas", "merah", "hijau", "biru"]) &&
      sahBilaAda(data, "gerak", ["biasa", "kurangi"])
    ) {
      tema = data.tema;
      ukuran = String(data.ukuran);
      warna = data.warna || warna;
      gerak = data.gerak || gerak;
    }
  } catch {
    // localStorage dilarang (Safari mode pribadi) atau isinya rusak: pakai bawaan.
  }

  document.documentElement.setAttribute("data-tema", tema);
  document.documentElement.setAttribute("data-ukuran", ukuran);
  document.documentElement.setAttribute("data-warna", warna);
  document.documentElement.setAttribute("data-gerak", gerak);

  // Chrome bisa menawarkan pemasangan PWA sebelum React selesai dimuat (HP lambat).
  // Tawaran disimpan di sini supaya TombolPasang tetap bisa memakainya.
  try {
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      window.sigerTawaranPasang = e;
    });
  } catch {
    // Lingkungan tanpa addEventListener: tombol Pasang memakai pendengarnya sendiri.
  }
})();
