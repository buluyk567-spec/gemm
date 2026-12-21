"""Refresh offline dialogue and optionally export one self-contained playable HTML."""
import argparse
import base64
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GAME = ROOT / "game"
args = argparse.ArgumentParser()
args.add_argument("--html", type=Path)
options = args.parse_args()
data = json.loads((ROOT / "dialog/P00.id.json").read_bytes())
(GAME / "src/dialogue-data.js").write_text(
    "// Generated from dialog/P00.id.json by tools/export_p00.py\nP00.story = "
    + json.dumps(data, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
if options.html:
    html = (GAME/"index.html").read_text(encoding="utf-8")
    html = html.replace('<link rel="stylesheet" href="game.css">', '<style>' + (GAME/"game.css").read_text(encoding="utf-8") + '</style>')
    def inline(match):
        js = (GAME/match[1]).read_text(encoding="utf-8")
        if match[1] == "src/config.js":
            png = {p.stem:"data:image/png;base64,"+base64.b64encode(p.read_bytes()).decode() for p in (GAME/"art").glob("*.png") if p.stem in {"faces","keeper","traveller"}}
            required = {"faces","keeper","traveller"}
            if not required.issubset(png):
                raise SystemExit("Bangun gambar lokal dengan tools/bake_p00.py dahulu.")
            js = js.replace('baseOnly ? "base/"+key+".png" : "art/"+key+".png"',json.dumps(png)+'[key]')
        return '<script>\n'+js+'\n</script>'
    options.html.write_text(re.sub(r'<script src="([^"]+)"></script>',inline,html),encoding='utf-8')
