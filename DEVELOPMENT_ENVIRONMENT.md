# Lingkungan pengembangan Windows

Catatan mesin lokal saat persiapan P00. Jalur ini milik instalasi pengembangan, bukan dependensi mesin pemain. Gunakan [matriks pemakaian](TOOL_USAGE_MATRIX.md) untuk memilih alat. Periksa ulang hanya yang diperlukan bila mesin berubah.

| Alat | Versi teramati | Lokasi atau perintah PowerShell | Bukti |
|---|---|---|---|
| Git | 2.56.1.windows.2 | `git --version` | Versi CLI |
| Node | v26.15.0 | `node -v` | Versi CLI |
| Python lokal | 3.14.7 | `& C:\GameDev\gemm\.venv\Scripts\python.exe --version` | Versi virtual environment |
| Pillow dan NumPy | 13.0.0 dan 2.5.5 | Gunakan interpreter di atas | Gambar RGBA 2×2 di memori berhasil dibaca sebagai array 2×2×4 |
| Sharp | 0.35.6 | `C:\GameDev\gemm\npm\node_modules\sharp` | PNG sintetis 2×2 berhasil dienkode |
| Playwright MCP | 0.0.88 | `C:\GameDev\gemm\npm\node_modules\@playwright\mcp` | Metadata paket lokal. Koneksi sesi dan browser perlu dicek saat dipakai |
| Godot | 4.8 stable | `& C:\GameDev\Godot\Godot_v4.8-stable_win64_console.exe --version` | Versi CLI. Belum dipilih untuk produksi |
| Tiled | 1.12.2 | `C:\GameDev\Tiled\tiled.exe` | ProductVersion Windows. CLI belum terverifikasi |
| ImageMagick | 7.1.2-38 | `& C:\GameDev\ImageMagick\magick.exe -version` | Versi CLI |
| FFmpeg | 9.1 essentials | `& C:\GameDev\FFmpeg\bin\ffmpeg.exe -version` | Versi CLI |

Folder tools gemm belum tentu root checkout. Gunakan lokasi yang benar-benar berisi AGENTS.md dan INDEKS.md. Jangan menyimpan path absolut dalam game, mengubah PATH, memasang paket atau mengulang setup untuk tugas rutin. Jika lingkungan terminal berbeda, pakai jalur executable yang tersedia atau alat setara. Contoh pemeriksaan ringan bila diperlukan

```powershell
& C:\GameDev\gemm\.venv\Scripts\python.exe -c "from PIL import Image; import numpy as np; print(np.asarray(Image.new('RGBA',(2,2))).shape)"
node -e "require('C:/GameDev/gemm/npm/node_modules/sharp')({create:{width:2,height:2,channels:3,background:'black'}}).png().toBuffer().then(b=>console.log(b.length))"
```
