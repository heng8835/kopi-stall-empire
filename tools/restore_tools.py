"""Rebuild the stall tools from the cleanest art we have, into art/prepped/ (then run tools/build_sprites.py).

The tools on art/source/stall-assets.webp are small and arrived with holes and white rim specks already in
the picture, so no cutout setting can save them. Instead:
  - pour<Tool>: cut again from the big pour sheets, with the gap in a handle cut out and specks healed.
  - tool<Tool>: that same big art turned upright, where a pour version exists.
  - the rest (ice bucket, spoon cup, rack, glass mug): from the small sheet, holes blended over.
All of this is a stand-in until the redrawn art arrives (docs/art/CHATGPT_PROMPTS.md, images 1 and 2).

  .venv/Scripts/python tools/restore_tools.py [--out art/prepped]

Needs Pillow, numpy and scipy (the project .venv).
"""
from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "art" / "source"
EIGHT = np.ones((3, 3))

# pour sheet -> (pour key, upright key, degrees clockwise to stand it up), left to right; None = already fine
POURS = {
    "pour-a.png": [("pourKopiPot", "toolKopiPot", 32), ("pourTehPot", "toolTehPot", 28), ("pourCondensed", "toolCondensed", 38), ("pourEvap", "toolEvap", 38)],
    "pour-b.png": [("pourSugar", "toolSugar", 34), ("pourMilo", "toolMilo", 34), None],
}
# the small sheet's cells (4 columns x 6 rows): key -> cell, and whether its gaps are really see-through
CELLS = {"toolIce": (2, False), "toolStir": (3, False), "toolRack": (4, False), "cupGlass": (10, True)}


def lum(rgb: np.ndarray) -> np.ndarray:
    return rgb[..., :3].astype(np.float32) @ np.array([0.3, 0.59, 0.11], np.float32)


def largest(mask: np.ndarray) -> np.ndarray:
    lab, n = ndimage.label(mask)
    return lab == 1 + int(np.argmax(ndimage.sum(mask, lab, range(1, n + 1))))


def peel(rgb: np.ndarray, solid: np.ndarray, depth: int, dark: float) -> np.ndarray:
    """Take light pixels off the outside, no deeper than `depth`, down to the dark outline."""
    for _ in range(depth):
        rim = solid & ndimage.binary_dilation(~solid, structure=EIGHT)
        solid = solid & ~(rim & (lum(rgb) > dark))
    return largest(ndimage.binary_opening(solid, structure=EIGHT))


def blend(rgb: np.ndarray, bad: np.ndarray, solid: np.ndarray) -> np.ndarray:
    """Fill `bad` smoothly from the good pixels around it."""
    good = solid & ~bad
    _, idx = ndimage.distance_transform_edt(~good, return_indices=True)
    out = rgb.astype(np.float32)
    out[bad] = out[idx[0][bad], idx[1][bad]]
    for _ in range(150):
        soft = ndimage.uniform_filter(out, size=(3, 3, 1))
        out[bad] = soft[bad]
    return out.clip(0, 255).astype(np.uint8)


