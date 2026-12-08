import json, os, sys
sys.argv = [sys.argv[0], 'shapes.json'] + sys.argv[1:]
from assemble import mark, f

OUT = sys.argv[2]
os.makedirs(OUT, exist_ok=True)
WH = json.load(open('word_h.json'))
WS = json.load(open('word_s.json'))
INK = '#060E19'


def grad(W, gid):
    g = W['grad']
    st = ''.join(f'<stop offset="{o:.2f}" stop-color="{c}"/>' for o, c in g['stops'])
    return (f'<linearGradient id="{gid}" gradientUnits="userSpaceOnUse" x1="{f(g["p0"][0])}" y1="{f(g["p0"][1])}" '
            f'x2="{f(g["p1"][0])}" y2="{f(g["p1"][1])}">{st}</linearGradient>')


def svg(vb, defs, body, title, w=None, h=None):
    x, y, ww, hh = vb
    w = w or ww
    h = h or hh
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{f(x)} {f(y)} {f(ww)} {f(hh)}" width="{f(w)}" height="{f(h)}" '
            f'role="img" aria-label="{title}"><title>{title}</title><defs>{defs}</defs>{body}</svg>\n')


def placed(s, tx, ty, house, prefix):
    d, b = mark(house, prefix)
    return d, f'<g transform="matrix({s:.5f} 0 0 {s:.5f} {tx:.2f} {ty:.2f})">{b}</g>'


# master mark bbox in 2000 space (from 2.webp): green x 312..1682, top 125
def fit(green_x0, green_x1, top):
    s = (green_x1 - green_x0) / 1370.0
    return s, green_x0 - 312 * s, top - 125 * s


files = {}

# ---- icon (transparent, house dark) ----
for name, house in [('icon', 'dark'), ('icon-light', 'light')]:
    d, b = mark(house, 'i')
    files[f'{name}.svg'] = svg((113, 110, 1780, 1780), d, b, 'Betterway Mortgages', 512, 512)

# ---- horizontal ----
s, tx, ty = 339 / 1370.0, 87 - 312 * 339 / 1370.0, 51 - 125 * 339 / 1370.0
for name, house, txt in [('logo-horizontal-light', 'light', INK), ('logo-horizontal-dark', 'dark', '#FFFFFF')]:
    d, b = placed(s, tx, ty, house, 'h')
    d += grad(WH, 'hW')
    b += f'<path fill="{txt}" d="{WH["top"]}"/><path fill="url(#hW)" d="{WH["bot"]}"/>'
    files[f'{name}.svg'] = svg((78, 35, 1578, 465), d, b, 'Betterway Mortgages', 1120, 330)

# ---- stacked ----
s2 = 753 / 1370.0
tx2, ty2 = 617 - 312 * s2, 182 - 125 * s2
for name, house, txt in [('logo-stacked-light', 'light', INK), ('logo-stacked-dark', 'dark', '#FFFFFF')]:
    d, b = placed(s2, tx2, ty2, house, 'v')
    d += grad(WS, 'vW')
    b += f'<path fill="{txt}" d="{WS["top"]}"/><path fill="url(#vW)" d="{WS["bot"]}"/>'
    files[f'{name}.svg'] = svg((302, 160, 1410, 1530), d, b, 'Betterway Mortgages', 705, 765)

# ---- app icon (navy squircle, gold rim) ----
s3 = 1124 / 1370.0
tx3, ty3 = 445 - 312 * s3, 283 - 125 * s3
d, b = placed(s3, tx3, ty3, 'dark', 'a')
d += ('<linearGradient id="aRim" x1="0" y1="0" x2="1" y2="1">'
      '<stop offset="0" stop-color="#F8E6A8"/><stop offset=".45" stop-color="#E3C27A"/>'
      '<stop offset=".8" stop-color="#C39A45"/><stop offset="1" stop-color="#A47828"/></linearGradient>'
      '<linearGradient id="aBg" x1="0" y1="0" x2="1" y2="1">'
      '<stop offset="0" stop-color="#12233D"/><stop offset=".55" stop-color="#0D1A2E"/>'
      '<stop offset="1" stop-color="#07101C"/></linearGradient>')
bg = ('<rect x="12" y="12" width="1976" height="1976" rx="450" fill="url(#aRim)"/>'
      '<rect x="49" y="49" width="1902" height="1902" rx="413" fill="url(#aBg)"/>')
files['app-icon.svg'] = svg((0, 0, 2000, 2000), d, bg + b, 'Betterway Mortgages', 512, 512)

def bleed(scale, name):
    sz = 2000 * scale
    s4 = 1124 / 1370.0 * scale
    w = 1381 * s4; h = 1749 * s4          # mark extents (x 312..1694, y 125..1874)
    tx = (2000 - w) / 2 - 312 * s4; ty = (2000 - h) / 2 - 125 * s4
    d, b = placed(s4, tx, ty, 'dark', 'm')
    d += ('<linearGradient id="mBg" x1="0" y1="0" x2="1" y2="1">'
          '<stop offset="0" stop-color="#12233D"/><stop offset=".55" stop-color="#0D1A2E"/>'
          '<stop offset="1" stop-color="#07101C"/></linearGradient>')
    files[name] = svg((0, 0, 2000, 2000), d, '<rect width="2000" height="2000" fill="url(#mBg)"/>' + b, 'Betterway Mortgages', 512, 512)


bleed(1.0, 'touch-icon.svg')
bleed(0.78, 'maskable-icon.svg')

# monochrome mask icon for Safari pinned tabs: silhouette with the house knocked out
S = json.load(open('shapes.json'))
files['safari-pinned-tab.svg'] = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="113 110 1780 1780" width="512" height="512">'
    f'<path fill="#000" fill-rule="evenodd" d="{S["sil"]}{S["body"]}"/></svg>\n')

for k, v in files.items():
    open(os.path.join(OUT, k), 'w').write(v)
    print(k, len(v))
