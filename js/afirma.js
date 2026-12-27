/* «¿Verdadero o falso?», «¿es cierto que…?» y «¿los virus son células?».
   Compara la frase del alumno con el banco (data/afirma.js y data/afirma-lecciones.js): las mismas palabras, el mismo «no»,
   los mismos «siempre» y «solo», y las parejas de contrarios (sube y baja, mayor y menor). Solo dice verdadero o falso si está seguro.
   Prueba: node pruebas/afirma.mjs */
(function (raiz) {
  'use strict';
  const norm = t => String(t || '').replace(/⁺/g, '+').replace(/⁻/g, '-').replace(/[₀-₉]/g, c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).replace(/ᵗ/g, 't').toLowerCase().replace(/ñ/g, '\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0001/g, 'ñ');
  const VAC = new Set('a al ante de del el la los las un una unos unas y o u e en con por para que se es son era eran fue fueron ser sea sean estar esta estan estaba como su sus lo le les si mas muy hay este estos estas esto ese esa eso cual cuales quien cuando porque pues ya pero entre sobre desde hasta ha han haber tambien ademas segun mismo misma propio propia vez manera forma tipo cosa'.split(' '));
  // palabras que casi no cambian la frase
  const LEVE = new Set('tener lleva dar produc hacer ocurr formar servir usar llamar decir poder existir present contener encontr poseer quedar sale tarda valer pasar cada otro'.split(' '));
  const IGUAL = {}; for (const l of `tener tiene tienen tenia tuvo tenga tengan|lleva llevan llevar llevaba|dar da dan daba dio den|produc produce producen producir producia produzca|hacer hace hacen hizo hacia haga hagan|ocurr ocurre ocurren ocurrir sucede sucedio pasa tiene_lugar|formar forma forman formado formada formados formadas compuesto compuesta|servir sirve sirven|usar usa usan utiliza utilizan emplea|poder puede pueden podia podian pudo|contener contiene contienen|presenta presentan present|encontr encuentra encuentran|quedar queda quedan
enzim enzima enzimas|consum consume consumen consumir consumida consumidas consumidos gasta gastan gastar gastada gastadas gastados agota agotan|mutacion mutaciones|celul celula celulas celular|identic identica identicas identico identicos iguales igual misma mismas|virus viral|bacteri bacteria bacterias|hered hereda heredan heredar heredado hereditario hereditaria hereditarias transmite transmiten|evolucion evolucionan evoluciona evolucionar|respir respiran respira respirar respiracion|mitocondri mitocondria mitocondrias mitocondrial|proteic proteina proteinas proteico proteica proteicos|fabric fabrica fabrican fabrico sintetiza sintetizan|vegetal vegetales plantas planta|animal animales
2 dos|3 tres|4 cuatro|1 uno|5 cinco|8 ocho|6 seis|7 siete|9 nueve|10 diez
agu agua h2o|co2 dioxido_de_carbono|amoniaco nh3|metano ch4|oxigen oxigeno o2|agrup grupo grupos|periodo periodos|atom atomo atomos atomico atomica|electron electrones|disoci disociado disociada disociados disociacion ionizado disocia disocian|catalizador catalizadores|veloc velocidad velocidades rapidez|constant constante constantes|equilibrio equilibrios|desplaz desplaza desplazan mueve mueven|espontane espontanea espontaneas espontaneo espontaneos|simple simples|polar polares|conduc conduce conducen conductor conductores|electricidad corriente corrientes electrica|solid solido solidos solida|positiv positivo positiva positivos positivas|disolucion disoluciones|hierv hierve hierven ebullicion hervir
crece crecen creciente aumenta aumentan aumentar aumento sube suben subir subiendo|cambi cambia cambian cambiar varia varian variar modifica modifican altera|depend depende dependen dependia|vector vectorial vectores|nul nulo nula nulos nulas cero cero|campo campos|masa masas|cuerp cuerpo cuerpos objeto objetos|orbit orbita orbitas|satelit satelite satelites|atra atrae atraen atraccion atraerse|gir gira giran girar girando|lente lentes|imagen imagenes|frecuenci frecuencia frecuencias|conserv conserva conservan conservarse conservacion|carg carga cargas
derivabl derivable derivables|continu continua continuas continuo continuidad|funcion funciones|extrem extremo extremos|anul anula anulan anularse|matriz matrices|determinant determinante determinantes|recta rectas|suces suceso sucesos|solucion soluciones|raiz raices
constitucion constituciones|establec establece establecia establecio reconoce reconocia reconocio proclama proclamaba declara declaraba|soberani soberania|vot voto votar votaron votan sufragio|mujer mujeres femenino|escrib escribio escrito escribe autor autora obra|pint pinto pintor pintada pintado pinta|part participo participar lucho combatio intervino entro_en|pierd perdio pierde perder|republic republica republicano|empez empezo empieza comenzo comienza|desamortizacion desamortizaciones|campesin campesino campesinos|expuls expulsados expulsion expulso
defiend defiende defienden defendio defendia partidario|conoc conocer conoce conocemos conocimiento|filosof filosofo filosofos filosofia|exist existe existen existencia
cost coste costes costo costos|benefici beneficio beneficios ganancia ganancias|empresa empresas|umbral_de_rentabilidad punto_muerto umbral|rentabl rentable rentabilidad|inversion inversiones invertir|socio socios|respond responde responden
clima climas climatico|rio rios|poblacion habitantes|roca rocas|mineral minerales|placa placas|terremoto terremotos sismo sismos seismo|volcan volcanes|dinosauri dinosaurio dinosaurios
impresionist impresionista impresionistas impresionismo|gotic gotico gotica goticas goticos|romanic romanico romanica romanicas|iglesia iglesias|tild tilde tildes acento|llev_ lleva_`.split(/[|\n]/)) { const [a, ...b] = l.trim().split(' '); if (a) { IGUAL[a] = a; for (const x of b) IGUAL[x] = a; } }
  // contrarios: la misma palabra con otro signo
  const OPUESTO = {}; for (const l of `crece crecen aumenta aumentan sube suben subir aumentar aumento crecer incrementa incrementan / disminuye disminuyen baja bajan reduce reducen decrece decrecen bajar disminuir reducir disminucion decreciente
mayor mayores superior superiores / menor menores inferior inferiores
maximo maxima maximos / minimo minima minimos
positivo positiva positivos positivas / negativo negativa negativos negativas
endotermica endotermicas endotermico / exotermica exotermicas exotermico
polar polares / apolar apolares
haploide haploides / diploide diploides
saturado saturados saturada / insaturado insaturados insaturada
rapido rapida rapidos rapidas deprisa rapidamente / lento lenta lentos lentas despacio lentamente
activo activa / pasivo pasiva
acerca acercan / aleja alejan
atrae atraen / repele repelen
gana ganan / cede ceden
dominante dominantes / recesivo recesiva recesivos recesivas
convergente convergentes / divergente divergentes
paralela paralelas paralelo / perpendicular perpendiculares
soluble solubles / insoluble insolubles
verdadero verdadera / falso falsa
conmutativo conmutativa / anticonmutativo
encima arriba / debajo abajo
dentro interior / fuera exterior
antes anterior anteriores / despues posterior posteriores
fuerte fuertes / debil debiles
catodo / anodo
oxida oxidacion oxidan / reduce_ reduccion
alto alta altos altas / bajo_ baja_ bajos bajas
mucho mucha / poco poca
simetrica / asimetrica
compatible compatibles / incompatible incompatibles
dependientes / independientes independiente
innata innato / adquirida adquirido
primaria primario / secundaria secundario
anabolismo / catabolismo
real reales / virtual virtuales
vertical / horizontal
mejor mejores / peor peores
renovable renovables / agotable
barato barata abarata abaratan / caro cara encarece encarecen
fijo fijos / variable variables
norte / sur
este_ / oeste`.split('\n')) { const [a, b] = l.split(' / ').map(x => x.trim().split(' ')); for (const x of a) OPUESTO[x] = [a[0], 1]; for (const x of b) OPUESTO[x] = [a[0], -1]; }
  const TODO = /^(?:todo|toda|todos|todas|siempre|cualquier|cualquiera|nunca|jamas|ningun|ninguna|ninguno|nadie|nada|cada)$/, SOLO = /^(?:solo|solamente|unicamente|unico|unica|exclusivamente|exclusivo|exclusiva)$/, ALGUNO = /^(?:algun|alguna|algunos|algunas|alguno|puede|pueden|puedes|casi|muchos|muchas|mayoria|veces|generalmente|normalmente|suele|suelen|poder|podria)$/, NO = /^(?:no|nunca|jamas|ningun|ninguna|ninguno|nadie|nada|tampoco|falso_)$/;
  const tallo = w => { if (IGUAL[w]) return IGUAL[w]; if (w.length > 4 && w.endsWith('es')) w = w.slice(0, -2); else if (w.length > 3 && w.endsWith('s')) w = w.slice(0, -1); if (IGUAL[w]) return IGUAL[w]; return w.length > 7 && /[aei]r$/.test(w) ? w.slice(0, -2) : w.length > 4 ? w.replace(/[aoe]$/, '') : w; };
  // «$x^2$» y «f'(a)=0» son una palabra cada una
  function lee(s) {
    let t = norm(s).replace(/\$([^$]*)\$/g, '$1').replace(/\\(?:mathrm|dfrac|frac|vec|text)\b/g, '').replace(/umbral de rentabilidad/g, 'umbral').replace(/punto muerto/g, 'umbral').replace(/dioxido de carbono/g, 'co2').replace(/tienen? lugar/g, 'ocurre').replace(/(\d)[ .](?=\d{3}(?!\d))/g, '$1').replace(/primera guerra mundial/g, 'guerra1').replace(/segunda guerra mundial/g, 'guerra2').replace(/primera republica/g, 'republica1').replace(/segunda republica|(?:ii|2ª) republica/g, 'republica2').replace(/ no solo /g, ' tambien ').replace(/ sin embargo/g, '').replace(/^(.+?),? (?:si|cuando) (?!no\b)(.+)$/, (m, a, b) => (/^(?:si|cuando) /.test(a) ? m : `si ${b} , ${a}`));
    const W = [], S = [], Q = { todo: 0, solo: 0, alguno: 0 }; let no = 0, corte = 0, mas = 0, va = 0; const F = t.match(/[a-zñ]*[\d()'^=|∞/+·∩∪<>≥≤-]+[a-zñ\d()'^=|∞/+·∩∪<>≥≤-]*|[a-zñ]+/g) || [];
    for (let w of F) { w = w.replace(/^[-(]+(?=[a-zñ]{3})|[-)]+$/g, m => (/^[-(]/.test(m) ? '' : m.replace(/-|\)/g, ''))); if (!w) continue; if (/^(?:mayor|menor|mas|menos|mejor|peor|antes|despues|superior|inferior)$/.test(w)) mas = 1; else if (w === 'que' && mas && !corte) corte = W.length; else if (/^(?:va|van|pasa|pasan|mueve|mueven)$/.test(w)) va = 1; else if (/^(?:de|del|desde)$/.test(w) && va === 1) va = 2; else if (/^(?:de|del)$/.test(w) && va === 3 && !corte) corte = W.length; else if (/^(?:a|al|hasta)$/.test(w) && va === 2 && !corte) corte = W.length; else if (/^(?:viene|vienen|procede|proceden|desciende|desciend[ea]n)$/.test(w)) va = 3; if (NO.test(w)) no ^= 1; if (TODO.test(w)) { Q.todo = 1; continue; } if (SOLO.test(w)) { Q.solo = 1; continue; } if (ALGUNO.test(w)) { Q.alguno = 1; continue; } if (NO.test(w) || VAC.has(w) || (w.length < 2 && !/[\d]/.test(w))) continue; const o = OPUESTO[w]; if (o) { W.push('±' + o[0]); S.push(o[1]); } else { W.push(tallo(w)); S.push(0); } }
    return { W, S, Q, no, t, corte };
  }
  const SITODO = /^(?:si|cuando|tod[oa]s?|cualquier) /;

  let B = null, P = {}; // el banco, y cuántas frases llevan cada palabra
  function banco() {
    if (B) return B; B = []; for (const [txt, mano] of [[raiz.AFIRMA_TXT, 1], [raiz.AFIRMA_LEC, 0]]) { let m = '', t = ''; for (const l0 of String(txt || '').split('\n')) { const l = l0.trim(); if (l.startsWith('@ ')) m = l.slice(2); else if (l.startsWith('# ')) t = l.slice(2); else { const x = l.match(/^([+-])(!?) (.+?) => (.+)$/); if (x) B.push({ m, t, v: x[1] === '+', op: !!x[2], f: x[3].split(' ; '), p: x[4], mano, L: x[3].split(' ; ').map(lee) }); } } }
    P = {}; for (const b of B) for (const w of new Set(b.L.flatMap(l => l.W))) P[w] = (P[w] || 0) + 1; return B;
  }
  const peso = w => (LEVE.has(w) ? .25 : w[0] === '±' ? 1.6 : Math.log(1 + 900 / ((P[w] || 0) + 1)));

  // qué dice el banco de una frase: { v: true | false | null, b } o null si no la tiene
  function mira(frase, ms = []) {
    banco(); const s = lee(frase), pS = s.W.reduce((a, w) => a + peso(w), 0); const solas = s.W.filter(w => !LEVE.has(w)), justa = solas.length < 2; if (!solas.length || (justa && s.W.length < 2 && !/=/.test(solas[0]))) return null; let mejor = null;
    for (const b of B) b.L.forEach((l, i) => {
      const R = [...s.W], ig = []; let com = 0; for (let j = 0; j < l.W.length; j++) { const k = R.indexOf(l.W[j]); if (k >= 0) { R[k] = null; ig.push([j, k]); com += peso(l.W[j]); } }
      const pB = l.W.reduce((a, w) => a + peso(w), 0), sobra = R.reduce((a, w) => a + (w ? peso(w) : 0), 0) / pS, falta = (pB - com) / pB; if (sobra > .16 || falta > .3 || (justa && sobra + falta > .01)) return; const nota = 1 - sobra - falta * .7 + (ms[0] === b.m ? .04 : 0) + (b.mano ? .01 : 0) - (s.no !== l.no ? .02 : 0) - (s.Q.todo !== l.Q.todo ? .02 : 0) - (s.Q.solo !== l.Q.solo ? .02 : 0);
      const gira = ig.some(([j, k], x) => ig.some(([j2, k2], y) => y > x && !LEVE.has(l.W[j]) && !LEVE.has(l.W[j2]) && l.W[j] !== l.W[j2] && (j - j2) * (k - k2) < 0));
      // contrarios que han cambiado de signo
      let d = 0; const D = new Set(); for (const [j, k] of ig) if (l.S[j] && l.S[j] !== s.S[k]) { d++; D.add(l.W[j]); }
      // «más rápido en el aire que en el agua» y «en el agua que en el aire»; «del ánodo al cátodo» y al revés
      let giro = !!(l.corte && s.corte && ig.some(([j, k]) => j < l.corte && k >= s.corte) && ig.some(([j, k]) => j >= l.corte && k < s.corte)); if (l.corte && s.corte && d === 2 && D.size === 1 && !giro) { giro = true; d = 0; }
      if (gira && !giro && (SITODO.test(l.t) || SITODO.test(s.t))) return; // «todo A es B» no dice que todo B sea A
      const vueltas = (giro ? 1 : 0) + (d === 1 ? 1 : 0); let v = b.v; if (d > 2 || (d === 2 && (D.size > 1 || giro))) v = null; else if (vueltas === 1) v = b.v ? false : b.op ? true : null;
      if (v !== null && s.no !== l.no) v = d || giro ? null : !v;
      // «puede», «casi», «siempre» y «solo»
      if (v !== null && !d && !giro && s.no === l.no) { if (l.Q.alguno && !s.Q.alguno) v = b.v ? null : v; if (s.Q.alguno && !l.Q.alguno && !b.v && l.Q.todo) v = null; if (l.Q.todo && !s.Q.todo && !b.v) v = null; if (l.Q.solo && !s.Q.solo && !b.v) v = null; if (s.Q.solo && !l.Q.solo && b.v) v = null; }
      const z = nota - (gira ? .03 : 0) - d * .05 - (giro ? .05 : 0); if (!mejor || z > mejor.z + 1e-9) mejor = { v, b, i, nota, z, d, giro, falta };
    });
    return mejor;
  }

  // la frase que hay que juzgar, si la pregunta es de este tipo
  const VF = '(?:verdader[oa]s?|fals[oa]s?|ciert[oa]s?|correct[oa]s?|verdad|mentira|incorrect[oa]s?|falsedad|veracidad)', CABE = [
    new RegExp(`^(?:(?:di(?:me|ga)?|razon[ea]|justifi(?:ca|que)|indi(?:ca|que)|explica|explique|se[ñn]al[ae]|responde|contesta|argument[ea]|discut[ae]|coment[ae])\\s+)?(?:razonadamente\\s+|brevemente\\s+|justificadamente\\s+)?(?:(?:si|sobre|acerca de)\\s+)?(?:(?:es|son|sea|sean|resulta)\\s+)?(?:la |el |las )?${VF}(?:\\s*(?:o|/|,|y|ni)\\s*(?:no|${VF}))?(?:\\s+(?:(?:de )?(?:la|las|esta|estas) (?:siguientes? )?(?:afirmaci[oó]n(?:es)?|frases?|oraci[oó]n(?:es)?|enunciados?)(?: siguientes?)?|lo siguiente|esto|que|decir que|afirmar que|si))?\\s*[:?.,-]*\\s*[¿«"“]?(.+)$`, 'i'),
    new RegExp(`^(?:di(?:me|ga)?|razon[ea]|justifi(?:ca|que)|indi(?:ca|que)|explica|explique|se[ñn]al[ae]|argument[ea]|discut[ae])\\s+(?:razonadamente |brevemente )?(?:si )?(?:es |son )?(?:la |las |esta |estas |cada )?(?:una de )?(?:las )?(?:siguientes? )?(?:afirmaci[oó]n(?:es)?|frases?|enunciados?)(?: siguientes?)?(?: (?:es|son|sea|sean))?(?: ${VF})?(?: (?:o|y) (?:no|${VF}))?\\s*[:.,-]+\\s*[¿«"“]?(.+)$`, 'i')],
    COLA = new RegExp(`(?:[\\s]*[,.;:¿(«"”»-][\\s,.;:¿(«"”»-]*(?:(?:es |son )?(?:esto )?${VF}(?:\\s*(?:o|y|/)\\s*(?:no|${VF}))?|no|a que s[ií]|es as[ií]|v ?[/o]? ?f|justif[ií]ca(?:lo|la)?(?: tu respuesta| la respuesta)?|justifique(?: su| la)? respuesta|razona(?:lo)?(?: tu| la)? ?respuesta|razone(?: su| la)? respuesta|por qu[eé])|\\s+(?:es|son) ${VF}\\s*(?:o|y|/)\\s*(?:no|${VF}))[\\s?).»"”]*$`, 'i');
  function frase(q) {
    let s = String(q).replace(/\s+/g, ' ').trim().replace(/^[¿¡\s]+/, '').replace(/^\(?[a-h\d]{1,2}[).]\s+/, ''), hay = 0; if (s.length > 700 || /^(?:los |unos )?fals[oa]s (?:amig|positiv|negativ|techo|cuñad)/i.test(s)) return null;
    for (const r of CABE) { const x = s.match(r); if (x && (x[1].split(' ').length > 1 || /=/.test(x[1]))) { s = x[1]; hay = 1; break; } }
    for (let i = 0; i < 3; i++) { const z = s.replace(COLA, ''); if (z === s || (z.split(' ').length < 3 && !/=/.test(z))) break; const c = s.slice(z.length); if (new RegExp(`(?:^|[^a-z])${VF}|v ?[/o]? ?f`, 'i').test(c)) hay = 1; s = z; }
    return hay ? s.replace(/^[\s:.,«"“¿-]+|[\s.?»"”]+$/g, '').trim() : null;
  }
  const PREG = /^(?:y |pero |entonces )?(?:a |en |de |con |por |para |desde |hasta |sobre )?(?:el |la |los |las )?(?:que|quien|quienes|cual|cuales|como|cuando|donde|cuanto|cuanta|cuantos|cuantas|porque|puedes|podrias|me |sabes|tienes|hay que|debo|tengo|puedo|cae|caen|entra|entran)(?![a-zñ])/;
  const fu = b => { const m = b.m === 'mat' && cs(b.t) ? 'cs' : b.m; return { t: `${nombre(m)}: ${titulo(m, b.t)}`, u: `#/m/${m}/${b.t}` }; };
  let cs = () => false, nombre = m => m, titulo = (m, t) => t;
  const may = s => s.charAt(0).toUpperCase() + s.slice(1), dice = (v, sn) => (v ? (sn ? 'Sí' : 'Verdadero') : sn ? 'No' : 'Falso');

  let pend = null, dichas = new Set();
  function responde(q, n, H = {}) {
    if (H.nombre) nombre = H.nombre; if (H.titulo) titulo = H.titulo; cs = t => !!((H.mias || [])[0] === 'cs' && H.enCs && H.enCs(t)); const T = H.linea || (x => x), ms = H.mias || [];
    // «ponme una de verdadero o falso»
    if (/^(?:otra(?: de (?:verdadero o falso|v o f))?|(?:pon(?:me)?|dame|dime|hazme|quiero|vamos con|jugamos a|practicar?|repasar?)?(?: con)?(?: (?:una|otra|unas|algunas|frases|preguntas|afirmaciones|frase|pregunta|un test|test|ejercicios?|un ejercicio))?(?: de)? ?(?:verdadero (?:o|y) falso|v o f)(?: (?:de|sobre|en) (?!.*\b(?:como|contest|hac))[a-zñ ]{3,30})?)$/.test(n) && (pend || !/^otra$/.test(n))) {
      banco(); const mt = H.materiaEn && H.materiaEn(n), M = mt || (/^otra/.test(n) && pend && pend.m) || ms.find(Boolean) || '', A = B.filter(b => b.mano && (!M || b.m === (M === 'cs' ? 'mat' : M)) && (M !== 'cs' || !H.enCs || H.enCs(b.t))), L = A.filter(b => !dichas.has(b.f[0])); if (!A.length) return { h: `<p>De ${nombre(M)} no tengo frases para jugar.</p>`, fuentes: [] };
      if (!L.length) dichas.clear(); const l = L.length ? L : A, b = l[Math.floor(Math.random() * l.length)]; dichas.add(b.f[0]); pend = { b, m: M }; return { h: `<p>¿Verdadero o falso?</p><p><b>${T(b.f[0])}</b></p>`, fuentes: [], sigue: ['Verdadero', 'Falso'], juega: 1 };
    }
    { const x = n.match(/^(?:creo que )?(?:es )?(verdadero|verdadera|falso|falsa|v|f|cierto|verdad|mentira)[.!]?$/); if (x && pend && pend.b) { const b = pend.b, dijo = /^(?:v|c)/.test(x[1]), bien = dijo === b.v; pend = { m: pend.m }; return { h: `<p><b>${bien ? 'Bien' : 'No'}: es ${b.v ? 'verdadero' : 'falso'}.</b> ${T(b.p)}</p>`, fuentes: [fu(b)], sigue: ['Otra de verdadero o falso'], juega: 1 }; } }
    // varias a la vez: «a) … b) … c) …»
    { const partes = String(q).split(/(?:^|[\s:.;])(?:[a-h]|\d)\)\s+/i); if (partes.length > 2 && new RegExp(VF, 'i').test(partes[0])) { const L = partes.slice(1).map(x => x.trim().replace(/[.;]+$/, '')).filter(x => x.length > 8).slice(0, 8), R = L.map(x => mira(x, ms)); if (R.filter(r => r && r.v !== null).length) return { h: `<ol type="a">${L.map((x, i) => `<li>${R[i] ? (R[i].v === null ? `<b>Con matices.</b> ` : `<b>${dice(R[i].v)}.</b> `) + T(R[i].b.p) : `Esta no la tengo comprobada. Pregúntamela sola.`}</li>`).join('')}</ol>`, fuentes: [...new Map(R.filter(Boolean).map(r => [r.b.t, fu(r.b)])).values()].slice(0, 4), vf: 1 }; } }
    let s = frase(q), sn = 0; if (!s) { if (!/\?\s*$/.test(q) || /[.;:?!]\s+\S/.test(q.trim()) || PREG.test(n) || n.split(' ').length < 3) return null; s = q.replace(/[¿?]/g, '').trim(); sn = 1; }
    const r = mira(s, ms); if (!r || (sn && (r.nota < .86 || r.falta > .14 || r.v === null))) return null;
    const b = r.b; if (r.v === null) return { h: `<p><b>Con matices.</b> ${T(b.p)}</p>`, fuentes: [fu(b)], vf: 1 };
    return { h: `<p><b>${dice(r.v, sn)}.</b> ${T(b.p)}</p>`, fuentes: [fu(b)], vf: 1 };
  }
  const tiene = m => banco().some(b => b.mano && b.m === (m === 'cs' ? 'mat' : m)); raiz.AFIRMA = { responde, mira, frase, lee, banco, tiene }; if (typeof module !== 'undefined') module.exports = raiz.AFIRMA;
})(typeof window !== 'undefined' ? window : globalThis);