def specks(rgb: np.ndarray, solid: np.ndarray, window: int, lift: float, biggest: int) -> np.ndarray:
    """Little dots much lighter or darker than what's around them, away from the outline."""
    inside = ndimage.binary_erosion(solid, iterations=window // 2)
    l = lum(rgb)
    odd = (np.abs(l - ndimage.median_filter(l, size=window)) > lift) & inside
    lab, n = ndimage.label(odd, structure=EIGHT)
    size = ndimage.sum(odd, lab, range(1, n + 1))
    return ndimage.binary_dilation(np.isin(lab, 1 + np.nonzero(size <= biggest)[0]), iterations=2) & solid


def crop(rgb: np.ndarray, solid: np.ndarray, margin: int = 8) -> Image.Image:
    ys, xs = ndimage.find_objects(solid.astype(int))[0]
    box = (slice(max(0, ys.start - margin), ys.stop + margin), slice(max(0, xs.start - margin), xs.stop + margin))
    return Image.fromarray(np.dstack([rgb, np.where(solid, 255, 0).astype(np.uint8)])[box])


def pours(out: Path) -> None:
    for sheet, items in POURS.items():
        sheet_rgb = np.array(Image.open(SOURCE / sheet).convert("RGB"))
        white = sheet_rgb.min(axis=2) > 236
        lab, _ = ndimage.label(white)
        fg = lab != lab[0, 0]
        parts, n = ndimage.label(fg, structure=EIGHT)
        size = ndimage.sum(fg, parts, range(1, n + 1))
        ids = sorted(np.argsort(size)[::-1][: len(items)] + 1, key=lambda i: ndimage.center_of_mass(parts == i)[1])
        for item, i in zip(items, ids):
            if not item:
                continue
            key, upright, turn = item
            box = ndimage.find_objects((parts == i).astype(int))[0]
            box = tuple(slice(max(0, b.start - 10), b.stop + 10) for b in box)
            solid, art = (parts == i)[box], sheet_rgb[box]
            if key in ("pourKopiPot", "pourTehPot"):  # the paper showing through the handle: the biggest pure white patch up on the right
                gaps, k = ndimage.label((art.min(axis=2) > 246) & solid)
                gaps[:, : int(solid.shape[1] * 0.7)] = 0
                size = ndimage.sum(gaps > 0, gaps, range(1, k + 1))
                high = np.array([ndimage.center_of_mass(gaps == g)[0] < solid.shape[0] * 0.34 if size[g - 1] > 40 else False for g in range(1, k + 1)])
                size = size * high  # lower down it's a shine on the metal
                solid = solid & ~ndimage.binary_dilation(gaps == 1 + int(np.argmax(size)), iterations=2)
            solid = peel(art, solid, 6, 90)
            if key in ("pourKopiPot", "pourTehPot"):
                for _ in range(2):
                    art = blend(art, specks(art, solid, 17, 42, 160), solid)
            im = crop(art, solid)
            im.save(out / f"{key}.png")
            up = im.convert("RGBa").rotate(-turn, Image.BICUBIC, expand=True).convert("RGBA")
            up.crop(up.getchannel("A").getbbox()).save(out / f"{upright}.png")
            print(key, "+", upright)


def small(out: Path) -> None:
    sheet = np.array(Image.open(SOURCE / "stall-assets.webp").convert("RGB"))
    h, w = sheet.shape[0] / 6, sheet.shape[1] / 4
    key = sheet[2, 2].astype(np.float32)
    for name, (cell, clear) in CELLS.items():
        r, c = divmod(cell, 4)
        rgb = sheet[int(r * h) : int((r + 1) * h) - 40, int(c * w) : int((c + 1) * w)]
        gone = np.sqrt(((rgb.astype(np.float32) - key) ** 2).sum(axis=2)) < 22
        lab, _ = ndimage.label(gone)
        solid = peel(rgb, largest(lab != lab[0, 0]), 4, 70)
        hole = gone & solid
        if clear:  # the handle's gap is a real gap
            lab, n = ndimage.label(hole)
            for g in range(1, n + 1):
                if (lab == g).sum() > 60 and ndimage.center_of_mass(lab == g)[1] > np.nonzero(solid.any(axis=0))[0].max() - 22:
                    solid &= lab != g
                    hole &= lab != g
        if name != "toolRack":  # the rack is meant to be dark between its bars
            rgb = blend(rgb, ndimage.binary_dilation(hole, iterations=1) & solid, solid)
        crop(rgb, solid).save(out / f"{name}.png")
        print(name)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", default=str(ROOT / "art" / "prepped"))
    out = Path(ap.parse_args().out)
    out.mkdir(parents=True, exist_ok=True)
    pours(out)
    small(out)


if __name__ == "__main__":
    main()
