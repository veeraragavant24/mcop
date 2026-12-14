from pathlib import Path
from PIL import Image, ImageOps

root = Path("public/gallery")
MAX_W = 1600
saved = 0

for p in root.rglob("*"):
    if p.suffix.lower() not in (".jpg", ".jpeg"):
        continue
    before = p.stat().st_size
    with Image.open(p) as im:
        im = ImageOps.exif_transpose(im)
        if im.width > MAX_W:
            h = int(im.height * MAX_W / im.width)
            im = im.resize((MAX_W, h), Image.LANCZOS)
        im = im.convert("RGB")
        im.save(p, "JPEG", quality=80, optimize=True)
    saved += before - p.stat().st_size

print(f"Saved {saved / 1024 / 1024:.1f} MB")