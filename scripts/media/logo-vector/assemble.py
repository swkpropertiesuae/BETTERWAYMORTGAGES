import json, sys
S = json.load(open(sys.argv[1]))


def f(v):
    s = f'{v:.1f}'
    return s[:-2] if s.endswith('.0') else s


def mark(house='dark', prefix='bw'):
    """Return (defs, body) for the brandmark in master coordinates (2000 space)."""
    hc = '#FFFFFF'  # house is always white: a dark house read as a black hole on dark backgrounds
    grads = ''.join(g.replace('id="bw', f'id="{prefix}') for g in S['grads'])
    kx, ky, kr = S['knob']
    u = lambda n: f'url(#{prefix}{n})'
    mt, bt, cut, cb, co = S['mid_t'], S['body_t'], S['cut'], S['cb'], S['co']
    defs = (
        grads
        + f'<path id="{prefix}s" d="{S["sil"]}"/>'
        + f'<clipPath id="{prefix}cs"><use href="#{prefix}s"/></clipPath>'
        + f'<clipPath id="{prefix}cl"><path d="M0 0H{f(cut)}V{f(S["cut_y"])}H2000V2000H0Z"/></clipPath>'
        + f'<clipPath id="{prefix}cd"><path d="{S["disc"]}"/></clipPath>'
    )
    body = (
        f'<use href="#{prefix}s" fill="{u("E")}"/>'
        f'<g clip-path="{u("cs")}">'
        f'<use href="#{prefix}s" fill="{u("M")}" transform="translate({f(mt[0])} {f(mt[1])})"/>'
        f'<g fill="{u("G")}"><g clip-path="{u("cl")}"><use href="#{prefix}s" transform="translate({f(bt[0])} {f(bt[1])})"/></g>'
        f'<circle cx="{f(cb[0])}" cy="{f(cb[1])}" r="{f(cb[2])}"/></g>'
        f'</g>'
        f'<path fill="{u("D")}" d="{S["disc"]}"/>'
        f'<circle clip-path="{u("cd")}" fill="{u("O")}" cx="{f(co[0])}" cy="{f(co[1])}" r="{f(co[2])}"/>'
        f'<path fill="{hc}" d="{S["body"]}"/>'
        f'<path fill="{u("F")}" d="{S["roof"]}"/>'
        f'<path fill="{u("C")}" d="{S["chim"]}"/>'
        f'<path fill="{u("K")}" d="{S["door"]}"/>'
        f'<circle fill="{hc}" cx="{kx}" cy="{ky}" r="{kr}"/>'
    )
    return defs, body


if __name__ == '__main__':
    d, b = mark(sys.argv[3] if len(sys.argv) > 3 else 'dark')
    open(sys.argv[2], 'w').write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 2000" width="2000" height="2000">'
        f'<defs>{d}</defs>{b}</svg>')
