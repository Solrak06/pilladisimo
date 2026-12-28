// Hace los PDF que se descargan: una hoja por las dos caras con todas las fórmulas de cada materia (o su gramática, o sus esquemas) y, en las que no tienen, lo esencial de cada lección.
//   node herramientas/generar-pdf.mjs                   todos
//   node herramientas/generar-pdf.mjs fisica mat        solo esos
// Salen en data/pdf-formulas/<materia>.pdf, y js/pdfs-formulas.js dice cuántas páginas tiene cada uno y qué es. Hay que rehacerlos cuando cambia data/formulas/ o js/temas/.
// La letra es la más grande con la que cabe todo en una hoja. Donde así no cabe todo (Matemáticas, Física) se quitan las notas y, si hace falta, lo que es cada letra, y sale además <materia>-grande.pdf: dos hojas, letra mayor y con todo.
// El margen ancho cambia de lado en cada página, para taladrarla.
import { createServer } from 'node:http'; import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, existsSync } from 'node:fs';
import { join, extname, dirname } from 'node:path'; import { tmpdir } from 'node:os'; import { fileURLToPath } from 'node:url';

const R = join(dirname(fileURLToPath(import.meta.url)), '..'), SAL = join(R, 'data/pdf-formulas'), INDICE = join(R, 'js/pdfs-formulas.js'), pide = process.argv.slice(2), NOMBRE = JSON.parse(readFileSync(join(R, 'sitio.json'), 'utf8')).nombre;
const FORM = { mat: 'mates', cs: 'mates' }, TIPO = { '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2' };

const CSS = `@page{size:A4;margin:0}*{box-sizing:border-box}:root{--ink:#1b1b1f;--ink-2:#50505a}body{margin:0;color:var(--ink);font:400 8pt/1.28 "Instrument Sans",Griega,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3,p,ul,table{margin:0;padding:0}
.pg{position:relative;width:210mm;height:297mm;padding:9mm 8mm 9mm 15mm;break-after:page;overflow:hidden;display:flex;flex-direction:column}.pg:nth-of-type(even){padding:9mm 15mm 9mm 8mm}.pg:last-child{break-after:auto}
header{display:flex;align-items:flex-end;gap:3mm;height:15mm;border-bottom:1.1mm solid var(--k);margin-bottom:3mm;flex:none}header h1{font:800 21pt/1 Gabarito,sans-serif;letter-spacing:-.02em;padding-bottom:2mm}header p{font-size:9pt;color:var(--ink-2);padding-bottom:2.2mm;margin-left:auto;white-space:nowrap}header .per{height:15.5mm;line-height:0;flex:none}header .per svg{height:100%;width:auto;display:block}
.cols{flex:1;min-height:0;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:5mm;font-size:var(--f)}.cols>div{min-width:0;border-right:.2mm solid #d9d9e0;padding-right:2.5mm}.cols>div:last-child{border:0;padding:0}
footer{position:absolute;bottom:4mm;left:15mm;right:15mm;font-size:6.6pt;color:var(--ink-2);display:flex;justify-content:space-between}
h2{font:800 1.42em/1.05 Gabarito,sans-serif;background:var(--k);color:var(--kt);padding:.3em .5em .32em;border-radius:.35em;margin:0 0 .5em}.it+h2{margin-top:.55em}
.it{padding-bottom:.62em}.it h3{font:600 1em/1.2 "Instrument Sans",sans-serif}.it .fx{font-size:1.12em;padding:.18em 0 .12em;display:flex;flex-wrap:wrap;gap:.1em 1.1em;align-items:center}.it .fx>span{max-width:100%;transform-origin:0 50%}
.it .ls{font-size:.84em;color:var(--ink-2);line-height:1.24}.it .ls b{font-weight:400;color:var(--ink);white-space:nowrap}.it .pa{font-size:.84em;line-height:1.24;padding-left:.6em;border-left:.16em solid var(--k)}
.it table{border-collapse:collapse;width:100%;font-size:.94em;line-height:1.2;margin-top:.15em}.it th,.it td{text-align:left;vertical-align:top;font-weight:400;padding:.14em .5em .14em 0;border-bottom:.15mm solid #dcdce2}.it thead th{color:var(--ink-2);font-size:.9em}.it tbody th{font-weight:600}
.it.es ul{list-style:none}.it.es h3{font-weight:700;font-size:1.06em}.it.es li{font-size:.93em;line-height:1.24;padding-left:.7em;text-indent:-.7em}.it.es li::before{content:"";display:inline-block;width:.36em;height:.36em;border-radius:50%;background:var(--k);margin-right:.34em;vertical-align:.12em;text-indent:0}
.katex{font-size:1.06em!important}#mide{position:absolute;left:0;top:0;visibility:hidden}`;

