"""Antes de publicar: pone en sw.js una VERSION nueva según el contenido. Sin esto, el iPhone no se entera de los cambios."""
import re, hashlib, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
s = open('sw.js', encoding='utf8').read()
fs = [f for f in re.findall(r"'([^']+)'", s[s.index('FILES'):s.index('];')]) if f != './']
h = hashlib.sha256(b''.join(open(f, 'rb').read() for f in fs)).hexdigest()[:10]
s = re.sub(r"VERSION = '[^']+'", "VERSION = 'zack-%s'" % h, s); open('sw.js', 'w', encoding='utf8').write(s)
print('zack-' + h, sum(os.path.getsize(f) for f in fs) // 1024, 'KB')
