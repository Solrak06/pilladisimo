// «¿Qué viene después de…?», «¿quién fue antes…?» y listas en orden (js/orden.js): node pruebas/orden.mjs
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), w = { console }; w.window = w; const ctx = vm.createContext(w);
for (const f of ['js/indice.js', 'data/vidas.js', 'js/vidas.js', 'js/orden.js']) vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f });
const O = w.CRONO, IND = w.INDICE; let mal = 0, bien = 0;
const ve = (b, t) => { if (b) bien++; else { mal++; console.log('✗', t); } }, texto = r => (r ? r.h.replace(/<\/(?:p|li)>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ') : ''), hay = u => (IND[u.split('/')[0]] || []).some(t => t[0] === u.split('/')[1]);
const limpio = s => s.replace(/^(?:el|la|los|las) /, ''), de = s => `de ${s}`.replace(/^de el /, 'del ');
// los datos: cada escala, en orden de años, con lecciones que existen, y cada cosa se reconoce por su propio nombre
for (const E of O.escalas()) {
  ve(E.L.length > 1 && ['t', 'f'].includes(E.k) && E.en, `${E.id}: mal escrita`);
  E.L.forEach((x, i) => {
    ve(!x.u || hay(x.u), `${E.id}: ${x.n} lleva a ${x.u}, que no existe`); ve(x.c && !/undefined|\|/.test(x.c + x.n), `${E.id}: ${x.n}, sin texto`);
    if (E.k === 't') ve(Number.isFinite(x.a) && (!i || x.a >= E.L[i - 1].a), `${E.id}: ${x.n} no va detrás de ${i && E.L[i - 1].n}`);
    if (x.re && !/ y (?:los|la|el) /.test(x.n)) ve(O.donde(w.VIDA.norm(x.n)).some(o => o.E === E && o.i === i), `${E.id}: no reconoce «${x.n}»`);
    const r = i < E.L.length - 1 && O.responde(`¿Qué viene después ${de(x.n)}?`, { m: E.m }); if (r && x.re) { ve(texto(r).length > 20, `${E.id}: nada después de ${x.n}`); for (const s of r.sigue) ve(/^Quién es /.test(s) || O.responde(s, { m: E.m }), `${E.id}: propone «${s}» y no sabe contestarla`); }
  });
  const l = O.responde(E.t.replace(/, en orden$/, ' en orden')); if (/en orden$/.test(E.t)) ve(l && /<ol>/.test(l.h), `${E.id}: no da la lista con «${E.t}»`);
}
for (const G of O.gente()) for (const x of G.L) { const p = w.VIDA.lee().find(p => p.n === x.n); ve(p && p.nac && p.u && hay(p.u), `${G.id}: ${x.n} no está en data/vidas.js`); }
// lo que pregunta un alumno: pregunta | lo que tiene que decir | materia abierta
const P = `
¿Qué viene después del románico? | viene el Gótico
que viene antes del barroco | antes del Barroco va el Renacimiento | arte
qué estilo va después del gótico | Renacimiento
¿Qué viene después del barroco? | Clasicismo | musica
¿Qué viene después del barroco? | En arte: .*Rococó.*En la literatura española: .*Ilustración.*En música: .*Clasicismo
que hay entre el romanico y el renacimiento | Gótico
que hay entre el gotico y el renacimiento | Nada: el Renacimiento va justo después del Gótico
¿Qué fase va antes de la telofase? | la anafase
qué viene después de la metafase | la anafase
qué sigue a la glucólisis | acetil-CoA
en que orden van las fases de la mitosis | Profase.*Metafase.*Anafase.*Telofase
qué va después del jurásico | Cretácico
¿Qué vino después de la guerra civil? | el franquismo
que hubo antes de la segunda republica | Primo de Rivera
que vino despues del sexenio | la Restauración
que vino después del trienio liberal | Década Ominosa
que va despues del bienio reformista | radical-cedista
que constitucion vino despues de la de 1845 | Constitución de 1869
que vino despues de la republica | el Imperio | latin
¿Quién vino después de Kant? | Karl Marx.*Entre medias.*Hegel
que filosofo va antes de aristoteles | Platón
filósofo que viene después de Descartes | John Locke
filósofos en orden | Platón.*Aristóteles.*Descartes.*Kant.*Nietzsche
estilos artísticos en orden cronológico | Románico.*Gótico.*Barroco.*Cubismo
modelos atómicos en orden | Dalton.*Thomson.*Rutherford.*Bohr
orden de las eras geológicas | Precámbrico.*Paleozoico.*Mesozoico.*Cenozoico
¿Quién fue antes, Goya o Velázquez? | Antes, Diego Velázquez: nació en 1599. 147 años después, en 1746, nació Francisco de Goya. No coincidieron
quien nacio antes platon o aristoteles | Antes, Platón
Platón o Aristóteles, ¿quién fue primero? | Antes, Platón
¿Goya es anterior a Velázquez? | ^No\\.
¿Bach es posterior a Mozart? | ^No\\.
es el gotico posterior al romanico | ^Sí\\.
¿Coincidieron Mozart y Beethoven? | ^Sí, vivieron a la vez.*21 años
velazquez y goya coincidieron | ^No\\.
quien reino antes felipe ii o carlos i | Antes, Carlos I
¿Qué fue antes, la guerra de Cuba o la Guerra Civil? | Antes, la Guerra de Cuba \\(1895-1898\\)
que fue antes la toma de granada o el descubrimiento de america | Antes, la toma de granada
que fue antes la segunda republica o la dictadura de primo de rivera | Antes, la dictadura de Primo de Rivera
cuantos años hay entre la constitucion de 1812 y la de 1978 | Unos 166 años
cuantos años pasaron entre la guerra de cuba y la guerra civil | Unos 41 años`.trim().split('\n').map(l => l.split(' | '));
for (const [q, re, m] of P) { const t = texto(O.responde(q, { m })); ve(new RegExp(re, 'i').test(t), `${q} → ${t.slice(0, 160) || 'nada'}`); }
// lo que no es suyo se deja pasar
for (const q of ['¿Qué es el gótico?', 'diferencia entre el románico y el gótico', '¿Por qué acabó la Segunda República?', '¿Qué es mejor, estudiar antes o después de comer?', 'orden de prelación de fuentes', '¿Qué hago antes del examen?', 'que diferencia hay entre platon y aristoteles', '¿qué viene en el examen de historia?', 'qué va antes, el sujeto o el verbo', '¿Qué hay entre las placas tectónicas?', 'orden de reacción', '¿Qué fue la guerra de Cuba?']) { const r = O.responde(q, {}); ve(!r, `${q}: debería dejarla pasar y dice ${texto(r).slice(0, 100)}`); }
console.log(`${bien} bien, ${mal} mal`); console.log(mal ? 'MAL' : 'BIEN'); process.exit(mal ? 1 : 0);
