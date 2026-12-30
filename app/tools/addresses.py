"""Builds src/addresses.js from the free google-i18n-address package (Google's public address data).
Usage: python3 -I tools/addresses.py <unpacked package>/i18naddress/data names.json src/addresses.js"""
import json, os, re, sys
src, names, out = sys.argv[1:4]
names = json.load(open(names)); rows = {}; skipped = []
latin = lambda s: all(ord(c) < 0x250 or 0x1e00 <= ord(c) < 0x1f00 or c in '’ʻ‘' for c in s)
CODES = {'US', 'CA', 'AU', 'IT', 'BR'}  # these write the short code on an envelope
for f in sorted(os.listdir(src)):
    c = f[:-5].upper()
    if len(c) != 2 or c == 'ZZ': continue
    if names.get(c, c) == c or c in ('AC', 'TA'): skipped.append(c); continue
    d = json.load(open(os.path.join(src, f))); d = d.get(c, d)
    fmt = (d.get('lfmt') or d.get('fmt') or '%N%n%O%n%A%n%C').replace('%N', '').replace('%O', '').replace('%X', '')
    fmt = '|'.join(x.strip() for x in fmt.split('%n') if x.strip())
    keys = [x for x in (d.get('sub_keys') or '').split('~') if x]
    nm = next((x for x in ((d.get('sub_lnames') or '').split('~'), (d.get('sub_names') or '').split('~'), keys) if any(x) and latin(''.join(x))), [])
    if len(nm) < 2 or '%S' not in fmt: subs = ''
    elif c in CODES and len(keys) == len(nm): subs = '~'.join(f'{k}={n}' for k, n in zip(keys, nm))
    else: subs = '~'.join(nm)
    req = ''.join(x for x in (d.get('require') or 'AC') if x in 'ACDSZ' and '%' + x in fmt)
    rows[c] = [names[c], fmt, req, d.get('zip') or '', (d.get('zipex') or '').split(',')[0], '/'.join((d.get(k) or '') for k in ('locality_name_type', 'state_name_type', 'zip_name_type', 'sublocality_name_type')), subs]
for r in rows.values(): re.compile(r[3])
with open(out, 'w') as o:
    o.write("// Made by tools/addresses.py from Google's public address data, via google-i18n-address (BSD licence, Mirumee Software). Don't edit by hand.\n")
    o.write('// code: [name, lines on the envelope, required, postcode pattern, postcode example, names of city/region/postcode/district, regions]\nexport const ADDRESSES = ' + json.dumps(rows, ensure_ascii=False, separators=(',', ':')).replace('],"', '],\n"') + ';\n')
print(len(rows), 'countries, skipped', skipped)
