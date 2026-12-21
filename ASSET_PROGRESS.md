# Progres pemeriksaan aset

**Prioritas 0.2.0** · Cocokkan aset dengan [isometri dan sihir](ISOMETRI_DAN_SIHIR.md). Atlas profil lama berguna untuk gerak kiri dan kanan. Inventaris berikut mencatat bentuk sumber asli.

## Implementasi lokal P00 · 0.1.3

- [p00_cast.py](tools/p00_cast.py) menyusun wajah dari papan Skill-Art 101 dan 069 milik elie automata. Wajah yang sama mengisi potret dan kepala sprite. Oren memakai dasar Pilgrim Priest dengan celemek. Aether memakai bagian zirah Thorn Knight dari Six Kingdoms oleh GegX. Mantel merah tua, perunggu hangat, bilah baja dan gerak kaki digambar melalui kode.
- [bake_p00.py](tools/bake_p00.py) menggabungkan pepohonan, tanah berbatu, ornamen, patung, tungku dan tenda GandalfHardcore dengan pemandangan serta properti prosedural. Lihat kredit di menu. Semua hasil yang mengandung gambar paket berada di folder lokal yang diabaikan Git.
- Edisi dasar di repo dibuat dengan `--base` memakai [p00_base.py](tools/p00_base.py) dan komposisi prosedural tanpa memuat paket pihak ketiga. Potret dan lingkungan edisi ini lebih sederhana.

## Cakupan inisialisasi

Empat folder lokal memuat 23 paket dengan 22.465 file. Dua dokumen di root membuat total 22.467 file (549.989.497 byte). Semua file dibaca untuk hash SHA-256. Ada 2.969 salinan tambahan yang identik per byte. Perhitungan ini mencakup metadata dan file kosong. Tidak ada penghapusan.

- **CHARACTER** — 7 paket, 11.016 file, 88 karakter sumber. Satu representasi per karakter diperiksa dalam lembar pembanding.
- **ENVIRONTMENT** — 8 paket, 2.518 file.
- **ITEMS** — 1 paket, 3 file.
- **VISUAL** — 7 paket, 8.928 file.
- **Validasi format** — 16.353 berkas keluarga PNG (termasuk ekspor berekstensi APNG) dan 58 GIF berhasil didekode, termasuk frame animasi di dalam file. Sebanyak 5.589 JSON berhasil diparse. Ada 46 sidecar AppleDouble. Tidak ada kegagalan baca, decode gambar yang diperiksa, atau parse JSON. PSD, Aseprite dan format sumber lainnya dihitung dan di-hash. Kelengkapan layer serta hasil ekspor ulang masih perlu diperiksa saat dipilih.
- **Inspeksi mata** — 23 gambar acuan paket dan 88 representasi karakter, dengan 6 berkas yang sama di kedua kelompok, sehingga totalnya 105 berkas berbeda. Lembar ini membandingkan siluet dan isi. Pembesaran tiap entri menyesuaikan ruang. Proporsi dunia, loop dan kontak kaki memerlukan pengujian pada skala aktual.
- **Bukti lokal** — `audit-local/ASSET_MANIFEST.json` memuat path relatif sebagai ID, hash, byte, jenis, ukuran gambar, mode, kanal alpha/transparansi dan jumlah frame dalam file. `sampel-paket.png` dan `sampel-karakter.png` di folder yang sama disertai daftar path dalam JSON. Frame di dalam atlas PNG tunggal perlu dibaca dari data klip. Gambar dan berkas mentah tinggal di mesin pemilik koleksi.
- **Ulang inventaris** — tempatkan `ASSETS/` di root checkout. Dengan Python 3.10+ dan Pillow, jalankan `python tools/inventaris_aset.py`. Periksa nilai `errors` dan entri `error` di manifest setelah menambah paket.

## Karakter dan gerak

Semua kandidat masih **UNVERIFIED untuk pemeran final**. Status berikut menerangkan fungsi yang dapat diteliti, bukan keputusan casting.

