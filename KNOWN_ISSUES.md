# Kendala dan verifikasi terbuka

| Area | Bukti dan dampak | Cara menutup |
|---|---|---|
| Identitas dan izin paket | Wizard Pack, arcane_mage, GrimForge, ALL ASSETS/hh2 dan Trees cut tidak menyertakan identitas pembuat atau dokumen izin yang ditemukan. README Tideglass merujuk LICENSE.txt yang tidak ditemukan. README CrimsonQueen menunjuk pilihan lisensi pada halaman sumber. | Telusuri sumber asli, simpan bukti per paket dan bahas penggunaan bersyarat sebelum memasukkannya ke game |
| Distribusi dan kredit | File kredit lokal mencatat sumber yang belum lengkap. Beberapa paket membatasi distribusi file lepas. | Pertahankan sumber di workspace lokal, tautkan bukti ke kandidat terpilih, periksa ejaan nama pemilik untuk menu Kredit |
| Gerak lintas karakter | PNG pose Elie dan frame Six Kingdoms menyertakan tubuh, pakaian dan senjata masing-masing | Uji satu pasangan dengan kulit tokoh sasaran, arah sama, pijakan tetap dan transisi idle/jalan. Lengkapi pose bila perlu |
| Perspektif dan gaya | Lantai dan tungku 0.2.0 masih prototipe. Atlas lokal lama bisa menampilkan pedang. Efek milik pemain belum ada di checkout | Uji 8 arah, tangan, kontak, perisai dan keterbacaan panel dengan aset lokal sebelum persetujuan visual |
| Cakupan QA lama 0.1.5 | P00 berjalan sampai akhir camp. Lari memakai siklus jalan dengan ritme dan panjang langkah berbeda. Aether dapat menutupi Oren sebentar saat lewat tepat di depannya. Klik menuju jarak bicara dan dialog memisahkan keduanya. GPU aktif selama tes adalah Intel UHD. AI party, evakuasi P01 dan combat masih tahap desain | Tambahkan pengujian melalui entry point produksi saat fiturnya ada |

### Verifikasi 0.2.0

Node memeriksa delapan arah pada 30 dan 60 FPS, konversi layar, data dialog dan rute ke api dengan dan tanpa interaksi opsional. Simulasi terpisah dengan Canvas tiruan mencapai akhir prolog. Uji visual Edge, atlas HD lokal dan efek pengguna masih menunggu pemeriksaan. Jalankan `python tools/test_forge.py` untuk merekam jalan dan camp di mesin dengan Edge dan Playwright.
