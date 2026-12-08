"""Rebuild the Betterway brandmark as clean vector art from the 2000px master render.

Organic shapes (the "b" silhouette, its highlight rim, the gold disc and the
tinted overlay) are traced with potrace from colour masks; the house is drawn
from measured geometry so its edges are perfectly straight. Every region gets
a gradient fitted to the pixels it covers, so the vector reproduces the
shading of the original.
"""
import json, sys
import numpy as np, cv2, potrace
from PIL import Image
from scipy.ndimage import gaussian_filter, median_filter, binary_fill_holes

SRC = sys.argv[1]
a = np.array(Image.open(SRC).convert('RGBA')).astype(float)
rgb = a[..., :3]
alpha = a[..., 3]
Hh, Ww = alpha.shape
yy, xx = np.mgrid[0:Hh, 0:Ww]

hsv = cv2.cvtColor(rgb.astype(np.uint8), cv2.COLOR_RGB2HSV).astype(int)
H, S, V = hsv[..., 0], hsv[..., 1], hsv[..., 2]

sil = gaussian_filter(alpha, 0.8) > 127
green_px = sil & (H >= 55) & (H <= 100) & (S > 110) & (V > 50)

# ---- geometry of the house (measured on the master) ----
AX, AY_OUT, AY_IN = 1038.5, 836.0, 954.0
SL = 267.0 / 303.5                     # roof slope
WALL_L, WALL_R, EAVE_Y, BASE_Y = 735.0, 1342.0, 1221.0, 1546.0
ux, uy = 1 / np.hypot(1, SL), SL / np.hypot(1, SL)   # unit along roof (right/down)
nx, ny = uy, ux                                     # normal, down-right on the left side
OUT_L = (648.0, AY_OUT + (AX - 648.0) * SL)
T = (AY_IN - AY_OUT) * ux                           # perpendicular thickness


def inner_y(x):
    return AY_IN + abs(x - AX) * SL


def eave_inner(outer, side):
    # walk along the normal from the outer corner until we meet the inner line
    ox, oy = outer
    dx = nx * side
    for t in np.linspace(0, 200, 20001):
        px, py = ox + dx * t, oy + ny * t
        if py >= inner_y(px):
            return px, py
    raise RuntimeError


OUT_R = (2 * AX - OUT_L[0], OUT_L[1])
IN_L = eave_inner(OUT_L, 1)
IN_R = (2 * AX - IN_L[0], IN_L[1])
roof = [OUT_L, (AX, AY_OUT), OUT_R, IN_R, (AX, AY_IN), IN_L]
body = [(WALL_L, EAVE_Y), (AX, AY_IN), (WALL_R, EAVE_Y), (WALL_R, BASE_Y), (WALL_L, BASE_Y)]
CHIM = (1227.0, 907.0, 1320.0, 1078.0, 7.0)
DOOR = (954.0, 1272.0, 1122.0, 1547.0, 5.0)
KNOB = (995.6, 1413.6, 16.4)


def poly_mask(pts, dil=0):
    m = np.zeros((Hh, Ww), np.uint8)
    cv2.fillPoly(m, [np.round(np.array(pts) * 4).astype(np.int32)], 1, shift=2)
    if dil:
        m = cv2.dilate(m, np.ones((2 * dil + 1, 2 * dil + 1), np.uint8))
    return m.astype(bool)


def rect_mask(r, dil=0):
    x0, y0, x1, y1, _ = r
    return poly_mask([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], dil)


house_cover = poly_mask(roof, 5) | poly_mask(body, 5) | rect_mask(CHIM, 5) | rect_mask(DOOR, 5)
house_core = poly_mask(roof) | poly_mask(body) | rect_mask(CHIM) | rect_mask(DOOR)

# ---- masks ----
warm = sil & ~green_px
warm = cv2.morphologyEx(warm.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)).astype(bool)
warm = binary_fill_holes(warm | (house_core & sil))
# The roof's left eave sits on top of the green stem: keep it out of the disc.
lab_n, lab = cv2.connectedComponents((warm & ~poly_mask(roof, 2)).astype(np.uint8))
sizes = [(lab == i).sum() for i in range(1, lab_n)]
disc = lab == (1 + int(np.argmax(sizes)))
disc = binary_fill_holes(disc | (house_core & ~poly_mask(roof) & sil) )
disc = disc | (poly_mask(roof) & (xx >= 690) & sil)
disc = cv2.morphologyEx(disc.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)).astype(bool)

# ---- the "b" is three stacked copies of the silhouette ----
MID_T = (-24.0, 12.0)
BODY_T = (-68.0, 24.0)
STEM_CUT = 586.0
STEM_Y = 1068.0
CB = (1041.0, 1190.0, 471.0)      # inner bowl arc
CO = (1038.0, 415.0, 814.0)       # tinted overlay arc


def shifted(m, t):
    M = np.float32([[1, 0, t[0]], [0, 1, t[1]]])
    return cv2.warpAffine(m.astype(np.uint8), M, (Ww, Hh), flags=cv2.INTER_NEAREST).astype(bool)


def disk(c):
    return (xx - c[0]) ** 2 + (yy - c[1]) ** 2 <= c[2] ** 2


mid = sil & shifted(sil, MID_T)
body_g = sil & ((shifted(sil, BODY_T) & ((xx <= STEM_CUT) | (yy >= STEM_Y))) | disk(CB))
ov = disc & disk(CO)

