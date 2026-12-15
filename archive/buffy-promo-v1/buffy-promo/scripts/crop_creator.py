#!/usr/bin/env python3
"""Potong orang berbaju ungu dari foto, simpan ke public/creator.png.

Pakai : ../.venv/bin/python scripts/crop_creator.py <foto.jpg> [--preview]
Hasil : public/creator.png  (crop rapat + margin, sisi terpanjang 1200 px)
        src/creator.ts      (HAS_CREATOR=true, posisi kartu)

Cara kerja: baju ungu adalah satu-satunya area ungu besar di foto. Skrip mencari
piksel ungu (hue 250-310, saturasi tinggi), mengambil gumpalan terbesar, lalu
memotong kotak di sekitarnya dengan margin. Tidak mengubah warna atau wajah.
"""
import argparse
import os
import sys

import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
PUB = os.path.join(OUT, 'public')


def purple_mask(im: Image.Image) -> np.ndarray:
    rgb = np.asarray(im.convert('RGB')).astype(np.float32) / 255.0
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    mx = rgb.max(-1)
    mn = rgb.min(-1)
    v = mx
    s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    # hue dalam derajat
    d = np.maximum(mx - mn, 1e-6)
    h = np.zeros_like(mx)
    m = mx == r
    h[m] = ((g - b)[m] / d[m]) % 6
    m = (mx == g) & (mx != r)
    h[m] = ((b - r)[m] / d[m]) + 2
    m = (mx == b) & (mx != r) & (mx != g)
    h[m] = ((r - g)[m] / d[m]) + 4
    h = h * 60.0
    return (h >= 250) & (h <= 310) & (s > 0.22) & (v > 0.18)


def largest_box(mask: np.ndarray):
    """Kotak pembatas gumpalan ungu terbesar (label 4-tetangga sederhana)."""
    try:
        from scipy import ndimage
        lab, n = ndimage.label(mask)
        if n == 0:
            return None
        sizes = ndimage.sum(mask, lab, range(1, n + 1))
        # gumpalan ungu yang masuk akal: cukup besar, bukan bintik
        order = np.argsort(sizes)[::-1]
        for idx in order[:6]:
            blob = lab == (idx + 1)
            ys, xs = np.where(blob)
            if len(ys) < mask.size * 0.002:
                continue
            return xs.min(), ys.min(), xs.max(), ys.max(), len(ys)
        return None
    except Exception:
        ys, xs = np.where(mask)
        if len(ys) == 0:
            return None
        return xs.min(), ys.min(), xs.max(), ys.max(), len(ys)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('photo')
    ap.add_argument('--margin', type=float, default=0.35, help='margin sekitar kotak ungu')
    ap.add_argument('--preview', action='store_true')
    a = ap.parse_args()
    src = Image.open(a.photo)
    src = src.convert('RGB')
    W, H = src.size
    box = largest_box(purple_mask(src))
    if box is None:
        print('GAGAL: tidak ada area ungu yang cukup besar. Potong manual.')
        return 1
    x0, y0, x1, y1, px = box
    bw, bh = x1 - x0, y1 - y0
    print('area ungu: %dx%d px (%.1f%% gambar)' % (bw, bh, 100.0 * px / (W * H)))
    # baju ungu = badan. Perluas ke atas untuk kepala + ke bawah untuk tangan.
    cx = (x0 + x1) / 2
    top = y0 - bh * 0.95
    bot = y1 + bh * 0.25
    half = max(bw * (0.5 + a.margin), (bot - top) * 0.30)
    left, right = cx - half, cx + half
    # jaga rasio 4:5 (kartu vertikal)
    ch = bot - top
    cw = right - left
    if cw / ch < 0.8:
        extra = (ch * 0.8 - cw) / 2
        left, right, cw = left - extra, right + extra, cw + 2 * extra
    left, top = max(0, left), max(0, top)
    right, bot = min(W, right), min(H, bot)
    crop = src.crop((int(left), int(top), int(right), int(bot)))
    # naikkan kualitas sedikit: sharpen ringan
    crop = crop.filter(ImageFilter.UnsharpMask(radius=1.6, percent=55, threshold=3))
    long_side = 1200
    if max(crop.size) > long_side:
        k = long_side / max(crop.size)
        crop = crop.resize((int(crop.width * k), int(crop.height * k)), Image.LANCZOS)
    os.makedirs(PUB, exist_ok=True)
    out = os.path.join(PUB, 'creator.png')
    crop.save(out, optimize=True)
    print('OK: %s (%dx%d)' % (out, crop.width, crop.height))
    ts = '''// Dihasilkan oleh scripts/crop_creator.py. Jangan diedit tangan.
// HAS_CREATOR=true karena public/creator.png sudah ada.
export const HAS_CREATOR = true;
// Posisi kartu foto (pecahan layar). Aman dari UI TikTok: bawah maksimum 0.80.
export const CREATOR = {f0: 552, f1: 688, x: 0.30, y: 0.42, w: 0.56};
'''
    open(os.path.join(OUT, 'src', 'creator.ts'), 'w').write(ts)
    print('OK: src/creator.ts -> HAS_CREATOR=true')
    if a.preview:
        crop.save(os.path.join(OUT, 'out', 'creator_preview.png'))
    return 0


if __name__ == '__main__':
    sys.exit(main())
