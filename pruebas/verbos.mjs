/* Los verbos de francés, alemán, italiano y portugués del asistente (js/cuentas-verbos.js): formas escritas a mano, dichas como las pide un alumno, y lo que no tiene que contestar.
   En cada línea, «pregunta => formas que tienen que salir, separadas por comas». Con «=> -», no debe contestar. node pruebas/verbos.mjs
   Las tablas enteras se compararon una vez (27-12-2026) con cuatro conjugadores ajenos, unas 30.000 formas. */
import { createRequire } from 'module'; const V = createRequire(import.meta.url)('../js/cuentas-verbos.js'); let n = 0, mal = 0; const di = (...x) => { mal++; console.log('MAL', ...x); }, norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), llano = h => h.replace(/<\/(?:tr|p|li|th|td)>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
for (const l of `
imparfait de finir => je finissais, nous finissions, ils, elles finissaient
imperfecto de finir en francés => je finissais, vous finissiez
imparfait de manger => je mangeais, nous mangions
imparfait de être => j' étais, nous étions
futuro de aller en francés => j' irai, nous irons
futur simple de voir => je verrai
futur simple d'appeler => j' appellerai
futur simple de préférer => je préférerai
présent de acheter => j' achète, nous achetons
présent de jeter => je jette, nous jetons
présent de commencer => nous commençons
présent de prendre => je prends, ils, elles prennent
passé composé de venir => je suis venu(e), nous sommes venu(e)s
passé composé de se lever => je me suis levé(e), tu t'es levé(e), vous vous êtes levé(e)(s)
passé composé de faire => j' ai fait
plus-que-parfait de partir => j' étais parti(e)
subjonctif de pouvoir => que je puisse, que nous puissions
subjuntivo de venir en francés => que je vienne, que nous venions
conditionnel de vouloir => je voudrais
impératif de aller => tu va, nous allons
impératif de parler => tu parle
impératif de se lever => lève-toi, levez-vous
participe passé de ouvrir => ouvert
participio de lire => lu
gérondif de manger => en mangeant
conjugue le verbe commencer à l'imparfait => je commençais, nous commencions
conjuga falloir => il faut
de qué verbo es allait => de aller, imparfait
qué tiempo es j'irai => de aller, futur simple
perfekt de gehen => ich bin gegangen
pasado de gehen => ich bin gegangen
perfekt de arbeiten en alemán => ich habe gearbeitet
perfekt de studieren => ich habe studiert
perfekt de besuchen => ich habe besucht
perfekt de aufstehen => ich bin aufgestanden
perfekt de einkaufen => ich habe eingekauft
perfekt de verstehen => ich habe verstanden
perfekt de sich freuen => ich habe mich gefreut, sie, Sie haben sich gefreut
präteritum von sprechen => ich sprach, du sprachst
präteritum de arbeiten => ich arbeitete
präteritum de denken => ich dachte, wir dachten
präsens de lesen => du liest, er, sie, es liest, ihr lest
präsens de nehmen => du nimmst, er, sie, es nimmt
präsens de arbeiten => du arbeitest, ihr arbeitet
präsens de rechnen => du rechnest
präsens de sammeln => ich sammle, du sammelst
präsens de anrufen => ich rufe an
konjunktiv II von haben => ich hätte
konjunktiv II de gehen => ich würde gehen
imperativ de geben => du gib, ihr gebt
imperativ de fahren => du fahr
imperativ de arbeiten => du arbeite
partizip II von schreiben => geschrieben
qué tiempo es ging => de gehen, Präteritum
passato prossimo de andare => io sono andato/a, noi siamo andati/e
passato prossimo di scrivere => io ho scritto
passato prossimo di alzarsi => io mi sono alzato/a, noi ci siamo alzati/e
passato prossimo di finire => io ho finito, il film è finito
presente di capire => io capisco, noi capiamo, loro capiscono
presente di giocare => tu giochi, noi giochiamo
futuro di mangiare => io mangerò
futuro di pagare => io pagherò
futuro di sbagliare => io sbaglierò
futuro di venire => io verrò
condizionale di volere => io vorrei, lui, lei vorrebbe
congiuntivo di essere => che io sia, che noi siamo
congiuntivo imperfetto di fare => che io facessi
congiuntivo imperfetto di essere => che io fossi
imperfetto de dire => io dicevo
imperativo de andare => tu vai o va'
participio de aprire en italiano => aperto
futuro do conjuntivo de fazer => quando eu fizer, quando tu fizeres
futuro do conjuntivo de ser => quando eu for, quando nós formos
imperfeito do conjuntivo de ter => se eu tivesse, se nós tivéssemos
imperfeito do conjuntivo de ser => se nós fôssemos
presente do conjuntivo de pedir => que eu peça
pretérito perfeito de estudar => eu estudei, nós estudámos
pretérito perfeito de chegar => eu cheguei
pretérito perfeito de dizer => eu disse, ele, ela disse
infinitivo pessoal de sair => tu saíres, eles, elas saírem
conjuga pôr => eu ponho, punha, pus
particípio de abrir => aberto
de qué verbo es fizesse => de fazer, imperfeito do conjuntivo
cuándo se usa el futur simple => -
diferencia entre imparfait y passé composé => -
qué es el passé composé => -
el futuro de europa => -
presente de dormir => -
presente de subjuntivo de amar => -
pasado de teach => -
past simple de go => -
futuro de sum => -
conjuga amo => -
conjuga partir => -
aoristo de lyo => -
el pasado de alemania => -
el presente de francia => -
futuro de la unión europea => -
perfecto de subjuntivo de lego => -
participio de presente => -
verbos irregulares en francés => -
qué verbos llevan être => -
tiempos verbales => -`.trim().split('\n')) {
  const [q, r] = l.split(' => '); n++; let a; try { a = V.responde(q, norm(q), {}); } catch (e) { di('error', q, e.stack.slice(0, 200)); continue; } if (r === '-') { if (a) di('no debía contestar:', q, '→', llano(a.h).slice(0, 120)); continue; } if (!a) { di('sin respuesta:', q); continue; } const h = llano(a.h); if (/undefined|null|NaN|\*/.test(h)) di('texto roto:', q, h.slice(0, 200)); let resto = h; for (const f of r.replace(/(ils|er|sie|lui|ele|eles), (elles|sie, es|Sie|lei|ela|elas) /g, '$1¬$2 ').replace(/sie, es /g, 'sie¬es ').split(', ')) { const z = f.replace(/¬/g, ', '); if (!resto.includes(z)) di(q, '→ falta «' + z + '» en', h.slice(0, 260)); }
}
// ninguna forma vacía o rota, y con la lengua que el alumno estudia se entiende la que se escribe igual
for (const l of ['frances', 'aleman', 'italiano', 'portugues']) for (const v of V.dic(l)) for (const refl of l === 'portugues' ? [0] : [0, 1]) { const T = V.tiempos(l, v, refl); n++; if (!T) { di('sin tabla', l, v); continue; } for (const [t, x] of Object.entries(T)) if (Array.isArray(x)) for (const y of x) if (/undefined|null|NaN|\s$|^\s| {2}|[-¬]$/.test(y) && y !== '-') di(l, v, t, y); }
for (const [m, q, z] of [['frances', 'futuro de dire', 'je dirai'], ['italiano', 'futuro de dire', 'io dirò'], ['frances', 'presente de dormir', 'je dors'], ['portugues', 'presente de dormir', 'eu durmo']]) { n++; const a = V.responde(q, q, { mias: [undefined, 'mat', m] }); if (!a || !llano(a.h).includes(z)) di(m, q, a && llano(a.h).slice(0, 100)); }
{ n++; if (V.responde('presente de dormir', 'presente de dormir', { mias: ['lengua', 'frances'] })) di('en Lengua no se conjuga en francés'); }
console.log(`${n} preguntas y tablas de verbos, ${mal} mal`); console.log(mal ? 'MAL' : 'BIEN'); process.exit(mal ? 1 : 0);
