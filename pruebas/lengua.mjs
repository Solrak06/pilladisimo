/* El análisis de palabras del asistente en Lengua (js/cuentas-lengua.js), el sujeto de «me gusta…» y las figuras. node pruebas/lengua.mjs
   Cada línea, «pregunta => lo que tiene que decir ; otra cosa». Con «=> -», no debe contestar. */
import { createRequire } from 'module'; const L = createRequire(import.meta.url)('../js/cuentas-lengua.js'); let n = 0, mal = 0; const di = (...x) => { mal++; console.log('MAL', ...x); }, norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), llano = h => h.replace(/<\/(?:li|p)>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
for (const l of `
análisis morfológico de desafortunadamente => des-a-fortun-ad-a-mente es un adverbio ; derivada ; fortuna → afortunado → desafortunado → desafortunadamente
análisis morfológico de enrojecer => en-roj-ec-er es un verbo ; parasintética ; rojecer
analiza la palabra desalmados => en plural ; parasintética ; almado
segmenta en morfemas la palabra panecillos => pan-ec-ill-o-s ; interfijo ; derivada
sacacorchos es compuesta o derivada => compuesta ; un sacacorchos, dos sacacorchos
cómo se formó la palabra quinceañero => parasintética por composición ; añero
morfemas de niñas => niñ-a-s ; femenino ; simple
por qué es parasintética aterrizar => a-terr-iz-ar ; terrizar
es desigualdad parasintética => derivada ; igualdad y desigual existen
separa en morfemas deshumanización => des-human-iza-ción ; humanizar → deshumanizar
análisis morfológico de habitante => habit-a-nte es un sustantivo ; vocal temática ; derivada
análisis morfológico de videocámaras => video-cámara-s ; en plural ; compuesta
análisis morfológico de manejables => manej-able-s es un adjetivo, en plural ; derivada
análisis morfológico de felizmente => feliz-mente ; adverbio ; feliz → felizmente
análisis morfológico de rápidamente => rápid-a-mente ; femenino ; adverbio
análisis morfológico de cantábamos => cant-á-ba-mos ; imperfecto de indicativo ; primera persona del plural
análisis morfológico de cantaremos => cant-a-re-mos ; futuro simple
morfemas de comiendo => com-ie-ndo ; gerundio
proceso de formación de bici => acortamiento ; bicicleta
de qué tipo es la palabra motel => acrónimo ; motor y hotel
analiza la palabra ONU => sigla ; Naciones Unidas
analiza morfológicamente pelirrojas => pel-i-rroj-a-s ; compuesta
análisis morfológico de incomprensiblemente => No tengo incomprensiblemente analizada ; -mente
análisis morfológico de murciélago => puede ser una palabra simple
en me gustan las manzanas cuál es el sujeto => El sujeto es las manzanas. ; gusta ; a mí
sujeto de "a Marta le duele la cabeza" => El sujeto es la cabeza. ; duelen
en nos preocupa que llegues tarde, ¿cuál es el sujeto? => que llegues tarde, una subordinada
cuál es el sujeto de no me interesa la política => El sujeto es la política. ; interesan
qué figura literaria es "tus dientes son perlas" => metáfora
figura literaria de érase un hombre a una nariz pegado => hipérbole ; Quevedo
qué recurso hay en "volverán las oscuras golondrinas" => hipérbaton ; Bécquer
qué figura es "sus ojos brillan como dos faros en la noche" => Símil
qué es una metáfora => -
qué figuras literarias hay en un poema => -
diferencia entre metáfora y símil => -
formación de montañas => -
raíz de 16 => -
raíz de una ecuación => -
análisis morfológico de la oración juan come pan => -
analiza puella rosam amat => -
me gusta la biología => -
estructura de la tierra => -
raíz cuadrada => -
cómo se forma el relieve => -
cómo se forma una estrella => -
analiza el texto => -
analiza guernica => -`.trim().split('\n')) {
  const [q, r] = l.split(' => '); n++; let a; try { a = L.responde(q, norm(q), {}); } catch (e) { di('error', q, e.stack.slice(0, 200)); continue; } if (r === '-') { if (a) di('no debía contestar:', q, '→', llano(a.h).slice(0, 140)); continue; } if (!a) { di('sin respuesta:', q); continue; } const h = llano(a.h); if (/undefined|null|NaN|\*/.test(h)) di('texto roto:', q, h.slice(0, 300)); for (const z of r.split(' ; ')) if (!h.includes(z)) di(q, '→ falta «' + z + '» en', h.slice(0, 300));
}
// clase de palabra, pronombres átonos y tipo de oración; «qué es un adjetivo» no pregunta por la palabra «que»
for (const [q, r] of [['qué clase de palabra es rápidamente', /adverbio/], ['que es pronombre o conjunción', /relativo/], ['qué clase de palabra es que', /relativo/], ['que es un adjetivo', null], ['qué es un adverbio', null], ['cuál es un pronombre', null]]) { n++; const a = L.responde(q, norm(q), {}); if (!r ? a : !(a && r.test(a.h))) di(q, '→', a ? llano(a.h).slice(0, 140) : 'nada'); }
// qué valor tiene «se»: cada frase, preguntada de tres maneras
for (const l of `Se venden pisos|pasiva refleja
Se vende piso|pasiva refleja
se alquilan habitaciones|pasiva refleja
Se vive bien aquí|impersonal
Se busca a los culpables|impersonal
Se recibió al embajador|impersonal
Se lo di a Ana|vale por
Ana se peina|reflexivo.*complemento directo
Ana se lava las manos|reflexivo.*complemento indirecto
ana y luis se escriben|recíproco
Ana y Luis se quieren|recíproco
Los hermanos se abrazaron|recíproco
Ana se arrepintió|parte del verbo
Juan se quejó del ruido|parte del verbo
El niño se durmió en el sofá|parte del verbo
Se cayó el vaso|parte del verbo
Pedro se fue a Madrid|parte del verbo
Juan se comió la tarta|énfasis
Se dice que va a llover|pasiva refleja
Se han vendido todas las entradas|pasiva refleja
Se ha aprobado la ley|pasiva refleja
Se están construyendo viviendas|pasiva refleja
Se puede ver el mar desde aquí|pasiva refleja
Se trabaja mucho en esta empresa|impersonal
Se habla de ti|impersonal
En esta casa se come bien|impersonal
El libro se publicó en 1605|pasiva refleja
Las casas se construyeron en 1900|pasiva refleja
Se rompió el jarrón|voz media
Se vende pisos|impersonal
Se necesitan camareros|pasiva refleja
Se le dio un premio|pasiva refleja
María se compró un coche|reflexivo.*indirecto
Aquí se respira tranquilidad|pasiva refleja
Se me cayeron las llaves|parte del verbo
No se permite fumar|infinitivo
Los alumnos se levantan temprano|parte del verbo
Se fue la luz|parte del verbo
Mis padres se conocieron en 1990|recíproco
Se llegó a un acuerdo|impersonal
La puerta se abrió|voz media
En Suiza se hablan cuatro lenguas|pasiva refleja
En España se cena tarde|impersonal
Ayer se inauguró el museo|pasiva refleja
Se tarda dos horas|impersonal
Se convocaron elecciones|pasiva refleja
El perro se rasca|reflexivo
Ellos se saludaron|recíproco
Marta se puso el abrigo|reflexivo.*indirecto
Se está muy bien aquí|impersonal
Se avisó a la policía|impersonal
Juan se afeita|reflexivo`.split('\n')) { const [f, r] = l.split('|'); for (const q of [`qué tipo de se hay en «${f}»`, `que valor tiene el se en ${f}`, `en ${f} que tipo de se es`]) { n++; const a = L.responde(q, norm(q), {}), h = a ? llano(a.h) : 'nada'; if (!new RegExp(r, 's').test(h)) di(q, '→', h.slice(0, 160)); } }
// sílabas de una palabra, medida de un verso (con sinalefas y la cuenta del final) y por qué lleva tilde
for (const l of 'mur-cié-la-go a-é-re-o cons-truc-ción a-ho-ra prohi-bir gue-rra que-so trans-por-te po-e-ta ciu-dad hoy rey ver-güen-za pa-ís dí-a co-o-pe-rar a-ve-ri-guáis obs-tá-cu-lo ma-yor llu-via buey pe-rro cho-co-la-te ex-haus-to le-er bú-ho á-gui-la a-gua'.split(' ')) { n++; const r = L.silabas(l.replace(/-/g, '')); if (!r || r.S.join('-') !== l) di('sílabas', l, r && r.S.join('-')); }
for (const l of `11 En tanto que de rosa y azucena|11 Cerrar podrá mis ojos la postrera|11 Volverán las oscuras golondrinas|8 Caminante, no hay camino|14 Mi infancia son recuerdos de un patio de Sevilla|11 en tu balcón sus nidos a colgar|11 Érase un hombre a una nariz pegado|8 Verde que te quiero verde|14 La princesa está triste, ¿qué tendrá la princesa?|11 El dulce lamentar de dos pastores|8 Con diez cañones por banda|11 Miré los muros de la patria mía|8 Recuerde el alma dormida|11 polvo serán, mas polvo enamorado|14 Puedo escribir los versos más tristes esta noche|7 Qué descansada vida|8 viento en popa a toda vela|11 Un soneto me manda hacer Violante|8 se hace camino al andar`.split('|')) { const v = l.replace(/^\d+ /, ''); for (const q of [`mide el verso «${v}»`, `cuántas sílabas tiene el verso ${v}`]) { n++; const a = L.responde(q, norm(q), {}); if (!a || !new RegExp(`= <b>${parseInt(l)}</b>`).test(a.h)) di(q, '→', a ? llano(a.h).slice(0, 120) : 'nada'); } }
for (const l of `por qué lleva tilde murciélago|esdrújulas la llevan siempre
por que lleva tilde cancion|agudas la llevan
por qué lleva tilde país|marca el hiato
por qué lleva tilde búho|marca el hiato
por qué lleva tilde árbol|acaba en l
por qué lleva tilde tú|diacrítica
por qué lleva tilde fácilmente|del adjetivo
es aguda o llana la palabra reloj|es aguda
hay hiato en poeta|hiato en po-e
ciudad tiene diptongo o hiato|diptongo en ciu
hay diptongo en queso|ni diptongo ni hiato
cuántas sílabas tiene un alejandrino|14 sílabas`.split('\n')) { n++; const [q, r] = l.split('|'), a = L.responde(q, norm(q), {}), h = a ? llano(a.h).toLowerCase() : 'nada'; if (!new RegExp(r, 'i').test(h)) di(q, '→', h.slice(0, 160)); }
for (const q of ['cuántas sílabas tiene un soneto', 'cómo se mide un verso', 'qué es un hiato', 'mide la temperatura', 'por qué lleva tilde la palabra', 'cómo se mide la inflación']) { n++; const a = L.responde(q, norm(q), {}); if (a) di('no le toca', q, llano(a.h).slice(0, 100)); }
// cada palabra de la lista: las piezas juntas dan la palabra, una parasintética trae su prueba y ninguna sale rota
const CAT = new Set(['n', 'a', 'v', 'd']), vistas = new Set(); for (const w of L.PAL) {
  n++; const p = L.junta(w.p); if (vistas.has(p)) di('repetida', p); vistas.add(p); if (!CAT.has(w.k) || !/^[DPCQSRAF]$/.test(w.pr) || !w.d) di('mal escrita', p); if (/[PQ]/.test(w.pr) && !w.x) di('sin su prueba', p); if (w.pr === 'P' && !w.p.some(z => z[1] === '<')) di('parasintética sin prefijo', p); if (w.pr === 'D' && !/ > /.test(w.d)) di('derivada sin su origen', p); if (w.pr === 'D' && norm(w.d.split(' > ').pop()).replace(/\*/g, '') !== norm(p)) di('el origen no acaba en la palabra', p, w.d); const a = L.analiza(p), h = llano(a.h); if (/undefined|null|NaN|\*|\s[.,;]|\. \./.test(h)) di('texto roto', p, h);
  for (const f of [p + 's', p.replace(/o$/, 'a'), p.replace(/o$/, 'as'), p.replace(/o$/, 'a') + 'mente']) { const b = L.analiza(f); if (b && /undefined|null|NaN|\*/.test(llano(b.h))) di('texto roto', f, llano(b.h)); }
}
console.log(`${n} preguntas y palabras de Lengua, ${mal} mal`); console.log(mal ? 'MAL' : 'BIEN'); process.exit(mal ? 1 : 0);
