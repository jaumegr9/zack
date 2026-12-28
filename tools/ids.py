"""Escribe el id permanente en cada linea y estacion que no lo tenga. Un id ya escrito NO se cambia nunca:
el progreso se guarda con el. Una estacion nueva recibe el siguiente numero libre, este donde este."""
import re, glob, os
fs = sorted(glob.glob(os.path.join(os.path.dirname(__file__), '..', 'data', 's*.js')), key=lambda f: int(re.findall(r'(\d+)\.js', f)[0]))
txt = {f: open(f, encoding='utf8').read() for f in fs}
allt = ''.join(txt.values())
mx = lambda p: max([int(x) for x in re.findall(r"id: '%s(\d+)'" % p, allt)] + [0])
nu, ns = mx('u'), mx('s')
for f in fs:
    def sec(m):
        global ns; ns += 1; return "Z.section({ id: 's%d', " % ns
    def uni(m):
        global nu; nu += 1; return "Z.unit({ id: 'u%d', " % nu
    t = re.sub(r"Z\.section\(\{ (?!id:)", sec, txt[f]); t = re.sub(r"Z\.unit\(\{ (?!id:)", uni, t)
    if t != txt[f]: open(f, 'w', encoding='utf8').write(t); print(os.path.basename(f), 'actualizado')
