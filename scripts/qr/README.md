# Kode QR koleksi

```bash
npm run qr -- https://alamat-situs
```

Hasilnya satu SVG per koleksi di `keluaran-qr/` (tidak masuk git), berisi alamat `/koleksi/<slug>`. Butuh Node.js 22.18 atau yang lebih baru.

- Alamat wajib `https`. Untuk uji dengan HP di Wi-Fi yang sama, `http://192.168.x.x:3000` juga diterima.
- Slug di `src/fitur/koleksi/isi.ts` tidak boleh diubah setelah labelnya dicetak.
- Cetak label permanen hanya setelah domain dan daftar koleksinya pasti.