// Esto corre dentro de la página
const EN_LA_HOJA = (m, NOMBRE, gran) => {
  const M = materia(m), L = lineaTema, K = PIEZAS.color(m), kt = PIEZAS.sobre(K), pinta = el => renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: false }, { left: '$', right: '$', display: false }], throwOnError: false });
  const HAY = FORMULA.de(m).length > 0, IDI = /^(ingles|frances|aleman|italiano|portugues|latin|griego|catalan|valenciano|gallego|euskera)$/.test(m), tit = !HAY ? 'Lo esencial' : IDI ? 'Gramática' : m === 'lengua' ? 'Esquemas' : 'Fórmulas';
  const suelta = t => t.replace(/\\text\{([^{}]* [^{}]* [^{}]*)\}/g, (_, x) => x.split(/(?<= )(?=\S)/).map(w => `\\text{${w}}`).join('\\allowbreak ')), grande = t => `$${/frac|binom|int|lim|sum/.test(t) ? '\\displaystyle ' : ''}${suelta(t)}$`, parte = t => { const S = ['']; let h = 0; for (let i = 0; i < t.length; i++) { if (t[i] === '{') h++; if (t[i] === '}') h--; if (!h && t.startsWith('\\qquad', i) && !/\\left/.test(t)) { S[S.length - 1] = S[S.length - 1].replace(/[,;]\s*$/, ''); S.push(''); i += 5; continue; } S[S.length - 1] += t[i]; } return S; };
  const cte = s => s.d === null || !/constante|permitividad|velocidad de la luz|carga elemental|numero|número|permeabilidad/i.test(s.q) ? '' : ` = ${String(s.d).replace(/e(-?\d+)/, (_, e) => '·10' + [...e].map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')).replace('.', ',')}`;
  const una = (f, n) => `<div class="it"><h3>${L(f.n)}</h3>${f.tex.length ? `<div class="fx">${f.tex.flatMap(parte).map(x => `<span>${grande(x)}</span>`).join('')}</div>` : ''}${f.txt.map(t => `<div class="tx">${FORMULA.frase(t, L)}</div>`).join('')}${f.s.length && n >= 0 ? `<p class="ls">${f.s.map(s => `<b>$${s.x}$</b> ${L(s.q)}${cte(s)}${s.u ? ` (${s.u})` : ''}`).join('; ')}</p>` : ''}${f.para && n > 0 ? `<p class="pa">${L(f.para)}</p>` : ''}</div>`;
  // sin fórmulas: de cada apartado, la frase que dice lo principal
  const plano = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.trim(); };
  const clave = (s, n) => { const l = [...s.html.matchAll(/<(?:li|p)\b[^>]*>([\s\S]*?)<\/(?:li|p)>/g)].map(x => x[1].trim()).filter(x => plano(x).length > 14), v = l.map((x, i) => { const t = plano(x); return [(/<b>/.test(x) ? 3 : 0) + (/\d{4}|:/.test(t) ? .6 : 0) + (/\?$/.test(t) ? -5 : 0) + (t.length > 170 ? -2 : 0) + (/dibujo|ac[eé]rcate|f[ií]jate|m[ií]ra(lo|la)|mapa de (arriba|al lado)|en pantalla/i.test(t) ? -4 : 0) + (/^(pero|con |ah[ií]|all[ií]|aqu[ií]|es[oae]s?\b|est[oae]s?\b|as[ií]|entonces|y |ahora|sus? |ambos|tambi[eé]n|luego|despu[eé]s|solo)/i.test(t) ? -1.6 : 0) - i * .2, i, x]; }).sort((a, b) => b[0] - a[0]).slice(0, n); return v.sort((a, b) => a[1] - b[1]).map(x => x[2]); };
  const leccion = (X, n) => `<div class="it es"><h3>${L(X.titulo)}</h3><ul>${X.secciones.filter(s => s.titulo).map(s => { const c = clave(s, n); return c.length ? `<li><b>${L(s.titulo)}</b>${/[?!…]$/.test(s.titulo) ? '' : '.'} ${c.join(' ')}</li>` : ''; }).join('')}</ul></div>`;
  const piezas = n => HAY ? FORMULA.de(m).flatMap(b => [`<h2>${L(b.n)}</h2>`, ...b.l.map(f => una(f, n))]) : [...new Set(TEMAS[m].map(t => t.bloque))].flatMap(b => [`<h2>${L(b)}</h2>`, ...TEMAS[m].filter(t => t.bloque === b).map(X => leccion(X, n + 1))]);
  document.documentElement.style.cssText = `--k:${K};--kt:${kt}`;

  // cabe: reparte las piezas en columnas con esa letra; devuelve el reparto o null
  const px = mm => mm * 96 / 25.4, ALTO = i => px(297 - 18) - (i ? px(7) : px(18) + px(5)) - 4;
  const prepara = (n, C) => { document.body.innerHTML = `<div id="mide"></div>`; const D = document.getElementById('mide'); D.style.width = `${(210 - 23 - 5 * (C - 1)) / C - 2.5}mm`; D.innerHTML = piezas(n).join(''); pinta(D); return D; };
  const cabe = (D, f, P, C, z = 1) => {
    D.style.fontSize = f + 'pt'; const W = D.clientWidth, H = [...D.children], col = [[]]; H.forEach(e => e.querySelectorAll('.fx>span').forEach(s => { const k = s.querySelector('.katex'); s.style.cssText = 'white-space:nowrap'; if (!k) return; let q = k.getBoundingClientRect().width; if (q <= W) return; if (W / q > .8) { s.style.fontSize = `${(W / q * .985).toFixed(3)}em`; return; } s.style.cssText = ''; q = Math.max(...[...s.querySelectorAll('.katex-html>.base')].map(x => x.getBoundingClientRect().width)); if (q > W) s.style.fontSize = `${(W / q * .985).toFixed(3)}em`; })); H.forEach(e => e.querySelectorAll('table').forEach(t => { t.style.fontSize = ''; for (let z = .94; t.scrollWidth > W + 1 && z > .6; z -= .04) t.style.fontSize = z + 'em'; }));
    const chica = Math.min(1, ...H.flatMap(e => [...e.querySelectorAll('.fx>span')].map(s => parseFloat(s.style.fontSize) || 1))); let y = 0;
    const alto = H.map((e, i) => { const r = e.getBoundingClientRect(), sig = H[i + 1]; return sig ? sig.getBoundingClientRect().top - r.top : r.height; });
    for (let i = 0; i < H.length; i++) { const pag = Math.floor((col.length - 1) / C), tope = ALTO(pag) * z, pide = H[i].tagName === 'H2' ? alto[i] + (alto[i + 1] || 0) : H[i].getBoundingClientRect().height; if (y && y + pide > tope) { col.push([]); y = 0; } if (col.length > P * C) return null; col[col.length - 1].push(H[i]); y += alto[i]; if (y > ALTO(Math.floor((col.length - 1) / C)) * 1.02 && col[col.length - 1].length === 1) return null; }
    return { col, chica };
  };
  const busca = (n, P, C, min, max) => {
    const D = prepara(n, C); if (!cabe(D, min, P, C)) return null; let a = min, b = max; if (cabe(D, b, P, C)) a = b; else for (let i = 0; i < 9; i++) { const q = (a + b) / 2; if (cabe(D, q, P, C)) a = q; else b = q; }
    let u = .3, v = 1; for (let i = 0; i < 8; i++) { const q = (u + v) / 2; if (cabe(D, a, P, C, q)) v = q; else u = q; } // columnas igual de llenas
    const z = cabe(D, a, P, C, v); return { f: a, C, P, n, lleno: v, chica: z.chica, col: z.col.map(c => c.map(e => e.outerHTML).join('')) };
  };
  // con todo y buena letra en una hoja; si no, sin las notas. La grande, en dos hojas
  const una_ = () => busca(1, 2, 3, 7.4, 10) || busca(0, 2, 3, HAY ? 7 : 7.2, 10) || HAY && busca(-1, 2, 3, 6.4, 10), dos = () => busca(1, 4, 3, 7.4, 10) || busca(0, 4, 3, 6.6, 10); let S = gran ? dos() : una_() || dos(); if (S && S.P === 2 && S.lleno < .74) S = busca(1, 2, 2, 9, 11.5) || S; if (!S) return { mal: 'no cabe' };
  const N_ = HAY ? FORMULA.todas(m).length : TEMAS[m].length, pags = Array.from({ length: S.P }, (_, p) => S.col.slice(p * S.C, (p + 1) * S.C));
  document.body.innerHTML = pags.map((c, p) => `<section class="pg" style="--n:${S.C};--f:${S.f.toFixed(2)}pt">${p ? '' : `<header><div class="per">${PIEZAS.pieza(m, 'fija')}</div><h1>${tit === 'Lo esencial' ? 'Lo esencial de' : tit + ' de'} ${M.nombre.length > 34 ? M.corto : M.nombre}</h1><p>${HAY ? `${N_} ${tit === 'Fórmulas' ? 'fórmulas' : 'esquemas'}` : `${N_} lecciones`}</p></header>`}<div class="cols">${c.map(x => `<div>${x}</div>`).join('')}</div><footer><span>${NOMBRE}. ${tit} de ${M.corto}</span><span>${p + 1} de ${S.P}</span></footer></section>`).join('');
  document.title = `${tit} de ${M.nombre}`; document.documentElement.lang = 'es';
  // que no se salga nada
  const mal = []; document.querySelectorAll('.cols>div').forEach((d, i) => { const r = d.getBoundingClientRect(), u = d.lastElementChild; if (u && u.getBoundingClientRect().bottom > r.bottom + 1) mal.push(`columna ${i + 1}: se sale ${Math.round(u.getBoundingClientRect().bottom - r.bottom)} px`); d.querySelectorAll('.katex,table').forEach(k => { if (k.getBoundingClientRect().right > r.right + 2) mal.push(`columna ${i + 1}: «${k.textContent.slice(0, 40)}» se sale a lo ancho`); }); }); if (document.querySelector('.katex-error')) mal.push('fórmula sin pintar: ' + document.querySelector('.katex-error').textContent);
  return { p: S.P, f: +S.f.toFixed(2), notas: S.n, lleno: +S.lleno.toFixed(2), chica: S.chica, cols: S.col.length, t: tit, k: N_, mal };
};

