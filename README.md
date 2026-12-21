# Seven Sins — The Requiem of Heaven

**[Isometrik dan sihir Aether](ISOMETRI_DAN_SIHIR.md)** · P00 memakai lantai prototipe baru. Atlas lama masih dipakai sementara. Latar horizontal lama hanya arsip. Combat ada di tahap desain.

## Prolog 0.2.0 · Lonceng yang dicuri

Buka [START_GAME.bat](START_GAME.bat) di Windows atau [game/index.html](game/index.html) di browser desktop. Pilih **Mulai perjalanan**. Prolog berjalan langsung dari file lokal. Tutup tab untuk mengakhiri sesi.

- WASD atau panah untuk berjalan. Tahan Shift untuk berlari. Klik tanah untuk bergerak. Tekan **Q** untuk menuntun Aether ke arah tujuan selama tiga detik.
- E atau klik petunjuk untuk berinteraksi. Gunakan Enter untuk melanjutkan, panah untuk memilih, H untuk riwayat dan Esc untuk kembali atau jeda.
- Pengaturan menyediakan teks 20/24 px, suara sintetis dan pengurangan efek gerak. Ulang prolog tersedia di menu jeda dan setelah api padam.
- Di edisi lokal HD, buka **Galeri karakter** dari menu utama atau jeda. Pilih gerakan dan sudut, lalu gunakan **Jeda** dan **Satu frame** untuk meninjau langkah. Tambahkan `#galeri` pada URL untuk membukanya langsung.

## Edisi lokal dan sumber

Checkout umum memakai ilustrasi dasar orisinal di `game/base`. Launcher memilih versi ini saat koleksi lokal belum diolah. Atlas karakter resolusi tinggi yang memakai koleksi pengguna berada di `game/art` pada komputer pengembang. Kedua edisi memakai cerita dan logika yang sama.

Untuk membuat ulang edisi lokal, letakkan koleksi sesuai [inventaris](ASSET_PROGRESS.md). Gunakan Python dengan Pillow dan Node dengan Sharp. Pengemas karakter dapat dijalankan langsung karena lantai isometrik dibuat saat bermain.

```powershell
node tools/pack_characters.cjs
& C:\GameDev\gemm\.venv\Scripts\python.exe tools/export_p00.py --html SevenSins_v0.2.0.html
python tools/test_cast.py SevenSins_v0.2.0.html
python tools/test_forge.py SevenSins_v0.2.0.html
```

Ekspor menyinkronkan data [dialog](dialog/P00.id.json) ke JavaScript lalu mengemas game dan ilustrasi lokal menjadi satu HTML pribadi. Uji galeri memakai Python dengan Playwright dan Edge. Untuk menghasilkan ulang grafis bawaan tanpa koleksi, gunakan `tools/bake_p00.py --base`. Simpan PNG hasil adaptasi paket, tangkapan layar dan HTML pribadi di luar Git.

[Alur cerita](CERITA.md) · [Panduan pengembangan](PROJECT_CONTEXT.md)
