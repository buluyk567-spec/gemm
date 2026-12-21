# Mekanik • The Requiem of Heaven

[Indeks](INDEKS.md) · [Cerita](CERITA.md) · [Dialog](DIALOG.md)

[UI dialog dan adegan pixel](UI_PIXEL.md) · [Demo sel tujuh](SEL_TUJUH.html)

Draf 03. Usulan untuk prototipe single-player offline. Angka awal bisa diubah setelah uji main. Semua interaksi cukup memakai sprite generik, teks, suara opsional, penanda ruang, dan perubahan status.

## Satu sesi permainan

1. Masuk wilayah, temui dua pihak yang terkena dampak keputusan, catat permintaan mereka di jurnal.
2. Jelajahi jalur utama dan satu rute opsional. Misi penduduk memberi jalan pintas, saksi atau bantuan saat boss.
3. Ikuti urutan bab di bawah. Tampilkan risiko yang diketahui dan simpan otomatis sebelum keputusan permanen.
4. Kalahkan penguasa. Kunci masuk inventaris cerita otomatis. Aether tidak menyerap kekuatan malaikat.
5. Kembali ke permukiman untuk melihat akibatnya. Beristirahat di camp, atur tim, dengarkan percakapan, lalu lanjut. Jalur utama berurutan, wilayah lama dapat dikunjungi kembali sampai konfirmasi masuk Elysium.

### Urutan pemicu yang harus dijaga

- P01 evakuasi → Lilith bergabung → Seraphiel → arsip. Gunakan tiga peti persediaan berisi 8, 7 dan 8 pasang sepatu. Tampilkan kemajuan melalui jumlah pasang. Evakuasi berlangsung per kelompok di pintu aman sehingga 23 NPC tidak membutuhkan pencarian jalan bersamaan.
- P02 Mammon → pilih arsip → Raven bergabung. P03 meja makan → petunjuk pintu → Asmodea → pilih nasib penonton → Elara bergabung.
- P04 duel Leviathan → pilihan ingatan → evakuasi → Sylvie bergabung. Penyelesaian buku nama bisa menyusul saat kunjungan kembali.
- P05 pengakuan dan keputusan Raven → Beelzebub → keputusan panen. P06 duel pembuka → Kaiden bergabung → pilih sasaran → Sataniel → pembacaan kesaksian.
- P07 ingatan → Belphegor → pilihan pemimpi → serahkan kesaksian → Azrael bergabung → camp terakhir. Mendampingi pengakuan publik tetap bisa dilakukan sampai konfirmasi gerbang. P08 simpan daftar rombongan → tiga fase → keputusan takhta → P09.

## Pertarungan dan tim

Aether adalah penyihir jarak menengah. Gunakan proyektil dasar untuk mengisi mana, rune untuk menguasai ruang, dan perisai atau elak untuk bertahan. [Kontrol, biaya dan aturan sasaran](ISOMETRI_DAN_SIHIR.md) menjadi acuan prototipe. Saat pertahanan lawan pecah, pilih antara merapal serangan dan menolong teman. Beri tanda bahaya di lantai dan lewat bunyi.

Bawa maksimal dua companion aktif. Mereka menyerang otomatis dan menghindari bahaya. Satu tombol per companion memicu kemampuan khas dengan waktu tunggu sendiri. Anggota cadangan tetap ikut adegan cerita dan menerima pengalaman penuh. Pergantian di camp gratis. Jika seorang tokoh wajib bicara, panggil dari rombongan tanpa memaksa pemain mengganti tim.

| Bab | Rekrutmen | Aksi khusus | Total rombongan |
|---|---|---|---|
| P00 | Aether sendirian | Cahaya Penuntun (Q), tanpa combat | 1 |
| P01 | Lilith setelah evakuasi sel | Pulihkan sekutu dan bersihkan kutukan sementara | 2 |
| P02 | Raven setelah bank runtuh | Putus aksi lawan dari belakang | 3 |
| P03 | Elara setelah teater | Pecahkan perisai sihir di area | 4 |
| P04 | Sylvie setelah evakuasi hutan | Tandai sasaran asli dan titik lemah | 5 |
| P05 | Putuskan nasib Raven | Tanpa rekrutmen | 4–5 |
| P06 | Kaiden setelah duel di pintu air | Lindungi satu jalur dari serangan | 5–6 |
| P07 | Azrael setelah kesaksian | Batalkan satu serangan surgawi | 6–7 |
| P08 | Semua yang bertahan | Perintah kelompok saat pertahanan | 6–7 |

Sekutu tumbang dapat ditolong dengan interaksi singkat. Kekalahan Aether mengulang pertemuan dari checkpoint, tanpa mengurangi umur Aria atau memajukan cerita. Kehilangan permanen hanya terjadi melalui pilihan tertulis. Level dan kemahiran berasal dari misi serta latihan. Tidak perlu mengulang pertarungan untuk membuka bab.

## Delapan pertarungan

