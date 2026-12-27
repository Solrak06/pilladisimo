// Conversaciones de alumno con el asistente: preguntas cortas que se apoyan en la anterior (js/hilo.js). node pruebas/hilo.mjs
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), w = { console }; w.window = w; const ctx = vm.createContext(w), run = f => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f }), todos = d => fs.readdirSync(path.join(raiz, d)).filter(f => f.endsWith('.js')).map(f => `${d}/${f}`);
const grupo = (fs.readFileSync(path.join(raiz, 'js/nucleo.js'), 'utf8').match(/cerebro: \[([^\]]+)\]/) || [])[1].match(/'[^']+'/g).map(x => x.slice(1, -1));
['js/materias.js', ...todos('js/temas'), 'js/temario.js', 'js/temario/titulos.js', ...todos('js/temario').filter(f => !f.endsWith('titulos.js')), 'js/ideas.js', 'vendor/katex/katex.min.js', 'js/resultado.js', 'js/calculo.js', 'js/formulas.js', ...todos('data/formulas'), 'js/formulas-pide.js', ...grupo].forEach(f => run(f));
const C = w.CEREBRO, H = w.HILO; let bien = 0; const mal = [];
// como en js/asistente.js: de cada respuesta se guarda la lección y de qué se hablaba
function charla(...P) {
  let u = null; for (const p of P) { const [q, espera] = Array.isArray(p) ? p : [p]; const r = C.responde(q, { azar: () => 0, mias: ['mat', 'lengua', 'historia', 'ingles', 'fisica'], ...(u || {}) }) || {};
    const d0 = r.doc && r.doc[0] && !r.nose ? r.doc[0].d : null, l = (r.fuentes || []).map(f => /^#\/m\/([\w-]+)\/([\w-]+)$/.exec(f.u)).find(Boolean), d = r.sec || r.ejer || d0 || (l && { m: l[1], t: l[2] }); if (d && !r.nose) u = { m: d.m, t: d.t, s: d.s, e: d.e, o: r.o }; else if (r.o) u = { ...(u || {}), o: r.o }; if (r.hilo) u = { ...(u || {}), h: r.hilo };
    if (!espera) continue; const s = `${C.plano(r.h || JSON.stringify(r))} ${(r.fuentes || []).map(f => f.u).join(' ')}`; if (espera.test(s)) bien++; else mal.push(`${P.map(x => (Array.isArray(x) ? x[0] : x)).join(' > ')}\n   «${q}»${r.dice ? ` [${r.dice}]` : ''}: ${s.slice(0, 160)}`); } }
charla('qué es la mitosis', ['y la meiosis', /cuatro células/], ['en qué se diferencian', /Divisiones Una Dos/], ['ponme un ejemplo', /biologia/]);
charla('explícame la guerra civil', ['y las causas', /golpe militar/], ['quién la ganó', /bando sublevado/], ['y las consecuencias', /Exilio|muertos/], ['hazme un resumen', /Jarama|Madrid/], ['cuánto duró', /1936-1939/]);
charla('derivada de x^2*sin(x)', ['y la integral', /por partes/], ['y la segunda derivada', /f''/]);
charla('derivada de ln(x)', ['y de e^x', /inmediata/], ['y la integral', /e\^\{?x/]);
charla('qué es el imperativo categórico', ['quién lo dijo', /Kant/], ['ponme un ejemplo', /miento cuando me conviene/]);
charla('quién es antonio machado', ['qué escribió', /Campos de Castilla/], ['a qué generación pertenece', /Generación del 98/], ['características', /Intimista/]);
charla('ley de coulomb', ['cuándo se usa', /puntuales/], ['qué es k', /constante de Coulomb/i], ['despeja r', /r\^\{?2/], ['unidades', /N·m²/]);
charla('qué es un ácido', ['y una base', /acepta protones/], ['ejemplos', /lejía|sosa/]);
charla('declina rosa', ['y templum', /neutro/], ['y en plural', /templ/]);
charla('conjuga amo', ['y moneo', /monēre/], ['y en futuro', /Futuro/]);
charla('qué es la desamortización', ['la de mendizábal', /1836/], ['y la de madoz', /1855/], ['diferencias', /ayuntamientos/]);
charla('qué es el clima mediterráneo', ['y el oceánico', /800 mm/], ['qué vegetación tiene', /caducifolio/]);
charla('qué es el van', ['y el tir', /tipo de interés/], ['cuál es mejor', /siempre que/]);
charla('qué cae en historia', ['y en lengua', /Lengua/]);
charla('las meninas', ['quién lo pintó', /Velázquez/], ['de qué estilo es', /Barroco/], ['cuándo se pintó', /1656/], ['otra obra suya', /Las hilanderas/]);
charla('regla de cramer', ['cuándo se puede usar', /neq|determinado/]);
charla('tipos de falla', ['cuál es la normal', /baja/]);
charla('quién fue picasso', ['qué pintó', /Guernica/], 'el guernica', ['dónde está', /Reina Sofía/], ['qué representa', /Legión Cóndor/]);
charla('qué es una proteína', ['funciones', /Transporte/], ['y un lípido', /fosfolípidos/]);
charla('qué es la restauración', ['cuándo empezó', /1874/], ['quién gobernaba', /Alfonso XII/], 'y el sexenio', ['causas', /1866/]);
charla('primera ley de newton', ['y la segunda', /más fuerza|ma\b/i], ['y la tercera', /igual y contraria/]);
charla('qué es el present perfect', ['cuándo se usa', /have \/ has/], 'y el past simple', ['diferencia', /participio/]);
charla('quién es platón', ['qué escribió', /república/i], 'y aristóteles', ['diferencias', /Las Ideas, aparte/]);
charla('qué es una metáfora', ['y una metonimia', /en contacto/], ['diferencia', /parecen/]);
charla('ph de una disolución 0,1 M de HCl', ['y de 0,01 M', /pH = 2/]);
charla('pasa 45 a binario', ['y 100', /1100100/], ['y a hexadecimal', /64/]);
charla('qué viene después del románico', ['y después', /el Renacimiento/], ['y luego', /el Barroco/], ['y antes', /el Renacimiento/]);
charla('quién viene después de Kant', ['y después', /Nietzsche/]);
charla('qué viene después de la profase', ['y después', /la anafase/], ['y después', /la telofase/]);
charla('qué es la fotosíntesis', ['fases', /Tilacoides/], ['qué productos tiene', /oxígeno/]);
charla('qué es un volcán', ['partes', /Chimenea/], ['tipos', /hawaiana/]);
charla('quién escribió la casa de bernarda alba', ['de qué va', /luto/], ['personajes', /Angustias/], ['cuándo se escribió', /1936/], ['otras obras', /Bodas de sangre/]);
charla('segunda república', ['quién la proclamó', /Alcalá-Zamora/], ['cuándo empezó', /1931/], ['por qué acabó', /sublevó/]);
charla('romanticismo', ['características', /sentimiento/], ['cuándo fue', /1800-1850/], ['y el realismo', /realis/i]);
charla('quién fue lorca', ['cuándo nació', /1898, en Fuente Vaqueros/], ['y cuándo murió', /Murió en 1936/], ['dónde', /Murió en 1936, en Víznar/], ['y machado', /Colliure/], ['qué escribió', /Campos de Castilla/]);
charla('cuándo reinó felipe ii', ['y felipe iii', /1598 a 1621/], ['y carlos ii', /1665 a 1700/]);
charla('quién reinaba en 1800', ['y en 1850', /Isabel II/], ['y en 1935', /Alcalá-Zamora/]);
charla('de qué siglo es kant', ['y hume', /siglo XVIII/], ['diferencias', /Todo sale de la experiencia/]);
charla('cuándo fue el cubismo', ['y el surrealismo', /1924/], ['y el barroco', /1600-1750/]);
charla('de qué va la casa de bernarda alba', ['símbolos', /Bastón/], ['personajes', /Angustias/], ['estructura', /Tres actos/], ['quién la escribió', /Lorca/]);
charla('de qué va el quijote', ['quién lo escribió', /Cervantes/], ['temas', /Sancho/]);
charla('de qué va el lazarillo', ['quién lo escribió', /desconocido/i]);
// una pregunta que sola no dice nada no se contesta con lo primero que se parezca
charla(['cuándo se usa', /Me falta saber/]); charla(['quién lo pintó', /Me falta saber/]); charla(['y en negativo', /Me falta saber/]); charla(['cuánto vale', /Me falta saber/]);
// lo que no es una pregunta corta se queda como estaba
for (const q of ['qué es la mitosis', 'causas de la guerra civil', 'cuándo se usa el present perfect', 'quién ganó la guerra civil', 'cómo se calcula el ph', 'hola', 'gracias', 'no lo entiendo', 'siguiente', 'por qué', 'quién fue el Cid', 'qué es la desamortización de Madoz', 'diferencia entre mitosis y meiosis']) { const L = H.completa(q, { q: 'qué es el van', a: 'el van', b: 'el tir', p: 'qué es @' }); if (L.length) mal.push(`«${q}» no es una pregunta corta: ${L[0].q}`); else bien++; }
// y con cualquier cosa delante no se atasca
{ const V = ['y', 'y y y', 'y la', 'y el de', 'la de', 'qué es k', '¿?', '   ', 'y (((', 'y [a-z]+*', 'y 3 m', 'y de 5 $&', 'despeja \\', 'cuál es la @'.replace('@', 'normal'), 'x'.repeat(400), 'y ' + 'la '.repeat(200)], A = ['el van', '@', '(((', '', '$&', 'la primera ley de @']; const t0 = Date.now(); for (const v of V) for (const a of A) try { H.completa(v, { q: `qué es ${a} 5 m`, a, b: a, p: 'qué es @' }); H.nota(v, { a, b: '', p: '' }); bien++; } catch (e) { mal.push(`se rompe con «${v.slice(0, 20)}» y «${a}»: ${e.message}`); } if (Date.now() - t0 > 1500) mal.push('demasiado lento'); }
if (mal.length) console.log(mal.join('\n')); console.log(`${bien} bien, ${mal.length} mal`); console.log(mal.length ? 'MAL' : 'BIEN'); process.exit(mal.length ? 1 : 0);
