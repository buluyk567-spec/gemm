---
name: seven-sins-visual-quality
description: "Uji hasil render aktual game browser Seven Sins, screenshot, HUD, dialog, aksesibilitas, keterbacaan arena, performa, respons input dan regresi visual."
---

# Uji visual dan permainan

Identifikasi implementasi yang benar-benar dapat dijalankan. SEL_TUJUH.html hanya meliputi percakapan dan perubahan tujuan P01. Uji fitur lain ketika sudah ada.

1. Jalankan versi lokal dan catat browser, viewport, skala, input dan kondisi awal. Ambil screenshot pada titik yang sama sebelum dan sesudah perubahan bila tersedia. Buka hasilnya dan periksa secara visual. Bedakan hasil inspeksi gambar, pengukuran layout dan tinjauan kode.
2. Uji pada 1366 × 768 dan satu lebar sempit. Periksa pembesaran teks, panel bawah, nama panjang, fokus keyboard, klik, riwayat dan penutupan dengan Esc. Tahan Enter agar tidak melewati pilihan. Periksa gambar pecah, celah tile, teks terpotong dan area aksi tertutup.
3. Untuk P01 coba kedua jawaban Lilith dari awal. Pastikan identitas tersembunyi sampai pintu dibuka, riwayat hanya memuat jalur terpilih dan tujuan akhir menyebut 23 pasang sepatu. Ulangi adegan dan cek riwayat lama dibersihkan.
4. Untuk runtime lengkap cek P03 melewati semua objek, P05 tiga nasib Raven, P07 camp dan P08 sandi tanpa audio. Bandingkan siluet karakter dengan lantai dan tanda serangan saat efek paling ramai. Periksa input yang kembali aktif sesudah panel ditutup.
5. Ukur frame time saat bergerak dan bertarung, bukan dari layar dialog diam. Untuk target 30 FPS, periksa lonjakan di atas sekitar 33,3 ms. Nyatakan perangkat uji sebenarnya. Jika perangkat target tidak tersedia, tandai performa target belum terverifikasi.
6. Laporkan langkah reproduksi, harapan, hasil aktual, screenshot jika ada, tingkat dampak dan hasil uji ulang. Bila hanya bisa membaca kode, jangan menyatakan tampilan lulus.

Uji dua arah setiap transisi kamera yang sudah tersedia, termasuk saat bergerak, mengunci target dan membuka dialog. Laporkan sudut yang belum didukung secara terpisah.

## Bacaan opsional

- [openai/plugins · game-playtest](https://github.com/openai/plugins/blob/9eb71b6f05d57134d5f7ec35875f9e6bf0338eb4/plugins/game-studio/skills/game-playtest/SKILL.md)
- [openai/plugins · web-game-foundations](https://github.com/openai/plugins/blob/9eb71b6f05d57134d5f7ec35875f9e6bf0338eb4/plugins/game-studio/skills/web-game-foundations/SKILL.md)
