"""Cut out paper left showing in the gaps of a cut-out sprite (under an arm, between table legs, in the hair).

tools/prep_still.py only removes the white it can reach from the edge, so an enclosed gap keeps its paper.
White clothes, teeth and badges are enclosed white too, so this runs only on sprites checked by eye (GAPS),
in place in art/prepped/. Add a key after cutting new art that has the problem, then run build_sprites.py.

  .venv/Scripts/python tools/cut_gaps.py            # every key in GAPS
  .venv/Scripts/python tools/cut_gaps.py walkNurse
"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

PREPPED = Path(__file__).resolve().parents[1] / "art" / "prepped"
# key -> points (x, y as a share of the image) in white that belongs to the art and stays
GAPS = {
    "ahGong": [], "exerciseAunties": [], "walkAuntie": [], "walkNSF": [], "walkTourist": [], "walkOfficeLady": [], "walkJogger": [],
    "walkNurse": [(0.52, 0.56)],  # her badge
    "propPlantMoney": [], "propLantern": [], "propLantern2": [], "iconTeatime": [],
}
SMALLEST = 0.0004  # of the sprite's area: smaller white is a glint in the art


def main() -> int:
    for key in sys.argv[1:] or GAPS:
        if key not in GAPS:
            print(f"UNKNOWN {key}: look at it first, then add it to GAPS")
            return 1
        a = np.array(Image.open(PREPPED / f"{key}.png").convert("RGBA"))
        solid = a[..., 3] > 128
        light = a[..., :3].min(axis=2)
        lab, n = ndimage.label((light >= 244) & solid)
        size = ndimage.sum(lab > 0, lab, range(1, n + 1))
        cut = 0
        for g in 1 + np.nonzero(size > solid.sum() * SMALLEST)[0]:
            ys, xs = np.nonzero(lab == g)
            if any(abs(xs.mean() / a.shape[1] - x) < 0.06 and abs(ys.mean() / a.shape[0] - y) < 0.06 for x, y in GAPS[key]):
                continue
            # the gap and its soft edge, up to the dark outline
            a[ndimage.binary_dilation(lab == g, structure=np.ones((3, 3)), iterations=4, mask=light > 120), 3] = 0
            cut += 1
        if key == "iconTeatime":  # a chip of the next icon on the sheet
            orange = (a[..., 0] > 200) & (a[..., 2] < 120)
            orange[:, : int(a.shape[1] * 0.92)] = False
            a[ndimage.binary_dilation(orange, iterations=2), 3] = 0
        Image.fromarray(a).save(PREPPED / f"{key}.png")
        print(f"{key}: {cut} gaps cut")
    return 0


if __name__ == "__main__":
    sys.exit(main())
