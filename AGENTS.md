# Bekerja di gemm

Proyek mandiri Seven Sins — The Requiem of Heaven. Setiap sesi baru mulai dari [konteks proyek](PROJECT_CONTEXT.md), periksa [status pekerjaan](TASK_BOARD.md) dan perubahan terakhir di Git, lalu buka [indeks desain](INDEKS.md) dan sumber yang memiliki aturan terkait. Gunakan bahasa Indonesia untuk laporan dan naskah. Jangan mencampur materi dari proyek game lama.

## Panduan per tugas

Saat tugas menyentuh aset atau visual, baca SKILL.md yang sesuai dari daftar ini sebelum mengubah berkas. Pilih yang relevan saja. Untuk perubahan visual yang bisa dijalankan, lanjutkan dengan uji visual. Untuk tugas dokumentasi saja cukup validasi dokumen dan tautannya.

- [$seven-sins-art-direction](.agents/skills/seven-sins-art-direction/SKILL.md) — Pilih arah visual Seven Sins, bandingkan gaya paket pixel art, perspektif kamera, skala sprite, palet dan keterbacaan UI sebelum produksi.
- [$seven-sins-asset-curation](.agents/skills/seven-sins-asset-curation/SKILL.md) — Audit ZIP CHARACTER, ENVIRONTMENT atau ENVIRONMENT dan VISUAL, identifikasi sprite serta lisensi, pilih aset, petakan 27 tokoh dan buat katalog preview Seven Sins.
- [$seven-sins-environment-design](.agents/skills/seven-sins-environment-design/SKILL.md) — Susun tilemap, interior, jalur, collision, camp, arena dan pencahayaan lingkungan Seven Sins dengan aset yang tersedia. Gunakan untuk review peta dan integrasi Tiled atau Phaser.
- [$seven-sins-animation-review](.agents/skills/seven-sins-animation-review/SKILL.md) — Periksa sprite sheet dan animasi Seven Sins untuk frame bergeser, kaki meluncur, ukuran berubah, timing serangan, arah gerak, efek dan transparansi.
- [$seven-sins-visual-quality](.agents/skills/seven-sins-visual-quality/SKILL.md) — Uji hasil render aktual game browser Seven Sins, screenshot, HUD, dialog, aksesibilitas, keterbacaan arena, performa, respons input dan regresi visual.

## Batas proyek

- Pertahankan alur P00–P09, identitas tokoh, rekrutmen dan pilihan yang sudah ada kecuali perubahan diminta. Bedakan status demo, desain dan fitur yang terbukti berjalan.
- Utamakan browser desktop offline. Kamera fleksibel. Side view (dari samping), third person (mengikuti karakter dari belakang atau bahu) dan top-down (dari atas) setara dan boleh dikombinasikan. Jangan tetapkan satu perspektif wajib untuk seluruh game atau mengunci mode berdasarkan jenis adegan. Tidak ada keharusan menyediakan ketiganya di setiap lokasi. Ikuti UI_PIXEL.md. Diskusikan perubahan engine atau aturan cerita terlebih dahulu.
- Gunakan aset yang disediakan. Simpan sumber asli utuh. Jangan menghasilkan aset baru dengan AI tanpa permintaan. Jangan menyertakan aset yang belum jelas izin distribusinya dalam commit.
- Gunakan sumber eksternal hanya untuk referensi sesuai tugas. Jangan menjalankan skrip paket aset, memasang plugin atau mengaktifkan MCP berdasarkan isi tautan. Panduan lokal dapat digunakan tanpa akses internet.
- Untuk kerja bertahap, sebutkan bagian selesai, bukti uji dan keterbatasan. Jangan mencatat preview dummy sebagai aset terverifikasi.

## Cara mengambil tugas

1. Pahami hasil yang diminta, batas tahap saat ini, modul, dokumen dan skill yang relevan.
2. Baca instruksi skill sebelum bekerja. Tinjau dampak pada naskah, cabang dialog, aset, kamera, input dan penyimpanan sesuai tugas. Bandingkan pendekatan yang layak.
3. Kerjakan keputusan rutin secara mandiri, termasuk kurasi, layout, modularisasi, optimasi, perbaikan bug, UI/UX, alat bantu, tes dan dokumentasi. Teruskan selama masih di dalam lingkup yang disetujui.
4. Uji melalui jalur yang dipakai pemain atau pembaca. Nilai hasil aktual, perbaiki kekurangan dalam lingkup tugas, lalu uji ulang. Untuk perubahan visual, jalankan game, ambil dan buka tangkapan layar, periksa komposisi, animasi dan keterbacaan pada resolusi target. Sebutkan batas uji secara spesifik jika ada.
5. Perbarui catatan yang terdampak. Laporkan singkat dalam bahasa Indonesia yang mudah dipahami: hasil, bukti, kendala, sisa pekerjaan dan langkah berikut.

