"""Réduit les photos envoyées depuis le téléphone et crée les miniatures de la galerie.

- photos/<nom>       : ramenée à 1600 px maximum (même nom, même format)
- photos/mini/<nom>  : miniature de 700 px pour la grille
Les photos déjà traitées sont ignorées.
"""
from pathlib import Path
from PIL import Image, ImageOps

GRAND, MINI = 1600, 700
dossier = Path("photos")
(dossier / "mini").mkdir(exist_ok=True)

def enregistrer(im, chemin, fmt):
    if fmt == "JPEG":
        im.convert("RGB").save(chemin, "JPEG", quality=75, progressive=True)
    elif fmt == "WEBP":
        im.save(chemin, "WEBP", quality=75)
    else:
        im.save(chemin, fmt, optimize=True)

for f in sorted(dossier.iterdir()):
    if not f.is_file() or f.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"} or f.name.startswith("logo"):
        continue
    mini = dossier / "mini" / f.name
    with Image.open(f) as src:
        fmt = src.format
        trop_grand = max(src.size) > GRAND
        if not trop_grand and mini.exists():
            continue
        im = ImageOps.exif_transpose(src)
        im.load()
    if trop_grand:
        im.thumbnail((GRAND, GRAND), Image.LANCZOS)
        enregistrer(im, f, fmt)
        print("réduite :", f)
    petit = im.copy()
    petit.thumbnail((MINI, MINI), Image.LANCZOS)
    enregistrer(petit, mini, fmt)
    print("miniature :", mini)
