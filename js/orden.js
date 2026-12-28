/* El orden de las cosas (window.CRONO), para «Preguntar»: «¿qué viene después del Románico?», «¿quién fue antes, Goya o Velázquez?»,
   «¿qué hay entre la metafase y la telofase?», «filósofos en orden», «¿coincidieron Mozart y Beethoven?», «¿cuántos años hay entre…?».
   ESCALAS: cada «@» abre una: id | título | materia | con qué palabras se pide | cómo se presenta | clase (t: tiempo, f: fases de un proceso)
   Cada línea: nombre con su artículo | otras maneras de decirlo (expresión regular, sin tildes) | cuándo, o qué pasa | año en que empieza | materia/leccion; «-», nada
   GENTE: listas de personas; las fechas salen de data/vidas.js. Con «*», las que se estudian una detrás de otra («¿quién viene después de Kant?»).
   Las palabras «en orden» al final de un título son también la pregunta que se propone. Prueba: node pruebas/orden.mjs */
(raiz => {
  'use strict';
  const ESCALAS = String.raw`
@ arte | Los estilos artísticos, en orden | arte | estilos?(?: artisticos?| del arte| de arte)?|movimientos artisticos|(?:periodos|epocas|etapas) (?:del arte|artisticas|artisticos)|historia del arte | En arte | t
el arte prehistórico | prehistoria|arte (?:prehistorico|rupestre|de la prehistoria) | hasta hacia 3000 a. C. | -40000 | arte/primeras-civilizaciones
el arte de Egipto y Mesopotamia | (?:arte (?:de )?)?(?:egipto(?: y mesopotamia)?|egipcio|mesopotamia(?: y egipto)?|mesopotamico) | desde hacia 3000 a. C. | -3000 | arte/zigurats-piramides
el arte griego | (?:arte (?:de )?)?(?:grecia|griego) | siglos VIII a I a. C. | -800 | arte/antigua
el arte romano | (?:arte (?:de )?)?(?:roma|romano) | del siglo III a. C. al V d. C. | -300 | arte/roma-arco
el arte bizantino | (?:arte (?:de )?)?(?:bizancio|bizantino) | su edad de oro es el siglo VI, con Justiniano | 527 | arte/medieval
el Prerrománico | (?:arte )?(?:prerromanico|visigodo|asturiano|mozarabe) | siglos VI a X | 550 | arte/medieval
el Románico | (?:arte |arquitectura )?romanic[oa] | siglos XI y XII | 1000 | arte/romanico
el Gótico | (?:arte |arquitectura )?gotic[oa] | siglos XII a XV | 1140 | arte/gotico
el Renacimiento | (?:arte )?(?:del )?renacimiento|(?:arte )?renacentista|quattrocento|cinquecento | siglos XV y XVI | 1400 | arte/renacimiento-barroco
el Barroco | (?:arte )?(?:del )?barroc[oa] | 1600-1750, más o menos | 1600 | arte/barroco
el Rococó | rococo | 1720-1770, más o menos | 1720 | arte/rococo-neoclasicismo
el Neoclasicismo | neoclasicismo|neoclasico | 1750-1820, más o menos | 1750 | arte/rococo-neoclasicismo
el Romanticismo | romanticismo|romantico | primera mitad del siglo XIX | 1800 | arte/siglo-xix
el Realismo | realismo|realista | desde 1849, con Courbet | 1849 | arte/realismo-manet
el Impresionismo | impresionismo|impresionista | 1874-1886 | 1874 | arte/impresionismo
el Posimpresionismo | pos(?:t)?impresionismo|pos(?:t)?impresionista | 1886-1905, más o menos | 1886 | arte/posimpresionismo
el Fauvismo | fauvismo|fauves? | 1905-1908 | 1905 | arte/vanguardias-clave
el Expresionismo | expresionismo(?: aleman)? | desde 1905 | 1905 | arte/vanguardias-clave
el Cubismo | cubismo | 1907-1914 | 1907 | arte/vanguardias-clave
el Futurismo | futurismo | desde 1909 | 1909 | arte/vanguardias-clave
el Dadaísmo | dadaismo|dada | 1916-1923, más o menos | 1916 | arte/dada-surrealismo
el Surrealismo | surrealismo | desde 1924 | 1924 | arte/dada-surrealismo
el Expresionismo abstracto | expresionismo abstracto | años cuarenta y cincuenta | 1945 | arte/arte-actual
el Pop Art | pop art|arte pop | años cincuenta y sesenta | 1955 | arte/arte-actual
@ letras | Los movimientos de la literatura española, en orden | lengua | (?:movimientos|epocas|periodos|etapas|corrientes) (?:literari[oa]s|de la literatura(?: espanola)?) | En la literatura española | t
la literatura medieval | (?:literatura (?:de la )?)?(?:edad media|medieval) | hasta el siglo XV | 1000 |
el Renacimiento | renacimiento|(?:literatura )?(?:renacentista|del renacimiento) | siglo XVI | 1500 |
el Barroco | barroco|(?:literatura )?(?:barroca|del barroco) | siglo XVII | 1600 | dramatica/siglo-de-oro-romanticismo
la Ilustración | ilustracion|neoclasicismo|siglo de las luces | siglo XVIII | 1700 |
el Romanticismo | romanticismo|(?:literatura )?romantic[oa] | primera mitad del siglo XIX, sobre todo de 1833 a 1850 | 1833 | lengua/lit-realismo
el Realismo | realismo|(?:novela |literatura )?realista | segunda mitad del siglo XIX, desde 1870 | 1870 | lengua/lit-realismo
el Naturalismo | naturalismo|(?:novela )?naturalista | años ochenta del siglo XIX | 1881 | lengua/lit-realismo
el Modernismo | modernismo|modernista | 1888-1915, más o menos | 1888 | lengua/lit-98-27
la Generación del 98 | (?:generacion del )?98 | de 1898 a los años treinta | 1898 | lengua/lit-98-27
el Novecentismo | novecentismo|generacion del 14 | de 1906 a los años veinte | 1906 | lengua/vanguardias
las vanguardias | vanguardias?(?: literarias?| historicas?)? | en España, sobre todo años diez y veinte | 1909 | lengua/vanguardias
la Generación del 27 | (?:generacion del )?27 | años veinte y treinta | 1920 | lengua/generacion-27
la literatura de posguerra | (?:literatura |novela |poesia )?(?:de (?:la )?)?posguerra|existencial | años cuarenta, de tono existencial | 1939 | lengua/lit-posguerra
la literatura social | (?:literatura |novela |poesia )?social|realismo social | años cincuenta | 1951 | lengua/lit-posguerra
la renovación experimental | (?:literatura |novela |renovacion )?experimental | años sesenta, desde *Tiempo de silencio* (1962) | 1962 | lengua/novela-experimental
la literatura en democracia | (?:literatura |novela )?(?:en democracia|actual|desde 1975) | desde 1975 | 1975 | lengua/novela-experimental
@ sonido | Las épocas de la música, en orden | musica | (?:epocas|periodos|etapas|estilos) (?:de la musica|musicales)|historia de la musica | En música | t
la música medieval | (?:musica (?:de la )?)?(?:edad media|medieval)|gregoriano|canto gregoriano | hasta principios del siglo XV | 600 | musica/edad-media-renacimiento
el Renacimiento | (?:musica (?:del )?)?(?:renacimiento|renacentista) | siglos XV y XVI | 1430 | musica/renacimiento-musical
el Barroco | (?:musica (?:del )?)?(?:barroco|barroca) | 1600-1750 | 1600 | musica/barroco-clasicismo
el Clasicismo | clasicismo(?: musical)?|musica clasicista | 1750-1820, más o menos | 1750 | musica/clasicismo-musical
el Romanticismo | romanticismo(?: musical)?|musica romantica | casi todo el siglo XIX | 1810 | musica/romanticismo-musical
el Impresionismo | impresionismo(?: musical)? | de la última década del XIX a la Primera Guerra Mundial, con Debussy | 1892 | musica/siglo-xx-musica
las vanguardias del siglo XX | vanguardias?(?: del siglo xx)?|atonalidad|atonalismo|siglo xx | desde 1908, cuando Schönberg deja la tonalidad | 1908 | musica/siglo-xx-musica
@ espana | Las etapas de la historia de España, en orden | historia | (?:etapas|periodos|epocas) de (?:la )?historia de espana|historia de espana | En la historia de España | t
la Hispania romana | (?:hispania|conquista) romana|hispania|romanizacion | de 218 a. C. al siglo V | -218 | historia/roma-visigodos
el reino visigodo | (?:reino )?visigod[oa]s?|epoca visigoda | del siglo V a 711 | 418 | historia/roma-visigodos
al-Ándalus y los reinos cristianos | al-? ?andalus(?: y los reinos cristianos)?|reinos cristianos|reconquista | 711-1492 | 711 | historia/al-andalus
los Reyes Católicos | reyes catolicos|(?:reinado de )?isabel y fernando | 1474-1516 | 1474 | historia/monarquia-hispanica
los Austrias | austrias|dinastia de los austrias|habsburgo | 1516-1700 | 1516 | historia/austrias-mayores
los primeros Borbones | (?:primeros )?borbones|siglo xviii|reformismo(?: ilustrado| borbonico)? | 1700-1808 | 1700 | historia/borbones
la Guerra de la Independencia | guerra de (?:la )?independencia | 1808-1814 | 1808 | historia/crisis-antiguo-regimen
el reinado de Fernando VII | (?:reinado de )?fernando vii | 1814-1833 | 1814 | historia/fernando-vii
el reinado de Isabel II | (?:reinado de )?isabel ii | 1833-1868, con las regencias de su minoría de edad | 1833 | historia/isabel-ii
el Sexenio Democrático | sexenio(?: democratico| revolucionario)? | 1868-1874 | 1868 | historia/sexenio
la Restauración | restauracion(?: borbonica)? | 1874-1923 | 1874 | historia/restauracion
la dictadura de Primo de Rivera | (?:dictadura de )?(?:miguel )?primo de rivera | 1923-1930 | 1923 | historia/primo-de-rivera
la Segunda República | (?:segunda |ii )?republica(?: espanola)? | 1931-1939 | 1931 | historia/segunda-republica
la Guerra Civil | guerra civil(?: espanola)? | 1936-1939 | 1936 | historia/guerra-civil
el franquismo | franquismo|dictadura(?: de franco| franquista)?|(?:francisco )?franco | 1939-1975 | 1939 | historia/franquismo
la Transición | transicion(?: democratica| espanola)? | 1975-1982 | 1975 | historia/transicion
la democracia consolidada | democracia(?: consolidada)? | desde 1982 | 1982 | historia/democracia
@ siglo19 | El siglo XIX español, en orden | historia | siglo xix(?: en espana| espanol)?|(?:etapas|periodos) del siglo xix(?: en espana| espanol)? | En el siglo XIX español | t
el Sexenio Absolutista | sexenio absolutista | 1814-1820 | 1814 | historia/fernando-vii
el Trienio Liberal | trienio(?: liberal)? | 1820-1823 | 1820 | historia/fernando-vii
la Década Ominosa | decada ominosa | 1823-1833 | 1823 | historia/fernando-vii
las regencias de María Cristina y Espartero | regencias?(?: de (?:maria cristina|espartero|maria cristina y espartero))? | 1833-1843 | 1833 | historia/isabel-ii
la Década Moderada | decada moderada | 1844-1854 | 1844 | historia/isabel-ii
el Bienio Progresista | bienio progresista | 1854-1856 | 1854 | historia/isabel-ii
los gobiernos de la Unión Liberal y los moderados | (?:gobiernos de la )?union liberal(?: y los moderados)? | 1856-1868 | 1856 | historia/isabel-ii
el Gobierno provisional y la regencia de Serrano | (?:gobierno provisional|regencia)(?: de)? serrano|serrano|gobierno provisional y la regencia de serrano | 1868-1871 | 1868 | historia/sexenio
el reinado de Amadeo I | (?:reinado de )?amadeo(?: i)?(?: de saboya)? | 1871-1873 | 1871 | historia/sexenio
la Primera República | (?:primera|i) republica | 1873-1874 | 1873 | historia/sexenio
la Restauración | - | desde 1874 | 1874 | historia/restauracion
@ republica | Los bienios de la República, en orden | historia | bienios(?: de la (?:segunda )?republica)? | En la Segunda República | t
el Gobierno provisional | gobierno provisional(?: de la republica)? | abril a diciembre de 1931 | 1931 | historia/segunda-republica
el bienio reformista | (?:primer bienio|bienio (?:reformista|azanista|social-? ?azanista|progresista de la republica)) | 1931-1933 | 1931.9 | historia/reformas-republica
el bienio radical-cedista | segundo bienio|bienio (?:radical-? ?cedista|conservador|negro|derechista|rectificador) | 1933-1936 | 1933 | historia/bienio-frente-popular
el Frente Popular | frente popular | desde febrero de 1936 | 1936.1 | historia/bienio-frente-popular
la Guerra Civil | - | desde julio de 1936 | 1936.5 | historia/guerra-civil
@ guerras | Guerras y revoluciones, en orden | historia | guerras(?: y revoluciones)? | Entre las guerras y revoluciones | t
la Guerra de Sucesión | guerra de sucesion(?: espanola)? | 1701-1714 | 1701 | historia/borbones
la Revolución francesa | revolucion francesa | 1789-1799 | 1789 | historia/crisis-antiguo-regimen
la Guerra de la Independencia | guerra de (?:la )?independencia(?: espanola)? | 1808-1814 | 1808 | historia/crisis-antiguo-regimen
la primera guerra carlista | (?:primera )?guerras? carlistas? | 1833-1840 | 1833 | historia/isabel-ii
la revolución Gloriosa | (?:revolucion )?(?:la )?gloriosa|revolucion de 1868 | 1868 | 1868 | historia/sexenio
la Guerra de Cuba | guerra de (?:independencia de )?cuba | 1895-1898 | 1895 | historia/nacionalismos-98
la Primera Guerra Mundial | (?:primera|i) guerra mundial|gran guerra | 1914-1918 | 1914 | historia/alfonso-xiii
la Revolución rusa | revolucion rusa | 1917 | 1917 | historia/alfonso-xiii
la Guerra Civil española | guerra civil(?: espanola)? | 1936-1939 | 1936 | historia/guerra-civil
la Segunda Guerra Mundial | (?:segunda|ii) guerra mundial | 1939-1945 | 1939 | historia/economia-franquismo
la Guerra Fría | guerra fria | 1947-1991, más o menos | 1947 | historia/economia-franquismo
@ leyes | Las constituciones españolas, en orden | historia | constituciones(?: espanolas| de espana)? | Entre las constituciones españolas | t
el Estatuto de Bayona | estatuto de bayona|bayona | no es una constitución, sino una carta otorgada por Napoleón y José I | 1808 | historia/crisis-antiguo-regimen
la Constitución de 1812 | (?:constitucion )?(?:de )?(?:1812|cadiz)|pepa | la de Cádiz: soberanía nacional y división de poderes | 1812 | historia/cadiz-1812
el Estatuto Real de 1834 | estatuto real(?: de 1834)? | no es una constitución, sino una carta que concede la Corona | 1834 | historia/constituciones-desamortizacion
la Constitución de 1837 | (?:constitucion )?(?:de )?1837 | progresista | 1837 | historia/constituciones-desamortizacion
la Constitución de 1845 | (?:constitucion )?(?:de )?1845 | moderada: soberanía compartida entre el rey y las Cortes | 1845 | historia/constituciones-desamortizacion
la Constitución de 1869 | (?:constitucion )?(?:de )?1869 | democrática: sufragio universal masculino | 1869 | historia/sexenio
la Constitución de 1876 | (?:constitucion )?(?:de )?1876 | la de la Restauración, de Cánovas | 1876 | historia/restauracion
la Constitución de 1931 | (?:constitucion )?(?:de )?(?:1931|la (?:segunda )?republica) | la de la Segunda República | 1931 | historia/segunda-republica
la Constitución de 1978 | (?:constitucion )?(?:de )?1978|constitucion actual | la actual | 1978 | historia/constitucion-1978
@ roma | Las etapas de Roma, en orden | latin | (?:etapas|periodos|epocas) (?:de|de la historia de) roma|historia de roma | En Roma | t
la Monarquía | monarquia(?: romana| en roma)? | 753-509 a. C. | -753 | latin/roma
la República | republica(?: romana| en roma)? | 509-27 a. C. | -509 | latin/roma
el Imperio | imperio(?: romano)? | de 27 a. C. a 476 d. C., en Occidente | -27 | latin/roma
@ grecia | Las etapas de Grecia, en orden | griego | (?:etapas|periodos|epocas) (?:de|de la historia de) grecia|historia de grecia | En Grecia | t
la época arcaica | (?:epoca |grecia )?arcaica | siglos VIII a VI a. C. | -800 | griego/grecia
la época clásica | (?:epoca |grecia )?clasica | siglos V y IV a. C. | -490 | griego/grecia
la época helenística | (?:epoca |grecia )?helenistica|helenismo | 323-30 a. C. | -323 | griego/guerras-griegas
@ eras | Las eras geológicas, en orden | geologia | eras?(?: geologicas?)?|(?:etapas|historia) (?:geologicas?|de la tierra) | En la historia de la Tierra | t
el Precámbrico | precambrico | de hace 4550 a hace 540 millones de años | -4550000000 | geologia/eras
el Paleozoico | paleozoico|era primaria | de hace 540 a hace 252 millones de años | -540000000 | geologia/eras
el Mesozoico | mesozoico|era secundaria | de hace 252 a hace 66 millones de años | -252000000 | geologia/eras
el Cenozoico | cenozoico|era terciaria | desde hace 66 millones de años | -66000000 | geologia/eras
@ periodos | Los períodos geológicos, en orden | geologia | periodos(?: geologicos)? | Entre los períodos geológicos | t
el Cámbrico | cambrico | de hace 540 a hace 485 millones de años | -540000000 | geologia/eras
el Ordovícico | ordovicico | de hace 485 a hace 444 millones de años | -485000000 | geologia/eras
el Silúrico | silurico | de hace 444 a hace 419 millones de años | -444000000 | geologia/eras
el Devónico | devonico | de hace 419 a hace 359 millones de años | -419000000 | geologia/eras
el Carbonífero | carbonifero | de hace 359 a hace 299 millones de años | -359000000 | geologia/eras
el Pérmico | permico | de hace 299 a hace 252 millones de años | -299000000 | geologia/eras
el Triásico | triasico | de hace 252 a hace 201 millones de años | -252000000 | geologia/eras
el Jurásico | jurasico | de hace 201 a hace 145 millones de años | -201000000 | geologia/eras
el Cretácico | cretacico | de hace 145 a hace 66 millones de años | -145000000 | geologia/eras
el Paleógeno | paleogeno | de hace 66 a hace 23 millones de años | -66000000 | geologia/eras
el Neógeno | neogeno | de hace 23 a hace 2,6 millones de años | -23000000 | geologia/eras
el Cuaternario | cuaternario | desde hace 2,6 millones de años | -2600000 | geologia/eras
@ atomo | Los modelos del átomo, en orden | quimica | modelos? (?:atomicos?|del atomo) | Entre los modelos del átomo | t
el modelo de Dalton | (?:modelo (?:atomico )?)?(?:de )?dalton | principios del siglo XIX: una bola maciza | 1808 | quimica/estructura-atomica
el modelo de Thomson | (?:modelo (?:atomico )?)?(?:de )?thomson | 1904: electrones metidos en una masa positiva | 1904 | quimica/estructura-atomica
el modelo de Rutherford | (?:modelo (?:atomico )?)?(?:de )?rutherford | 1911: un núcleo pequeño y electrones alrededor | 1911 | quimica/estructura-atomica
el modelo de Bohr | (?:modelo (?:atomico )?)?(?:de )?bohr | 1913: órbitas con energía fija | 1913 | quimica/estructura-atomica
el modelo de orbitales | (?:modelo (?:atomico )?)?(?:de (?:los )?)?(?:orbitales|schrodinger)|modelo (?:actual|cuantico|mecanocuantico) | 1926: zonas donde es probable encontrar el electrón | 1926 | quimica/estructura-atomica
@ mitosis | Las fases de la mitosis, en orden | biologia | fases de la mitosis|mitosis | En la mitosis | f
la profase | profase | los cromosomas se condensan y la envoltura del núcleo se deshace | - | biologia/division
la metafase | metafase | los cromosomas se alinean en el centro | - | biologia/division
la anafase | anafase | las cromátidas se separan y van a polos opuestos | - | biologia/division
la telofase | telofase | se forman dos núcleos y los cromosomas se aflojan | - | biologia/division
la citocinesis | citocinesis | se reparte el citoplasma: ya hay dos células | - | biologia/division
@ ciclo | Las fases del ciclo celular, en orden | biologia | fases del ciclo celular|ciclo celular | En el ciclo celular | f
la fase G1 | (?:fase )?g1 | la célula crece | - | biologia/division
la fase S | (?:fase )s | se copia el ADN | - | biologia/division
la fase G2 | (?:fase )?g2 | la célula se prepara para dividirse | - | biologia/division
la fase M | (?:fase )?m|mitosis | la célula se divide | - | biologia/division
@ respirar | Los pasos de la respiración celular, en orden | biologia | (?:fases|pasos|etapas) de la respiracion(?: celular| aerobia)?|respiracion celular | En la respiración celular | f
la glucólisis | glucolisis | la glucosa se parte en dos piruvatos, en el citosol | - | biologia/metabolismo
el paso del piruvato a acetil-CoA | (?:descarboxilacion(?: oxidativa)?(?: del piruvato)?|(?:paso del )?piruvato(?: a acetil-? ?coa)?|acetil-? ?coa) | cada piruvato pierde un CO₂ al entrar en la mitocondria | - | biologia/metabolismo
el ciclo de Krebs | (?:ciclo de )?krebs|ciclo del acido citrico | se termina de oxidar el carbono, en la matriz | - | biologia/metabolismo
la cadena respiratoria | cadena (?:respiratoria|de transporte(?: de electrones)?)|fosforilacion oxidativa | se fabrica casi todo el ATP, en la membrana interna | - | biologia/respiracion
@ hojas | Los pasos de la fotosíntesis, en orden | biologia | (?:fases|pasos|etapas) de la fotosintesis|fotosintesis | En la fotosíntesis | f
la fase luminosa | fase (?:luminosa|lumínica|fotoquimica) | la luz da ATP y NADPH, y se suelta oxígeno | - | biologia/fotosintesis
el ciclo de Calvin | (?:ciclo de )?calvin|fase (?:oscura|biosintetica) | con ellos se fija el CO₂ en azúcares | - | biologia/fotosintesis
@ gen | Del gen a la proteína, en orden | biologia | (?:fases|pasos|etapas) de (?:la )?(?:expresion genica|sintesis de proteinas)|expresion genica|del gen a la proteina | Del gen a la proteína | f
la transcripción | transcripcion | el gen se copia en ARN | - | biologia/expresion
la maduración del ARN | maduracion(?: del arn)?|splicing | en eucariotas, se quitan los intrones | - | biologia/expresion
la traducción | traduccion(?: del arn)? | el ribosoma lee el ARN mensajero y monta la proteína | - | biologia/expresion
`;
  const GENTE = String.raw`
@ filosofos | Filósofas y filósofos, en orden | filosofia | filosof[oa]s?(?: y filosof[oa]s)?(?: del temario| de la pau)?|pensadores
Tales de Mileto; Heráclito; Parménides; Sócrates; *Platón; *Aristóteles; Epicuro; Hipatia; *Agustín de Hipona; Averroes; *Tomás de Aquino; Guillermo de Ockham; Nicolás Maquiavelo; Thomas Hobbes; *René Descartes; *John Locke; *David Hume; *Jean-Jacques Rousseau; *Immanuel Kant; Olympe de Gouges; Mary Wollstonecraft; Georg Wilhelm Friedrich Hegel; John Stuart Mill; *Karl Marx; *Friedrich Nietzsche; *José Ortega y Gasset; Ludwig Wittgenstein; Max Horkheimer; María Zambrano; Jean-Paul Sartre; *Hannah Arendt; Simone de Beauvoir
@ pintores | Pintores y pintoras, en orden | arte | pintor(?:es|as)(?: y pintor(?:es|as))?(?: famos[oa]s| importantes)?
Giotto; Jan van Eyck; Masaccio; Sandro Botticelli; El Bosco; Leonardo da Vinci; Miguel Ángel; Rafael; Tiziano; Sofonisba Anguissola; El Greco; Pedro Pablo Rubens; Artemisia Gentileschi; Francisco de Zurbarán; Diego Velázquez; Bartolomé Esteban Murillo; Johannes Vermeer; Francisco de Goya; Jacques-Louis David; Caspar David Friedrich; J. M. W. Turner; Théodore Géricault; Eugène Delacroix; Gustave Courbet; Édouard Manet; Edgar Degas; Paul Cézanne; Claude Monet; Berthe Morisot; Paul Gauguin; Vincent van Gogh; Joaquín Sorolla; Henri Matisse; Piet Mondrian; Pablo Picasso; Marcel Duchamp; Joan Miró; Salvador Dalí; Andy Warhol
@ escritores | Escritoras y escritores en español, en orden | lengua | (?:escritor(?:es|as)|autor(?:es|as)|poetas|novelistas|dramaturg[oa]s)(?: espanol(?:es|as)| de lengua| de literatura| importantes| famos[oa]s)?
Fernando de Rojas; Garcilaso de la Vega; Miguel de Cervantes; Luis de Góngora; Lope de Vega; Francisco de Quevedo; Pedro Calderón de la Barca; Leandro Fernández de Moratín; José de Espronceda; Mariano José de Larra; Gustavo Adolfo Bécquer; Benito Pérez Galdós; Emilia Pardo Bazán; Leopoldo Alas, «Clarín»; Miguel de Unamuno; Ramón María del Valle-Inclán; Rubén Darío; Pío Baroja; Azorín; Antonio Machado; Juan Ramón Jiménez; Ramón Gómez de la Serna; Pedro Salinas; Jorge Guillén; Federico García Lorca; Vicente Aleixandre; Jorge Luis Borges; Luis Cernuda; Rafael Alberti; Pablo Neruda; Miguel Hernández; Julio Cortázar; Antonio Buero Vallejo; Blas de Otero; Camilo José Cela; Juan Rulfo; Miguel Delibes; Carmen Laforet; Carmen Martín Gaite; Gabriel García Márquez; Jaime Gil de Biedma; Mario Vargas Llosa
@ musicos | Compositoras y compositores, en orden | musica | (?:compositor(?:es|as)|musicos)(?: famosos| importantes| clasicos)?
Guillaume de Machaut; Giovanni Pierluigi da Palestrina; Tomás Luis de Victoria; Claudio Monteverdi; Francesca Caccini; Jean-Baptiste Lully; Antonio Vivaldi; Johann Sebastian Bach; Georg Friedrich Händel; Joseph Haydn; Wolfgang Amadeus Mozart; Ludwig van Beethoven; Franz Schubert; Fanny Mendelssohn; Frédéric Chopin; Robert Schumann; Franz Liszt; Giuseppe Verdi; Richard Wagner; Clara Schumann; Johannes Brahms; Piotr Ilich Chaikovski; Claude Debussy; Arnold Schönberg; Manuel de Falla; Ígor Stravinski; John Cage
@ griegos | Autores griegos, en orden | griego | (?:autor(?:es|as)|escritor(?:es|as)) (?:grieg[oa]s|de grecia)|(?:tragicos|tragediografos)(?: griegos)?
Píndaro; Esquilo; Sófocles; Heródoto; Eurípides; Tucídides; Lisias; Aristófanes; Isócrates; Jenofonte; Demóstenes; Menandro
@ latinos | Autores latinos, en orden | latin | (?:autor(?:es|as)|escritor(?:es|as)) (?:latin[oa]s|roman[oa]s|de roma)
Plauto; Terencio; Cicerón; Julio César; Lucrecio; Salustio; Catulo; Virgilio; Horacio; Tito Livio; Tibulo; Propercio; Ovidio; Séneca; Plinio el Viejo; Tácito
`;
  const may = s => s && s[0].toUpperCase() + s.slice(1), sin = s => s.replace(/^(?:el|la|los|las) /, ''), de = s => `de ${s}`.replace(/^de el /, 'del '), a = s => `a ${s}`.replace(/^a el /, 'al '), y = L => (L.length < 2 ? L.join('') : `${L.slice(0, -1).join(', ')} ${/^(?:[Ii](?![ao])|[Hh]i(?!e))/.test(L.at(-1)) ? 'e' : 'y'} ${L.at(-1)}`);
  const it = s => s.replace(/\*([^*]+)\*/g, '<i>$1</i>'), limpio = s => String(s || '').trim();
  let E_ = null, G_ = null;
  function escalas() {
    if (E_) return E_; E_ = [];
    for (const l of ESCALAS.split('\n')) {
      if (l[0] === '@') { const p = l.slice(2).split(/ \| /), n = p.length; E_.push({ id: p[0], t: p[1], m: p[2], pide: new RegExp(`^(?:${p.slice(3, n - 2).join('|')})$`), en: p[n - 2], k: limpio(p[n - 1]), L: [] }); continue; }
      const c = l.split(/ \|(?: |$)/).map(limpio); if (c.length < 4 || !c[0]) continue;
      E_.at(-1).L.push({ n: c[0], re: c[1] !== '-' ? new RegExp(`^(?:${c[1]})$`) : null, c: c[2], a: c[3] !== '-' ? +c[3] : null, u: c[4] || '' });
    }
    return E_;
  }
  const gente = () => G_ || (G_ = GENTE.trim().split('\n@').map(b => { const [c, l] = b.replace(/^@/, '').trim().split('\n'), p = c.split(' | ').map(limpio); return { id: p[0], t: p[1], m: p[2], pide: new RegExp(`^(?:${p.slice(3).join('|')})$`), L: l.split(';').map(limpio).map(n => ({ n: n.replace('*', ''), pral: n[0] === '*' })) }; }));
  const V = () => raiz.VIDA, vida = n => V().lee().find(p => p.n === n), ano = x => `${x.h ? 'hacia ' : ''}${Math.abs(x.a)}${x.a < 0 ? ' a. C.' : ''}`, fechas = p => (p.nac ? `${ano(p.nac).replace(/ a\. C\.$/, p.mue && p.mue.a < 0 ? '' : ' a. C.')}-${p.mue ? ano(p.mue) : ''}` : '');
  // con qué palabras se dice una cosa: sin artículo ni «el estilo», «la etapa»…
  const pela = z => z.replace(/^(?:el|la|los|las) /, '').replace(/^(?:estilo|etapa|epoca|periodo|movimiento|era|corriente)(?: (?:de|del|de la|de los))? (?=\S{4})/, '').replace(/^(?:el|la|los|las) /, '').replace(/ (?:en espana|espanol|en arte|en musica|en literatura|en la literatura)$/, '').trim();
  const donde = z => { const p = pela(z), q = z.replace(/^(?:el|la|los|las) /, ''), O = []; for (const E of escalas()) { const i = E.L.findIndex(x => x.re && (x.re.test(p) || x.re.test(q))); if (i >= 0) O.push({ E, i, x: E.L[i] }); } return O; };
  const TEMA = [[/\b(?:arte|artistic\w+|pintura|arquitectura|estilos?)\b/, 'arte'], [/\b(?:literatura|literari\w+|novela|poesia)\b/, 'letras'], [/\b(?:musica|musical\w*)\b/, 'sonido'], [/\b(?:roma|roman[oa]s?)\b/, 'roma'], [/\b(?:grecia|grieg[oa]s?)\b/, 'grecia'], [/\bconstitucion/, 'leyes'], [/^(?:que|cual) guerras?\b/, 'guerras']], ESTILO = ['arte', 'letras', 'sonido'];
  // si una cosa está en varias escalas (el Barroco), la que diga la pregunta, la de la materia abierta o, en los estilos, todas
  const elige = (O, n, m) => { if (O.length < 2) return O; const t = TEMA.find(x => x[0].test(n) && O.some(o => o.E.id === x[1])); if (t) return O.filter(o => o.E.id === t[1]); const q = O.filter(o => o.E.m === m || (m === 'dramatica' && o.E.id === 'letras')); if (q.length) return q.slice(0, 1); const s = O.filter(o => ESTILO.includes(o.E.id)); return s.length > 1 ? s : O.slice(0, 1); };
  const dato = (x, k) => (k === 'f' ? `<b>${x.n}</b>: ${it(x.c)}` : `<b>${x.n}</b> (${it(x.c)})`), fuente = L => [...new Set(L.map(x => x.u).filter(Boolean))].slice(0, 2);

  const cadena = (q, z) => ({ tras: `¿${q} viene después ${z}?`, ante: `¿${q} va antes ${z}?` }); // para «¿y después?» (js/cerebro.js)
  function vecino(z, tras, n, m) {
    const O = elige(donde(z), n, m);
    if (O.length) {
      const F = O.map(({ E, i, x }) => { const s = tras ? E.L[i + 1] : E.L[i - 1], r = tras ? E.L.slice(i + 2, i + 4) : E.L.slice(Math.max(0, i - 3), i - 1).reverse(); return { E, x, s, r }; }), H = F.filter(f => f.s); if (!H.length) { const { E, x } = F[0]; return { h: `<p>${E.en}, ${tras ? `<b>${x.n}</b> es lo último` : `<b>${x.n}</b> es lo primero`} de esta lista.</p>`, u: fuente([x]), sigue: [E.t.replace(/, en orden$/, ' en orden')] }; }
      const una = f => `${tras ? 'Después' : 'Antes'} ${de(f.x.n)} ${/^(?:los|las) |^al-Ándalus y/.test(f.s.n) ? (tras ? 'vienen' : 'van') : tras ? 'viene' : 'va'} ${dato(f.s, f.E.k)}.${f.r.length ? ` ${tras ? 'Luego' : 'Y antes aún'}, ${y(f.r.map(q => q.n))}.` : ''}`;
      return { h: H.length === 1 ? `<p>${una(H[0])}</p>` : `<ul>${H.map(f => `<li>${f.E.en}: ${dato(f.s, f.E.k)}.</li>`).join('')}</ul>`, u: fuente(H.flatMap(f => [f.s, f.x])), sigue: [...(H[0].r.length ? [`¿Qué viene ${tras ? 'después' : 'antes'} ${de(H[0].s.n)}?`] : []), H[0].E.t.replace(/, en orden$/, ' en orden')], cadena: cadena('Qué', de(H[0].s.n)) };
    }
    const P = V().quien(z); if (P.length !== 1) return null; const G = gente()[0], i = G.L.findIndex(x => x.n === P[0].n); if (i < 0) return null; // solo en Filosofía tiene sentido «el siguiente»
    const L = tras ? G.L.slice(i + 1) : G.L.slice(0, i).reverse(), k = L.findIndex(x => x.pral); if (k < 0) return null; const s = vida(L[k].n), medio = L.slice(0, k).map(x => x.n), luego = L.slice(k + 1).find(x => x.pral), nom = p => `<b>${p.n}</b> (${fechas(p)})`;
    return { h: `<p>De los que más se estudian, ${tras ? 'después' : 'antes'} de ${nom(P[0])} va ${nom(s)}${luego ? ` y, ${tras ? 'luego' : 'antes aún'}, ${luego.n}` : ''}.</p>${medio.length ? `<p>Entre medias ${medio.length > 1 ? 'nacen' : 'nace'} ${y(tras ? medio : medio.reverse())}.</p>` : ''}`, u: [s.u, P[0].u], sigue: [`Quién es ${s.n}`, 'Filósofos en orden'], cadena: cadena('Quién', `de ${s.n}`) };
  }
  // el año en que empieza algo: una persona, una etapa o un hecho con fecha
  const MES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' '), mes = t => { const d = t.match(/(?:(\d{1,2}) de )?([a-z]+) de \d{4}/), i = d ? MES.indexOf(d[2]) : -1; return i < 0 ? 0 : i / 12 + (+d[1] || 15) / 400; };
  let DICHO = ''; const suyo = z => { const T = DICHO.replace(/[¿?¡!()«».,;:]/g, ' ').split(/\s+/).filter(Boolean), N = T.map(t => V().norm(t)), W = z.split(' '); for (let i = 0; i + W.length <= T.length; i++) if (W.every((w, j) => N[i + j] === w)) return T.slice(i, i + W.length).join(' ').replace(/^(?:El|La|Los|Las) /, s => s.toLowerCase()); return z; }; // como lo ha escrito quien pregunta
  function cuando(z, n, m) {
    const O = elige(donde(z), n, m).filter(o => o.E.k === 't'); if (O.length) return { n: O[0].x.n, a: O[0].x.a, c: O[0].x.c, u: O[0].x.u, E: O[0].E, i: O[0].i };
    const P = V().quien(z); if (P.length === 1 && P[0].nac) return { n: P[0].n, a: P[0].nac.a, p: P[0], u: P[0].u };
    const h = V().hito(`cuando fue ${z}`), g = h && h.h.match(/<b>([^<]*?(\d{3,4})[^<]*)<\/b>/); return g && !/ y |,/.test(g[1]) ? { n: suyo(z), a: +g[2] + mes(g[1]), c: g[1], u: h.u, hito: true } : null;
  }
  function compara(A, B, n, m) {
    const fa = donde(A).filter(o => o.E.k === 'f'), fb = donde(B), f = fa.find(o => fb.some(q => q.E === o.E));
    if (f) { const g = fb.find(q => q.E === f.E); if (g.i === f.i) return null; const [p, s] = f.i < g.i ? [f, g] : [g, f]; return { h: `<p>Antes, ${dato(p.x, 'f')}. Después, ${dato(s.x, 'f')}.</p>`, u: fuente([p.x, s.x]), sigue: [f.E.t.replace(/, en orden$/, ' en orden')] }; }
    // las dos en la misma escala, si se puede («el Barroco o el Clasicismo» es de música)
    const OA = donde(A), OB = donde(B), J = OA.filter(o => OB.some(q => q.E === o.E)), K = elige(J, n, m)[0]; let x, w;
    if (K) { const g = OB.find(q => q.E === K.E); x = { n: K.x.n, a: K.x.a, c: K.x.c, u: K.x.u }; w = { n: g.x.n, a: g.x.a, c: g.x.c, u: g.x.u }; } else { x = cuando(A, n, m); w = cuando(B, n, m); }
    if (!x || !w || x.n === w.n) return null; const [p, s] = x.a <= w.a ? [x, w] : [w, x], dif = Math.round(s.a - p.a), primero = x.a === w.a ? undefined : p === x;
    if (/\b(?:rein[oóa]|reinaron|goberno|gobernaron|mando|mandaron|rey|reyes|reina|presidentes?)\b/.test(n) && p.p && s.p) { const g = V().gob(), P = g.find(q => q.n === p.n && q.e), S = g.find(q => q.n === s.n && q.e); if (P && S && P.a !== S.a) { const [i, j] = P.a < S.a ? [P, S] : [S, P], f = q => `<b>${q.n}</b> (${q.c}, ${q.b === null ? `desde ${q.a}` : `${q.a}-${q.b}`})`; return { h: `<p>Antes, ${f(i)}. Después, ${f(j)}.</p>`, u: [p.u, s.u].filter(Boolean), sigue: [`¿Quién reinó después de ${i.n}?`], primero: i.n === x.n }; } }
    if (p.p && s.p) {
      const P = p.p, S = s.p, ap = P.nac.h || S.nac.h ? 'unos ' : '', dice = q => `${q.nac.h ? '' : 'en '}${ano(q.nac)}`; if (!dif) return { h: `<p>Nacieron el mismo año, ${ano(P.nac)}: <b>${P.n}</b> (${fechas(P)}) y <b>${S.n}</b> (${fechas(S)}).</p>`, u: [P.u, S.u].filter(Boolean), sigue: [`Quién es ${P.n}`, `Quién es ${S.n}`] };
      const fin = P.mue ? P.mue.a : 2026, fs = S.mue ? S.mue.a : 2026, junta = Math.min(fin, fs) - S.nac.a, siglos = dif >= 300 ? `${dif >= 1000 ? 'Más de mil años' : `Unos ${Math.round(dif / 100)} siglos`} después` : `${may(ap)}${dif} año${dif === 1 ? '' : 's'} después`;
      return { junta, primero, h: `<p>Antes, <b>${P.n}</b>: nació ${dice(P)}. ${siglos}, ${dice(S)}, nació <b>${S.n}</b>.</p><p>${junta > 0 ? `Coincidieron en vida ${P.nac.h || S.nac.h || (P.mue && P.mue.h) ? 'unos ' : ''}${junta} año${junta === 1 ? '' : 's'}: ${P.n} murió ${P.mue ? `${P.mue.h ? '' : 'en '}${ano(P.mue)}` : 'después'}.`.replace(' murió después.', ' vive.') : `No coincidieron: ${P.n} murió ${P.mue.h ? '' : 'en '}${ano(P.mue)}.`}</p>`, u: [P.u, S.u].filter(Boolean), sigue: [`Quién es ${P.n}`, `Quién es ${S.n}`] };
    }
    const una = q => (q.p ? `<b>${q.n}</b> (${fechas(q.p)})` : q.hito ? `<b>${q.n}</b> (${q.c})` : `<b>${q.n}</b> (${it(q.c)})`); if (!dif && (!p.hito || !s.hito || s.a - p.a < .002)) return { h: `<p>Empiezan casi a la vez: ${una(p)} y ${una(s)}.</p>`, u: [p.u, s.u].filter(Boolean), sigue: [] };
    return { h: `<p>Antes, ${una(p)}. Después, ${una(s)}.</p>`, u: [p.u, s.u].filter(Boolean), sigue: K ? [K.E.t.replace(/, en orden$/, ' en orden')] : [], dif, p, s, primero };
  }
  function lista(z) {
    const E = escalas().find(e => e.pide.test(z)); if (E) return { h: `<p><b>${E.t}</b></p><ol>${E.L.map(x => `<li><b>${may(sin(x.n))}</b>${E.k === 'f' ? `: ${it(x.c)}` : `, ${it(x.c)}`}.</li>`).join('')}</ol>`.replace(/\.\.<\/li>/g, '.</li>'), u: fuente(E.L.slice().reverse()).slice(0, 1), sigue: [`¿Qué viene después ${de(E.L[Math.min(1, E.L.length - 2)].n)}?`] };
    const G = gente().find(g => g.pide.test(z)); if (!G) return null; const L = G.L.map(x => vida(x.n)).filter(Boolean).sort((p, q) => p.nac.a - q.nac.a);
    return { h: `<p><b>${G.t}</b>, por el año en que nacieron:</p><ol>${L.map(p => `<li><b>${p.n}</b>, ${fechas(p)}</li>`).join('')}</ol>`, u: [L[Math.floor(L.length / 2)].u], sigue: [`¿Quién fue antes, ${L[2].n} o ${L[5].n}?`, `Quién es ${L[4].n}`] };
  }
  const VA = '(?:reino|goberno|mando|fue|fueron|es|son|va|iba|van|vino|viene|vienen|vivio|nacio|empezo|empieza|paso|pasa|ocurrio|ocurre|sucedio|hubo|llego|existio|escribio|pinto|gobierna|aparecio|surgio)', AN = '(?:antes|primero|despues|mas (?:tarde|antigu[oa]|viej[oa]|modern[oa]|reciente|joven|mayor)|mayor|anterior|posterior)', QUE = '(?:que|quien|quienes|cual|cuales)', CLASE = '(?: (?:estilo|filosof[oa]|movimiento|etapa|epoca|periodo|era|fase|corriente|modelo|constitucion|guerra|generacion|proceso|paso|reinado|regimen)(?: (?:artistico|literari[oa]|musical|geologic[oa]|historic[oa]|atomico|espanola?|de la mitosis|del arte))?)?';
  const COMP = [new RegExp(`^${QUE}(?: de los dos| de las dos)? (?:se )?${VA} ${AN} (?:que )?(?:si )?(.+?) (?:o|u) (.+)$`), new RegExp(`^(.+?) (?:o|u) (.+?) ${QUE} (?:se )?${VA} ${AN}$`), new RegExp(`^${VA} ${AN} (.+?) (?:o|u) (.+)$`), new RegExp(`^(?!que |quien |cual |cuando |como |por |si |donde )(.+?) ${VA} (?:antes|anterior|posterior|despues|mas (?:antigu[oa]|modern[oa]|viej[oa]|joven)) (?:que|de|del|a|al) (.+)$`), new RegExp(`^${VA} (.+?) (?:antes|anterior|posterior|despues|mas (?:antigu[oa]|modern[oa]|viej[oa]|joven)) (?:que|de|del|a|al) (.+)$`)];
  const JUNTOS = [/^(?:coincidieron|coinciden|vivieron a la vez|(?:son|fueron|eran) (?:contemporaneos|contemporaneas|de la misma epoca|del mismo siglo)|vivieron en la misma epoca|se pudieron conocer|pudieron conocerse)(?: en el tiempo)? (.+?) y (.+)$/, /^(.+?) y (.+?) (?:coincidieron|coinciden|vivieron a la vez|(?:son|fueron|eran) (?:contemporaneos|contemporaneas|de la misma epoca|del mismo siglo)|vivieron en la misma epoca|se pudieron conocer|pudieron conocerse)(?: en el tiempo)?$/];

  // q: la pregunta; ctx.m: la materia abierta. Devuelve { h, u: ['materia/leccion'], sigue } o null
  function responde(q, ctx = {}) {
    if (!V() || String(q).length > 130) return null; DICHO = String(q); const n = V().norm(String(q).replace(/[()]/g, ' ')).replace(/^(?:y |oye |pues |dime |di |sabes |me dices |una duda )+/, '').replace(/ (?:por favor|porfa)$/, ''), m = ctx.m; let x;
    if ((x = n.match(/^(?:(?:el )?orden(?: cronologico| temporal)?|(?:la )?(?:linea del tiempo|cronologia)|lista (?:en orden|ordenada)|ordena(?:me)?(?: cronologicamente| por orden| en orden)?|en que orden (?:van|vienen|vivieron|ocurren|aparecen|se dan|se suceden|estan)|cual es el orden) (?:de |del )?(?:los |las |el |la )?(.+)$/) || n.match(/^(?:(?:los|las|el|la) )?(.+?) (?:en|por) orden(?: cronologico| temporal| de aparicion)?$/) || n.match(/^(?:los |las )?(.+?) (?:ordenad[oa]s)(?: cronologicamente)?$/))) { const r = lista(x[1].replace(/ (?:en|por) orden(?: cronologico)?$/, '')); if (r) return r; }
    if ((x = n.match(new RegExp(`^${QUE}${CLASE} (?:es (?:el|la) que |se )?(?:viene|vienen|vino|vinieron|va|van|iba|hubo|hay|esta|empieza|empezo|llega|llego|ocurre|ocurrio|sucedio|pasa|paso|aparece|surge|surgio|estudiamos|entra|toca) (?:justo )?(despues|antes|detras) (?:de |del |que )(.+)$`)))) return vecino(x[2], x[1] !== 'antes', n, m);
    if ((x = n.match(new RegExp(`^(?:el |la )?${CLASE.slice(4, -2)} (?:que (?:viene|va|sigue|hubo|hay) )?(?:justo )?(despues|antes|anterior|posterior|siguiente|sigue) (?:de |del |a |al )(.+)$`)))) return vecino(x[2], !/^ant/.test(x[1]), n, m);
    if ((x = n.match(new RegExp(`^${QUE}${CLASE} (?:sigue|siguio) (?:a |al )(.+)$`)))) return vecino(x[1], true, n, m);
    if ((x = n.match(new RegExp(`^(despues|antes) (?:de |del )(.+?) ${QUE}${CLASE} (?:viene|vienen|vino|va|van|hubo|hay|llega|llego|ocurre|pasa|toca)$`)))) return vecino(x[2], x[1] !== 'antes', n, m);
    if ((x = n.match(new RegExp(`^${QUE}${CLASE} (?:hay|va|van|hubo|viene|vienen|vino|esta|ocurre|pasa) entre (.+?) y (.+)$`)))) { const A = donde(x[1]), B = donde(x[2]), J = elige(A.filter(o => B.some(p => p.E === o.E)), n, m)[0]; if (J) { const E = J.E, j = B.find(p => p.E === E).i, [i, k] = [Math.min(J.i, j), Math.max(J.i, j)], L = E.L.slice(i + 1, k); if (i === k) return null; return L.length ? { h: `<p>Entre ${E.L[i].n} y ${E.L[k].n}:</p><ul>${L.map(o => `<li>${dato(o, E.k)}.</li>`).join('')}</ul>`, u: fuente(L), sigue: [E.t.replace(/, en orden$/, ' en orden')] } : { h: `<p>Nada: ${E.L[k].n} ${/^(?:los|las) /.test(E.L[k].n) ? 'van' : 'va'} justo después ${de(E.L[i].n)}.</p>`, u: fuente([E.L[i], E.L[k]]), sigue: [E.t.replace(/, en orden$/, ' en orden')] }; } }
    if ((x = n.match(/^(?:cuantos anos|cuanto tiempo|que tiempo) (?:hay|pasan|pasaron|paso|van|transcurrieron|separan|hubo) (?:entre |de |a )?(?:el |la )?(.+?) (?:y|a|hasta) (.+)$/)) && / entre | separan /.test(` ${n} `)) { const r = compara(x[1], x[2], n, m); if (r && r.dif && !r.p.p && !r.s.p && Math.abs(r.p.a) < 3000) return { ...r, h: `<p><b>Unos ${r.dif} años</b>, de comienzo a comienzo.</p>${r.h}` }; }
    for (const [i, re] of COMP.entries()) if ((x = n.match(re))) { const r = compara(x[1], x[2], n, m); if (r) return i > 2 && r.primero !== undefined ? { ...r, h: `<p><b>${r.primero === !/ (?:posterior|despues|mas (?:modern[oa]|joven)) (?:que|de|del|a|al) /.test(n) ? 'Sí.' : 'No.'}</b></p>${r.h}` } : r; }
    for (const re of JUNTOS) if ((x = n.match(re))) { const r = compara(x[1], x[2], n, m); if (r && r.junta !== undefined) return { ...r, h: `<p><b>${r.junta > 0 ? 'Sí, vivieron a la vez.' : 'No.'}</b></p>${r.h}` }; }
    return null;
  }
  /* ---------- dos constituciones, cara a cara: «diferencias entre la de 1876 y la de 1931» ---------- */
  // cada casilla: lo que se compara y, tras «~», la clase, para decir en qué se parecen
  const PUNTOS = ['Quién la hace', 'Soberanía', 'Cortes', 'El rey', 'Voto', 'Religión', 'Derechos', 'En vigor'], CONST = {
    1812: ['Las Cortes de Cádiz, en plena guerra contra Napoleón', 'Nacional~nacional', 'Una cámara~una cámara', 'Gobierna, pero no puede disolver las Cortes y solo frena una ley por un tiempo', 'Hombres, por pasos: eligen a quienes eligen', 'Católica, y ninguna otra~Estado católico', 'Sueltos por el texto: igualdad ante la ley, imprenta, propiedad', 'A ratos, entre 1812 y 1837'],
    1837: ['Progresistas, con concesiones a los moderados', 'Nacional~nacional', 'Dos cámaras~dos cámaras', 'Puede vetar leyes y disolver las Cortes~un rey con mucho poder', 'Solo hombres con dinero~voto censitario', 'El Estado paga el culto católico, sin prohibir los demás', 'Una lista, con imprenta sin censura previa', '1837-1845'],
    1845: ['Los moderados de Narváez', 'Compartida entre la reina y las Cortes~compartida', 'Dos cámaras; el Senado lo nombra la Corona~dos cámaras', 'Mucho poder: veta, disuelve y nombra senadores~un rey con mucho poder', 'Muy pocos hombres, los más ricos~voto censitario', 'Católica, la oficial~Estado católico', 'Reconocidos, pero las leyes los recortan~derechos recortados por otras leyes', '1845-1868, con un corte en el Bienio Progresista'],
    1869: ['Progresistas, unionistas y demócratas, tras la Gloriosa', 'Nacional~nacional', 'Dos cámaras, las dos elegidas~dos cámaras', 'Reina; gobiernan sus ministros~un rey que no gobierna', 'Todos los hombres mayores de 25 años', 'Libertad de culto, por primera vez~libertad de culto', 'Muchos: reunión, asociación, correspondencia~lista amplia de derechos', '1869-1873'],
    1876: ['Conservadores y liberales, con el plan de Cánovas', 'Compartida entre el rey y las Cortes~compartida', 'Dos cámaras; parte del Senado no se elige~dos cámaras', 'Nombra al Gobierno, disuelve las Cortes y veta leyes~un rey con mucho poder', 'Lo decide una ley: censitario en 1878 y todos los hombres en 1890', 'Católica, la oficial; las demás, solo en privado~Estado católico', 'Reconocidos, pero las leyes los recortan~derechos recortados por otras leyes', '1876-1923, la que más ha durado'],
    1931: ['Unas Cortes de mayoría republicana y socialista', 'Popular: los poderes «emanan del pueblo»~el poder viene del pueblo', 'Una cámara~una cámara', 'No hay rey: preside la República alguien elegido', 'Hombres y mujeres desde los 23 años~voto de hombres y mujeres', 'Estado laico, separado de la Iglesia~libertad de culto', 'Muchos, también sociales: divorcio, trabajo, educación~lista amplia de derechos', '1931-1939'],
    1978: ['Siete ponentes de partidos distintos, por consenso, y un referéndum', 'Nacional: «reside en el pueblo»~nacional+el poder viene del pueblo', 'Dos cámaras~dos cámaras', 'Reina, pero no gobierna~un rey que no gobierna', 'Hombres y mujeres desde los 18 años~voto de hombres y mujeres', 'Aconfesional: ninguna es la del Estado~libertad de culto', 'Muchos, protegidos por los tribunales~lista amplia de derechos', 'Desde 1978'] };
  const DONDE = { 1812: 'cadiz-1812', 1837: 'constituciones-desamortizacion', 1845: 'constituciones-desamortizacion', 1869: 'sexenio', 1876: 'restauracion', 1931: 'segunda-republica', 1978: 'constitucion-1978' };
  function constis(n) {
    if (!/constituci|\bpepa\b/.test(n) || !/diferenci|distingu|compar|parec|semejan|en comun|\bvs\b|versus|frente a/.test(n)) return null;
    const t = n.replace(/\b(?:la )?(?:pepa|(?:constitucion )?de cadiz)\b/g, ' 1812 ').replace(/\b(?:de (?:la )?restauracion)\b/g, ' 1876 ').replace(/\bde la (?:segunda |ii )?republica\b/g, ' 1931 ').replace(/\b(?:actual|de ahora|de hoy|vigente)\b/g, ' 1978 '), Y = [...new Set(t.match(/\b(?:1812|1837|1845|1869|1876|1931|1978)\b/g) || [])].sort(); if (Y.length < 2 || Y.length > 3) return null;
    const par = y => CONST[y].map(x => x.split('~')), T = Y.map(par), igual = PUNTOS.flatMap((_, i) => (T[0][i][1] || '').split('+').filter(x => x && T.every(c => (c[i][1] || '').split('+').includes(x)))), una = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} y ${l[l.length - 1]}`, u = [...new Set(Y.map(y => `historia/${DONDE[y]}`))];
    return { h: `<div class="tw"><table class="t"><thead><tr><th></th>${Y.map(y => `<th scope="col">${y}</th>`).join('')}</tr></thead><tbody>${PUNTOS.map((p, i) => `<tr><td>${p}</td>${T.map(c => `<td>${c[i][0]}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${igual.length ? `<p><b>Se parecen en:</b> ${una(igual.map((x, i) => x === 'nacional' ? 'soberanía nacional' : x === 'compartida' ? 'soberanía compartida' : x))}.</p>` : '<p>En ninguno de estos puntos coinciden.</p>'}`, u, sigue: Y.map(y => `Características de la Constitución de ${y}`) };
  }

  const sale = (q, ctx) => { const r = responde(q, ctx); if (r) r.h = r.h.replace(/C\.(<\/\w+>)?\.(?=[ <])/g, 'C.$1'); return r; }, API = { constis, responde: sale, escalas, gente, donde }; if (typeof module !== 'undefined' && module.exports) module.exports = API; raiz.CRONO = API;
})(typeof window !== 'undefined' ? window : globalThis);
