# Bukti uji permainan

1. Catat build, viewport, runtime, perangkat uji dan cara menjalankan. Jalankan build sebenarnya dari awal. Gunakan alat yang tersedia di [matriks](TOOL_USAGE_MATRIX.md).
2. Pada 1366 × 768, uji perjalanan ke Oren, collision, pembalikan lempeng, kedua panggilan Aria, manuskrip, camp, api padam dan ulang. Jalankan satu kali dengan semua interaksi opsional dan satu lagi tanpa interaksi opsional. Uji dialog pada lebar sempit, misalnya 390 × 844, dengan teks besar.
3. Tahan Enter, pindah pilihan, buka H dan tutup Esc. Pastikan riwayat mencerminkan cabang yang dipilih, gerak tidak bocor saat dialog, nama tidak terungkap dini dan ulang menghapus state. Periksa kredit dan jalankan tanpa koneksi internet, tetap izinkan loopback bila dipakai.
4. Ambil dan buka screenshot tungku, dialog dan camp. Catat satu temuan spesifik per tampilan sesuai [patokan](VISUAL_BENCHMARK.md). Inspeksi DOM saja tidak membuktikan kualitas canvas. Uji ulang masalah yang diperbaiki.
5. Ukur waktu frame selama gerak di dekat api pada tab aktif. Catat durasi sampel, median, p95 dan persentase di atas 33,3 ms bila bisa diukur. Target minimal 30 FPS pada i5-10300H, GTX 1650 dan RAM 16 GB perlu uji perangkat tersebut. Hasil browser headless atau dialog statis tidak membuktikan performa game penuh.
6. Saat fitur tambahan tersedia, perluas pengujian ke pan isometrik, sasaran di belakang objek, collision party, serangan ramai dan reduced motion. Jangan menahan P00 karena sistem masa depan belum hadir.

Format singkat per masalah: langkah reproduksi, harapan, hasil aktual, bukti lokal, perbaikan, hasil uji ulang. Pisahkan pengujian yang belum dilakukan dari pengujian yang gagal.