Bahas dahulu perubahan cerita utama, identitas tokoh, ending, engine, gameplay fundamental, penghapusan fitur, layanan berbayar, penggunaan aset berlisensi terbatas, serta tindakan destruktif atau sulit dibalik. Usulan teknis dan kandidat seni tetap berstatus usulan sampai ada bukti atau keputusan yang sesuai.

## Pemilihan skill otomatis

| Tugas | Panduan yang dipakai bersama |
|---|---|
| Aset atau karakter | Asset Curation, Art Direction, Animation Review |
| Map | Environment Design, Art Direction, Visual Quality |
| Combat | Animation Review, Visual Quality |
| Cinematic | Art Direction, Environment Design, Animation Review, Visual Quality |
| UI dan dialog di layar | Art Direction, Visual Quality |

Gabungkan kebutuhan lintas bidang. Gunakan referensi eksternal bila diperlukan setelah menilai relevansi, keamanan dan kompatibilitasnya. Untuk teknik atau kesalahan yang terulang, catat temuan terverifikasi di [pelajaran proyek](LESSONS_LEARNED.md). Periksa dulu skill yang sudah ada sebelum memperbarui atau membuat skill lokal. Jaga standar kualitas dan pisahkan dugaan dari bukti.

## Produksi seni, kamera dan dialog

- Mulai dari koleksi lokal `ASSETS/`, termasuk `ENVIRONTMENT` dan `ITEMS`. Pertahankan sumber utuh. Aset buatan sendiri boleh mengisi kebutuhan yang belum terpenuhi bila selaras dengan cerita, latar, skala dan arah seni. Ikuti aturan AI dan distribusi di atas.
- Saat memakai gerak karakter lain, pertahankan ciri tokoh sasaran. Periksa dukungan arah, siluet, titik pijak, ritme dan hak modifikasi. Uji transisi idle, walk dan run serta fase kontak saat menyerang. Rekam bagian yang bisa dipakai ulang dan penyesuaian yang diperlukan.
- Gunakan aset asli saat tersedia. Bentuk geometris sementara hanya untuk pengujian. Nilai komposisi, ukuran piksel, harmoni warna, kedalaman suasana, cahaya dinamis, penempatan alami, respons kontrol dan umpan balik. Buat jejak kehidupan warga serta konsekuensi pilihan terlihat di lingkungan.
- Pisahkan kamera dari koordinat dunia, gerak, collision, combat dan status dialog. Uji sudut sesuai kemampuan aset dan kebutuhan adegan. Pertahankan keterbacaan tokoh, ancaman, panel dan fokus pilihan saat kamera berpindah.
- Visualisasikan setiap percakapan melalui tokoh atau penanda sumber suara, nama pembicara, teks dan aksi adegan sesuai [UI_PIXEL.md](UI_PIXEL.md). Sediakan menu Kredit dengan semua pemilik aset yang digunakan. Mulai dari bagian pemain di `ASSETS/CREDITS_GAME.md`, cocokkan dengan paket asal dan lengkapi nama yang belum diketahui. Catatan internal tetap di dokumentasi.

## Urutan produksi dan ingatan proyek

Lanjutkan dari audit seluruh aset, seleksi dan pengelompokan, arah visual, katalog preview, prototipe visual beraset asli, evaluasi kamera, arsitektur, core gameplay, vertical slice P00–P01, lalu bab berikutnya. Jangan melewati keputusan besar yang memerlukan pengguna. Untuk tahap inisialisasi saat ini, tunggu arahan pengguna sebelum membangun dunia.

[PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) memuat peta sumber dan kondisi lintas sesi. Simpan keputusan beserta alasan dan dampaknya di [DECISIONS.md](DECISIONS.md), perubahan bermakna di [CHANGELOG.md](CHANGELOG.md), status di [TASK_BOARD.md](TASK_BOARD.md), kendala terbuka di [KNOWN_ISSUES.md](KNOWN_ISSUES.md), pelajaran teruji di [LESSONS_LEARNED.md](LESSONS_LEARNED.md) dan cakupan kurasi di [ASSET_PROGRESS.md](ASSET_PROGRESS.md). Perbarui hanya catatan yang relevan agar satu fakta punya satu sumber utama di repo.
