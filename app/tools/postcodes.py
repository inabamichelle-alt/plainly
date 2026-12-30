"""Builds src/postcodes.js from GeoNames postal code files (CC BY 4.0, mirrored in github.com/symerio/postal-codes-data).
Usage: python3 -I tools/postcodes.py <folder with FR.txt ...> src/addresses.js src/postcodes.json"""
import base64, collections, json, re, sys, unicodedata, zlib
D, adr, out = sys.argv[1:4]
A = json.loads(re.search(r'ADDRESSES = (\{.*\});', open(adr, encoding='utf8').read(), re.S)[1])
plain = lambda s: re.sub(r'[^a-z]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
LEN = {'FR': 5, 'BE': 4, 'DE': 5, 'ES': 5, 'PT': 4, 'IT': 5, 'NL': 4, 'LU': 4, 'IE': 3, 'AT': 4, 'US': 5, 'CH': 4}
res = {}
for c, n in LEN.items():
    keys = {}
    for x in A[c][6].split('~') if A[c][6] else []:
        k, _, name = x.partition('='); keys[plain(k)] = k; keys[plain(name or k)] = k
    z = collections.defaultdict(collections.Counter); reg = collections.defaultdict(collections.Counter); miss = collections.Counter()
    if c == 'ES': keys.update({'acoruna': 'La Coruña', 'lleida': 'Lérida', 'baleares': 'Islas Baleares'})
    for line in open(f'{D}/{c}.txt', encoding='utf8'):
        r = line.rstrip('\n').split('\t')
        if 'CEDEX' in r[1].upper() or 'CEDEX' in r[2].upper(): continue
        code = re.sub(r'^[A-Z]{1,2}-', '', r[1])[:n]
        town = {'AT': r[7], 'ES': r[7], 'PT': r[5]}.get(c) or r[2]
        town = re.sub(r'\s+', ' ', town).strip()
        if c == 'FR': town = re.sub(r' \d{2}$', '', town)
        if c == 'AT' and town.startswith('Gemeindebezirk'): town = 'Wien'
        if c == 'IE': town = re.sub(r' city .*', '', town)
        z[code][town] += 1
        if c == 'IE' and code[0] == 'D': reg[code]['Co. Dublin'] += 1
        if keys and c != 'IE':
            k = next((keys[plain(x)] for x in (r[6] if c == 'IT' else '', r[4], r[5], *r[5].split('/'), r[3]) if x and plain(x) in keys), None)
            if k: reg[code][k] += 1
            else: miss[r[5] or r[3]] += 1
    rows = []; last = ''
    for code in sorted(z):
        g = reg[code].most_common(1)[0][0] if reg[code] else ''
        rows.append(code + ('' if g == last else '@' + g) + '|' + '^'.join(sorted(z[code], key=plain) if len(z[code]) > 1 else z[code])); last = g
    res[c] = '\n'.join(rows); cnt = [len(v) for v in z.values()]
    b = len(base64.b64encode(zlib.compress(res[c].encode(), 9)))
    print(c, len(z), 'codes, one town %d%%' % (100 * sum(x == 1 for x in cnt) / len(cnt)), 'most', max(cnt), 'KB', b // 1024, 'no region', dict(miss.most_common(12)))
def z(s):
    o = zlib.compressobj(9, zlib.DEFLATED, -15); return base64.b64encode(o.compress(s.encode()) + o.flush()).decode()
# {country: [characters that count, compressed text]}, one line per postcode: code@region|town^town
json.dump({c: [LEN[c], z(res[c])] for c in res}, open(out, 'w'), separators=(',', ':'))
