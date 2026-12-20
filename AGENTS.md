# Bekerja di gemm

Proyek mandiri Seven Sins — The Requiem of Heaven. Setiap sesi baru mulai dari [konteks proyek](PROJECT_CONTEXT.md), periksa [status pekerjaan](TASK_BOARD.md) dan perubahan terakhir di Git, lalu buka [indeks desain](INDEKS.md) dan sumber yang memiliki aturan terkait. Gunakan bahasa Indonesia untuk laporan dan naskah. Jangan mencampur materi dari proyek game lama.

## Panduan per tugas

Saat tugas menyentuh aset atau visual, baca SKILL.md yang sesuai dari daftar ini sebelum mengubah berkas. Pilih yang relevan saja. Untuk perubahan visual yang bisa dijalankan, lanjutkan dengan uji visual. Untuk tugas dokumentasi saja cukup validasi dokumen dan tautannya.

- [$seven-sins-art-direction](.agents/skills/seven-sins-art-direction/SKILL.md) — Pilih arah visual Seven Sins, bandingkan gaya paket pixel art, perspektif kamera, skala sprite, palet dan keterbacaan UI sebelum produksi.
- [$seven-sins-asset-curation](.agents/skills/seven-sins-asset-curation/SKILL.md) — Audit ZIP CHARACTER, ENVIRONTMENT atau ENVIRONMENT dan VISUAL, identifikasi sprite serta lisensi, pilih aset, petakan 27 tokoh dan buat katalog preview Seven Sins.
- [$seven-sins-environment-design](.agents/skills/seven-sins-environment-design/SKILL.md) — Susun tilemap, interior, jalur, collision, camp, arena dan pencahayaan lingkungan Seven Sins dengan aset yang tersedia. Gunakan untuk review peta dan integrasi Tiled atau Phaser.
- [$seven-sins-animation-review](.agents/skills/seven-sins-animation-review/SKILL.md) — Periksa sprite sheet dan animasi Seven Sins untuk frame bergeser, kaki meluncur, ukuran berubah, timing serangan, arah gerak, efek dan transparansi.
- [$seven-sins-visual-quality](.agents/skills/seven-sins-visual-quality/SKILL.md) — Uji hasil render aktual game browser Seven Sins, screenshot, HUD, dialog, aksesibilitas, keterbacaan arena, performa, respons input dan regresi visual.

- [$seven-sins-game-ui-design](.agents/skills/seven-sins-game-ui-design/SKILL.md) — Rancang dan uji panel dialog, pilihan, jurnal, inventory, equipment atau menu Kredit Seven Sins.
- [$seven-sins-hud-design](.agents/skills/seven-sins-hud-design/SKILL.md) — Tata petunjuk dunia, resource, cooldown, kesehatan boss dan indikator interaksi saat bermain.
- [$seven-sins-procedural-art](.agents/skills/seven-sins-procedural-art/SKILL.md) — Buat ornamen, tekstur, penanda dan elemen pixel prosedural melalui kode lokal yang bisa direproduksi.
- [$seven-sins-vfx-shader](.agents/skills/seven-sins-vfx-shader/SKILL.md) — Tambahkan atau optimalkan cahaya, api, kabut, partikel dan shader sesuai runtime yang sudah dipilih.
- [$seven-sins-game-feel](.agents/skills/seven-sins-game-feel/SKILL.md) — Tinjau respons gerak, input, kamera, bobot serangan, hitstop dan transisi kontrol setelah interaksi.
- [$seven-sins-asset-generation](.agents/skills/seven-sins-asset-generation/SKILL.md) — Tentukan cara mengisi kekurangan aset game dan jaga bukti asal, lisensi serta kredit hasil produksi.
- [$seven-sins-visual-art-direction-review](.agents/skills/seven-sins-visual-art-direction-review/SKILL.md) — Nilai komposisi artistik render aktual Seven Sins dan tentukan revisi visual yang paling berdampak.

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
| UI dan dialog di layar | Game UI Design, Visual Quality |
| Penanda dan resource | HUD Design |
| Bahan visual yang kurang | Asset Generation, lalu Procedural Art bila perlu |
| Efek atau respons kontrol | VFX Shader atau Game Feel sesuai tugas |
| Tinjauan komposisi aktual | Visual Art Direction Review |

Gabungkan kebutuhan lintas bidang. Gunakan referensi eksternal bila diperlukan setelah menilai relevansi, keamanan dan kompatibilitasnya. Untuk teknik atau kesalahan yang terulang, catat temuan terverifikasi di [pelajaran proyek](LESSONS_LEARNED.md). Periksa dulu skill yang sudah ada sebelum memperbarui atau membuat skill lokal. Jaga standar kualitas dan pisahkan dugaan dari bukti.