# ---- tracing ----
def fmt(v):
    s = f'{v:.1f}'
    return s[:-2] if s.endswith('.0') else s


def trace(mask, alphamax=1.0, smooth=1.2):
    m = gaussian_filter(mask.astype(float), smooth) > 0.5
    p = potrace.Bitmap(~m).trace(turdsize=50, alphamax=alphamax, opticurve=True, opttolerance=0.4)
    out = []
    for c in p.curves:
        sp = c.start_point
        d = [f'M{fmt(sp.x)} {fmt(sp.y)}']
        for s in c.segments:
            if s.is_corner:
                d.append(f'L{fmt(s.c.x)} {fmt(s.c.y)}L{fmt(s.end_point.x)} {fmt(s.end_point.y)}')
            else:
                d.append(f'C{fmt(s.c1.x)} {fmt(s.c1.y)} {fmt(s.c2.x)} {fmt(s.c2.y)} {fmt(s.end_point.x)} {fmt(s.end_point.y)}')
        d.append('Z')
        out.append(''.join(d))
    return ''.join(out)


# ---- gradient fitting ----
def hexc(c):
    c = np.clip(np.round(c), 0, 255).astype(int)
    return '#%02X%02X%02X' % tuple(c)


def fit_grad(mask, gid, nstops=7, erode=4):
    m = cv2.erode(mask.astype(np.uint8), np.ones((2 * erode + 1,) * 2, np.uint8)).astype(bool) if erode else mask
    ys, xs = np.where(m)
    cols = rgb[ys, xs]
    L = cols @ np.array([0.3, 0.59, 0.11])
    A = np.c_[np.ones(len(xs)), xs, ys]
    c, *_ = np.linalg.lstsq(A, L, rcond=None)
    d = np.array([c[1], c[2]])
    d = d / (np.linalg.norm(d) + 1e-9)
    t = xs * d[0] + ys * d[1]
    t0, t1 = np.percentile(t, 0.5), np.percentile(t, 99.5)
    edges = np.linspace(t0, t1, nstops + 1)
    stops = []
    for i in range(nstops):
        sel = (t >= edges[i]) & (t <= edges[i + 1])
        if sel.sum() < 20:
            continue
        stops.append(((i + 0.5) / nstops, np.median(cols[sel], axis=0)))
    # anchor ends
    cx, cy = xs.mean(), ys.mean()
    tc = cx * d[0] + cy * d[1]
    p0 = (cx + d[0] * (t0 - tc), cy + d[1] * (t0 - tc))
    p1 = (cx + d[0] * (t1 - tc), cy + d[1] * (t1 - tc))
    st = ''.join(f'<stop offset="{o:.3f}" stop-color="{hexc(col)}"/>' for o, col in stops)
    return (f'<linearGradient id="{gid}" gradientUnits="userSpaceOnUse" x1="{fmt(p0[0])}" y1="{fmt(p0[1])}" '
            f'x2="{fmt(p1[0])}" y2="{fmt(p1[1])}">{st}</linearGradient>')


def P(pts):
    return 'M' + 'L'.join(f'{fmt(x)} {fmt(y)}' for x, y in pts) + 'Z'


def rrect(r):
    x0, y0, x1, y1, rr = r
    return (f'M{fmt(x0 + rr)} {fmt(y0)}H{fmt(x1 - rr)}Q{fmt(x1)} {fmt(y0)} {fmt(x1)} {fmt(y0 + rr)}'
            f'V{fmt(y1 - rr)}Q{fmt(x1)} {fmt(y1)} {fmt(x1 - rr)} {fmt(y1)}H{fmt(x0 + rr)}'
            f'Q{fmt(x0)} {fmt(y1)} {fmt(x0)} {fmt(y1 - rr)}V{fmt(y0 + rr)}Q{fmt(x0)} {fmt(y0)} {fmt(x0 + rr)} {fmt(y0)}Z')


disc_only = disc & ~ov & ~house_cover
door_m = rect_mask(DOOR) & ~poly_mask([(KNOB[0] - 25, KNOB[1] - 25), (KNOB[0] + 25, KNOB[1] - 25), (KNOB[0] + 25, KNOB[1] + 25), (KNOB[0] - 25, KNOB[1] + 25)])
grads = [
    fit_grad(green_px & ~mid, 'bwE', 5, 2),
    fit_grad(green_px & mid & ~body_g, 'bwM', 7, 3),
    fit_grad(green_px & body_g, 'bwG', 7),
    fit_grad(disc_only, 'bwD', 9),
    fit_grad(ov & ~house_cover & green_px.__invert__(), 'bwO', 7, 3),
    fit_grad(poly_mask(roof) & ~rect_mask(CHIM, 3), 'bwF', 7, 6),
    fit_grad(rect_mask(CHIM), 'bwC', 5, 6),
    fit_grad(door_m, 'bwK', 6, 6),
]
house_dark = hexc(np.median(rgb[poly_mask(body) & ~rect_mask(DOOR, 6)], axis=0))

shapes = dict(
    sil=trace(sil), disc=trace(disc), mid_t=MID_T, body_t=BODY_T, cut=STEM_CUT, cut_y=STEM_Y, cb=CB, co=CO,
    roof=P(roof), body=P(body), chim=rrect(CHIM), door=rrect(DOOR), knob=KNOB,
    grads=grads, dark=house_dark,
)
json.dump(shapes, open(sys.argv[2], 'w'))
print('ok', {k: len(v) for k, v in shapes.items() if isinstance(v, str)}, house_dark)
