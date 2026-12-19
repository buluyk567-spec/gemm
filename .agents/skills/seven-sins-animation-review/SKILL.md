---
name: seven-sins-animation-review
description: "Periksa sprite sheet dan animasi Seven Sins untuk frame bergeser, kaki meluncur, ukuran berubah, timing serangan, arah gerak, efek dan transparansi."
---

# Pemeriksaan animasi

1. Baca metadata atlas dan tandai rectangle tiap frame, offset trim, pivot serta durasi dalam milidetik. Jangan asumsikan semua baris merujuk arah yang sama atau semua frame seragam. Pisahkan dugaan dari hasil terverifikasi.
2. Putar strip satu siklus lambat lalu pada kecepatan game. Periksa pada 1× dan 4× nearest-neighbor. Tambahkan garis tanah dan titik pijak. Bandingkan frame pertama dan terakhir, kaki tertanam, drift saat idle, clipping senjata dan tepi alpha di latar terang serta gelap.
3. Gunakan titik bawah tengah sebagai kandidat awal untuk karakter humanoid. Periksa offset kaki tiap pose sebelum mengoreksi. Pertahankan gerak yang disengaja seperti lompatan atau hentakan. Simpan koreksi dalam salinan atau metadata.
4. Cocokkan jarak langkah dengan kecepatan di dunia. Uji perubahan arah dan transisi idle → walk → attack → hurt → idle. Tandai persiapan, kontak, pemulihan, dan frame efek. Damage tidak boleh terjadi sebelum aba-aba visual. Periksa serangan pada simulasi 30 dan 60 FPS bila runtime tersedia.
5. Jika arah tidak lengkap, periksa tangan senjata dan simbol asimetris sebelum membalik sprite. Untuk karakter tanpa pose pelukan, gunakan pendekatan dua titik pijak seperti SEL_TUJUH.html. Jangan mengarang frame yang hilang.
6. Laporkan path, animasi, indeks frame, gejala, bukti, usulan dan hasil retest. Gunakan hanya langkah inspeksi dari referensi generatif selama pengguna belum meminta pembuatan gambar.

Periksa arah sprite dan orientasi senjata untuk setiap tampilan yang tersedia. Saat kamera beralih di tengah aksi, pertahankan fase animasi dan waktu kontak.

## Bacaan opsional

- [openai/plugins · sprite-pipeline](https://github.com/openai/plugins/blob/9eb71b6f05d57134d5f7ec35875f9e6bf0338eb4/plugins/game-studio/skills/sprite-pipeline/SKILL.md)
- [dorinemae/AbsolutelySkilled · pixel-art-sprites](https://github.com/dorinemae/AbsolutelySkilled/blob/101f551383279e64ff22865b9fddb53521f729e5/skills/pixel-art-sprites/SKILL.md)
- [halantown/skills · pixel-art-sprite](https://github.com/halantown/skills/blob/9dfbb14196a9e90f5334720bb6b510bd8993f946/pixel-art-sprite/SKILL.md)
- [jay6697117/agent-sprite-forge-codex-skill · generate2dsprite](https://github.com/jay6697117/agent-sprite-forge-codex-skill/blob/fe324af8600bb13c1855394de2e5aec2c50179c9/.codex/skills/generate2dsprite/SKILL.md)
