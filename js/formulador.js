/* Formulación inorgánica para el asistente: del nombre a la fórmula («sulfato de hierro (III)», «trióxido de diníquel», «cloruro férrico», «ácido perclórico») y de la fórmula al nombre («nombra Fe2(SO4)3, Na2O y HNO3», «NO3-»).
   Salen de dos tablas, los cationes con sus números de oxidación y los aniones con su carga, y de una regla: la carga total es cero. Si el metal tiene varios y no se dice cuál, se enseñan todos.
   INORG.responde(q, n, H) devuelve { h, fuentes } o null. INORG.formula(nombre) e INORG.nombre(fórmula) se usan en pruebas/inorganica.mjs. */
(function (raiz) {
  const llano = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), p = s => `<p>${s}</p>`;
  // nombre | fórmula | carga | otros nombres
  const AN = ('hidróxido|OH|1;fluoruro|F|1;cloruro|Cl|1;bromuro|Br|1;yoduro|I|1;hidruro|H|1;cianuro|CN|1;óxido|O|2;peróxido|O2|2;sulfuro|S|2;seleniuro|Se|2;telururo|Te|2;nitruro|N|3;fosfuro|P|3;arseniuro|As|3;carburo|C|4;' +
    'hipoclorito|ClO|1;clorito|ClO2|1;clorato|ClO3|1;perclorato|ClO4|1;hipobromito|BrO|1;bromito|BrO2|1;bromato|BrO3|1;perbromato|BrO4|1;hipoyodito|IO|1;yodito|IO2|1;yodato|IO3|1;peryodato|IO4|1;nitrito|NO2|1;nitrato|NO3|1;' +
    'sulfito|SO3|2;sulfato|SO4|2;tiosulfato|S2O3|2;disulfato|S2O7|2|pirosulfato;selenito|SeO3|2;seleniato|SeO4|2;carbonato|CO3|2;fosfito|PO3|3;fosfato|PO4|3|ortofosfato;difosfato|P2O7|4|pirofosfato;arsenito|AsO3|3;arseniato|AsO4|3;borato|BO3|3;cromato|CrO4|2;dicromato|Cr2O7|2;permanganato|MnO4|1;manganato|MnO4|2;' +
    'hidrogenocarbonato|HCO3|1|bicarbonato,carbonato acido;hidrogenosulfato|HSO4|1|bisulfato,sulfato acido;hidrogenosulfito|HSO3|1|bisulfito;hidrogenosulfuro|HS|1|bisulfuro;hidrogenofosfato|HPO4|2|monohidrogenofosfato;dihidrogenofosfato|H2PO4|1;acetato|CH3COO|1|etanoato;formiato|HCOO|1|metanoato;oxalato|C2O4|2;tiocianato|SCN|1').split(';').map(x => { const [n, f, z, o] = x.split('|'); return { n, f, z: +z, o: [llano(n), ...(o ? o.split(',') : [])], bin: !/[A-Z].*[A-Z]/.test(f) && f !== 'O2' }; });
  // nombre | símbolo | números de oxidación (el primero, el más corriente) | el nombre antiguo de cada uno
  const CA = ('litio|Li|1|litico;sodio|Na|1|sodico;potasio|K|1|potasico;rubidio|Rb|1;cesio|Cs|1;plata|Ag|1|argentico;amonio|NH4|1|amonico;berilio|Be|2;magnesio|Mg|2|magnesico;calcio|Ca|2|calcico;estroncio|Sr|2;bario|Ba|2|barico;zinc|Zn|2|cincico,zincico;cadmio|Cd|2;aluminio|Al|3|aluminico;' +
    'hierro|Fe|3,2|ferrico,ferroso;cobre|Cu|2,1|cuprico,cuproso;cobalto|Co|2,3|cobaltoso,cobaltico;níquel|Ni|2,3|niqueloso,niquelico;cromo|Cr|3,2,6|cromico,cromoso;manganeso|Mn|2,4,3,7|manganoso;plomo|Pb|2,4|plumboso,plumbico;estaño|Sn|2,4|estannoso,estannico;mercurio|Hg|2,1|mercurico,mercurioso;oro|Au|3,1|aurico,auroso;platino|Pt|2,4|platinoso,platinico;titanio|Ti|4,3,2;vanadio|V|5,4,3,2;galio|Ga|3;bismuto|Bi|3,5').split(';').map(x => { const [n, s, z, o] = x.split('|'), Z = z.split(',').map(Number); return { n, s, Z, k: llano(n), ad: o ? (Z.length === 1 ? o.split(',').map(a => [a, Z[0]]) : o.split(',').map((a, i) => [a, Z[i]])) : [], me: 1 }; });
  // los no metales que van delante: nombre | símbolo | números de oxidación
  const NM = 'hidrógeno|H|1;boro|B|3;carbono|C|4,2;silicio|Si|4;nitrógeno|N|5,4,3,2,1;fósforo|P|5,3;arsénico|As|5,3;azufre|S|6,4,2;selenio|Se|6,4;teluro|Te|6,4;oxígeno|O|2;cloro|Cl|1,3,5,7;bromo|Br|1,3,5,7;yodo|I|1,3,5,7'.split(';').map(x => { const [n, s, z] = x.split('|'); return { n, s, Z: z.split(',').map(Number), k: llano(n), ad: [] }; });
  const HID = { N: 3, P: 3, As: 3, C: 4, Si: 4, B: 3 }, TODOS = [...CA, ...NM];
  // ácidos oxoácidos: elemento, número de oxidación, nombre, y cuántas moléculas de óxido y de agua se suman
  const AC = ('Cl 1 hipocloroso|Cl 3 cloroso|Cl 5 clórico|Cl 7 perclórico|Br 1 hipobromoso|Br 3 bromoso|Br 5 brómico|Br 7 perbrómico|I 1 hipoyodoso|I 3 yodoso|I 5 yódico|I 7 peryódico|S 4 sulfuroso|S 6 sulfúrico|S 6 disulfúrico;pirosulfúrico 2 1|Se 4 selenioso|Se 6 selénico|Te 4 teluroso|Te 6 telúrico|N 3 nitroso|N 5 nítrico|P 3 fosforoso;ortofosforoso 1 3|P 5 fosfórico;ortofosfórico 1 3|P 5 metafosfórico 1 1|P 5 difosfórico;pirofosfórico 1 2|As 3 arsenioso 1 3|As 5 arsénico 1 3|C 4 carbónico|B 3 bórico;ortobórico 1 3|B 3 metabórico 1 1|Si 4 metasilícico 1 1|Si 4 silícico;ortosilícico 1 2|Cr 6 crómico|Cr 6 dicrómico 2 1|Mn 6 mangánico|Mn 7 permangánico').split('|').map(x => { const [e, v, n, a = '1', w = '1'] = x.split(' '), z = +v, ox = z % 2 ? [2, z] : [1, z / 2], A = [2 * +w, ox[0] * +a, ox[1] * +a + +w], mcd = (a, b) => b ? mcd(b, a % b) : a, d = mcd(mcd(A[0], A[1]), A[2]), B = A.map(k => k / d), u = k => k > 1 ? k : ''; return { e, z, n: n.split(';').map(k => `ácido ${k}`), a: +a, w: +w, ox: `${e}${u(ox[0])}O${u(ox[1])}`, junto: `H${u(A[0])}${e}${u(A[1])}O${u(A[2])}`, f: `H${u(B[0])}${e}${u(B[1])}O${u(B[2])}`, d }; });
  const HA = { fluorhidrico: ['HF', 'fluoruro de hidrógeno', 'ácido fluorhídrico'], clorhidrico: ['HCl', 'cloruro de hidrógeno', 'ácido clorhídrico'], bromhidrico: ['HBr', 'bromuro de hidrógeno', 'ácido bromhídrico'], yodhidrico: ['HI', 'yoduro de hidrógeno', 'ácido yodhídrico'], sulfhidrico: ['H2S', 'sulfuro de hidrógeno', 'ácido sulfhídrico'], selenhidrico: ['H2Se', 'seleniuro de hidrógeno', 'ácido selenhídrico'], cianhidrico: ['HCN', 'cianuro de hidrógeno', 'ácido cianhídrico'] };
  const PRE = { mono: 1, mon: 1, di: 2, tri: 3, tetra: 4, tetr: 4, penta: 5, pent: 5, hexa: 6, hex: 6, hepta: 7, hept: 7, octa: 8, oct: 8, deca: 10 }, PN = ['', '', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta', 'octa', 'nona', 'deca'], ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'], RN = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7 };
  const mcd = (a, b) => b ? mcd(b, a % b) : a, par = (x, k) => k < 2 ? x : /[A-Z].*[A-Z]|\d/.test(x) && x !== 'NH4' || x === 'NH4' ? `(${x})${k}` : x + k;
  // la fórmula de un catión con número de oxidación v y un anión
  function junta(c, v, a) {
    const hg = c.s === 'Hg' && v === 1, s = hg ? 'Hg2' : c.s, z = hg ? 2 : v, d = mcd(z, a.z); let nc = a.z / d, na = z / d;
    const f = (hg ? (nc > 1 ? `(Hg2)${nc}` : 'Hg2') : par(s, nc)) + par(a.f, na); return { f: f.replace(/^\(Hg2\)(\d)/, (_, k) => `Hg${2 * k}`), nc, na, z, s };
  }
  const EL = c => `${c.n === 'plata' ? 'la' : 'el'} ${c.n}`, may = s => s.replace(/^./, y => y.toUpperCase());
  const con = (c, v) => c.n + (c.Z.length > 1 || (!c.me && v !== c.Z[0]) ? `(${ROM[v]})` : ''), stock = (c, v, a) => `${a.n} de ${con(c, v)}`;
  const pref = (k, w) => k < 2 ? w : PN[k] + w, prefijos = (c, nc, a, na) => (a.bin || a.f === 'OH') && !(c.me && c.Z.length === 1 && nc === 1 && na === 1) ? `${na === 1 && nc === 1 && a.f !== 'O' && c.me && c.Z.length > 1 ? `mono${a.n}` : na === 1 && a.f === 'O' ? 'monóxido' : na > 1 && a.f === 'O' ? `${{ 2: 'di', 3: 'tri', 4: 'tetra', 5: 'penta', 7: 'hepta' }[na] || PN[na]}óxido` : pref(na, a.n)} de ${pref(nc, c.n)}` : '';
  // lee un nombre. Devuelve [{ f, c, v, a, … }], una por cada fórmula posible, o null
  const RA = AN.flatMap(a => a.o.map(o => [o, a])).sort((x, y) => y[0].length - x[0].length), reA = RA.map(x => x[0]).join('|'), RC = TODOS.flatMap(c => [[c.k, c, 0], ...c.ad.map(([w, v]) => [w, c, v])]).concat([['cinc', CA.find(c => c.s === 'Zn'), 0], ['telurio', NM.find(c => c.s === 'Te'), 0], ['wolframio', null, 0]]).filter(x => x[1]).sort((x, y) => y[0].length - x[0].length), reC = RC.map(x => x[0]).join('|'), reP = 'monohidro(?!x)|mono?|di|tri|tetra?|penta?|hexa?|hepta?|octa?|deca';
  const N1 = new RegExp(`^(${reA}) (?:de(?:l)? )?(${reC})(?: ?\\(? ?(i{1,3}|iv|vi{0,2}|\\+?[1-7]\\+?) ?\\)?)?$`), N2 = new RegExp(`^(?:(${reP}))?(${reA}) de (?:(${reP}))?(${reC})$`);
  function formula(txt) {
    let t = llano(txt).replace(/[¿?¡!.:«»"]/g, ' ').replace(/^\s*(?:el|la|los|las|un|una)\s+/, '').replace(/\s+/g, ' ').trim(), m;
    if ((m = t.match(/^acido ([a-z]+)$/))) { if (HA[m[1]]) return [{ f: HA[m[1]][0], n: [HA[m[1]][2], HA[m[1]][1]], ha: 1 }]; const x = AC.find(y => y.n.some(k => llano(k) === t)); return x ? [{ f: x.f, n: x.n, ac: x }] : null; }
    if ((m = t.match(N1))) {
      const a = RA.find(x => x[0] === m[1])[1], [, c, v0] = RC.find(x => x[0] === m[2]), v = m[3] ? RN[m[3]] || +m[3].replace(/\D/g, '') : v0;
      if (c.s === 'H') return a.bin || a.f === 'CN' ? [{ f: a.z > 1 ? `H${a.z}${a.f}` : `H${a.f}`, c, v: 1, a, n: [stock(c, 1, a)] }] : a.f === 'O2' ? [{ f: 'H2O2', c, v: 1, a, n: ['peróxido de hidrógeno', 'agua oxigenada'] }] : null;
      if (!c.me && (!a.bin || c.s === 'O' || a.f === c.s)) return null; if (a.f === 'H' && !c.me) return HID[c.s] ? [{ f: `${c.s}H${HID[c.s]}`, c, a, n: [`${PN[HID[c.s]]}hidruro de ${c.n}`] }] : null;
      if (a.f === 'O2' && !(c.Z.length === 1 && c.Z[0] < 3)) return null; if (v && !c.Z.includes(v)) return [{ no: 1, c, v, a }];
      const Z = v ? [v] : c.me ? c.Z.filter(z => z < 5 || a.f === 'O') : a.f === 'O' ? c.Z.filter(z => !(/^S/.test(c.s) && z === 2)) : c.Z.filter(z => !(c.s === 'N' && z !== 3) && !(c.s === 'S' && (a.f !== 'F' && z > 2)) && !(c.s === 'C' && z === 2));
      return Z.map(z => ({ ...junta(c, z, a), c, v: z, a })).map(x => ({ ...x, n: [stock(c, x.v, a), prefijos(c, x.s === 'Hg2' ? 2 * x.nc : x.nc, a, x.na)].filter((y, i, L) => y && L.indexOf(y) === i), sobra: m[3] && c.Z.length === 1 }));
    }
    if ((m = t.match(N2)) && (m[1] || m[3])) {
      const a = RA.find(x => x[0] === m[2])[1], [, c, w] = RC.find(x => x[0] === m[4]); if (w || !(a.bin || a.f === 'OH' || a.f === 'CN')) return null; const na = PRE[m[1]] || 1, nc = PRE[m[3]] || 1, ox = na * a.z / nc; if (a.f === 'H' && !c.me) return HID[c.s] === na && nc === 1 ? [{ f: `${c.s}H${na}`, c, a, na, nc, pre: 1, n: [`${PN[na]}hidruro de ${c.n}`] }] : null;
      if (c.s === 'O' && a.z !== 1) return null; const f = par(c.s, nc) + par(a.f, na), vale = Number.isInteger(ox) && c.Z.includes(ox); if (!vale && !(c.me && ox === 1 && a.f === 'O') && !/^(N2O|N2O4|NO|Fe3O4|N2O2|P4O10|Pb3O4)$/.test(f)) return [{ no: 2, f, c, a, ox }];
      return [{ f, c, v: ox, a, na, nc, pre: 1, n: [prefijos(c, nc, a, na) || `${pref(na, a.n)} de ${pref(nc, c.n)}`, ...(vale && c.Z.length > 1 && f !== 'N2O4' ? [stock(c, ox, a)] : [])] }];
    }
    return null;
  }
  // todas las fórmulas que salen de las tablas, con su nombre
  let DIC = null; const dic = () => {
    if (DIC) return DIC; DIC = {}; const mete = (f, x) => { if (!DIC[f]) DIC[f] = x; };
    for (const k of Object.values(HA)) mete(k[0], { n: [k[2], k[1]], ha: 1 }); for (const x of AC) mete(x.f, { n: x.n, ac: x }); mete('H2O2', { n: ['peróxido de hidrógeno', 'agua oxigenada'] }); mete('Fe3O4', { n: ['tetraóxido de trihierro', 'magnetita'] });
    for (const a of AN) for (const c of CA) { if (a.f === 'O2' && !(c.Z.length === 1 && c.Z[0] < 3)) continue; for (const v of c.Z) { if (v > 4 && a.f !== 'O') continue; const x = junta(c, v, a); mete(x.f, { n: [stock(c, v, a), prefijos(c, x.s === 'Hg2' ? 2 * x.nc : x.nc, a, x.na)].filter((y, i, L) => y && L.indexOf(y) === i), c, v, a, ...x }); } }
    for (const c of NM) if (HID[c.s]) mete(`${c.s}H${HID[c.s]}`, { n: [`${PN[HID[c.s]]}hidruro de ${c.n}`, ...({ N: ['amoniaco', 'azano'], P: ['fosfano', 'fosfina'], As: ['arsano', 'arsina'], C: ['metano'], Si: ['silano'], B: ['borano'] }[c.s])] });
    for (const c of NM) for (const a of AN) if (a.bin && c.s !== 'H' && a.f !== 'H' && a.f !== c.s && a.z < 3 && !(c.s === 'O' && a.z > 1)) for (const v of c.Z) { if (!'OF'.includes(a.f) && c.s === 'S' && v > 2) continue; const x = junta(c, v, a); mete(x.f, { n: [prefijos(c, x.nc, a, x.na), ...(c.Z.length > 1 ? [stock(c, v, a)] : [])], c, v, a, ...x }); }
    mete('N2O4', { n: ['tetraóxido de dinitrógeno'] }); mete('Cl2O7', { n: ['heptaóxido de dicloro', 'óxido de cloro(VII)'] }); return DIC;
  };
  const nombre = f => dic()[f] || null;
  const sub = f => f.replace(/\d+/g, '<sub>$&</sub>'), sup = (z, s) => `<sup>${z > 1 ? z : ''}${s}</sup>`, ion = (f, z, s) => `${sub(f)}${sup(z, s)}`;
  const masa = (f, H) => { try { return ` Masa molar: ${H.es(H.CALC.masaMolar(f).M, 2)} g/mol.`; } catch (e) { return ''; } };
  // de dónde sale la fórmula, en frases cortas
  function porque(x) {
    if (x.ac) { const a = x.ac, k = (n, f) => (n > 1 ? `${n} ` : '') + sub(f); return [`${may(EL(NM.concat(CA).find(e => e.s === a.e)))} con número de oxidación +${a.z}: su óxido es ${sub(a.ox)}.`, `Se le suma agua: ${k(a.a, a.ox)} + ${k(a.w, 'H2O')} da ${sub(a.junto)}${a.d > 1 ? `, que se simplifica a ${sub(a.f)}` : ''}.`]; }
    if (!x.c || !x.a || !x.a.z) return []; if (x.pre) { const di = (k, w) => `${k} de ${w}`; return [`Los prefijos dicen cuántos átomos hay: ${di(x.nc, x.c.n)} y ${di(x.na, x.a.f === 'OH' ? 'grupos OH' : { O: 'oxígeno', F: 'flúor', Cl: 'cloro', Br: 'bromo', I: 'yodo', S: 'azufre', H: 'hidrógeno', N: 'nitrógeno' }[x.a.f] || x.a.n)}.`]; }
    if (x.c.me) return [`Los iones: ${ion(x.s, x.z, '+')} y ${ion(x.a.f, x.a.z, '−')}, ${x.a.n}.`, x.nc === 1 && x.na === 1 ? 'Las cargas ya suman cero: uno de cada.' : `Para que sumen cero hacen falta ${x.nc} y ${x.na}${/^\(|[a-zA-Z\d]\(/.test(x.f) ? ', con paréntesis donde se repite un grupo entero' : ''}.`]; return x.nc ? [`${may(EL(x.c))} con +${x.v} y ${{ O: 'oxígeno con −2', S: 'azufre con −2' }[x.a.f] || `${x.a.n.replace(/uro$/, '')}uro con −${x.a.z}`}: se cruzan los números y se simplifica.`] : [];
  }
  const F = () => [{ t: 'Química: perder y ganar electrones', u: '#/m/quimica/redox' }];
  const ol = l => l.length > 1 ? `<ol>${l.map(x => `<li>${x}</li>`).join('')}</ol>` : l.length ? p(l[0]) : '';
  function deNombre(t, H, corto) {
    const L = formula(t); if (!L) return null; const x = L[0];
    if (x.no === 1) return p(`${may(EL(x.c))} no tiene número de oxidación +${x.v}: ${x.c.Z.length > 1 ? `los suyos son ${x.c.Z.slice().sort((a, b) => a - b).map(z => `+${z}`).join(', ')}` : `siempre es +${x.c.Z[0]}`}.`) + (x.c.Z.length === 1 ? p(`Sería <b>${sub(junta(x.c, x.c.Z[0], x.a).f)}</b>, ${stock(x.c, x.c.Z[0], x.a)}.`) : '');
    if (x.no === 2) return p(`Con esos prefijos saldría ${sub(x.f)}, y las cargas no cuadran${Number.isInteger(x.ox) ? `: ${EL(x.c)} no tiene +${x.ox}` : ''}.`) + p(`Las que existen: ${x.c.Z.filter(z => x.c.me ? z < 5 || x.a.f === 'O' : 1).map(z => { const y = junta(x.c, z, x.a); return `<b>${sub(y.f)}</b>, ${prefijos(x.c, y.nc, x.a, y.na) || stock(x.c, z, x.a)}`; }).join('; ')}.`);
    if (corto) return `<b>${L.map(y => sub(y.f)).join('</b> o <b>')}</b>, ${L.length > 1 ? `según el número de oxidación: ${L.map(y => y.n[0]).join(' o ')}` : x.n[0]}`;
    if (L.length > 1) return p(`Hay varios, porque ${EL(x.c)} tiene más de un número de oxidación.`) + `<ul>${L.map(y => `<li><b>${sub(y.f)}</b>, ${y.n[0]}${y.n[1] ? `, o ${y.n[1]}` : ''}</li>`).join('')}</ul>` + p(x.c.me ? `Si en un problema no lo dice, casi siempre es ${con(x.c, x.c.Z[0])}. En el examen, escríbelo.` : 'En el nombre tiene que ir ese número o los prefijos.');
    return p(`<b>${sub(x.f)}</b>, ${x.n[0]}${x.n[1] && llano(x.n[1]) !== llano(t) ? `, también ${x.n[1]}` : ''}.${masa(x.f, H)}`) + ol(porque(x)) + (x.sobra ? p(`El número romano sobra: ${EL(x.c)} solo tiene +${x.c.Z[0]}.`) : '') + (x.c && /^(Cl|Br|I)$/.test(x.c.s) && x.a.f === 'O' ? p('La IUPAC escribe ahora el oxígeno delante, porque el halógeno es más electronegativo: OCl<sub>2</sub>, dicloruro de oxígeno. En bachillerato valen las dos si tu profesor no dice otra cosa.') : '');
  }
  function deFormula(f, H, corto) {
    const x = nombre(f); if (!x) return null; if (corto) return `<b>${sub(f)}</b>: ${x.n.slice(0, 2).join(', o ')}`;
    const ex = x.ac ? [`El oxígeno tiene −2 y el hidrógeno, +1: ${EL(NM.concat(CA).find(e => e.s === x.ac.e))} queda con +${x.ac.z}.`] : x.c && x.c.me ? [`Lleva ${ion(x.a.f, x.a.z, '−')}, ${x.a.n}${x.na > 1 ? `, ${x.na} veces: ${x.na * x.a.z} cargas negativas` : ''}.`, x.c.Z.length > 1 ? `Por eso ${EL(x.c)} tiene +${x.v}, y como puede tener varios hay que decirlo: (${ROM[x.v]}).` : `${may(EL(x.c))} siempre tiene +${x.v}: no hace falta decirlo.`] : [];
    return p(`<b>${sub(f)}</b> es <b>${x.n[0]}</b>${x.n.length > 1 ? `, también ${x.n.slice(1).join(' o ')}` : ''}.${masa(f, H)}`) + ol(ex);
  }
  const RF = /(?<![\p{L}\d(])((?:\(?[A-Z][a-z]?\d*(?:\)\d*)?)+)(?![\p{L}\d+\-^⁺⁻(])/gu;
  function responde(q, n, H) {
    n = n.replace(/\s+/g, ' ').trim(); if (n.length > 220 || /→|->|⇌|=|empiric|molecular|composicion|centesimal|\bph\b|\bmoles?\b|gramos|solubilidad|ajusta|reaccion|lewis|geometria|hibridacion/.test(q.toLowerCase() + n)) return null; const materia = (H.mias || [])[0], m0 = !materia || materia === 'quimica' || materia === 'generales'; let m;
    // iones: «NO3-», «qué ion es SO4 2-»
    if ((m = q.match(/^[¿\s]*(?:(?:nombra|nombre de|qu[eé] (?:es|ion es)|c[oó]mo se llama)\s+(?:el (?:ion|anion|ani[oó]n)\s+)?)?((?:[A-Z][a-z]?\d*)+?)\s*\^?\s*[({]?\s*(\d?)\s*[-−⁻]\s*[)}]?[?.\s]*$/)) && /[A-Z]/.test(m[1])) { let f = m[1], z = +(m[2] || 1), a = AN.find(x => x.f === f && x.z === z); if (!a && !m[2]) { const k = f.match(/^(.*?)(\d)$/); a = k && AN.find(x => x.f === k[1] && x.z === +k[2]); } if (a) { const c = AC.find(y => junta({ s: 'H', Z: [1] }, 1, a).f === y.f); return { h: p(`${ion(a.f, a.z, '−')} es el ion <b>${a.n}</b>.`) + (c ? p(`Viene del ${c.n[0]}, ${sub(c.f)}, al perder ${a.z > 1 ? `${a.z} protones` : 'un protón'}.${/ico$/.test(llano(c.n[0])) ? ' Los ácidos en -ico dan sales en -ato.' : ' Los ácidos en -oso dan sales en -ito.'}`) : ''), fuentes: F() }; } }
    const pide = /\b(?:formula(?:r|me|cion|s)?|como se (?:formula|escribe))\b/.test(n), nom = /\b(?:nombra(?:r|me)?|nombres?|como se (?:llama|nombra)n?|que (?:compuesto|sustancia) es|que es|cual es el nombre)\b/.test(n);
    const fs = [...new Set([...q.matchAll(RF)].map(x => x[1]).filter(f => /\d|[a-z][A-Z]|[A-Z]{2}/.test(f) && nombre(f)))];
    if (fs.length && (nom || pide || q.replace(RF, '').replace(/[\s,;.?¿y]+/g, '') === '')) { if (fs.length > 1) return { h: `<ul>${fs.slice(0, 12).map(f => `<li>${deFormula(f, H, 1)}</li>`).join('')}</ul>`, fuentes: F() }; const sola = !nom && !pide; if (sola && !m0) return null; const h = deFormula(fs[0], H); return h ? { h, fuentes: F() } : null; }
    let t = llano(q).replace(/[¿?]/g, ' ').replace(/\s+/g, ' ').trim(); const con0 = t; t = t.replace(/^(?:(?:dime|escribe|cual es|dame|pon(?:me)?|haz(?:me)?|sabes|quiero|necesito|calcula) )?(?:la )?(?:formula(?:r|me|cion)?s?|como se (?:formula|escribe)n?)(?: quimicas?)?(?: ?:)?(?: (?:del?|de la|de el|de los|el|la|los|las))? /, '');
    if (!pide) t = t.replace(/^(?:que|cual) (?:es|sustancia es|compuesto es) (?:el |la )?/, ''); const una = formula(t); if (una && (pide || (m0 && !(una[0].c && !una[0].c.me && !una[0].ac)))) { const h = deNombre(t, H); return h ? { h, fuentes: F() } : null; }
    if (pide || m0) { const L = t.split(/\s*[,;]\s*|\s+y\s+(?:el |la )?/).filter(Boolean); if (L.length > 1 && L.length < 13) { const R = L.map(x => [x, formula(x)]); if (R.every(x => x[1])) return { h: `<ul>${R.map(([x]) => `<li>${deNombre(x, H, 1).replace(/<\/?p>/g, ' ')}</li>`).join('')}</ul>`, fuentes: F() }; } }
    return null;
  }
  const API = { responde, formula, nombre, AN, CA, AC }; if (typeof module !== 'undefined' && module.exports) module.exports = API; raiz.INORG = API;
})(typeof window !== 'undefined' ? window : globalThis);
