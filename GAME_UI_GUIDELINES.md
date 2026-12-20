# Antarmuka game dan HUD

Baca [UI_PIXEL.md](UI_PIXEL.md) untuk input, ukuran dan aturan baca. Prioritaskan ruang dunia. Saat menjelajah P00, tampilkan tindakan terdekat di samping objek, beri teks tombol dan kata kerja. Setelah tindakan selesai, hilangkan penanda. Saat membaca, sembunyikan HUD eksplorasi, pertahankan nama dan konteks pilihan.

## Sistem panel

- Pakai bingkai sederhana bertekstur besi yang hanya diberi aksen pada sudut dan fokus. Untuk nine-slice, pertahankan empat sudut, ulangi sisi sesuai grid dan isi pusat dengan warna gelap tenang. Cek lebar terkecil dan teks terpanjang. Jaga teks tajam pada resolusi layar.
- Tampilkan pilihan sebagai jawaban dalam percakapan. Tunjukkan fokus melalui penanda dan perbedaan bentuk. Gunakan teks 20 dan 24 px untuk uji desktop. Kontrol tidak boleh mendorong pembicara keluar layar.
- Riwayat memakai susunan entri kronologis. Kredit mengutamakan nama dan karya sesuai kewajiban paket. Jauhkan debug, tab navigasi website, kartu statistik, tombol promosi dan badge status dari layar permainan.
- Untuk tahap setelah P00, gunakan slot yang terbaca sebagai wadah benda, siluet untuk equipment, halaman buku untuk quest dan garis penghubung untuk skill. Pastikan fokus keyboard tetap jelas. Jangan menambahkan menu yang belum bekerja.

## HUD saat sistemnya ada

Tampilkan hanya resource yang benar-benar berubah. Utamakan keselamatan, arah bahaya dan status cooldown. Saat boss menyerang, pertahankan kontras indikator di atas partikel. Jangan menutup arah keluar atau pilihan dialog. Uji HUD kosong, penuh, layar pendek dan mode minim gerak dengan [QA](VISUAL_QA.md).
