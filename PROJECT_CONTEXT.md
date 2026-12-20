# SEVEN SINS — The Requiem of Heaven

**Pembaruan P00.** Build v0.1 ditemukan di checkout lokal sebagai file yang belum dilacak Git. Versi uji 0.1.1 dibuat terpisah dengan [data prolog](dialog/P00.id.json) dan pembuka otomatis. Jika melanjutkan di checkout lokal, cocokkan game/src/story.js dan game/src/game.js dengan data ini sebelum mengerjakan ulang prolog. Jangan menimpa pekerjaan lokal.

**Baseline yang dilacak Git sebelum revisi P00:** praproduksi untuk RPG aksi pixel single-player yang dapat dimainkan offline di browser desktop. Dokumen P00–P09 dan demo dialog P01 sudah ada. Koleksi seni sudah tersedia di workspace lokal. Pekerjaan berikut saat diminta mulai adalah [build P00](BUILD_P00.md). Gunakan [panduan seni](ART_DIRECTION.md) dan [lingkungan lokal](DEVELOPMENT_ENVIRONMENT.md) seperlunya.

## Pegangan cerita

Lima tahun sesudah Eldoria dihancurkan, Aether bertemu Oren yang melebur lonceng makam. Lempeng nama Aria masih hangat. Petunjuk ini membawanya ke sel tujuh di Valtheria. Pemain mengenal Lilith lewat sandi masa kecil sebelum melihat wajahnya. Lilith sudah punya rencana menyelamatkan tahanan. Ia baru ikut setelah evakuasi. Jaga urutan 8 + 7 + 8 pasang sepatu, evakuasi, rekrutmen, pengadilan Seraphiel, lalu keputusan arsip.

Perjalanan melewati Valtheria, Aurum, Velmora, Sylvaris, Vorath, Karnhold dan Somnia. Pilihan mengubah kehidupan warga dan isi camp. Nasib Raven di P05 memengaruhi kehadirannya, sedangkan kesaksian tertulisnya tetap tersedia. Tujuh kunci unik dan P07 selesai membuka Elysium. Di sana Aria ikut menyelamatkan jiwa-jiwa. Tiga epilog selalu tersedia sesudah Lucifer kalah. Lima kesaksian membuka *Hitungan Kesebelas*. Camp yang bermula dengan satu mangkuk dan berakhir dengan Aether mempercayakan giliran jaga menjadi acuan visual untuk perkembangan hubungan.

## Peta sumber

| Kebutuhan | Sumber utama |
|---|---|
| Urutan bab, konflik dan ending | [Indeks](INDEKS.md), [cerita](CERITA.md) |
| Identitas, kemunculan dan fungsi 27 tokoh | [Ensiklopedia](ENSIKLOPEDIA_KARAKTER.md) |
| Kata-kata pembicara, cabang, aksi pemain dan camp | [Dialog](DIALOG.md) |
| Pemicu, dua slot companion aktif, boss, keputusan, checkpoint | [Mekanik](MEKANIK.md) |
| Komposisi kamera, kontrol baca, teks, riwayat, save dialog | [UI pixel](UI_PIXEL.md) |
| Contoh P01 yang dapat dimainkan | [Sel tujuh](SEL_TUJUH.html) |
| Aturan tetap dan 12 skill lokal | [AGENTS](AGENTS.md), [panduan skill](SKILLS.md) |
| Koleksi lokal, kredit dan bukti audit | [Progres aset](ASSET_PROGRESS.md) |

## Arsitektur dan verifikasi

Demo berdiri dalam satu HTML. Canvas 2D menggambar lorong, pintu dan dua tokoh. Simpul percakapan, cabang dan riwayat hidup di memori JavaScript. Teks, pilihan dan riwayat menggunakan elemen HTML. Membuka ulang halaman memulai adegan dari awal. Belum ada implementasi dunia, sistem party, pertarungan, penyimpanan permanen atau menu Kredit. Contoh Godot dan Unity milik paket seni merupakan materi impor.

Arah arsitektur dalam desain memisahkan koordinat dunia, gerak dan hitbox dari proyeksi kamera. Simpul naskah ber-ID stabil menyimpan syarat, cabang dan efek. Perubahan permanen diterapkan sekali dan dapat dipulihkan bersama checkpoint. Pemilihan engine dan modul produksi masih terbuka.

Baseline demo diuji dari file lokal pada Chromium 159.0.8154.6 offline. Di 1366 × 768 dan 390 × 844, kedua respons Lilith mencapai tujuan 23 pasang sepatu. Nama pembicara tetap tersembunyi sebelum pintu dibuka, panah dan Enter memilih respons, H membuka riwayat cabang, Esc menutupnya, dan ulang adegan membersihkan riwayat. Pada layar sempit dengan teks besar, kedua pilihan tersusun vertikal dan utuh. Bukti lokal ada di `audit-local/dialog-1366.png` dan `audit-local/dialog-390.png`.

## Melanjutkan sesi

Baca [papan kerja](TASK_BOARD.md), [keputusan](DECISIONS.md) dan [kendala terbuka](KNOWN_ISSUES.md). Cocokkan branch dengan GitHub, lalu cek keberadaan `ASSETS/` di root. Checkout baru memerlukan koleksi lokal pengguna untuk pekerjaan visual. Ejaan folder sumber adalah `ENVIRONTMENT`. Gunakan adegan lonceng Oren, camp pertama dan sel Lilith sebagai pembanding skala, bahan dan komposisi sebelum memproduksi map.
