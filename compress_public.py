from pathlib import Path
from PIL import Image, ImageOps
import io

root = Path("public")
MAX_W = 1600
saved = 0

for p in root.rglob("*"):
    ext = p.suffix.lower()
    if ext not in (".png", ".jpg", ".jpeg"):
        continue
    before = p.stat().st_size
    if before < 300 * 1024:
        continue
    with Image.open(p) as im:
        im = ImageOps.exif_transpose(im)
        if im.width > MAX_W:
            h = int(im.height * MAX_W / im.width)
            im = im.resize((MAX_W, h), Image.LANCZOS)
        buf = io.BytesIO()
        if ext == ".png":
            has_alpha = im.mode in ("RGBA", "LA") or "transparency" in im.info
            im = im.convert("RGBA" if has_alpha else "RGB")
            im = im.quantize(colors=256, method=Image.FASTOCTREE if has_alpha else Image.MEDIANCUT, dither=Image.FLOYDSTEINBERG)
            im.save(buf, "PNG", optimize=True)
        else:
            im.convert("RGB").save(buf, "JPEG", quality=80, optimize=True)
    if buf.tell() < before:
        p.write_bytes(buf.getvalue())
        saved += before - buf.tell()

print(f"Saved {saved / 1024 / 1024:.1f} MB")
