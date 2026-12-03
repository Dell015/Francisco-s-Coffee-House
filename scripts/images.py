"""Turn assets/ originals into web-sized files in public/. Needs Pillow."""
import json, shutil
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
out = root / "public" / "img"
manifest = {}
for src in sorted((root / "assets" / "photos").rglob("*.jpg")):
    im = Image.open(src).convert("RGB")
    out.mkdir(parents=True, exist_ok=True)
    widths = []
    for w in (480, 960):
        w = min(w, im.width)
        if w not in widths:
            im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(out / f"{src.stem}-{w}.webp", quality=80)
            widths.append(w)
    manifest[src.stem] = {"w": im.width, "h": im.height, "widths": widths}
(root / "lib" / "manifest.json").write_text(json.dumps(manifest, indent=1) + "\n", encoding="utf-8")
for a, b in (("brand/header.webp", "logo.webp"), ("motion/bicycle-forward.mp4", "bicycle.mp4"), ("motion/bicycle-still.png", "bicycle.png")):
    shutil.copyfile(root / "assets" / a, root / "public" / b)
for a, b, s in (("brand/mascot-mouthless.png", "mascot.webp", 600), ("brand/pictorial.png", "icon.png", 128)):
    im = Image.open(root / "assets" / a)
    im.thumbnail((s, s))
    im.save(root / "public" / b)
print(len(manifest), "photos")
