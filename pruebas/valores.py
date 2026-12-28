# python -I pruebas/valores.py [archivo]   Rehace cada valor suelto de una función escrito en una solución: si dice $f(x)=x^2-3x$ y después $f(2)=-2$,
# pone el 2 y mira si sale. Vale también para f', f'', g, el coste, el beneficio… y para las de dos letras, f(x,y), con el punto o con el nombre del vértice, f(A).
# Compara con todas las fórmulas que esa solución da a esa función (puede ser a trozos) y avisa si no sale con ninguna. Las que llevan un parámetro sin valor, se las salta.
import re, sys, os, glob
sys.argv, ARG = sys.argv[:1] + ['-nada-'], (sys.argv[1] if len(sys.argv) > 1 else ''); AQUI = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(AQUI, 'igualdades.py'), encoding='utf8').read().split("n = 0; mal = []")[0].replace('__file__', repr(os.path.join(AQUI, 'igualdades.py'))))
# no son fallos: en la misma solución hay otra función con el mismo nombre
ADREDE = {'mat:3.28.2', 'cs:26.4.4', 'mat:3.25.4'}
NOM = r"(?<![A-Za-z\\{_])([A-Za-z](?:'{1,3})?)"; TRO = r"\s*(?:\\left)?\(\s*"; FIN = r"\s*(?:\\right)?\)"
corta = lambda t: re.split(r'\\(?:quad|qquad|text|Rightarrow|implies|to|iff|in|le|ge|ne|lt|gt|geq|leq|neq|Leftrightarrow|begin)(?![a-zA-Z])|(?<![<>])(?:=|\\approx|\\simeq|\\equiv|\\Longrightarrow)|[;:]|,(?!\})\s*(?=[^\d\s])|,\s|\.\s*$', t)[0].strip().rstrip('.,')
def pon(e, v):  # cambia cada letra por su número
    e = re.sub(r'\\(sin|cos|tan)\s*(\d+)\s*([a-z])(?![a-z])', r'\\\1(\2*\3)', e)
    for k, x in v.items(): e = re.sub(r'(?<![A-Za-z\\])' + k + r'(?![A-Za-z])|(?<=\\cdot)' + k + r'|(?<=\\cos|\\sin|\\tan)\s*' + k + r'|(?<=\\ln)\s*' + k, lambda _: f'({x})', e)
    return e
def val(t):
    try: return ev(t)[0]
    except Exception: return None
def trozos(p, t):
    if p.endswith('explicaciones.js'): return re.split(r'(?="(?:mat|cs):\d)', t)
    return re.split(r'(?m)(?=^#+ |^caz|^gen|^caso)', t)
tot = 0; mal = []
for f in sorted(p for g in ('data/explicaciones.js', 'data/pau/*.js', 'js/temas/*.js', 'js/fondo/*.js', 'js/ejercicios/*.js', 'data/repertorio.js', 'data/formulas/*.js') for p in glob.glob(os.path.join(R, g))):
    if ARG and not os.path.basename(f).startswith(ARG): continue
    for tr in trozos(f, open(f, encoding='utf8').read()):
        tr = tr.replace('\\\\', '\\') if f.endswith('explicaciones.js') or '\\\\frac' in tr else tr; D = {}; V = {}
        for x in re.finditer(NOM + TRO + r'([a-zA-Z])(?:\s*,\s*([a-zA-Z]))?' + FIN + r'\s*=', tr):
            resto = tr[x.end():].split('$')[0]; trz = []
            for e in re.split(r'(?<![<>])=|\\approx|\\simeq', resto):  # f(x)=x(x-1)=x^2-x: valen las dos
                e = corta(e)
                if e: trz.append(e)
            D.setdefault((x[1], 2 if x[3] else 1), []).extend((x[2], x[3], e) for e in trz)
        for x in re.finditer(r"\\begin\{cases\}(.*?)\\end\{cases\}", tr, re.S):  # a trozos
            c = re.search(NOM + TRO + r'([a-zA-Z])' + FIN + r'\s*=\s*$', tr[:x.start()])
            if c: D.setdefault((c[1], 1), []).extend((c[2], None, corta(l.split('&')[0])) for l in re.split(r'\\\\', x[1]))
        num = r'(-?(?:\\[dt]?frac\{[^{}]+\}\{[^{}]+\}|\\[dt]?frac\d\d|\d[\d.]*(?:\{,\}\d+)?|e|\\pi|\\sqrt\{?\d+\}?))'
        for x in re.finditer(r"(?<![A-Za-z\\])([A-Z]'?)\s*(?:\\left)?\(\s*" + num + r'\s*[,;]\s*(?:\\ )?\s*' + num + FIN, tr): V.setdefault(x[1], []).append((x[2], x[3]))
        for x in re.finditer(NOM + TRO + r'(?:' + num + r'(?:\s*[,;]\s*' + num + r')?|([A-Z]\'?))' + FIN + r'\s*(?:=|\\approx)\s*([^$]*)', tr):
            if tr[:x.start()].rstrip()[-1:] in ('-', '+'): continue  # «F(2)-F(1)=3» no dice cuánto vale F(1)
            dos = bool(x[3] or x[4]); d = D.get((x[1], 2 if dos else 1))
            if not d or (x[4] and x[4] not in V): continue
            vs = [val(p) for p in [corta(q) for q in re.split(r'(?<![<>])=|\\approx|\\simeq', x[5])] if p]; vs = [v for v in vs if v is not None]
            if not vs: continue
            puntos = V[x[4]] if x[4] else [(x[2], x[3])]; sal = []; dudosa = False
            for a, b, e in d:
                if not re.search(r'(?<![A-Za-z\\])[' + a + (b or a) + r'](?![A-Za-z])|\\(?:cdot|cos|sin|tan|ln)\s*[' + a + (b or a) + r'](?![a-z])', e): continue  # «f'(x)=0» es una ecuación, no una fórmula
                for p in puntos:
                    r = val(pon(e, {a: p[0], **({b: p[1]} if b else {})}))
                    if r is None: dudosa = True  # lleva un parámetro o algo que no se sabe leer
                    else: sal.append(r)
            if not sal or (dudosa and not any(abs(r - vs[0]) <= max(abs(r), abs(vs[0])) * .013 + .006 for r in sal)): continue
            tot += 1
            if not any(abs(r - v) <= max(abs(r), abs(v)) * .013 + .006 for r in sal for v in vs[:1]): mal.append(f"{os.path.relpath(f, R)} {tr[:14].strip()!r}: {x[0][:70]}  sale {', '.join(sorted({f'{r:.5g}' for r in sal}))[:60]}")
mal = [m for m in mal if not any(a in m for a in ADREDE)]
print('\n'.join(mal)); print(f'{tot} valores rehechos'); print('MAL' if mal or not tot else 'BIEN'); sys.exit(1 if mal or not tot else 0)
