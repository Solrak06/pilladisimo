// node pruebas/organica.mjs   Química orgánica: nombres y fórmulas de examen, nombres mal puestos, y cientos de compuestos al azar que tienen que ir y volver
import { createRequire } from 'module'; const O = createRequire(import.meta.url)('../js/organica.js'); let mal = 0, n = 0; const di = (...x) => { mal++; console.log('MAL', ...x); };
// nombre = fórmula. A la ida y a la vuelta
for (const l of `2-metilbutan-2-ol = CH3–C(OH)(CH3)–CH2–CH3
ácido 2-metilpropanoico = CH3–CH(CH3)–COOH
pent-2-eno = CH3–CH=CH–CH2–CH3
buta-1,3-dieno = CH2=CH–CH=CH2
but-1-en-3-ino = CH2=CH–C≡CH
propenal = CH2=CH–CHO
ácido propenoico = CH2=CH–COOH
butanona = CH3–CO–CH2–CH3
3-metilpentan-2-ona = CH3–CO–CH(CH3)–CH2–CH3
etanoato de etilo = CH3–COO–CH2–CH3
metanoato de metilo = HCOO–CH3
propano-1,2,3-triol = CH2OH–CH(OH)–CH2OH
propan-1-amina = CH3–CH2–CH2NH2
etilmetilamina = CH3–NH–CH2–CH3
trimetilamina = CH3–N(CH3)–CH3
N-metilpropanamida = CH3–CH2–CO–NH–CH3
etanamida = CH3–CONH2
propanonitrilo = CH3–CH2–CN
etil metil éter = CH3–O–CH2–CH3
1,2-dicloroetano = CH2Cl–CH2Cl
2-bromo-2-metilpropano = CH3–CBr(CH3)–CH3
ácido 2-hidroxipropanoico = CH3–CH(OH)–COOH
ácido etanodioico = HOOC–COOH
4-metilpent-2-ino = CH3–C≡C–CH(CH3)–CH3
ácido benzoico = C6H5–COOH
fenol = C6H5–OH
hexano-2,4-diona = CH3–CO–CH2–CO–CH2–CH3
ácido 3-cloro-2-metilbutanoico = CH3–CHCl–CH(CH3)–COOH
3-etil-2-metilhexano = CH3–CH(CH3)–CH(CH2CH3)–CH2–CH2–CH3
etanoato de 3-metilbutilo = CH3–COO–CH2–CH2–CH(CH3)–CH3
metanoato de isopropilo = HCOO–CH(CH3)–CH3
isopropil metil éter = CH3–O–CH(CH3)–CH3`.split('\n')) { const [a, f] = l.trim().split(' = '), x = O.deNombre(a), y = O.deFormula(f); n += 2; if (!x || x.f !== f || x.bien) di(a, x && x.f, x && x.bien); if (!y || y.n !== a) di(f, y && (y.error || y.n)); }
// la forma antigua y los nombres de siempre
for (const l of '2-penteno = pent-2-eno ; 2-metil-2-butanol = 2-metilbutan-2-ol ; 1,3-butadieno = buta-1,3-dieno ; acetona = propanona ; 3-buten-2-ol = but-3-en-2-ol ; glicerina = propano-1,2,3-triol ; acido acetico = ácido etanoico ; 2-pentanona = pentan-2-ona ; N-metiletanamina = etilmetilamina ; tolueno = metilbenceno ; metoxietano = etil metil éter'.split(' ; ')) { const [a, b] = l.split(' = '), x = O.deNombre(a); n++; if (!x || x.n !== b || x.bien) di(a, x && x.n, x && x.bien); }
// nombres mal puestos, con el bueno
for (const l of '2-etilpropano = 2-metilbutano ; 4-metilpentano = 2-metilpentano ; but-3-eno = but-1-eno ; 3-metilbutan-3-ol = 2-metilbutan-2-ol ; 2,2,2-trimetiletanol = 2,2-dimetilpropan-1-ol'.split(' ; ')) { const [a, b] = l.split(' = '), x = O.deNombre(a); n++; if (!x || x.bien !== b) di(a, x && x.bien); }
// reacciones: compuesto + reactivo = producto principal
for (const l of `propeno + hbr = 2-bromopropano ; but-1-eno + h2o = butan-2-ol ; 2-metilbut-2-eno + hcl = 2-cloro-2-metilbutano ; propeno + br2 = 1,2-dibromopropano ; propino + h2 = propano ; butan-2-ol + elimina = but-2-eno ; 3-metilbutan-2-ol + elimina = 2-metilbut-2-eno ; propan-1-ol + oxida = propanal ; propan-2-ol + oxida = propanona ; etanal + oxida = ácido etanoico ; butanona + reduce = butan-2-ol ; 1-bromo-2-metilpropano + base = 2-metilpropan-1-ol ; 2-bromobutano + elimina = but-2-eno ; propan-2-ol + hbr = 2-bromopropano ; etanoato de etilo + h2o = ácido etanoico ; ácido etanoico + nh3 = etanamida ; clorometano + nh3 = metanamina`.split(' ; ')) { const [, a, q, b] = l.match(/^(.+) \+ (\w+) = (.+)$/), r = O.reac(O.lee(a), q); n++; if (!r || !r.P[0] || r.P[0].n !== b) di(l, r && r.P.map(x => x.n)); }
for (const [t, k] of [['1-bromo-2-metilpropano con NaOH', 'base'], ['2-bromobutano con KOH en etanol', 'elimina'], ['propeno mas bromo', 'br2'], ['cloración del metano', 'cl2'], ['but-1-eno + HBr', 'hbr']]) { n++; if (O.pide(t) !== k) di('reactivo', t, O.pide(t)); }
// cuántos isómeros de cadena abierta hay de cada fórmula, contados en los libros
for (const l of 'C4H10 2 ; C5H12 3 ; C6H14 5 ; C7H16 9 ; C4H8 3 ; C5H10 5 ; C6H12 13 ; C4H10O 7 ; C5H12O 14 ; C4H8O 3 ; C5H10O 7 ; C4H8O2 6 ; C5H10O2 13 ; C4H9Br 4 ; C5H11Cl 8 ; C3H6Cl2 4 ; C3H9N 4 ; C4H11N 8'.split(' ; ')) { const [m, k] = l.split(' '), G = O.isomeros(m), t = G ? G.reduce((s, g) => s + g[1].length, 0) : 0; n++; if (t !== +k) di('isómeros', m, t, 'y son', k); }
for (const l of 'butan-2-ol 1 0 ; butan-1-ol 0 0 ; 3-metilhexano 1 0 ; ácido 2-aminopropanoico 1 0 ; but-2-eno 0 1 ; but-1-eno 0 0 ; 2-metilbut-2-eno 0 0 ; 3-metilpent-2-eno 0 1 ; pent-3-en-2-ol 1 1'.split(' ; ')) { const [, a, q, c] = l.match(/^(.+) (\d) (\d)$/), x = O.lee(a); n++; if (O.quirales(x.M).length !== +q || O.cistrans(x.M).length !== +c) di('isomería', l, O.quirales(x.M).length, O.cistrans(x.M).length); }
// lo que no es
for (const a of ['ácido sulfúrico', 'derivada', 'hidróxido de sodio', 'pentametilmetano', 'la metáfora', '5-metilbutano', 'propan-1-ona']) { const x = O.deNombre(a); n++; if (x && !x.error) di('no es un compuesto:', a, x.f); } for (const f of ['CH3-CH5', 'CH3-CH-CH3', 'CH3-CH3-CH3', 'CH2-CH3']) { const x = O.deFormula(f); n++; if (x && !x.error) di('no puede existir:', f, x.n); }
// al azar
let s = 7; const az = k => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648 * k | 0, RA = ['met', 'et', 'prop', 'but', 'pent', 'hex', 'hept'], vistos = new Set();
for (let i = 0; i < 4000; i++) { const k = 3 + az(5), r = RA[k - 1], sub = [], S = ['metil', 'cloro', 'bromo', 'etil', 'metil', 'fluoro'], m = az(3); for (let j = 0; j < m; j++) sub.push([2 + az(k - 2), S[az(S.length)]]); const g = {}; sub.forEach(([l, x]) => (g[x] = g[x] || []).push(l)); const pre = Object.keys(g).sort().map(x => `${g[x].sort().join(',')}-${g[x].length > 1 ? 'di' : ''}${x}`).join('-'), u = az(3), l = 1 + az(k - 1), me = u === 0 ? 'an' : `-${l}-${u === 1 ? 'en' : 'in'}`, f = ['o', `-${1 + az(k)}-ol`, `-${2 + az(Math.max(1, k - 2))}-ona`, 'al', 'oico', 'amida', `-${1 + az(k)}-amina`][az(7)], nom = `${f === 'oico' ? 'ácido ' : ''}${pre}${r}${me}${f}`, x = O.deNombre(nom); if (!x || x.error) continue; const y = O.deFormula(x.f); n++; if (!y || y.error || y.n !== x.n) { di(nom, x.f, x.n, y && (y.error || y.n)); if (mal > 25) break; } const z = O.deNombre(x.n); if (!z || z.f !== x.f || z.bien) { di('su propio nombre', x.n, z && z.f, z && z.bien); if (mal > 25) break; } vistos.add(x.n); }
console.log(`${n} comprobaciones, ${vistos.size} compuestos distintos al azar. ${mal ? mal + ' mal' : 'BIEN'}`); process.exit(mal ? 1 : 0);
