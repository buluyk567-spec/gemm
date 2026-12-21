# Aether dan dunia isometrik

[Prolog](README.md) · [Mekanik bab dan boss](MEKANIK.md) · [Antarmuka](UI_PIXEL.md) · [Efek](VFX_GUIDELINES.md)

**Keputusan pemain** · Semua gameplay P00–P09 memakai satu kamera isometrik. Aether adalah penyihir. Ketentuan ini menggantikan opsi kombinasi kamera lama. Rasio, kontrol dan angka di bawah dapat disetel lewat uji main.

## P00 yang bisa dimainkan

Jalan Makam dan Camp Perbatasan memakai lantai prototipe. Gerakkan Aether relatif layar dengan WASD atau panah. Shift untuk lari. Klik lantai untuk mencari jalan atau klik sasaran aktif untuk mendekat dan berinteraksi. E memilih objek tersedia terdekat. Belah ketupat emas menandai tujuan.

**Cahaya Penuntun** · Tekan Q saat menjelajah. Selama tiga detik muncul lingkaran di kaki Aether dan jejak cahaya lurus ke tujuan aktif. Garis menunjukkan arah, sehingga pemain masih perlu mengitari rintangan. Dalam mode gerak ringan titik cahaya diam. Mantra gratis ini tidak memicu dialog, membaca nama di lempeng, membuka segel atau menyelesaikan teka-teki. P00 tetap bisa diselesaikan tanpa merapal.

Aether sudah belajar sihir sebelum Eldoria runtuh. Lucifer memintanya melepas perisai Aria. P07 mengungkap sumpah lengkap di hutan. Di P08, Aether bisa memakai sihir yang sama untuk menahan pintu selama jiwa-jiwa lolos. Kutukan, perisai dan tujuh kunci tetap terpisah. Tidak ada kekuatan malaikat yang diserap.

## Dunia, input dan kamera

- Gunakan proyeksi ortografis 2:1 untuk eksplorasi, interior, dialog, camp, puzzle dan boss. Satu ubin 32 × 32 di dunia menjadi 64 × 32 di layar. Kamera mengikuti dua sumbu. Untuk dialog, geser bingkai agar ruang baca terbuka. Jaga arah, posisi kaki dan cabang cerita.
- Dengan posisi dunia (u,v), posisi layar adalah (u−v, (u+v)/2) dikurangi offset kamera. Tambahkan kembali offset sebelum menghitung (y+x/2, y−x/2). Lakukan konversi ukuran CSS ke piksel logis sebelum mengambil titik bidik. Normalisasi kecepatan di dunia. Pijakan, jangkauan, radius sihir dan tabrakan menggunakan satuan dunia.
- Urutkan objek menurut u+v pada kaki. Redupkan penghalang depan ketika menutup aktor. Buat collision di dasar objek, pisahkan atap dan kanopi. Sediakan jalan memutar dan ruang lewat bagi dua companion. Pintu, warga dan tanda bahaya harus terlihat dari kedua sisi.
- Peta selanjutnya perlu tujuan yang dapat dikenali dari beberapa jalur. Uji jalur pendek, jalur opsional dan jalan kembali. Pertahankan petunjuk timur ke kanan layar di P00. Galeri dan demo dialog SEL_TUJUH adalah alat tinjau terpisah.

## Rancangan combat untuk diuji setelah P00

Aether menjaga jarak menengah dan membuka ruang bagi rombongan. Elara tetap memecah perisai sihir area. Kemampuan Kaiden tetap unggul untuk melindungi jalur. Jangan wajibkan companion yang belum direkrut.

| Input usulan | Aksi | Batas awal |
|---|---|---|
| J | Percik, proyektil dasar ke arah bidikan | Gratis, +8 mana sekali per tembakan yang mengenai musuh, jarak 5 ubin |
| Tahan K, lepas untuk merapal | Rune Pijar di tanah, merusak pertahanan | 25 dari 100 mana, radius 1,5 ubin, jarak 4 ubin, jeda 4 detik |
| L | Perisai Aria menahan satu serangan dari depan | 15 mana, aktif 0,6 detik, jeda 3 detik |
| Spasi | Elak pendek searah gerak | Tanpa mana, jeda 1 detik, berhenti di dinding |
| Q dan E | Penuntun dan interaksi | Tetap gratis, dahulukan kontrol dialog saat panel terbuka |

Arahkan kursor ke tanah. Tanpa mouse, pilih musuh terlihat terdekat di arah hadap dan beri tanda pada kaki. Klik lantai tetap untuk bergerak. Saat membidik rune, tampilkan elips hasil proyeksi radius dunia. Tandai titik terhalang dengan silang. Batalkan dengan Esc sebelum membuka jeda. Target di balik dinding atau di luar jangkauan tidak menghabiskan mana.

Urutan rapalan adalah persiapan, pelepasan, kontak dan pemulihan. Batalkan persiapan tanpa biaya saat terkena interupsi. Potong mana dan mulai jeda satu kali saat lepas. Uji lintasan proyektil antara dua posisi simulasi agar tidak melewati musuh tipis. Hitung satu kontak per pasangan rapalan dan target. Tampilkan bahaya lawan di atas dekorasi lantai dengan bentuk yang berbeda dari rune pemain.

Mulai pertemuan dengan mana penuh. Saat kosong, Percik dan elak tetap bisa dipakai. Uji setiap boss tanpa ramuan wajib. Di P06 pemain dapat memancing Sataniel menancapkan senjatanya dengan elak. Di P08 pertahanan pintu harus bisa selesai lewat posisi dan proyektil dasar. Fokus sihir dan aksesori boleh memodifikasi gaya bermain. Kunci cerita tetap di inventaris terpisah.

## Aset dan batas produksi

1. Cocokkan efek lokal di ASSETS/VISUAL dengan manifest dan izin paket. Catat file, pembuat, ukuran sel, urutan frame, FPS, titik asal, mode pencampuran, arah serta frame pelepasan dan kontak. Pertahankan berkas asli secara lokal.
2. Kaitkan cahaya awal ke tangan, proyektil ke posisi dunia, rune ke tanah dan benturan ke sasaran. Tentukan waktu simulasi terpisah dari jumlah frame. Uji mode gerak ringan, dua rapalan bersamaan dan tanda bahaya di bawah efek.
3. Pertahankan rambut kastanye, syal merah dan skala pasangan Aether–Oren. Atlas pedang lama hanya sementara. Prioritaskan idle, jalan, lari, rapal, lepas, perisai dan terkena serangan. Cek delapan arah di depan tungku sebelum mengganti atlas. Jangan memutar sprite profil datar untuk membuat arah diagonal.
4. Validasi dengan node tools/test_iso.cjs dan uji browser lewat tools/test_forge.py. Periksa tampilan 1366 × 768, teks besar, riwayat, jawaban Aria, jawaban manuskrip yang salah lalu benar dan konfirmasi api. Tahan produksi P01 sampai P00 dinilai di mesin pemain.
