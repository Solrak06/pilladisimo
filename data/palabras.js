/* De dónde vienen las palabras, para «Preguntar»: «etimología de democracia», «qué significa filo- en griego», «palabras con la raíz bio», «qué quiere decir casus belli». Lo lee js/cerebro.js.
   ETIMOS: formas, separadas por comas (con guion delante, solo al final; con guion detrás, solo al principio) | g o l (griego o latín) | la palabra original | qué significa | ejemplos
   LATINISMOS: expresión; otra forma | qué significa | un ejemplo
   EVOLUCION: palabra latina; otra forma | en castellano | cada paso: qué ha pasado, separados por « > » */
window.PALABRAS = { ETIMOS: String.raw`
a-, an- | g | ἀ-, ἀν- | sin, falta de | afónico, analfabeto, anónimo, anemia, ateo, apatía, anarquía, amorfo
ana- | g | ἀνά | hacia arriba, de nuevo | anagrama, análisis, anatomía
anfi- | g | ἀμφί | a los dos lados, alrededor | anfibio, anfiteatro
anti- | g | ἀντί | contra | antídoto, antipatía, antibiótico, antítesis
apo- | g | ἀπό | lejos de, desde | apogeo, apócrifo, apóstol
archi-, arqui-, arci-, arz- | g | ἀρχι- | el primero, el que manda | archipiélago, arquitecto, arcipreste, arzobispo
auto- | g | αὐτός | uno mismo | autógrafo, autonomía, autobiografía, autodidacta, automóvil
cata- | g | κατά | hacia abajo | catálogo, catástrofe, catarata
dia- | g | διά | a través de | diámetro, diálogo, diagonal, diáfano
di- | g | δι- | dos | dilema, díptero, dipolo, dióxido
dis- | g | δυσ- | mal, con dificultad | dislexia, dispepsia, disnea
endo- | g | ἔνδον | dentro | endoscopia, endogamia, endocrino
ecto- | g | ἐκτός | fuera | ectoplasma, ectoparásito
exo- | g | ἔξω | fuera | éxodo, exotérmico, exótico
epi- | g | ἐπί | encima | epidermis, epitafio, epidemia, epicentro
eu-, ev- | g | εὖ | bien | eufonía, eutanasia, euforia, evangelio, eufemismo
hemi- | g | ἡμι- | medio | hemisferio, hemiciclo
hiper- | g | ὑπέρ | por encima, demasiado | hipertensión, hipérbole, hipermercado
hipo- | g | ὑπό | debajo, poco | hipotensión, hipótesis, hipodérmico, hipotermia, hipocresía
macro- | g | μακρός | grande, largo | macrocosmos, macroeconomía
mega-, megalo- | g | μέγας | grande | megáfono, megalomanía, megalito, megalópolis
meta- | g | μετά | más allá, cambio | metáfora, metamorfosis, metafísica
micro- | g | μικρός | pequeño | microscopio, microbio, micrófono
mono-, mon- | g | μόνος | uno solo | monólogo, monarquía, monopolio, monoteísmo
neo- | g | νέος | nuevo | neologismo, neolítico, neófito
oligo-, olig- | g | ὀλίγος | poco, pocos | oligarquía, oligopolio, oligoelemento
paleo- | g | παλαιός | antiguo | paleolítico, paleontología, paleografía
pan-, panto-, pant- | g | πᾶς, παντός | todo | panorama, panteón, pantomima, pandemia, panteísmo
para- | g | παρά | al lado de, contra | paralelo, parásito, paradoja, parafarmacia
peri- | g | περί | alrededor | perímetro, periscopio, periferia, pericardio
poli- | g | πολύς | muchos | polígono, politeísmo, poliglota, polisemia, polifonía, polígamo, polinomio
pro- | g | πρό | delante, antes | prólogo, pronóstico, programa
proto- | g | πρῶτος | primero | prototipo, protagonista, protozoo
seudo-, pseudo- | g | ψευδής | falso | seudónimo, seudópodo
sin-, sim- | g | σύν | con, juntos | sinfonía, simpatía, síntesis, sincronía, sinónimo, simbiosis
tele- | g | τῆλε | lejos | teléfono, telescopio, telepatía, telegrama, televisión
hemero- | g | ἡμέρα | día | hemeroteca
tri- | g | τρεῖς, τρι- | tres | triángulo, trilogía, trípode
tetra- | g | τέτταρες | cuatro | tetraedro, tetralogía, tetrápodo
penta- | g | πέντε | cinco | pentágono, pentagrama
hexa- | g | ἕξ | seis | hexágono, hexámetro, hexaedro
hepta- | g | ἑπτά | siete | heptágono, heptasílabo
octo-, octa- | g | ὀκτώ | ocho | octógono, octosílabo, octaedro
deca- | g | δέκα | diez | década, decálogo, decaedro, decálitro
kilo- | g | χίλιοι | mil | kilómetro, kilogramo
acro | g | ἄκρος | alto, en el extremo | acrópolis, acróbata, acrofobia, acrónimo
aero | g | ἀήρ | aire | aeropuerto, aeronave, aeróbic, aerofagia
agogia, agogo, agog | g | ἄγω | conducir, guiar | pedagogo, demagogo, pedagogía, demagogia
algia, alg | g | ἄλγος | dolor | nostalgia, neuralgia, analgésico, lumbalgia
andro, andr | g | ἀνήρ, ἀνδρός | hombre, varón | andrógino, androide, poliandria
antropo, antrop | g | ἄνθρωπος | ser humano | antropología, filántropo, misántropo, antropófago, filantropía
arqueo | g | ἀρχαῖος | antiguo | arqueología, arqueólogo
arquia, arca, arqu | g | ἀρχή | mando, principio | monarquía, oligarquía, anarquía, patriarca, monarca, jerarquía
astro, aster | g | ἄστρον | estrella | astronomía, astronauta, asterisco, astrología, asteroide
biblio | g | βιβλίον | libro | biblioteca, bibliografía, bibliófilo
bio, bios, bi | g | βίος | vida | biología, biografía, microbio, anfibio, biosfera, simbiosis
caco | g | κακός | malo | cacofonía, cacografía
cali | g | κάλλος | belleza | caligrafía
cardio, cardi | g | καρδία | corazón | cardiología, taquicardia, electrocardiograma, cardiólogo
cefalo, cefal | g | κεφαλή | cabeza | cefalea, encéfalo, bicéfalo, cefalópodo
ciclo, cicl | g | κύκλος | círculo, rueda | bicicleta, hemiciclo, ciclón, triciclo
cinemato, cinema, cine, cinet | g | κίνημα, κινέω | movimiento | cinematógrafo, cinética, cinemática
cito, cit | g | κύτος | hueco, célula | citología, citoplasma, leucocito
cosmo, cosm | g | κόσμος | orden, mundo | cosmología, cosmonauta, cosmopolita, microcosmos, cosmos
cracia, crata, crat | g | κράτος | poder, gobierno | democracia, aristocracia, burocracia, autócrata, demócrata, teocracia, plutocracia, tecnocracia
cripto, cript | g | κρυπτός | escondido | criptografía, cripta, criptograma
cromo, cromat, croma, crom | g | χρῶμα | color | cromático, monocromo, cromosoma, policromía
crono, cron | g | χρόνος | tiempo | cronología, cronómetro, sincronía, crónica, anacronismo, diacronía
dactilo, dactil | g | δάκτυλος | dedo | dactilar, pterodáctilo, dactilografía
demo, dem | g | δῆμος | pueblo | democracia, demografía, epidemia, demagogia, pandemia, endemia
dermato, dermat, dermis, derm | g | δέρμα | piel | dermatología, epidermis, dermatitis, dermatólogo
dinamo, dinam | g | δύναμις | fuerza | dinámica, dinamita, dinamo, aerodinámica
didact | g | διδάσκω | enseñar | didáctica, autodidacta
doxo, doxa, dox, doja | g | δόξα | opinión | ortodoxo, heterodoxo, paradoja, ortodoxia
eco | g | οἶκος | casa | ecología, economía, ecosistema
edro, edr | g | ἕδρα | asiento, cara | poliedro, tetraedro, hexaedro
etno | g | ἔθνος | pueblo, raza | etnología, etnografía
etim | g | ἔτυμος | verdadero | etimología
fago, fagia, fag | g | φαγεῖν | comer | antropófago, bacteriófago, esófago, sarcófago, disfagia
filo, filia, fil | g | φίλος | amigo, que ama | filosofía, bibliófilo, filántropo, filantropía, filología, cinéfilo, filarmónico
fobia, fobo, fob | g | φόβος | miedo | claustrofobia, xenofobia, agorafobia, hidrofobia, xenófobo, acrofobia
fono, fonia, fon | g | φωνή | voz, sonido | teléfono, sinfonía, micrófono, fonética, eufonía, polifonía, afonía, fonema
foto, fot | g | φῶς, φωτός | luz | fotografía, fotosíntesis, fotón, fotofobia
fisio, fisi, fis | g | φύσις | naturaleza | fisiología, física, fisioterapia, metafísica
gamia, gamo, gam | g | γάμος | matrimonio, unión | poligamia, monógamo, bigamia, endogamia, polígamo
gastro, gastr | g | γαστήρ | estómago, vientre | gastronomía, gastritis, gastroenteritis
geno, genesis, genes, gene, gen, genia | g | γένος, γίγνομαι | origen, nacer | genética, génesis, genealogía, patógeno, hidrógeno, oxígeno
geo | g | γῆ | tierra | geografía, geología, geometría, apogeo, geólogo
geronto, geri | g | γέρων, γῆρας | anciano, vejez | gerontología, geriatría
gineco, gin | g | γυνή, γυναικός | mujer | ginecología, misógino, andrógino, ginecólogo
glosa, gloto, glota | g | γλῶσσα, γλῶττα | lengua | poliglota, glosario, epiglotis
gono, gonia, gon | g | γωνία | ángulo | polígono, hexágono, diagonal, trigonometría, pentágono
grafo, grafia, graf, grama | g | γράφω | escribir, dibujar | geografía, autógrafo, telegrama, ortografía, biografía, programa, caligrafía, fotografía, pentagrama
helio | g | ἥλιος | sol | heliocéntrico, helio, heliotropo
hemato, hemo, emia | g | αἷμα | sangre | hematología, hemorragia, hemoglobina, anemia, leucemia, hematoma
hetero | g | ἕτερος | otro, distinto | heterogéneo, heterosexual, heterodoxo
hidro, hidr | g | ὕδωρ | agua | hidrógeno, hidroavión, deshidratar, hidráulica, hidrofobia
hipno | g | ὕπνος | sueño | hipnosis, hipnotizar
hipo | g | ἵππος | caballo | hipopótamo, hipódromo, hípica
homo, homeo | g | ὁμός | igual | homogéneo, homónimo, homosexual, homólogo
iatria, iatra, iatr | g | ἰατρός | médico | pediatra, psiquiatra, geriatría, pediatría, psiquiatría
icono | g | εἰκών | imagen | iconografía, iconoclasta, icono
iso | g | ἴσος | igual | isósceles, isotermo, isótopo, isobara
-itis | g | -ῖτις | inflamación | gastritis, otitis, artritis, dermatitis, bronquitis
latria, latra | g | λατρεία | adoración | idolatría, idólatra, egolatría
leuco, leuc | g | λευκός | blanco | leucocito, leucemia
lito, litico, lit | g | λίθος | piedra | neolítico, monolito, litografía, paleolítico, litosfera, megalito
logo, logia, log | g | λόγος | palabra, razón, estudio | biología, diálogo, monólogo, psicólogo, catálogo, lógica, prólogo, geología, etimología
mancia | g | μαντεία | adivinación | quiromancia, nigromancia, cartomancia
mania, mano | g | μανία | locura | megalomanía, melómano, cleptomanía, pirómano
melo, mel | g | μέλος | canto | melodía, melómano, melodrama
metro, metria, metr | g | μέτρον | medida | termómetro, geometría, perímetro, simetría, diámetro, cronómetro, trigonometría
miso, mis | g | μῖσος | odio | misógino, misántropo, misoginia
mito | g | μῦθος | relato | mitología, mitómano
morfo, morfosis, morf | g | μορφή | forma | morfología, metamorfosis, amorfo, polimorfo
nauta, nautic | g | ναύτης | marinero | astronauta, náutica, cosmonauta, argonauta
necro | g | νεκρός | muerto | necrópolis, necrología, necrófago
neuro, neur | g | νεῦρον | nervio | neurología, neurona, neuralgia, neurólogo
nomo, nomia, nom | g | νόμος | ley, norma | economía, astronomía, autónomo, autonomía, gastronomía, astrónomo
odonto, odont | g | ὀδούς, ὀδόντος | diente | odontología, odontólogo, ortodoncia
odo | g | ὁδός | camino | éxodo, método, periodo
oftalmo, oftalm | g | ὀφθαλμός | ojo | oftalmología, oftalmólogo
onimo, onim, onomat, onomast | g | ὄνομα | nombre | sinónimo, anónimo, seudónimo, topónimo, onomatopeya, antónimo, homónimo, onomástica
orto | g | ὀρθός | recto, correcto | ortografía, ortodoxo, ortopedia, ortodoncia, ortogonal
osteo | g | ὀστέον | hueso | osteoporosis, osteópata
oto, ot | g | οὖς, ὠτός | oído | otitis, otorrino
paido, pedo, pedi, ped, pedia | g | παῖς, παιδός | niño | pedagogo, pediatra, pedagogía, ortopedia, enciclopedia, pediatría
pato, patia, pat | g | πάθος | sentimiento, enfermedad | simpatía, patología, telepatía, apatía, psicópata, antipatía, patógeno
piro | g | πῦρ | fuego | pirotecnia, pirómano
podo, pod, pode | g | πούς, ποδός | pie | trípode, cefalópodo, podólogo, antípoda, podología
polis, polita, poli | g | πόλις | ciudad | acrópolis, metrópoli, necrópolis, política, policía, cosmopolita
psico, psiqu | g | ψυχή | alma, mente | psicología, psiquiatra, psicólogo, psicópata, psiquiatría
potamo, potam | g | ποταμός | río | hipopótamo, Mesopotamia
ptero, pter | g | πτερόν | ala | helicóptero, pterodáctilo, díptero
quiro | g | χείρ | mano | quiromancia, quirófano, quiropráctico
rino, rin | g | ῥίς, ῥινός | nariz | rinoceronte, rinitis, otorrino
scopio, scopia, scop | g | σκοπέω | mirar | telescopio, microscopio, endoscopia, periscopio
sema, semia, sem | g | σῆμα | señal, significado | semáforo, semántica, polisemia
sofia, sofo, sof | g | σοφία | sabiduría | filosofía, filósofo, sofista
soma, somat | g | σῶμα | cuerpo | cromosoma, somático
taqui | g | ταχύς | rápido | taquicardia, taquigrafía
tafio, taf | g | τάφος | tumba | epitafio, cenotafio
tanato, tanas | g | θάνατος | muerte | eutanasia, tanatorio
teatro | g | θέατρον | lugar para mirar | teatro, anfiteatro
teca | g | θήκη | caja, depósito | biblioteca, discoteca, hemeroteca, pinacoteca
tecno, tecnia, tecn | g | τέχνη | arte, oficio | tecnología, pirotecnia, politécnico, técnica, tecnocracia
teo, teis, te | g | θεός | dios | teología, ateo, politeísmo, monoteísmo, panteón, teocracia, panteísmo
terapia, terapeut | g | θεραπεία | cuidado | fisioterapia, terapeuta, quimioterapia
termo, termia, term | g | θερμός | caliente | termómetro, hipotermia, isotermo, exotérmico, termas
tesis | g | θέσις | acción de poner | síntesis, hipótesis, antítesis, fotosíntesis, tesis
tipo, tip | g | τύπος | golpe, huella, modelo | prototipo, tipografía, arquetipo
tomo, tomia, tom | g | τομή | corte | átomo, anatomía, dicotomía
topo, topia, top | g | τόπος | lugar | topografía, topónimo, utopía, isótopo
tropo, trop | g | τρόπος | giro, vuelta | heliotropo, trópico, filántropo
xeno | g | ξένος | extranjero | xenofobia, xenófobo
xilo | g | ξύλον | madera | xilófono, xilografía
zoo, zo | g | ζῷον | animal | zoología, protozoo, zoológico
aristo | g | ἄριστος | el mejor | aristocracia, aristócrata
pluto | g | πλοῦτος | riqueza | plutocracia
pinaco | g | πίναξ | cuadro, tabla | pinacoteca
claustro | l | *claustrum* | cierre, lugar cerrado | claustrofobia, claustro
agora | g | ἀγορά | plaza pública | agorafobia
ambi- | l | *ambo* | los dos | ambidiestro, ambivalente
bi-, bis- | l | *bis* | dos, dos veces | bicicleta, bilingüe, bisnieto, bípedo, bimotor
centi- | l | *centum* | cien, centésima parte | centímetro, centígrado
circun-, circum- | l | *circum* | alrededor | circunferencia, circunvalación
con-, com-, co- | l | *cum* | con, juntos | convivir, compadre, cooperar
equi- | l | *aequus* | igual | equilibrio, equidistante, equivalente
ex- | l | *ex* | fuera, que ya no es | exportar, excavar, extraer
extra- | l | *extra* | fuera de | extraterrestre, extraordinario
infra- | l | *infra* | debajo | infrarrojo, infraestructura, infrahumano
inter- | l | *inter* | entre | internacional, intercambio, intercostal
intra-, intro- | l | *intra* | dentro | intravenoso, introducir, introvertido
multi- | l | *multus* | muchos | multitud, multimillonario, multinacional
omni- | l | *omnis* | todo | omnívoro, omnipotente, omnipresente
pluri- | l | *plus, pluris* | varios | pluriempleo, plurilingüe
post-, pos- | l | *post* | después | posguerra, posponer, postdata
pre- | l | *prae* | delante, antes | prehistoria, prefijo, prever
retro- | l | *retro* | hacia atrás | retrovisor, retroceder, retrógrado
semi- | l | *semi-* | medio | semicírculo, semidiós, semifinal
sub- | l | *sub* | debajo | submarino, subterráneo, subsuelo
super-, supra-, sobre- | l | *super, supra* | encima | superponer, supranacional, superficie
trans-, tras- | l | *trans* | al otro lado, a través | transatlántico, transportar, trasladar
ultra- | l | *ultra* | más allá | ultramar, ultravioleta
uni- | l | *unus* | uno | uniforme, unicornio, unilateral, universo
vice-, viz- | l | *vice* | en lugar de | vicepresidente, vizconde, virrey
agri | l | *ager, agri* | campo | agricultura, agrícola
acue, acui, acua | l | *aqua* | agua | acueducto, acuífero, acuático
api | l | *apis* | abeja | apicultura, apicultor
cida, cidio | l | *caedo* | matar | homicida, insecticida, suicidio, herbicida, genocidio
cola | l | *colo* | cultivar, habitar | agrícola, vinícola, arborícola
cornio | l | *cornu* | cuerno | unicornio
cultura, cultor | l | *colo, cultum* | cultivar | agricultura, apicultura, viticultura
ducto, ducir, duct | l | *duco* | conducir | acueducto, conducir, viaducto, oleoducto
fero, fera, ferencia, ferir | l | *fero* | llevar | mamífero, acuífero, circunferencia, transferir
forme, form | l | *forma* | forma | uniforme, cuneiforme, deforme
frater, fratri | l | *frater* | hermano | fraterno, fratricida, fraternidad
fugo, fuga | l | *fugio* | huir | centrífugo, prófugo, ignífugo
igni | l | *ignis* | fuego | ignífugo, ígneo
homi | l | *homo, hominis* | hombre | homicida, homínido
loco, loc | l | *locus* | lugar | local, localidad, dislocar
matri, mater | l | *mater, matris* | madre | matriarcado, materno, matrimonio
patri, pater | l | *pater, patris* | padre | patria, paterno, patrimonio
ocul | l | *oculus* | ojo | oculista, ocular, monóculo
-paro, -para | l | *pario* | parir, producir | ovíparo, vivíparo, primípara
pedo, pede, pedes | l | *pes, pedis* | pie | bípedo, cuadrúpedo, pedestre
petr | l | *petra* | piedra (del griego πέτρα) | petróleo, petrificar
pisci | l | *piscis* | pez | piscina, piscifactoría
puer, pueri | l | *puer* | niño | pueril, puericultura
rupt | l | *rumpo* | romper | erupción, ruptura, interrupción
sono, son | l | *sonus* | sonido | sonoro, unísono, resonar
terr | l | *terra* | tierra | subterráneo, extraterrestre, terrestre
urb | l | *urbs* | ciudad | urbano, urbanismo, suburbio
vid, vis | l | *video* | ver | televisión, visible, evidente
vivi, viv | l | *vivus* | vivo | vivíparo, vivisección, revivir
voro, vor | l | *voro* | devorar, comer | carnívoro, herbívoro, omnívoro, insectívoro
`, LATINISMOS: String.raw`
a posteriori | después de la experiencia, una vez visto el resultado | El precio se ajustó *a posteriori*.
a priori | antes de la experiencia, de entrada | *A priori*, parece buena idea.
ab ovo | desde el huevo: desde el principio del todo | Lo contó *ab ovo*.
ad hoc | para esto: hecho para un caso concreto | Crearon una comisión *ad hoc*.
ad hominem | contra la persona: el argumento que ataca a quien habla y no a lo que dice | Es un argumento *ad hominem*.
ad infinitum | hasta el infinito, sin fin | Podríamos seguir *ad infinitum*.
ad libitum | a gusto de cada uno; en música, con libertad | El solo es *ad libitum*.
alea iacta est; alea jacta est | la suerte está echada: ya no hay vuelta atrás. Se atribuye a César al cruzar el Rubicón | He entregado el examen: *alea iacta est*.
alias | de otro modo: por otro nombre | Doménikos Theotokópoulos, *alias* el Greco.
alma mater | madre que alimenta: la universidad donde se ha estudiado | Volvió a su *alma mater* como profesora.
alter ego | otro yo: la persona en quien se confía del todo, o el personaje en el que se retrata un autor | Es el *alter ego* de la novelista.
ante meridiem; a. m. | antes del mediodía | El tren sale a las 7 a. m.
aurea mediocritas | dorada medianía: contentarse con lo justo, sin excesos. Es un tópico de Horacio | La oda alaba la *aurea mediocritas*.
bis | dos veces: otra vez | El público pidió un *bis*.
carpe diem | coge el día: aprovecha el momento, porque pasa. Es de Horacio | El soneto trata el *carpe diem*.
casus belli | motivo de guerra | El atentado de Sarajevo fue el *casus belli*.
cogito ergo sum; cogito, ergo sum | pienso, luego existo. Es de Descartes | Descartes parte del *cogito ergo sum*.
conditio sine qua non; condicio sine qua non; sine qua non | condición sin la cual no: algo imprescindible | Aprobar es *conditio sine qua non*.
corpus | cuerpo: conjunto de textos o de datos | El *corpus* de la tesis son cien cartas.
curriculum vitae; currículum | carrera de la vida: los estudios y trabajos de una persona | Envía tu *curriculum vitae*.
de facto | de hecho, aunque la ley no lo diga. Lo contrario es *de iure* | Gobernaba *de facto*.
de iure | de derecho, según la ley | *De iure*, el cargo era de otra persona.
deficit; déficit | falta: cuando los gastos superan a los ingresos | El *déficit* bajó.
do ut des | doy para que des: un favor a cambio de otro | La política como *do ut des*.
dura lex sed lex; dura lex, sed lex | la ley es dura, pero es la ley | Había que cumplirla: *dura lex, sed lex*.
ecce homo | he aquí el hombre: las palabras de Pilatos al enseñar a Jesús. También, la imagen de Cristo herido | Un *ecce homo* de Morales.
ergo | luego, por tanto | Llueve, *ergo* me mojo.
errare humanum est | equivocarse es humano | No pasa nada: *errare humanum est*.
et alii; et al. | y otros: se pone tras el primer autor cuando hay varios | García *et al.*, 2020.
et cetera; etcétera; etc. | y lo demás | Lápiz, goma, etc.
ex abrupto | de golpe, sin preparación. De ahí, «exabrupto» | Empezó *ex abrupto*.
ex aequo | con el mismo mérito: cuando dos comparten un premio | Premio *ex aequo*.
ex cathedra | desde la cátedra: con tono de quien no admite réplica | Habla siempre *ex cathedra*.
ex libris | de los libros de: la marca que dice de quién es un libro | Un *ex libris* con su nombre.
ex nihilo | de la nada | Nada sale *ex nihilo*.
ex profeso | a propósito, con esa intención | Vino *ex profeso*.
excelsior | más alto |
exempli gratia; e. g. | por ejemplo |
fiat lux | hágase la luz. Son palabras del Génesis |
grosso modo | a grandes rasgos, sin detalles. Se dice sin «a» delante | *Grosso modo*, son mil.
habeas corpus | que tengas tu cuerpo: el derecho de quien está detenido a que un juez vea pronto si la detención es legal | Pidió el *habeas corpus*.
hic et nunc | aquí y ahora |
homo homini lupus | el hombre es un lobo para el hombre. Es de Plauto, y la usó Hobbes |
homo sapiens | hombre sabio: el nombre científico de nuestra especie |
honoris causa | por razón de honor: el doctorado que se da como homenaje | Doctora *honoris causa*.
horror vacui | miedo al vacío: llenar de adornos toda la superficie | El *horror vacui* del Barroco.
ibidem; ibídem | en el mismo lugar: en las citas, la misma obra que la anterior |
id est; i. e. | esto es, es decir |
idem; ídem | lo mismo |
imprimatur | imprímase: el permiso para publicar |
in albis | en blanco: sin entender o sin saber nada | Me quedé *in albis*.
in articulo mortis | en el momento de la muerte | Se casaron *in articulo mortis*.
in dubio pro reo | en la duda, a favor del acusado |
in extremis | en el último momento | Empataron *in extremis*.
in fraganti; in flagranti | en el momento mismo de cometer la falta | Lo pillaron *in fraganti*.
in illo tempore | en aquel tiempo: hace mucho |
in medias res | en medio del asunto: empezar a contar por la mitad de la historia | La *Ilíada* empieza *in medias res*.
in memoriam | en recuerdo de |
in situ | en el sitio mismo | Lo analizaron *in situ*.
in vino veritas | en el vino está la verdad |
in vitro | en el vidrio: hecho en el laboratorio | Fecundación *in vitro*.
in vivo | en el ser vivo |
incipit; íncipit | empieza: las primeras palabras de un texto |
inter nos | entre nosotros |
ipso facto | por el hecho mismo: en el acto | Lo echaron *ipso facto*.
lapsus | resbalón: un despiste | Fue un *lapsus*.
lapsus linguae | un error al hablar |
lapsus calami | un error al escribir |
locus amoenus | lugar agradable: el tópico del prado con sombra, agua y pájaros |
magna cum laude; cum laude | con alabanza: la nota más alta de una tesis | Sobresaliente *cum laude*.
magister dixit | lo ha dicho el maestro: argumento que solo se apoya en quién lo dice |
manu militari | con mano militar: por la fuerza |
mare magnum; maremágnum | mar grande: confusión, mucha cosa revuelta |
mea culpa | por mi culpa: reconocer un error | Entonó el *mea culpa*.
memento mori | recuerda que vas a morir |
mens sana in corpore sano | mente sana en cuerpo sano. Es de Juvenal |
modus operandi | manera de actuar | El ladrón repetía su *modus operandi*.
modus vivendi | manera de vivir, o acuerdo para convivir |
motu proprio | por propia iniciativa. Se dice sin «de» delante | Lo hizo *motu proprio*.
mutatis mutandis | cambiando lo que haya que cambiar |
nihil obstat | nada se opone |
non grata; persona non grata | no bien recibida: la persona a la que un país o una ciudad rechaza |
non plus ultra | no más allá: lo mejor que hay |
nota bene; N. B. | fíjate bien |
o tempora, o mores; o tempora o mores | ¡qué tiempos, qué costumbres! Es de Cicerón |
odi et amo | odio y amo. Es de Catulo |
omnia vincit amor | el amor lo vence todo. Es de Virgilio |
opera prima | primera obra de un autor | Su *opera prima* ganó un Goya.
panem et circenses | pan y circo: lo que se da al pueblo para que no proteste. Es de Juvenal |
pater familias | el padre de familia, con autoridad sobre toda la casa |
pax romana | la paz de unos dos siglos que empieza con Augusto |
peccata minuta | faltas pequeñas: algo sin importancia |
per capita; per cápita | por cabeza: por persona | Renta *per cápita*.
per se | por sí mismo | No es malo *per se*.
post data; posdata; P. D. | después de la fecha: lo que se añade al acabar una carta |
post meridiem; p. m. | después del mediodía |
post mortem | después de la muerte |
primus inter pares | el primero entre iguales |
pro domo sua | en su propio beneficio |
quid pro quo | una cosa por otra: confusión, o intercambio de favores |
quorum; quórum | de los cuales: el número de asistentes que hace falta para votar | No hubo *quórum*.
quo vadis | ¿adónde vas? |
rara avis | ave rara: persona o cosa poco común | Es una *rara avis*.
referendum; referéndum | lo que ha de consultarse: votación sobre una ley o una decisión |
requiem; réquiem | descanso: la misa y la música por los difuntos |
rigor mortis | la rigidez de la muerte |
sic | así: se pone entre paréntesis cuando se copia algo tal cual, con su error |
sine die | sin día: sin fecha fijada | Se aplaza *sine die*.
sit tibi terra levis; S. T. T. L. | que la tierra te sea leve: se ponía en las tumbas romanas |
statu quo | en el estado en que: la situación tal como está ahora | Defendía el *statu quo*.
stricto sensu | en sentido estricto. Lo contrario es *lato sensu* |
sub iudice | bajo el juez: pendiente de que un juez decida | El caso está *sub iudice*.
sui generis | de su propio género: muy particular | Una comedia *sui generis*.
summum | lo más alto | Es el *summum* de la elegancia.
superavit; superávit | sobró: cuando los ingresos superan a los gastos |
tabula rasa | tabla borrada: empezar de cero, o la mente sin nada escrito | Hizo *tabula rasa*.
tempus fugit | el tiempo huye. Sale de un verso de Virgilio |
ubi sunt | ¿dónde están?: el tópico que pregunta por los que ya murieron | Las *Coplas* de Manrique usan el *ubi sunt*.
ultimatum; ultimátum | última propuesta, con amenaza si no se acepta |
urbi et orbi | a la ciudad y al mundo: a todas partes. Es la bendición del papa |
vade retro | vete atrás: expresa rechazo |
veni, vidi, vici; veni vidi vici | llegué, vi, vencí. Es de César |
verbi gratia; v. g. | por ejemplo |
versus | contra. En latín quería decir «hacia» |
veto | prohíbo |
via crucis; viacrucis | camino de la cruz: sufrimiento largo |
vice versa; viceversa | al revés |
vox populi | la voz del pueblo: lo que todo el mundo sabe | Es *vox populi* que se van.
`, EVOLUCION: String.raw`
lupum | lobo | lupu: cae la *-m* final > lupo: la *-u* final pasa a *-o* > lopo: la *u* breve tónica pasa a *o* > lobo: la *-p-* entre vocales se hace *b*
rotam | rueda | rota: cae la *-m* final > roda: la *-t-* entre vocales se hace *d* > rueda: la *o* breve tónica se abre en *ue*
vitam | vida | vita: cae la *-m* final > vida: la *-t-* entre vocales se hace *d*
amicum | amigo | amicu: cae la *-m* final > amico: la *-u* final pasa a *-o* > amigo: la *-c-* entre vocales se hace *g*
aurum | oro | auru: cae la *-m* final > auro: la *-u* final pasa a *-o* > oro: *au* se cierra en *o*
taurum | toro | tauru: cae la *-m* final > tauro: la *-u* final pasa a *-o* > toro: *au* se cierra en *o*
maurum | moro | mauru: cae la *-m* final > mauro: la *-u* final pasa a *-o* > moro: *au* se cierra en *o*
causam | cosa | causa: cae la *-m* final > cosa: *au* se cierra en *o*
paucum | poco | paucu: cae la *-m* final > pauco: la *-u* final pasa a *-o* > poco: *au* se cierra en *o*. La *-c-* no se hace *g* porque iba detrás de *au*
pauperem | pobre | paupere: cae la *-m* final > paupre: cae la vocal que va tras la tónica > paubre: la *p* se hace *b* ante *r* > pobre: *au* se cierra en *o*
portam | puerta | porta: cae la *-m* final > puerta: la *o* breve tónica se abre en *ue*
terram | tierra | terra: cae la *-m* final > tierra: la *e* breve tónica se abre en *ie*
petram | piedra | petra: cae la *-m* final > pedra: la *-t-* se hace *d* ante *r* > piedra: la *e* breve tónica se abre en *ie*
bonum | bueno | bonu: cae la *-m* final > bono: la *-u* final pasa a *-o* > bueno: la *o* breve tónica se abre en *ue*
novum | nuevo | novu: cae la *-m* final > novo: la *-u* final pasa a *-o* > nuevo: la *o* breve tónica se abre en *ue*
focum | fuego | focu: cae la *-m* final > foco: la *-u* final pasa a *-o* > fogo: la *-c-* entre vocales se hace *g* > fuego: la *o* breve tónica se abre en *ue*. La *f-* se queda porque va ante *ue*
corvum | cuervo | corvu: cae la *-m* final > corvo: la *-u* final pasa a *-o* > cuervo: la *o* breve tónica se abre en *ue*
pontem | puente | ponte: cae la *-m* final > puente: la *o* breve tónica se abre en *ue*
fontem | fuente | fonte: cae la *-m* final > fuente: la *o* breve tónica se abre en *ue*. La *f-* se queda porque va ante *ue*
mortem | muerte | morte: cae la *-m* final > muerte: la *o* breve tónica se abre en *ue*
ventum | viento | ventu: cae la *-m* final > vento: la *-u* final pasa a *-o* > viento: la *e* breve tónica se abre en *ie*
ferrum | hierro | ferru: cae la *-m* final > ferro: la *-u* final pasa a *-o* > fierro: la *e* breve tónica se abre en *ie* > hierro: la *f-* inicial pasa a *h-*
septem | siete | septe: cae la *-m* final > sete: el grupo *-pt-* se queda en *t* > siete: la *e* breve tónica se abre en *ie*
novem | nueve | nove: cae la *-m* final > nueve: la *o* breve tónica se abre en *ue*
decem | diez | dece: cae la *-m* final > dec: cae la *-e* final > diec: la *e* breve tónica se abre en *ie* > diez: la *-c* que queda al final se escribe *z*
pedem | pie | pede: cae la *-m* final > piede: la *e* breve tónica se abre en *ie* > piee: la *-d-* entre vocales se pierde > pie: las dos vocales iguales se juntan
equam | yegua | equa: cae la *-m* final > egua: la *-qu-* entre vocales se hace *gu* > yegua: la *e* breve tónica se abre en *ie*, que al principio de palabra se escribe *ye*
leporem | liebre | lepore: cae la *-m* final > lepre: cae la vocal que va tras la tónica > lebre: la *p* se hace *b* ante *r* > liebre: la *e* breve tónica se abre en *ie*
populum | pueblo | populu: cae la *-m* final > populo: la *-u* final pasa a *-o* > poplo: cae la vocal que va tras la tónica > poblo: la *p* se hace *b* ante *l* > pueblo: la *o* breve tónica se abre en *ue*
hominem | hombre | homine: cae la *-m* final > homne: cae la vocal que va tras la tónica > homre: el grupo *-mn-* se cambia en *-mr-* > hombre: entre *m* y *r* aparece una *b*
nomen; nominem | nombre | nomine: el latín hablado alargó la palabra > nomne: cae la vocal que va tras la tónica > nomre: el grupo *-mn-* se cambia en *-mr-* > nombre: entre *m* y *r* aparece una *b*
feminam | hembra | femina: cae la *-m* final > femna: cae la vocal que va tras la tónica > femra: el grupo *-mn-* se cambia en *-mr-* > fembra: entre *m* y *r* aparece una *b* > hembra: la *f-* inicial pasa a *h-*
plenum | lleno | plenu: cae la *-m* final > pleno: la *-u* final pasa a *-o* > lleno: *pl-* inicial da *ll-*
planum | llano | planu: cae la *-m* final > plano: la *-u* final pasa a *-o* > llano: *pl-* inicial da *ll-*
plagam | llaga | plaga: cae la *-m* final > llaga: *pl-* inicial da *ll-*
pluviam | lluvia | pluvia: cae la *-m* final > lluvia: *pl-* inicial da *ll-*
plorare | llorar | plorar: cae la *-e* final tras *r* > llorar: *pl-* inicial da *ll-*
clamare | llamar | clamar: cae la *-e* final tras *r* > llamar: *cl-* inicial da *ll-*
clavem | llave | clave: cae la *-m* final > llave: *cl-* inicial da *ll-*
flammam | llama | flamma: cae la *-m* final > flama: la *-mm-* doble se queda en una > llama: *fl-* inicial da *ll-*
noctem | noche | nocte: cae la *-m* final > noche: *-ct-* da *-ch-*
lactem | leche | lacte: cae la *-m* final > lecte: la *a* se cierra en *e* por influencia de *-ct-* > leche: *-ct-* da *-ch-*
lectum | lecho | lectu: cae la *-m* final > lecto: la *-u* final pasa a *-o* > lecho: *-ct-* da *-ch-*
tectum | techo | tectu: cae la *-m* final > tecto: la *-u* final pasa a *-o* > techo: *-ct-* da *-ch-*
factum | hecho | factu: cae la *-m* final > facto: la *-u* final pasa a *-o* > fecto: la *a* se cierra en *e* por influencia de *-ct-* > fecho: *-ct-* da *-ch-* > hecho: la *f-* inicial pasa a *h-*
octo | ocho | ocho: *-ct-* da *-ch-*
pectus | pecho | pectu: la *-s* final se toma por un plural y cae > pecto: la *-u* final pasa a *-o* > pecho: *-ct-* da *-ch-*
strictum | estrecho | strictu: cae la *-m* final > stricto: la *-u* final pasa a *-o* > estricto: ante *s-* seguida de consonante aparece una *e-* > estrecto: la *i* breve tónica pasa a *e* > estrecho: *-ct-* da *-ch-*
directum | derecho | directu: cae la *-m* final > directo: la *-u* final pasa a *-o* > derecto: la *i* átona pasa a *e* > derecho: *-ct-* da *-ch-*
multum | mucho | multu: cae la *-m* final > multo: la *-u* final pasa a *-o* > mucho: *-ult-* da *-uch-*
cultellum | cuchillo | cultellu: cae la *-m* final > cultello: la *-u* final pasa a *-o* > cuchello: *-ult-* da *-uch-* > cuchiello: la *e* breve tónica se abre en *ie* > cuchillo: *-iello* se reduce a *-illo*
castellum | castillo | castellu: cae la *-m* final > castello: la *-u* final pasa a *-o* > castiello: la *e* breve tónica se abre en *ie* > castillo: *-iello* se reduce a *-illo*
sellam | silla | sella: cae la *-m* final > siella: la *e* breve tónica se abre en *ie* > silla: *-iella* se reduce a *-illa*
caballum | caballo | caballu: cae la *-m* final > caballo: la *-u* final pasa a *-o*, y la *-ll-* pasa a sonar como la nuestra
capillum | cabello | capillu: cae la *-m* final > capillo: la *-u* final pasa a *-o* > cabillo: la *-p-* entre vocales se hace *b* > cabello: la *i* breve tónica pasa a *e*
filium | hijo | filiu: cae la *-m* final > filio: la *-u* final pasa a *-o* > fijo: *-li-* ante vocal da *j* > hijo: la *f-* inicial pasa a *h-*
folia | hoja | foja: *-li-* ante vocal da *j* > hoja: la *f-* inicial pasa a *h-*
mulierem | mujer | muliere: cae la *-m* final > mulier: cae la *-e* final tras *r* > mujer: *-li-* ante vocal da *j*
alium | ajo | aliu: cae la *-m* final > alio: la *-u* final pasa a *-o* > ajo: *-li-* ante vocal da *j*
paleam | paja | palea: cae la *-m* final > palia: la *e* ante vocal pasa a sonar *i* > paja: *-li-* ante vocal da *j*
consilium | consejo | consiliu: cae la *-m* final > consilio: la *-u* final pasa a *-o* > conselio: la *i* breve tónica pasa a *e* > consejo: *-li-* ante vocal da *j*
meliorem | mejor | meliore: cae la *-m* final > melior: cae la *-e* final tras *r* > mejor: *-li-* ante vocal da *j*
oculum | ojo | oculu: cae la *-m* final > oculo: la *-u* final pasa a *-o* > oclo: cae la vocal que va tras la tónica > ojo: *-c'l-* da *j*
auriculam | oreja | auricula: cae la *-m* final > oricula: *au* se cierra en *o* > oricla: cae la vocal que va tras la tónica > orecla: la *i* breve tónica pasa a *e* > oreja: *-c'l-* da *j*
speculum | espejo | speculu: cae la *-m* final > speculo: la *-u* final pasa a *-o* > especulo: ante *s-* seguida de consonante aparece una *e-* > especlo: cae la vocal que va tras la tónica > espejo: *-c'l-* da *j*
apiculam | abeja | apicula: cae la *-m* final > apicla: cae la vocal que va tras la tónica > abicla: la *-p-* entre vocales se hace *b* > abecla: la *i* breve tónica pasa a *e* > abeja: *-c'l-* da *j*
oviculam | oveja | ovicula: cae la *-m* final > ovicla: cae la vocal que va tras la tónica > ovecla: la *i* breve tónica pasa a *e* > oveja: *-c'l-* da *j*
vetulum | viejo | vetulu: cae la *-m* final > vetulo: la *-u* final pasa a *-o* > vetlo: cae la vocal que va tras la tónica > veclo: *-t'l-* se confunde con *-c'l-* > vejo: *-c'l-* da *j* > viejo: la *e* breve tónica se abre en *ie*
tegulam | teja | tegula: cae la *-m* final > tegla: cae la vocal que va tras la tónica > teja: *-g'l-* da *j*
tabulam | tabla | tabula: cae la *-m* final > tabla: cae la vocal que va tras la tónica
insulam | isla | insula: cae la *-m* final > isula: *-ns-* se queda en *s* > isla: cae la vocal que va tras la tónica
mensam | mesa | mensa: cae la *-m* final > mesa: *-ns-* se queda en *s*
sponsum | esposo | sponsu: cae la *-m* final > sponso: la *-u* final pasa a *-o* > esponso: ante *s-* seguida de consonante aparece una *e-* > esposo: *-ns-* se queda en *s*
ursum | oso | ursu: cae la *-m* final > urso: la *-u* final pasa a *-o* > orso: la *u* breve tónica pasa a *o* > oso: *-rs-* se queda en *s*
vineam | viña | vinea: cae la *-m* final > vinia: la *e* ante vocal pasa a sonar *i* > viña: *-ni-* ante vocal da *ñ*
seniorem | señor | seniore: cae la *-m* final > senior: cae la *-e* final tras *r* > señor: *-ni-* ante vocal da *ñ*
hispaniam | España | hispania: cae la *-m* final > ispania: la *h-* ya no sonaba > espania: la *i-* inicial pasa a *e-* > españa: *-ni-* ante vocal da *ñ*
araneam | araña | aranea: cae la *-m* final > arania: la *e* ante vocal pasa a sonar *i* > araña: *-ni-* ante vocal da *ñ*
annum | año | annu: cae la *-m* final > anno: la *-u* final pasa a *-o* > año: *-nn-* da *ñ*
damnum | daño | damnu: cae la *-m* final > damno: la *-u* final pasa a *-o* > daño: *-mn-* da *ñ*
somnum | sueño | somnu: cae la *-m* final > somno: la *-u* final pasa a *-o* > soño: *-mn-* da *ñ* > sueño: la *o* breve tónica se abre en *ue*
autumnum | otoño | autumnu: cae la *-m* final > autumno: la *-u* final pasa a *-o* > otumno: *au* se cierra en *o* > otomno: la *u* breve tónica pasa a *o* > otoño: *-mn-* da *ñ*
lignum | leño | lignu: cae la *-m* final > ligno: la *-u* final pasa a *-o* > legno: la *i* breve tónica pasa a *e* > leño: *-gn-* da *ñ*
pugnum | puño | pugnu: cae la *-m* final > pugno: la *-u* final pasa a *-o* > puño: *-gn-* da *ñ*
stellam | estrella | stella: cae la *-m* final > estella: ante *s-* seguida de consonante aparece una *e-* > estrella: se añade una *r*, quizá por parecido con *astrum*
scholam | escuela | schola: cae la *-m* final > escola: ante *s-* seguida de consonante aparece una *e-*, y la *h* no sonaba > escuela: la *o* breve tónica se abre en *ue*
spatham | espada | spatha: cae la *-m* final > espata: ante *s-* seguida de consonante aparece una *e-*, y la *h* no sonaba > espada: la *-t-* entre vocales se hace *d*
scutum | escudo | scutu: cae la *-m* final > scuto: la *-u* final pasa a *-o* > escuto: ante *s-* seguida de consonante aparece una *e-* > escudo: la *-t-* entre vocales se hace *d*
stare | estar | star: cae la *-e* final tras *r* > estar: ante *s-* seguida de consonante aparece una *e-*
fabulare | hablar | fabular: cae la *-e* final tras *r* > fablar: cae la *u*, que no lleva el acento > hablar: la *f-* inicial pasa a *h-*
facere | hacer | facer: cae la *-e* final tras *r* > hacer: la *f-* inicial pasa a *h-*
farinam | harina | farina: cae la *-m* final > harina: la *f-* inicial pasa a *h-*
formicam | hormiga | formica: cae la *-m* final > formiga: la *-c-* entre vocales se hace *g* > hormiga: la *f-* inicial pasa a *h-*
fumum | humo | fumu: cae la *-m* final > fumo: la *-u* final pasa a *-o* > humo: la *f-* inicial pasa a *h-*
furnum | horno | furnu: cae la *-m* final > furno: la *-u* final pasa a *-o* > forno: la *u* breve tónica pasa a *o* > horno: la *f-* inicial pasa a *h-*
filum | hilo | filu: cae la *-m* final > filo: la *-u* final pasa a *-o* > hilo: la *f-* inicial pasa a *h-*
ficum | higo | ficu: cae la *-m* final > fico: la *-u* final pasa a *-o* > figo: la *-c-* entre vocales se hace *g* > higo: la *f-* inicial pasa a *h-*
fungum | hongo | fungu: cae la *-m* final > fungo: la *-u* final pasa a *-o* > fongo: la *u* breve tónica pasa a *o* > hongo: la *f-* inicial pasa a *h-*
totum | todo | totu: cae la *-m* final > toto: la *-u* final pasa a *-o* > todo: la *-t-* entre vocales se hace *d*
latus | lado | latu: la *-s* final se toma por un plural y cae > lato: la *-u* final pasa a *-o* > lado: la *-t-* entre vocales se hace *d*
lacum | lago | lacu: cae la *-m* final > laco: la *-u* final pasa a *-o* > lago: la *-c-* entre vocales se hace *g*
securum | seguro | securu: cae la *-m* final > securo: la *-u* final pasa a *-o* > seguro: la *-c-* entre vocales se hace *g*
aquam | agua | aqua: cae la *-m* final > agua: la *-qu-* entre vocales se hace *gu*
catenam | cadena | catena: cae la *-m* final > cadena: la *-t-* entre vocales se hace *d*
monetam | moneda | moneta: cae la *-m* final > moneda: la *-t-* entre vocales se hace *d*
mutare | mudar | mutar: cae la *-e* final tras *r* > mudar: la *-t-* entre vocales se hace *d*
sapere | saber | saper: cae la *-e* final tras *r* > saber: la *-p-* entre vocales se hace *b*
patrem | padre | patre: cae la *-m* final > padre: la *-t-* se hace *d* ante *r*
matrem | madre | matre: cae la *-m* final > madre: la *-t-* se hace *d* ante *r*
capram | cabra | capra: cae la *-m* final > cabra: la *-p-* se hace *b* ante *r*
nigrum | negro | nigru: cae la *-m* final > nigro: la *-u* final pasa a *-o* > negro: la *i* breve tónica pasa a *e*
videre | ver | vedere: la *i* breve pasa a *e* > veder: cae la *-e* final tras *r* > veer: la *-d-* entre vocales se pierde > ver: las dos vocales iguales se juntan
credere | creer | creder: cae la *-e* final tras *r* > creer: la *-d-* entre vocales se pierde
cadere | caer | cader: cae la *-e* final tras *r* > caer: la *-d-* entre vocales se pierde
regalem | real | regale: cae la *-m* final > regal: cae la *-e* final tras *l* > real: la *-g-* entre vocales se pierde
regem | rey | rege: cae la *-m* final > ree: la *-g-* entre vocales se pierde > rey: la segunda *e* pasa a sonar *i*, y se escribe *y*
legem | ley | lege: cae la *-m* final > lee: la *-g-* entre vocales se pierde > ley: la segunda *e* pasa a sonar *i*, y se escribe *y*
rivum | río | rivu: cae la *-m* final > rivo: la *-u* final pasa a *-o* > río: la *-v-* entre vocales se pierde
vocem | voz | voce: cae la *-m* final > voz: cae la *-e* final, y la *c* que queda al final se escribe *z*
lucem | luz | luce: cae la *-m* final > luz: cae la *-e* final, y la *c* que queda al final se escribe *z*
pacem | paz | pace: cae la *-m* final > paz: cae la *-e* final, y la *c* que queda al final se escribe *z*
vicem | vez | vice: cae la *-m* final > vece: la *i* breve tónica pasa a *e* > vez: cae la *-e* final, y la *c* que queda al final se escribe *z*
radicem | raíz | radice: cae la *-m* final > raíce: la *-d-* entre vocales se pierde > raíz: cae la *-e* final, y la *c* que queda al final se escribe *z*
civitatem | ciudad | civitate: cae la *-m* final > civtate: cae la *i*, que no lleva el acento > ciudate: la *v* ante consonante pasa a sonar *u*, y la *t* que la sigue se hace *d* > ciudade: la *-t-* entre vocales se hace *d* > ciudad: cae la *-e* final
veritatem | verdad | veritate: cae la *-m* final > veridade: las dos *t* entre vocales se hacen *d* > verdade: cae la *i*, que no lleva el acento > verdad: cae la *-e* final
bonitatem | bondad | bonitate: cae la *-m* final > bonidade: las dos *t* entre vocales se hacen *d* > bondade: cae la *i*, que no lleva el acento > bondad: cae la *-e* final
rationem | razón | ratione: cae la *-m* final > ration: cae la *-e* final tras *n* > razón: *-ti-* ante vocal da *z*
puteum | pozo | puteu: cae la *-m* final > puteo: la *-u* final pasa a *-o* > poteo: la *u* breve tónica pasa a *o* > pozo: *-te-* ante vocal da *z*
fortiam | fuerza | fortia: cae la *-m* final > forza: *-ti-* ante vocal da *z* > fuerza: la *o* breve tónica se abre en *ue*
brachium | brazo | brachiu: cae la *-m* final > brachio: la *-u* final pasa a *-o* > brazo: *-ci-* ante vocal da *z*, y la *h* no sonaba
lanceam | lanza | lancea: cae la *-m* final > lanza: *-ce-* ante vocal da *z*
radium | rayo | radiu: cae la *-m* final > radio: la *-u* final pasa a *-o* > rayo: *-di-* ante vocal da *y*
hodie | hoy | odie: la *h-* ya no sonaba > oye: *-di-* ante vocal da *y* > hoy: cae la *-e* final. La *h* se escribe por el latín
iocum | juego | iocu: cae la *-m* final > ioco: la *-u* final pasa a *-o* > iogo: la *-c-* entre vocales se hace *g* > jogo: la *i-* ante vocal da *j* > juego: la *o* breve tónica se abre en *ue*
iuvenem | joven | iuvene: cae la *-m* final > iuven: cae la *-e* final tras *n* > juven: la *i-* ante vocal da *j* > joven: la *u* breve tónica pasa a *o*
iustum | justo | iustu: cae la *-m* final > iusto: la *-u* final pasa a *-o* > justo: la *i-* ante vocal da *j*
germanum | hermano | germanu: cae la *-m* final > germano: la *-u* final pasa a *-o* > hermano: la *g-* ante *e* átona se pierde. La *h* es solo de escritura
axem | eje | axe: cae la *-m* final > exe: la *a* se cierra en *e* por influencia de la *x* > eje: la *x*, que sonaba *ks*, da *j*
tempus | tiempo | tempu: la *-s* final se toma por un plural y cae > tempo: la *-u* final pasa a *-o* > tiempo: la *e* breve tónica se abre en *ie*
corpus | cuerpo | corpu: la *-s* final se toma por un plural y cae > corpo: la *-u* final pasa a *-o* > cuerpo: la *o* breve tónica se abre en *ue*
asinum | asno | asinu: cae la *-m* final > asino: la *-u* final pasa a *-o* > asno: cae la vocal que va tras la tónica
alterum | otro | alteru: cae la *-m* final > altero: la *-u* final pasa a *-o* > altro: cae la vocal que va tras la tónica > autro: la *l* ante consonante pasa a sonar *u* > otro: *au* se cierra en *o*
linguam | lengua | lingua: cae la *-m* final > lengua: la *i* breve tónica pasa a *e*
siccum | seco | siccu: cae la *-m* final > sicco: la *-u* final pasa a *-o* > secco: la *i* breve tónica pasa a *e* > seco: la *-cc-* doble se queda en una
buccam | boca | bucca: cae la *-m* final > bocca: la *u* breve tónica pasa a *o* > boca: la *-cc-* doble se queda en una
guttam | gota | gutta: cae la *-m* final > gotta: la *u* breve tónica pasa a *o* > gota: la *-tt-* doble se queda en una
vaccam | vaca | vacca: cae la *-m* final > vaca: la *-cc-* doble se queda en una
pilum | pelo | pilu: cae la *-m* final > pilo: la *-u* final pasa a *-o* > pelo: la *i* breve tónica pasa a *e*
caelum | cielo | caelu: cae la *-m* final > caelo: la *-u* final pasa a *-o* > celo: *ae* suena como una *e* breve > cielo: la *e* breve tónica se abre en *ie*
graecum | griego | graecu: cae la *-m* final > graeco: la *-u* final pasa a *-o* > greco: *ae* suena como una *e* breve > grego: la *-c-* entre vocales se hace *g* > griego: la *e* breve tónica se abre en *ie*
poenam | pena | poena: cae la *-m* final > pena: *oe* pasa a *e*
computare | contar | computar: cae la *-e* final tras *r* > comptar: cae la *u*, que no lleva el acento > contar: el grupo *-mpt-* se queda en *-nt-*
` };
