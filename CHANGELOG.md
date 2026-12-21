# Riwayat perubahan

## 0.2.0 · P00 isometrik

Jalan makam dan camp kini memakai bidang dua sumbu, klik dengan pencarian jalur, urutan gambar menurut pijakan dan sihir Q. Naskah memperkenalkan perisai Aria. Pertahankan 0.1.6 sebagai pembanding visual. Uji geometri dengan `node tools/test_iso.cjs`.

## P00 · 0.1.6

- Perbaiki sambungan lutut dan sepatu belakang Aether saat diam menghadap kanan atau kiri. Uji galeri offline di Edge dan perbandingan piksel terhadap 0.1.5 menunjukkan perubahan terbatas pada kaki dalam dua pose tersebut.

## P00 · 0.1.5

- Profil samping kanan dan kiri dari dua atlas pengguna. Galeri langsung menampilkan profil bila aset tersedia. Fase langkah samping mengikuti jarak tempuh. Gerak rambut dan kain mereda sesudah berhenti.
- Oren tetap di tungku ketika Aether mendekat. Klik menuju jarak bicara dari sisi terdekat. Saat dialog, Aether tampil di samping Oren tanpa memindahkan posisi simulasi.
- Uji Edge offline melalui keyboard dan klik dari dua sisi, termasuk mode minim gerak. Koordinat Oren tetap (598, 190). Gerak satu detik pada simulasi 30 dan 60 FPS memberi jarak dan fase yang sama. Bukti lokal di `audit-local/qa-015/`.

## P00 · 0.1.4

- Edisi lokal memakai atlas Aether dan Oren dari pemilik proyek untuk tubuh dan potret. Pose diam memiliki gerak napas, kedipan tampak depan dan anggukan saat berbicara. Oren melangkah untuk memberi ruang. Variasi lari memakai siklus jalan dengan ritme, panjang langkah, kemiringan serong dan angkatan tubuh yang berbeda.
- Galeri di menu utama dan jeda menampilkan dua karakter, empat sudut, tiga mode gerak, jeda dan kontrol per frame. Kiri dan kanan merupakan adaptasi tampak depan. Dunia dan naskah tidak berubah.
- Edge offline lulus dua cabang prolog lokal dan jalur pendek grafis dasar sampai ulang. Uji galeri lulus termasuk layar sempit dan kembali ke dialog. Teramati enam fase untuk tiap arah utara dan selatan. Sampel gerak Intel UHD 5,15 detik mencatat 742 interval, p95 7,1 ms tanpa interval di atas 33,3 ms. Bukti lokal di `audit-local/qa-014/`.

## P00 · 0.1.3

- Game offline dengan dialog revisi 0.1.1, eksplorasi, dua respons Aria, interaksi camp, jeda, kredit dan ulang.
- Aether dan Oren memakai sumber wajah bersama antara dunia dan panel. Rangka kaki, mantel dan zirah Aether dikomposisi ulang. Tambah cahaya, bayangan, debu, kabut dan gerak di tungku.
- Uji Edge offline berhasil pada 1366 × 768 dan 390 × 844 (teks besar). Jalur dengan semua objek opsional dan jalur pendek masing-masing mencapai penutup. Edisi grafis dasar juga lulus jalur pendek. Nol error konsol pada tiga perjalanan. Pengujian gerak di Intel UHD mencatat 743 interval selama 5,17 detik, median 6,9 ms dan p95 7,1 ms, nol interval melampaui 33,3 ms. Screenshot dan data ukur lokal berada di `audit-local/qa-p00/`.

## P00 · Revisi naratif 0.1.1

- Tambah pembuka Aether, tugas mengambil lonceng, asal daftar, penghapusan oleh gereja, catatan ibu dan alasan mengejar pergantian jaga. Dua pilihan panggilan Aria mendapat jawaban masing-masing.
- [Naskah](DIALOG.md#p00) dan [data adegan](dialog/P00.id.json) diselaraskan. Build yang diuji merupakan salinan lokal dari game v0.1 yang belum dilacak Git. Aset dan paket permainan tidak diunggah.
- Dua jalur berhasil pada pengujian Edge dengan langkah frame simulasi. Pemahaman dan ritme tetap perlu masukan pemain.

## Persiapan build P00 · 20 Desember 2026

- Tambah tujuh skill lokal, panduan UI, seni, efek, pengujian dan pemilihan tools. Lihat [indeks](INDEKS.md#persiapan-produksi-p00).
- Tutup batas tahap inisialisasi dan tetapkan lingkup prototipe yang bisa dimainkan. Belum ada perubahan runtime.

## Inisialisasi praproduksi · 20 Desember 2026

- Integrasi aturan lintas sesi, pemilihan kelima skill, batas keputusan, kredit dan standar review di [AGENTS.md](AGENTS.md).
- Tambah [peta proyek](PROJECT_CONTEXT.md), keputusan, papan kerja, kendala dan pelajaran agar sesi berikutnya dapat melanjutkan dari bukti yang sama.
- Inventarisasi seluruh koleksi lokal dan inspeksi sampel visual. Rangkuman per paket dan cara mengulang audit ada di [ASSET_PROGRESS.md](ASSET_PROGRESS.md).
- Verifikasi demo P01 yang sudah ada melalui dua pilihan pada dua ukuran layar. Hasil tersimpan di [konteks proyek](PROJECT_CONTEXT.md).
