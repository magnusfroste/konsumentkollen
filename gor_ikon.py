#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Jämförpriset. Motiv: en prislapp med en slant bakom."""
import os
from PIL import Image, ImageDraw

BLÅ = (31, 95, 122, 255)
MÖRK = (20, 68, 90, 255)
CREME = (253, 248, 236, 255)
GUL = (232, 181, 58, 255)
HÄR = os.path.dirname(os.path.abspath(__file__))
UT = os.path.join(HÄR, "public")


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=BLÅ)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=BLÅ)
    k = S * safe
    m = (S - k) / 2

    # slanten bakom, nere till höger
    cr = k * 0.20
    cx, cy = m + k * 0.63, m + k * 0.66
    d.ellipse([cx - cr, cy - cr, cx + cr, cy + cr], fill=GUL, outline=MÖRK, width=int(k * 0.022))

    # prislappen: rektangel med spetsig ände till vänster
    x0, y0 = m + k * 0.10, m + k * 0.22
    x1, y1 = m + k * 0.72, m + k * 0.52
    tip = m + k * 0.02
    d.polygon([(tip, (y0 + y1) / 2), (x0 + k * 0.10, y0), (x1, y0), (x1, y1), (x0 + k * 0.10, y1)],
              fill=CREME)
    # hålet i lappen
    hr = k * 0.035
    hx, hy = x0 + k * 0.19, (y0 + y1) / 2
    d.ellipse([hx - hr, hy - hr, hx + hr, hy + hr], fill=BLÅ)
    # två streck som markerar text på lappen
    d.rounded_rectangle([hx + k * 0.10, hy - k * 0.055, x1 - k * 0.10, hy - k * 0.012],
                        radius=int(k * 0.02), fill=MÖRK)
    d.rounded_rectangle([hx + k * 0.10, hy + k * 0.012, x1 - k * 0.22, hy + k * 0.055],
                        radius=int(k * 0.02), fill=MÖRK)

    return im.resize((size, size), Image.LANCZOS)


def main():
    icon(512).save(os.path.join(UT, "icon-512.png"))
    icon(192).save(os.path.join(UT, "icon-192.png"))
    icon(180).save(os.path.join(UT, "icon-180.png"))
    icon(48).save(os.path.join(UT, "favicon-48.png"))
    icon(48).save(os.path.join(UT, "favicon.png"))
    icon(180, full_bleed=True).save(os.path.join(UT, "apple-touch-icon.png"))
    icon(192, safe=0.80).save(os.path.join(UT, "icon-maskable-192.png"))
    icon(512, safe=0.80).save(os.path.join(UT, "icon-maskable-512.png"))
    icon(48).resize((192, 192), Image.NEAREST).save("/tmp/ikon-forstoring.png")
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
