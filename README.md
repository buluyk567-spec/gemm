# Seven Sins — The Requiem of Heaven

## Prolog 0.1.3 · Lonceng yang dicuri

Buka [START_GAME.bat](START_GAME.bat) di Windows atau [game/index.html](game/index.html) di browser desktop. Pilih **Mulai perjalanan**. Prolog berjalan langsung dari file lokal. Tutup tab untuk mengakhiri sesi.

- WASD atau panah untuk berjalan. Tahan Shift untuk berlari. Klik jalan untuk bergerak.
- E atau klik petunjuk untuk berinteraksi. Gunakan Enter untuk melanjutkan, panah untuk memilih, H untuk riwayat dan Esc untuk kembali atau jeda.
- Pengaturan menyediakan teks 20/24 px, suara sintetis dan pengurangan efek gerak. Ulang prolog tersedia di menu jeda dan setelah api padam.

## Edisi lokal dan sumber

Checkout umum memakai ilustrasi dasar orisinal di `game/base`. Launcher memilih versi ini saat koleksi lokal belum diolah. Komposisi resolusi tinggi yang memakai koleksi pengguna berada di `game/art` pada komputer pengembang. Kedua edisi memakai cerita dan logika yang sama.

Untuk membuat ulang edisi lokal, letakkan koleksi sesuai [inventaris](ASSET_PROGRESS.md). Dengan interpreter Python yang memiliki Pillow, jalankan dari root proyek.

```powershell
& C:\GameDev\gemm\.venv\Scripts\python.exe tools/bake_p00.py
& C:\GameDev\gemm\.venv\Scripts\python.exe tools/export_p00.py --html SevenSins_v0.1.3.html
```

Ekspor menyinkronkan data [dialog](dialog/P00.id.json) ke JavaScript lalu mengemas game dan ilustrasi lokal menjadi satu HTML pribadi. Untuk menghasilkan ulang grafis bawaan tanpa koleksi, gunakan `tools/bake_p00.py --base`. Simpan PNG hasil adaptasi paket, tangkapan layar dan HTML pribadi di luar Git.

[Alur cerita](CERITA.md) · [Panduan pengembangan](PROJECT_CONTEXT.md)
