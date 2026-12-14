from PIL import Image
from pathlib import Path

source = Path("public/gallery/FRESHERS DAY 2K25")
output = Path("image-optimization-test")
output.mkdir(exist_ok=True)

files = sorted(
    source.glob("*.JPG"),
    key=lambda p: p.stat().st_size,
    reverse=True
)[:5]

if not files:
    print("No .JPG files found in:", source.resolve())
else:
    print("Original and optimized sizes:\n")

    for path in files:
        with Image.open(path) as image:
            image.thumbnail((2560, 2560))
            optimized = output / (path.stem + ".jpg")
            image.convert("RGB").save(
                optimized,
                "JPEG",
                quality=85,
                optimize=True
            )

        original_mb = path.stat().st_size / (1024 * 1024)
        optimized_mb = optimized.stat().st_size / (1024 * 1024)

        print(
            f"{path.name}: {original_mb:.2f} MB -> "
            f"{optimized_mb:.2f} MB"
        )

    print("\nTest copies saved to:", output.resolve())
