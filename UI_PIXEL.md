# Antarmuka dan penyutradaraan pixel

[Indeks](INDEKS.md) · [Naskah](DIALOG.md) · [Mekanik](MEKANIK.md) · [Coba sel tujuh](SEL_TUJUH.html)

**Draf 04.** Aturan produksi untuk RPG aksi pixel offline. Demo mandiri hanya memeragakan pertemuan P01. Buka file HTML yang sudah diunduh di browser. Seluruh gambar dalam demo dibuat dari bentuk pixel sederhana. Tidak perlu memasang font, mengunduh paket aset, atau menyalakan server.

## Kamera per konteks

Kamera fleksibel. Side view (dari samping), third person (mengikuti karakter dari belakang atau bahu) dan top-down (dari atas) setara dan boleh dikombinasikan. Jangan tetapkan satu perspektif wajib untuk seluruh game atau mengunci mode berdasarkan jenis adegan. Tidak ada keharusan menyediakan ketiganya di setiap lokasi.

- Simpan pengaturan tampilan terpisah dari logika dunia. Sebuah area dapat memakai beberapa sudut. Penentuan pemicu melalui pemain, kejadian, atau kombinasi keduanya masih terbuka. Demo sel tujuh hanya contoh komposisi.
- Side view perlu siluet profil yang jelas. Third person perlu tampilan belakang, penanganan halangan kamera dan kedalaman yang meyakinkan. Top-down perlu jejak pijakan serta arah hadap yang terbaca. Catat kekurangan per mode. Sprite profil saja belum membuktikan dukungan kamera bebas.
- Saat berpindah sudut, pertahankan posisi dunia, target, status serangan, progres dialog dan fokus pilihan. Petakan kembali input relatif terhadap kamera tanpa membalik gerak yang sedang ditahan. Periksa pintu, ancaman di luar layar, objek yang menutup karakter, serta posisi label.
- Untuk adegan berulang seperti camp P00 dan P07, kesamaan komposisi bisa dibangun lewat posisi panci, api dan tokoh tanpa mengunci sudut pandang.

## Dua lapisan layar

- **Dunia.** Untuk sampel berbasis ubin, coba 320 × 180 piksel logis dengan ubin 16 piksel, skala bulat dan nearest-neighbor. Ukuran, arah gerak dan proyeksi disesuaikan dengan aset tiap tampilan.
- **Antarmuka.** Gambar teks pada resolusi layar. Untuk desktop mulai di 20 px, opsi besar 24 px, jarak baris 1,5. Kepala panel menampilkan pembicara. Sisakan warna emas untuk fokus dan interaksi. Nama, tanda dan bentuk harus tetap terbaca tanpa membedakan warna. Potret opsional. Pemain boleh memakai sprite bebas tanpa ekspresi wajah khusus.
- **Komposisi.** Saat dialog utama, redupkan HUD, geser kamera agar pembicara berada di atas panel bawah. Jika ruang vertikal sempit, pakai susunan seperti demo dengan panggung terpisah di atas teks. Di camp cukup tampilkan orang yang sedang bicara dan satu lawan bicara, tokoh lain tetap bisa menyela dari luar bingkai dengan nama yang jelas.

## Membaca dan memilih

| Keadaan | Tampilan dan input | Keluar |
|---|---|---|
| Jelajah | Satu label tindakan di atas objek terdekat. E atau klik. | Kunci kendali gerak begitu adegan dimulai. |
| Percakapan utama | Jeda musuh, proyektil, status dan cooldown. Munculkan kalimat utuh. Enter atau Lanjut. | Tampilkan halaman berikutnya setelah tombol dilepas. |
| Pilihan | Pertahankan konteks pertanyaan. Panah memilih, Enter menyetujui, klik langsung juga bisa. Jangan pilih opsi pertama otomatis. | Arahkan ke cabang terkait lalu sambungkan ke adegan bersama. |
| Keputusan permanen | Ringkasan akibat yang sudah diketahui, tombol Kembali dan Konfirmasi. Fokus awal Kembali. | Simpan sebelum keputusan. Terapkan akibat sekali saja setelah konfirmasi. |
| Riwayat | H membuka giliran dan jawaban pada jalur yang benar-benar dilalui. Esc menutup. | Kembalikan halaman, fokus, dan jeda sebelumnya. |
| Percakapan sambil berjalan | Satu baris pendek tanpa pilihan. Tunda bila musuh mendekat. | Catat di riwayat. Informasi wajib selalu punya sumber kedua. |
| Pertarungan | Nama teknik, arah ancaman dan penanda pijakan. | Jeda dialog panjang di antara fase saat arena aman. |

