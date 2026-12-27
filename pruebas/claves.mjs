// node pruebas/claves.mjs — pregunta al asistente cada una de las claves del repertorio, tal como están escritas, y mira que conteste algo de su materia.
// Avisa cuando otra respuesta tapa a la suya: «café para todos» no puede hablar de dormir bien. También dice qué claves se repiten en dos entradas de la misma materia.
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), src = fs.readFileSync(path.join(raiz, 'pruebas/cerebro.mjs'), 'utf8').split('\n').slice(2, 4).join('\n').replace("path.join(path.dirname(fileURLToPath(import.meta.url)), '..')", 'raiz0');
const { w } = new Function('fs', 'vm', 'path', 'raiz0', 'console', src + '\nreturn { w, ctx, run };')(fs, vm, path, raiz, console), C = w.CEREBRO, { L } = C.repertorio();
const lisa = s => C.plano(s).replace(/\s+/g, ' ').trim(), esMates = m => m === 'mat' || m === 'cs', dueno = {}; L.forEach(x => x.s.forEach(y => (dueno[y] = dueno[y] || new Set()).add(x.m)));
// en estas, la otra respuesta también vale
const VALEN = /^(acido sulfurico formula|formula de la dilatacion|ley de faraday formula)$/; let n = 0, mal = 0; const aviso = t => { mal++; if (mal < 60) console.log('✗ ' + t); };
const vistas = new Map(); for (const x of L) for (const y of new Set(x.s)) { const k = `${x.m} | ${y}`; if (vistas.has(k)) aviso(`${k}: está en dos entradas`); vistas.set(k, x); }
for (const x of L) { const suya = lisa(C.pinta(x.c)).slice(0, 50); for (const y of new Set(x.s)) { if (y.endsWith('*') || VALEN.test(y)) continue; n++; let r; try { r = C.responde(y, { azar: () => 0, mias: ['lengua', 'historia', 'ingles', 'mat'] }); } catch (e) { aviso(`${x.m} | ${y}: ${e.message}`); continue; }
  const s = lisa(r.h || ''); if (s.includes(suya) || r.ejer || r.quiz) continue; const m = (r.fuentes || []).map(f => (f.u.match(/^#\/(?:m|formulas)\/([a-z]+)/) || [])[1]).filter(Boolean);
  if (r.nose || !m.some(z => dueno[y].has(z) || (esMates(z) && (dueno[y].has('mat') || dueno[y].has('cs'))))) aviso(`${x.m} | ${y} → ${s.slice(0, 110)}`); } }
console.log(`${n} claves de ${L.length} entradas, ${mal} mal`); console.log(mal ? 'MAL' : 'BIEN'); process.exit(mal ? 1 : 0);
