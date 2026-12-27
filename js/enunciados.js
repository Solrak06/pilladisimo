/* Reconoce un enunciado de examen pegado en «Preguntar» o en el buscador y dice qué pregunta resuelta es.
   data/huellas.js (lo hace herramientas/generar-huellas.mjs) guarda, de cada pregunta de data/pau, unas cuantas ternas de palabras seguidas en clave corta:
   con ellas salen las candidatas; después se carga el archivo de cada una y se compara el texto entero, con sus números.
   ENUNCIADOS.busca(texto, cargar) → { m, id, k } o null. ENUNCIADOS.respuesta(z) → lo que enseña el asistente. */
(function (raiz) {
  'use strict';
  const llana = s => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/([a-z])-\s*\n\s*(?=[a-z])/g, '$1');   // NFKD: «x²» queda «x2», como al copiarlo de un PDF, y «ﬁ», «fi»
  // el enunciado sin etiquetas, dibujos ni órdenes de TeX: quedan las palabras, las letras y los números de sus fórmulas, que es lo que se copia
  const texto = k => String((raiz.ENUN || {})[k] || '').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<\/?(?:sub|sup|b|i)>/g, '').replace(/<[^>]+>/g, ' ').replace(/&\w+;/g, ' ').replace(/\\(?:begin|end)\{\w+\}(?:\{[^}]*\})?/g, ' ').replace(/\\(?:operatorname|mathrm|text(?:rm)?)\{([^}]*)\}/g, ' $1 ').replace(/\\(sen|cos|tg|ln|log|sin|tan)\b/g, ' $1 ').replace(/\\[a-zA-Z]+/g, ' ').replace(/\{,\}/g, ',').replace(/[$\\{}^_&]/g, ' ').replace(/\s+/g, ' ').trim();
  const FUERA = new Set(['punto', 'puntos', 'pregunta', 'opcion', 'calificacion', 'maxima', 'apartado', 'apartados', 'datos', 'dato', 'ejercicio']);
  // las palabras de cuatro letras o más: las fórmulas llegan rotas de un PDF, y no cuentan
  const palabras = s => (llana(s).match(/[a-z\u0370-\u03ff]+/g) || []).filter(w => w.length > 3 && !FUERA.has(w));
  const clave = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); return (h ^ h >>> 15) >>> 8; };
  const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', corta = n => AB[n >> 18 & 63] + AB[n >> 12 & 63] + AB[n >> 6 & 63] + AB[n & 63];
  // y los primeros números, de tres en tres: dos problemas de funciones pueden decir lo mismo y cambiar solo la función
  const nums = s => { const N = (llana(s).replace(/\([^()]{0,12}puntos?\)|\b\d\.\d\)/g, ' ').replace(/(\d)\.(?=\d)/g, '$1,').match(/\d+(?:,\d+)?/g) || []).slice(0, 9), O = []; for (let i = 0; i + 2 < N.length; i++) O.push('#' + N.slice(i, i + 3).join(' ')); return O; };
  // de cada cuatro ternas seguidas se guarda la de clave menor: quien pega seis palabras seguidas de un enunciado coincide al menos en una
  function huella(s) { const W = palabras(s), T = []; for (let i = 0; i + 2 < W.length; i++) T.push(clave(W[i] + ' ' + W[i + 1] + ' ' + W[i + 2])); if (!T.length && W.length) T.push(clave(W.join(' '))); const O = new Set(); for (let i = 0; i < Math.max(1, T.length - 3); i++) { const V = T.slice(i, i + 4); if (V.length) O.add(Math.min(...V)); } nums(s).forEach(x => O.add(clave(x))); return [...O].map(corta); }
  const trozos = s => llana(s).replace(/(\d)\.(?=\d)/g, '$1,').replace(/[−–]/g, '-').match(/[a-z\u0370-\u03ff]+|\d+(?:,\d+)?/g) || [];
  const cuenta = L => { const M = new Map(); L.forEach(x => M.set(x, (M.get(x) || 0) + 1)); return M; };
  // cuánto de lo pegado está en el enunciado, y un poco cuánto del enunciado está en lo pegado (desempata entre dos casi iguales)
  const peso = w => /\d/.test(w) ? 1.2 : w.length > 3 ? 1 : .3;
  function parecido(a, b) { const A = cuenta(trozos(a)), B = cuenta(trozos(b)); let n = 0, ta = 0, tb = 0; for (const [w, k] of A) { const p = peso(w); ta += k * p; n += Math.min(k, B.get(w) || 0) * p; } for (const [w, k] of B) tb += k * peso(w); return { p: n / (ta || 1), q: n / (tb || 1) }; }
  let IDX = null;
  function indice() { if (IDX) return IDX; IDX = new Map(); for (const [f, t] of Object.entries(raiz.HUELLAS)) for (const l of t.split('|')) { const i = l.indexOf(' '), id = l.slice(0, i), h = l.slice(i + 1); for (let j = 0; j < h.length; j += 4) { const c = h.slice(j, j + 4); if (!IDX.has(c)) IDX.set(c, []); IDX.get(c).push(f + '/' + id); } } return IDX; }
  function candidatas(txt, n = 18) { const I = indice(), P = new Map(), H = huella(txt); for (const c of H) { const L = I.get(c); if (L) for (const x of L) { const o = P.get(x) || { x, n: 0, v: 0 }; o.n++; o.v += 1 / Math.sqrt(L.length); P.set(x, o); } } return [...P.values()].sort((a, b) => b.v - a.v).slice(0, n); }
  const larga = txt => palabras(txt).length > 7, materiaDe = f => f.replace(/-\d+$/, '');
  async function busca(txt, cargar) {
    if (!larga(txt)) return null; await cargar('huellas'); const C = candidatas(txt); if (!C.length) return null; await cargar(...new Set(C.map(c => 'pau-' + c.x.split('/')[0])), 'huellas');
    const L = C.map(c => { const [f, id] = c.x.split('/'), m = materiaDe(f), k = `${m}:${id}`; return { m, id, k, ...parecido(txt, texto(k)) }; }).sort((a, b) => (b.p + b.q * .2) - (a.p + a.q * .2)), z = L[0];
    // o casi todo lo pegado es suyo, o lo pegado trae el enunciado entero y algo más (el examen con sus instrucciones)
    if (z.p < .7 && !(z.q > .85 && palabras(texto(z.k)).length > 7)) return null; z.otras = L.slice(1).filter(x => x.p + x.q * .2 > z.p + z.q * .2 - .02 && x.k !== z.k).slice(0, 2);
    await cargar('problemas-lista'); if (!(raiz.EXPL || {})[z.k]) await cargar('problemas-mas'); return z;
  }
  const ficha = z => ((raiz.DATA || {})[z.m] || []).find(p => p.id === z.id) || {}, dir = z => `#/${z.m}/problema/${z.id}`;
  const CONV = { Modelo: 'modelo', Ordinaria: 'ordinaria', Extraordinaria: 'extraordinaria' };
  const cual = z => { const p = ficha(z); return `${MATERIAS.find(x => x.id === z.m).corto}, Madrid ${p.y}, ${String(CONV[p.c] || p.c || '').toLowerCase().replace('-', ', ')}`; };
  const titulo = z => ficha(z).tit || ((raiz.EXPL || {})[z.k] ? PAU.tema(z.k) : PAU.titulo(z.k));
  function respuesta(z) {
    const E = (raiz.EXPL || {})[z.k] || {}, A = (E.apartados || []).filter(a => a.resultado), lec = (E.teoria || []).map(t => ({ t, i: temasTit(z.m, t) })).filter(x => x.i).slice(0, 2);
    return { h: `<p>${z.p > .93 ? 'Esa pregunta es de un examen y está resuelta aquí' : 'Se parece mucho a una pregunta de examen que está resuelta aquí. Mira si los datos son los mismos'}: <b>${cual(z)}</b>.</p>${E.idea ? `<p>${E.idea}</p>` : ''}${A.length ? `<details class="mas"><summary>Ver solo el resultado</summary><ul>${A.map(a => `<li>${a.label ? `${a.label} ` : ''}${a.resultado}</li>`).join('')}</ul></details>` : ''}`,
      fuentes: [{ t: 'La solución, paso a paso', u: dir(z) }, ...z.otras.map(o => ({ t: `Casi igual: ${cual(o)}`, u: dir(o) })), ...lec.map(x => ({ t: x.i, u: `#/m/${z.m}/${x.t}` }))], examen: z };
  }
  const temasTit = (m, t) => { const X = raiz.N && N.tema(m, t); return X ? X.titulo : ''; };
  raiz.ENUNCIADOS = { texto, palabras, huella, candidatas, parecido, larga, busca, respuesta, cual, titulo, dir };
})(typeof window !== 'undefined' ? window : globalThis);
