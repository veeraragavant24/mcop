from PIL import Image
from pathlib import Path

root = Path("public")
output_root = Path("optimized-jpg-test")
extensions = {".jpg", ".jpeg"}

files = [
    p for p in root.rglob("*")
    if p.is_file() and p.suffix.lower() in extensions
]

total_original = 0
total_optimized = 0
failed = []

for path in files:
    relative = path.relative_to(root)
    destination = output_root / relative
    destination = destination.with_suffix(".jpg")
    destination.parent.mkdir(parents=True, exist_ok=True)

    try:
        with Image.open(path) as image:
            image.thumbnail((2560, 2560))
            if image.mode in ("RGBA", "LA", "P"):
                image = image.convert("RGB")
            else:
                image = image.convert("RGB")

            image.save(destination, "JPEG", quality=85, optimize=True)

        total_original += path.stat().st_size
        total_optimized += destination.stat().st_size
    except Exception as error:
        failed.append((str(path), str(error)))

print(f"Images processed: {len(files) - len(failed)}")
print(f"Images failed: {len(failed)}")
print(f"Original total: {total_original / (1024**3):.2f} GB")
print(f"Optimized total: {total_optimized / (1024**3):.2f} GB")

if failed:
    print("\nFailed files:")
    for path, error in failed:
        print(path, "->", error)

print("\nOriginal images remain unchanged.")
print("Optimized copies:", output_root.resolve())
