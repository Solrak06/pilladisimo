// node pruebas/afirma.mjs   «¿Verdadero o falso?»: cada frase del banco da su veredicto, dicha de varias maneras, y las que se parecen pero dicen otra cosa no lo dan
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), lee = f => fs.readFileSync(path.join(raiz, f), 'utf8'), w = { console }; w.window = w; const ctx = vm.createContext(w), run = f => vm.runInContext(lee(f), ctx, { filename: f });
['js/materias.js', ...fs.readdirSync(path.join(raiz, 'js/temas')).map(f => 'js/temas/' + f), 'js/temario/titulos.js', 'vendor/katex/katex.min.js', 'data/afirma.js', 'data/afirma-lecciones.js', 'js/afirma.js'].filter(f => fs.existsSync(path.join(raiz, f))).forEach(run);
const A = w.AFIRMA, B = A.banco(), norm = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[¿?¡!]/g, '').trim(), dice = q => { const r = A.responde(q, norm(q), {}); return r ? (r.h.match(/<b>(Verdadero|Falso|Con matices|Sí|No)\./) || [])[1] || 'otra cosa' : ''; };
let mal = 0, n = 0; const di = (...a) => { mal++; if (mal < 80) console.log('MAL', ...a); }, V = { true: 'Verdadero', false: 'Falso' };
// el banco
{ const ya = new Map(), hay = (m, t) => (m === 'mat' ? !!w.TITULOS[t] : (w.TEMAS[m] || []).some(x => x.id === t)); for (const b of B) { n++; if (!hay(b.m, b.t)) di('lección que no existe', b.m, b.t); if (b.mano) for (const f of b.f) { if (ya.has(f)) di('dos veces', f); ya.set(f, 1); if (/[.!]$/.test(f)) di('acaba en punto', f); } if (b.mano && !/[.!?)»$]$/.test(b.p)) di('la razón no acaba en punto', b.p); if (/!|undefined|\$\{/.test(b.p.replace(/\$[^$]*\$/g, ''))) di('texto raro', b.p);
  for (const x of `${b.f[0]} ${b.p}`.matchAll(/\$([^$]+)\$/g)) try { w.katex && w.katex.renderToString(x[1], { throwOnError: true, strict: false }); } catch (e) { di('fórmula', x[1]); } } }
