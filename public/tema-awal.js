// Memasang tema dan ukuran huruf di <html> sebelum halaman digambar, supaya tidak ada kedipan warna.
// Aturan nilainya sama dengan skemaPengaturanTampilan di src/tampilan/pengaturan.ts:
// objek harus valid seluruhnya, kalau tidak dipakai bawaan.
(function () {
  var tema = "gading";
  var ukuran = "100";

  try {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) tema = "malam";
  } catch (galat) {
    // Browser tanpa matchMedia: tetap tema Gading.
  }

  try {
    var data = JSON.parse(window.localStorage.getItem("siger:tampilan"));
    if (
      data &&
      ["gading", "malam", "kontras"].indexOf(data.tema) !== -1 &&
      [100, 125, 150, 200].indexOf(data.ukuran) !== -1
    ) {
      tema = data.tema;
      ukuran = String(data.ukuran);
    }
  } catch (galat) {
    // localStorage dilarang (Safari mode pribadi) atau isinya rusak: pakai bawaan.
  }

  document.documentElement.setAttribute("data-tema", tema);
  document.documentElement.setAttribute("data-ukuran", ukuran);
})();