**Pemenggalan.** Ukur lebar aktual setelah font dimuat. Target tiga baris untuk panel standar. Bila melebihi ruang, pecah di akhir kalimat, lalu jeda klausa, terakhir batas kata. Pertahankan nama dan tanda lanjutan. Saat ukuran berubah, hitung ulang dari kata pertama yang sedang dibaca. Jangan kecilkan huruf atau potong dengan elipsis. Untuk layar sangat pendek izinkan gulir. Demo menggunakan pemisahan kalimat sederhana untuk cuplikan P01.

**Ritme.** Tidak ada durasi wajib untuk membaca. Pada pengulangan, lewati hanya giliran yang pernah dilihat sampai pilihan, interaksi atau baris baru. Jangan melewati perubahan status. Beri kesempatan menunggu tanpa musik atau input cepat. Tampilkan teks pengganti untuk suara. Jangan menampilkan catatan penulis, identitas rahasia, atau persyaratan ending di riwayat sebelum terungkap.

## Menerjemahkan adegan ke layar

| Bab | Aksi pemain | Cara menyampaikan cerita dengan aset sederhana |
|---|---|---|
| P00 | Balik lempeng, bersihkan nama, panggil Aria. | Sorot potongan teks satu per satu. Tampilkan “Sepuluh” di panel tanpa menunjukkan sumbernya. |
| P01 | Ambil kunci, ketuk sandi, putar kunci saat ada balasan. | Ganti ubin pintu. Nama Suara dari dalam berubah menjadi Lilith saat terbuka. Untuk pelukan, dekatkan dua sprite dan tahan sampai pemain lanjut. |
| P02 | Balik kontrak dan periksa tanggal ulang tahun. | Perbesar dua baris buku di panel dokumen. Ganti satu cap setelah keputusan. |
| P03 | Pilih pintu, cangkir atau mangkuk dalam urutan bebas. | Tiap objek punya status sendiri. Pintu menyediakan aksi Periksa dan Pergi. Petunjuk boss diberikan saat keluar, sekalipun semua objek dilewati. |
| P04 | Tunggu saat salinan menirukan gerakan. | Sisakan jejak pijakan. Saat Aether diam, salinan berhenti dan sosok asli tetap melangkah. |
| P05 | Cocokkan kuitansi, tinggalkan ruangan untuk mendengar pendapat, kembali untuk memutuskan. | Catat pertanyaan yang sudah diajukan. Saat kembali, buka menu pertanyaan tanpa mengulang pengakuan. Sembunyikan slot Raven sesuai keputusan. |
| P06 | Ikuti kunci yang jatuh dan hentikan duel. | Hentikan hitungan serangan sebelum Jo masuk. Setelah duel terakhir, kembalikan kontrol berjalan sampai pemain duduk. |
| P07 | Dengarkan hitungan, lalu pilih kapan lanjut sesudah satu. | Tambahkan penanda suara lain dan nama sumber. Ulangi motif api unggun P00 dengan jumlah mangkuk sesuai rombongan. |
| P08 | Kenali sandi, lindungi pintu, pecahkan segel. | Indikator hitungan per kelompok. Saat Aria bicara, jeda gelombang. Saat keputusan akhir, tampilkan semua yang ikut termasuk cadangan. |
| P09 | Berinteraksi dengan kunci, kursi atau lempeng sesuai jalur. | Gunakan kembali properti dan tempat lama. Setelah pemain siap, tampilkan keadaan wilayah dari catatan keputusan. |

## Data dan penyimpanan

Pisahkan naskah dari logika. Tiap simpul punya ID tetap, pembicara, isi, syarat, tujuan berikutnya, dan efek bila perlu. Contoh alur P01 dapat dilihat di SEL_TUJUH.html. Untuk produksi, simpan ID adegan, simpul, posisi kata, cabang, anggota, benda yang diperiksa dan daftar efek yang sudah diterapkan. Teks Markdown tetap menjadi naskah penulis. Jangan menjalankan arahan miring sebagai dialog.

Contoh P05. Selesaikan pengakuan untuk memperoleh dokumen, baru buka pilihan. Saat pemain pergi bertanya, dokumen tetap ada dan status Raven belum berubah. Saat keputusan dikonfirmasi, tulis keputusan, formasi, perlengkapan dan tujuan berikutnya sebagai satu perubahan. Muat ulang sesudahnya harus memulihkan tepat satu versi camp. Uji juga skenario tas penuh dengan mengirim perlengkapan ke peti camp.

## Batas prototipe dan uji lanjutan

SEL_TUJUH.html mendemonstrasikan panel, dua ukuran teks, riwayat, respons dan pergantian tujuan. Tidak menyimpan progres setelah ditutup. Uji produksi berikutnya mencakup gerak bebas, kamera, evakuasi, perekrutan, penyimpanan dan pertarungan Seraphiel. Ukur performa pada perangkat target setelah aset serta AI tersedia.
