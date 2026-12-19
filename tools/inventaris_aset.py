"""Jalankan dari direktori mana pun dengan Python 3.10+ dan Pillow."""

import hashlib
import json
from collections import Counter
from io import BytesIO
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "ASSETS"
OUTPUT = ROOT / "audit-local" / "ASSET_MANIFEST.json"


def inspect_file(path):
    relative = path.relative_to(ASSETS)
    pack = "/".join(relative.parts[:2]) if len(relative.parts) > 1 else None
    row = {"path": relative.as_posix(), "pack": pack, "bytes": None, "sha256": None}
    try:
        data = path.read_bytes()
        row.update(bytes=len(data), sha256=hashlib.sha256(data).hexdigest())
        if data.startswith(b"\x00\x05\x16\x07"):
            row["type"] = "AppleDouble"
        elif path.suffix.lower() in {".png", ".apng", ".gif"}:
            with Image.open(BytesIO(data)) as img:
                row.update(type=img.format, width=img.width, height=img.height,
                           mode=img.mode, frames_in_file=img.n_frames,
                           alpha="A" in img.getbands() or "transparency" in img.info)
                for frame in range(img.n_frames):
                    img.seek(frame)
                    img.load()
        elif path.suffix.lower() == ".json":
            json.loads(data)
            row["type"] = "JSON"
        else:
            row["type"] = path.suffix.lower() or "other"
    except (OSError, ValueError, EOFError, Image.DecompressionBombError) as error:
        row["error"] = str(error).replace(str(ASSETS), "ASSETS")
    return row


def main():
    if not ASSETS.is_dir():
        raise SystemExit("Folder ASSETS belum tersedia di root checkout.")
    rows = [inspect_file(path) for path in sorted(ASSETS.rglob("*")) if path.is_file()]
    hashes = Counter(row["sha256"] for row in rows if row["sha256"])
    result = {
        "files": len(rows),
        "extra_identical_copies": sum(n - 1 for n in hashes.values()),
        "errors": sum("error" in row for row in rows),
        "types": dict(Counter(row.get("type", "unknown") for row in rows)),
        "entries": rows,
    }
    OUTPUT.parent.mkdir(exist_ok=True)
    pending = OUTPUT.with_suffix(".tmp")
    pending.write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
    pending.replace(OUTPUT)
    print(json.dumps({k: v for k, v in result.items() if k != "entries"}))


if __name__ == "__main__":
    main()
