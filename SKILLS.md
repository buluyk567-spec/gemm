# Panduan Codex untuk gemm

Buka checkout terbaru repo ini di Codex. [AGENTS.md](AGENTS.md) mengarahkan pekerjaan menurut jenis tugas. Skill lokal berada di .agents/skills dan bisa dipanggil dengan nama berawalan $. Jika sesi lama belum mengenalinya, buka sesi baru dari root repo. Coba permintaan berikut untuk memeriksa penemuan skill tanpa mengubah berkas.

> Gunakan $seven-sins-visual-quality untuk membaca SEL_TUJUH.html dan menyusun rencana uji dua jalur Lilith. Sebutkan panduan lokal yang terbaca. Jangan ubah file.

## Pilih sesuai kebutuhan

- [$seven-sins-art-direction](.agents/skills/seven-sins-art-direction/SKILL.md) — Pilih arah visual Seven Sins, bandingkan gaya paket pixel art, perspektif kamera, skala sprite, palet dan keterbacaan UI sebelum produksi.
- [$seven-sins-asset-curation](.agents/skills/seven-sins-asset-curation/SKILL.md) — Audit ZIP CHARACTER, ENVIRONTMENT atau ENVIRONMENT dan VISUAL, identifikasi sprite serta lisensi, pilih aset, petakan 27 tokoh dan buat katalog preview Seven Sins.
- [$seven-sins-environment-design](.agents/skills/seven-sins-environment-design/SKILL.md) — Susun tilemap, interior, jalur, collision, camp, arena dan pencahayaan lingkungan Seven Sins dengan aset yang tersedia. Gunakan untuk review peta dan integrasi Tiled atau Phaser.
- [$seven-sins-animation-review](.agents/skills/seven-sins-animation-review/SKILL.md) — Periksa sprite sheet dan animasi Seven Sins untuk frame bergeser, kaki meluncur, ukuran berubah, timing serangan, arah gerak, efek dan transparansi.
- [$seven-sins-visual-quality](.agents/skills/seven-sins-visual-quality/SKILL.md) — Uji hasil render aktual game browser Seven Sins, screenshot, HUD, dialog, aksesibilitas, keterbacaan arena, performa, respons input dan regresi visual.

- [$seven-sins-game-ui-design](.agents/skills/seven-sins-game-ui-design/SKILL.md) — Rancang dan uji panel dialog, pilihan, jurnal, inventory, equipment atau menu Kredit Seven Sins.
- [$seven-sins-hud-design](.agents/skills/seven-sins-hud-design/SKILL.md) — Tata petunjuk dunia, resource, cooldown, kesehatan boss dan indikator interaksi saat bermain.
- [$seven-sins-procedural-art](.agents/skills/seven-sins-procedural-art/SKILL.md) — Buat ornamen, tekstur, penanda dan elemen pixel prosedural melalui kode lokal yang bisa direproduksi.
- [$seven-sins-vfx-shader](.agents/skills/seven-sins-vfx-shader/SKILL.md) — Tambahkan atau optimalkan cahaya, api, kabut, partikel dan shader sesuai runtime yang sudah dipilih.
- [$seven-sins-game-feel](.agents/skills/seven-sins-game-feel/SKILL.md) — Tinjau respons gerak, input, kamera, bobot serangan, hitstop dan transisi kontrol setelah interaksi.
- [$seven-sins-asset-generation](.agents/skills/seven-sins-asset-generation/SKILL.md) — Tentukan cara mengisi kekurangan aset game dan jaga bukti asal, lisensi serta kredit hasil produksi.
- [$seven-sins-visual-art-direction-review](.agents/skills/seven-sins-visual-art-direction-review/SKILL.md) — Nilai komposisi artistik render aktual Seven Sins dan tentukan revisi visual yang paling berdampak.

## Referensi

Dua belas panduan ditulis khusus untuk proyek ini. Sepuluh dokumen di bawah ditautkan pada revisi tertentu untuk menjaga konsistensi. Tidak ada sinkronisasi otomatis dengan upstream. Saat memperbarui referensi, bandingkan perubahan isinya, periksa dependensi dan ketentuan lisensi sebelum mengambil kode, lalu perbarui tautan yang terkait. Proyek tidak memerlukan Phaser, Tiled, MCP maupun generator gambar untuk membaca panduan.

- [openai/plugins · game-studio](https://github.com/openai/plugins/blob/9eb71b6f05d57134d5f7ec35875f9e6bf0338eb4/plugins/game-studio/skills/game-studio/SKILL.md)
- [openai/plugins · sprite-pipeline](https://github.com/openai/plugins/blob/9eb71b6f05d57134d5f7ec35875f9e6bf0338eb4/plugins/game-studio/skills/sprite-pipeline/SKILL.md)
- [openai/plugins · game-playtest](https://github.com/openai/plugins/blob/9eb71b6f05d57134d5f7ec35875f9e6bf0338eb4/plugins/game-studio/skills/game-playtest/SKILL.md)
- [openai/plugins · web-game-foundations](https://github.com/openai/plugins/blob/9eb71b6f05d57134d5f7ec35875f9e6bf0338eb4/plugins/game-studio/skills/web-game-foundations/SKILL.md)
- [gamedev-skills/awesome-gamedev-agent-skills · create-game-assets](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/47ad654288b1dfa9056d8109af64e0e337e9e4d9/skills/disciplines/create-game-assets/SKILL.md)
- [dorinemae/AbsolutelySkilled · pixel-art-sprites](https://github.com/dorinemae/AbsolutelySkilled/blob/101f551383279e64ff22865b9fddb53521f729e5/skills/pixel-art-sprites/SKILL.md)
- [phaserjs/phaser · tilemaps](https://github.com/phaserjs/phaser/blob/f23171b8caf432b53c2600fe4bfdb40a608ea08e/skills/tilemaps/SKILL.md)
- [rpgjs/tiled-ai · tiled-ai](https://github.com/rpgjs/tiled-ai/blob/5d03a13f12c02198a071549b5282fbcdf02f34d9/skills/tiled-ai/SKILL.md)
- [halantown/skills · pixel-art-sprite](https://github.com/halantown/skills/blob/9dfbb14196a9e90f5334720bb6b510bd8993f946/pixel-art-sprite/SKILL.md)
- [jay6697117/agent-sprite-forge-codex-skill · generate2dsprite](https://github.com/jay6697117/agent-sprite-forge-codex-skill/blob/fe324af8600bb13c1855394de2e5aec2c50179c9/.codex/skills/generate2dsprite/SKILL.md)

Pemeriksaan format di repo meliputi nama direktori yang sama dengan name, description yang tidak kosong, nama unik dan tautan yang valid. Pengujian apakah Codex menemukan skill dilakukan dari sesi yang membuka folder repo itu sendiri.
