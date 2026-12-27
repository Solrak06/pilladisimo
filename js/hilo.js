/* El hilo de «Preguntar»: entiende las preguntas cortas que se apoyan en la anterior y las completa.
   «Guerra civil» y después «¿quién la ganó?» es «¿quién ganó la guerra civil?»; «¿qué es la mitosis?», «¿y la meiosis?» y «¿en qué se
   diferencian?» acaba en «diferencia entre la mitosis y la meiosis».
   nota(q, antes)            lo que hay que recordar de una pregunta: { q, a, b, p }. a: de qué se habla; b: lo anterior; p: la pregunta con @ en su sitio
   completa(q, h)            las preguntas enteras que puede querer decir, de más a menos segura: [{ q, a, b, p, corta }]
   responde(q, ctx, pide, H) prueba cada una con pide(q, ctx) y se queda con la primera que contesta de verdad; si no es una pregunta corta, null
   Lo usa js/cerebro.js; js/asistente.js guarda r.hilo y lo devuelve en ctx.h. Prueba: node pruebas/hilo.mjs */
(function (raiz) {
  'use strict';
  const norm = t => String(t || '').toLowerCase().normalize('NFD').replace(/(?!\u0303)[\u0300-\u036f]/g, '').normalize('NFC');
  const limpia = q => String(q || '').replace(/[¿?¡!]/g, '').replace(/\s+/g, ' ').replace(/[.,;:\s]+$/, '').trim();
  const une = s => s.replace(/(^| )de el (?=\S)/gi, '$1del ').replace(/(^| )a el (?=\S)/gi, '$1al ').replace(/\s+/g, ' ').trim();
  const ART = /^(?:el|la|los|las|un|una|unos|unas|lo) /i;

  // rasgos que se piden de algo: «¿y las causas?»
  const RASGO = 'causas?|motivos|consecuencias?|efectos|resultados?|caracteristicas|rasgos|tipos|clases|partes|elementos|componentes|fases|etapas|funcion(?:es)?|ventajas(?: e inconvenientes| y desventajas)?|inconvenientes|desventajas|importancia|estructura|unidades|formula|formulas|ejemplos?|obras?|autores|definicion|significado|resumen|origen|antecedentes|aplicaciones|usos|propiedades|estilo|temas|simbolos?|simbolismo|contexto(?: historico)?|argumento|personajes|protagonistas|reactivos|productos|vegetacion|temperaturas?|precipitaciones|clima|relieve|fauna|suelo|localizacion|objetivos|limitaciones|requisitos';
  // verbos que por sí solos no dicen de qué se habla
  const VERBO = 'es|era|fue|son|eran|fueron|esta|estan|estaba|se (?:usa|usan|utiliza|utilizan|aplica|aplican|puede usar|pueden usar|puede aplicar|puede hacer|calcula|calculan|hace|hacen|halla|hallan|mide|miden|forma|forman|produce|producen|produjo|da|dan|encuentra|encuentran|localiza|localizan|situa|situan|resuelve|resuelven|comenta|comentan|escribe|escribio|pinto|publico|estreno|construyo|compuso|creo|fundo|firmo|aprobo|promulgo|descubrio|invento|llama|llaman|representa|dibuja|ajusta|identifica|reconoce|distingue|conjuga|declina|traduce|separa|demuestra)|ocurre|ocurren|ocurrio|pasa|paso|sucede|sucedio|empezo|empieza|comenzo|comienza|estallo|acabo|acaba|termino|termina|duro|dura|gano|ganaron|perdio|perdieron|hizo|hacen|hace|hacia|escribio|pinto|compuso|publico|estreno|descubrio|invento|creo|fundo|nacio|murio|vivio|dijo|defendia|defiende|defendio|pensaba|piensa|propuso|propone|critica|critico|sirve|sirven|funciona|funcionan|significa|goberno|reino|mandaba|mando|firmo|participo|participaron|lucho|lucharon|construyo|vale|valen|pesa|aparecio|surgio|surge|desaparecio|cayo|fracaso|triunfo|importa|es (?:tan )?importante|influyo|influye|apoyo|apoyaron|esculpio|diseño|dirigio|formulo|enuncio|aprobo|voto|votaban|gustaba|estudio|trabajo|afecta|afecto|representa|simboliza|expresa|gobernaba|gobierna|reinaba|proclamo|provoco|causo|trajo|cambio|consiguio|queria|querian|pedia|pedian|decia|apoyaba|apoyaban|perseguia|existe|existio|llego|entro|salio|nacieron|murieron|crecio|bajo|subio|libra|libro la guerra';
  const INT = 'quien(?:es)?|de quien|a quien|contra quien|con quien|que|cual|cuales|como|cuando|donde|en donde|de donde|por que|para que|cuanto|cuanta|cuantos|cuantas|en que (?:ano|siglo|fecha|lugar|sitio|epoca|consiste|se basa)|de que (?:ano|siglo|epoca|estilo|movimiento|corriente|material|tipo|trata|va)|a que (?:generacion|movimiento|epoca|estilo|corriente|grupo|escuela|genero|etapa) pertenecen?|desde cuando|hasta cuando|cuanto tiempo|que mas';
  const SOLA = new RegExp(`^(?:${INT})(?: (?:no )?(?:lo |la |los |las |le |les |me lo |se lo |se la )?(?:${VERBO}))?(?: (?:eso|esto|esa|ese|el|ella|ellos|ellas))?$`);
  const PERSONA = /^(?:que|como|cuando|donde)\b.*\b(?:nacio|murio|vivio|pensaba|defendia|defendio|dijo|reino|goberno)$/;
  const PERO = /^(?:que (?:es|son)(?: (?:eso|esto))?|quien (?:es|fue)|por que|como|cuando|que|cual|cuales|donde|para que|que hace|que haces|que pasa|que hago|cuanto dura|cuanto vale|como es|como va)$/; // sin nada más, no se sabe qué se pide: eso lo lleva el hilo de la lección

  const OPS = [['integral|primitiva|integra', 'integral de @'], ['(?:primera )?derivada|deriva', 'derivada de @'], ['segunda derivada|derivada segunda', 'segunda derivada de @'], ['dominio', 'dominio de @'], ['asintotas', 'asíntotas de @'], ['grafica|dibujo|representacion|dibujala|representala', 'dibuja @'], ['maximos(?: y minimos)?|minimos|extremos|monotonia|crecimiento', 'máximos y mínimos de @'], ['puntos? de inflexion|curvatura', 'puntos de inflexión de @']];
  const OP = /^(?:(?:calcula|halla|haz|dame|hazme|cu[aá]l es) )?(?:la |el |los |las )?(?:(?:primera |segunda )?derivada(?: segunda| primera)?|integral|primitiva|dominio|as[ií]ntotas|dibuja|representa|estudia|m[aá]ximos y m[ií]nimos|puntos de inflexi[oó]n|l[ií]mite)(?: de)? (.*x.*)$/i;
  const CABEZA = [
    /^(?:(?:pero |entonces |y |oye |vale |a ver )*)(?:qu[eé]|qui[eé]n(?:es)?|cu[aá]l(?:es)?) (?:es|son|era|eran|fue|fueron|significa|significan|quiere decir) (.+)$/i,
    /^(?:expl[ií]came|explica|h[aá]blame (?:de|sobre)|h[aá]blame acerca de|cu[eé]ntame(?: algo)?(?: (?:de|sobre))?|define|defin[ií]ci[oó]n de|res[uú]me(?:me)?|(?:hazme |dame )?(?:un )?resumen de|qu[eé] sabes (?:de|sobre)|informaci[oó]n (?:de|sobre)|dime (?:qu[eé] es|qui[eé]n (?:es|fue)|algo (?:de|sobre))) (.+)$/i,
    /^(?:(?:dime|dame|cu[aá]les (?:son|fueron)|explica|qu[eé]) )?(?:las |los |la |el |sus )?(?:principales )?(?:causas|motivos|consecuencias|efectos|caracter[ií]sticas|rasgos|tipos|clases|partes|fases|etapas|funci[oó]n|funciones|ventajas|inconvenientes|importancia|estructura|unidades|f[oó]rmulas?|ejemplos?|obras|definici[oó]n|significado|origen|antecedentes|aplicaciones|usos|propiedades|temas|s[ií]mbolos|simbolismo|argumento|personajes) de (.+)$/i,
    /^(?:c[oó]mo|cu[aá]ndo|d[oó]nde|por qu[eé]|para qu[eé]|cu[aá]nto|qui[eé]n|qu[eé]) (?:se )?(?:me )?(?:usa|usan|utiliza|aplica|puede usar|calcula|calculan|hace|hacen|halla|mide|forma|produce|produjo|encuentra|comenta|comento|ocurre|ocurri[oó]|pas[oó]|empez[oó]|empieza|estall[oó]|acab[oó]|termin[oó]|dur[oó]|gan[oó]|perdi[oó]|hizo|escribi[oó]|pint[oó]|compuso|descubri[oó]|invent[oó]|naci[oó]|muri[oó]|vivi[oó]|sirve|sirven|funciona|funcionan|surgi[oó]|cay[oó]|fue|est[aá]|calculo|hago|uso) (.+)$/i,
    /^(?:(?:en|de|a|con) qu[eé] (?:a[nñ]o|siglo|[eé]poca|fecha|edad|ciudad|pa[ií]s|nacionalidad|estilo|movimiento|generaci[oó]n|corriente)|de d[oó]nde|cu[aá]ntos a[nñ]os|cu[aá]nto(?: tiempo)?|cu[aá]ndo|d[oó]nde|qui[eé]n) (?:se )?(?:es|era|son|fue|naci[oó]|muri[oó]|vivi[oó]|rein[oó]|reinaba|gobern[oó]|gobernaba|empez[oó]|acab[oó]|termin[oó]|dur[oó]|pertenece|pertenec[ií]a|ten[ií]a|surgi[oó]|se escribi[oó]|se pint[oó]) (.+)$/i,
    /^(?:(?:dime|expl[ií]ca(?:me)?|cu[eé]ntame) )?de qu[eé] (?:va|trata|iba|trataba|habla) (.+)$/i,
    /^(?:declina|conjuga|analiza|traduce|compara|comenta) (.+)$/i];
  const SOLO = new RegExp(`^(?:las |los |la |el |sus? )?(?:${RASGO})$`);
  const VACIO = /^(?:esto|eso|lo|ello|algo|todo|nada|el tema|la leccion|la pregunta|el ejercicio|yo|t[uú])$/i;

  // «la guerra civil española y sus causas» → la guerra civil española
  const recorta = s => s.replace(/ (?:y|e) (?:sus?|las?|los) (?:causas|consecuencias|caracter[ií]sticas|partes|tipos|funciones|etapas|obras)$/i, '').replace(/ (?:por favor|porfa)$/i, '').trim();
  function asunto(q) {
    const s = limpia(q).replace(/^(?:y|pues|vale|oye|a ver|entonces) /i, ''); if (!s || s.length > 140) return null;
    const d = s.match(/^(?:(?:dime|explica|expl[ií]came|cu[aá]l es|cu[aá]les son|qu[eé]) )?(?:la |las )?diferencias? (?:hay )?(?:entre|de) (.+?) (?:y|e|con) (.+)$/i); if (d) return { a: d[2], b: d[1], p: '' };
    const op = s.match(OP); if (op) return { a: op[1], p: s.replace(op[1], '@'), f: 1 };
    for (const re of CABEZA) { const m = s.match(re) || s.replace(/ del /i, ' de el ').match(re); if (!m) continue; const a = recorta(m[1]); if (a.length < 2 || a.length > 70 || VACIO.test(a)) return null; const t = ` ${s}`.includes(` ${a}`) ? s : s.replace(/ del /i, ' de el '); return { a, p: ` ${t}`.includes(` ${a}`) ? ` ${t}`.replace(` ${a}`, ' @').trim() : '' }; }
    if (/[=<>+]|\d{3}/.test(s) || /^(?:c[oó]mo|qu[eé]|qui[eé]n|cu[aá]l|cu[aá]ndo|d[oó]nde|por qu[eé]|para qu[eé]|cu[aá]nto|pon(?:me)?|dame|haz(?:me)?|quiero|dime|no|s[ií]|hola|gracias|calcula|resuelve|halla|corrige|escribe|pasa|de|del|en|con|para|a|al|por|sobre|sin|entre)(?= |$)/i.test(s)) return null;
    return s.split(' ').length <= 7 && s.length <= 60 ? { a: recorta(s), p: '@' } : null;
  }
  function nota(q, antes = {}) {
    const s = limpia(q), k = completa(q, antes)[0]; if (k && (k.corta || k.rasgo)) return { ...antes, q: k.q }; const x = asunto(q); if (!x || SOLO.test(norm(x.a))) return { q: s, a: antes.a || '', b: antes.b || '', p: '' };
    const mismo = norm(x.a).replace(ART, '') === norm(antes.a || '').replace(ART, ''); return { q: s, a: x.a, b: x.b || (mismo ? antes.b : antes.a) || '', p: x.p, f: x.f || 0 };
  }

  const plural = w => (/[aeiou]$/i.test(w) ? w + 's' : /z$/i.test(w) ? w.slice(0, -1) + 'ces' : /[áéíóú][ns]$/i.test(w) ? w.replace(/[áéíóú](?=[ns]$)/i, c => 'aeiou'['áéíóú'.indexOf(c.toLowerCase())]) + 'es' : /s$/i.test(w) ? w : w + 'es');
  const pon = (p, a) => une(p.replace('@', a)), de = (r, a) => une(`${r} de ${a}`);
  // «la de Madoz», después de «la desamortización de Mendizábal»: la desamortización de Madoz
  const nucleo = a => a.replace(/ (?:de|del|en|según|con) .+$/i, '');
  function completa(q0, h) {
    if (!h || !q0 || !(h.a || h.p || h.q)) return []; const s0 = limpia(q0), s = s0.replace(/^(?:(?:y|pues|vale|ok|oye|bueno|ahora|entonces|pero|a ver)[ ,]+)+/i, ''), y = s !== s0, n = norm(s), { a, b } = h, L = [], mete = (q, x = {}) => L.push({ q: une(q), a, b, p: '', f: h.f, ...x }), es = r => new RegExp(`^(?:${r})$`).test(n); if (!n || n.split(' ').length > 9) return [];
    // una función: «¿y la integral?», «dibújala»
    if (h.f) { for (const [r, p] of OPS) if (es(`(?:cual es |calcula |haz |hazme |dame )?(?:la |el |los |las |su |sus )?(?:${r})`)) mete(pon(p, a), { p }); const fx = y && s.match(/^(?:la |el )?(?:de |con )?([^=]*\d*(?:x|e\^).*)$/i); if (fx && h.p && !L.length) mete(pon(h.p, fx[1]), { a: fx[1], p: h.p }); return L; }
    // dos cosas: «¿en qué se diferencian?», «¿cuál es mejor?»
    if (es('(?:en que se (?:diferencian?|distinguen?|parecen?)|(?:que |cual es la |cuales son las |dime las? |la |las |sus )?diferencias?(?: (?:hay|tienen|entre (?:ellos|ellas|los dos|las dos|ambos|ambas)))*|compara(?:los|las|melos|melas)|(?:haz(?:me)? )?(?:una |la )?(?:comparacion|tabla comparativa|comparativa)|como (?:los|las) distingo|es lo mismo|son lo mismo|no es lo mismo)')) { if (b && a) { mete(`diferencia entre ${b} y ${a}`); } return L; }
    if (es('(?:cual (?:es|son)|que es) (?:el |la |los |las )?(?:mejor|peor|mas (?:usad[oa]|segur[oa]|rapid[oa]|facil|fiable))|cual (?:elijo|uso|escojo|conviene|interesa)(?: mas)?') && a && b) { mete(`cuál es mejor ${b} o ${a}`); mete(`diferencia entre ${b} y ${a}`); return L; }
        if (/^declina /i.test(h.q || '') && es('(?:en |el |la )?(?:plural|singular|nominativo|vocativo|acusativo|genitivo|dativo|ablativo)(?: (?:plural|singular))?')) { mete(h.q, { corta: 1 }); return L; }
    if (/^conjuga /i.test(h.q || '') && !/ en /.test(h.q) && es('(?:en |el )?(?:pasado|presente|futuro|imperfecto|perfecto|pluscuamperfecto|subjuntivo|condicional|pasiva|infinitivo|participio)(?: (?:simple|perfecto|de subjuntivo))?')) { mete(`${h.q} ${s}`, { corta: 1 }); mete(h.q, { corta: 1 }); return L; }
    // «¿y 100?», «¿y de 0,01 M?», después de una cuenta: la misma con otro número
    { const x = y && s.match(/^(?:de |con |a |si (?:es|son|fuera|fueran) )?([-−]?\d+(?:[.,]\d+)?)\s*([a-zA-Zµ%°²³\/]*)$/); if (x && /\d/.test(h.q || '')) { const re = x[2] ? new RegExp(`[-−]?\\d+(?:[.,]\\d+)?(?=\\s*${x[2].replace(/[/^$.*+?()[\]{}|]/g, '\\$&')}(?![a-zA-Z]))`) : /[-−]?\d+(?:[.,]\d+)?/; if (re.test(h.q)) mete(h.q.replace(re, x[1]), { cuenta: 1 }); return L; } }
    // «¿y en Lengua?», «¿y de la Transición?»
    { const e = y && s.match(/^(en|para|con|a|de(?:l)?) (.{2,40})$/i), pq = limpia(h.q || '').replace(/ del /gi, ' de el '), re = e && new RegExp(` ${e[1].replace(/l$/i, '')} (?:el |la |los |las )?[^ ]+(?: [^ ]+){0,2}$`, 'i'); if (e) { if (re.test(pq)) { const z = une(pq.replace(re, ` ${s}`)); mete(z, { ...(asunto(z) || { a: '', p: '' }), b: a, otra: 1 }); } return L; } }
    if (!a) return L;
    // «la de Madoz», «los del sur»
    const d = s.match(/^(?:qu[eé] es |cu[aá]l es )?(?:el|la|los|las) (de(?:l)?|en) (.+)$/i); if (d && d[2].length < 40) { const x = `${nucleo(a)} ${d[1]} ${d[2]}`; mete(h.p ? pon(h.p, x) : `qué es ${x}`, { a: x, b: a, p: h.p }); if (h.p !== '@') mete(`qué es ${x}`, { a: x, b: a, p: 'qué es @' }); return L; }
    // «¿cuál es la normal?», después de «tipos de falla»
    const j = s.match(/^(?:cu[aá]l es|qu[eé] es|c[oó]mo es) (el|la) ([\p{L}]{4,20})$/iu); if (j && /tipos|clases/i.test(h.q || '') && a.split(' ').length < 4) { const x = `${j[1]} ${nucleo(a).replace(ART, '').replace(/([aeo])s$/i, '$1')} ${j[2]}`; mete(`qué es ${x}`, { a: x, b: a, p: 'qué es @' }); }
    // una letra de una fórmula: «¿qué es k?», «despeja r», «unidades de K»
    const k = s.match(/^(?:qu[eé] (?:es|significa|representa)|cu[aá]nto vale|despeja(?:r|me)?|c[oó]mo (?:se )?despej[ao]|en qu[eé] (?:unidades )?se mide|unidades de)(?: la| el)? (\p{L}[\p{L}\d_₀-₉]{0,2})$/iu); if (k && !/^(?:eso|una?|van|tir|adn|arn|ph|pib|per)$/i.test(k[1])) { mete(`${s} en ${a}`.replace(/^((?:c[oó]mo (?:se )?)?despej\w+ .+) en /i, '$1 de '), { corta: 1 }); return L; }
    // un rasgo: «¿y las causas?», «características», «¿qué partes tiene?»
    const g = n.match(new RegExp(`^(?:(?:dime|dame|explica|explicame|cuales? (?:son|es|fueron|fue)|que|cuantos|cuantas|pon(?:me)?|hazme|haz|di|quiero) )?(?:unos |unas |un |una |algun |algunos |algunas |las |los |la |el |su |sus )?(?:principales )?(${RASGO})(?: (?:tiene|tienen|hay|tuvo|tuvieron|tenia|dejo|es|son|fue|habia))?(?: (?:mas importantes|principales))?$`)); if (g) { const w = s.match(new RegExp(`(?:^| )(${g[1].split(' ').map(x => '\\S{' + x.length + '}').join(' ')})(?= |$)`, 'i')), r = w ? s.split(' ').filter(x => g[1].split(' ').includes(norm(x))).join(' ') : g[1]; mete(de(r, a), { p: `${r} de @`, rasgo: 1 }); const u = a.match(/^una? (\p{L}{3,})$/iu); if (u) mete(de(r, plural(u[1])), { p: `${r} de @`, rasgo: 1 }); return L; }
    if (es('(?:otras?|mas|que otras?) (?:obras?|cuadros?|libros?|novelas?|poemas?)(?: (?:suy[oa]s?|del autor|de la autora|tiene|hizo|escribio|pinto|del mismo(?: autor)?))*')) { mete(`obras de ${a}`, { p: 'obras de @', autor: 1 }); return L; }
    // «¿dónde?», después de «¿cuándo murió Lorca?»
    { const z = /^(?:y )?(?:d[oó]nde|cu[aá]ndo|a qu[eé] edad|en qu[eé] (?:a[nñ]o|ciudad|siglo))$/i.test(s) && (h.p || '').match(/^(?:cu[aá]ndo|d[oó]nde|a qu[eé] edad|en qu[eé] \S+)( .*@)$/i); if (z) { mete(pon(s + z[1], a), { corta: 1, p: s + z[1] }); return L; } }
    // «¿quién la ganó?», «¿cuándo se usa?», «¿a qué generación pertenece?»
    if (SOLA.test(n) && !PERO.test(n)) { const sin = s.replace(/ (?:eso|esto|esa|ese|[eé]l|ella|ellos|ellas)$/i, ''), x = sin.replace(/^((?:de |a |con |contra )?(?:qui[eé]n(?:es)?|qu[eé]|c[oó]mo|cu[aá]ndo|d[oó]nde|por qu[eé]|para qu[eé]|cu[aá]nto)(?: no)?) (?:lo|la|los|las|le|les|se lo|se la) /i, '$1 ').replace(/^qu[eé] m[aá]s /i, 'qué '); mete(`${x} ${a}`, { corta: 1 }); if (/^quien .*\b(?:dijo|defendi\w+|defiende|propuso|propone|formulo|enuncio|creo|invento|descubrio|escribio|pinto|hizo)$/.test(n)) mete(`de quién es ${a}`, { corta: 1 }); if (PERSONA.test(n)) mete(`quién fue ${a}`, { corta: 1 }); return L; }
    const v = s.match(/^(?:c[oó]mo|cu[aá]ndo|para qu[eé]) (?:lo|la|los|las) (calculo|hago|uso|resuelvo|estudio|aplico|hallo|comento|ajusto|distingo|reconozco|dibujo|escribo|identifico)$/i); if (v) { const T = { calculo: 'calcula', hago: 'hace', uso: 'usa', resuelvo: 'resuelve', estudio: 'estudia', aplico: 'aplica', hallo: 'halla', comento: 'comenta', ajusto: 'ajusta', distingo: 'distingue', reconozco: 'reconoce', dibujo: 'dibuja', escribo: 'escribe', identifico: 'identifica' }; mete(`${s.split(' ')[0]} se ${T[v[1].toLowerCase()]} ${a}`, { corta: 1 }); return L; }
    // «¿y templum?», «¿y la meiosis?», «¿y en Lengua?»: la misma pregunta con otra cosa
    if (y) {
      if (n.split(' ').length <= 6 && h.p && h.p !== '@' && !new RegExp(`^(?:${INT})\\b`).test(n) && !/^(?:si|no|ya|eso|esto|otro|otra|nada|luego|despues|ahora|ademas|bien|tu|yo)\b/.test(n)) {
        // «¿y la segunda?», después de «la primera ley de Newton»
        const oa = a.match(/^(?:el |la )?(primer[ao]?|segund[ao]|tercer[ao]?|cuart[ao]|quint[ao]) (.+)$/i), os = s.match(/^(?:el |la )?(primer[ao]?|segund[ao]|tercer[ao]?|cuart[ao]|quint[ao])$/i); if (oa && os) { const x = `la ${os[1]} ${oa[2]}`.replace(/^la (\S+o|primer|tercer) /i, 'el $1 '); mete(pon(h.p, x), { a: x, b: a, p: h.p, otra: 1 }); return L; }
        // «¿y el oceánico?», después de «el clima mediterráneo»: primero por su nombre y, si no lo tiene, el clima oceánico
        const u = a.match(/^((?:el|la|los|las) [\p{L}]+) ([\p{L}]{4,})$/iu), w = s.match(/^((?:el|la|los|las)) ([\p{L}]{4,})$/iu), x = u && w && norm(u[1]).startsWith(norm(w[1]) + ' ') && `${u[1]} ${w[2]}`;
        mete(pon(h.p, s), { a: s, b: a, p: h.p, otra: 1, firme: !!x }); if (x) { mete(pon(h.p, x), { a: x, b: a, p: h.p, otra: 1, de: w[2] }); mete(pon(h.p, s), { a: s, b: a, p: h.p, otra: 1 }); } if (!/^qu[eé] es @$/i.test(h.p)) mete(`qué es ${s}`, { a: s, b: a, p: 'qué es @', otra: 1, firme: 1 }); if (h.p0 && h.p0 !== h.p && h.p0 !== '@') mete(pon(h.p0, s), { a: s, b: a, p: h.p0, otra: 1 }); }
      else if (h.p === '@' && n.split(' ').length <= 5 && ART.test(s)) mete(s, { a: s, b: a, p: '@', otra: 1 }); }
    return L;
  }

  const FLOJA = new Set('guerra ley teoria principio teorema regla metodo sistema proceso tipo clase forma parte periodo epoca siglo obra autor concepto efecto campo'.split(' '));
  function responde(q, ctx, pide, H) {
    const h = ctx.h; if (!h) return null; const L = completa(q, h); if (!L.length) return null;
    const raices = s => norm(s).split(/[^a-zñ0-9]+/).filter(w => w.length > 3 && !/^(?:para|como|cuando|donde|entre|desde|sobre|segun)$/.test(w)).map(w => w.slice(0, 5)), dice = (r, a) => { const T = new Set(raices(`${H.plano(r.h || '')} ${(r.doc || []).slice(0, 1).map(x => `${x.d.p || ''} ${x.d.s || ''} ${H.titulo(x.d)}`).join(' ')} ${(r.fuentes || []).slice(0, 1).map(f => f.t).join(' ')}`)), W = raices(a), F = W.filter(w => ![...FLOJA].some(x => x.slice(0, 5) === w)), U = F.length ? F : W; return !U.length || U.some(w => T.has(w)); };
    const mat = r => ((r.fuentes && r.fuentes[0] && r.fuentes[0].u.match(/^#\/(?:m|formulas)\/([\w-]+)/)) || [])[1] || '', c = { ...ctx, h: undefined }, casa = m => m === ctx.m || (/^(?:mat|cs)$/.test(m) && /^(?:mat|cs)$/.test(ctx.m || '')), vale = r => r && !r.nose && (r.h || r.quiz || r.ejer);
    const con = (r, x) => ({ ...r, ...(ctx.o && !r.o && !x.autor && (x.corta || x.rasgo) ? { o: ctx.o } : {}), hilo: { q: x.q, a: x.a, b: x.b, p: x.p || (x.corta && ` ${x.q}`.endsWith(` ${x.a}`) ? `${x.q.slice(0, -x.a.length)}@` : ''), p0: h.p, f: x.f || 0 }, dice: x.q });
    for (const x of L) {
      if (x.autor && ctx.o && H.autor) { const z = H.autor(ctx.o); if (z) x.q = `obras de ${z}`, x.a = z; }
      const r = pide(x.q, x.corta || x.rasgo ? c : { ...c, o: undefined }); if (!vale(r) || (x.firme && r.fondo)) continue;
      if (x.cuenta) { if (r.fondo) continue; return con(r, x); }
      if (x.corta && r.fondo && (/^(?:de )?qui[eé]n/i.test(x.q) || ctx.o)) continue;
      if (x.otra && ctx.m && mat(r) && !casa(mat(r))) { const m2 = H.enMateria(x.q, x.a, ctx.m); if (m2) return con(m2, x); if (r.fondo) continue; }
      if (!dice(r, x.de || x.a) && (r.fondo || x.otra || !casa(mat(r)))) continue; if (r.fondo && x.rasgo && !new RegExp(`\\b${norm(x.p).slice(0, 5)}`).test(norm(H.plano(r.h)))) continue; return con(r, x);
    }
    // una pregunta que no dice nada por sí sola y de la que no hay respuesta: lo que se sabe de aquello de lo que se habla, y se avisa
    const x = L.find(z => z.corta); if (x && !x.f) { const o = ctx.o && norm(ctx.o).replace(ART, '') === norm(x.a).replace(ART, ''), r = (o && pide(x.a, { ...c, o: undefined })) || pide(`qué es ${x.a}`, { ...c, o: undefined }); if (vale(r) && !r.fondo && !r.quiz && (o || dice(r, x.a))) return con({ ...r, h: `<p>Eso en concreto no lo tengo. Esto es lo que sé de «${H.esc(x.a.replace(ART, ''))}»:</p>${r.h}` }, x); }
    return null;
  }
  // una pregunta que no dice de qué: «¿cuándo se usa?», «¿y en negativo?». Si no se sabe de antes, no se busca nada
  const vacia = q => { const s = limpia(q), n = norm(s).replace(/^(?:y|pues|entonces|pero) /, ''); return (SOLA.test(n) && !/^(?:que|quien|cual|como|cuando|donde|por que|para que)$/.test(n)) || (/^y (?:en|con|para|sin) .{2,30}$/i.test(s) && n.split(' ').length < 5); };
  const API = { nota, completa, responde, asunto, vacia }; if (typeof module !== 'undefined' && module.exports) module.exports = API; raiz.HILO = API;
})(typeof window !== 'undefined' ? window : globalThis);
