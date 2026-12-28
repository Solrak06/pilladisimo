/* Análisis morfológico de una palabra para el asistente: sus piezas, su categoría y cómo se formó.
   LENGUA.responde(q, n, H) devuelve { h, fuentes, esc } o null. Las palabras de PAL están analizadas a mano; con ellas salen también sus plurales, sus femeninos y sus adverbios en -mente. De las demás solo se dice lo que se ve por la forma, y se avisa.
   Una palabra por línea: piezas | categoría y proceso | de dónde sale | lo que no existe (solo en las parasintéticas) o una nota
     piezas      des< prefijo · fortun raíz · ad> sufijo · ec~ interfijo · o/ género · s+ número · ar= desinencia de infinitivo
     categoría   n nombre · a adjetivo · v verbo · d adverbio
     proceso     D derivación · P parasíntesis · C composición · Q composición y sufijo a la vez · S sigla · R acrónimo · A acortamiento
   También mide versos y separa en sílabas («mide el verso «…»»), dice por qué lleva tilde una palabra y si tiene diptongo o hiato, el sujeto de «me gustan las manzanas» y la figura de los versos que salen en los libros de texto. Pruebas: pruebas/lengua.mjs */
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
    let z = w.toLowerCase(), L = [], b = z; const pl = /[aeiouáéó]s$|(?:[lnrdz]|ion)es$/.test(z) && z.length > 5; if (/mente$/.test(z) && z.length > 8) { L.push('*-mente*: sufijo que forma adverbios sobre un adjetivo en femenino'); b = z.slice(0, -5); } else { const s0 = pl ? z.replace(/(?<=[lnrdz])(?<!b[l])es$|s$/, '') : z, s = FI.find(x => llano(s0).endsWith(llano(x)) && s0.length - x.length > 2); if (pl) L.push(`*-${/[lnrdz]es$/.test(z) && !/bles$/.test(z) && !/[aeiou]s$/.test(z.slice(0, -2)) ? 'es' : 's'}*: morfema flexivo de número, plural`); if (s) { L.unshift(`*-${s}*: ${SUF[s] ? `sufijo. ${SUF[s][0].toUpperCase() + SUF[s].slice(1)}` : 'sufijo. Quien lo hace'}`); b = s0.slice(0, s0.length - s.length); } else b = s0; } const p = IN.find(x => b.startsWith(x) && b.length - x.length > 3); if (p) L.unshift(`*${p}-*: puede ser un prefijo. ${PRE[p][0].toUpperCase() + PRE[p].slice(1)}`); if (!L.length) return { h: `<p>No tengo <i>${esc(w)}</i> analizada, y por su forma no veo un prefijo ni un sufijo claros: puede ser una palabra simple.</p><ol><li>Búscale la familia: lo que se repite es la raíz.</li><li>Quita el género y el número, si los lleva: son morfemas flexivos.</li><li>Si dentro hay dos palabras que conoces, es compuesta.</li></ol>`, fuentes: F };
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

  /* ---------- la oración: qué hace un pronombre, de qué tipo es y qué clase de palabra ---------- */
  const FO = { sin: { t: 'Lengua: verbo, sujeto y complementos', u: '#/m/lengua/sintaxis' }, com: { t: 'Lengua: los complementos', u: '#/m/lengua/complementos' }, cpt: { t: 'Lengua: la oración compuesta', u: '#/m/lengua/compuesta' }, rel: { t: 'Lengua: las relativas', u: '#/m/lengua/relativas' }, mor: { t: 'Lengua: clases de palabras', u: '#/m/lengua/morfologia' }, se: { t: 'Lengua: los valores del «se»', u: '#/m/lengua/gramaticalidad' } };
  const limpiaO = s => s.replace(/[«»"“”*]/g, '').replace(/\s+/g, ' ').replace(/^[\s,.;:]+|[\s,;:.]+$/g, '').trim(), pal_ = s => s.toLowerCase().replace(/[^a-záéíóúüñ ]/g, ' ').split(/\s+/).filter(Boolean), DET = /^(?:el|la|los|las|un|una|unos|unas|mi|mis|tu|tus|su|sus|este|esta|estos|estas|ese|esa|esos|esas|aquel|aquella|aquellos|aquellas|nuestro|nuestra|nuestros|nuestras|todo|toda|todos|todas|cada|algún|alguna|ningún|ninguna|muchos|muchas|pocos|pocas|varios|varias|otro|otra|otros|otras|dos|tres|cuatro|al|del)$/, COPU = /^(?:es|son|era|eran|fue|fueron|soy|eres|somos|será|serán|está|están|estaba|estaban|estoy|parece|parecen|parecía|parecían)$/;
  // «qué valor tiene el «se» en…»: se mira lo que hay detrás, lo que hay delante y qué verbo es; si no está claro, null y salen las pruebas
  const SE = {
    obl: /^(?:arrep(?:ent|ient|int)|quej|atrev|suicid|jact|dign|abst(?:en|ien|uv)|fug|percat|adueñ|apoder|abalanz|acatarr|desmay|inmiscu|obstin|esf(?:orz|uerz)|rebel|antoj|ensimism|desviv|arrodill|resfri|equivoc)/,
    med: /^(?:v[ao]n?$|fue(?:ron)?$|iban?$|irán?$|ido$|ir$|yendo$|vaya|marchó|marcha|marchar|ca[eíy]|m(?:ue|o|u)r[ei]|muert|d(?:ue|o|u)rm|qued|r[ií]e|rei|entera|enteró|alegr|enfad|asust|aburr|preocup|emocion|reun|lesion|gradu|enamor|mov|muev|cans)/,
    per: /^(?:levant|ac(?:ue|o)st|desp(?:ie|e)rt|s(?:ie|e)nt|ac(?:ue|o)rd|olvid|parec|convi?[ei]rt|enc(?:ue|o)ntr|llam|ca[ns]s|mud|traslad|perd|pierd)/,
    ref: /^(?:pein|lav|duch|afeit|v[ie]st|mir|maquill|sec|bañ|cepill|pint|p[ou][ns]|pues|quit|depil|perfum|calz|abroch|rasc|tap|limpi|cort|v[eio]|hir)/,
    int: /^(?:compr|h[ai][czg]|hech|prepar|constru|pag|reserv|guard|pid|ped)/,
    dat: /^(?:com[ei]|beb|le[eyí]|fum|tom|gast|trag|aprend|sab|estudi|cre[eyí])/,
    rec: /^(?:escrib|qu[ie]+[rs]|abraz|bes|salud|pele|habl|ayud|v[ei]|conoc|odi|am[aó]|insult|cart|mand|d[aei]|mir|respet|ent(?:ie|e)nd|llev|tute|cas|cuent|cont|critic|sonr)/,
    cam: /^(?:romp|roto|abr|abier|c(?:ie|e)rr|apag|hund|derr[ie]t|quem|estrope|sec|raj|descong|enfr|encend|enciend)/,
    imp: /^(?:v[ií]v|habl|lleg|trabaj|est[aá]|d(?:ue|u|o)rm|p(?:ie|e)ns|confi|convers|disfrut|trat|sal|entr|viaj|camin|cen|com[eí]|beb|fum|estudi|j(?:ue|u)g|bail|cant|respir|aprend|insist|discut|cuid|carec|corr|vien|volv|vuelv|sub|baj|descans|proced|prescind)/,
    pas: /^(?:vend|public|aprob|aprueb|constru|alquil|necesit|busc|fabric|celebr|inaugur|estren|cultiv|escrib|escrit|h[ai][czg]|hech|cancel|pag|utiliz|us[aó]|observ|produc|produj|firm|escuch|o[iy]|sirv|serv|repart|entreg|describ|explic|recog|vot|elig|cuent|cont|rod|grab|edit|redact|prohib|permit|acept|conoc|propon|propus|plant|repar|resolv|resuelv|traduc|traduj|descubr|recib|exig|convoc|suspend|retras|aplaz|invent|emple|aplic|estudi|le[eyí])/,
    gente: /^(?:él|ellas?|ellos|ustedes|usted|nadie|alguien|todos|todas|ambos|ambas|quien|gente|pareja|(?:niñ|chic|herman|amig|alumn|vecin|abuel|novi|hij|prim|tí|sobrin|niet|espos|ministr|gat|perr|muchach|médic|abogad|soldad|obrer|protagonist)[oa]s?|(?:hombre|padre|madre|cantante|estudiante|cliente|turista|futbolista|periodista|artista|deportista|soldado|presidente|bebé)s?|(?:mujer|profesor|profesora|jugador|jugadora|escritor|escritora|actor|señor|señora|conductor|conductora|trabajador|trabajadora|lector|lectora|autor|autora|entrenador|pintor|joven|rey|juez)(?:es|s)?|jóvenes|actriz|actrices|reina|reinas)$/,
    no: /^(?:no|ya|nunca|siempre|también|tampoco|aquí|allí|ahí|ahora|hoy|ayer|mañana|así|entonces|luego|después|antes|bien|mal|que|si|cuando|como|donde|y|pero|aún|todavía|casi|solo|sólo|jamás|quizá|quizás)$/,
    prep: /^(?:a|al|de|del|en|con|por|para|sobre|sin|hasta|desde|entre|hacia|contra|según|durante|tras|ante|bajo)$/,
    adv: /^(?:bien|mal|mejor|peor|muy|aquí|allí|ahí|hoy|ayer|siempre|tan|así|tarde|pronto|nunca|también|fuera|dentro|lejos|cerca|ya|despacio|\p{L}+mente)$/u
  };
  function valorSe(q, n) { const D = {}, a = valorSe_(q, n, D); return a || (D.s ? atono(`qué función hace «se» en «${D.s}»`, 'que funcion hace se en') : null); }
  function valorSe_(q, n, D) {
    const pide = /\b(?:valor|valores|tipo|clase|uso|funcion|marca)\b.{0,34}\bse\b|\bque se (?:es|hay|tenemos)\b|\bse (?:impersonal|reflexivo|reciproco) o\b/.test(n), an = /^(?:an[aá]li(?:za|zar|zame|ce)|an[aá]lisis(?: sint[aá]ctico)?(?: de)?)(?: sint[aá]cticamente)?\s*:?\s*[«"“]?(se \p{L}.+)$/iu; let s = null, m = q.match(an); if (m && m[1].split(' ').length < 11) s = m[1]; if (!s && !pide) return null;
    if (!s) { const ok = x => x && /(?:^|[\s¿¡])se\s+\p{L}/iu.test(x) && x.trim().split(/\s+/).length > 1; const L = [...q.matchAll(/[«"“]([^»"”]{4,})[»"”]/g)].map(x => x[1]).filter(ok); s = L[0] || null; if (!s) for (const r of [/\bse (?:de|en) (.{4,80}?) (?:es|son) (?:una? )?(?:impersonal|pasiva|reflexiv|rec[ií]proc)/i, /:\s*(.{5,140})$/, /^en(?:(?: la| esta)?(?: siguiente)?(?: oraci[oó]n| frase))?:? (.{5,120}?),? (?:de )?(?:qu[eé]|cu[aá]l)(?: es el)? (?:tipo|valor|clase|funci[oó]n)/i, /\bse\b[»"”*]?(?: que (?:hay|aparece|sale))?(?: es| hay| tiene| aparece| tenemos| hace)?,?(?: en| de)(?:(?: la| el| esta| este)?(?: siguiente)?(?: oraci[oó]n| frase| ejemplo))?:? (.{5,140})$/i, /\bse (?:es|hay|tenemos) (.{5,140})$/i, /\bse (?:en )?(.{0,40}\bse .{3,100})$/i]) { const y = q.match(r); if (y && ok(y[1].replace(/[?¿!¡]/g, ''))) { s = y[1]; break; } } if (!s) return null; }
    s = limpiaO(s.replace(/[?¿!¡]/g, '')); const orig = s.split(/\s+/), W = pal_(s), i = W.indexOf('se'); if (i < 0 || W.length < 2) return null; if (/^(?:es|son|impersonal|pasiva|reflexivo|reciproco|recíproco)$/.test(W[i + 1])) return null; D.s = s;
    const fr = `«${esc(s)}»`, R = (que, L, pie) => ({ h: `<p>En ${fr}, <b>se</b> ${que}.</p><ul>${L.filter(Boolean).map(x => `<li>${x}</li>`).join('')}</ul>${pie ? `<p>${pie}</p>` : ''}`, fuentes: [FO.se, FO.com] });
    let j = i + 1, le = ''; if (/^l[oa]s?$/.test(W[j])) return R('vale por <b>«le»</b>: es <b>complemento indirecto</b>', ['No se puede decir «le ' + W[j] + '», así que <i>le</i> pasa a <i>se</i>', `<i>${W[j]}</i> es el complemento directo`, 'La prueba: si quitas <i>' + W[j] + '</i> y pones la cosa, vuelve el <i>le</i>: «le di el libro»']);
    if (/^(?:me|te|nos|os|les?)$/.test(W[j])) le = W[j++]; const v1 = W[j]; if (!v1) return null; let k = j; const sal = () => { while (/^(?:a|que|de)$/.test(W[k + 1] || '') && /r$/.test(W[k + 2] || '')) k++; }; if (/^(?:ha|han|había|habían|habrá|habrán|haya|hayan|habría|habrían)$/.test(v1)) { if (/(?:[aií]d|t|ch|s)o$/.test(W[k + 1] || '')) k++; } else if (/^(?:está|están|estaba|estaban|sigue|siguen|estuvo)$/.test(v1) && /ndo$/.test(W[k + 1] || '')) k++; else if (/^(?:pued|podí|podr|deb|suel|solí|va$|van$|iban?$|tien|tení|quier|empez|empiez|v[ou]elv|acab)/.test(v1)) { sal(); if (/r$/.test(W[k + 1] || '')) k++; }
    const v = W[k], pl = /n$/.test(v1), tras = W.slice(k + 1), t0 = tras[0] || '', antes = W.slice(0, i).filter(x => !SE.no.test(x)), y = antes.includes('y') || W.slice(0, i).includes('y'), nuc = antes.filter(x => !DET.test(x) && !SE.prep.test(x)), prepA = SE.prep.test(antes[0] || ''), hayS = antes.length > 0 && !prepA, nom = nuc[0] || '', gente = hayS && (SE.gente.test(nom) || (!DET.test(antes[0]) && nuc.length <= 3 && !/^(?:esto|eso|todo|algo|nada)$/.test(nom))), gn = (DET.test(t0) && !/^(?:al|del)$/.test(t0)) || (t0 && !SE.prep.test(t0) && !SE.adv.test(t0) && !/^(?:que|si|mucho|poco|más|menos|bastante|demasiado|cómo|dónde|cuándo|y|o|pero|porque|ndo)$/.test(t0)), verbo = W.slice(j, k + 1).join(' '), pers = W.slice(0, i).join(' ');
    const sn = gn ? tras.slice(0, Math.max(1, (x => (x < 0 ? Math.min(3, tras.length) : x))(tras.findIndex((x, z) => z > 0 && (SE.prep.test(x) || SE.adv.test(x) || /^(?:que|y|cuando|si)$/.test(x)))))) : [], plu = sn.length && (/^(?:los|las|unos|unas|mis|tus|sus|est[oa]s|es[oa]s|aquell[oa]s|vari[oa]s|much[oa]s|poc[oa]s|otr[oa]s|dos|tres|cuatro)$/.test(sn[0]) || (!DET.test(sn[0]) && /[^aeiouáéíóú]?[aeiou]s$/.test(sn[0]) && !/^(?:lunes|martes|crisis|virus)$/.test(sn[0]))), S_ = sn.length ? `<i>${esc(sn.join(' '))}</i>` : '', nota = le ? `<i>${le}</i> es complemento indirecto: a quién le toca` : '';
    if (SE.obl.test(v)) return R('es <b>parte del verbo</b>: no tiene función propia', [`El verbo no existe sin él, o cambia: no se dice «${esc(v)}» a secas con ese sentido`, 'Va con la persona: <i>me, te, se, nos, os</i>', nota]);
    if (SE.med.test(v) && !(SE.imp.test(v) && !hayS && !gn) && !/^(?:va|van|iban?)$/.test(v)) return R('es <b>parte del verbo</b>: no tiene función propia', [`Nadie le hace nada a nadie: al sujeto le pasa algo${gn && !hayS ? `. El sujeto es ${S_}, aunque vaya detrás` : ''}`, 'Va con la persona, <i>me, te, se</i>, y el verbo puede existir sin él con otro matiz: <i>dormir</i> y <i>dormirse</i>, <i>ir</i> e <i>irse</i>', nota], 'También lo verás como «se» de verbo pronominal o de valor medio.');
    if (/^(?:va|van|iban?)$/.test(v) && hayS) return R('es <b>parte del verbo</b> <i>irse</i>: no tiene función propia', ['Va con la persona: <i>me voy, te vas, se va</i>', 'Sin él cambia un poco: <i>ir</i> mira al destino; <i>irse</i>, a dejar el sitio']);
    if (gente) {
      if (pl && (y || /^(?:ellos|ellas|ambos|ambas)$/.test(nom) || /s$/.test(nom)) && SE.rec.test(v) && !(SE.ref.test(v) && !y)) return R('es <b>recíproco</b>', [`Puedes añadir «el uno al otro»: <i>${esc(pers)} se ${esc(verbo)} el uno al otro</i>`, gn ? `Ya hay un complemento directo, ${S_}: <i>se</i> es <b>complemento indirecto</b>` : /^(?:escrib|habl|cart|cuent|cont|sonr|pele)/.test(v) ? 'Lo escrito o lo dicho sería el directo: <i>se</i> es <b>complemento indirecto</b>' : 'No hay otro directo: <i>se</i> es <b>complemento directo</b>']);
      if (SE.per.test(v)) return R('es <b>parte del verbo</b>: no tiene función propia', ['Va con la persona, <i>me, te, se</i>, y nadie se hace la acción a sí mismo como si fuera otro', nota], /^(?:levant|ac|desp|sent|sient)/.test(v) && !/^ac(?:ue|o)rd/.test(v) ? 'Con <i>levantarse, acostarse</i> o <i>sentarse</i> algunos libros lo dan por reflexivo: sigue el criterio de tu profesor.' : '');
      if (SE.ref.test(v)) return R('es <b>reflexivo</b>', ['Puedes añadir «a sí mismo»: quien hace la acción la recibe', gn ? `Ya hay un complemento directo, ${S_}: <i>se</i> es <b>complemento indirecto</b>` : 'No hay otro directo: <i>se</i> es <b>complemento directo</b>']);
      if (gn && SE.int.test(v)) return R('es <b>reflexivo</b> y hace de <b>complemento indirecto</b>', ['La acción es para quien la hace: «para sí mismo»', `El directo es ${S_}`], 'Si alguien lo hizo por encargo suyo, como en «se cortó el pelo en la peluquería», la función es la misma.');
      if (gn && SE.dat.test(v)) return R('solo da <b>énfasis</b>: es un dativo que se puede quitar', [`Sin él dice casi lo mismo: <i>${esc([pers, W.slice(j).join(' ')].join(' '))}</i>`, `El directo es ${S_}`, 'Señala que la acción se hace entera o con ganas'], 'Lo verás como dativo de interés, ético o expletivo.');
      return null;
    }
    if (hayS) return SE.cam.test(v) ? R('es marca de <b>voz media</b>, si a la cosa le pasa sola, o de <b>pasiva refleja</b>, si alguien lo hace', [`El sujeto es <i>${esc(pers)}</i>`, 'No tiene función sintáctica']) : SE.pas.test(v) && DET.test(antes[0]) ? R('es marca de <b>pasiva refleja</b>: no tiene función', [`El sujeto es <i>${esc(pers)}</i>, que recibe la acción y no la hace`, 'El verbo concuerda con él: cámbialo de número y verás cambiar el verbo']) : null;
    if (t0 === 'que' || t0 === 'si') return R('es marca de <b>pasiva refleja</b>: no tiene función', ['El sujeto es toda la subordinada: cámbiala por <i>eso</i>, «se dice eso»', 'Por eso el verbo va en singular'], 'Algunos libros la dan por impersonal. Lo que decide es si cuentas la subordinada como sujeto.');
    if (gn && SE.cam.test(v)) return R('es marca de <b>voz media</b>, si a la cosa le pasa sola, o de <b>pasiva refleja</b>, si alguien lo hace', [`El sujeto es ${S_}, aunque vaya detrás`, 'No tiene función sintáctica', nota]);
    if (gn && pl) return R('es marca de <b>pasiva refleja</b>: no tiene función', [`El sujeto es ${S_}, y el verbo concuerda con él`, 'La prueba: ponlo en singular y el verbo cambia', nota]);
    if (gn && !pl && sn.length === 1 && /[aeií]r$/.test(t0)) return R('es marca de <b>pasiva refleja</b>: no tiene función', [`El sujeto es el infinitivo, ${S_}: cámbialo por <i>eso</i>`, 'Por eso el verbo va en singular'], 'Algunos libros la dan por impersonal, porque no cuentan el infinitivo como sujeto.');
    if (gn && !pl && /^(?:horas?|minutos?|días?|semanas?|mes(?:es)?|años?|kilómetros?|metros?|euros?)$/.test(sn[sn.length - 1])) return R('es marca de <b>impersonal</b>: no tiene función', ['No hay sujeto, y el verbo va siempre en singular', `${S_} dice cuánto: no concuerda con el verbo`]);
    if (gn && !plu) return R('es marca de <b>pasiva refleja</b>: no tiene función', [`El sujeto es ${S_}, que recibe la acción`, `La prueba: ponlo en plural y el verbo tiene que cambiar. «Se vende piso», «se vend<b>en</b> pisos»`, nota]);
    if (gn && plu) return R('es marca de <b>impersonal</b>: no tiene función', [`El verbo va en singular y ${S_} está en plural: no concuerdan, así que no es el sujeto`, `Lo recomendado es que concuerden, como pasiva refleja: «se venden pisos», y no «se vende pisos»`]);
    if (!pl && /^al?$/.test(t0)) return R('es marca de <b>impersonal</b>: no tiene función', [`No hay sujeto: «${esc(tras.slice(0, 4).join(' '))}» lleva <i>a</i> delante, y un sujeto nunca la lleva`, 'El verbo va siempre en singular: cambia el resto a plural y no se mueve', nota]);
    if (!pl && SE.imp.test(v) && (!t0 || SE.prep.test(t0) || SE.adv.test(t0) || (/^(?:mucho|poco|más|menos|bastante|demasiado)$/.test(t0) && (!tras[1] || SE.prep.test(tras[1]) || SE.adv.test(tras[1]))))) return R('es marca de <b>impersonal</b>: no tiene función', ['El verbo va en singular y no hay sujeto', 'La prueba: no hay ningún nombre que, puesto en plural, haga cambiar el verbo', 'Quiere decir «uno» o «la gente»']);
    return null;
  }
  // «qué función hace «le» en «le di un libro a María»»
  function atono(q, n) {
    if (!/funcion|sintactic|que es|complemento/.test(n)) return null; const m = q.match(/(?:funci[oó]n(?: sint[aá]ctica)?(?: que)? (?:hace|tiene|cumple|desempe[ñn]a|realiza|es|de)|qu[eé] es|qu[eé] complemento es)(?: el| la)?(?: pronombre| palabra| part[ií]cula)?\s*[«"“*]?(me|te|se|lo|la|los|las|le|les|nos|os)[»"”*]?\s*,?\s*en(?: la| esta| el| este)?(?: oraci[oó]n| frase| ejemplo| texto| siguiente oraci[oó]n)?\s*:?\s*(.{5,140})$/i); if (!m) return null;
    const c = m[1].toLowerCase(), s = limpiaO(m[2].replace(/[?!¿¡]+$/, '')), W = pal_(s), i = W.indexOf(c); if (i < 0 || W.length < 2) return null; const v = W[i + 1] || '', fr = `«${esc(s)}»`, R = (h, ...f) => ({ h, fuentes: f }), tras = W.slice(i + 2), aP = s.match(/(?:^|\s)(a(?:l)? (?:(?:mi|tu|su|la|el|los|las|mis|tus|sus|un|una|nuestr[oa]s?) )?[\p{L}]+)(?=$|[\s,.])/iu), persona = aP && !/^a (?:las?|los) (?:\d|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)/i.test(aP[1]) ? aP[1] : '', cd = DET.test(tras[0] || '') && !/^(?:al|del)$/.test(tras[0]);
    if (/^(?:la|los|las)$/.test(c) && !/^(?:le|les|lo|la|los|las|he|has|ha|hemos|han|había|vi|di|doy)$/.test(v) && i < W.length - 1 && (analiza(v) || {}).a && analiza(v).a.k === 'n') return R(`<p>En ${fr}, <b>${c}</b> es un <b>artículo</b>, no un pronombre: va delante del nombre <i>${esc(v)}</i> y forma grupo con él.</p>`, FO.mor);
    if (/^les?$/.test(c)) return R(`<p>En ${fr}, <b>${c}</b> es <b>complemento indirecto</b>.</p><ul><li><i>Le</i> y <i>les</i> son la forma del indirecto. Dice a quién le llega la acción${persona ? `: ${esc(persona)}` : ''}</li>${persona ? `<li>«${esc(persona)}» es el mismo complemento, dicho dos veces: el español lo repite a menudo</li>` : ''}${cd ? '<li>El directo es otro: lo que puedes cambiar por <i>lo, la, los, las</i></li>' : ''}</ul><p>Cuidado con el <b>leísmo</b>: en «a Juan le vi ayer», <i>le</i> hace de directo, porque se ve <i>a alguien</i>. Con una persona masculina y en singular se admite.</p>`, FO.com);
    if (c === 'lo' && COPU.test(v)) return R(`<p>En ${fr}, <b>lo</b> es el <b>atributo</b>.</p><ul><li>El verbo es copulativo: <i>${esc(v)}</i></li><li>Vale por una cualidad: «¿Es alta? Lo es». No cambia de género ni de número</li></ul>`, FO.com);
    if (/^l[oa]s?$/.test(c)) return R(`<p>En ${fr}, <b>${c}</b> es <b>complemento directo</b>.</p><ul><li><i>Lo, la, los</i> y <i>las</i> son la forma del directo: están en lugar de la cosa o la persona de la que se habla</li><li>La prueba: pasa la frase a pasiva. Lo que era <i>${c}</i> se convierte en sujeto</li></ul>`, FO.com);
    if (c === 'se' && /^l[oa]s?$/.test(v)) return R(`<p>En ${fr}, <b>se</b> es <b>complemento indirecto</b>: está en lugar de <i>le</i> o <i>les</i>.</p><ul><li>No se puede decir «le ${v}», así que <i>le</i> pasa a <i>se</i></li><li><i>${v}</i> es el complemento directo</li></ul>`, FO.com, FO.se);
    if (c === 'se') { const pl = /(?:n)$/.test(v), sg = !pl, suj = tras.length && DET.test(tras[0]) || (tras[0] && /s$/.test(tras[0]) && pl); return R(`<p>Depende de qué <i>se</i> sea. En ${fr} haz estas pruebas, por orden:</p><ol><li>¿Alguien se lo hace <b>a sí mismo</b>? Es <b>reflexivo</b>: directo si no hay otro («se lava») e indirecto si lo hay («se lava las manos»).</li><li>¿Se lo hacen <b>el uno al otro</b>? Es <b>recíproco</b>.</li><li>¿El verbo concuerda con una cosa, y vale «es» o «son» + participio? Es marca de <b>pasiva refleja</b>, sin función: «Se venden pisos».${suj && pl ? ` Aquí el verbo va en plural, <i>${esc(v)}</i>: mira si concuerda con lo que sigue.` : ''}</li><li>¿No hay sujeto y el verbo va en singular? Es marca de <b>impersonal</b>, sin función: «Se vive bien».${sg && !suj ? ' Mira si aquí falta el sujeto.' : ''}</li><li>¿El verbo no existe sin él, como <i>quejarse</i>? Es parte del verbo.</li></ol>`, FO.se); }
    const yo = { me: /o$|oy$|é$/, te: /s$/, nos: /mos$/, os: /is$/ }[c]; if (yo && yo.test(v) && !(c === 'me' && /^(?:vio|dio|rio|(?:\p{L}*)(?:hizo|dijo|puso|quiso|trajo|vino|supo|pudo|tuvo|anduvo|cupo|dujo))$/u.test(v)) && !(c === 'te' && /mos$/.test(v))) return R(`<p>En ${fr}, <b>${c}</b> es la misma persona que hace la acción: es <b>reflexivo</b>, o parte de un verbo que lo lleva siempre.${cd ? ` Si es reflexivo, aquí hace de <b>indirecto</b>: el directo es <i>${esc(tras.slice(0, 2).join(' '))}</i>.` : ''}</p><ul><li>Reflexivo: «me lavo», me lavo <i>a mí</i>. Es directo si no hay otro directo, e indirecto si lo hay: «me lavo <i>las manos</i>»</li><li>Parte del verbo: «me arrepiento», «me voy». No tiene función propia</li></ul>`, FO.com);
    const otro = cd || W.slice(i + 1).some((x, j) => j === 0 && /^l[oa]s?$/.test(x)); return R(`<p>En ${fr}, <b>${c}</b> es ${otro ? '<b>complemento indirecto</b>, porque ya hay otro que es el directo' : '<b>directo o indirecto</b>, según el verbo'}.</p><p>La prueba es cambiar de persona, a <i>él</i> o <i>ella</i>:</p><ul><li>Si dices <i>lo</i> o <i>la</i>, es <b>directo</b>: «me vio» → «lo vio»</li><li>Si dices <i>le</i>, es <b>indirecto</b>: «me dio un libro» → «le dio un libro»</li></ul>`, FO.com);
  }
  // los nexos, con el tipo de oración que abren
  const NEX = [[/\b(para que|a fin de que|con el fin de que)\b/, 'subordinada adverbial <b>final</b>', 'dice para qué'], [/\b(ya que|puesto que|dado que|porque)\b/, 'subordinada adverbial <b>causal</b>', 'dice por qué'], [/\b(a pesar de que|por más que|por mucho que|si bien|aun cuando|aunque)\b/, 'subordinada adverbial <b>concesiva</b>', 'pone una pega que no impide lo otro'], [/\b(siempre que|a no ser que|a menos que|con tal de que|en caso de que)\b/, 'subordinada adverbial <b>condicional</b>', 'pone una condición'], [/\b(antes de que|después de que|en cuanto|mientras|tan pronto como|desde que|hasta que|cuando)\b/, 'subordinada adverbial <b>temporal</b>', 'dice cuándo'], [/\b(tan|tanto|tanta|tantos|tantas|tal)\b.+\bque\b/, 'subordinada <b>consecutiva</b>', 'dice a qué lleva tanta intensidad: «tan… que»'], [/\b(más|menos|mejor|peor|mayor|menor)\b.+\bque\b/, 'subordinada <b>comparativa</b>', 'compara: «más… que»'], [/\b(así que|de modo que|de manera que|por lo tanto|por tanto|por consiguiente|conque|luego)\b/, '<b>consecutiva</b> o ilativa', 'dice la consecuencia'], [/\b(pero|sino que|sino|sin embargo|mas)\b/, 'coordinada <b>adversativa</b>', 'opone dos ideas'], [/\b(es decir|o sea|esto es)\b/, 'coordinada <b>explicativa</b>', 'dice lo mismo de otra manera'], [/\b(donde|adonde)\b/, 'subordinada <b>de lugar</b>, o adjetiva si delante hay un nombre de sitio', 'dice dónde']];
  const DECIR = /^(?:di[cj]\p{L}*|cre[eoí]\p{L}*|piens\p{L}*|pens\p{L}*|quier\p{L}*|quis\p{L}*|quer\p{L}*|esper\p{L}*|sab\p{L}*|sé|sup\p{L}*|dese\p{L}*|opin\p{L}*|consider\p{L}*|afirm\p{L}*|asegur\p{L}*|not\p{L}*|vi\p{L}*|ve[osn]?|pid\p{L}*|recuerd\p{L}*|tem\p{L}*|necesit\p{L}*|parece\p{L}*|gusta|gustaría|encanta|molesta|importa|preocupa|sorprende|alegra|prefier\p{L}*|cont\p{L}*|explic\p{L}*|reconoc\p{L}*|descubr\p{L}*|sient\p{L}*|oí\p{L}*)$/iu;
  function nexos(s) {
    const z = s.toLowerCase(), L = [], W = pal_(s), hay = (r, a, b) => L.push([r, a, b]); for (const [r, t, d] of NEX) { const m = z.match(r); if (m) hay(m[1] && /^(?:tan|tant|tal$|más|menos|mejor|peor|mayor|menor)/.test(m[1]) ? `${m[1]}… que` : m[1], t, d); }
    const usado = /\b(?:para que|a fin de que|con el fin de que|ya que|puesto que|dado que|a pesar de que|por más que|por mucho que|siempre que|a no ser que|a menos que|con tal de que|en caso de que|antes de que|después de que|desde que|hasta que|así que|de modo que|de manera que|sino que)\b/, com = L.some(x => /… que/.test(x[0])); if (!usado.test(z) && !com) { const i = W.indexOf('que'); if (i > 0) { const a = W[i - 1], b = W[i - 2] || ''; if (DECIR.test(a) || /^(?:de|a|en|con)$/.test(a) && DECIR.test(b) || /^(?:es|está|era|fue|sea|será)$/.test(b) && !DET.test(a)) hay('que', 'subordinada <b>sustantiva</b>', 'se cambia por <i>eso</i>. Va detrás de un verbo o de un adjetivo como <i>claro</i> o <i>posible</i>'); else if (DET.test(b) || (analiza(a) || { a: {} }).a.k === 'n') hay('que', 'subordinada <b>adjetiva</b> o de relativo', `cuenta algo de <i>${esc(a)}</i>, su antecedente. El <i>que</i> se cambia por <i>el cual</i> o <i>la cual</i>`); else if (/^(?:el|la|los|las|lo)$/.test(a)) hay(`${a} que`, 'subordinada <b>de relativo sin antecedente</b>, o sustantivada', 'vale por una persona o una cosa: «los que vienen»'); else hay('que', 'subordinada <b>sustantiva o adjetiva</b>', 'si se cambia por <i>eso</i>, sustantiva; si por <i>el cual</i>, adjetiva'); } }
    if (W.includes('si') && !/\bsi bien\b/.test(z)) { const i = W.indexOf('si'); if (i && /^(?:sé|sabe|sabes|saber|pregunt\p{L}*|dime|ignor\p{L}*)$/u.test(W[i - 1])) hay('si', 'subordinada <b>sustantiva</b>, interrogativa indirecta', 'pregunta sin signos de interrogación'); else hay('si', 'subordinada adverbial <b>condicional</b>', 'pone una condición'); } if (W[0] === 'como') hay('como', 'subordinada adverbial <b>causal</b>', 'al principio, <i>como</i> vale por <i>porque</i>'); if (W.includes('quien') || W.includes('quienes')) hay('quien', 'subordinada <b>de relativo</b>', 'sin antecedente, vale por un nombre: «quien estudia, aprueba»'); if (/\b(cuy[oa]s?)\b/.test(z)) hay(z.match(/\b(cuy[oa]s?)\b/)[1], 'subordinada <b>adjetiva</b>', 'relativo posesivo');
    return L;
  }
  const IMP = /^(?:(?:por favor,? )?(?:ven|haz|pon|sal|di|ten|ve|cierra|abre|calla|escucha|mira|dime|dame|hazme|ponte|siéntate|levántate|estudia|come|corre|espera|trae|lee|escribe|venid|haced|poned|salid|decid|id|cerrad|abrid|callad|escuchad|mirad|cállate|callaos|vete|déjame|ayúdame)(?:\s|$)|no (?:\p{L}+(?:es|as)|te \p{L}+(?:es|as))(?:\s|$))/iu;
  function actitud(s, z) {
    if (/[¿?]/.test(s)) return ['interrogativa directa', /^[¿\s]*(?:y |pero )?(?:a |de |con |en |por |para |desde )?(?:qué|quién|quiénes|cuál|cuáles|cómo|cuándo|cuánto|cuánta|cuántos|cuántas|dónde|adónde)/i.test(s) ? '<b>parcial</b>: pregunta por un dato, con <i>qué, quién, cuándo…</i>' : '<b>total</b>: se contesta con sí o no']; if (/^(?:ojalá|que (?:te|os|se|le|les|tengas?|tengáis|cumplas|descanses|duermas|aproveche|gane|sea|viva)\b|así (?:te|se|reviente))/i.test(z)) return ['desiderativa', 'expresa un deseo, con <i>ojalá</i> o <i>que</i> y el verbo en subjuntivo']; if (/^(?:quizás?|tal vez|acaso|a lo mejor|probablemente|posiblemente|seguramente|igual )/i.test(z) || /\bdebe[ns]? de \p{L}+r\b/u.test(z)) return ['dubitativa', 'expresa duda, con <i>quizá, tal vez, a lo mejor</i>']; if (IMP.test(z)) return ['exhortativa o imperativa', 'da una orden, un consejo o un ruego']; if (/[¡!]/.test(s)) return ['exclamativa', 'expresa una emoción, y la marca la entonación'];
    return /\b(?:no|nunca|jamás|nadie|nada|tampoco|ningun[oa]?|ningún)\b/.test(z) ? ['enunciativa negativa', 'niega algo'] : ['enunciativa afirmativa', 'cuenta algo como un hecho'];
  }
  function tipoDe(q, n) {
    // «analiza dijo que vendría»: lo que sigue es una frase, con su nexo
    { const x = q.match(/^an[aá]li(?:za|zar|zame|ce)\s*:?\s+((?!(?:el|la|los|las|un|una|unos|unas|si|c[oó]mo|qu[eé]|por|este|esta|sint[aá]ctica\p{L}*|morfol[oó]gica\p{L}*)\s)[\p{L}, ]{8,160})$/iu); if (x && /\s(?:que|porque|cuando|aunque|si|mientras|para que|donde)\s/i.test(x[1])) q = `analiza la oración ${x[1]}`; }
    const m = q.match(/(?:qu[eé] (?:tipo|clase) de (?:oraci[oó]n|frase|subordinada|coordinada|proposici[oó]n)(?: subordinada| compuesta)? (?:es|hay en|aparece en|tenemos en)|clasifi(?:ca|que|car) (?:la|esta)(?: siguiente)? (?:oraci[oó]n|frase|subordinada)(?: compuesta)?|modalidad (?:oracional )?(?:de|tiene))(?: la| esta)?(?: siguiente)?(?: oraci[oó]n| frase)?\s*:?\s*(.{6,200})$/i), a = !m && q.match(/^(?:(?:haz(?:me)?|dame|necesito|quiero|puedes hacer(?:me)?) )?(?:el |un )?(?:an[aá]lisis sint[aá]ctico|an[aá]li(?:za|zar|zame|ce|ceme) sint[aá]cticamente|an[aá]li(?:za|zar|zame|ce) (?:la|esta)(?: siguiente)? (?:oraci[oó]n|frase))(?: de(?: la| esta)?)?(?: siguiente)?(?: oraci[oó]n| frase)?\s*:?\s*(.{8,240})$/i); if (!m && !a) return null; if (/^(?:una|la|cualquier|simple|compuesta|las|de)\b.{0,24}$/i.test((m || a)[1]) && !/[«"“]/.test((m || a)[1])) return null;
    const b = (m || a)[1], cita = b.match(/[«"“]([^»"”]{5,})[»"”]/), dentro = b.match(/[»"”]?,? (?:en|dentro de)(?: la oraci[oó]n| la frase)? ?:? ?[«"“]([^»"”]{8,})[»"”]/), s0 = (dentro ? dentro[1] : cita ? cita[1] : b).trim(), s = limpiaO(s0), z = s.toLowerCase().replace(/^[¿¡\s]+/, ''); if (s.split(' ').length < 2 || /\b(?:the|is|are|amat|puella|est)\b/i.test(z) || !cita && !dentro && /^(?:la |las |una |el |los |un )?(?:oraci|frase|pasiva|impersonal|subordinada|coordinada|yuxtapuesta|simple|compuesta|adjetiva|sustantiva|adverbial|relativ|reflexiv|copulativa|atributiva|predicativa|transitiva|intransitiva|condicional|causal|final|concesiva|temporal|enunciativa|desiderativa|exhortativa|ablativo|acusativo|cum|latin|griega)/.test(z)) return null; const [t, p] = actitud(!m || cita ? s : /[?]\s*$/.test(q) && !/¿/.test(b) ? s.replace(/[?]\s*$/, '') : s, z), N = nexos(s), coor = !N.length && z.match(/\s(y|e|ni|o|u)\s/), D = [];
    N.forEach(([w, k, d]) => D.push(`<i>${esc(w)}</i>: ${k}. ${d[0].toUpperCase() + d.slice(1)}`)); if (coor) D.push(`<i>${coor[1]}</i>: si une dos verbos conjugados, coordinada <b>${/^[ou]$/.test(coor[1]) ? 'disyuntiva' : 'copulativa'}</b>; si une dos nombres, la oración sigue siendo simple`);
    const cab = a ? `<p>El árbol entero no lo hago: me equivocaría. Esto es lo que se ve en «${esc(s)}»:</p>` : `<p>«${esc(s)}»:</p>`, est = D.length ? `<li><b>Por su estructura</b>, mira los nexos:<ul>${D.map(x => `<li>${x}</li>`).join('')}</ul></li>` : '<li><b>Por su estructura</b>: no veo ningún nexo. Con un solo verbo conjugado, o una perífrasis, es <b>simple</b></li>', act = `<li><b>Por la actitud de quien habla</b>: ${t}. ${p[0].toUpperCase() + p.slice(1)}</li>`;
    return { h: `${cab}<ul>${a ? est + act : /subordinada|coordinada|compuesta|proposici/.test(n.split(/ (?:es|en) /)[0]) || N.length ? est + act : act + est}</ul>${a ? '<p>Para seguir tú:</p><ol><li>Subraya los verbos conjugados: hay tantas oraciones como verbos.</li><li>Pon el verbo en plural o en singular: lo que cambia con él es el <b>sujeto</b>.</li><li>Cambia por <i>lo, la, los, las</i>: eso es el <b>directo</b>. Por <i>le, les</i>: el <b>indirecto</b>.</li><li>Lo que dice cuándo, dónde o cómo es <b>circunstancial</b>.</li><li>Cada subordinada hace una función dentro de la principal: dila.</li></ol>' : ''}`, fuentes: N.some(x => /adjetiva|relativo/.test(x[1])) ? [FO.rel, FO.cpt] : N.length ? [FO.cpt, FO.sin] : [FO.sin, FO.cpt] };
  }
  // «qué clase de palabra es «según»»: las que no cambian y las de lista corta
  const CLA = {}; for (const [c, l] of [['una <b>preposición</b>', 'a ante bajo con contra de desde en entre hacia hasta para por según sin sobre tras durante mediante'], ['una <b>conjunción</b> coordinante', 'y e ni o u pero sino'], ['una <b>conjunción</b> subordinante', 'aunque porque pues si'], ['un <b>adverbio</b> de lugar', 'aquí allí ahí allá acá lejos cerca arriba abajo dentro fuera delante detrás encima debajo'], ['un <b>adverbio</b> de tiempo', 'hoy ayer anoche ahora antes después luego siempre nunca jamás ya todavía aún pronto tarde temprano entonces'], ['un <b>adverbio</b> de modo', 'bien mal así despacio deprisa aprisa'], ['un <b>adverbio</b> de cantidad', 'muy casi apenas bastante demasiado'], ['un <b>adverbio</b> de afirmación o de negación', 'sí no también tampoco'], ['un <b>adverbio</b> de duda', 'quizá quizás acaso'], ['un <b>artículo</b>', 'el los un una unos unas'], ['un <b>pronombre personal</b>', 'yo tú él ella ellos ellas nosotros nosotras vosotros vosotras usted ustedes mí ti conmigo contigo me te se le les nos os'], ['un <b>pronombre indefinido</b>', 'alguien nadie algo nada'], ['un <b>pronombre relativo</b>', 'quien quienes'], ['un <b>determinante posesivo</b>', 'mi mis tu tus su sus'], ['un <b>determinante relativo</b> y posesivo', 'cuyo cuya cuyos cuyas'], ['una <b>interjección</b>', 'ay oh uf eh ojalá bah hala'], ['una <b>contracción</b>: preposición y artículo juntos', 'al del']]) l.split(' ').forEach(w => { CLA[w] = c; });
  const AMB = { que: '<ul><li><b>Pronombre relativo</b> si se cambia por <i>el cual</i> o <i>la cual</i> y tiene antecedente: «el libro <i>que</i> leí»</li><li><b>Conjunción</b> si la oración entera se cambia por <i>eso</i>: «dice <i>que</i> viene»</li></ul>', la: '<ul><li><b>Artículo</b> delante de un nombre: «<i>la</i> casa»</li><li><b>Pronombre</b> junto a un verbo: «<i>la</i> vi»</li></ul>', las: '<ul><li><b>Artículo</b> delante de un nombre: «<i>las</i> casas»</li><li><b>Pronombre</b> junto a un verbo: «<i>las</i> vi»</li></ul>', lo: '<ul><li><b>Artículo neutro</b> delante de un adjetivo: «<i>lo</i> bueno»</li><li><b>Pronombre</b> junto a un verbo: «<i>lo</i> vi»</li></ul>', como: '<ul><li><b>Adverbio relativo</b> o conjunción de modo: «hazlo <i>como</i> quieras»</li><li><b>Conjunción causal</b> al principio: «<i>como</i> llovía, no salí»</li><li><b>Verbo</b> comer: «<i>como</i> pan»</li></ul>', cuando: '<ul><li><b>Conjunción</b> o adverbio relativo de tiempo: «<i>cuando</i> llegues, avisa»</li><li>Con tilde, <i>cuándo</i>, <b>adverbio interrogativo</b></li></ul>', donde: '<ul><li><b>Adverbio relativo</b> de lugar: «la casa <i>donde</i> vivo»</li><li>Con tilde, <i>dónde</i>, <b>adverbio interrogativo</b></li></ul>', mucho: '<ul><li><b>Determinante</b> delante de un nombre: «<i>mucho</i> ruido»</li><li><b>Adverbio</b> junto a un verbo: «corre <i>mucho</i>»</li><li><b>Pronombre</b> solo: «me queda <i>mucho</i>»</li></ul>', poco: '<ul><li><b>Determinante</b> delante de un nombre: «<i>poco</i> pan»</li><li><b>Adverbio</b> junto a un verbo: «come <i>poco</i>»</li><li><b>Pronombre</b> solo: «queda <i>poco</i>»</li></ul>', este: '<ul><li><b>Determinante demostrativo</b> con nombre detrás: «<i>este</i> libro»</li><li><b>Pronombre demostrativo</b> solo: «quiero <i>este</i>»</li></ul>', sobre: '<ul><li><b>Preposición</b>: «<i>sobre</i> la mesa»</li><li><b>Nombre</b>: «un <i>sobre</i>»</li><li><b>Verbo</b> sobrar: «que no <i>sobre</i>»</li></ul>', para: '<ul><li><b>Preposición</b>: «<i>para</i> ti»</li><li><b>Verbo</b> parar: «el tren <i>para</i> aquí»</li></ul>', bajo: '<ul><li><b>Preposición</b>: «<i>bajo</i> el puente»</li><li><b>Adjetivo</b>: «un muro <i>bajo</i>»</li><li><b>Verbo</b> bajar: «<i>bajo</i> ahora»</li></ul>', mañana: '<ul><li><b>Adverbio</b> de tiempo: «iré <i>mañana</i>»</li><li><b>Nombre</b>: «la <i>mañana</i>»</li></ul>' };
  function clase(q, n) {
    const m = q.match(/(?:qu[eé] (?:clase|tipo|categor[ií]a)(?: gramatical)?(?: de palabra)? es|(?:clase|categor[ií]a) (?:de palabra|gramatical) (?:de|es)|es (?:un |una )?(?:adverbio|adjetivo|preposici[oó]n|conjunci[oó]n|determinante|pronombre|sustantivo|nombre)(?: o (?:un |una )?(?:adverbio|adjetivo|preposici[oó]n|conjunci[oó]n|determinante|pronombre|sustantivo|nombre))+)(?: la| el)?(?: palabra)?\s*[«"“*]?([a-záéíóúüñ]{1,24})[»"”*]?\s*[?.]*$/i) || q.match(/^[¿\s]*[«"“]?([a-záéíóúüñ]{1,24})[»"”]? es (?:un |una )?(?:adverbio|adjetivo|preposici[oó]n|conjunci[oó]n|determinante|pronombre)(?: o (?:un |una )?(?:adverbio|adjetivo|preposici[oó]n|conjunci[oó]n|determinante|pronombre|sustantivo|nombre))*\s*[?.]*$/i); if (!m || !/palabra|gramatical|adverbio|adjetivo|preposicion|conjuncion|determinante|pronombre|sustantivo/.test(n)) return null; if (/^[¿\s]*(qu[eé]|cu[aá]l|c[oó]mo|qui[eé]n|d[oó]nde|cu[aá]ndo) es /i.test(q) && !/ o /.test(n) && !/palabra|categor|clase|tipo/.test(n)) return null; const w = m[1].toLowerCase(), R = h => ({ h, fuentes: [FO.mor] }); if (AMB[w]) return R(`<p><b>${esc(w)}</b> puede ser varias cosas. Lo decide la frase:</p>${AMB[w]}`); if (CLA[w]) return R(`<p><b>${esc(w)}</b> es ${CLA[w]}.</p>${/adverbio|preposici|conjunci|interjec/.test(CLA[w]) ? '<p>Es invariable: no tiene masculino, femenino ni plural.</p>' : ''}`);
    if (/mente$/.test(w) && w.length > 7) { const a = analiza(w); return { h: `<p><b>${esc(w)}</b> es un <b>adverbio</b>, casi siempre de modo.</p><p>Sale de un adjetivo en femenino y el sufijo <i>-mente</i>: <i>${esc(w.slice(0, -5))}</i> + <i>mente</i>. No cambia de género ni de número. Conserva la tilde si el adjetivo la llevaba.</p>`, fuentes: a ? [FO.mor, F[1]] : [FO.mor] }; }
    const a = analiza(w); return a ? a : null;
  }

  /* ---- sílabas: de una palabra y de un verso, con sinalefas y la cuenta del final ----
     El dibujo de un verso: «ro-sa y‿a-zu-ce-na». La «y», la «o», la «e» y la «u» sueltas entre dos vocales se unen solo con lo que sigue. */
  const VOC = 'aeiouáéíóúü', HIA = /^(?:mi[ao]s?|dias?|ti[ao]s?|rios?|rie|fri[ao]s?|vaci[ao]s?|crio|lios?|pi[ao]s?|alegrias?|melodias?|poesias?|armonia|lejania|agonia|sombri[ao]s?|(?:hab|ten|quer|pod|dec|sab|deb|viv|sent|ven|sal)ia[ns]?|sonrie|todavia|filosofia|geografia|fantasias?|garcia|maria|sofia|pais|raiz|maiz|baul|oi[dr]|caid[ao]s?|leid[ao]s?|reir|ataud|navios?|desvios?|rocio|estios?)$/;
  function silabas(w) {
    let z = w.toLowerCase(); if (HIA.test(z)) z = z.replace(/i(?=[aeo][ns]?s?$)/, 'í').replace(/([aeo])i(?=[sdzrt])/, '$1í').replace(/au(?=[ld]$)/, 'aú'); const c = [...z], es = i => c[i] !== undefined && (VOC.includes(c[i]) || (c[i] === 'y' && (i === c.length - 1 || !VOC.includes(c[i + 1])))) && !((c[i] === 'u') && ((c[i - 1] === 'q') || (c[i - 1] === 'g' && /[eiéí]/.test(c[i + 1] || '')))), fu = i => /[aeoáéó]/.test(c[i]), N = []; // núcleos: [desde, hasta]
    for (let i = 0; i < c.length; i++) { if (!es(i)) continue; const u = N[N.length - 1], j = i - 1 - (c[i - 1] === 'h' ? 1 : 0); if (u && u[1] === j) { const a = u[1], hi = (fu(a) && fu(i)) || (/[íú]/.test(c[a]) && fu(i)) || (fu(a) && /[íú]/.test(c[i])) || c[a] === c[i]; if (!hi) { u[1] = i; continue; } } N.push([i, i]); }
    if (!N.length) return null; const S = []; let ini = 0; for (let k = 0; k < N.length; k++) { if (k === N.length - 1) { S.push(z.slice(ini)); break; } const a = N[k][1] + 1, b = N[k + 1][0]; let m = z.slice(a, b), n = m.length, corte; const par = /(?:[bcfgp][lr]|[dt]r|ch|ll|rr|[qg]u)$/.test(m); if (n < 2) corte = a; else if (par) corte = b - 2; else corte = b - 1; S.push(z.slice(ini, corte)); ini = corte; }
    const t = S.findIndex(x => /[áéíóú]/.test(x)), ton = /[áéíóú]/.test(w.toLowerCase()) ? t : /mente$/.test(z) && S.length > 3 ? S.length - 2 : t >= 0 ? t : S.length === 1 ? 0 : /[aeiouns]$/.test(z) ? S.length - 2 : S.length - 1; return { S, ton, fin: S.length - ton };
  }
  // palabras que se escriben deprisa sin su tilde
  const TILDE = new Map('murciélago árbol árboles lápiz lápices café camión césped álbum fácil difícil útil azúcar cárcel ángel móvil débil hábil dócil fértil túnel líder cadáver carácter mármol cráter pájaro médico música teléfono rápido último sábado miércoles público página número máquina máximo mínimo química física matemáticas histórico económico política político república católico oxígeno hidrógeno célula átomo núcleo análisis hipótesis síntesis tesis crisis océano línea área aéreo héroe jamás además detrás después también quizás sofá papá mamá bebé inglés francés corazón razón ratón jabón balcón jardín común según ningún algún aquí allí ahí así país raíz maíz baúl ataúd búho reír oír caída leído día río tío mío vacío poesía alegría energía todavía policía frío título capítulo vehículo exámenes jóvenes imágenes origen volumen joven imagen examen régimen carácter bíceps cómic mártir ágil frágil estéril inútil ámbar néctar dólar'.split(' ').map(x => [x.normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/g, '').normalize('NFC'), x]));
  const conTilde = w => { const z = w.toLowerCase(); if (/[áéíóú]/.test(z)) return z; return TILDE.get(z) || (/(?:[cstgx]ion)$/.test(z) ? z.slice(0, -2) + 'ón' : z); };
  const PARES = { tu: ['tú', '«Tú vienes»: pronombre', '«Tu casa»: posesivo'], el: ['él', '«Él lo sabe»: pronombre', '«El libro»: artículo'], mi: ['mí', '«Es para mí»: pronombre', '«Mi casa»: posesivo'], si: ['sí', '«Sí, quiero», «se dijo a sí mismo»: afirmación o pronombre', '«Si vienes, avisa»: condición'], te: ['té', '«Una taza de té»: la bebida', '«Te llamo»: pronombre'], de: ['dé', '«Que me lo dé»: del verbo dar', '«Libro de texto»: preposición'], se: ['sé', '«Lo sé», «sé bueno»: de saber o de ser', '«Se fue»: pronombre'], mas: ['más', '«Quiero más»: cantidad', '«Quiso, mas no pudo»: igual que «pero»'], aun: ['aún', '«Aún no ha llegado»: todavía', '«Aun así, vino»: incluso'] };
  for (const w of 'qué cuál cuáles quién quiénes cómo cuándo dónde adónde cuánto cuánta cuántos cuántas'.split(' ')) { const s = w.normalize('NFD').replace(/[\u0300-\u036f]/g, ''), E = { que: ['¿Qué quieres?», «no sé qué hacer', 'Quiero que vengas'], cual: ['¿Cuál prefieres?', 'El libro del cual te hablé'], cuales: ['¿Cuáles son?', 'Las razones por las cuales vino'], quien: ['¿Quién es?', 'La persona a quien vi'], quienes: ['¿Quiénes son?', 'Quienes lleguen tarde'], como: ['¿Cómo estás?», «dime cómo lo haces', 'Hazlo como quieras'], cuando: ['¿Cuándo vienes?», «no sé cuándo vendrá', 'Cuando vengas, avisa'], donde: ['¿Dónde está?', 'La casa donde vivo'], adonde: ['¿Adónde vas?', 'El sitio adonde fuimos'], cuanto: ['¿Cuánto vale?', 'Come cuanto quieras'], cuanta: ['¡Cuánta gente!', 'Toda cuanta había'], cuantos: ['¿Cuántos hay?', 'Todos cuantos vinieron'], cuantas: ['¿Cuántas hay?', 'Todas cuantas vinieron'] }[s]; PARES[s] = [w, `«${E[0]}»: pregunta o exclamación, también dentro de otra frase`, `«${E[1]}»: solo enlaza`]; }
  const DIA = /^(?:tú|él|mí|sí|té|dé|sé|más|aún|qué|cuál|cuáles|quién|quiénes|cómo|cuándo|dónde|adónde|cuánto|cuánta|cuántos|cuántas)$/;
  // por qué lleva tilde, si es aguda o llana, si hay hiato: «¿por qué lleva tilde murciélago?», «¿poeta tiene hiato?»
  function acento(q, n) {
    if (q.length > 90 || /frances|catalan|valencian|gallego|portugues|italiano|griego/.test(n)) return null; const s = q.replace(/[«»"“”¿?!¡.,:;]/g, ' ').replace(/\s+/g, ' ').trim(), W = '([a-záéíóúüñ]{2,22})', LA = '(?:(?:la|el) )?(?:(?:palabra|t[eé]rmino) )?'; let m;
    const F = [{ t: 'Lengua: tildes', u: '#/m/lengua/tildes' }], CL = ['', 'aguda', 'llana', 'esdrújula', 'sobresdrújula'], NO = /^(?:una?|la|el|los|las|que|como|palabras?|tilde|agudas?|llanas?|esdrujulas?|monosilabos?|diptongo|hiato|texto|verso|oracion|frase|si|no|se|lleva|tiene)$/;
    if (/tilde|acento/.test(n) && ((m = s.match(new RegExp(`(?:por ?qu[eé]) (?:no )?(?:lleva|tiene|va con|se escribe con|se pone) (?:la )?(?:tilde|acento)(?: en)? ${LA}${W}$`, 'i'))) || (m = s.match(new RegExp(`(?:por ?qu[eé]) ${LA}${W} (?:no )?(?:lleva|tiene|va con|se escribe con) (?:tilde|acento)$`, 'i'))) || (m = s.match(new RegExp(`(?:lleva|tiene) (?:tilde|acento) ${LA}${W}$`, 'i'))) || (m = s.match(new RegExp(`^${LA}${W} (?:lleva|tiene) (?:tilde|acento)$`, 'i')))) || (m = s.match(new RegExp(`(?:es|son) (?:aguda|llana|esdr[uú]jula)s?(?:,? (?:o |u )?(?:aguda|llana|grave|esdr[uú]jula)s?)* ${LA}${W}$`, 'i'))) || (m = s.match(new RegExp(`^${LA}${W} es (?:una palabra )?(?:aguda|llana|esdr[uú]jula)(?:,? (?:o |u )(?:aguda|llana|grave|esdr[uú]jula))*$`, 'i'))) || (m = s.match(new RegExp(`(?:hay|tiene|es|hace)(?: un)? (?:hiato|diptongo|triptongo)(?:,? o (?:un )?(?:hiato|diptongo|triptongo))*(?: en)? ${LA}${W}$`, 'i'))) || (m = s.match(new RegExp(`^${LA}${W} (?:es|tiene|lleva)(?: un)? (?:hiato|diptongo|triptongo)(?:,? o (?:un )?(?:hiato|diptongo|triptongo))*$`, 'i')))) {
      const w0 = m[1].toLowerCase(); if (NO.test(llano(w0))) return null; const w = conTilde(w0), d = silabas(w); if (!d) return null; const ti = /[áéíóú]/.test(w), pinta = d.S.map((x, i) => (i === d.ton ? `<b>${esc(x)}</b>` : esc(x))).join('-'), fin = d.fin, u = w.slice(-1), mt = /mente$/.test(w) && d.S.length > 3, nota = !ti && w === w0 && !TILDE.has(w0) ? '<p>La he leído tal como la has escrito. Si lleva tilde, ponla: puede cambiar.</p>' : '';
      if (/hiato|diptongo|triptongo/.test(n)) { const G = [...w.matchAll(/[aeiouáéíóúüy]h?[aeiouáéíóúüy]+/g)].map(x => x[0]).filter(x => !/^[uü][eiéí]$/.test(x) || !new RegExp(`[qg]${x}`).test(w)); const dip = d.S.filter(x => /[aeoáéó][iuy](?![aeoáéó])|[iuü][aeoáéó]|iu|ui|uí|iú/.test(x.replace(/([qg])u(?=[eiéí])/g, '$1'))), hia = d.S.slice(0, -1).map((x, i) => (/[aeiouáéíóú]$/.test(x) && /^h?[aeiouáéíóú]/.test(d.S[i + 1]) ? `${x}-${d.S[i + 1]}` : null)).filter(Boolean); if (!G.length && !hia.length) return { h: `<p>${pinta}: no hay dos vocales seguidas, así que no tiene ni diptongo ni hiato.</p>`, fuentes: F }; return { h: `<p>${pinta}.</p><ul>${dip.map(x => `<li><b>Diptongo</b> en <i>${esc(x)}</i>: las vocales se dicen en la misma sílaba.</li>`).join('')}${hia.map(x => `<li><b>Hiato</b> en <i>${esc(x)}</i>: las dos vocales quedan en sílabas distintas${/[íú]/.test(x) ? ', y la tilde de la cerrada lo marca' : ', porque las dos son abiertas o iguales'}.</li>`).join('')}</ul>${nota}`, fuentes: F }; }
      const tipo = CL[Math.min(fin, 4)], sep = `<p>${pinta}: ${mt ? `tiene dos sílabas fuertes, la del adjetivo${ti ? `, <b>${esc(d.S[d.ton])}</b>,` : ''} y <b>men</b>. Por eso no se clasifica como las demás.` : d.S.length === 1 ? 'es un <b>monosílabo</b>.' : `la fuerza cae en <b>${esc(d.S[d.ton])}</b>. Es <b>${tipo}</b>.`}</p>`; if (DIA.test(w) || PARES[w]) { const P = PARES[llano(w)]; return { h: `<p>La tilde de <b>${esc(P[0])}</b> es <b>diacrítica</b>: no la pide la regla general, sino que distingue dos palabras que se escriben igual.</p><ul><li><b>${esc(P[0])}</b>, con tilde. ${esc(P[1])}.</li><li><b>${esc(llano(w))}</b>, sin tilde. ${esc(P[2])}.</li></ul>`, fuentes: F }; }
      const hiato = ti && fin <= 2 && /[íú]/.test(d.S[d.ton]) && ((d.ton && /[aeo]$/.test(d.S[d.ton - 1]) && /^h?[íú]/.test(d.S[d.ton])) || (d.S[d.ton + 1] && /[íú]$/.test(d.S[d.ton]) && /^h?[aeo]/.test(d.S[d.ton + 1]))); const por = !ti ? `No lleva tilde: ${mt ? 'el adjetivo del que sale tampoco la lleva' : ''}${mt || d.S.length === 1 ? '' : `es ${tipo} y `}${mt ? '' : fin === 1 ? (d.S.length === 1 ? 'los monosílabos no la llevan, salvo para distinguir dos palabras' : `no acaba en vocal, <i>n</i> ni <i>s</i>`) : fin === 2 ? 'acaba en vocal, n o s' : ''}.` : hiato ? 'La tilde marca el <b>hiato</b>: la vocal cerrada, <i>i</i> o <i>u</i>, lleva la fuerza junto a una abierta. En ese caso la lleva siempre, sin mirar cómo acaba.' : /mente$/.test(w) ? 'Los adverbios en <i>-mente</i> guardan la tilde del adjetivo del que salen.' : fin === 1 ? `Lleva tilde porque las agudas la llevan si acaban en vocal, <i>n</i> o <i>s</i>, y esta acaba en <i>${esc(u)}</i>.` : fin === 2 ? `Lleva tilde porque las llanas la llevan si <b>no</b> acaban en vocal, <i>n</i> o <i>s</i>${/[^aeiouáéíóú]s$/.test(w) ? ', o si acaban en <i>s</i> detrás de otra consonante' : `, y esta acaba en <i>${esc(u)}</i>`}.` : 'Lleva tilde porque las esdrújulas la llevan siempre.';
      return { h: `${sep}<p>${por}</p>${nota}`, fuentes: F };
    }
    return null;
  }
  function medir(q, n) {
    { const m = n.match(/^[¿ ]*cuantas silabas (?:tiene|son|lleva) (?:un |el )?(?:verso )?(pentasilabo|hexasilabo|heptasilabo|octosilabo|eneasilabo|decasilabo|endecasilabo|dodecasilabo|alejandrino)\b/), N = { pentasilabo: 5, hexasilabo: 6, heptasilabo: 7, octosilabo: 8, eneasilabo: 9, decasilabo: 10, endecasilabo: 11, dodecasilabo: 12, alejandrino: 14 }; if (m) return { h: `<p><b>${N[m[1]]} sílabas</b>${m[1] === 'alejandrino' ? ', en dos mitades de siete' : ''}. Es un verso de arte ${N[m[1]] > 8 ? 'mayor' : 'menor'}.</p>`, fuentes: [{ t: 'Lengua: generación del 27', u: '#/m/lengua/generacion-27' }] }; }
    { const x = q.match(/^(?:analiza|haz|hazme|comenta|estudia|dime|cu[aá]l es) (?:el an[aá]lisis de )?(?:la )?(?:m[eé]trica|medida) (?:de|del verso|de este verso)\s*:?\s*(.{8,120})$/iu); if (x && !/^(?:un |una |el |la |los |las |este |ese )?(?:poemas?|sonetos?|romances?|versos?|coplas?|estrofas?|liras?|d[eé]cimas?)\b/i.test(x[1])) { q = `mide el verso ${x[1]}`; n = llano(q); } }
    if (!/silaba|\bmide\b|medir|metrica|escand|escansion|sinalefa/.test(n) || q.length > 240) return null; const s = q.replace(/[¿?]/g, ' ').replace(/\s+/g, ' ').trim(), m = s.match(/^(?:(?:me )?(?:puedes |c[oó]mo se )?(?:mides?|medir|escande|escandir|separ[ae]r?|divid[ei]r?|cu[aá]ntas s[ií]labas (?:m[eé]tricas )?(?:tiene|hay en|son)|c[oó]mo se (?:mide|separa|divide)|m[eé]trica de|medida de|sinalefas? (?:de|en|hay en)|qu[eé] sinalefas (?:hay en|tiene)|(?:hay|tiene) sinalefa en|s[ií]labas (?:de|m[eé]tricas de)))(?: (?:en|por) s[ií]labas)?(?: m[eé]tricas)?(?: (?:de|del|a))?((?: (?:el|la|este|esta|estos|los))?(?: siguientes?)?(?: (?:verso|versos|palabra|t[eé]rmino))?)\s*:?\s*(.+)$/i); if (!m) return null;
    const dice = /verso|palabra|t[eé]rmino/i.test(m[1]), t = m[2].replace(/ (?:en|por) s[ií]labas$/i, '').replace(/^(?:de |del )/i, '').trim(), art = /(?:el|la|los) *$/i.test(m[1]) && !dice ? `${m[1].trim()} ` : '', vs = (art + t).split(/\s*\/\s*|\n/).map(x => x.trim()).filter(Boolean).slice(0, 14);
    if (!dice && !/[«"“]/.test(t) && /^(?:(?:un|una|el|la|los|las|cada) )?(?:verso|endecas|octos|hepta|alejandr|dodeca|deca|enea|soneto|romance|haiku|lira|estrofa|poema|cuart|terceto|redondilla|octava|decima|silva|copla|palabra|temperatura|presion|ph\b|hexametro|pentametro|sinalefa)/.test(llano(art + t))) return null; if (!/silaba|verso|sinalefa|escand/.test(n)) return null;
    const FU = [{ t: 'Lengua: generación del 27', u: '#/m/lengua/generacion-27' }], CL = ['', 'aguda', 'llana', 'esdrújula', 'sobresdrújula'];
    const uno = v => { const W = v.replace(/[^\p{L}\s]/gu, ' ').trim().split(/\s+/).filter(Boolean), D = W.map(silabas); if (!W.length || D.some(x => !x)) return null; const P = []; let suma = 0; const J = []; W.forEach((w, i) => { suma += D[i].S.length; }); let unida = false; for (let i = 0; i < W.length - 1; i++) { const a = W[i].toLowerCase(), b = W[i + 1].toLowerCase(), va = /[aeiouáéíóúü]$/.test(a) || /(?:^|[aeou])y$/.test(a), vb = /^h?[aeiouáéíóúü]/.test(b) && !/^h[iu]e/.test(b) || b === 'y', suelta = /^[yoeu]$/; let une = va && vb; if (une && suelta.test(b) && W[i + 2] && /^h?[aeiouáéíóúü]/i.test(W[i + 2])) une = false; J.push(une); unida = une; } const sina = J.filter(Boolean).length, f = D[D.length - 1].fin, aj = f === 1 ? 1 : f >= 3 ? -1 : 0, tot = suma - sina + aj; let txt = ''; W.forEach((w, i) => { let k = 0; const pz = D[i].S.map(x => { const r = w.slice(k, k + x.length); k += x.length; return r; }); txt += pz.join('-') + (i < W.length - 1 ? (J[i] ? '‿' : ' ') : ''); }); return { W, D, suma, sina, f, aj, tot, txt }; };
    const L = vs.map(uno); if (L.some(x => !x)) return null;
    if (L.length === 1 && L[0].W.length === 1) { const w = conTilde(L[0].W[0]), d = silabas(w); L[0].txt = d.S.join('-'); return { h: `<p><b>${esc(L[0].txt)}</b>: ${d.S.length} sílaba${d.S.length > 1 ? 's' : ''}.</p><p>${d.S.length === 1 ? 'Es un monosílabo.' : /mente$/.test(w) && d.S.length > 3 ? 'Los adverbios en <i>-mente</i> tienen dos sílabas fuertes: la del adjetivo y <b>men</b>.' : `La que suena más fuerte es <b>${esc(d.S[d.ton])}</b>: es <b>${CL[Math.min(d.fin, 4)]}</b>.`}${/[áéíóú]/i.test(w) ? '' : ' La he leído sin tilde, tal como la has escrito: si la lleva, la fuerza va ahí.'}</p>`, fuentes: [] }; }
    const NO = { 5: 'pentasílabo', 6: 'hexasílabo', 7: 'heptasílabo', 8: 'octosílabo', 9: 'eneasílabo', 10: 'decasílabo', 11: 'endecasílabo', 12: 'dodecasílabo', 14: 'alejandrino, si se parte en 7 + 7' }, cue = x => `${x.suma} sílabas${x.sina ? ` − ${x.sina} por sinalefa${x.sina > 1 ? 's' : ''}` : ''}${x.aj ? (x.aj > 0 ? ' + 1, porque acaba en aguda' : ' − 1, porque acaba en esdrújula') : ''} = <b>${x.tot}</b>`;
    return { h: `<ul>${L.map(x => `<li><i>${esc(x.txt)}</i><br>${cue(x)}${NO[x.tot] ? `: ${NO[x.tot]}` : ''}</li>`).join('')}</ul><p>El arco une dos vocales de palabras distintas: es la <b>sinalefa</b>. ${L.some(x => !x.aj) ? 'Si el verso acaba en palabra llana, no se suma ni se quita nada. ' : ''}${L.some(x => x.tot > 11) ? 'En los versos de más de once, cada mitad cuenta su propio final. ' : ''}A veces el poeta separa dos vocales que se podrían unir, o junta las de una palabra, como <i>río</i> en un solo golpe: si te falta o te sobra una para casar con los demás versos, mira ahí.</p>${/[áéíóú]/i.test(vs.join('')) ? '' : '<p>Lo he leído sin tildes, como lo has escrito: alguna puede cambiar la cuenta.</p>'}`, fuentes: FU };
  }
  function responde(q, n) {
    { const x = medir(q, n) || acento(q, n); if (x) return x; }
    if (q.length < 400) { const f = valorSe(q, n) || atono(q, n) || gustar(q, n) || clase(q, n) || tipoDe(q, n) || figura(q, n) || deExamen(q, n); if (f) return f; }
    if (q.length > 160 || /\b(?:latin|griego|frances|ingles|aleman|italiano|catalan|euskera|gallego|valenciano|quimic|sintactic|oracion|frase|texto|poema)\w*/.test(n)) return null; const s = q.replace(/[«»"“”¿?*.,;:!¡]/g, ' ').replace(/\s+/g, ' ').trim(), W = '([a-záéíóúüñ]{3,24})'; let m = null; const R = [
      `(?:an[aá]lisis|analiza(?:r)?|an[aá]liza(?:me)?) morfol[oó]gic(?:o|amente)(?: de| a)?(?: la| el| las| los)?(?: palabra| t[eé]rmino| siguiente palabra)?s? ${W}$`, `analiza(?:r|me)?(?: la palabra| morfol[oó]gicamente la palabra) ${W}(?: morfol[oó]gicamente)?$`, `(?:analiza|segmenta|separa|divide)(?:r)? ${W} (?:morfol[oó]gicamente|en morfemas|en monemas|por morfemas)$`, `(?:segmenta|separa|divide|descomp[oó]n|descomponer)(?:r|me)?(?: en morfemas| en monemas)?(?: la palabra)? ${W}$`, `(?:morfemas|monemas|estructura morfol[oó]gica|formaci[oó]n|proceso de formaci[oó]n|segmentaci[oó]n|lexema|ra[ií]z|prefijo|sufijo)s? de(?: la palabra)? ${W}$`, `(?:c[oó]mo se (?:forma|form[oó]|ha formado)|de qu[eé] tipo es|qu[eé] tipo de palabra es)(?: la palabra)? ${W}(?: seg[uú]n su formaci[oó]n)?$`, `(?:es |por qu[eé] )?(?:la palabra )?${W}(?: es)?(?: una palabra)? (?:derivada|compuesta|parasint[eé]tica|simple)(?: o (?:derivada|compuesta|parasint[eé]tica|simple))*$`, `${W}(?: ,)? (?:an[aá]lisis morfol[oó]gico|separa(?:la|r)? en morfemas|segmenta(?:la|r)?|analiza(?:la)? morfol[oó]gicamente|en morfemas|morfemas)$`, `(?:por qu[eé] )?es (?:derivada|compuesta|parasint[eé]tica)(?: la palabra)? ${W}$`];
    const FUERA = /^(?:una?|la|el|las|los|palabras?|esta|esa|que|como|cuando|para|sustantivos?|adjetivos?|verbos?|adverbios?|texto|oracion|lengua|morfologic[oa]|derivada|compuesta|parasintetica|simple|cuadrada|cubica|ecuacion|unitaria|numero|dos|tres|bien|rocas?|suelo|montanas?|estrellas?|planetas?|mercados?|clientes|publico|poblacion|consumidores|genes|adn|arn)$/; for (const x of R) { const y = s.match(new RegExp(x, 'i')); if (y && !FUERA.test(llano(y[1]))) { m = y[1]; break; } } if (!m) return null; const a = analiza(m); if (a) return a; return /morfol|morfem|monem|segment|parasint|palabra/.test(n) ? forma(m) : null;
  }
  const API = { responde, silabas, medir, valorSe, atono, tipoDe, clase, analiza, forma, PAL, busca, junta }; if (typeof module !== 'undefined' && module.exports) module.exports = API; raiz.LENGUA = API;
})(typeof window !== 'undefined' ? window : globalThis);
