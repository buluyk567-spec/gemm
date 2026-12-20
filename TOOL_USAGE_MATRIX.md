# Memilih alat dan membuktikan pemakaian

Gunakan satu jalur yang memenuhi kebutuhan. Ketersediaan dicatat di [lingkungan](DEVELOPMENT_ENVIRONMENT.md). Saat melaporkan hasil, bedakan TERDETEKSI, TERUJI untuk operasi tertentu, DIPAKAI pada build, DILEWATI dan GAGAL. Cantumkan tugas, keluaran dan cara memeriksanya. Cukup sebutkan alat yang dipakai atau menghambat.

| Kebutuhan | Pilihan awal | Bukti yang dicatat | Alternatif |
|---|---|---|---|
| Seleksi | Manifest terdahulu, Python dan Pillow | ID sumber, crop, pijakan atau lembar pembanding yang dibuka | Sharp |
| Palet | NumPy jika perlu analisis banyak warna | Sampel koordinat dan warna setelah piksel transparan disisihkan | Pillow |
| Adaptasi raster | Sharp untuk batch Node, ImageMagick untuk konversi format khusus | Dimensi, alpha, perbandingan tampilan pada skala game | Pillow |
| Gerak | Runtime untuk klip aktual, FFmpeg bila butuh video perbandingan | Urutan frame, durasi dan lokasi rekaman | Urutan gambar berlabel waktu |
| Peta | Data ruang sederhana untuk P00. Tiled bila memang tersedia peta berlapis | Jalur main dan uji collision | Data lokal buatan proyek |
| Browser | Node bila perlu server. Playwright MCP bila terhubung | Aksi, hasil, screenshot yang benar-benar dilihat dan viewport | Browser lokal dan metode uji setara |
| Uji engine | Godot bila eksperimen engine diminta | Proyek, perintah, hasil render dan biaya integrasi | Pertahankan build browser |
| Perubahan | Git | Diff terbatas, status kerja dan hasil tes | Jangan menimpa perubahan pengguna |

Tidak perlu instalasi tambahan untuk memulai P00. Evaluasi editor sprite hanya jika perlu perbaikan per frame, Blender jika prototipe membutuhkan geometri tiga dimensi, atau editor material jika efek runtime tidak mencukupi. Catat hambatan aktual lebih dulu.
