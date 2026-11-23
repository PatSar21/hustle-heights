"""Converts a WOFF 1.0 font to TTF (stdlib only). usage: python3 woff2ttf.py in.woff out.ttf"""
import struct, sys, zlib

src, dst = sys.argv[1], sys.argv[2]
data = open(src, 'rb').read()
sig, flavor, length, num, _, total_sfnt, *_ = struct.unpack('>4sIIHHI', data[:20]) + (None,)
assert sig == b'wOFF', 'not a WOFF 1.0 file'
tables = []
for i in range(num):
    tag, off, clen, olen, csum = struct.unpack('>4sIIII', data[44 + i * 20:64 + i * 20])
    raw = data[off:off + clen]
    tables.append((tag, csum, zlib.decompress(raw) if clen < olen else raw))
tables.sort(key=lambda t: t[0])
es = max(k for k in range(16) if 2 ** k <= num)
sr = 2 ** es * 16
out = bytearray(struct.pack('>IHHHH', flavor, num, sr, es, num * 16 - sr))
off = 12 + 16 * num
body = bytearray()
for tag, csum, t in tables:
    out += struct.pack('>4sIII', tag, csum, off + len(body), len(t))
    body += t + b'\0' * ((4 - len(t) % 4) % 4)
open(dst, 'wb').write(bytes(out + body))
print('wrote', dst)
