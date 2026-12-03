#!/usr/bin/env python3
"""Ikoner för Bråkbitarna: en cirkel delad i fyra, tre delar ifyllda.
Kör: python3 gor_ikon.py  (skriver ikonerna + favicon-48.png)"""
import os
from PIL import Image, ImageDraw

ACCENT = (181, 68, 110)   # appens accent (hallon)
PAPER = (251, 247, 239)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), ACCENT)
    d = ImageDraw.Draw(im)
    m = int(S * 0.20) if not maskable else int(S * 0.26)
    box = [m, m, S - m, S - m]
    # tre av fyra tårtbitar ifyllda i papper, en kvar i accent
    for k in range(4):
        a0 = -90 + 90 * k
        if k < 3:
            d.pieslice(box, a0, a0 + 90, fill=PAPER)
        else:
            d.pieslice(box, a0, a0 + 90, fill=ACCENT)
    # tydlig ytterkant som överlever 48 px
    d.ellipse(box, outline=PAPER, width=int(S * 0.055))
    im = im.resize((size, size), Image.LANCZOS)
    return im


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    m = draw(512, maskable=True)
    full = Image.new("RGB", (512, 512), ACCENT)
    inner = m.resize((int(512 * 0.8), int(512 * 0.8)), Image.LANCZOS)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    print("ikoner klara")


main()