## Produksi seni, kamera dan dialog

- Mulai dari koleksi lokal `ASSETS/`, termasuk `ENVIRONTMENT` dan `ITEMS`. Pertahankan sumber utuh. Aset buatan sendiri boleh mengisi kebutuhan yang belum terpenuhi bila selaras dengan cerita, latar, skala dan arah seni. Ikuti aturan AI dan distribusi di atas.
- Saat memakai gerak karakter lain, pertahankan ciri tokoh sasaran. Periksa dukungan arah, siluet, titik pijak, ritme dan hak modifikasi. Uji transisi idle, walk dan run serta fase kontak saat menyerang. Rekam bagian yang bisa dipakai ulang dan penyesuaian yang diperlukan.
- Gunakan aset asli saat tersedia. Bentuk geometris sementara hanya untuk pengujian. Nilai komposisi, ukuran piksel, harmoni warna, kedalaman suasana, cahaya dinamis, penempatan alami, respons kontrol dan umpan balik. Buat jejak kehidupan warga serta konsekuensi pilihan terlihat di lingkungan.
- Pisahkan kamera dari koordinat dunia, gerak, collision, combat dan status dialog. Uji sudut sesuai kemampuan aset dan kebutuhan adegan. Pertahankan keterbacaan tokoh, ancaman, panel dan fokus pilihan saat kamera berpindah.
- Visualisasikan setiap percakapan melalui tokoh atau penanda sumber suara, nama pembicara, teks dan aksi adegan sesuai [UI_PIXEL.md](UI_PIXEL.md). Sediakan menu Kredit dengan semua pemilik aset yang digunakan. Mulai dari bagian pemain di `ASSETS/CREDITS_GAME.md`, cocokkan dengan paket asal dan lengkapi nama yang belum diketahui. Catatan internal tetap di dokumentasi.

## Urutan produksi dan ingatan proyek

Inisialisasi dan inventaris awal sudah selesai. Saat diminta mulai membangun, gunakan [build P00](BUILD_P00.md). Ambil sampel terarah dari manifest. Kurasi lengkap 27 peran dan katalog global bisa dilanjutkan terpisah. Jangan ulang setup atau audit penuh tanpa kebutuhan. Pilih skill sesuai perubahan yang dikerjakan, baca panduan terkait saja dan pakai kembali bukti yang sudah ada. [Matriks alat](TOOL_USAGE_MATRIX.md) dan [lingkungan](DEVELOPMENT_ENVIRONMENT.md) memisahkan instalasi dari pemakaian. Untuk P00 gunakan prototipe lokal browser tanpa menetapkan engine produksi atau kamera utama. Lanjutkan evaluasi P01 setelah sasaran P00 tercapai.

[PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) memuat peta sumber dan kondisi lintas sesi. Simpan keputusan beserta alasan dan dampaknya di [DECISIONS.md](DECISIONS.md), perubahan bermakna di [CHANGELOG.md](CHANGELOG.md), status di [TASK_BOARD.md](TASK_BOARD.md), kendala terbuka di [KNOWN_ISSUES.md](KNOWN_ISSUES.md), pelajaran teruji di [LESSONS_LEARNED.md](LESSONS_LEARNED.md) dan cakupan kurasi di [ASSET_PROGRESS.md](ASSET_PROGRESS.md). Perbarui hanya catatan yang relevan agar satu fakta punya satu sumber utama di repo.

## Dialog untuk pemain baru

- Uji dari pengetahuan pemain pada saat baris muncul. Pastikan adegan wajib menjelaskan siapa yang bicara, tujuan langsung, benda yang disentuh, penyebab tindakan dan alasan untuk lanjut. Jangan bergantung pada arahan miring, catatan penulis atau surat yang bisa dilewati.
- Gunakan nama benda dan pelaku sebelum kata ganti. Sisakan misteri pada jawaban besar yang memang belum diketahui tokoh. Jika seseorang memberi perintah, jelaskan otoritas dan kepentingannya sejauh diketahui pembicara.
- Baca percakapan keras-keras. Sesuaikan sapaan, panjang kalimat, jeda dan humor dengan hubungan serta pekerjaan tokoh. Biarkan mereka bertanya, memotong atau salah paham dengan wajar. Hindari kalimat yang terdengar seperti slogan atau rangkuman ensiklopedia.
- Selaraskan naskah dan data runtime. Uji satu jalur tanpa interaksi opsional. Untuk P00 pakai [data 0.1.1](dialog/P00.id.json). Mulai dengan intro otomatis. Sisipkan semua node dalam array reply pilihan, bukan hanya satu. Pertahankan efek suara, riwayat dan tujuan. Jangan mengandalkan pembacaan JSON melalui fetch dari file lokal, kemas datanya bersama JS saat build.