| Bab dan lawan | Cara bertahan dan menyerang balik | Kunci |
|---|---|---|
| P01 Seraphiel | Pantulkan sorot pengadilan ke tiga prasasti. Saat ia turun, patahkan pertahanannya. | Mahkota |
| P02 Mammon | Tiap pukulan menambah utang. Pancing rantai penagih ke mesin kas untuk menghapus utang sebelum jatuh tempo. | Koin |
| P03 Asmodea | Ikuti pola ketukan yang dipelajari di teater. Pintu asli menampilkan pola yang sama dalam teks. | Jantung |
| P04 Leviathan | Salinan meniru gerakan terakhir. Berhenti sejenak untuk melihat siapa yang tetap bergerak. | Cermin |
| P05 Beelzebub | Alihkan aliran dari dua lumbung agar ia tak pulih. Katup bisa dikunci sendiri atau dijaga sekutu. | Piala |
| P06 Sataniel | Ia membalas kombo panjang. Hentikan rentetan, elak atau tahan dengan perisai, lalu tembak saat senjatanya tertancap. | Bilah |
| P07 Belphegor | Bergantian bangunkan sekutu dan bunyikan lonceng sebelum semua tertidur. | Jam pasir |
| P08 Lucifer | Putus perintah palsu, pertahankan pintu, lalu pecahkan segel takhta. | Keputusan akhir |

**Fase Lucifer.** Pertama, perintah palsu mengulang janji di hutan. Gunakan sandi Lilith untuk mengenali tiga perintah asli dari ruang tahanan. Kedua, lindungi pintu selama sepuluh gelombang singkat. Setiap keberhasilan membebaskan satu kelompok jiwa. Bila pintu jebol, gunakan checkpoint rangkaian terakhir. Terakhir, Lucifer meniru dua teknik penguasa terdahulu secara bergantian. Setelah dua serangan balik berhasil, Aria membuka segel. Serangan terakhir menonaktifkan takhta sementara dan membuka pilihan P09.

### Aturan arena untuk sprite bebas