| Folder di CHARACTER | File | Bukti dan penggunaan yang layak diuji |
|---|---:|---|
| Tideglass_The_Drowned_Kingdoms | 9.322 | 24 karakter profil. Manifest berisi 208 klip dan 1.632 slot waktu, sel 100 × 100, pivot (50, 64). Ada atlas body, shadow, fx, combined, JSON dan sumber Aseprite. Kiri merupakan cermin kanan. Kandidat studi gerak samping, status izin perlu bukti |
| Wizard Pack | 8 | Strip penyihir ungu. Ada Idle, Run, Jump, Fall, Hit, Death dan dua Attack. Walk terpisah belum ditemukan |
| arcane_mage | 77 | Mage berjubah dengan sheet, JSON, frame lepas, GIF dan strip. Ada idle, run, jump, serangan hingga drink. Siluet tongkat dan tudung terlihat jelas |
| craftpix-net-529677-free-wizard-sprite-sheets-pixel-art | 88 | Tiga penyihir profil dan PSD. Fire Wizard memiliki Walk dan Run terpisah serta Charge dan efek api. Kandidat perbandingan mage bergerak |
| cursed-woodland-FREE-v2 | 31 | Tiga karakter × delapan pose 64 × 64 dan tiga papan skill. Goblin bertopi jamur, roh hutan dan werewolf. Kandidat penampilan Sylvaris dan percakapan |
| dark-fantasy-static-bundle-10-packs-FREE | 480 | 50 karakter dalam sepuluh kelompok, masing-masing lima. Pose delapan arah, warga, pedagang, rohaniwan, kesatria dan makhluk. Pilgrim Priest layak dibandingkan dengan profil Oren. Kebutuhan jalan tetap terbuka |
| six-kingdoms-free-v1.0 | 1.010 | Enam kesatria. Per kesatria dan per resolusi ada delapan pose, 48 frame jalan pada delapan arah dan 28 frame serang pada empat arah. Pembanding pijakan top-down dan telegraph. Kostum serta skala tiap kesatria perlu dicocokkan |

**Contoh A memakai gerak B.** Ambil `lantern_diver` sebagai visual A dan `brass_harpooner` sebagai referensi ritme B. Keduanya memiliki enam frame idle dan delapan slot walk/run, dengan pivot yang sama. Walk A memakai 100 ms per slot dan run 40 ms. B memakai 95 dan 38 ms. Uji awal bisa memakai delapan frame tubuh A dengan durasi B, lalu cocokkan jarak langkah. Cara ini menjaga helm dan pakaian A. Memindahkan pose tubuh baru memerlukan penyesuaian layer atau gambar ulang pada tubuh A. Kasus Elie statis dan Six Kingdoms bergerak berbeda lagi: satu PNG donor utuh akan mengganti rupa tokoh. Gunakan lintasan kaki dan urutan pose sebagai referensi, lalu bandingkan senjata, tangan, arah, kaki dan transisi. Belum ada pasangan lintas tokoh yang lulus uji gerak di game.

## Lingkungan dan item

| Folder | File | Isi aktual dan pertanyaan untuk seleksi |
|---|---:|---|
| Free-Cursed-Land-Top-Down-Pixel-Art-Tileset | 156 | Tanah, air, jembatan dan contoh Cursed_land.tmx. Kandidat jalur luar. Periksa tepi dan pijakan |
| Free-Undead-Tileset-Top-Down-Pixel-Art | 274 | Tanah, air, elemen makam dan animasi. Kandidat pembanding suasana P00 |
| Free-Top-Down-Pixel-Art-Cave-Objects | 107 | Sheet batu/gua dan ekspor objek terpisah. Bandingkan bayangan dengan lantai penerima |
| CrimsonQueen_CastleAssets_v1 | 108 | Ruang kastil top-down, props, pintu, dinding dan grid 48. Kandidat komposisi sel/pengadilan setelah sumber izin jelas |
| GandalfHardcore FREE Platformer Assets | 77 | Profil, lapisan latar, dekorasi dan patung malaikat. Bandingkan skala patung dengan tokoh samping |
| heroes_graveyard_environment_pack | 45 | Backdrop berkabut, sheet dan ornamen gothic. Uji gradasi, kepadatan detail dan siluet pada skala layar |
| ALL ASSETS | 1.175 | Properti hh2, jebakan, dekorasi dan ikon. Pilih objek yang memiliki fungsi bagi adegan, cek sumber |
| Trees cut | 576 | Tiga gaya pohon dalam ekspor 128/256/512. Bandingkan kanopi, sudut, pangkal dan palet |
| ITEMS/GrimForge-Atlas-Collection64icon | 3 | Atlas pedang/belati tiga resolusi sel 16/32/64. Kandidat ikon inventaris, identitas pembuat terbuka |

Dua contoh TMX CraftPix memakai ubin 16 × 16 dan proyeksi ortogonal. Rujukan gambar di TMX, TSX eksternal, serta gambar milik TSX ditemukan. Sambungan tile, collision, kedalaman dan jalur dua companion belum diuji dalam dunia Seven Sins. Ketika mulai membangun, bandingkan tinggi tubuh yang terlihat dengan pintu, peti dan tungku, lalu nilai kandidat di latar gelap dan terang.