// cada frase, dicha de cinco maneras
for (const b of B.filter(b => b.mano)) for (const f of b.f) { const q = [`Verdadero o falso: ${f}`, `¿Es cierto que ${f.replace(/^[A-ZÁÉÍÓÚ](?=[a-zñáéíóú]+ )/, c => c.toLowerCase())}?`, `${f}, ¿verdadero o falso?`, `Razone si la siguiente afirmación es verdadera o falsa: ${f}. Justifique su respuesta.`, `¿${f}?`]; q.forEach((x, i) => { n++; const d = dice(x); if (i < 4 ? d !== V[b.v] : d && d !== (b.v ? 'Sí' : 'No') && d !== V[b.v]) di(x, '| esperaba', V[b.v], '| da', d || 'nada'); }); }
// dichas con otras palabras, con un «no», al revés; «-» es que no puede dar un veredicto
for (const l of `V El agua no es apolar
V Las enzimas no se consumen en la reacción
F Las enzimas disminuyen el equilibrio de la reacción | -
F La mitosis no produce dos células iguales
V No todas las mutaciones son perjudiciales
V No todas las funciones continuas son derivables
F Una función derivable no es continua
V Las funciones derivables son continuas
- Una función continua puede ser derivable
V Un catión es menor que su átomo
F Un anión es menor que su átomo
V La energía de ionización disminuye al bajar en un grupo
F El radio atómico disminuye al bajar en un grupo
- Un catalizador disminuye el rendimiento de la reacción
- Al subir la temperatura disminuye la constante de equilibrio
F Al aumentar la temperatura disminuye la velocidad de reacción
V Al disminuir la temperatura disminuye la velocidad de reacción
F Los electrones van del cátodo al ánodo
V El sonido va más rápido en el agua que en el aire
V En el agua el sonido va más rápido que en el aire
F El sonido va más lento en el agua que en el aire
F El agua hierve más bajo que el sulfuro de hidrógeno | -
F El sulfuro de hidrógeno hierve más alto que el agua
V En el vidrio la luz va más despacio que en el aire
F La luz va más despacio en el aire que en el vidrio
F Un planeta va más rápido en el afelio que en el perihelio
V La función crece si la derivada es positiva
V Un satélite más alto va más lento
- Las reacciones exotérmicas son siempre lentas
- Los cuerpos más pesados caen más despacio
V El anabolismo gasta energía
V La inmunidad adquirida tiene memoria
V El transporte pasivo no gasta energía
V Al pasar del aire al agua la luz se acerca a la normal
V El oxidante se reduce
F El oxidante se oxida
V El reductor se oxida
V Si suben los tipos de interés disminuye la inversión
V Si bajan los tipos de interés aumenta la inversión
V Las existencias son activo corriente
V El crecimiento natural de España es negativo
F Una falla normal es una falla en la que el bloque de encima sube | -
V En una falla normal el bloque de encima baja
V El euskera no viene del latín
V España no participó en la Primera Guerra Mundial
F España no fue neutral en la guerra | -
F España luchó en la segunda guerra mundial
V La Constitución de 1978 no declara un estado confesional
F Los virus son células
V Los virus no son células
F Los antibióticos matan a los virus | -
V Una lente divergente no da imágenes reales
F La miopía se corrige con lentes convergentes
V La miopía se corrige con lentes divergentes
V Dos sucesos independientes cumplen P(A∩B)=P(A)·P(B) | -
F AB=BA siempre
F El producto de matrices es siempre conmutativo
V El producto de matrices no es conmutativo
V El VAN positivo indica que la inversión es rentable | -
F Si el VAN es negativo la inversión es rentable
F Descartes es un filósofo empirista
V Descartes no es empirista
- Descartes es alemán
- Kant es francés
F Kant es empirista
- El aceite es una molécula apolar
- La mitosis produce tres células iguales
F El sonido se propaga por el vacío
V El sonido no se propaga en el vacío
F la luz roja se desvia mas que la violeta
F Hume es un racionalista
F La Regenta la escribió Galdós
V En el equilibrio la reacción no se para
F Los continentes flotan sobre magma | -
F Toda la energía mecánica se conserva siempre | -`.split('\n')) { const [a, alt] = l.split(' | '), e = a[0], f = a.slice(2), d = dice(`Verdadero o falso: ${f}`); n++; if (e === '-' ? /Verdadero|Falso/.test(d) : d !== V[e === 'V'] && !(alt && !/Verdadero|Falso/.test(d))) di(f, '| esperaba', e, '| da', d || 'nada'); }
// el juego y varias a la vez
{ const q = x => A.responde(x, norm(x), { mias: ['biologia'] }); n += 4; const a = q('ponme una de verdadero o falso'); if (!a || !a.sigue || a.sigue.length !== 2) di('el juego no empieza'); const r = q('Verdadero'); if (!r || !/<b>(Bien|No): es (verdadero|falso)/.test(r.h)) di('el juego no contesta'); if (q('falso')) di('contesta sin haber preguntado'); const v = q('Indique si son verdaderas o falsas: a) Los virus son células. b) El ARN lleva timina. c) La mitosis produce dos células genéticamente iguales.'); if (!v || (v.h.match(/<li>/g) || []).length !== 3 || !/Verdadero/.test(v.h)) di('varias a la vez', v && v.h); }
// lo que no es una frase para juzgar se deja pasar
for (const q of ['¿Qué es un virus?', '¿Cuándo se corta la luz?', '¿Me explicas la mitosis?', 'verdadero o falso en inglés, cómo se contesta', 'true or false tips', '¿Cómo se hacen las preguntas de verdadero o falso?', 'determinante de 1 2; 3 4', 'La Constitución de 1812', '¿La derivada de x^2?', '¿Es difícil la selectividad?', '¿Puedo llevar calculadora?', '¿Kant o Hume?', 'Matrices y determinantes', '¿Entra Machado?']) { n++; const d = dice(q); if (d) di('no era para juzgar:', q, '| da', d); }
// y los enunciados de examen, que no son frases del banco
if (process.argv[2]) { const L = lee(process.argv[2]).split('\n').filter(Boolean); let c = 0; for (const q of L) { const d = dice(q); if (d) { c++; console.log(d, '|', q.slice(0, 200)); } } console.log(L.length, 'enunciados;', c, 'con veredicto'); }
console.log(`${B.filter(b => b.mano).length} frases del banco y ${B.filter(b => !b.mano).length} de los ejercicios; ${n} comprobaciones, ${mal} mal`); console.log(mal ? 'HAY FALLOS' : 'BIEN'); process.exit(mal ? 1 : 0);