Hitung tabrakan dan jangkauan di koordinat dunia. Gerak kamera isometrik tidak mengubah hitbox, arah hadap dunia, atau jumlah musuh. Lihat [aturan kamera](UI_PIXEL.md#kamera-per-konteks). Serangan terbaca melalui bentuk di tanah, kilatan singkat yang bisa dinonaktifkan, dan label teknik. Satu animasi serang dapat dipakai ulang. Uji awal dengan durasi peringatan 0,9 detik untuk pukulan berat, lalu sesuaikan setelah uji main. Hindari menaruh informasi penting hanya pada warna atau suara.

Kedua sekutu aktif mengikuti titik di belakang pemain dan tidak menghalangi pintu. Bila tersangkut, pindahkan ke petak aman setelah keluar dari pandangan. Dalam arena, sekutu tidak mengaktifkan pelat, membayar utang Mammon atau mengubah sasaran pantulan secara otomatis. Pemain selalu dapat menyelesaikan mekanik wajib tanpa susunan tim tertentu.

- **Seraphiel dan Mammon.** Tandai jalur sinar sebelum terkunci dan tampilkan garis rantai ke mesin kas. Sediakan cara mengarahkan dengan posisi tubuh tanpa membidik satu piksel.
- **Asmodea.** Tampilkan petunjuk wajib sebelum duel. Pola bisa dibaca ulang di arena tanpa mengulang makan malam. Memilih pintu salah mengulang pola, tanpa mengubah nasib Sera.
- **Leviathan.** Salinan membaca gerak Aether saja. Jika Aether diam selama satu detik, tandai pijakan asli selama dua detik. Sylvie belum menjadi anggota saat ini.
- **Beelzebub dan Sataniel.** Katup pertama tetap terkunci ketika pemain menuju katup kedua. Sediakan pilihan elak ke samping untuk memancing senjata Sataniel tersangkut bila pemain kesulitan menangkis.
- **Belphegor.** Lonceng di tengah dapat dijangkau sendiri. Jika tidak membawa sekutu, hilangkan langkah membangunkan sekutu. Azrael baru tersedia setelah pertarungan.
- **Lucifer.** Kelompokkan sepuluh hitungan dalam tiga rangkaian (1–3, 4–6, 7–10). Simpan checkpoint di awal setiap rangkaian. Bila pintu jebol, ulangi rangkaian yang gagal. Bekukan penghitung saat dialog. Fase akhir boleh memakai kembali serbuan Sataniel dan sorot Seraphiel dengan prasasti arena. Perintah sandi muncul sebagai label pendek/panjang dan bunyi, tanpa tes ketepatan ketukan.

## Konsekuensi wilayah

| Bab | Pilihan pertama | Pilihan kedua |
|---|---|---|
| P01 | Buka arsip. Maera memulihkan hak warga, rumah aman pindah. | Bakar arsip. Tavi tetap di tempat, tuntutan tanah tertunda. |
| P02 | Hapus utang. Anak-anak pulang, bukti tuntutan hilang. | Simpan buku. Sidang dibuka, keluarga membutuhkan bantuan pangan. |
| P03 | Bangunkan semua. Sera pulang dan menolak bicara dengan Elara. | Beri kebebasan memilih. Sera tetap di teater dan mengirim pesan. |
| P04 | Terima ingatan. Pos lintas hutan segera terbuka, Ilen perlu belajar namanya lagi. | Tolak. Ilen memandu jalur aman selama perundingan. |
| P05 | Lepaskan jiwa. Dapur umum membutuhkan kiriman. | Panen terakhir. Lumbung penuh, pembebasan tertunda sampai P06 lalu terjadi otomatis. |
| P06 | Sebarkan bukti. Pertempuran berhenti, daftar korban terbakar. | Amankan daftar. Keluarga mendapat kepastian, rumah sakit penuh. |
| P07 | Bangunkan kota. Ivo membuka klinik pemulihan. | Tunggu. Ivo tetap menjaga pohon, sebagian kota sepi. |

Contoh hubungan antarbab. Jika P05 melepaskan jiwa segera, pemain bisa meminta bantuan Nima di P02. Setelah utang dihapus, keluarga mengirim gerobak. Jika buku disimpan, pemain mengawal persediaan sitaan. Kedua rute membuka dapur Bera dan mengubah epilog Vorath.

## Hubungan, camp dan memori keputusan

Percakapan camp pertama yang tersedia pada tiap bab muncul saat istirahat. Adegan utama tetap dipicu di lokasi cerita. Adegan pribadi ditandai di jurnal dan bisa diulang sampai selesai. Camp bertambah ramai sesuai anggota yang hadir. Setiap hubungan berkembang lewat peristiwa yang diingat kedua pihak. Mengulang obrolan tidak memberi poin.

- **Lilith dan Aether** mengingat sandi masa kecil. Titipkan giliran jaga terakhir di P07 untuk memperoleh **Percaya**.
- **Elara dan Aria** berbicara atas izin Aether sejak P03. Dengarkan sampai selesai untuk memperoleh **Suara**.
- **Sylvie dan Ilen** menulis ulang buku identitas setelah P04. Bila ingatan diserahkan, kumpulkan tiga kesaksian warga. Bila masih utuh, dampingi Ilen mencatat nama yang ia pilih. Hasilnya **Nama**.
- **Kaiden dan Jo** mengumpulkan penyintas di P06. Bacakan kesaksian Raven bersama mereka untuk memperoleh **Saksi**. Jika Raven sudah pergi atau mati, Lilith membawa naskah dan membacakannya.
- **Azrael** menawarkan pengakuan publik setelah P07. Dampingi ia menghadapi keluarga korban untuk memperoleh **Tanggung jawab**.

**Raven.** Simpan status tunggal belum bertemu, anggota, bertahan, diasingkan, atau mati. Pada dua hasil terakhir keluarkan dari tim aktif, kembalikan perlengkapannya dan hapus dialog camp miliknya. Kesaksian tertulis diperoleh sebelum pilihan. Bila bertahan, ia wajib menghadiri pertemuan dengan Jo. Jo boleh menolak memaafkannya. Tidak ada adegan persahabatan yang menghapus utang tersebut.

## Aturan akhir dan simpanan

Simpan bab, himpunan ID kunci unik, status tiap companion, formasi, pilihan wilayah, kesaksian, percakapan yang sudah terjadi, dan checkpoint. Kunci tak bisa dijual. Membuka Elysium memerlukan ketujuh ID berbeda dan P07 selesai. Tampilkan daftar kesaksian yang tertinggal sebelum pemain mengonfirmasi perjalanan terakhir. Simpan slot terpisah sebelum keberangkatan.

Setelah Lucifer kalah, tiga pilihan biasa selalu terbuka. Hancurkan takhta untuk **Rumah yang Terbuka**, terima pertukaran untuk **Malam yang Diulang**, atau jaga segel sendiri untuk **Penjaga Ambang**. Lima kesaksian membuka pilihan keempat **Hitungan Kesebelas**. Aria memulihkan nama, para penyintas menjadi saksi, dan kelompok berbagi giliran jaga. Nasib Raven tidak mengunci ending ini. Dalam akhir pertukaran, semua anggota yang ikut ke Elysium ikut menjadi korban, termasuk cadangan.

## Uji saat prototipe tersedia

- Mulai P00 tanpa sekutu. Pastikan tombol perintah belum aktif dan camp hanya memuat Aether.
- Muat ulang sesudah boss. Kunci dan rekrutan tidak boleh terduplikasi.
- Coba tiga nasib Raven sampai P09. Periksa dialog makan malam, inventaris, pembacaan kesaksian, dan jumlah anggota.
- Coba enam kunci ditambah satu duplikat. Gerbang tetap terkunci.
- Coba empat lalu lima kesaksian. Pastikan opsi keempat hanya muncul pada percobaan kedua.
- Kalah saat mempertahankan pintu. Pastikan percakapan sebelum boss tidak diulang dan pilihan sebelumnya tetap tersimpan.