## Efek

| Folder di VISUAL | File | Fungsi yang dapat diuji |
|---|---:|---|
| Pixel Art Animations - Slashes | 343 | Tebasan, varian warna dan dua ukuran. Bandingkan panjang busur dengan ujung pedang |
| Pixel Art Animations - Warrior (FREE) | 67 | Aksen serang warrior. Sinkronkan onset dengan gerak tangan |
| Pixel Art VFX - Frost Knight - FREE Version | 48 | Es terang. Periksa kontras dengan tanda lantai |
| Pixel Art VFX - Rogue - FREE Version | 71 | Jejak/tebasan. Kandidat aksi Raven, cek arah serang |
| Pixel Art VFX - Vampire - FREE Version | 64 | Dampak merah gelap. Uji keterbacaan di lantai gelap |
| Sky-Isle-Spell-Pack-Free-Sampler | 22 | Enam efek termasuk Aurora Aegis dan Cloudburst Mend. Cocokkan metadata per sheet |
| pvfx-foundry-thirteen-spritesheets | 8.313 | 453 direktori efek aktif pada effects/, di samping varian dan legacy. Holy/heal untuk studi Lilith, hazard untuk peringatan boss, emote untuk penanda. Pilih satu layout/tier untuk tiap penggunaan |

## Kredit dan izin yang masih perlu dilengkapi

Gunakan bagian pemain dari `ASSETS/CREDITS_GAME.md` sebagai sumber menu. Simpan catatan developer di luar layar. Cocokkan setiap aset terpilih dengan kreator/paket dan bukti lokal. Daftar yang sudah diketahui mencakup **elie automata** (ejaan kredit yang diminta), **CraftPix.net**, **GandalfHardcore**, **Malek (malekdev1)**, **GegX**, **Frostwindz**, **NogitsuneGurl**, dan **Studio Deimos / PVFX Foundry**. Crimson Queen tercatat sebagai sumber paket. Patch & Hugo Duprez tercatat untuk toolkit pixelfx di bagian teknis opsional. Periksa cakupan per file pada LICENSE PVFX, termasuk ketentuan tersendiri untuk materi legacy dan tools.

Dua paket Elie memiliki LICENSE, GandalfHardcore memiliki READ ME, Malek memiliki LICENSE, GegX mencantumkan ketentuan di README, Frostwindz menyertakan perjanjian DOCX dan Sky-Isle memiliki LICENSE. File izin CraftPix menunjuk ke halaman lisensi kreator. Status bukti yang masih terbuka ada di [KNOWN_ISSUES.md](KNOWN_ISSUES.md). Dokumen kredit menyebut “4 paket” tanpa dokumentasi tetapi merinci lima. Kelimanya masuk daftar tindak lanjut.

## Profil samping 0.1.5

Tambahkan `Aether’s six-step side-profile sprite sheet-2.png` dan `Oren’s Side-View Walking Sprite Sheet-1.png` ke folder atlas di bawah. Keduanya berasal dari pengguna, berformat RGBA 2172 × 724, enam pose kanan di atas dan enam kiri di bawah. Jaga kedua berkas tetap lokal. Set lengkap menghasilkan lembar 2464 × 1440 per karakter. Tanpa kedua profil, pengemas tetap mendukung set 0.1.4. Jika hanya satu profil tersedia, pengemas berhenti sebelum menulis hasil.

## Atlas lokal 0.1.4

Simpan `Aether’s six-step front-and-back walk cycle-2.png` dan `Oren’s Twelve-Pose Walking Sprite Atlas.png` di `ASSETS/CHARACTER/Seven Sins P00/`. Keduanya PNG RGBA 2172 × 724 kiriman pengguna. Izin redistribusi belum diverifikasi. Semua sumber dan hasil visual tetap lokal. [Pengemas](tools/pack_characters.cjs) menyelaraskan enam langkah depan dan enam belakang per karakter, membentuk pose diam dari kaki yang menapak dan menghasilkan variasi serong serta potret. Tanpa direktori ini, build lokal menggunakan pemeran 0.1.3.

## Titik lanjut

Prioritaskan kandidat untuk Aether, Oren, Lilith, warga Valtheria serta tungku, lonceng, lempeng nama, kunci dan sel. Uji satu skala dan pijakan bersama, tes side view serta top-down dengan kelompok aset yang sesuai. Untuk third person, periksa kecukupan tampak belakang, kedalaman dan oklusi secara tersendiri. Skor pemilihan per peran, katalog interaktif, prototipe visual dan pemetaan final 27 tokoh masuk tahap selanjutnya.
