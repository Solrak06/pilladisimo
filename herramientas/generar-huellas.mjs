// node herramientas/generar-huellas.mjs   Rehace data/huellas.js: con qué se reconoce el enunciado de cada pregunta de data/pau cuando alguien lo pega. Pasarlo si cambia o se añade un examen.
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), w = { console }; w.window = w; const c = vm.createContext(w), run = f => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), c, { filename: f });
run('js/pau.js'); run('js/enunciados.js'); const O = {}; let n = 0;
for (const f of fs.readdirSync(path.join(raiz, 'data/pau')).filter(f => f.endsWith('.js')).sort()) { const antes = new Set(Object.keys(w.ENUN)); run('data/pau/' + f); const L = Object.keys(w.ENUN).filter(k => !antes.has(k)).map(k => [k.split(':')[1], w.ENUNCIADOS.huella(w.ENUNCIADOS.texto(k)).join('')]).filter(x => x[1]); n += L.length; if (L.length) O[f.slice(0, -3)] = L.map(x => x.join(' ')).join('|'); }
const t = `/* La huella de cada enunciado de data/pau, para reconocerlo cuando se pega (js/enunciados.js). Se genera con herramientas/generar-huellas.mjs. */\nwindow.HUELLAS = ${JSON.stringify(O, null, 0).replace(/","/g, '",\n"')};\n`;
fs.writeFileSync(path.join(raiz, 'data/huellas.js'), t); console.log(`${n} enunciados, ${Math.round(t.length / 1024)} KB`);
