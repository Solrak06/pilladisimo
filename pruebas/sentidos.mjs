// node pruebas/sentidos.mjs — cada palabra del glosario que está en varias materias, preguntada con su asignatura («qué es el núcleo en Biología»),
// tiene que contestar con la definición de esa materia y no con la de otra. Con «todas», pregunta por todo el glosario.
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), src = fs.readFileSync(path.join(raiz, 'pruebas/cerebro.mjs'), 'utf8').split('\n').slice(2, 4).join('\n').replace("path.join(path.dirname(fileURLToPath(import.meta.url)), '..')", 'raiz0');
const { w, ctx } = new Function('fs', 'vm', 'path', 'raiz0', 'console', src + '\nreturn { w, ctx, run };')(fs, vm, path, raiz, console), C = w.CEREBRO, M = vm.runInContext('MATERIAS', ctx), G = C.glosario(), todas = process.argv.includes('todas');
const llano = h => String(h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(), corto = m => (M.find(x => x.id === m) || {}).corto || m; let ok = 0; const mal = [];
for (const k in G) { const L = [...new Set(G[k])], ms = [...new Set(L.map(d => d.m))]; if ((ms.length < 2 && !todas) || / en \S+$/.test(k)) continue;
  for (const m of ms) { const q = `qué es ${k} en ${corto(m)}`; let r; try { r = C.responde(q, { azar: () => 0, mias: ['lengua', 'historia', 'mat'] }); } catch (e) { r = { h: 'EXCEPCIÓN ' + e.message, fuentes: [] }; }
    const u = ((r.fuentes || [])[0] || {}).u || '', bien = r.h && !/undefined|NaN|\[object/.test(r.h) && (u.startsWith(`#/m/${m}/`) || u.startsWith(`#/formulas/${m}`) || (/^(mat|cs)$/.test(m) && /^#\/m\/(mat|cs)\//.test(u))); if (bien) ok++; else mal.push(`${m} | ${q} → ${u} ${llano(r.h).slice(0, 110)}`); } }
mal.slice(0, 80).forEach(x => console.log('✗', x)); console.log(`${ok + mal.length} preguntas, ${mal.length} mal`); console.log(mal.length ? 'MAL' : 'BIEN'); process.exit(mal.length ? 1 : 0);
