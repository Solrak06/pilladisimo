// Vidas (window.VIDA): «¿cuándo nació Lorca?», «¿a qué edad murió Bécquer?», «¿de qué siglo es Molière?», «¿de dónde era Séneca?», «¿cuándo se aprobó el divorcio?». Datos: data/vidas.js
(raiz => {
  const norm = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[«»"“”¿?¡!.,;:]/g, ' ').replace(/[’']/g, '\'').replace(/\s+/g, ' ').trim();
  let V = null, POR = null;
  function lee() {
    if (V) return V; V = []; POR = new Map(); const pon = (k, p, f) => { if (!k) return; const L = POR.get(k) || []; if (!L.some(x => x.p === p)) L.push({ p, f }); POR.set(k, L); };
    for (const l of (raiz.VIDAS || '').split('\n')) {
      const c = l.split(' | ').map(x => x.trim()); if (c.length < 7) continue;
      const a = x => (x ? { a: +x.replace('h', ''), h: x[0] === 'h' } : null), p = { n: c[0], al: c[1] ? c[1].split(/;\s*/) : [], nac: a(c[2]), mue: a(c[3]), ed: c[4], ln: c[5], lm: c[6], u: c[7] || '' }; V.push(p);
      pon(norm(p.n), p, 3); p.al.forEach(x => pon(norm(x), p, 2));
      // por el apellido, si no hay nadie que se llame justo así
      const w = norm(p.n.replace(/,.*$/, '')).split(' '); if (w.length > 1) { pon(w.slice(1).join(' '), p, 1); pon(w.slice(-1)[0], p, 1); if (w.length > 2) pon(w.slice(-2).join(' '), p, 1); }
    }
    return V;
  }
  // a quién se refiere: primero el nombre justo, luego un apodo, luego el apellido
  function quien(z) {
    lee(); let k = norm(z).replace(/^(?:a |de |don |dona |el |la )?(?:poeta|poetisa|escritora?|pintora?|rey|reina|filosof[oa]|autora?|compositora?|musico|escultora?|arquitect[oa]|cientific[oa]|fisic[oa]|emperador|general|politic[oa]|novelista|dramaturg[oa]) /, '').replace(/ (?:el (?:poeta|pintor|escritor|filosofo|autor|musico|compositor|rey)|exactamente|mas o menos)$/, '');
    const L = POR.get(k) || POR.get(k.replace(/^(?:el|la|don|dona|san|santo|santa) /, '')); if (!L) return []; const f = Math.max(...L.map(x => x.f)); return L.filter(x => x.f === f).map(x => x.p);
  }
  const ano = x => `${x.h ? 'hacia ' : 'en '}${x.a < 0 ? `el ${-x.a} a. C.` : x.a < 200 ? `el ${x.a} d. C.` : x.a}`, corto = x => `${x.h ? 'h. ' : ''}${Math.abs(x.a)}${x.a < 0 ? ' a. C.' : ''}`;
  const ROM = n => { let s = ''; for (const [v, r] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += r; n -= v; } return s; };
  const siglo = x => ({ s: Math.ceil(Math.abs(x.a) / 100), ac: x.a < 0 }), dice = s => `${ROM(s.s)}${s.ac ? ' a. C.' : ''}`;
  const M = '(?:nacio|nace|nacido|nacida|murio|muere|fallecio|vivio|vivia|vive)', T = [
    [new RegExp(`^(?:cuando|en que (?:ano|anos|fecha|siglo|siglos|epoca)|que (?:ano|dia)|entre que (?:anos|siglos)) (?:es que )?(?:se )?(${M}|existio|escribio|escribia) (.+)$`), 1, 2],
    [new RegExp(`^(?:donde|en que (?:ciudad|pais|pueblo|lugar|sitio)) (${M}) (.+)$`), 1, 2, 'donde'],
    [/^(?:a que edad|con cuantos anos|con que edad|cuan joven) (murio|muere|fallecio) (.+)$/, 1, 2, 'edad'], [/^(?:cuantos anos|que edad) (vivio|tenia) (.+?)(?: (?:cuando|al) (?:se )?(?:murio|morir|fallecio))?$/, 1, 2, 'edad'],
    [/^(?:de que (siglo|siglos|epoca|ano|anos)|a que (siglo|epoca) pertenece|en que (siglo|epoca) (?:se )?situa) (?:es|era|son|fue)? ?(.+)$/, 1, 4, 'siglo'],
    [/^(?:de (?:donde|que pais|que ciudad|que nacionalidad)|que nacionalidad (?:tiene|tenia)) (?:es|era|fue)? ?(.+)$/, 0, 1, 'lugar'],
    [/^(?:fechas?|ano|anos|dia|lugar|dia y lugar|fecha y lugar|fechas?|siglo) (?:de |del )?(?:la |su )?(nacimiento|muerte|vida|nacimiento y muerte|fallecimiento)? ?(?:de |del )(.+)$/, 1, 2],
  ];
  // cuándo reinó o gobernó, y quién lo hacía en un año
  const gob = () => (raiz.GOBIERNOS || '').split('\n').map(l => l.split(' | ').map(x => x.trim().replace(/ \|$/, ''))).filter(c => c.length > 4).map(c => ({ n: c[0], c: c[1], a: +c[2].replace('h', ''), h: c[2][0] === 'h', b: c[3] ? +c[3] : null, nota: c[4].replace(/\s*\|$/, ''), e: c[5] === 'e' }));
  const anos = g => { const f = x => (x < 0 ? `el ${-x} a. C.` : x < 200 && g.a < 0 ? `el ${x} d. C.` : x < 200 ? `el ${x}` : `${x}`); return g.b === null ? `desde ${g.a}` : `${g.h ? 'más o menos ' : ''}de ${f(g.a)} a ${f(g.b)}`.replace(/\bde el\b/g, 'del').replace(/\ba el\b/g, 'al').replace(/^(.*) a\. C\. al (\d+ a\. C\.)$/, '$1 al $2'); };
  // «¿quién reinó después de Carlos IV?», «¿quién sucedió a Isabel II?»: quien mandaba al acabar o al empezar esa persona, sin mezclar reyes con presidentes del Gobierno
  const TRONO = { 'Isabel II>': 'Al principio, nadie: <b>Francisco Serrano</b> fue regente hasta 1871. El siguiente rey fue <b>Amadeo I</b>, de 1871 a 1873.', 'Isabel la Católica>': 'En Castilla, la corona pasó a su hija <b>Juana I</b>, aunque quien gobernó como regente fue <b>Fernando el Católico</b>, hasta 1516.', 'Carlos I<': 'En Aragón, su abuelo <b>Fernando el Católico</b>. En Castilla la reina era su madre, <b>Juana I</b>, a la que tenían apartada del poder.', 'Baldomero Espartero<': 'La regente era <b>María Cristina de Borbón</b>, la madre de Isabel II.', 'Amadeo I>': 'Nadie: al irse Amadeo I se proclamó la <b>Primera República</b>, en 1873. El siguiente rey fue <b>Alfonso XII</b>, desde finales de 1874.', 'Alfonso XII<': 'Antes hubo una república, la <b>Primera</b>, de 1873 a 1874. El rey anterior había sido <b>Amadeo I</b>, de 1871 a 1873.', 'Alfonso XIII>': 'Nadie: en 1931 se proclamó la <b>Segunda República</b>, con <b>Niceto Alcalá-Zamora</b> como presidente. El siguiente rey fue <b>Juan Carlos I</b>, en 1975.' };
  function vecino(n) {
    const m = n.match(/^(?:quien(?:es)?|que (?:rey|reina|presidente)) (?:es que )?(?:reino|reina|goberno|mando|vino|va|iba|hubo|estuvo|estaba|subio al (?:trono|poder)|llego al (?:trono|poder)|(?:fue|era|es) (?:el |la )?(?:rey|reina|presidente)(?: del gobierno)?|fue|era)(?: (?:de|en) espana)? (antes|despues|detras) (?:de|del|que) (?:el |la )?(?:rey |reina |reinado de )?(.+)$/), k = !m && n.match(/^quien (?:sucedio|sucede|sustituyo|relevo) (?:a|al) (?:rey |reina )?(.+)$/), z = !m && !k && n.match(/^(?:quien (?:fue|es|era) )?(?:el |la )?(sucesora?|heredero|heredera|antecesora?|predecesora?) (?:de|del) (?:rey |reina )?(.+)$/);
    if (!m && !k && !z) return null; const tras = m ? m[1] !== 'antes' : k ? true : /^(suc|her)/.test(z[1]), P = quien(m ? m[2] : k ? k[1] : z[2]); if (P.length !== 1) return null; const E = gob().filter(g => g.e), yo = E.filter(g => g.n === P[0].n)[0]; if (!yo) return null;
    const fijo = TRONO[yo.n + (tras ? '>' : '<')], F = h => ({ h, personas: [yo.n], u: P[0].u, quien: P[0] }), quita = tras ? 'Después de' : 'Antes de'; if (fijo) return F(`<p>${fijo}</p>`); if (tras && yo.b === null) return F(`<p><b>${yo.n}</b> sigue siendo ${yo.c}.</p>`);
    const G = c => /^(?:presidente del|jefe del) Gobierno(?! provisional)|^dictador/.test(c), y = tras ? yo.b : yo.n === 'Francisco Franco' ? 1939 : yo.a, L = E.filter(g => g.n !== yo.n && G(g.c) === G(yo.c) && (tras ? g.a <= y && (g.b === null || g.b > y) : g.a < y && g.b !== null && g.b >= y)).sort((a, b) => b.a - a.a || (b.b || 9999) - (a.b || 9999)).slice(0, 2); if (!L.length) return null;
    return F(`<p>${quita} <b>${yo.n}</b> (${yo.c}, ${anos(yo).replace(/\.$/, '')}):</p><ul>${L.map(g => `<li><b>${g.n}</b>, ${g.c}, ${anos(g).replace(/\.$/, '')}.${g.nota ? ` ${g.nota}` : ''}</li>`).join('')}</ul>`);
  }
  function mando(n, sabe) {
    let m = n.match(/^quien(?:es)? (?:reinaba|gobernaba|mandaba|dirigia|era (?:el |la )?(?:rey|reina|presidente|jefe del estado|jefe del gobierno)(?: del gobierno)?)(?: (?:en|de) espana)? (?:en|hacia|durante) (?:el ano |el )?(\d{4})(?: en espana)?$/);
    if (m) { const y = +m[1], L = gob().filter(g => g.e && g.a <= y && (g.b === null || g.b >= y)); if (!L.length || y > 2026) return null; return { h: `<p>${/era (?:el |la )?(?:rey|reina)/.test(n) && !L.some(g => /^(rey|reina)/.test(g.c)) ? `En ${y} España no tenía rey. Mandaba` : `En España, en ${y}`}:</p><ul>${L.map(g => `<li><b>${g.n}</b>, ${g.c}, ${anos(g).replace(/\.$/, '')}.${g.nota ? ` ${g.nota}` : ''}</li>`).join('')}</ul>`, personas: L.slice(0, 3).map(g => g.n), u: (quien(L[0].n)[0] || {}).u }; }
    m = n.match(/^(?:cuando|en que (?:ano|anos|fecha|fechas|siglo|epoca)|cuantos anos|cuanto(?: tiempo)?|desde cuando|de cuando a cuando) (reino|reina|reinaba|goberno|gobierna|gobernaba|mando|mandaba|(?:fue|es|era) (?:rey|reina|presidente|emperador|regente|dictador)(?: (?:de espana|del gobierno|de la republica|de roma))?|(?:subio|llego) al (?:trono|poder)|estuvo en el (?:trono|poder)) (?:de |del )?(.+)$/) || n.match(/^(?:cuando (?:fue|es) |cuanto duro |fechas? (?:de|del) |anos (?:de|del) )?(?:el )?(reinado|gobierno|mandato) de (.+)$/) && !/^(?:el )?(reinado|gobierno|mandato)/.test(n) && n.match(/(reinado|gobierno|mandato) de (.+)$/);
    // «quién fue Napoleón»: solo si el glosario no lo cuenta ya (`sabe`)
    const q0 = !m && n.match(/^quien (?:es|fue|era) ((?!el |la |los ).+)$/); if (q0 && !sabe(q0[1])) m = [0, 0, q0[1]];
    if (!m) return null; const P = quien(m[2]); if (P.length !== 1) return null; const G = gob().filter(g => g.n === P[0].n); if (!G.length) return null;
    return { h: G.map(g => `<p><b>${g.n}</b> fue ${g.c} <b>${anos(g).replace(/\.$/, '')}</b>${g.b !== null && !g.h && g.a * g.b > 0 && g.b - g.a > 1 ? `: ${g.b - g.a} años` : ''}.${g.nota ? ` ${g.nota}` : ''}</p>`).join('').replace(' fue ', G[0].b === null ? ' es ' : ' fue '), personas: [P[0].n], u: P[0].u, quien: P[0], mas: q0 ? responde(`cuándo nació ${P[0].n}`, sabe).h : '' };
  }
  function responde(q, sabe = () => true) {
    const n0 = norm(q).replace(/^(?:y |oye |dime |sabes )+/, '').replace(/^(?:cuantos anos|cuanto(?: tiempo)?) (?:paso|estuvo|se paso|se tiro|duro) (.+?) (?:en el (?:poder|trono|gobierno)|gobernando|reinando|mandando|de (?:rey|reina|presidente|dictador))$/, 'cuantos anos goberno $1'), g = mando(n0, sabe) || vecino(n0.replace(/(?:los )?reyes catolicos$/, 'isabel la catolica')); if (g) return { ...g, h: g.h + (g.mas || '') }; const n = norm(q).replace(/^(?:y |oye |pues |dime |di |sabes |me dices |me puedes decir |quiero saber |exactamente )+/, '').replace(/ (?:por favor|porfa)$/, ''); if (n.length > 90) return null;
    for (const [re, i, j, tipo] of T) {
      const m = n.match(re); if (!m) continue; const L = quien(m[j]); if (!L.length || L.length > 3) continue;
      const t = (tipo === 'donde' && /^(?:mu|fa)/.test(m[i]) && 'mue') || tipo || (/nac/.test(m[i] || '') ? 'nac' : /mu[er]|fallec/.test(m[i] || '') ? 'mue' : 'vida'), una = L.length === 1;
      const uno = p => {
        const N = p.nac, D = p.mue, con = p.ed ? `, con ${p.ed} años` : N && D && !N.h && !D.h && N.a > 0 ? `, con unos ${D.a - N.a} años` : '';
        const nace = N ? `nació ${ano(N)}${p.ln ? `, en ${p.ln}` : ''}` : p.ln ? `nació en ${p.ln}` : 'no se sabe cuándo nació', muere = D ? `murió ${ano(D)}${p.lm ? `, en ${p.lm}` : ''}${con}` : 'vive: no consta su muerte en diciembre de 2026';
        const may = s => s[0].toUpperCase() + s.slice(1), A = N && siglo(N), B = D ? siglo(D) : siglo({ a: 2026 }), S = !A || (A.s === B.s && A.ac === B.ac) ? `el siglo ${dice(B)}` : A.ac === B.ac ? `los siglos ${ROM(A.s)} y ${dice(B)}` : `los siglos ${dice(A)} y ${ROM(B.s)} d. C.`;
        const orden = t === 'mue' || t === 'edad' ? [muere, nace] : [nace, muere]; let h = `${may(orden[0])}. ${may(orden[1])}.`;
        if (t === 'siglo' || t === 'vida') h = `Vivió ${/^los/.test(S) ? 'entre' : 'en'} <b>${S}</b>${/C\.$/.test(S) ? '' : '.'} ${h}`.replace(D ? '' : 'Vivió', D ? '' : 'Vive'); if (t === 'lugar' || t === 'donde') h = p.ln || p.lm ? h : 'No tengo dónde nació ni dónde murió.';
        return `<p><b>${p.n}</b> (${N ? corto(N) : '¿?'}-${D ? corto(D) : ''}). ${h}</p>`.replace(/(\d+) a\. C\.-(h\. )?(\d+) a\. C\.\)/, '$1-$2$3 a. C.)'); };
      return { h: L.map(uno).join(''), personas: L.map(p => p.n), u: una ? L[0].u : (L.find(p => p.u) || {}).u, quien: una ? L[0] : null };
    }
    return null;
  }
  // «¿cuándo se aprobó el divorcio?»: el hecho que cubre todo lo que dice la pregunta. Si sobra una palabra que no se reconoce, se habla de otra cosa y no se contesta
  let HI = null; const alt = y => { const e = y.trim(); return e[0] === '=' ? `${e.slice(1)}(?![a-z0-9])` : `${e}[a-z0-9]*`; };
  const hitos = () => HI || (HI = (raiz.HITOS || '').split('\n').map(l => l.split(' | ').map(x => x.trim())).filter(c => c.length > 3).map(c => ({ g: c[0].split('+').map(x => new RegExp(`(?<![a-z0-9])(?:${x.split('/').map(alt).join('|')})`, 'g')), k: c[0], f: c[1], t: c[2], u: c[3] })));
  const DATE = /^(?:y |oye |dime |sabes )*(?:cuando|en que (?:ano|anos|fecha|dia|mes|siglo|epoca)|que (?:ano|dia)|(?:ano|fecha|dia) (?:de|del|en que)|hace cuanto|desde cuando)(?![a-z])/, HUECA = /^(?:y|en|que|es|se|la|el|los|las|lo|le|un|una|de|del|a|al|por|con|para|fue|fueron|era|son|ha|han|hay|hubo|vez|exactamente|oficialmente|definitivamente|espana|espanol(?:a|es|as)?|ley|tratado|batalla|guerra|firmo|firma|firmaron|aprobo|aprobaron|publico|descubrio|descubrieron|invento|inventaron|formulo|propuso|hizo|hicieron|creo|dio|tuvo|lugar|ocurrio|paso|produjo|celebro|mayo|plan|premio|gano|ganaron|literatura|medicina|historia|tiempo|poder|primera|primer|torre|museo|capilla|gran|nuevo|nueva|homo|union|rico|legalizo|legalizaron|legal|partido|sindicato|madrid|dia|mundo|humano|humana|antigua|antiguo|sucedio|acontecio|fecha|ano|mundial|democracia|dictadura|republica|franco|paris|berlin|reyes)$/;
  function hito(q) {
    const n = norm(q).replace(/\b(\d+)-?([a-z])\b/g, '$1 $2').replace(/ (?:por favor|porfa)$/, ''), m = n.match(DATE); if (!m || n.length > 90) return null; const z = n.slice(m[0].length).trim(); if (!z || /\b(?:no|si|usa|usan|usamos|utiliz\w+|pon\w*|lleva\w*)\b/.test(z)) return null; let b = null;
    for (const x of hitos()) { if (b && x.g.length <= b.g.length || !x.g.every(r => { r.lastIndex = 0; return r.test(z); })) continue; const queda = x.g.reduce((s, r) => s.replace(r, ' '), z).split(/[^a-z0-9ñ]+/).filter(w => w && !HUECA.test(w)); if (!queda.length) b = x; }
    return b && { h: `<p><b>${b.f}</b></p><p>${b.t}</p>`, u: b.u };
  }
  // «¿qué pasó en 1640?»: el año, en ANALES
  let AN = null; const anales = () => AN || (AN = Object.fromEntries((raiz.ANALES || '').split('\n').map(l => l.split(' | ').map(x => x.trim())).filter(c => c.length === 3).map(c => [c[0], { h: c[1], t: c[2] }])));
  const elAno = n => { const x = n.match(/^(?:y )?(?:dime |sabes )?(?:que (?:cosas? )?(?:importantes? )?(?:paso|pasa|pasaron|ocurrio|ocurre|ocurrieron|sucedio|sucede|hubo)|(?:que )?(?:hechos|acontecimientos)(?: importantes)?(?: hubo| ocurrieron| pasaron)?|por que es (?:importante|famoso|clave)|(?:que )?importancia (?:de|del|tiene|tuvo))(?: en espana)?(?: en| de| el| la historia| en la historia)*(?: ano)? (\d{3,4})(?: a ?c)?(?: en (?:espana|historia|la historia(?: de espana)?|historia de espana))?$/); return x && anales()[x[1]] ? { y: x[1], ...anales()[x[1]] } : null; };
  const API = { responde, quien, lee, gob, norm, hito, hitos, anales, elAno }; if (typeof module !== 'undefined' && module.exports) module.exports = API; raiz.VIDA = API;
})(typeof window !== 'undefined' ? window : globalThis);
