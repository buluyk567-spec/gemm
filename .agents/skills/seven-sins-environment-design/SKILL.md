---
name: seven-sins-environment-design
description: "Susun tilemap, interior, jalur, collision, camp, arena dan pencahayaan lingkungan Seven Sins dengan aset yang tersedia. Gunakan untuk review peta dan integrasi Tiled atau Phaser."
---

# Lingkungan dan peta

Mulai dari tujuan adegan di CERITA.md, syarat kejadian di MEKANIK.md dan ruang panel di UI_PIXEL.md.

1. Buat garis perjalanan dari spawn ke tujuan, satu landmark yang terlihat sejak masuk, dan jalur pulang. Uji dahulu sebelum memasang hiasan. Untuk sel tujuh, kunci harus terlihat dari luar sel dan tidak dapat diambil dari balik dinding.
2. Uji lintasan dari tiap sudut yang direncanakan. Cek kedalaman, dinding yang bisa menutup kamera dan jalur yang bertumpuk di layar. Untuk tampilan ubin, pisahkan dasar tanah, transisi, properti di bawah karakter, penghalang, objek dengan urutan gambar menurut posisi kaki, atap atau kanopi, pemicu dan efek. Buat collision pada batang atau kaki benda. Cek tampilan di belakang kanopi dan saat kelompok melewati pintu.
3. Gunakan sambungan yang memang tersedia. Catat ID tile tepi, sudut dalam, sudut luar dan variasi permukaan. Periksa celah satu pixel saat kamera bergerak. Sisakan ruang negatif di sekitar pintu dan indikator serangan.
4. Bedakan wilayah melalui bukti kehidupan warga. Di Valtheria, gunakan perbedaan perawatan lantai antara jalur pengadilan dan lorong tahanan. Di Vorath, arah karung dan bekas roda membimbing ke gudang. Ulangi penanda lokasi camp di P00 dan P07 untuk memperlihatkan perubahan anggota.
5. Uji jalur bersama dua companion tanpa menutup pemicu. Periksa tampilan ketika kembali setelah pilihan wilayah. Pastikan NPC yang pergi tidak tersisa pada layer objek.
6. Jika proyek memakai Tiled, periksa rujukan TSX, margin, spacing, layer objek dan collision sebelum menyimpan. Gunakan petunjuk Phaser hanya bila engine sesuai. Dokumentasikan hasil, lokasi map, screenshot dan bagian yang belum diuji.

## Bacaan opsional

- [phaserjs/phaser · tilemaps](https://github.com/phaserjs/phaser/blob/f23171b8caf432b53c2600fe4bfdb40a608ea08e/skills/tilemaps/SKILL.md)
- [rpgjs/tiled-ai · tiled-ai](https://github.com/rpgjs/tiled-ai/blob/5d03a13f12c02198a071549b5282fbcdf02f34d9/skills/tiled-ai/SKILL.md)
- [gamedev-skills/awesome-gamedev-agent-skills · create-game-assets](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/47ad654288b1dfa9056d8109af64e0e337e9e4d9/skills/disciplines/create-game-assets/SKILL.md)
