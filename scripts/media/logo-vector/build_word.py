"""Outline the wordmark in Lato and fit each glyph to the master render."""
import json, sys
import numpy as np
from PIL import Image
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

LATO = 'lato/package/files/lato-latin-{}-normal.woff'


def runs(mask):
    cols = mask.any(0)
    out, s = [], None
    for x, c in enumerate(cols):
        if c and s is None:
            s = x
        if not c and s is not None:
            out.append((s, x - 1)); s = None
    return out


def ink_boxes(mask):
    res = []
    for s, e in runs(mask):
        sub = mask[:, s:e + 1]
        ys = np.where(sub.any(1))[0]
        # subpixel-ish edges from coverage
        res.append((s, e + 1, ys.min(), ys.max() + 1))
    return res


def glyphs_for(font, text):
    cmap = font.getBestCmap()
    gs = font.getGlyphSet()
    out = []
    for ch in text:
        g = gs[cmap[ord(ch)]]
        bp = BoundsPen(gs); g.draw(bp)
        out.append((g, bp.bounds))
    return out, gs


def place(font, text, boxes, baseline_px):
    gl, gs = glyphs_for(font, text)
    # one scale for the whole word: fit glyph heights
    hs = np.array([b[3] - b[1] for _, b in gl], float)
    ph = np.array([bx[3] - bx[2] for bx in boxes], float)
    ws = np.array([b[2] - b[0] for _, b in gl], float)
    pw = np.array([bx[1] - bx[0] for bx in boxes], float)
    k = (np.sum(hs * ph) + np.sum(ws * pw)) / (np.sum(hs * hs) + np.sum(ws * ws))
    d = []
    for (g, b), bx in zip(gl, boxes):
        # centre each glyph on its measured ink box horizontally
        cx_px = (bx[0] + bx[1]) / 2
        cx_f = (b[0] + b[2]) / 2
        tx = cx_px - cx_f * k
        pen = SVGPathPen(gs, ntos=lambda v: ('%.1f' % v).rstrip('0').rstrip('.'))
        tp = TransformPen(pen, (k, 0, 0, -k, tx, baseline_px))
        g.draw(tp)
        d.append(pen.getCommands())
    return ''.join(d), k


if __name__ == '__main__':
    src, out, xmin, ymin = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
    a = np.array(Image.open(src).convert('RGBA')).astype(int)
    al = a[..., 3] > 127
    V = a[..., :3].max(-1)
    region = np.zeros_like(al); region[ymin:, xmin:] = True
    dark = al & (V < 70) & region
    gold = al & ~dark & region
    gy = np.where(gold.any(1))[0]
    # gold rows belonging to MORTGAGES = the band below the dark word
    dy = np.where(dark.any(1))[0]
    gold[:dy.max() - 5] = False
    db = ink_boxes(dark)
    gb = ink_boxes(gold)
    assert len(db) == 9 and len(gb) == 9, (len(db), len(gb))
    f900 = TTFont(LATO.format(900)); f700 = TTFont(LATO.format(700))
    base1 = float(db[5][3])          # flat foot of the "r"
    top, k1 = place(f900, 'betterway', db, base1)
    base2 = float(max(bx[3] for bx in gb))
    bot, k2 = place(f700, 'MORTGAGES', gb, base2)
    # gold gradient fitted on MORTGAGES
    from scipy.ndimage import binary_erosion
    m = binary_erosion(a[..., 3] > 250, iterations=2) & gold
    ys, xs = np.where(m); c = a[ys, xs, :3].astype(float)
    L = c @ np.array([.3, .59, .11])
    kk, *_ = np.linalg.lstsq(np.c_[np.ones(len(xs)), xs, ys], L, rcond=None)
    d = np.array([kk[1], kk[2]]); d /= np.linalg.norm(d)
    t = xs * d[0] + ys * d[1]
    t0, t1 = np.percentile(t, 0.5), np.percentile(t, 99.5)
    stops = []
    for i in range(5):
        e0, e1 = t0 + (t1 - t0) * i / 5, t0 + (t1 - t0) * (i + 1) / 5
        sel = (t >= e0) & (t <= e1)
        col = np.median(c[sel], 0)
        stops.append(((i + .5) / 5, '#%02X%02X%02X' % tuple(int(round(v)) for v in col)))
    cx, cy = xs.mean(), ys.mean(); tc = cx * d[0] + cy * d[1]
    p0 = (cx + d[0] * (t0 - tc), cy + d[1] * (t0 - tc)); p1 = (cx + d[0] * (t1 - tc), cy + d[1] * (t1 - tc))
    json.dump(dict(top=top, bot=bot, k1=k1, k2=k2, grad=dict(p0=p0, p1=p1, stops=stops),
                   ink=[int(min(b[0] for b in db + gb)), int(min(b[2] for b in db)), int(max(b[1] for b in db + gb)), int(max(b[3] for b in db))]),
              open(out, 'w'))
    print('ok', k1, k2, base1, base2, stops)
