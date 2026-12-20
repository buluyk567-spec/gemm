# Build pertama • Lonceng yang dicuri

**Target saat pengguna meminta pembangunan.** Pemain dapat menyelesaikan P00 dari awal sampai camp dengan kendali sendiri. Buka [naskah P00](DIALOG.md#p00), [aturan layar](UI_PIXEL.md) dan [catatan aset](ASSET_PROGRESS.md). Tahap ini belum mencakup P01, pertarungan, pilihan engine final atau katalog seluruh koleksi.

## Jalur implementasi

1. Periksa git status dan versi berkas sebelum menulis. Temukan koleksi lokal dan audit-local/ASSET_MANIFEST.json. Ambil kandidat Aether, Oren, lingkungan, api, lempeng dan panci saja. Cek lisensi berdasarkan KNOWN_ISSUES.md dan dokumen paket. Jika manifest absen, cari terarah. Jangan memindai ulang semua paket. Bila bahan tidak tersedia, buat pengganti prosedural orisinal sesuai [aturan aset](ASSET_CREATION_GUIDELINES.md), tandai keterbatasannya, teruskan jalur main.
2. Untuk prototipe gunakan jalur browser yang sudah ada, misalnya Canvas 2D dan antarmuka DOM, tanpa CDN. Pertahankan SEL_TUJUH.html sebagai pembanding. Buat entry point terpisah, pisahkan data adegan, status, input, kamera, render dan UI. Jika perlu HTTP, sediakan peluncur lokal sekali klik yang hanya menyajikan folder build di 127.0.0.1. Jangan menyajikan seluruh repo, arsip atau direktori pengguna. Dokumentasikan cara mulai dan berhenti.
3. Uji komposisi satu ruang pada ukuran main. Pilih sudut yang didukung aset untuk contoh ini saja. Pisahkan posisi dunia dari proyeksi layar. Jangan mengharuskan tiga mode sekaligus. Pakai perbandingan kecil di luar runtime jika diperlukan untuk memilih tampilan.
4. Bangun rute interaktif berikut. Simpan status pilihan dan interaksi antaradegan selama sesi. Sediakan ulang dari awal tanpa reload. Save lintas sesi dan sistem party menunggu tahap berikutnya.

## Alur yang bisa diuji

| Tahap | Aksi pemain | Bukti berhasil |
|---|---|---|
| Jalur ke tungku | Bergerak dengan WASD/panah, periksa surat opsional, dekati Oren, tekan E | Kamera mengikuti posisi bila ruang lebih besar dari layar. Tidak menembus tungku atau Oren. Surat bisa dilewati. |
| Lonceng | Lanjutkan percakapan, balik dan periksa tulisan pada lempeng | Nama Aria muncul sesuai urutan naskah. Gerak berhenti saat membaca. |
| Suara | Pilih salah satu panggilan | Respons Oren sesuai cabang. Keduanya mencapai “Sepuluh” dalam teks, termasuk saat audio mati. |
| Manuskrip | Cocokkan tanda di tangan dengan gambar di halaman | Pemain memperoleh petunjuk sel tujuh dan sandi. Tidak ada tes kecepatan atau penalti salah. |
| Camp | Periksa manuskrip, uang atau sup. Coba ketukan opsional. Padamkan api sendiri | Urutan bebas. Porsi berlebih memicu kalimat Aether. Tidak ada jawaban setelah ketukan. Akhir menawarkan ulang dan kredit. |

Pertahankan dialog asli, identitas tersembunyi dan kontrol baca. Tidak ada kewajiban memutar musik atau mengunduh aset baru. Jika file asli tak boleh dibagikan, siapkan pemetaan lokal dan fallback yang dapat dijalankan dari checkout bersih.

## Bukti akhir

Ikuti [QA](VISUAL_QA.md). Jalankan kedua pilihan, uji dengan dan tanpa objek opsional, ulang permainan, periksa kredit. Rekam dua screenshot pada ukuran main (tungku dan camp) serta satu saat dialog. Laporkan lokasi build, cara memainkan, tools yang benar-benar dipakai, aset sementara dan masalah tersisa. Jangan menyebut P00 selesai bila jalur utama terhenti.
