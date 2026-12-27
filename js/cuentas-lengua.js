/* Análisis morfológico de una palabra para el asistente: sus piezas, su categoría y cómo se formó.
   LENGUA.responde(q, n, H) devuelve { h, fuentes, esc } o null. Las palabras de PAL están analizadas a mano; con ellas salen también sus plurales, sus femeninos y sus adverbios en -mente. De las demás solo se dice lo que se ve por la forma, y se avisa.
   Una palabra por línea: piezas | categoría y proceso | de dónde sale | lo que no existe (solo en las parasintéticas) o una nota
     piezas      des< prefijo · fortun raíz · ad> sufijo · ec~ interfijo · o/ género · s+ número · ar= desinencia de infinitivo
     categoría   n nombre · a adjetivo · v verbo · d adverbio
     proceso     D derivación · P parasíntesis · C composición · Q composición y sufijo a la vez · S sigla · R acrónimo · A acortamiento
   También dice el sujeto de «me gustan las manzanas» y la figura de los versos que salen en los libros de texto. Pruebas: pruebas/lengua.mjs */
(function (raiz) {
  'use strict';
  const PAL = `en< roj ec> er= | v P | rojo | rojecer, enrojo
en< trist ec> er= | v P | triste | tristecer, entriste
en< vej ec> er= | v P | viejo | vejecer, enviejo
en< riqu ec> er= | v P | rico | riquecer, enrico
em< pobr ec> er= | v P | pobre | pobrecer, empobre
em< bell ec> er= | v P | bello | bellecer, embello
en< nobl ec> er= | v P | noble | noblecer, ennoble
en< loqu ec> er= | v P | loco | loquecer, enloco
en< dur ec> er= | v P | duro | durecer, enduro
en< sord ec> er= | v P | sordo | sordecer, ensordo
en< mud ec> er= | v P | mudo | mudecer, enmudo
en< grand ec> er= | v P | grande | grandecer, engrande
re< juven ec> er= | v P | joven | juvenecer, rejoven
a< noch ec> er= | v P | noche | nochecer
en< gord ar= | v P | gordo | gordar
a< delgaz ar= | v P | delgado | delgazar
a< terr iz> ar= | v P | tierra | terrizar
a< lun iz> ar= | v P | luna | lunizar
a< terror iz> ar= | v P | terror | terrorizar
a< cobard ar= | v P | cobarde | cobardar
a< bland ar= | v P | blando | blandar
a< grand ar= | v P | grande | grandar
a< clar ar= | v P | claro | clarar
en< carcel ar= | v P | cárcel | carcelar
em< botell ar= | v P | botella | botellar
en< jaul ar= | v P | jaula | jaular
en< terr ar= | v P | tierra | terrar
des< terr ar= | v P | tierra | terrar
des< carril ar= | v P | carril | carrilar
des< hues ar= | v P | hueso | huesar
des< cuart iz> ar= | v P | cuarto | cuartizar
en< cabez ar= | v P | cabeza | cabezar
en< amor ar= | v P | amor | amorar
en< frí ar= | v P | frío | friar
en< dulz ar= | v P | dulce | dulzar
en< suci ar= | v P | sucio | suciar
en< caden ar= | v P | cadena | cadenar
em< papel ar= | v P | papel | papelar
en< cuadern ar= | v P | cuaderno | cuadernar
em< barc ar= | v P | barco | barcar
a< pedr e> ar= | v P | piedra | pedrear
a< cuchill ar= | v P | cuchillo | cuchillar
a< monton ar= | v P | montón | montonar
a< grup ar= | v P | grupo | grupar
a< boton ar= | v P | botón | botonar
a< corral ar= | v P | corral | corralar
ar< rincon ar= | v P | rincón | rinconar
ar< rodill ar= | v P | rodilla | rodillar
a< costumbr ar= | v P | costumbre | costumbrar
des< pioj ar= | v P | piojo | piojar
des< plum ar= | v P | pluma | plumar
des< hoj ar= | v P | hoja | hojar
des< alm ad> o/ | a P | alma | almado, desalma
des< camis ad> o/ | a P | camisa | camisado
des< cafein ad> o/ | a P | cafeína | cafeinado
a< naranj ad> o/ | a P | naranja | naranjado
a< caramel ad> o/ | a P | caramelo | caramelado
a< fortun ad> o/ | a P | fortuna | fortunado, afortuna
a< frances ad> o/ | a P | francés | francesado
des< a< fortun ad> o/ | a D | fortuna > afortunado > desafortunado | *Afortunado*, por su parte, es parasintética: nadie dice *fortunado* ni *afortuna*.
por dios er> o/ | n Q | por Dios | diosero, pordiós
quinc e añ er> o/ | a Q | quince + año | añero, quinceaño
siete mes in> o/ | a Q | siete + mes | mesino, sietemés
rop a vej er> o/ | n Q | ropa + vieja | vejero
des< igual dad> | n D | igual > desigual > desigualdad | Tiene prefijo y sufijo, pero no es parasintética: *igualdad* y *desigual* existen.
des< human iza> ción> | n D | humano > humanizar > deshumanizar > deshumanización
in< móvil | a D | móvil > inmóvil
in< movil iz> ar= | v D | móvil > inmóvil > inmovilizar
des< congel ar= | v D | congelar > descongelar
des< em< barc ar= | v D | barco > embarcar > desembarcar | *Embarcar* sí es parasintética: nadie dice *barcar*.
inter< nacion al> | a D | nación > nacional > internacional
inter< nacion al> iza> ción> | n D | nación > nacional > internacional > internacionalizar > internacionalización
nacion al> | a D | nación > nacional
nacion al> idad> | n D | nación > nacional > nacionalidad
nacion al> ismo> | n D | nación > nacional > nacionalismo
im< pos ibil> idad> | n D | posible > imposible > imposibilidad
im< pos ible> | a D | posible > imposible
ir< respons abil> idad> | n D | responsable > irresponsable > irresponsabilidad
ir< respons able> | a D | responsable > irresponsable
respons abil> idad> | n D | responsable > responsabilidad
in< olvid able> | a D | olvidar > olvidable > inolvidable
in< soport able> | a D | soportar > soportable > insoportable
im< perdon able> | a D | perdonar > perdonable > imperdonable
im< prescind ible> | a D | prescindir > prescindible > imprescindible
im< borr able> | a D | borrar > borrable > imborrable
in< discut ible> | a D | discutir > discutible > indiscutible
in< alcanz able> | a D | alcanzar > alcanzable > inalcanzable
in< evit able> | a D | evitar > evitable > inevitable
in< manej able> | a D | manejar > manejable > inmanejable
manej able> | a D | manejar > manejable
in< agot able> | a D | agotar > agotable > inagotable
ir< remedi able> | a D | remediar > remediable > irremediable
in< necesari o/ | a D | necesario > innecesario
in< segur idad> | n D | seguro > inseguro > inseguridad
segur idad> | n D | seguro > seguridad
in< útil | a D | útil > inútil
in< feliz | a D | feliz > infeliz
in< justicia | n D | justicia > injusticia
in< depend iente> | a D | depender > dependiente > independiente
in< depend encia> | n D | depender > dependencia > independencia
in< esper ad> o/ | a D | esperar > esperado > inesperado
des< agrad able> | a D | agradar > agradable > desagradable
des< confi anza> | n D | confiar > confianza > desconfianza
des< conoc id> o/ | a D | conocer > conocido > desconocido
des< emple o/ | n D | empleo > desempleo
des< orden ad> o/ | a D | ordenar > ordenado > desordenado
des< graci ad> o/ | a D | gracia > desgracia > desgraciado
des< hacer | v D | hacer > deshacer
des< honest o/ | a D | honesto > deshonesto
des< hered ar= | v D | heredar > desheredar
des< acert ad> o/ | a D | acertar > acertado > desacertado
anti< disturbio s+ | n D | disturbios > antidisturbios
sub< marin o/ | a D | mar > marino > submarino
pre< histór ico> | a D | historia > prehistoria > prehistórico
re< leer | v D | leer > releer
re< hacer | v D | hacer > rehacer
re< constru cción> | n D | construir > reconstruir > reconstrucción
pre< decir | v D | decir > predecir
sobre< human o/ | a D | humano > sobrehumano
super< pobla ción> | n D | poblar > población > superpoblación
vice< presid ente> | n D | presidir > presidente > vicepresidente
trans< atlánt ico> | a D | Atlántico > transatlántico
extra< terrestre | a D | terrestre > extraterrestre
pan ad~ er> o/ | n D | pan > panadero
pan ad~ ería> | n D | pan > panadero > panadería
libr er> o/ | n D | libro > librero
libr ería> | n D | libro > librería
flor er> o/ | n D | flor > florero
zapat er> o/ | n D | zapato > zapatero
zapat ería> | n D | zapato > zapatero > zapatería
pescad ería> | n D | pescado > pescadería
carn ic~ er> o/ | n D | carne > carnicero
reloj er> o/ | n D | reloj > relojero
jardin er> o/ | n D | jardín > jardinero
camion er> o/ | n D | camión > camionero
cas er> o/ | a D | casa > casero
call ej~ er> o/ | a D | calle > callejero
habl ador> | n D | hablar > hablador
trabaj ador> | n D | trabajar > trabajador
corr edor> | n D | correr > corredor
cant a nte> | n D | cantar > cantante
estudi a nte> | n D | estudiar > estudiante
estudi a nt> il> | a D | estudiar > estudiante > estudiantil
habit a nte> | n D | habitar > habitante | También vale como adjetivo.
habit a ción> | n D | habitar > habitación
vigil a nte> | n D | vigilar > vigilante
felic idad> | n D | feliz > felicidad | La raíz cambia de forma: *feliz, felic-*.
bon dad> | n D | bueno > bondad | La raíz cambia de forma: *buen-, bon-*.
mal dad> | n D | malo > maldad
igual dad> | n D | igual > igualdad
liber tad> | n D | libre > libertad | La raíz cambia de forma: *libr-, liber-*.
amis tad> | n D | amigo > amistad | La raíz cambia de forma: *amig-, amis-*.
leal tad> | n D | leal > lealtad
cruel dad> | n D | cruel > crueldad
sol edad> | n D | solo > soledad
human idad> | n D | humano > humanidad
human iz> ar= | v D | humano > humanizar
oscur idad> | n D | oscuro > oscuridad
bell eza> | n D | bello > belleza
trist eza> | n D | triste > tristeza
riqu eza> | n D | rico > riqueza
pobr eza> | n D | pobre > pobreza
limpi eza> | n D | limpio > limpieza
grand eza> | n D | grande > grandeza
dur eza> | n D | duro > dureza
niñ ez> | n D | niño > niñez
niñ ería> | n D | niño > niñería
vej ez> | n D | viejo > vejez
madur ez> | n D | maduro > madurez
sencill ez> | n D | sencillo > sencillez
alt ura> | n D | alto > altura
blanc ura> | n D | blanco > blancura
hermos ura> | n D | hermoso > hermosura
loc ura> | n D | loco > locura
tern ura> | n D | tierno > ternura
amarg ura> | n D | amargo > amargura
mov i miento> | n D | mover > movimiento
sent i miento> | n D | sentir > sentimiento
pens a miento> | n D | pensar > pensamiento
conoc i miento> | n D | conocer > conocimiento
nac i miento> | n D | nacer > nacimiento
sufr i miento> | n D | sufrir > sufrimiento
crec i miento> | n D | crecer > crecimiento
educ a ción> | n D | educar > educación
inform a ción> | n D | informar > información
comunic a ción> | n D | comunicar > comunicación
particip a ción> | n D | participar > participación
imagin a ción> | n D | imaginar > imaginación
contamin a ción> | n D | contaminar > contaminación
organ iza> ción> | n D | órgano > organizar > organización
modern iza> ción> | n D | moderno > modernizar > modernización
modern iz> ar= | v D | moderno > modernizar
modern ismo> | n D | moderno > modernismo
glob al> iza> ción> | n D | globo > global > globalizar > globalización
industri al> iza> ción> | n D | industria > industrial > industrializar > industrialización
digit al> iza> ción> | n D | dígito > digital > digitalizar > digitalización
real idad> | n D | real > realidad
real ismo> | n D | real > realismo
real ista> | a D | real > realista
period ista> | n D | periódico > periodista
period íst> ico> | a D | periódico > periodista > periodístico
dent ista> | n D | diente > dentista
art ista> | n D | arte > artista
art íst> ico> | a D | arte > artista > artístico
futbol ista> | n D | fútbol > futbolista
pian ista> | n D | piano > pianista
ego ísmo> | n D | *ego*, «yo» en latín > egoísmo
amor os> o/ | a D | amor > amoroso
cariñ os> o/ | a D | cariño > cariñoso
peligr os> o/ | a D | peligro > peligroso
fam os> o/ | a D | fama > famoso
lluvi os> o/ | a D | lluvia > lluvioso
ruid os> o/ | a D | ruido > ruidoso
orgull os> o/ | a D | orgullo > orgulloso
poder os> o/ | a D | poder > poderoso
cuid ad> os> o/ | a D | cuidar > cuidado > cuidadoso
silenci os> o/ | a D | silencio > silencioso
lav able> | a D | lavar > lavable
evit able> | a D | evitar > evitable
agrad able> | a D | agradar > agradable
comest ible> | a D | comer > comestible
cre íble> | a D | creer > creíble
cultur al> | a D | cultura > cultural
natur al> | a D | *natur-*, la raíz de *naturaleza* > natural
natur al> idad> | n D | natural > naturalidad
mund ial> | a D | mundo > mundial
person al> | a D | persona > personal
person al> idad> | n D | persona > personal > personalidad
music al> | a D | música > musical
teatr al> | a D | teatro > teatral
soci al> | a D | *soci-*, la raíz de *socio* > social
histór ico> | a D | historia > histórico
poét ico> | a D | poeta > poético
infant il> | a D | infante > infantil
juven il> | a D | joven > juvenil
veran ieg> o/ | a D | verano > veraniego
afric an> o/ | a D | África > africano
madril eñ> o/ | a D | Madrid > madrileño
sevill an> o/ | a D | Sevilla > sevillano
verd os> o/ | a D | verde > verdoso
amarill ent> o/ | a D | amarillo > amarillento
roj iz> o/ | a D | rojo > rojizo
azul ad> o/ | a D | azul > azulado
perr it> o/ | n D | perro > perrito
cas it> a/ | n D | casa > casita
niñ it> a/ | n D | niña > niñita
cafe c~ it> o/ | n D | café > cafecito
pan ec~ ill> o/ | n D | pan > panecillo
pec ec~ it> o/ | n D | pez > pececito
coch az> o/ | n D | coche > cochazo
port az> o/ | n D | puerta > portazo
call ej> uel> a/ | n D | calle > calleja > callejuela
hombr ec~ ill> o/ | n D | hombre > hombrecillo
oscur ec> er= | v D | oscuro > oscurecer | No lleva prefijo: por eso es derivada y no parasintética, como sí lo es *enrojecer*.
humed ec> er= | v D | húmedo > humedecer | No lleva prefijo: por eso no es parasintética.
flor ec> er= | v D | flor > florecer | No lleva prefijo: por eso no es parasintética.
favor ec> er= | v D | favor > favorecer
real iz> ar= | v D | real > realizar
util iz> ar= | v D | útil > utilizar
simpl ific> ar= | v D | simple > simplificar
clas ific> ar= | v D | clase > clasificar
golp e> ar= | v D | golpe > golpear
got e> ar= | v D | gota > gotear
sabor e> ar= | v D | sabor > saborear
sac a corcho s+ | n C | sacar + corcho
lav a vajilla s+ | n C | lavar + vajilla
lav a plato s+ | n C | lavar + plato
par agua s+ | n C | parar + agua
par a sol | n C | parar + sol
par a brisa s+ | n C | parar + brisa
abr e lata s+ | n C | abrir + lata
rasc a cielo s+ | n C | rascar + cielo
cort a uña s+ | n C | cortar + uña
pas a tiempo | n C | pasar + tiempo
romp e cabeza s+ | n C | romper + cabeza
guard a bosque s+ | n C | guardar + bosque
port a avion es+ | n C | portar + avión
cumpl e año s+ | n C | cumplir + año
espant a pájaro s+ | n C | espantar + pájaro
salv a vida s+ | n C | salvar + vida
trab a lengua s+ | n C | trabar + lengua
quit a mancha s+ | n C | quitar + mancha
gir a sol | n C | girar + sol
agu a fiesta s+ | n C | aguar + fiesta
boc a calle | n C | boca + calle
tel araña | n C | tela + araña
hierb a buen a/ | n C | hierba + buena
noch e buen a/ | n C | noche + buena
noch e viej a/ | n C | noche + vieja
medi a noche | n C | media + noche
medi o día | n C | medio + día
alt a voz | n C | alta + voz
agr i dulce | a C | agrio + dulce
sord o mud o/ | a C | sordo + mudo
pel i rroj o/ | a C | pelo + rojo | La *-i-* solo une las dos raíces.
boqu i abiert o/ | a C | boca + abierto | La *-i-* solo une las dos raíces.
cabiz baj o/ | a C | cabeza + bajo
punt i agud o/ | a C | punta + agudo | La *-i-* solo une las dos raíces.
bien estar | n C | bien + estar
mal estar | n C | mal + estar
mal tratar | v C | mal + tratar
bien venid o/ | a C | bien + venido
mal gastar | v C | mal + gastar
mal educad o/ | a C | mal + educado
compr a vent a/ | n C | compra + venta
coli flor | n C | col + flor
ciem pié s+ | n C | cien + pie
sin vergüenza | n C | sin + vergüenza
sin razón | n C | sin + razón
video cámara | n C | vídeo + cámara
video juego | n C | vídeo + juego
foto copia | n C | foto + copia
auto escuela | n C | auto + escuela
auto bio grafía | n C | *auto-*, uno mismo + *bio-*, vida + *-grafía*, escritura | Son raíces griegas: es un compuesto culto.
auto rretrato | n C | *auto-*, uno mismo + retrato | La erre se dobla para que siga sonando fuerte.
tele visión | n C | *tele-*, lejos + visión
bio logía | n C | *bio-*, vida + *-logía*, estudio | Son raíces griegas: es un compuesto culto.
psico logía | n C | *psico-*, mente + *-logía*, estudio | Son raíces griegas: es un compuesto culto.
foto grafía | n C | *foto-*, luz + *-grafía*, escritura | Son raíces griegas: es un compuesto culto.
demo cracia | n C | *demo-*, pueblo + *-cracia*, gobierno | Son raíces griegas: es un compuesto culto.
hispan o hablante | a C | hispano + hablante
punt a pié | n C | punta + pie
balon mano | n C | balón + mano
balon cesto | n C | balón + cesto
ferro carril | n C | hierro + carril
bici | n A | bicicleta
moto | n A | motocicleta
foto | n A | fotografía
profe | n A | profesor
cole | n A | colegio
boli | n A | bolígrafo
tele | n A | televisión
cine | n A | cinematógrafo
insti | n A | instituto
peli | n A | película
mates | n A | matemáticas
finde | n A | fin de semana
O N U | n S | Organización de las Naciones Unidas
O T A N | n S | Organización del Tratado del Atlántico Norte
D N I | n S | Documento Nacional de Identidad
I V A | n S | Impuesto sobre el Valor Añadido
E S O | n S | Educación Secundaria Obligatoria
P A U | n S | Prueba de Acceso a la Universidad
ovni | n S | objeto volador no identificado | Empezó siendo sigla y hoy se escribe en minúscula, como un nombre más: también se llama acrónimo.
sida | n S | síndrome de inmunodeficiencia adquirida | Empezó siendo sigla y hoy se escribe en minúscula, como un nombre más: también se llama acrónimo.
láser | n S | *light amplification by stimulated emission of radiation*, del inglés | Empezó siendo sigla y hoy se escribe en minúscula: también se llama acrónimo.
mo tel | n R | motor + hotel
infor mática | n R | información + automática
niñ o/ | n F | niño
gat o/ | n F | gato
rápid o/ | a F | rápido
lent o/ | a F | lento
tranquil o/ | a F | tranquilo
clar o/ | a F | claro
últim o/ | a F | último
sencill o/ | a F | sencillo
sincer o/ | a F | sincero
segur o/ | a F | seguro
perfect o/ | a F | perfecto
complet o/ | a F | completo
exact o/ | a F | exacto
correct o/ | a F | correcto
ciert o/ | a F | cierto
estrict o/ | a F | estricto
absolut o/ | a F | absoluto
direct o/ | a F | directo
inmediat o/ | a F | inmediato
sol o/ | a F | solo
nuev o/ | a F | nuevo
verdader o/ | a F | verdadero
sever o/ | a F | severo
cómod o/ | a F | cómodo
únic o/ | a F | único
públic o/ | a F | público
básic o/ | a F | básico
práctic o/ | a F | práctico
típic o/ | a F | típico
lógic o/ | a F | lógico
feliz | a F | feliz
fácil | a F | fácil
difícil | a F | difícil
suave | a F | suave
alegre | a F | alegre
triste | a F | triste
evidente | a F | evidente
constante | a F | constante
reciente | a F | reciente
frecuente | a F | frecuente
fuerte | a F | fuerte
breve | a F | breve
grave | a F | grave
simple | a F | simple
amable | a F | amable
noble | a F | noble
general | a F | general
especial | a F | especial
final | a F | final
normal | a F | normal
actual | a F | actual
principal | a F | principal
posible | a F | posible
urgente | a F | urgente
prudente | a F | prudente
valiente | a F | valiente`.split('\n').map(l => { const [p, c, d, x] = l.split(' | '), [k, pr] = c.split(' '); return { p: p.split(' ').map(z => { const m = z.match(/^(.*?)([<>~/+=]?)$/); return [m[1], m[2]]; }), k, pr, d, x }; });
  const llano = s => s.normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/g, '').normalize('NFC').toLowerCase(), junta = p => p.map(z => z[0]).join(''), IND = new Map(); for (const w of PAL) IND.set(llano(junta(w.p)), w);
  const CAT = { n: 'sustantivo', a: 'adjetivo', v: 'verbo', d: 'adverbio' }, PRO = { D: 'derivación', P: 'parasíntesis', Q: 'parasíntesis', C: 'composición', S: 'sigla', R: 'acrónimo', A: 'acortamiento', F: 'palabra simple' };
  const PRE = { des: 'lo contrario, o quitar', in: 'negación', im: 'negación: *in-* delante de *p* y *b*', ir: 'negación: *in-* delante de *r*', i: 'negación: *in-* delante de *l*', en: 'volver o meter', em: 'volver o meter: *en-* delante de *p* y *b*', a: 'dar esa cualidad o acercar', ar: 'dar esa cualidad o acercar: *a-*, con la erre doblada', re: 'otra vez', pre: 'antes', anti: 'en contra', sub: 'debajo', sobre: 'por encima', super: 'por encima, en exceso', inter: 'entre', trans: 'al otro lado', extra: 'fuera de', vice: 'en lugar de', ex: 'que ya no lo es', contra: 'en contra', ultra: 'más allá', pos: 'después', post: 'después', bi: 'dos', multi: 'muchos', semi: 'medio', auto: 'uno mismo', hiper: 'en exceso', mini: 'pequeño', co: 'junto con' };
  const SUF = { ec: 'empezar a ser: forma verbos', iz: 'convertir en: forma verbos', iza: 'convertir en: forma verbos', e: 'acción repetida: forma verbos', ific: 'convertir en: forma verbos', ad: 'que tiene esa cualidad: forma adjetivos', id: 'que tiene esa cualidad: forma adjetivos', er: 'oficio, lugar o relación', ería: 'tienda, lugar o conjunto', dad: 'cualidad: forma nombres', idad: 'cualidad: forma nombres', edad: 'cualidad: forma nombres', tad: 'cualidad: forma nombres', eza: 'cualidad: forma nombres', ez: 'cualidad: forma nombres', ura: 'cualidad: forma nombres', ismo: 'doctrina, movimiento o actitud', ísmo: 'doctrina, movimiento o actitud', ista: 'quien se dedica a algo o lo sigue', íst: 'quien se dedica a algo: *-ista*', ico: 'relación: forma adjetivos', al: 'relación: forma adjetivos', ial: 'relación: forma adjetivos', il: 'relación: forma adjetivos', os: 'que tiene mucho de algo', able: 'que se puede', ible: 'que se puede', íble: 'que se puede', abil: 'que se puede: *-able* delante de *-idad*', ibil: 'que se puede: *-ible* delante de *-idad*', ción: 'acción y efecto: forma nombres', cción: 'acción y efecto: forma nombres', cion: 'acción y efecto: forma nombres', miento: 'acción y efecto: forma nombres', ador: 'quien lo hace', edor: 'quien lo hace', nte: 'quien lo hace', nt: 'quien lo hace: *-nte*', ente: 'quien lo hace', iente: 'quien lo hace o que lo hace', encia: 'acción o cualidad: forma nombres', anza: 'acción o cualidad: forma nombres', mente: 'de manera…: forma adverbios', it: 'diminutivo', ill: 'diminutivo', uel: 'diminutivo o despectivo', ej: 'diminutivo o despectivo', az: 'aumentativo, o golpe', in: 'relación: forma adjetivos', an: 'gentilicio: de dónde es', eñ: 'gentilicio: de dónde es', ieg: 'relación: forma adjetivos', ent: 'parecido a: forma adjetivos' };
  const F = [{ t: 'Lengua: las piezas de una palabra', u: '#/m/lengua/morfologia' }, { t: 'Lengua: cómo se fabrican palabras', u: '#/m/lengua/formar-palabras' }], cur = s => s.replace(/\*([^*]+)\*/g, '<i>$1</i>'), esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  // la palabra tal cual, su plural, su femenino o su adverbio en -mente
  function busca(w) {
    const z = llano(w), d = IND.get(z); if (d) return { ...d, w }; const mas = (b, f) => { const x = IND.get(b); return x && f(x); }, gen = x => x.p[x.p.length - 1][1] === '/', num = x => x.p.some(q => q[1] === '+');
    const fem = (b, a) => mas(b.replace(/a$/, 'o'), x => gen(x) && /o$/.test(junta(x.p)) && { ...x, p: [...x.p.slice(0, -1), ['a', '/'], ...(a || [])] }); let r = null;
    if (/a$/.test(z)) r = fem(z); if (!r && /s$/.test(z)) { const b = z.slice(0, -1); r = mas(b, x => !num(x) && !/^[SA]$/.test(x.pr) && x.k !== 'v' && { ...x, pl: 1, p: [...x.p, ['s', '+']] }) || (/a$/.test(b) && (y => y && { ...y, pl: 1 })(fem(b, [['s', '+']]))) || (/es$/.test(z) && mas(z.slice(0, -2), x => !num(x) && x.k !== 'v' && /[lnrdzyj]$/.test(junta(x.p)) && { ...x, pl: 1, p: [...x.p.slice(0, -1), [x.p[x.p.length - 1][0].replace(/ción$/, 'cion'), x.p[x.p.length - 1][1]], ['es', '+']] })) || null; }
    if (!r && /mente$/.test(z)) { const b = z.slice(0, -5), x = IND.get(b) || (/a$/.test(b) && fem(b)); if (x && x.k === 'a') { const a = junta(x.p); r = { ...x, p: [...x.p, ['mente', '>']], k: 'd', pr: 'D', d: `${x.pr === 'D' ? x.d : `${x.d} > ${a.replace(/a$/, 'o')}`} > ${a}mente`.replace(/(\S+) > \1 >/, '$1 >'), x: /^[PQ]$/.test(x.pr) ? `*${a.replace(/a$/, 'o')}* es parasintética, pero el adverbio ya sale de una palabra que existe: es derivado.` : x.x }; } } return r && { ...r, w };
  }
  const NOM = { '<': ['prefijo', 'azul'], '': ['raíz', 'rojo'], '>': ['sufijo', 'naranja'], '~': ['interfijo', 'gris'], '/': ['género', 'verde'], '+': ['número', 'lila'], '=': ['infinitivo', 'verde'] };
  function analiza(w) {
    const a = busca(w); if (!a) return null; const P = a.p, comp = /^[CQ]$/.test(a.pr), una = P.length > 1 && !/^[SA]$/.test(a.pr);
    // una vocal suelta entre la raíz y lo demás: la temática del verbo, o la que une dos raíces
    const vocal = (z, i) => z[1] === '' && /^[aeio]$/.test(z[0]) && i > 0 && i < P.length - 1; const cl = P.map((z, i) => (vocal(z, i) ? (P[i + 1][1] === '>' && !comp ? ['vocal temática', 'gris'] : ['vocal', 'gris']) : z[1] === '' && z[0] === 'c' && P[i + 1] && P[i + 1][1] === '>' ? ['raíz', 'rojo'] : NOM[z[1]]));
    const seg = P.map(z => z[0]).join('-'), li = []; if (una) P.forEach((z, i) => {
      const [t] = cl[i], g = `<i>${esc(`${t === 'prefijo' ? '' : i ? '-' : ''}${z[0]}${i < P.length - 1 ? '-' : ''}`)}</i>`; if (t === 'raíz') li.push(`${g}: raíz${comp ? '' : ' o lexema'}`); else if (t === 'prefijo') li.push(`${g}: prefijo. ${PRE[z[0]] ? PRE[z[0]][0].toUpperCase() + PRE[z[0]].slice(1) : ''}`); else if (t === 'sufijo') li.push(`${g}: sufijo derivativo. ${SUF[z[0]] ? SUF[z[0]][0].toUpperCase() + SUF[z[0]].slice(1) : ''}`); else if (t === 'interfijo') li.push(`${g}: interfijo. Solo une: no significa nada`); else if (t === 'género') li.push(`${g}: morfema flexivo de género, ${z[0] === 'a' ? 'femenino' : 'masculino'}`); else if (t === 'número') li.push(a.pl ? `${g}: morfema flexivo de número, plural` : `${g}: plural de la segunda raíz. La palabra entera no cambia: *un ${w}, dos ${w}*`); else if (t === 'infinitivo') li.push(`${g}: vocal temática y desinencia de infinitivo`); else if (t === 'vocal temática') li.push(`${g}: vocal temática del verbo`); else li.push(`${g}: ${a.pr === 'C' && /^\S+[aei]r \+/.test(a.d) ? 'vocal temática del verbo' : z[0] === 'i' ? 'vocal que une las dos raíces' : 'vocal final de la primera raíz'}`);
    });
    const orig = a.d.split(' > '), it = s => cur(/\*/.test(s) ? s : `*${s}*`), cad = orig.length > 1 ? orig.map(it).join(' → ') : '', como = { D: `Es una palabra <b>derivada</b>${P.some(z => z[1] === '<') && P.some(z => z[1] === '>') ? ', por prefijo y sufijo, puestos en pasos distintos' : P.some(z => z[1] === '<') ? ', por prefijación' : ', por sufijación'}${cad ? `: ${cad}` : ''}.`, P: `Es <b>parasintética</b>: el prefijo y ${a.p.some(z => z[1] === '>') ? 'el sufijo' : 'la terminación'} entran a la vez sobre ${it(orig[0])}.`, Q: `Es <b>parasintética por composición</b>: se unen ${a.d.split(' + ').map(it).join(' y ')} y, a la vez, entra el sufijo.`, C: `Es una palabra <b>compuesta</b>: ${a.d.split(' + ').map(it).join(' + ')}.`, S: `Es una <b>sigla</b>: ${it(a.d)}.`, R: `Es un <b>acrónimo</b>: une trozos de ${a.d.split(' + ').map(it).join(' y ')}.`, A: `Es un <b>acortamiento</b> de ${it(a.d)}: se queda el principio y se corta el resto.`, F: 'Es una palabra <b>simple</b>: solo raíz y morfemas flexivos.' }[a.pr];
    const no = /^[PQ]$/.test(a.pr) && a.x ? `<p>La prueba: si quitas ${/,/.test(a.x) ? 'una de las dos piezas' : 'el prefijo'}, no queda una palabra que se use: ${a.x.split(', ').map(x => `<i>${x}</i>`).join(', ')}.</p>` : a.x ? `<p>${cur(a.x)}</p>` : '';
    const h = `<p><b>${esc(seg)}</b> es un ${CAT[a.k]}${a.pl ? ', en plural' : ''}.</p>${li.length ? `<ul>${li.map(x => `<li>${cur(x)}</li>`).join('')}</ul>` : ''}<p>${como}</p>${no}`, R = { h, fuentes: F, a };
    if (una && P.length <= 7) { const ma = cl.map(([t, c], i) => `${i + 1} ${c} ${t}`); R.esc = { e: `palabra ${seg} | parte | ${ma.join(' & ')}`, m: 'lengua', t: 'formar-palabras', h: 200 }; } return R;
  }

  // una palabra que no está en la lista: lo que se ve por la forma, sin dar por hecho nada más
  const FI = Object.keys(SUF).filter(x => x.length > 2 && !/^(?:íst|nte|ent|iza|ific|abil|ibil|ente|iente|cción)$/.test(x)).concat(['mente', 'nte', 'dor', 'dora']).sort((a, b) => b.length - a.length), IN = ['des', 'anti', 'sobre', 'super', 'inter', 'trans', 'extra', 'vice', 'contra', 'ultra', 'post', 'multi', 'semi', 'auto', 'hiper', 'mini', 'pre', 'sub', 'in', 'im', 'en', 'em', 're'];
  const VB = [[/^(.{2,})(á)(ba)(mos)$/, 'imperfecto de indicativo', 1], [/^(.{2,})(a)(ba)(is|n|s)$/, 'imperfecto de indicativo', 1], [/^(.{2,})(í)(a)(mos|is|n|s)$/, 'imperfecto de indicativo', 1], [/^(.{2,})([aei])(re)(mos)$/, 'futuro simple', 1], [/^(.{2,})([aei])(rá)(n|s)$/, 'futuro simple', 1], [/^(.{2,})([aei])(ré)(is)$/, 'futuro simple', 1], [/^(.{2,})([aei])(ría)(mos|is|n|s)$/, 'condicional simple', 1], [/^(.{2,})(á|é|ié)(ra|se)(mos)$/, 'imperfecto de subjuntivo', 1], [/^(.{2,})(a|ie)(se)(is|n|s)$/, 'imperfecto de subjuntivo', 1], [/^(.{2,})(a|i)(steis)$/, 'perfecto simple, segunda persona del plural'], [/^(.{2,})(a|ie)(ro)(n)$/, 'perfecto simple', 1], [/^(.{2,})(a|ie)(ndo)$/, 'gerundio']], PN = { mos: 'primera persona del plural', is: 'segunda persona del plural', n: 'tercera persona del plural', s: 'segunda persona del singular' };
  function verbo(w) { for (const [r, t, pn] of VB) { const m = w.toLowerCase().match(r); if (!m) continue; const P = m.slice(1); return { h: `<p><b>${esc(P.join('-'))}</b> es una forma verbal: ${t}${pn ? `, ${PN[P[3]]}` : ''}.</p><ul><li><i>${esc(P[0])}-</i>: raíz o lexema</li><li><i>-${esc(P[1])}-</i>: vocal temática. Dice la conjugación</li><li><i>-${esc(P[2])}${pn ? '-' : ''}</i>: ${pn ? 'morfema flexivo de tiempo, modo y aspecto' : t === 'gerundio' ? 'desinencia de gerundio' : 'tiempo, modo, persona y número, todo junto'}</li>${pn ? `<li><i>-${esc(P[3])}</i>: morfema flexivo de persona y número</li>` : ''}</ul><p>Lleva solo morfemas flexivos: es el mismo verbo, conjugado.${/^(?:en|em|a|des|re|in)/.test(P[0]) && P[0].length > 5 ? ' Mira si la raíz lleva además un prefijo.' : ''}</p>`, fuentes: F, esc: { e: `palabra ${P.join('-')} | parte | 1 rojo raíz & 2 gris vocal & ${pn ? '3 verde tiempo y modo & 4 lila persona' : `3 verde ${t === 'gerundio' ? 'gerundio' : 'desinencia'}`}`, m: 'lengua', t: 'formar-palabras', h: 200 } }; } return null; }
  function forma(w) {
    if (!/^(?:silabas?|aldabas?)$/.test(llano(w))) { const v = verbo(w); if (v) return v; }
    let z = w.toLowerCase(), L = [], b = z; const pl = /[aeiouáéó]s$|(?:[lnrdz]|ion)es$/.test(z) && z.length > 5; if (/mente$/.test(z) && z.length > 8) { L.push('*-mente*: sufijo que forma adverbios sobre un adjetivo en femenino'); b = z.slice(0, -5); } else { const s0 = pl ? z.replace(/(?<=[lnrdz])es$|s$/, '') : z, s = FI.find(x => llano(s0).endsWith(llano(x)) && s0.length - x.length > 2); if (pl) L.push(`*-${/[lnrdz]es$/.test(z) && !/[aeiou]s$/.test(z.slice(0, -2)) ? 'es' : 's'}*: morfema flexivo de número, plural`); if (s) { L.unshift(`*-${s}*: ${SUF[s] ? `sufijo. ${SUF[s][0].toUpperCase() + SUF[s].slice(1)}` : 'sufijo. Quien lo hace'}`); b = s0.slice(0, s0.length - s.length); } else b = s0; } const p = IN.find(x => b.startsWith(x) && b.length - x.length > 3); if (p) L.unshift(`*${p}-*: puede ser un prefijo. ${PRE[p][0].toUpperCase() + PRE[p].slice(1)}`); if (!L.length) return { h: `<p>No tengo <i>${esc(w)}</i> analizada, y por su forma no veo un prefijo ni un sufijo claros: puede ser una palabra simple.</p><ol><li>Búscale la familia: lo que se repite es la raíz.</li><li>Quita el género y el número, si los lleva: son morfemas flexivos.</li><li>Si dentro hay dos palabras que conoces, es compuesta.</li></ol>`, fuentes: F };
    return { h: `<p>No tengo <i>${esc(w)}</i> analizada, así que esto es solo lo que se ve por su forma:</p><ul>${L.map(x => `<li>${cur(x)}</li>`).join('')}</ul><p>Para acabarla:</p><ol><li>Búscale la familia: lo que se repite es la raíz.</li><li>${p ? `Quita <i>${p}-</i>. Si lo que queda existe, es derivada; si no existe, y quitando el sufijo tampoco, es parasintética.` : 'Si solo hay una raíz con sufijos, es derivada; si hay dos raíces, compuesta.'}</li></ol>`, fuentes: F };
  }

  /* «en me gustan las manzanas, ¿cuál es el sujeto?»: con estos verbos el sujeto es lo que gusta, duele o falta */
  const GUS = '(?:gust|encant|duel|interes|apetec|falt|sobr|molest|preocup|import|sorprend|fascin|aburr|asust|convien|parec)(?:a|an|e|en|aba|aban|ía|ían|ó|aron|ió|ieron|ará|arán|erá|erán|aría|arían)';
  function gustar(q, n) {
    if (!/sujeto|complemento|analiza|funcion/.test(n)) return null; const s = q.replace(/[«»"“”¿?¡!*]/g, ' ').replace(/\s+/g, ' ').trim(), m = s.match(new RegExp(`(?:\\b(a [\\p{L} ]{2,25}?),? )?(?<!\\p{L})(no )?(me|te|le|nos|os|les) (${GUS})(?!\\p{L}) (?:(mucho|muchísimo|bastante|poco|bien|mal|fatal|genial|raro|raras?) )?(.+)$`, 'iu')); if (!m) return null; let t = m[6].replace(/[,.;:]?\s*(?:y )?(?:(?:cu[aá]l|qu[eé]|qui[eé]n)(?: funci[oó]n| palabra)? (?:es|hace|cumple|son)|el sujeto|sujeto|d[oó]nde|es el|es sujeto|cu[aá]l|\bdi\b|se analiza|an[aá]lisis).*$/i, '').replace(/[,.;: ]+$/, ''); const fin = t.match(/^((?:que |si )?.*?)\s+(?:mucho|muchísimo|bastante|hoy|ayer|ahora|siempre)$/i); if (fin && fin[1]) t = fin[1]; if (!t || t.split(' ').length > 8 || /^(?:es|cual|cuál|qué|que es)\b/i.test(t)) return null; const v = m[4], pl = /n$/.test(v), inf = /^[\p{L}]+(?:ar|er|ir|ír)(?:me|te|se|lo|la|los|las)?(?: |$)/iu.test(t) && !/^(?:mar|bar|lugar|hogar|mujer|taller|placer)$/i.test(t), sub = /^que /i.test(t), otro = pl ? v.replace(/n$/, '').replace(/ro$/, '').replace(/(gust|encant|interes|falt|sobr|molest|preocup|import|asust)a$/, '$1a') : v.replace(/ó$/, 'aron').replace(/([^n])$/, '$1n').replace(/aronn$/, 'aron'), pe = { me: 'a mí', te: 'a ti', le: 'a él, a ella o a usted', nos: 'a nosotros', os: 'a vosotros', les: 'a ellos, a ellas o a ustedes' }[m[3].toLowerCase()];
    const h = `<p>El sujeto es <b>${esc(t)}</b>${sub ? ', una subordinada sustantiva entera' : inf ? ', un infinitivo' : ''}.</p><ul>${sub || inf ? '<li>Cámbialo por <i>eso</i>: «' + esc(m[3]) + ' ' + esc(v) + ' eso». Encaja, y <i>eso</i> es el sujeto</li>' : `<li>La prueba es la concordancia: ${pl ? 'si fuera uno solo' : 'si fueran varios'}, el verbo tendría que cambiar${/^(?:gustan|gusta|encantan|encanta|interesan|interesa|faltan|falta|sobran|sobra|molestan|molesta|preocupan|preocupa|importan|importa|duelen|duele|apetecen|apetece)$/i.test(v) ? ` a <i>${pl ? v.replace(/n$/, '') : v + 'n'}</i>` : ''}</li><li>No es complemento directo: no puedes decir «${esc(m[3])} ${{ el: 'lo', la: 'la', los: 'los', las: 'las' }[t.split(' ')[0].toLowerCase()] || 'lo'} ${esc(v)}»</li>`}<li><i>${esc(m[3])}</i> es complemento indirecto: ${pe}${m[1] ? `. Dice lo mismo que «${esc(m[1])}»` : ''}</li></ul><p>Con <i>gustar</i>, <i>doler</i>, <i>faltar</i> o <i>interesar</i> no preguntes «¿quién?»: el sujeto casi nunca es la persona.</p>`, W = [...(m[2] ? ['No'] : []), m[3], v, ...t.split(' ')].map(x => x.replace(/[|&]/g, '')), k = m[2] ? 2 : 1; W[0] = W[0][0].toUpperCase() + W[0].slice(1); const R = { h, fuentes: [{ t: 'Lengua: verbo, sujeto y complementos', u: '#/m/lengua/sintaxis' }] }; if (W.length < 8 && !m[5]) R.esc = { e: `oracion ${W.join(' ')} | v ${k + 1} | b ${k + 2}${W.length > k + 2 ? `-${W.length}` : ''} azul Sujeto | b ${k} naranja C. indirecto`, m: 'lengua', t: 'sintaxis', h: 210 }; return R;
  }
  /* «qué figura es "tus dientes son perlas"»: las frases de los libros de texto, y por la forma lo que se ve claro */
  const FIG = `tus dientes son perlas | metáfora | llama *perlas* a los dientes, porque son blancos, pequeños y brillan. Con «como» sería un símil
tu cabello es oro; el oro de tu cabello; cabellos de oro; su pelo es oro | metáfora | llama *oro* al pelo, por el color y el brillo
nuestras vidas son los rios que van a dar en la mar; nuestras vidas son los rios | metáfora | la vida es un río y el mar, la muerte. Es de Jorge Manrique
las perlas de tu boca; las perlas de su boca | metáfora pura | no dice *dientes*: solo queda la imagen
tus ojos son dos luceros; tus ojos son luceros; tus ojos son estrellas | metáfora | llama *luceros* a los ojos porque brillan
erase un hombre a una nariz pegado | hipérbole | exagera tanto la nariz que el hombre cuelga de ella. Es de Quevedo
me duele hasta el aliento; tanto dolor se agrupa en mi costado que por doler me duele hasta el aliento | hipérbole | nada duele tanto: exagera para que se note la pena. Es de Miguel Hernández
no hay extension mas grande que mi herida | hipérbole | exagera el tamaño de la herida para decir cuánto duele. Es de Miguel Hernández
te lo he dicho mil veces; te lo he dicho un millon de veces; me muero de hambre; me muero de sueño; lloro a mares | hipérbole | exagera, y nadie lo entiende al pie de la letra
vivo sin vivir en mi; muero porque no muero; vivo sin vivir en mi y tan alta vida espero que muero porque no muero | paradoja | parece imposible y tiene sentido: quiere morir para vivir con Dios. Es de santa Teresa
es hielo abrasador es fuego helado; hielo abrasador; fuego helado | oxímoron | pone juntas dos palabras que se contradicen. Es de Quevedo, y define así el amor
la musica callada la soledad sonora; musica callada; soledad sonora; la musica callada; la soledad sonora; silencio atronador; muerto viviente | oxímoron | pone juntas dos palabras que se contradicen
es tan corto el amor y es tan largo el olvido | antítesis | enfrenta *corto* y *largo*, *amor* y *olvido*. Es de Neruda
en el silencio solo se escuchaba un susurro de abejas que sonaba | aliteración | repite la *s*, y se oye el zumbido de las abejas. Es de Garcilaso
el ruido con que rueda la ronca tempestad | aliteración | repite la *r*, y suena como la tormenta. Es de Zorrilla
del salon en el angulo oscuro | hipérbaton | cambia el orden: sería «en el ángulo oscuro del salón». Es de Bécquer
volveran las oscuras golondrinas en tu balcon sus nidos a colgar; volveran las oscuras golondrinas | hipérbaton | cambia el orden: sería «las oscuras golondrinas volverán a colgar sus nidos en tu balcón». Es de Bécquer
temprano levanto la muerte el vuelo temprano madrugo la madrugada temprano estas rodando por el suelo | anáfora | repite *temprano* al empezar cada verso. Es de Miguel Hernández
por una mirada un mundo por una sonrisa un cielo; por una mirada un mundo | anáfora | repite *por una* al empezar. Y crece poco a poco: también hay gradación. Es de Bécquer
en tierra en humo en polvo en sombra en nada | gradación | ordena las palabras de más a menos, hasta *nada*. Es de Góngora, y también hay anáfora de *en*
verde que te quiero verde | epanadiplosis | empieza y acaba con la misma palabra. Es de Lorca
el viento susurra; el viento susurraba; la tierra llora; las estrellas nos miran; la luna me sonrie; la luna sonrie; las flores bailan; el mar rie; el sol me sonrie; el viento canta; los arboles bailan; el viento se rie | personificación | le da a una cosa algo que solo hace una persona
beber un vaso; beberse una botella; beberse un vaso; tomar una copa; se bebio dos vasos | metonimia | dice el recipiente en lugar de lo que hay dentro
compro un picasso; tengo un picasso; leer a cervantes; un goya; comprar un picasso | metonimia | dice el autor en lugar de la obra
quinientas cabezas de ganado; cien cabezas de ganado; tiene quince primaveras; necesito un techo; busco un techo | sinécdoque | dice la parte en lugar del todo. Muchos libros la cuentan dentro de la metonimia
que descansada vida la del que huye del mundanal ruido | hipérbaton | cambia el orden: sería «la vida del que huye del ruido del mundo». Es de fray Luis de León
cuando quiero llorar no lloro y a veces lloro sin querer | paradoja | parece imposible y dice algo cierto. Al cruzar *quiero llorar* y *lloro sin querer* hay además un quiasmo. Es de Rubén Darío
paso a mejor vida; pasar a mejor vida; nos ha dejado; tercera edad; persona de color | eufemismo | dice con suavidad algo que incomoda
lo vi con mis propios ojos; sube arriba; subir arriba; entrar adentro; salir afuera | pleonasmo | repite lo que ya estaba dicho, para reforzarlo
quiza un dia sera tarde y sera nunca; vine vi venci; llegue vi venci; veni vidi vici | asíndeton | une sin nexos, y va deprisa`.split('\n').map(l => { const [k, f, d] = l.split(' | '); return { k: k.split('; '), f, d }; }).filter(x => !/^quiza/.test(x.k[0]) || (x.k.shift(), 1));
  function figura(q, n) {
    if (!/figura|recurso|metafora|simil|hiperbole|personificacion|anafora|aliteracion|antitesis|paradoja|oximoron|metonimia/.test(n) || /^(?:que es|define|significa|diferencia|lista|ejemplos? de)\b(?!.*[«"“])/.test(n)) return null; const plano = s => llano(s).replace(/ñ/g, 'n').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim(), z = plano(q); let b = null; for (const x of FIG) for (const k of x.k) { const y = plano(k); if (y.length > 7 && z.includes(y) && (!b || y.length > b.y.length)) b = { x, y }; }
    const F2 = [{ t: 'Lengua: comentar un texto', u: '#/m/lengua/comentario-texto' }, { t: 'Lengua: lo que sugiere una palabra', u: '#/m/lengua/origen-palabras' }], art = f => (/^(?:oxímoron|hipérbaton|eufemismo|pleonasmo|asíndeton|símil)/.test(f) ? 'un' : 'una'); if (b) return { h: `<p>Es ${art(b.x.f)} <b>${b.x.f}</b>: ${cur(b.x.d)}.</p><p>En el comentario no basta con el nombre: di qué consigue el autor con ella.</p>`, fuentes: F2 };
    // por la forma, solo si el verso o la frase viene aparte
    if (!/(?:figuras?|recursos?) (?:es |son |hay |aparecen? )?(?:literari|retoric|estilistic|expresiv|de estilo|poetic)|^(?:que|cual) (?:figura|recurso)s? (?:es|son|hay|aparece|tiene|usa)|(?:figura|recurso) (?:de|en|:) ?[«"“]/.test(n) || /cortesia|pictoric|geometri|dibujo/.test(n)) return null;
    const m = q.match(/[«"“]([^»"”]{8,160})[»"”]/) || q.match(/(?:figura|recurso)s?(?: literari\w+| ret[oó]ric\w+| expresiv\w+| estil[ií]stic\w+)?(?: (?:hay|aparece|es|son|tiene|se usa))?(?: en| de|:)?(?: el verso| la frase| este verso)?:? (.{8,160})$/i); if (!m) return null; const v = m[1].trim(), w = plano(v), P = v.split(/\s*[\/,;]\s*/).map(plano).filter(Boolean), L = []; if (/^(?:la |el |un |una )?(?:texto|poema|soneto|obra|autor|libro|romance)\b/.test(w) || w.split(' ').length < 3) return null;
    if (/\b(?:como|cual|igual que|parece|parecen|parecia|semejante a)\b/.test(w) && !/^(?:como|cual)\b/.test(w)) L.push('<b>Símil</b> o comparación: lo dice con «' + w.match(/\b(como|cual|igual que|parecen|parecia|parece|semejante a)\b/)[1] + '»'); else if (/\b(?:es|son|eres|soy|era|eran) (?:un |una |el |la |los |las |dos |mi |tu )?[a-z]+/.test(w)) L.push('Puede ser una <b>metáfora</b>: dice que una cosa <i>es</i> otra. Lo es si no se entiende al pie de la letra'); if (P.length > 1) { const p0 = P.map(x => x.split(' ')[0]); if (p0.length > 1 && p0.every(x => x === p0[0])) L.push(`<b>Anáfora</b>: todas las partes empiezan por «${esc(p0[0])}»`); if (P.length > 2 && !/ (?:y|e|ni|o) [a-z]+$/.test(w)) L.push('<b>Asíndeton</b>: enumera sin nexo antes del último'); } if ((w.match(/\b(?:y|ni)\b/g) || []).length > 2) L.push('<b>Polisíndeton</b>: repite el nexo'); if (/\b(?:mil|millones|millon|siglos|eternidad|infinit[oa]s?)\b/.test(w)) L.push('<b>Hipérbole</b>, si la cantidad exagera'); if (/^¿.*\?$/.test(v) && /[«"“]/.test(q)) L.push('<b>Interrogación retórica</b>, si no espera respuesta');
    return L.length ? { h: `<p>Por la forma, esto es lo que veo:</p><ul>${L.map(x => `<li>${x}</li>`).join('')}</ul><p>No entiendo el sentido del verso como una persona: míralo tú antes de darlo por bueno, y di qué consigue el autor.</p>`, fuentes: F2 } : null;
  }

  // «Indique a qué categoría gramatical pertenece habitante, analice su estructura morfológica y señale…»: así lo piden los exámenes
  function deExamen(q, n) {
    if (!/categoria gramatical|clase de palabra|estructura morfologica|morfologicamente|analisis morfologico|(?:proceso|procedimiento)s? de formacion|morfemas|monemas/.test(n) || /sintactic|oracion|clase de (?:oracion|texto)/.test(n)) return null; const FU = /^(?:una?|la|el|las|los|sus?|que|cada|este|esta|estas|estos|siguientes?|palabras?|cada|texto|dos|tres|cuatro|ejemplos?|proceso|categoria|clase|castellano|espanol|lengua)$/, W = '([a-záéíóúüñ]{3,24})';
    let L = [...q.matchAll(/[«"“*]+([a-záéíóúüñ]{3,24})[»"”*]+/gi)].map(m => m[1]); if (!L.length) { const m = q.match(new RegExp(`(?:pertenecen?|(?:la|las|de|siguientes) palabras?:?|t[eé]rminos?:?|vocablos?:?) ((?:${W.slice(1, -1)}(?:, | y | e )?)+)`, 'i')); if (m) L = m[1].split(/, | y | e /).map(x => x.trim()).filter(x => x && !x.includes(' ')); } L = [...new Set(L.map(x => x.toLowerCase()))].filter(x => !FU.test(llano(x))).slice(0, 4); if (!L.length) return null;
    const A = L.map(w => analiza(w) || forma(w)).filter(Boolean); if (A.length < 2) return A[0] || null; return { h: A.map((a, i) => `<h4>${esc(L[i][0].toUpperCase() + L[i].slice(1))}</h4>${a.h}`).join(''), fuentes: A[0].fuentes };
  }

  function responde(q, n) {
    if (q.length < 400) { const f = gustar(q, n) || figura(q, n) || deExamen(q, n); if (f) return f; }
    if (q.length > 160 || /\b(?:latin|griego|frances|ingles|aleman|italiano|catalan|euskera|gallego|valenciano|quimic|sintactic|oracion|frase|texto|poema)\w*/.test(n)) return null; const s = q.replace(/[«»"“”¿?*.,;:!¡]/g, ' ').replace(/\s+/g, ' ').trim(), W = '([a-záéíóúüñ]{3,24})'; let m = null; const R = [
      `(?:an[aá]lisis|analiza(?:r)?|an[aá]liza(?:me)?) morfol[oó]gic(?:o|amente)(?: de| a)?(?: la| el| las| los)?(?: palabra| t[eé]rmino| siguiente palabra)?s? ${W}$`, `analiza(?:r|me)?(?: la palabra| morfol[oó]gicamente la palabra) ${W}(?: morfol[oó]gicamente)?$`, `(?:analiza|segmenta|separa|divide)(?:r)? ${W} (?:morfol[oó]gicamente|en morfemas|en monemas|por morfemas)$`, `(?:segmenta|separa|divide)(?:r|me)?(?: en morfemas| en monemas)?(?: la palabra)? ${W}$`, `(?:morfemas|monemas|estructura morfol[oó]gica|formaci[oó]n|proceso de formaci[oó]n|segmentaci[oó]n|lexema|ra[ií]z|prefijo|sufijo)s? de(?: la palabra)? ${W}$`, `(?:c[oó]mo se (?:forma|form[oó]|ha formado)|de qu[eé] tipo es|qu[eé] tipo de palabra es)(?: la palabra)? ${W}(?: seg[uú]n su formaci[oó]n)?$`, `(?:es |por qu[eé] )?(?:la palabra )?${W}(?: es)?(?: una palabra)? (?:derivada|compuesta|parasint[eé]tica|simple)(?: o (?:derivada|compuesta|parasint[eé]tica|simple))*$`, `${W}(?: ,)? (?:an[aá]lisis morfol[oó]gico|separa(?:la|r)? en morfemas|segmenta(?:la|r)?|analiza(?:la)? morfol[oó]gicamente|en morfemas|morfemas)$`, `(?:por qu[eé] )?es (?:derivada|compuesta|parasint[eé]tica)(?: la palabra)? ${W}$`];
    const FUERA = /^(?:una?|la|el|las|los|palabras?|esta|esa|que|como|cuando|para|sustantivos?|adjetivos?|verbos?|adverbios?|texto|oracion|lengua|morfologic[oa]|derivada|compuesta|parasintetica|simple|cuadrada|cubica|ecuacion|unitaria|numero|dos|tres|bien|rocas?|suelo|montanas?|estrellas?|planetas?)$/; for (const x of R) { const y = s.match(new RegExp(x, 'i')); if (y && !FUERA.test(llano(y[1]))) { m = y[1]; break; } } if (!m) return null; const a = analiza(m); if (a) return a; return /morfol|morfem|monem|segment|parasint|palabra/.test(n) ? forma(m) : null;
  }
  const API = { responde, analiza, forma, PAL, busca, junta }; if (typeof module !== 'undefined' && module.exports) module.exports = API; raiz.LENGUA = API;
})(typeof window !== 'undefined' ? window : globalThis);
