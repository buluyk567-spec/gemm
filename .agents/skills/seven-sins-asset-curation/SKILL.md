---
name: seven-sins-asset-curation
description: "Audit ZIP CHARACTER, ENVIRONTMENT atau ENVIRONMENT dan VISUAL, identifikasi sprite serta lisensi, pilih aset, petakan 27 tokoh dan buat katalog preview Seven Sins."
---

# Kurasi aset

1. Temukan koleksi yang diberikan di workspace. Jika belum ada, laporkan lokasi yang diperiksa dan pekerjaan yang masih memungkinkan. Baca ENSIKLOPEDIA_KARAKTER.md dan MEKANIK.md untuk target peran.
2. Catat isi ZIP termasuk subfolder dan arsip bersarang. Ekstrak ke area kerja terpisah. Tolak jalur yang keluar dari tujuan, tautan tak aman dan ekspansi yang melampaui ruang tersedia. Jangan menjalankan program dari paket. Pertahankan file asli, struktur relatif dan pasangan gambar dengan metadata.
3. Inventarisasi sumber, jalur relatif, hash untuk duplikat, format, ukuran gambar, alpha, ukuran frame, jarak, arah, jumlah frame dan sumber buktinya. Tulis null untuk data tak diketahui. Dahulukan metadata kemudian cocokkan lewat contact sheet berlabel dan animasi. Hitung terpisah file ditemukan, dibaca, diperiksa visual, duplikat dan gagal.
4. Untuk karakter, bobot nilai dari 100 adalah gaya 20, perspektif 20, animasi 20, tema 15, kualitas 10, integrasi 10 dan performa 5. Jika bukti kurang, beri status UNVERIFIED. Untuk map, ganti animasi dengan kelengkapan sambungan. Untuk UI, ganti dengan keterbacaan. Nilai perspektif dan status secara terpisah untuk side view, third person dan top-down. Catat tampilan yang didukung beserta buktinya. Simpan kandidat yang cocok untuk satu sudut walau gagal pada sudut lain. Jika memilih kandidat per peran, buat pilihan per mode kamera.
5. Catat PRIMARY, ALTERNATIVE, CONDITIONAL, UNUSED, INCOMPATIBLE atau UNVERIFIED. Pilih maksimal satu utama dan dua cadangan per peran jika cocok. Pisahkan kelayakan teknis dari izin penggunaan, modifikasi dan distribusi. Simpan bukti lisensi, kreator dan atribusi. Jangan commit koleksi mentah atau materi dengan izin distribusi yang belum jelas.
6. Saat diminta audit lengkap, hasilkan ASSET_MANIFEST.json, ASSET_CATALOG.md, CHARACTER_MAPPING.md, ENVIRONMENT_MAPPING.md, VISUAL_MAPPING.md, ASSET_LICENSES.md, ASSET_REQUIREMENTS.md dan ASSET_REVIEW.md. Gunakan satu ID stabil per aset. Bila bertahap, simpan ASSET_PROGRESS.md berisi hitungan, hambatan dan posisi lanjut.
7. Untuk preview, muat gambar secara bertahap. Sediakan filter, zoom bulat, pembanding dan ekspor pilihan lokal. Tampilkan aset yang gagal dibaca secara eksplisit. Cek pilihan tetap tersimpan ketika halaman dibuka kembali.

## Bacaan opsional

- [gamedev-skills/awesome-gamedev-agent-skills · create-game-assets](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/47ad654288b1dfa9056d8109af64e0e337e9e4d9/skills/disciplines/create-game-assets/SKILL.md)
- [dorinemae/AbsolutelySkilled · pixel-art-sprites](https://github.com/dorinemae/AbsolutelySkilled/blob/101f551383279e64ff22865b9fddb53521f729e5/skills/pixel-art-sprites/SKILL.md)
- [halantown/skills · pixel-art-sprite](https://github.com/halantown/skills/blob/9dfbb14196a9e90f5334720bb6b510bd8993f946/pixel-art-sprite/SKILL.md)