const pagina = m => { const f = FORM[m] || m, form = existsSync(join(R, `data/formulas/${f}.js`)); return `<!doctype html><html lang="es"><meta charset="utf-8"><link rel="stylesheet" href="/css/letras.css"><link rel="stylesheet" href="/vendor/katex/katex.min.css"><style>${CSS}</style><body>${['vendor/katex/katex.min.js', 'vendor/katex/contrib/auto-render.min.js', 'js/materias.js', 'js/indice.js', 'js/temario.js', 'js/formulas.js', 'js/piezas.js', ...(form ? [`data/formulas/${f}.js`] : [`js/temas/${m}.js`])].map(s => `<script src="/${s}"></script>`).join('')}`; };
const srv = createServer((q, r) => { const u = new URL(q.url, 'http://x'), f = join(R, decodeURIComponent(u.pathname)); if (u.pathname === '/_hoja') { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); return r.end(pagina(u.searchParams.get('m'))); } if (!f.startsWith(R) || !existsSync(f) || !extname(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TIPO[extname(f)] || 'application/octet-stream' }); r.end(readFileSync(f)); });
await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const web = `http://127.0.0.1:${srv.address().port}/_hoja?m=`;
const CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(x => x && existsSync(x));
const perfil = mkdtempSync(join(tmpdir(), 'pdf-')), chr = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, '--no-first-run', '--disable-gpu', 'about:blank'], { stdio: 'ignore' });
let port = 0; for (let i = 0; i < 100 && !port; i++) { await new Promise(r => setTimeout(r, 150)); try { port = +readFileSync(join(perfil, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { /* aún no */ } }
process.on('exit', () => { try { chr.kill(); } catch { /* ya */ } });
const tb = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json(), ws = new WebSocket(tb.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
let id = 0; const es = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { es.get(m.id)(m); es.delete(m.id); } };
const p = (method, params = {}) => new Promise(r => { const i = ++id; es.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const eva = async x => { const r = await p('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text); return r.result.result.value; };

mkdirSync(SAL, { recursive: true }); await p('Page.enable'); await p('Emulation.setEmulatedMedia', { media: 'print' });
globalThis.window = globalThis; (0, eval)(readFileSync(join(R, 'js/materias.js'), 'utf8')); const TODAS = MATERIAS.map(m => m.id), LISTA = pide.length ? pide : TODAS;
let ya = {}; if (existsSync(INDICE)) { (0, eval)(readFileSync(INDICE, 'utf8')); ya = globalThis.PDFS_FORMULAS || {}; }
let malos = 0;
async function hace(m, gran) {
  await p('Page.navigate', { url: `${web}${m}${gran ? '&g' : ''}` }); for (let i = 0; i < 100; i++) { await new Promise(r => setTimeout(r, 60)); try { if (await eva(`location.search==='?m=${m}${gran ? '&g' : ''}'&&document.readyState==='complete'&&!!window.PIEZAS`)) break; } catch { /* cargando */ } }
  await eva('Promise.all([...document.fonts].filter(f=>/Instrument|Gabarito|Griega|KaTeX_(Main|Math|Size|AMS)/.test(f.family)).map(f=>f.load().catch(()=>0)))');
  const r = await eva(`(${EN_LA_HOJA})(${JSON.stringify(m)},${JSON.stringify(NOMBRE)},${gran})`); if (r.mal && !Array.isArray(r.mal)) { console.log('MAL', m, r.mal); malos++; return null; }
  await eva('document.fonts.ready.then(()=>1)'); const d = await p('Page.printToPDF', { preferCSSPageSize: true, printBackground: true, generateTaggedPDF: false }), b = Buffer.from(d.result.data, 'base64'), n = (b.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
  if (n !== r.p) r.mal.push(`salen ${n} páginas y tenían que ser ${r.p}`); writeFileSync(join(SAL, `${m}${gran ? '-grande' : ''}.pdf`), b); malos += r.mal.length;
  console.log(`${r.mal.length ? 'MAL' : 'bien'} ${m}${gran ? ' grande' : ''}: ${r.t}, ${r.k}, ${r.p} páginas, letra ${r.f} pt${['', ' sin notas', ' con notas'][r.notas + 1] || ' solo fórmulas'}, columnas llenas ${r.lleno}, lo más encogido ${r.chica}, ${Math.round(b.length / 1024)} KB`); r.mal.slice(0, 6).forEach(x => console.log('   ', x)); return r;
}
for (const m of LISTA) { const r = await hace(m, false); if (!r) continue; const g = r.t !== 'Lo esencial' && r.notas < 1 && await hace(m, true); ya[m] = [r.t, r.p, r.k, ...(g ? [g.p] : [])]; }
writeFileSync(INDICE, `/* Los PDF de data/pdf-formulas/: qué es cada uno, páginas y cuántas fórmulas o lecciones lleva; el cuarto número, las de <materia>-grande.pdf, si la hay. Se genera con herramientas/generar-pdf.mjs. */\nwindow.PDFS_FORMULAS = ${JSON.stringify(Object.fromEntries(TODAS.filter(m => ya[m]).map(m => [m, ya[m]])))};\n`);
console.log(malos ? `${malos} fallos` : 'BIEN'); ws.close(); chr.kill(); srv.close(); process.exit(malos ? 1 : 0);
