# SEVEN SINS — The Requiem of Heaven

**Build P00 v0.2.0** dapat dimainkan offline lewat [START_GAME.bat](START_GAME.bat) atau [game/index.html](game/index.html). Lihat [cara menjalankan dan membuat edisi lokal](README.md). Naskah [P00.id.json](dialog/P00.id.json) memperbarui intro 0.1.1 dengan perisai Aria. Prolog mencakup pembuka otomatis, Oren, lempeng, dua panggilan Aria, manuskrip dan camp sampai api padam.

Fokus pada [P00 isometrik dan Aether penyihir](ISOMETRI_DAN_SIHIR.md). Buka **Galeri karakter** edisi lokal untuk menilai empat atlas HD, lalu uji juga dalam dialog dan eksplorasi. `game/src/character-hd.js` dipakai bersama galeri dan dunia. Gerak kain dan rambut berada di `game/src/cloth.js`. Oren tetap di tungku saat didekati. Tanpa atlas, jalur grafis sebelumnya tetap tersedia.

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

Canvas 2D menggambar dunia. Modul game/src memisahkan data percakapan, quest, gerak, proyeksi kamera, aktor, efek, audio dan UI. DOM menangani pilihan, riwayat dan fokus. Progres disimpan selama sesi. Saat dialog di tungku, kamera bergeser tanpa memindah koordinat collision. P01 masih berupa demo terpisah.

Baseline demo diuji dari file lokal pada Chromium 159.0.8154.6 offline. Di 1366 × 768 dan 390 × 844, kedua respons Lilith mencapai tujuan 23 pasang sepatu. Nama pembicara tetap tersembunyi sebelum pintu dibuka, panah dan Enter memilih respons, H membuka riwayat cabang, Esc menutupnya, dan ulang adegan membersihkan riwayat. Pada layar sempit dengan teks besar, kedua pilihan tersusun vertikal dan utuh. Bukti lokal ada di `audit-local/dialog-1366.png` dan `audit-local/dialog-390.png`.

## Melanjutkan sesi

Baca [papan kerja](TASK_BOARD.md), [keputusan](DECISIONS.md) dan [kendala terbuka](KNOWN_ISSUES.md). Cocokkan branch dengan GitHub, lalu cek keberadaan `ASSETS/` di root. Checkout baru memerlukan koleksi lokal pengguna untuk pekerjaan visual. Ejaan folder sumber adalah `ENVIRONTMENT`. Gunakan adegan lonceng Oren, camp pertama dan sel Lilith sebagai pembanding skala, bahan dan komposisi sebelum memproduksi map.
