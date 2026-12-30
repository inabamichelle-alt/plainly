"""Makes src/plainly-sans.woff2: Atkinson Hyperlegible Next with a plain zero instead of the crossed one (SIL Open Font License 1.1).
The two half-moons inside the zero become one oval, built from the zero's own upper right curve, at every weight.
Usage: python3 tools/plain-zero.py <atkinson-hyperlegible-next-latin-wght-normal.woff2> src/plainly-sans.woff2   (needs fonttools and brotli)"""
import sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates
from fontTools.varLib.iup import iup_delta
f = TTFont(sys.argv[1]); glyf, gvar = f['glyf'], f['gvar'].variations
zero = f.getBestCmap()[0x30]
# The zero used in columns of amounts is built from this one, so it follows by itself
for n in [zero]:
    g = glyf[n]; pts, ends, flags = g.getCoordinates(glyf); pts = list(pts); a, b, _ = ends
    assert g.numberOfContours == 3, n
    # quarter: right, its curve, top. bottom and left are the other two extreme points
    c3 = list(range(b + 1, len(pts))); xs = max(pts[i][0] for i in c3); ys = max(pts[i][1] for i in c3)
    cur = c3; right = min((i for i in cur if pts[i][0] == xs and flags[i] & 1), key=lambda i: abs(pts[i][1] - 335)); top = next(i for i in cur if pts[i][1] == ys and flags[i] & 1)
    q = list(range(right, top + 1)); inner2 = range(a + 1, b + 1)
    bottom = min((i for i in inner2 if flags[i] & 1), key=lambda i: pts[i][1]); left = min((i for i in inner2 if flags[i] & 1), key=lambda i: pts[i][0])
    def build(p):
        cx, cy = p[top][0], p[right][1]; mx = lambda t: (2 * cx - t[0], t[1]); my = lambda t: (t[0], 2 * cy - t[1])
        Q = [p[i] for i in q]; ur = Q[:-1]; ul = [mx(t) for t in reversed(Q)][:-1]; ll = [mx(my(t)) for t in Q][:-1]; lr = [my(t) for t in reversed(Q)][:-1]
        return list(p[:a + 1]) + ur + ul + ll + lr
    fl = [flags[i] for i in q]; new = list(flags[:a + 1]) + fl[:-1] + fl[::-1][:-1] + fl[:-1] + fl[::-1][:-1]
    out = build(pts)
    for v in gvar[n]:
        d, ph = list(v.coordinates[:-4]), list(v.coordinates[-4:])
        if None in d: d = iup_delta(d, pts, list(ends))
        v.coordinates = [(round(x), round(y)) for x, y in build(d)] + ph
    g.coordinates = GlyphCoordinates([(round(x), round(y)) for x, y in out]); g.flags = type(g.flags)(new); g.endPtsOfContours = [a, len(out) - 1]; g.numberOfContours = 2
    if hasattr(g, 'program'): g.program.fromBytecode(b'')
    g.recalcBounds(glyf); print(n, 'quarter', [pts[i] for i in q], 'left', pts[left], 'bottom', pts[bottom])
for r in f['name'].names:
    if r.nameID in (1, 3, 4, 6, 16, 25): r.string = r.toUnicode().replace('Atkinson Hyperlegible Next', 'Plainly Sans').replace('AtkinsonHyperlegibleNext', 'PlainlySans')
f.flavor = 'woff2'; f.save(sys.argv[2])
