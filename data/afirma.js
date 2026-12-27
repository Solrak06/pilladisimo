/* Afirmaciones comprobadas, para «¿verdadero o falso?» y «¿es cierto que…?». Las lee js/afirma.js.
   @ materia; # lección; + frase verdadera ; otra manera de decirla => por qué; - frase falsa => por qué; -! frase falsa cuyo contrario es verdadero.
   Las de los ejercicios de cada lección se añaden solas (data/afirma-lecciones.js, de generar-indice.mjs). */
window.AFIRMA_TXT = String.raw`
@ biologia
# biomoleculas
-! El agua es una molécula apolar ; El agua es apolar => El oxígeno atrae más los electrones y queda con carga parcial negativa. Es polar, y por eso forma puentes de hidrógeno y disuelve sales.
+ El agua regula la temperatura por su calor específico alto ; El agua tiene un calor específico alto => Absorbe mucho calor y se calienta poco: romper sus puentes de hidrógeno gasta energía.
- Las sales minerales solo están disueltas en los seres vivos => También precipitadas, como en los huesos y las conchas.
- En una disolución hipertónica una célula animal se hincha y estalla => Pierde agua y se arruga. Se hincha en una hipotónica.
+ Una célula vegetal en un medio hipotónico se pone turgente => Entra agua y la pared aguanta la presión: no estalla.
- En la ósmosis se mueve el soluto => Se mueve el agua, del medio más diluido al más concentrado, a través de una membrana semipermeable.
# glucidos-lipidos
- Todos los glúcidos son dulces y solubles ; Todos los glúcidos son dulces => Los polisacáridos, como el almidón o la celulosa, ni son dulces ni se disuelven bien.
- La celulosa es un polisacárido de reserva => Es estructural: forma la pared de las células vegetales. De reserva son el almidón y el glucógeno.
+ El glucógeno es la reserva de glucosa de los animales => Se guarda en el hígado y en los músculos.
- La sacarosa es un azúcar reductor ; La sacarosa es reductora => Sus dos carbonos anoméricos están unidos en el enlace: no le queda ninguno libre.
+ La lactosa y la maltosa son reductoras => Les queda un carbono anomérico libre.
-! Los ácidos grasos saturados tienen dobles enlaces => Los saturados no tienen ninguno. Los insaturados, uno o más.
+ Los ácidos grasos insaturados tienen el punto de fusión más bajo que los saturados => El doble enlace dobla la cadena y se empaquetan peor: por eso el aceite es líquido.
- El colesterol es un lípido saponificable => Es un esteroide: no lleva ácidos grasos y no da jabón.
+ Los fosfolípidos son anfipáticos => Tienen una cabeza polar que busca el agua y dos colas apolares que la evitan. Por eso forman bicapas.
-! Los lípidos se definen por ser solubles en agua => Al revés: son insolubles en agua y solubles en disolventes orgánicos.
- Las grasas dan menos energía que los glúcidos => Dan más del doble: unas 9 kcal por gramo, y los glúcidos 4.
+ El almidón es la reserva de las plantas => Mezcla de amilosa y amilopectina, las dos de glucosa.
# proteinas
+ El enlace peptídico une el grupo carboxilo de un aminoácido con el amino del siguiente => Se suelta una molécula de agua.
- Al desnaturalizarse una proteína se rompen sus enlaces peptídicos ; La desnaturalización rompe los enlaces peptídicos => Pierde su forma, no su secuencia: la estructura primaria queda entera.
+ Una proteína desnaturalizada pierde su función => La función depende de la forma, y la forma se ha perdido.
- La estructura primaria de una proteína es la hélice alfa => Es la secuencia de aminoácidos. La hélice alfa es estructura secundaria.
+ La secuencia de aminoácidos determina la forma de la proteína ; La estructura primaria determina las demás => Según qué aminoácidos haya, la cadena se pliega de una manera o de otra.
+ La hemoglobina tiene estructura cuaternaria => Son cuatro cadenas, cada una con su grupo hemo.
# enzimas
- Los enzimas se consumen en la reacción ; Las enzimas se gastan al actuar => Salen igual que entraron y vuelven a trabajar: por eso bastan muy pocas.
-! Las enzimas aumentan la energía de activación => La bajan, y así la reacción va más deprisa.
- Las enzimas cambian el equilibrio de la reacción ; Las enzimas desplazan el equilibrio => Se llega antes al mismo equilibrio. No cambian ni el equilibrio ni la energía total.
+ Las enzimas son específicas => El centro activo solo encaja con su sustrato o con unos pocos parecidos.
- Todas las enzimas son proteínas => Casi todas. Las ribozimas son de ARN.
- Un inhibidor competitivo se une fuera del centro activo => Ocupa el centro activo y compite con el sustrato. Fuera se une el no competitivo.
+ La inhibición competitiva se vence con más sustrato ; Un inhibidor competitivo se vence añadiendo sustrato => Hay tanto sustrato que casi siempre llega antes: la velocidad máxima no cambia.
- A más temperatura una enzima siempre trabaja más deprisa => Solo hasta su temperatura óptima. Pasada esa, se desnaturaliza y deja de funcionar.
+ Una coenzima es una molécula orgánica no proteica => Ayuda a la enzima. Muchas salen de vitaminas, como el NAD⁺.
# celula
- Las células procariotas no tienen ribosomas => Sí tienen, de 70S. Lo que no tienen es núcleo ni orgánulos con membrana.
- Los ribosomas son orgánulos con membrana => No tienen membrana: son ARN ribosómico y proteínas.
+ Las mitocondrias tienen ADN propio ; Las mitocondrias y los cloroplastos tienen ADN propio => Es circular y sin núcleo, como el de una bacteria: es una prueba de la endosimbiosis.
- Las células vegetales no tienen mitocondrias => Las tienen, además de cloroplastos: también respiran.
- Las células animales tienen pared celular => No. La tienen las plantas (celulosa), los hongos (quitina) y casi todas las bacterias (mureína).
+ Los lisosomas llevan enzimas digestivas => Hidrolasas ácidas que digieren lo que entra o lo que sobra. Salen del aparato de Golgi.
- El retículo endoplasmático liso fabrica proteínas => Fabrica lípidos y elimina tóxicos. Las proteínas, el rugoso, que lleva ribosomas.
+ Los cloroplastos solo están en células que hacen la fotosíntesis => Las de las raíces, por ejemplo, no tienen.
- El núcleo está en todas las células => Las procariotas no tienen, y los glóbulos rojos humanos lo pierden al madurar.
+ La célula eucariota es mayor que la procariota ; Las células eucariotas son más grandes que las procariotas => Unas diez veces más larga, de media.
- El aparato de Golgi fabrica proteínas => Las recoge del retículo, las retoca y las reparte.
+ Los centriolos no están en las células de las plantas superiores => Forman el huso sin ellos.
# membrana
-! El transporte activo no gasta energía => Va contra gradiente y gasta ATP. El que no gasta es el pasivo.
- La difusión facilitada gasta ATP ; La difusión facilitada consume energía => Va a favor del gradiente por una proteína: no gasta energía.
+ La bomba de sodio y potasio gasta ATP => Saca tres iones de sodio y mete dos de potasio, contra gradiente.
+ El colesterol regula la fluidez de la membrana en las células animales => A temperatura alta la frena y a temperatura baja evita que se endurezca.
+ El oxígeno atraviesa la membrana por difusión simple => Es pequeño y apolar: pasa entre los lípidos.
- La glucosa atraviesa la membrana por difusión simple => Es grande y polar: necesita una proteína transportadora.
# division
- La mitosis produce cuatro células haploides => Eso es la meiosis. La mitosis da dos células iguales a la madre.
+ La mitosis produce dos células genéticamente iguales ; De la mitosis salen dos células idénticas a la madre => Cada una se lleva una copia de cada cromosoma.
- El ADN se duplica durante la mitosis => Se duplica antes, en la fase S de la interfase.
- La interfase es una etapa de reposo => La célula crece, trabaja y copia su ADN. Es la más larga.
- En la anafase de la mitosis se separan los cromosomas homólogos => Se separan las cromátidas hermanas. Los homólogos se separan en la anafase I de la meiosis.
+ Las células vegetales dividen el citoplasma con un tabique ; En las células vegetales la citocinesis se hace con un fragmoplasto => El fragmoplasto lo levanta en el centro. Las animales se estrangulan.
# meiosis
- La meiosis produce cuatro células iguales ; Las células de la meiosis son idénticas => Son cuatro, pero distintas: hay sobrecruzamiento y los homólogos se reparten al azar.
+ La meiosis produce cuatro células haploides => Con la mitad de cromosomas que la célula madre y todas distintas.
+ La meiosis aumenta la variabilidad genética => Por el sobrecruzamiento de la profase I y porque los homólogos se colocan al azar en la metafase I y así se reparten después.
- El sobrecruzamiento ocurre en la profase II ; El sobrecruzamiento ocurre en la mitosis => Ocurre en la profase I de la meiosis, entre cromosomas homólogos.
- Entre la meiosis I y la meiosis II se duplica el ADN => No hay otra copia: por eso acaban con la mitad.
- La meiosis ocurre en todas las células del cuerpo => Solo en las que dan gametos o esporas.
+ La primera división meiótica es reduccional ; La meiosis I es reduccional => Se separan los homólogos: de 2n se pasa a n.
# metabolismo
+ El anabolismo gasta energía => Construye moléculas grandes con otras pequeñas.
-! El catabolismo gasta energía => La libera: rompe moléculas y con eso se fabrica ATP.
- La fermentación necesita oxígeno => Es anaerobia. Solo da 2 ATP por glucosa.
# respiracion
- La glucólisis ocurre en la mitocondria ; La glucólisis tiene lugar en las mitocondrias => Ocurre en el citosol. Lo que sigue, con oxígeno, sí es en la mitocondria.
- La glucólisis necesita oxígeno => No lo necesita: también la hacen las células que fermentan.
+ El ciclo de Krebs ocurre en la matriz mitocondrial => Y la cadena respiratoria, en la membrana interna.
- Las plantas no respiran, solo hacen la fotosíntesis ; Las plantas solo respiran de noche => Respiran siempre, de día y de noche. De día, además, hacen la fotosíntesis.
+ El oxígeno es el último aceptor de electrones de la respiración aerobia => Al recogerlos se forma agua.
-! La fermentación da más ATP que la respiración => Da 2 por glucosa; la respiración aerobia, unos 30.
+ La mayor parte del ATP se produce en la cadena respiratoria ; La mayor parte del ATP de la respiración sale de la fosforilación oxidativa => Los protones vuelven por la ATP sintasa y la hacen girar.
- La glucólisis solo ocurre en los animales => La hacen casi todos los seres vivos, también las plantas y las bacterias.
- El ciclo de Krebs necesita luz => No tiene nada que ver con la luz: es parte de la respiración.
# fotosintesis
- El oxígeno de la fotosíntesis viene del dióxido de carbono ; El oxígeno que sueltan las plantas viene del CO₂ => Viene del agua, que se rompe con la luz: es la fotólisis.
- El ciclo de Calvin ocurre en los tilacoides => En el estroma. En los tilacoides ocurre la fase luminosa.
- En la fase oscura no hace falta luz nunca ; La fase oscura ocurre solo de noche => No usa la luz directamente, pero sí el ATP y el NADPH de la fase luminosa. Se hace de día.
+ La fase luminosa produce ATP, NADPH y oxígeno => Con el ATP y el NADPH se fija el CO₂ después.
- Todas las bacterias fotosintéticas desprenden oxígeno => Las cianobacterias, sí. Las que no usan agua, como las sulfobacterias, no.
+ El agua se rompe en la fase luminosa ; La fotólisis del agua ocurre en la fase luminosa => Da los electrones que pierde la clorofila, protones y oxígeno.
- La clorofila absorbe la luz verde => La refleja: por eso las hojas son verdes. Absorbe sobre todo la roja y la azul.
# genetica-molecular
- El ARN lleva timina ; El ARN tiene timina => Lleva uracilo en su lugar.
+ El ADN lleva timina ; El ADN tiene timina => Y el ARN, uracilo en su lugar.
+ La replicación del ADN es semiconservativa => Cada molécula nueva lleva una hebra vieja y una nueva. Lo probaron Meselson y Stahl.
- Las dos cadenas del ADN son paralelas => Son antiparalelas: una va de 5′ a 3′ y la otra de 3′ a 5′.
- La adenina se une a la guanina => Se une a la timina, con dos puentes de hidrógeno. La guanina, a la citosina, con tres.
+ El ADN con más guanina y citosina se separa a mayor temperatura ; Cuanto más GC tiene un ADN más alta es su temperatura de fusión => Cada par G-C tiene tres puentes de hidrógeno y cada A-T, dos.
- La ADN polimerasa empieza una cadena desde cero ; La ADN polimerasa puede iniciar una cadena => Necesita un cebador, que pone la primasa.
- La ADN polimerasa añade nucleótidos en sentido 3′ a 5′ => Alarga la cadena de 5′ a 3′.
# expresion
+ La transcripción ocurre en el núcleo de las células eucariotas => Y la traducción, en los ribosomas del citoplasma.
- La traducción copia el ADN en ARN => Eso es la transcripción. La traducción fabrica la proteína a partir del ARNm.
- Las bacterias tienen que madurar su ARN mensajero => Casi nunca tienen intrones: traducen el mensajero mientras se copia.
+ El ARN mensajero se lee en grupos de tres bases ; El ARN mensajero se lee por tripletes => Cada triplete es un codón.
- Todas las células de un organismo tienen genes distintos ; Una neurona y una célula de la piel tienen distinto ADN => Tienen los mismos. Cambia cuáles están encendidos.
# codigo-genetico
- El código genético es distinto en cada especie => Es casi universal: el mismo codón significa lo mismo en una bacteria y en ti.
- El código genético es ambiguo => Es degenerado: varios codones para un aminoácido. Pero cada codón significa una sola cosa.
+ El código genético es degenerado => Hay 64 codones y 20 aminoácidos: casi todos tienen más de uno.
+ Hay tres codones de terminación => UAA, UAG y UGA. No ponen ningún aminoácido.
# mutaciones-evolucion
- Todas las mutaciones son perjudiciales ; Las mutaciones siempre son malas => Muchas son neutras y alguna es útil: son la fuente de la variabilidad.
- Todas las mutaciones se heredan => Solo las de los gametos o las células que los forman. Las somáticas, no.
- Una sustitución de una base siempre cambia la proteína => Puede ser silenciosa: varios codones dan el mismo aminoácido.
+ Una deleción de una base cambia la pauta de lectura => Se mueven todos los codones que van detrás, y casi siempre da una proteína inútil.
# evolucion
- Los individuos evolucionan para adaptarse ; Los individuos se adaptan y pasan los cambios a sus hijos => Evolucionan las poblaciones. La variación aparece al azar y la selección deja más hijos a los que encajan.
- El ser humano viene del chimpancé ; El hombre desciende del mono actual => Comparten un antepasado común, que no era ni una cosa ni la otra.
- Los caracteres adquiridos se heredan => Era la idea de Lamarck. Lo que cambia en el cuerpo durante la vida no pasa a los genes de los gametos.
+ La selección natural actúa sobre el fenotipo => Es lo que se enfrenta al medio. Los genes van detrás.
# herencia
- Un carácter recesivo nunca se ve => Se ve en los homocigotos recesivos.
- El alelo dominante es siempre el más frecuente => Dominante dice cuál se ve, no cuántos lo llevan. La polidactilia es dominante y rara.
+ Dos padres sanos pueden tener un hijo con una enfermedad recesiva => Si los dos son portadores, uno de cada cuatro de media.
+ Un cruce de prueba sirve para saber el genotipo de un individuo con el carácter dominante => Se cruza con el recesivo: si sale algún recesivo, era heterocigoto.
- Los genes ligados se heredan de forma independiente => Van en el mismo cromosoma: tienden a pasar juntos, salvo que haya sobrecruzamiento.
- El sexo de un hijo lo decide la madre => El óvulo lleva siempre una X. Lo decide el espermatozoide, que lleva X o Y.
- El fenotipo depende solo del genotipo => También del ambiente: la alimentación cambia la altura.
# herencia-especial
- En la herencia intermedia un alelo domina sobre el otro => Ninguno domina: el heterocigoto sale a medio camino.
+ Una persona del grupo AB no tiene anticuerpos contra A ni contra B ; El grupo AB es el receptor universal => Lleva los dos antígenos: puede recibir glóbulos de todos los grupos.
+ El grupo 0 es el donante universal de glóbulos rojos => Sus glóbulos no llevan antígenos A ni B. Y si es Rh negativo, tampoco D.
# ligada-sexo
- Un padre daltónico pasa el daltonismo a sus hijos varones => A los hijos varones les da el cromosoma Y. A sus hijas les da su X: serán, por lo menos, portadoras.
+ El daltonismo es más frecuente en hombres => Con un solo X basta un alelo. Una mujer necesita dos.
# microbiologia
- Los virus son células => No son células: ácido nucleico y una cápsida de proteínas. Solo se multiplican dentro de una célula.
- Los antibióticos sirven contra los virus ; Los antibióticos curan la gripe => Atacan piezas de las bacterias, como la pared o los ribosomas. Un virus no las tiene.
+ Un retrovirus copia su ARN en ADN => Con la transcriptasa inversa. El VIH es uno.
- Los priones llevan ADN => Son solo proteínas mal plegadas: no llevan ácido nucleico.
- Los virus tienen metabolismo propio => No fabrican nada por su cuenta: usan la maquinaria de la célula que infectan.
+ Los virus necesitan una célula para reproducirse ; Los virus son parásitos obligados => Fuera de ella son partículas quietas.
- Todos los virus tienen ADN => Unos llevan ADN y otros ARN, como el de la gripe o el VIH. Nunca los dos a la vez como genoma.
- En el ciclo lisogénico la célula se rompe enseguida => El virus se queda dormido en el ADN de la célula. La que se rompe es la del ciclo lítico.
- Los hongos son plantas => No hacen la fotosíntesis y su pared es de quitina: son un reino aparte.
# bacterias
- Todas las bacterias son patógenas ; Todas las bacterias son malas => La mayoría no hacen daño y muchas ayudan: las del intestino, las del yogur, las que fijan nitrógeno.
- Las bacterias grampositivas tienen membrana externa => La tienen las gramnegativas. Las grampositivas llevan una pared gruesa de mureína.
+ La conjugación bacteriana no es reproducción => Pasa ADN de una bacteria a otra, pero no nace ninguna.
# biotecnologia
+ Las enzimas de restricción cortan el ADN en secuencias concretas => Son las tijeras de la ingeniería genética.
- La PCR sirve para multiplicar proteínas => Multiplica un trozo de ADN: en cada ciclo, el doble.
# inmunologia
-! La inmunidad innata tiene memoria => La memoria es de la adquirida: guarda linfocitos que ya conocen el antígeno.
- La fiebre es siempre mala => Es una defensa: frena a muchos microbios y acelera la respuesta. Muy alta, sí es peligrosa.
# anticuerpos
- Los linfocitos T fabrican anticuerpos ; Los anticuerpos los producen los linfocitos T => Los fabrican las células plasmáticas, que salen de los linfocitos B.
+ Los anticuerpos son proteínas => Son inmunoglobulinas: dos cadenas pesadas y dos ligeras, en forma de Y.
- Los anticuerpos matan directamente al microbio => Se le pegan: lo neutralizan, lo agrupan y lo marcan para que otros lo destruyan.
+ La respuesta secundaria es más rápida que la primaria => Ya hay células de memoria: responde antes, con más anticuerpos y durante más tiempo.
+ Los linfocitos T maduran en el timo => Por eso la T. Los B, en la médula ósea.
- Un antígeno es lo mismo que un anticuerpo => El antígeno es lo extraño. El anticuerpo, la proteína que lo reconoce.
# vacunas
-! Un suero da inmunidad duradera ; La sueroterapia da inmunidad activa => Da anticuerpos ya hechos: protege enseguida, pero se acaba en semanas. La duradera es la de la vacuna.
+ Las vacunas dan inmunidad activa artificial => El cuerpo fabrica sus anticuerpos y su memoria sin pasar la enfermedad.
- El sida y el VIH son lo mismo => El VIH es el virus. El sida es la fase de la infección en la que faltan defensas.
- En una enfermedad autoinmune el sistema inmunitario no responde => Responde contra el propio cuerpo. Cuando no responde es una inmunodeficiencia.
+ La alergia es una respuesta exagerada a algo inofensivo ; Una alergia es una respuesta inmunitaria exagerada => El polen no hace daño, pero el cuerpo suelta histamina como si lo hiciera.

@ quimica
# estructura-atomica
- Los isótopos de un elemento tienen distinto número de protones => Tienen los mismos protones y distinto número de neutrones.
+ El modelo de Bohr explica el espectro del hidrógeno => El electrón salta de una órbita a otra y suelta la diferencia de energía en un fotón. Con más electrones ya falla.
-! Al pasar un electrón a un nivel superior se emite energía ; Un electrón emite un fotón al subir de nivel => Al subir la absorbe. La emite al bajar.
- Se puede saber a la vez la posición y la velocidad exactas de un electrón => Lo impide el principio de incertidumbre de Heisenberg.
+ El número atómico es el número de protones => Es lo que dice qué elemento es.
- Los electrones giran en órbitas fijas ; Los electrones se mueven en órbitas circulares => Era el modelo de Bohr. Hoy se habla de orbitales: zonas donde es probable encontrarlos.
# configuracion
- Dos electrones de un átomo pueden tener los cuatro números cuánticos iguales => Lo prohíbe el principio de exclusión de Pauli.
-! El orbital 3d se llena antes que el 4s => Primero el 4s: su energía es menor. Al formar iones, los que salen antes son también los 4s.
+ En un orbital caben dos electrones como máximo => Con espines contrarios.
- Los orbitales 2p de un átomo se llenan de dos en dos => Primero uno en cada uno, con el mismo espín: es la regla de Hund.
# tabla-periodica
-! El radio atómico aumenta al avanzar en un periodo ; El radio atómico aumenta de izquierda a derecha => Disminuye: hay más protones y la misma capa, así que atraen más.
+ El radio atómico aumenta al bajar en un grupo => Cada elemento tiene una capa más.
+ Los gases nobles tienen la energía de ionización más alta de su periodo => Tienen la capa completa y la mayor carga nuclear efectiva del periodo.
-! La energía de ionización aumenta al bajar en un grupo => Disminuye: el último electrón está más lejos y mejor apantallado.
+ El flúor es el elemento más electronegativo => Es pequeño y le falta un solo electrón para completar la capa.
- Los metales alcalinos tienen una energía de ionización alta => La más baja de su periodo: pierden su único electrón de fuera con facilidad.
+ La electronegatividad aumenta hacia arriba y a la derecha => Sin contar los gases nobles. El máximo es el flúor.
- Los halógenos tienden a perder electrones ; Los halógenos forman cationes => Les falta uno para completar la capa: tienden a ganarlo.
# iones
-! Un catión es mayor que su átomo ; El Na⁺ es mayor que el átomo de Na => Es menor: pierde electrones, y muchas veces la capa entera.
+ Un anión es mayor que su átomo ; El Cl⁻ es mayor que el átomo de Cl => Con los mismos protones y más electrones, se repelen más y ocupa más.
+ Entre especies isoelectrónicas es menor la que tiene más protones => Los mismos electrones, atraídos con más fuerza.
# enlace
- Los compuestos iónicos conducen la electricidad en estado sólido ; El cloruro de sodio sólido conduce la electricidad => En sólido los iones están fijos. Conducen fundidos o disueltos.
+ Los metales conducen la electricidad en estado sólido => Sus electrones de valencia se mueven libres por la red.
- Los compuestos iónicos forman moléculas ; El NaCl forma moléculas => Forman una red de iones: la fórmula solo dice la proporción.
+ La energía de red es mayor cuanto mayor es la carga de los iones => Y cuanto más pequeños son. Por eso el MgO funde mucho más alto que el NaCl.
- Todas las sustancias covalentes tienen puntos de fusión bajos => Las moleculares, sí. El diamante o el cuarzo son redes covalentes y funden muy alto.
- El diamante conduce la electricidad => Todos sus electrones están en enlaces fijos. El grafito sí conduce.
+ El grafito conduce la electricidad => Cada carbono deja un electrón libre, que se mueve a lo largo de las capas.
+ Los sólidos iónicos son frágiles => Un golpe desplaza la red, quedan cargas iguales enfrentadas y se rompe.
- Los sólidos iónicos se disuelven bien en gasolina ; Los compuestos iónicos son solubles en disolventes apolares => Necesitan un disolvente polar, como el agua, que rodee los iones.
# geometria
- Una molécula con enlaces polares es siempre polar ; Si los enlaces son polares la molécula es polar => Depende de la forma. En el CO₂ o el CCl₄ los dipolos se anulan.
-! El CO₂ es una molécula polar => Es lineal: sus dos dipolos son iguales y contrarios, y se anulan.
+ El amoniaco es una molécula polar => Es una pirámide con un par libre: los dipolos se suman.
- El BF₃ tiene geometría piramidal => Es triangular plana: el boro no tiene pares libres.
+ El carbono del metano tiene hibridación sp³ => Cuatro enlaces simples hacia los vértices de un tetraedro, a 109,5°.
+ El metano es una molécula apolar => Es un tetraedro perfecto: los dipolos se anulan.
+ El agua es una molécula angular => Dos pares libres empujan a los enlaces: unos 104,5°.
- El agua es una molécula lineal => Es angular, por sus dos pares libres.
# intermoleculares
+ El agua hierve más alto que el sulfuro de hidrógeno ; El H₂O tiene mayor punto de ebullición que el H₂S => Sus moléculas se unen por puentes de hidrógeno, y las del H₂S no.
- Al hervir el agua se rompen los enlaces entre el oxígeno y el hidrógeno => Se rompen los puentes entre moléculas. El vapor sigue siendo H₂O.
- El metano forma puentes de hidrógeno => El hidrógeno tiene que ir unido a flúor, oxígeno o nitrógeno. El carbono no vale.
+ El HF tiene un punto de ebullición mayor que el HCl => Por los puentes de hidrógeno del HF, aunque el HCl sea más pesado.
+ Las fuerzas de London están en todas las moléculas ; Las fuerzas de dispersión están en todas las moléculas => También en las polares. Crecen con el tamaño.
# termoquimica
-! Una reacción exotérmica tiene entalpía positiva => Negativa: el sistema pierde calor. Positiva es la endotérmica.
+ La entalpía de formación de un elemento en su estado estándar es cero => Por convenio, si es su forma más estable: formarlo de sí mismo no cuesta nada. El oxígeno, por ejemplo, como $\mathrm{O_2}$.
- Las reacciones exotérmicas son siempre rápidas => La entalpía no dice nada de la velocidad. Eso depende de la energía de activación.
+ La combustión es siempre exotérmica ; Las combustiones son exotérmicas => Suelta calor: los enlaces del CO₂ y el H₂O son muy fuertes.
# hess
+ La entalpía es una función de estado => Solo cuentan el principio y el final. Por eso funciona la ley de Hess.
- Al dar la vuelta a una reacción su entalpía no cambia => Cambia de signo.
# espontaneidad
- Todas las reacciones exotérmicas son espontáneas ; Una reacción exotérmica siempre es espontánea => Decide $\Delta G=\Delta H-T\Delta S$. Si pierde desorden, deja de serlo a temperatura alta.
+ Una reacción con entalpía negativa y entropía positiva es siempre espontánea ; Si ΔH<0 y ΔS>0 la reacción es espontánea a cualquier temperatura => En $\Delta G=\Delta H-T\Delta S$ los dos términos restan.
- Una reacción espontánea es siempre rápida => Espontánea quiere decir que puede ocurrir sola, no cuánto tarda. El diamante pasa a grafito, y no lo verás.
+ Una reacción endotérmica puede ser espontánea => Si aumenta el desorden y la temperatura es alta. Un trozo de hielo se funde solo a temperatura ambiente.
# cinetica
- Un catalizador aumenta el rendimiento de la reacción ; Un catalizador desplaza el equilibrio => Solo hace que se llegue antes: acelera igual la directa y la inversa.
+ Un catalizador disminuye la energía de activación => Abre otro camino con una barrera más baja.
- Un catalizador cambia la entalpía de la reacción => No cambia ni los reactivos ni los productos, así que la entalpía es la misma.
+ Al aumentar la temperatura aumenta la velocidad de reacción ; La velocidad de reacción aumenta con la temperatura => Más choques llegan a la energía de activación. Pasa también en las exotérmicas.
- Un catalizador se consume en la reacción => Se recupera al final.
# ecuacion-velocidad
- Los órdenes de reacción son siempre los coeficientes estequiométricos ; El orden de reacción se saca de los coeficientes => Se sacan de los experimentos. Solo se saben de antemano en una reacción elemental; en las demás, si coinciden, es casualidad.
- La constante de velocidad depende de las concentraciones => Depende de la temperatura y del catalizador. La que cambia con las concentraciones es la velocidad.
- Las unidades de la constante de velocidad son siempre las mismas => Dependen del orden: s⁻¹ en orden 1, L·mol⁻¹·s⁻¹ en orden 2.
# equilibrio
- En el equilibrio la reacción se para ; En el equilibrio químico no hay reacción => Las dos siguen, a la misma velocidad. Por eso es dinámico.
- En el equilibrio hay la misma concentración de reactivos y productos ; En el equilibrio las concentraciones de reactivos y productos son iguales => Son constantes, no iguales. Cuánto hay de cada uno lo dice la constante.
+ La constante de equilibrio solo depende de la temperatura => Ni la presión, ni las concentraciones, ni el catalizador la cambian.
+ Si el cociente de reacción es menor que la constante la reacción va hacia los productos ; Si Q es menor que K se forman productos => Faltan productos para llegar al equilibrio.
# le-chatelier
- Al subir la temperatura aumenta la constante de equilibrio ; La constante de equilibrio aumenta con la temperatura => Solo si la reacción es endotérmica. En una exotérmica, disminuye.
+ Al aumentar la presión el equilibrio va hacia donde hay menos moles de gas => Así baja la presión. Si hay los mismos moles a los dos lados, no se mueve.
- Al aumentar la presión cambia la constante de equilibrio => Se mueven las cantidades, pero la constante es la misma: solo la cambia la temperatura.
- Añadir un sólido desplaza el equilibrio => Un sólido puro no entra en la constante: no se mueve nada.
- Añadir un gas inerte a volumen constante desplaza el equilibrio => Las presiones parciales no cambian: no se mueve.
+ Al aumentar la temperatura un equilibrio exotérmico va hacia los reactivos ; Al calentar una reacción exotérmica el equilibrio va hacia los reactivos => El calor es como un producto más: si añades, se consume.
+ Al retirar un producto el equilibrio va hacia los productos ; Si se quita un producto el equilibrio se desplaza hacia los productos => Repone lo que falta.
# solubilidad
- Un compuesto con menor producto de solubilidad es siempre menos soluble ; La sal con menor Kps es la menos soluble => Solo se pueden comparar así si tienen la misma estequiometría. Si no, hay que calcular la solubilidad.
+ El efecto del ion común disminuye la solubilidad => El equilibrio vuelve hacia el sólido.
- El producto de solubilidad cambia al añadir un ion común => Baja la solubilidad, no el producto, que solo depende de la temperatura.
+ Hay precipitado cuando el producto iónico supera al producto de solubilidad ; Si Q es mayor que Kps precipita => Sobran iones: caen al fondo hasta que Q vuelve a valer Kps.
# acido-base
+ Un ácido fuerte está totalmente disociado en agua => No queda casi nada sin disociar: por eso, si cede un solo protón, $[\mathrm{H_3O^+}]$ es la del ácido.
- Un ácido concentrado es lo mismo que un ácido fuerte ; Un ácido fuerte es un ácido concentrado => Fuerte dice cuánto se disocia. Concentrado, cuánto hay.
- El pH no puede ser negativo => Sí puede: HCl 10 M daría un pH cercano a −1. En clase casi siempre queda entre 0 y 14.
+ La base conjugada de un ácido fuerte es muy débil => El Cl⁻ no le quita protones al agua: por eso el NaCl es neutro.
- El agua es solo un ácido => Es anfótera: da un protón o lo acepta, según con quién esté.
- Si el pH baja una unidad la acidez se duplica => Se multiplica por diez: la escala es logarítmica.
- Todas las disoluciones de sales son neutras ; Las sales dan siempre disoluciones neutras => Depende de los iones. El NH₄Cl da un pH ácido y el acetato de sodio, básico.
+ El pH de una disolución de cloruro de amonio es ácido ; Una disolución de NH₄Cl es ácida => El NH₄⁺ le da protones al agua.
+ El pH de una disolución de acetato de sodio es básico ; Una disolución de acetato de sodio es básica => El acetato le quita protones al agua.
+ Una disolución de NaCl es neutra ; Una disolución de cloruro de sodio es neutra => Ninguno de sus iones reacciona con el agua.
- El amoniaco es un ácido => Es una base débil: acepta un protón y pasa a amonio.
- Al mezclar un ácido y una base siempre queda pH 7 => Depende de cuánto pongas y de lo fuertes que sean.
# acidos-debiles
+ Al diluir un ácido débil aumenta su grado de disociación => La concentración baja, pero se disocia una parte mayor. El pH sube igual.
- Un ácido débil tiene siempre un pH mayor que uno fuerte => Con la misma concentración, sí. Uno débil muy concentrado puede ser más ácido que uno fuerte muy diluido.
+ Cuanto mayor es la constante de acidez más fuerte es el ácido ; A mayor Ka más fuerte es el ácido => Se disocia más. Y menor es su pKa.
- Al añadir agua a un ácido su pH baja => Sube: está más diluido y se acerca a 7.
+ Una disolución reguladora resiste los cambios de pH => Tiene un ácido débil y su base conjugada: uno frena lo básico y otra, lo ácido.
# valoraciones
- El pH del punto de equivalencia es siempre 7 ; En el punto de equivalencia el pH es 7 => Solo entre ácido fuerte y base fuerte. Con ácido débil y base fuerte es mayor que 7.
+ En la valoración de un ácido débil con una base fuerte el punto de equivalencia es básico => Queda la base conjugada del ácido, que se hidroliza.
# redox
- El oxidante se oxida ; El agente oxidante pierde electrones => Oxida al otro: él gana electrones y se reduce.
+ El oxidante se reduce ; El agente oxidante gana electrones => Al quedarse con los electrones oxida al otro.
+ El reductor se oxida ; El agente reductor pierde electrones => Al dar electrones reduce al otro y él se oxida.
+ En una reacción redox los electrones que se ganan son los mismos que se pierden => Por eso se igualan antes de sumar las semirreacciones.
- El oxígeno tiene siempre número de oxidación −2 => En los peróxidos, como el H₂O₂, es −1; con el flúor, positivo; y en el O₂, cero.
# pilas
-! En una pila el cátodo es el polo negativo => En una pila es el positivo. En la electrolisis, el negativo.
+ La oxidación ocurre siempre en el ánodo ; En el ánodo se produce la oxidación => En la pila y en la electrolisis. Ánodo y oxidación empiezan por vocal.
+ Los electrones van del ánodo al cátodo => Por el hilo de fuera. Por el puente salino van iones.
- Por el puente salino pasan electrones => Pasan iones, que mantienen neutras las dos disoluciones.
- El potencial de reducción se multiplica por el número de electrones => El potencial no se multiplica: no depende de la cantidad. Lo que se multiplica es la energía.
+ Una reacción redox es espontánea si su potencial es positivo => Porque $\Delta G=-nFE$ sale negativo.
# electrolisis
- La electrolisis es un proceso espontáneo => Hay que darle corriente: es lo contrario de una pila.
+ La masa depositada es proporcional a la carga ; En la electrolisis la masa depositada es proporcional a la carga => Es la ley de Faraday: $m=\dfrac{I\,t\,M}{n\,F}$.
+ En la electrolisis del agua salen hidrógeno y oxígeno => El hidrógeno, en el cátodo, y el doble de volumen que de oxígeno.
# organica
- Todos los alcoholes tienen el grupo OH en el extremo de la cadena => También en medio: son secundarios, como el propan-2-ol, o terciarios.
+ Los alcoholes hierven más alto que los éteres con la misma masa ; El etanol hierve más alto que el dimetil éter => Forman puentes de hidrógeno entre ellos.
- El but-2-eno y el but-1-eno son el mismo compuesto => Son isómeros de posición: el doble enlace está en otro sitio.
- El etanol y el dimetil éter son el mismo compuesto => Son isómeros de función: C₂H₆O los dos, con distinto grupo.
+ Los alcanos son poco reactivos => Solo tienen enlaces sencillos y fuertes: arden y reaccionan con halógenos con luz.
- El benceno tiene tres dobles enlaces fijos => Los electrones se reparten por todo el anillo: los seis enlaces son iguales.
# isomeria
- Todos los alquenos tienen isomería geométrica ; Todos los alquenos presentan isomería cis-trans => Hace falta que cada carbono del doble enlace tenga dos grupos distintos. El propeno no la tiene.
+ Un carbono quiral está unido a cuatro grupos distintos ; Un carbono asimétrico tiene cuatro sustituyentes distintos => Si la molécula tiene solo uno, ella y su imagen en el espejo no se pueden superponer.
- Los isómeros tienen distinta fórmula molecular => Tienen la misma. Cambia cómo se unen o se colocan los átomos.
# reacciones-organicas
+ La regla de Markovnikov dice que el hidrógeno va al carbono con más hidrógenos => Y la otra parte, al carbono más sustituido.
- La deshidratación de un alcohol da un alcano => Da un alqueno: se va agua y aparece un doble enlace.
# oxidacion-esteres
+ Un alcohol primario se oxida a aldehído y después a ácido => Uno secundario se queda en cetona.
- Un alcohol terciario se oxida fácilmente ; Los alcoholes terciarios se oxidan a cetonas => No tiene hidrógeno en ese carbono: no se oxida sin romper la cadena.
+ Un ácido y un alcohol dan un éster y agua => Es la esterificación, un equilibrio que se acelera con ácido sulfúrico.
# polimeros
- El nailon es un polímero de adición => Es de condensación: al unirse los monómeros sale una molécula pequeña, como el agua.
+ El polietileno es un polímero de adición => Se abre el doble enlace del eteno y se unen sin perder nada.

@ fisica
# campo-gravitatorio
- Los astronautas flotan porque en la estación no hay gravedad ; En la Estación Espacial no hay gravedad => A 400 km la gravedad es cerca del 90 % de la del suelo. Flotan porque caen a la vez que la nave.
+ Dos masas distintas se atraen con la misma fuerza ; La Tierra y la Luna se atraen con la misma fuerza => Son una pareja de acción y reacción: iguales y de sentidos contrarios. Lo distinto es la aceleración.
- Los cuerpos más pesados caen más deprisa ; Un cuerpo de más masa cae más rápido => Sin aire caen igual: la fuerza es mayor, pero también lo que cuesta moverlos.
- El campo gravitatorio depende de la masa que se pone en él ; La intensidad del campo gravitatorio depende de la masa de prueba => Depende de la masa que lo crea y de la distancia. Lo que cambia es la fuerza.
- Si la distancia se duplica la fuerza gravitatoria se reduce a la mitad => Se reduce a la cuarta parte: va con el inverso del cuadrado.
- La gravedad de la Luna es cero ; En la Luna no hay gravedad => Es la sexta parte de la de la Tierra.
- El peso y la masa son lo mismo => La masa es cuánta materia hay, en kilos. El peso, la fuerza con que la atraen, en newtons.
+ El peso cambia de un planeta a otro ; El peso depende del lugar => La masa no: solo cambia $g$.
# potencial-gravitatorio
-! La energía potencial gravitatoria puede ser positiva con el cero en el infinito => Es siempre negativa: hay que dar energía para llevar la masa hasta el infinito.
+ La fuerza gravitatoria es conservativa ; El campo gravitatorio es conservativo => El trabajo no depende del camino, y en un camino cerrado es cero.
- La velocidad de escape depende de la masa del cuerpo que se lanza ; Un cohete más pesado necesita más velocidad de escape => En $v=\sqrt{2GM/R}$ no aparece la masa del cohete. La que sí crece es la energía.
- El potencial gravitatorio es un vector => Es un número. El vector es el campo.
# orbitas
-! Un satélite más alto va más rápido ; Cuanto más alta es la órbita mayor es la velocidad => Va más despacio: $v=\sqrt{GM/r}$. Y además recorre más: tarda mucho más.
- La velocidad orbital depende de la masa del satélite => Depende de la masa del planeta y del radio de la órbita.
+ Un planeta va más rápido en el perihelio que en el afelio ; Los planetas van más rápido cuando están cerca del Sol => Segunda ley de Kepler: áreas iguales en tiempos iguales.
- La Tierra gira alrededor del Sol a velocidad constante => Su órbita es una elipse: va algo más rápido en enero, cuando está más cerca.
+ Un satélite geoestacionario tarda un día en dar una vuelta => Y va sobre el ecuador, a unos 36 000 km de altura: por eso lo vemos quieto.
- Un satélite geoestacionario puede estar sobre Madrid => Tiene que estar sobre el ecuador: el plano de la órbita pasa por el centro de la Tierra.
- En una órbita circular la fuerza gravitatoria realiza trabajo => La fuerza es perpendicular a la velocidad: el trabajo es cero.
+ La Luna cae continuamente hacia la Tierra => Pero avanza tan deprisa que nunca llega: eso es una órbita.
- Un satélite necesita motores encendidos para mantenerse en órbita => Le basta la gravedad y su velocidad. Los motores solo corrigen.
+ El cuadrado del periodo es proporcional al cubo del radio => Es la tercera ley de Kepler.
# energia-orbital
+ La energía mecánica de un satélite en órbita es negativa => Está ligado: $E=-\dfrac{GMm}{2r}$. Con energía cero o positiva se escaparía.
# campo-electrico
- El potencial eléctrico es una magnitud vectorial ; El potencial eléctrico es un vector => Es un número, con su signo. El vector es el campo.
- Las líneas de campo eléctrico pueden cortarse ; Las líneas de campo se cruzan => En el cruce habría dos campos a la vez, y en cada punto solo hay uno.
+ Las líneas de campo eléctrico salen de las cargas positivas => Y entran en las negativas.
-! Una carga negativa se mueve en el sentido del campo eléctrico => La fuerza va al contrario: si parte parada, se mueve hacia potenciales mayores.
- Si el campo eléctrico es cero el potencial también es cero ; Donde el campo es nulo el potencial es nulo => En medio de dos cargas iguales el campo es cero y el potencial no.
- Si el potencial es cero el campo eléctrico es cero ; Donde el potencial es nulo el campo es nulo => En medio de dos cargas opuestas el potencial es cero y el campo no.
+ Las superficies equipotenciales son perpendiculares a las líneas de campo => Moverse por ellas no cuesta trabajo.
- La fuerza eléctrica es siempre de atracción => De atracción entre signos contrarios y de repulsión entre iguales. La gravitatoria es siempre de atracción.
+ La fuerza eléctrica es mucho mayor que la gravitatoria entre dos electrones => Unas $10^{42}$ veces.
# gauss
+ El campo eléctrico dentro de un conductor en equilibrio es cero ; En el interior de un conductor en equilibrio el campo es nulo => Si no lo fuera, las cargas se moverían. Todo el exceso de carga está en la superficie.
- El potencial dentro de un conductor en equilibrio es cero => Es constante, el mismo que en la superficie.
- El flujo a través de una superficie cerrada depende de su forma => Solo de la carga que encierra: $\Phi=Q/\varepsilon_0$.
# campo-magnetico
- La fuerza magnética aumenta la velocidad de una carga ; El campo magnético acelera las partículas en módulo => Es perpendicular a la velocidad: cambia la dirección, no la rapidez. No hace trabajo.
- Una carga en reposo en un campo magnético sufre una fuerza ; Una carga en reposo sufre fuerza magnética => Sin velocidad no hay fuerza: $\vec F=q\,\vec v\times\vec B$.
+ Una carga que entra paralela al campo magnético no se desvía => El producto vectorial vale cero: sigue recta.
- Se puede separar el polo norte de un imán del polo sur ; Al partir un imán se separan los polos => Salen dos imanes, cada uno con sus dos polos.
+ Un campo magnético no hace trabajo sobre una carga ; La fuerza magnética no realiza trabajo => Es siempre perpendicular al movimiento.
+ Una carga que entra perpendicular a un campo magnético uniforme hace un círculo => La fuerza apunta siempre al centro: $R=\dfrac{mv}{|q|B}$.
# corrientes
+ Dos hilos paralelos con corrientes en el mismo sentido se atraen => Con sentidos contrarios, se repelen.
- El campo magnético es conservativo => Sus líneas son cerradas: la circulación no es cero si hay corriente dentro.
# induccion
- Un campo magnético constante induce siempre una corriente ; Basta un campo magnético para inducir corriente => Tiene que cambiar el flujo: el campo, la superficie o el ángulo.
+ La corriente inducida se opone al cambio que la produce ; La corriente inducida se opone a la variación de flujo => Es la ley de Lenz, y es el signo menos de la de Faraday.
- La corriente inducida se opone siempre al campo magnético => Se opone al cambio. Si el flujo baja, la corriente crea un campo en el mismo sentido, para sostenerlo.
# alternador
- Un transformador funciona con corriente continua => Necesita un flujo que cambie: solo funciona con alterna.
+ La electricidad se transporta a alta tensión para perder menos ; Se transporta en alta tensión para reducir las pérdidas => Con la misma potencia pasa menos corriente, y el calor va con el cuadrado de la intensidad.
# mas
- En un movimiento armónico simple la aceleración es constante => Es proporcional a la elongación y va hacia el centro: $a=-\omega^2x$.
- El periodo de un muelle depende de la amplitud ; El periodo de un oscilador depende de la amplitud => Solo de la masa y de la constante: $T=2\pi\sqrt{m/k}$.
- El periodo de un péndulo depende de su masa => De la longitud y de la gravedad: $T=2\pi\sqrt{L/g}$, con oscilaciones pequeñas.
+ La velocidad de un oscilador es máxima en el centro ; En el MAS la velocidad es máxima en la posición de equilibrio => Y cero en los extremos, donde la aceleración es máxima.
# energia-mas
+ La energía de un oscilador es proporcional al cuadrado de la amplitud => $E=\tfrac12kA^2$: con el doble de amplitud, cuatro veces más.
# movimiento-ondulatorio
- Las ondas transportan materia => Transportan energía. Cada punto oscila y se queda en su sitio.
- Al cambiar de medio cambia la frecuencia de la onda ; La frecuencia de la luz cambia al entrar en el agua => La frecuencia la pone el foco. Cambian la velocidad y la longitud de onda.
- La velocidad de propagación de una onda es la velocidad con que vibran sus puntos => Son dos: la de la onda es constante; la de vibración cambia todo el rato.
+ Las ondas electromagnéticas se propagan en el vacío => A $3\cdot10^8$ m/s. Las mecánicas, como el sonido, necesitan un medio.
+ El sonido es una onda longitudinal ; Las ondas sonoras son longitudinales => El aire vibra en la misma dirección en que avanza.
+ La luz es una onda transversal => Los campos eléctrico y magnético vibran en perpendicular a la dirección en que avanza.
- La velocidad del sonido depende de su frecuencia => En el aire, los graves y los agudos van igual: si no, un concierto llegaría desordenado.
# sonido
- El sonido se propaga en el vacío ; El sonido se oye en el espacio => Es una onda mecánica: sin materia no hay sonido.
- El sonido es una onda transversal => En el aire es longitudinal: las moléculas vibran en la dirección en que avanza.
-! El sonido va más rápido en el aire que en el agua => Al revés: unos 340 m/s en el aire y cerca de 1500 en el agua.
- Con el doble de altavoces el nivel sonoro se duplica ; Dos altavoces de 60 dB dan 120 dB => Suben 3 dB: 63 dB. La escala es logarítmica.
- El eco es una refracción del sonido => Es una reflexión: el sonido rebota y vuelve.
- La intensidad del sonido es su tono => El tono es la frecuencia: grave o agudo. La intensidad es si suena fuerte o flojo.
# interferencias
- En una onda estacionaria se propaga energía => No avanza: la energía se queda entre los nodos.
- La difracción solo la hace la luz => La hacen todas las ondas: por eso oyes a alguien detrás de una esquina.
# optica-fisica
+ La luz va más despacio en el vidrio que en el aire => Va a $c/n$, y el vidrio tiene mayor índice.
-! Al pasar del aire al agua la luz se aleja de la normal => Se acerca: va más despacio en el agua.
-! La luz roja se desvía más que la violeta en un prisma ; El rojo se desvía más que el violeta => El violeta: su índice es mayor.
+ La frecuencia de la luz no cambia al pasar de un medio a otro => Cambian la velocidad y la longitud de onda, a la vez.
- El índice de refracción del vidrio es menor que 1 ; El índice de refracción del agua es menor que 1 => La luz va más despacio en un material que en el vacío: con $n=\frac cv$, sale mayor que 1.
# reflexion-total
- La reflexión total puede darse al pasar del aire al agua => Solo al ir de un medio de mayor índice a otro de menor.
+ La fibra óptica se basa en la reflexión total => La luz rebota dentro porque el núcleo tiene mayor índice que lo que lo rodea.
# optica-geometrica
-! Una lente divergente puede dar imágenes reales de un objeto real ; Una lente divergente da imágenes reales => Con un objeto real la imagen es siempre virtual, derecha y menor.
- Una lente convergente siempre da imágenes reales => Si el objeto está entre el foco y la lente, la imagen es virtual, derecha y mayor: es una lupa.
+ Una imagen virtual no se puede recoger en una pantalla => Los rayos no se cruzan ahí: solo lo parece.
# ojo-espejos
-! La miopía se corrige con una lente convergente ; Un miope lleva lentes convergentes => Con una divergente: la imagen se formaba delante de la retina.
+ La hipermetropía se corrige con lentes convergentes => La imagen se formaría detrás de la retina: hay que cerrar más los rayos.
-! La imagen de un espejo plano es real => Es virtual: está detrás del espejo, del mismo tamaño y derecha.
# fisica-moderna
- Con más intensidad de luz salen electrones con más energía ; Al aumentar la intensidad aumenta la energía cinética de los electrones => Salen más electrones, no más rápidos. La energía depende de la frecuencia.
- Con luz roja muy intensa siempre se arrancan electrones ; Cualquier luz arranca electrones si es muy intensa => Por debajo de la frecuencia umbral no sale ninguno, por mucha luz que haya.
+ El potencial de frenado depende de la frecuencia de la luz ; El potencial de frenado no depende de la intensidad => $eV_0=hf-W$: la intensidad no aparece.
+ La energía de un fotón es proporcional a su frecuencia => $E=hf$.
- La luz es solo una onda ; La luz es solo una partícula => Tiene las dos caras: se difracta como una onda y arranca electrones de uno en uno, como una partícula.
# dualidad
+ Las partículas también se comportan como ondas => Con $\lambda=h/p$. Los electrones se difractan en un cristal.
- Todos los cuerpos en movimiento muestran su onda => La longitud de onda de una pelota es tan pequeña que no se puede ver nada.
# relatividad
- La velocidad de la luz depende de la velocidad de quien la emite ; La velocidad de la luz depende del observador => En el vacío es la misma para todos los observadores inerciales. Es un postulado de Einstein.
+ Un reloj en movimiento va más despacio ; El tiempo pasa más despacio para quien se mueve muy rápido => Visto desde fuera: es la dilatación del tiempo.
- Un objeto en movimiento se alarga => Se contrae, y solo en la dirección en que se mueve.
- Un cuerpo con masa puede alcanzar la velocidad de la luz => Haría falta una energía infinita.
# masa-energia
- La masa de un núcleo es la suma de las masas de sus protones y neutrones => Pesa menos. Lo que falta es el defecto de masa, y equivale a la energía que los une: $E=\Delta m\,c^2$.
# fisica-nuclear
+ La fusión nuclear libera más energía por kilo que la fisión ; La fusión da más energía por kilogramo que la fisión => Y es lo que hace brillar al Sol.
- Cuanta más energía de enlace total tiene un núcleo más estable es => Cuenta la energía por nucleón. La mayor, cerca del hierro.
- En una reacción nuclear se conserva la masa => Se conservan las cargas y el número de nucleones. Un poco de masa pasa a energía.
# desintegracion
- Al cabo de dos periodos de semidesintegración no queda nada ; Tras dos semividas ha desaparecido toda la muestra => Queda la cuarta parte: cada periodo se va la mitad de lo que hay.
- La actividad de una muestra es constante => Baja con el tiempo, a la vez que los núcleos que quedan.
+ En la desintegración alfa el número másico baja en cuatro => Y el atómico, en dos: sale un núcleo de helio.
- En la desintegración beta sale un electrón de la corteza => Sale del núcleo: un neutrón pasa a protón y suelta un electrón y un antineutrino.
- Los rayos gamma cambian el elemento => Solo se llevan energía: ni protones ni neutrones cambian.
+ La radiación gamma es la más penetrante => A la alfa la para una hoja de papel; a la beta, una lámina de aluminio; a la gamma, un buen grosor de plomo.
- La temperatura cambia la velocidad de la desintegración radiactiva => Depende solo del núcleo: ni calor ni presión la mueven.
# particulas
+ Los protones y los neutrones están hechos de quarks => Tres cada uno: uud el protón y udd el neutrón.
- El electrón está formado por quarks => Es un leptón, y una partícula elemental.

@ mat
# continuidad
+ Si f es continua en un intervalo cerrado y cambia de signo tiene una raíz ; Una función continua que cambia de signo en un intervalo se anula => Es el teorema de Bolzano.
- Si f(a) y f(b) tienen el mismo signo no hay raíces entre a y b => Bolzano no dice nada en ese caso. $x^2$ entre −1 y 1 es positiva en los extremos y se anula en 0.
- Si existe el límite en un punto la función es continua => Hace falta, además, que la función exista ahí y valga lo mismo.
# derivabilidad
- Toda función continua es derivable ; Todas las funciones continuas son derivables ; Si es continua es derivable => $|x|$ es continua en 0 y hace un pico: no es derivable.
+ Toda función derivable es continua ; Si es derivable es continua => Al revés no vale: $|x|$ es continua en 0 y no derivable.
# monotonia
- Si la derivada se anula en un punto hay un máximo o un mínimo ; Si f'(a)=0 hay un extremo ; Si la derivada es cero hay un extremo relativo => La derivada de $x^3$ se anula en 0 y no hay extremo: es un punto de inflexión.
- Un máximo relativo es siempre el valor más grande de la función ; Un máximo relativo es un máximo absoluto => Es el mayor de su alrededor. Lejos puede haber otros más altos.
- Un mínimo relativo es siempre menor que un máximo relativo => $x+\frac1x$ tiene un máximo que vale −2 y un mínimo que vale 2.
+ Si la derivada es positiva en un intervalo la función crece ; Si f'>0 la función es creciente => La pendiente de la tangente es positiva.
+ En un máximo relativo de una función derivable la derivada es cero ; Si hay un extremo relativo y es derivable la derivada es cero => La tangente es horizontal. Al revés no vale: derivada cero no asegura un extremo.
# curvatura
- Si la segunda derivada se anula hay un punto de inflexión ; Si f''(a)=0 hay un punto de inflexión => Tiene que cambiar la curvatura. En $x^4$ la segunda derivada se anula en 0 y no hay inflexión.
# teoremas
- El teorema de Rolle dice dónde está el punto en que se anula la derivada => Dice que hay alguno, no cuál ni cuántos.
+ Una función continua en un intervalo cerrado tiene máximo y mínimo absolutos => Es el teorema de Weierstrass.
# limites
- Infinito partido por infinito es uno ; ∞/∞ vale 1 => Es una indeterminación: puede dar cualquier cosa. Hay que comparar los grados o usar L'Hôpital.
- Cero partido por cero es cero => Es una indeterminación: hay que simplificar o usar L'Hôpital.
- La regla de L'Hôpital sirve para cualquier límite ; L'Hôpital se puede aplicar siempre => Solo si sale 0/0 o ∞/∞.
# representacion
- Una función no puede cortar a su asíntota ; La gráfica nunca corta a su asíntota horizontal => A una horizontal u oblicua, sí puede. A una vertical, no.
- Una función puede tener tres asíntotas horizontales => Como mucho dos: una por cada lado.
# integrales
- La integral de un producto es el producto de las integrales => Para un producto se usa partes o un cambio de variable.
+ Una función continua tiene infinitas primitivas ; Una función tiene infinitas primitivas => Todas se diferencian en una constante: por eso se escribe $+C$.
# definida
- La integral definida es siempre un área ; La integral definida da el área => Lo que queda bajo el eje resta. Para el área hay que partir por los cortes y tomar valores absolutos.
- Si la integral definida es cero la función es cero => Pueden compensarse lo de arriba y lo de abajo: $\int_{-1}^{1}x\,dx=0$.
+ Si se cambian los límites de integración la integral cambia de signo => $\int_a^b f=-\int_b^a f$.
# matrices
- El producto de matrices es conmutativo ; A·B es igual a B·A ; AB=BA => El orden importa: casi siempre $AB\neq BA$. A veces uno de los dos ni existe.
- (A+B)² es igual a A²+2AB+B² => Sale $A^2+AB+BA+B^2$. Solo coincide si conmutan.
- Si AB=0 una de las dos matrices es cero ; Si el producto de dos matrices es nulo una de ellas es nula => Dos matrices no nulas pueden dar la nula.
+ La traspuesta de un producto es el producto de las traspuestas en orden contrario ; (AB)ᵗ=BᵗAᵗ => El orden se invierte, como en la inversa.
- Solo se pueden multiplicar matrices cuadradas => Basta que las columnas de la primera sean tantas como las filas de la segunda.
+ Se pueden sumar matrices del mismo tamaño ; Solo se pueden sumar matrices del mismo orden => Se suma casilla con casilla.
# inversa
+ Una matriz tiene inversa si su determinante no es cero ; Una matriz es invertible si su determinante es distinto de cero => Y tiene que ser cuadrada.
- Todas las matrices cuadradas tienen inversa => Solo las de determinante distinto de cero.
- La inversa de AB es A⁻¹B⁻¹ => Es $B^{-1}A^{-1}$: se invierte el orden.
# determinantes
- El determinante de una suma es la suma de los determinantes ; |A+B|=|A|+|B| => No se cumple. Lo que sí vale es el producto: $|AB|=|A||B|$.
- El determinante de 2A es el doble del de A ; |2A|=2|A| => Sale $2^n|A|$, con $n$ el orden: en una 3×3, ocho veces.
+ Si se cambian dos filas el determinante cambia de signo ; Al intercambiar dos filas el determinante cambia de signo => El valor absoluto es el mismo.
+ Si una matriz tiene dos filas proporcionales su determinante es cero ; Si dos filas son iguales el determinante es cero => Una sale de la otra: no son independientes.
- Solo tienen determinante las matrices de 3×3 => Todas las cuadradas. Las que no son cuadradas no tienen.
+ El determinante de la inversa es el inverso del determinante => Porque $|A|\,|A^{-1}|=1$.
+ El determinante de la traspuesta es el mismo que el de la matriz ; Una matriz y su traspuesta tienen el mismo determinante => Vale para filas lo que vale para columnas.
# rango
-! El rango puede ser mayor que el número de filas => Nunca pasa del número de filas ni del de columnas.
# discusion
- Un sistema con más incógnitas que ecuaciones siempre tiene solución => Puede ser incompatible: $x+y+z=1$ y $x+y+z=2$. Lo que no puede tener es solución única.
+ Un sistema homogéneo siempre tiene solución => Por lo menos la de todo ceros.
- Si el determinante es cero el sistema no tiene solución => Puede no tener ninguna o tener infinitas: se decide con los rangos.
- Un sistema puede tener exactamente dos soluciones ; Un sistema lineal puede tener dos soluciones => Ninguna, una o infinitas. Si tiene dos, tiene todas las de la recta que las une.
# vectores
+ Dos vectores son perpendiculares si su producto escalar es cero ; Si el producto escalar es cero los vectores son perpendiculares => Con ninguno de los dos nulo.
# productos
- El producto vectorial es conmutativo => Cambia de signo: $\vec u\times\vec v=-\vec v\times\vec u$.
+ El módulo del producto vectorial es el área del paralelogramo => Con los dos vectores como lados. El triángulo, la mitad.
- El producto escalar de dos vectores es un vector => Es un número. Un vector es el producto vectorial.
# posiciones
- Dos rectas que no se cortan son paralelas => En el espacio pueden cruzarse: ni se cortan ni son paralelas.
- Dos rectas perpendiculares a una tercera son paralelas => En el plano, sí. En el espacio pueden cruzarse o cortarse.
# sucesos
- Dos sucesos incompatibles son independientes ; Los sucesos incompatibles son independientes => Al revés: si pasa uno, el otro ya no puede pasar. Con probabilidad no nula, dependen.
- La probabilidad de la unión es siempre la suma ; P(A∪B)=P(A)+P(B) siempre => Hay que restar la intersección. Solo es la suma si son incompatibles.
- La probabilidad puede ser mayor que 1 => Va siempre de 0 a 1.
+ La probabilidad del suceso contrario es 1 menos la del suceso => Entre los dos lo cubren todo.
# condicionada
- P(A|B) es lo mismo que P(B|A) => Se divide entre cosas distintas. Dar positivo si estás enfermo no es estar enfermo si das positivo.
+ Si A y B son independientes P(A∩B)=P(A)·P(B) ; Dos sucesos son independientes si la probabilidad de la intersección es el producto => Es la definición: que pase uno no cambia el otro.
- Si sale cara cinco veces seguidas es más probable que salga cruz => La moneda no tiene memoria: sigue siendo 1/2.
# binomial
- La media de una binomial es la probabilidad de éxito => Es $np$. La desviación típica, $\sqrt{npq}$.
+ En una binomial los intentos son independientes => Y todos con la misma probabilidad de éxito.
# normal
- En una distribución normal la probabilidad de un valor exacto se busca en la tabla => Es cero: en una continua solo tiene probabilidad un intervalo.
+ La curva normal es simétrica respecto a la media => Por eso la media deja la mitad a cada lado.
# intervalos
- Con más confianza el intervalo es más estrecho ; Al aumentar el nivel de confianza el intervalo se estrecha => Se ensancha: para fallar menos hay que abarcar más.
+ Al aumentar el tamaño de la muestra el intervalo se estrecha ; Con una muestra mayor el error es menor => El error lleva $\sqrt n$ dividiendo.
- Para reducir el error a la mitad basta duplicar la muestra ; Con el doble de muestra el error es la mitad => Hay que multiplicarla por cuatro.
# pl
+ El óptimo de un problema de programación lineal está en un vértice => O en todo un lado, si dos vértices empatan. Nunca solo dentro.
# derivadas
- La derivada de un producto es el producto de las derivadas => Es $f'g+fg'$.
- La derivada de una constante es la constante => Es cero: una constante no cambia.
+ La derivada en un punto es la pendiente de la recta tangente ; La derivada es la pendiente de la tangente => En ese punto.
# planos
+ El vector (A, B, C) es perpendicular al plano Ax+By+Cz+D=0 => Es su vector normal.
# muestreo
- Una muestra grande es siempre representativa => Si está mal elegida, no. Preguntar a un millón en un estadio no dice qué piensa el país.

@ empresa
# produccion
- El umbral de rentabilidad es donde el beneficio es máximo ; En el punto muerto el beneficio es máximo => Es donde el beneficio es cero: los ingresos igualan a los costes. A partir de ahí se gana.
+ En el punto muerto el beneficio es cero ; En el umbral de rentabilidad no se gana ni se pierde => Los ingresos cubren justo los costes fijos y los variables.
- Los costes fijos dependen de lo que se produce ; Los costes fijos aumentan con la producción => No cambian con la cantidad, como el alquiler. Los que cambian son los variables.
+ Los costes variables dependen de lo que se produce ; Los costes variables aumentan con la producción => Como la materia prima: cuanto más fabricas, más gastas.
- Los costes fijos por unidad son constantes => El total es constante. Por unidad baja al producir más, porque se reparte.
# productividad
- Producir más es ser más productivo ; Si aumenta la producción aumenta la productividad => Productividad es lo que se produce entre lo que se usa. Con el doble de horas y el doble de piezas, es la misma.
# almacen-maduracion
- El stock de seguridad es la cantidad que hay que pedir cada vez => Es lo que se guarda por si hay un retraso. Lo que se pide es el lote.
# contabilidad
- El patrimonio neto es lo que la empresa debe => Eso es el pasivo. El neto es lo que queda para los socios: activo menos pasivo.
+ El activo es igual al patrimonio neto más el pasivo ; Activo = neto + pasivo => Lo que tiene la empresa sale de sus socios o de deudas.
- Un gasto es lo mismo que un pago ; Gasto y pago son lo mismo => El gasto nace al consumir algo; el pago, al dar el dinero. Puedes gastar hoy y pagar en marzo.
- Las existencias son activo no corriente => Son activo corriente: se venden o se gastan en menos de un año.
- La amortización es un pago ; Amortizar una máquina es pagarla => Es un gasto sin salida de dinero: reparte el coste de la máquina entre sus años de uso.
+ La maquinaria es activo no corriente ; Las máquinas son activo no corriente => Se queda más de un año en la empresa.
- El capital social es un activo ; El capital social es parte del activo => Es patrimonio neto: dice de dónde vino el dinero, no dónde está.
- Los clientes que deben dinero son pasivo => Son activo corriente: es dinero que van a pagar a la empresa.
# liquidez
+ Un fondo de maniobra negativo indica riesgo de no poder pagar a corto plazo ; Si el fondo de maniobra es negativo puede haber suspensión de pagos => El activo corriente no cubre las deudas a corto. En un supermercado, que cobra antes de pagar, puede ser normal.
- Una empresa con beneficios siempre tiene dinero para pagar ; Si hay beneficios hay liquidez => Puede haber vendido a crédito y no haber cobrado aún.
+ Una empresa está en quiebra técnica si debe más de lo que tiene => El patrimonio neto es negativo.
# rentabilidad
- Endeudarse siempre baja la rentabilidad financiera => Si la rentabilidad económica es mayor que el interés, la sube: es el apalancamiento.
# inversion
+ Una inversión interesa si su VAN es positivo ; Si el VAN es positivo la inversión es rentable => Devuelve lo invertido, el interés pedido y algo más.
- Entre dos inversiones es mejor la de menor plazo de recuperación ; El payback dice qué inversión es más rentable => El plazo de recuperación mira la rapidez y olvida lo que se cobra después.
+ La TIR es la tasa que hace cero el VAN => Si supera el coste del dinero, interesa.
# finanzas
- La autofinanciación viene de los bancos => Viene de la propia empresa: beneficios que no se reparten, reservas y amortizaciones.
- El patrimonio de los socios responde de las deudas en una sociedad limitada => Solo responden con lo que han aportado.
# formas-juridicas
- El autónomo responde solo con el dinero del negocio ; Un empresario individual tiene responsabilidad limitada => Responde con todo su patrimonio, también el personal.
+ En una sociedad limitada los socios responden solo con lo que aportan => La responsabilidad es limitada al capital.
- Hacen falta 60 000 euros para crear una sociedad limitada => Eso es para una anónima. Una limitada se puede crear desde 1 euro, desde la ley de 2022.
+ En una cooperativa cada socio tiene un voto ; En una cooperativa cada persona es un voto => Da igual cuánto dinero haya puesto.
# marketing-rrhh
- El marketing es la publicidad ; Marketing y publicidad son lo mismo => La publicidad es una parte de la comunicación. El marketing empieza antes: a quién, qué, a qué precio y dónde.
# vida-cuota
- La cuota de mercado son las ventas de la empresa => Son sus ventas partidas por las de todo el mercado, en porcentaje.
# motivacion
- Para Herzberg un buen sueldo motiva ; Según Herzberg el sueldo es un factor de motivación => Es un factor de higiene: si falta, disgusta; si está, no motiva por sí solo.
# crecer-investigar
- La fusión y la absorción son lo mismo => En la fusión nace una empresa nueva. En la absorción, una se queda con la otra.
# entorno-innovacion
- El PIB incluye el trabajo doméstico no pagado ; El PIB incluye el trabajo doméstico => No lo cuenta: mide lo que se compra y se vende, y también los servicios públicos, por lo que cuestan.
-! La depreciación del euro abarata las importaciones ; Si el euro se deprecia importar es más barato => Las encarece: hacen falta más euros para lo mismo. Lo que ayuda es a exportar.
-! Si suben los tipos de interés aumenta la inversión ; Al subir los tipos de interés las empresas invierten más => Pedir prestado es más caro: se invierte y se consume menos.
- Si baja la inflación bajan los precios => Los precios siguen subiendo, más despacio. Que bajen es deflación.
# cuatro-p
+ Las cuatro P del marketing son producto precio promoción y distribución ; Las 4 P son producto, precio, distribución y comunicación => La cuarta, distribución, viene de *place*; y promoción es la comunicación.
# organigrama
- Una empresa pequeña necesita un organigrama matricial => Le basta uno lineal, con pocas personas y un solo jefe.
# estrategia
- Una empresa puede tener el coste más bajo y el producto más exclusivo sin problema => Porter avisa de que querer las dos cosas suele dejarla a medias.
# contratar
- El sueldo bruto es lo que cobra el trabajador en la mano => Eso es el neto. Al bruto le quitan la cotización y el IRPF.

@ historia
# al-andalus
- Todos los habitantes de al-Ándalus eran árabes => Los árabes eran pocos. Había bereberes, muladíes, que eran hispanos convertidos, mozárabes y judíos.
+ Los mozárabes eran cristianos que vivían en al-Ándalus => Los muladíes, en cambio, eran cristianos convertidos al islam.
- Los mudéjares eran cristianos en tierra musulmana => Eran musulmanes en tierra cristiana. Los cristianos en al-Ándalus eran los mozárabes.
- El califato de Córdoba dependía de Damasco => Abderramán III se proclama califa en 929: ya no reconoce a ningún otro.
# monarquia-hispanica
- Los Reyes Católicos unieron sus reinos en un solo Estado ; Los Reyes Católicos crearon un Estado único => Fue una unión de coronas: cada reino siguió con sus leyes, Cortes y moneda.
+ Los judíos fueron expulsados en 1492 => El mismo año que cae Granada y Colón llega a América.
- Navarra se unió con el matrimonio de Isabel y Fernando => Se incorporó después: Fernando la conquista en 1512.
+ La Inquisición la crearon los Reyes Católicos en Castilla ; La Inquisición española se creó en 1478 => Para perseguir a los judeoconversos de los que se sospechaba.
# austrias-mayores
- Carlos I heredó un solo reino => Heredó cuatro herencias: la de Castilla, la de Aragón, la de Borgoña y la de los Habsburgo.
# austrias-menores
+ Los validos gobernaban en nombre del rey => Como Lerma con Felipe III y Olivares con Felipe IV.
- Los moriscos fueron expulsados por los Reyes Católicos => Los expulsó Felipe III, de 1609 a 1614. Los Reyes Católicos expulsaron a los judíos.
# borbones
+ Los Decretos de Nueva Planta acabaron con los fueros de la Corona de Aragón => Los da Felipe V entre 1707 y 1716, durante la guerra de Sucesión y al acabarla. Navarra y las provincias vascas conservan los suyos.
- La guerra de Sucesión la ganó el archiduque Carlos => Reinó Felipe V, el Borbón, reconocido en Utrecht en 1713.
# cadiz-1812
+ La Constitución de 1812 reconoce la soberanía nacional ; La Constitución de Cádiz proclama la soberanía nacional => El poder es de la nación, no del rey.
- La Constitución de 1812 reconoce la libertad religiosa ; La Constitución de 1812 establece la libertad de culto => Declara la religión católica como única y prohíbe las demás.
- La Constitución de 1812 da el voto a las mujeres => Solo votan los hombres, y de forma indirecta. Las mujeres votan desde 1933.
- La Constitución de 1812 estuvo en vigor muchos años => Fernando VII la anula en 1814. Vuelve de 1820 a 1823 y unos meses entre 1836 y 1837.
# fernando-vii
+ Fernando VII derogó la Constitución de 1812 => Al volver, en 1814, y otra vez en 1823, con los Cien Mil Hijos de San Luis.
# isabel-ii
- La primera guerra carlista fue solo una pelea por el trono => También por el modelo: absolutismo, religión y fueros contra liberalismo.
+ La regente María Cristina se apoyó en los liberales ; María Cristina se apoyó en los liberales contra los carlistas => Los necesitaba para defender el trono de Isabel.
# constituciones-desamortizacion
- La Constitución de 1845 establece la soberanía nacional ; La Constitución de 1845 reconoce la soberanía nacional => Es moderada: la soberanía la comparten el rey y las Cortes.
- La desamortización repartió la tierra entre los campesinos ; La desamortización de Mendizábal dio tierras a los campesinos pobres => Se vendió en subasta: la compraron burgueses y nobles con dinero.
+ La desamortización de Madoz afectó también a los bienes de los municipios ; La desamortización de Madoz vendió los bienes comunales => La de Mendizábal, en 1836, fue sobre todo de la Iglesia. La de Madoz es de 1855.
# sexenio
+ La Constitución de 1869 establece el sufragio universal masculino => Fue el primero directo en España: el de 1812 era indirecto. También trajo la libertad de cultos.
- La Primera República duró muchos años => Once meses como república parlamentaria, de febrero de 1873 a enero de 1874, con cuatro presidentes.
- Amadeo de Saboya era un Borbón => Era italiano, hijo del rey Víctor Manuel II. Abdicó en 1873.
# restauracion
- La Constitución de 1876 establece el sufragio universal ; La Constitución de 1876 reconoce el sufragio universal => Lo deja para una ley. El universal masculino llega en 1890, con Sagasta.
- En la Restauración los gobiernos cambiaban porque perdían las elecciones ; En la Restauración ganaba las elecciones el más votado => Al revés: el rey encargaba gobierno al otro partido y las elecciones se amañaban para darle mayoría.
+ La Constitución de 1876 establece la soberanía compartida ; En la Constitución de 1876 la soberanía es del rey y las Cortes => Es la idea de Cánovas.
+ El turno pacífico se apoyaba en el caciquismo => Los caciques conseguían los votos y el Ministerio repartía los escaños en el encasillado.
# nacionalismos-98
- En 1898 España perdió Marruecos ; En 1898 España pierde Marruecos => Pierde Cuba, Puerto Rico, Filipinas y Guam. El protectorado de Marruecos es de 1912.
- Cuba se independizó sin guerra => Hubo tres guerras: 1868-1878, 1879-1880 y 1895-1898.
# alfonso-xiii
- España luchó en la Primera Guerra Mundial ; España participó en la Primera Guerra Mundial => Fue neutral. Vendió a los dos bandos: subieron los beneficios y también los precios.
+ El desastre de Annual fue en 1921 => En el Rif murieron miles de soldados. Pedir responsabilidades hundió al sistema.
# primo-de-rivera
+ El rey Alfonso XIII aceptó el golpe de Primo de Rivera ; Alfonso XIII apoyó la dictadura de Primo de Rivera => En 1923. Por eso, cuando cayó la dictadura, el rey cayó detrás.
# segunda-republica
+ Las mujeres votaron por primera vez en unas elecciones generales en 1933 ; Las mujeres españolas votaron por primera vez en 1933 => El derecho lo da la Constitución de 1931, tras el debate de Clara Campoamor.
- La Segunda República llegó con un golpe de Estado ; La Segunda República se proclamó tras una guerra => Llegó tras las elecciones municipales del 12 de abril de 1931: el rey se marchó y se proclamó el 14.
- La Constitución de 1931 establecía un Estado confesional => Lo declara sin religión oficial, y separa la Iglesia del Estado.
- Victoria Kent defendió el voto femenino en 1931 => Pidió aplazarlo: temía que votaran lo que dijera la Iglesia. Lo defendió Clara Campoamor.
# bienio-frente-popular
- La revolución de Asturias fue en 1936 => Fue en octubre de 1934, cuando la CEDA entró en el Gobierno.
# guerra-civil
- La guerra civil empezó con las elecciones de febrero de 1936 => Empezó con el golpe militar del 17 y 18 de julio, que fracasó en parte del país.
+ Alemania e Italia ayudaron a Franco => Con aviones, soldados y material. A la República, la URSS y las Brigadas Internacionales.
- Francia y el Reino Unido ayudaron a la República con armas => Impulsaron el Comité de No Intervención. Francia dejó pasar algunas armas y aviones, pero oficialmente tampoco ayudaba.
# franquismo
- El franquismo fue igual de principio a fin => Pasó de la autarquía y el hambre al desarrollo de los sesenta. Lo que no cambió es que no había libertades.
- España luchó en la Segunda Guerra Mundial ; España participó en la Segunda Guerra Mundial => Fue neutral y luego no beligerante. Mandó la División Azul, de voluntarios, contra la URSS.
- Franco permitió los partidos políticos ; En el franquismo había partidos políticos => Solo uno, la Falange unida al resto en 1937. Los demás estaban prohibidos.
# economia-franquismo
+ El Plan de Estabilización es de 1959 ; El Plan de Estabilización de 1959 acabó con la autarquía => Abre la economía: devalúa la peseta, recorta gasto y deja entrar capital extranjero.
# transicion
- La Transición empezó con un golpe de Estado => Se hizo desde las propias leyes: la Ley para la Reforma Política la votaron las Cortes franquistas en 1976.
+ El Partido Comunista se legalizó en 1977 ; El PCE se legalizó en abril de 1977 => Antes de las elecciones del 15 de junio.
- El golpe de Estado del 23-F triunfó => Fracasó en unas horas: el rey salió en televisión con la Constitución y las tropas volvieron.
+ Adolfo Suárez ganó las primeras elecciones de la Transición ; Suárez ganó las elecciones de 1977 => Con UCD, el 15 de junio de 1977.
- Los Pactos de la Moncloa son la Constitución => Fueron un acuerdo económico y social de 1977 para frenar la crisis.
# constitucion-1978
- La Constitución de 1978 la escribió el rey ; La Constitución de 1978 se aprobó sin votación popular => La redactaron siete ponentes, la aprobaron las Cortes y la votó la gente el 6 de diciembre de 1978.
- España es un Estado federal => Es un Estado de las autonomías: descentralizado, pero la Constitución no lo llama federal.
+ Una ley orgánica necesita mayoría absoluta ; Las leyes orgánicas se aprueban por mayoría absoluta del Congreso => En la votación final del Congreso. Son las de derechos fundamentales, estatutos y régimen electoral.
- La Constitución de 1978 declara un Estado confesional ; España es un Estado confesional => «Ninguna confesión tendrá carácter estatal»: es aconfesional.
- En España el rey puede vetar las leyes ; El rey gobierna en España => Reina, pero no gobierna: sus actos los firma también el Gobierno, y las leyes las sanciona sin poder negarse.
# democracia
+ España entró en la Comunidad Económica Europea en 1986 ; España entró en la CEE en 1986 => El 1 de enero, a la vez que Portugal.
# raices
- Los romanos conquistaron Hispania en un año => Tardaron unos dos siglos: del 218 al 19 a. C.
# reinos-cristianos
- La Reconquista fue una guerra continua de ocho siglos => Hubo largas treguas, alianzas entre cristianos y musulmanes y comercio.
# crisis-antiguo-regimen
- El 2 de mayo de 1808 empezó la guerra carlista => Empezó la guerra de la Independencia, contra Napoleón.
# economia-sociedad-xix
+ La primera línea de ferrocarril de la península fue Barcelona-Mataró ; El primer ferrocarril de la península unió Barcelona y Mataró => En 1848. En Cuba ya había uno desde 1837.
# industria
- La industria española del siglo XIX estaba repartida por todo el país => Se juntó en Cataluña, con el textil, y en Vizcaya, con el hierro.
+ La Revolución Industrial empezó en Gran Bretaña ; La Revolución Industrial empezó en Inglaterra => A finales del siglo XVIII: había carbón, dinero, mercados y gente que venía del campo.
# movimiento-obrero
+ El PSOE lo fundó Pablo Iglesias ; Pablo Iglesias fundó el PSOE => En 1879. La UGT es de 1888.
- La CNT era un sindicato socialista => Era anarquista, fundada en 1910. El socialista era la UGT.
# reformas-republica
+ La Segunda República aprobó el divorcio ; El divorcio se aprobó en la Segunda República => En 1932. El franquismo lo quitó y volvió en 1981.
# fases-guerra
+ Lorca murió en la guerra civil ; Lorca fue fusilado al empezar la guerra civil => Cerca de Granada, en agosto de 1936.
- Lorca murió en el exilio ; Lorca murió exiliado => Lo fusilaron cerca de Granada en agosto de 1936. En el exilio murió Antonio Machado, en 1939.
+ La batalla del Ebro fue la más larga de la guerra civil => De julio a noviembre de 1938. Dejó a la República sin fuerzas.
- Guernica la bombardeó la República ; Guernica la bombardearon los republicanos => Fue la aviación alemana, la Legión Cóndor, con aviones italianos, el 26 de abril de 1937.

@ filosofia
# presocraticos
- Para Heráclito nada cambia ; Heráclito dice que el ser no cambia => Eso es Parménides. Para Heráclito todo fluye.
+ Parménides niega el cambio => Cambiar sería pasar por lo que no es, y lo que no es no se puede ni pensar.
# socrates
- Sócrates escribió muchos libros ; Sócrates escribió los Diálogos => No escribió nada. Los Diálogos son de Platón.
+ Para Sócrates quien hace el mal lo hace por ignorancia => Es el intelectualismo moral: si supieras qué es el bien, lo harías.
# platon
- Para Platón el mundo sensible es el verdadero ; Platón cree que lo real es lo que vemos => Lo verdadero son las Ideas. Lo que vemos es una copia que cambia.
+ Para Platón conocer es recordar => Es la reminiscencia: el alma vio las Ideas antes de estar en el cuerpo.
+ Aristóteles fue discípulo de Platón => Estuvo veinte años en la Academia. Y Platón, discípulo de Sócrates.
- Platón fue discípulo de Aristóteles => Al revés. Sócrates enseñó a Platón y Platón a Aristóteles.
# alma-ciudad
- Platón defiende la democracia ; Platón es partidario de la democracia => Quiere que manden los que saben. La democracia ateniense había condenado a Sócrates.
# aristoteles
- Aristóteles defiende que las Ideas están separadas de las cosas => Eso es Platón. Para Aristóteles la forma está en la cosa misma, con su materia.
- Para Aristóteles el conocimiento empieza por la razón sola => Empieza por los sentidos. El entendimiento saca después lo común.
# etica-aristoteles
-! Para Aristóteles la virtud es innata => Se adquiere: es un hábito. Uno se hace justo haciendo cosas justas.
+ Para Aristóteles la virtud es un término medio => Entre dos extremos, uno por exceso y otro por defecto, según decida la razón. El valor está entre la cobardía y la temeridad.
# helenismo
- Epicuro propone buscar todos los placeres ; El epicureísmo busca todos los placeres => Escoge los que dejan calma. La mejor vida es no tener dolor ni miedo.
# tomas-aquino
- Para Tomás de Aquino la fe y la razón se contradicen => No pueden, porque las dos vienen de Dios. Hay verdades que alcanzan las dos.
- Tomás de Aquino demuestra a Dios desde la idea de Dios => Parte de lo que se ve, como el movimiento: son las cinco vías. Desde la idea, san Anselmo y Descartes.
# descartes
- Descartes es empirista ; Descartes es un filósofo empirista => Es racionalista: la verdad la encuentra la razón, no los sentidos.
- Descartes duda porque es escéptico => Duda como método: para encontrar algo de lo que no se pueda dudar.
+ La primera verdad de Descartes es pienso luego existo ; La primera certeza de Descartes es el cogito => Aunque me engañen en todo, para que me engañen tengo que existir.
+ Descartes defiende las ideas innatas => Nacen con la razón, como la de perfección. Hume lo negará.
- Kant es empirista ; Kant es racionalista => Une las dos: el conocimiento empieza con la experiencia, pero la mente pone sus formas.
# hume
- Hume es racionalista ; Hume defiende las ideas innatas => Es empirista: toda idea viene de una impresión.
+ Para Hume la causa es una costumbre ; Hume critica la idea de causalidad => Vemos que una cosa sigue a otra, no que la obligue. El lazo lo pone el hábito.
- Para Hume la moral se basa en la razón => Se basa en el sentimiento. La razón informa, pero no mueve.
# kant
- Para Kant se puede conocer la cosa en sí ; Kant dice que conocemos el noúmeno => Solo conocemos el fenómeno: las cosas tal como aparecen, con espacio, tiempo y categorías.
+ Para Kant el espacio y el tiempo son formas de la sensibilidad => No están en las cosas: son el modo en que las percibimos.
- Kant demuestra que Dios existe ; Para Kant la razón puede demostrar que Dios existe => En la primera Crítica dice que no se puede. En la moral lo pone como postulado.
# etica-kant
- La ética de Kant busca la felicidad ; Para Kant una acción es buena si trae buenas consecuencias => Mira el deber: es buena si se hace por deber, no por lo que consigas.
+ El imperativo categórico manda sin condiciones => El hipotético, en cambio, dice «si quieres esto, haz aquello».
- Para Kant mentir está bien si ayuda a alguien ; Kant acepta mentir para ayudar a alguien => No: si todos mintieran cuando conviene, nadie creería a nadie.
# politica-moderna
- Para Hobbes el ser humano es bueno por naturaleza ; Hobbes cree que el hombre es bueno por naturaleza => Eso se acerca a Rousseau. Para Hobbes, sin Estado hay guerra de todos contra todos.
- Rousseau defiende el poder absoluto del rey => Defiende la voluntad general: manda el pueblo que hace la ley.
+ Locke defiende el derecho a resistir a un gobierno injusto => Si no protege la vida, la libertad y la propiedad, se le puede quitar.
# marx
- Para Marx las ideas mueven la historia ; Marx es idealista => La mueven la economía y la lucha de clases. Las ideas dependen de esa base.
+ Para Marx la plusvalía es trabajo que no se paga => El obrero produce más valor del que cobra, y esa diferencia se la queda el dueño.
- Marx escribió El capital él solo de principio a fin => Publicó el primer tomo en 1867. Los otros dos los ordenó Engels tras su muerte.
# nietzsche
- Nietzsche se alegra sin más de la muerte de Dios => Habla de que ha caído lo que daba sentido a Europa. Es una pérdida enorme y también una ocasión.
- El superhombre de Nietzsche es una raza superior => Es quien crea sus propios valores y dice sí a la vida. La lectura racial vino después y falseó su obra.
# ortega-zambrano
+ Para Ortega la realidad primera es mi vida ; Ortega dice yo soy yo y mi circunstancia => Ni las cosas solas ni el yo solo: lo primero es estar viviendo con las cosas.
# frankfurt-arendt
- Para Arendt Eichmann era un monstruo => Lo que asusta es que era normal: obedecía sin pensar. Es la banalidad del mal.
# existencialismo
-! Para Sartre la esencia es anterior a la existencia ; Sartre dice que el ser humano tiene una naturaleza fijada => Al revés: primero existes y luego te haces con lo que eliges.
# ilustracion-feminismo
+ Mary Wollstonecraft defiende la misma educación para las mujeres => En Vindicación de los derechos de la mujer, de 1792.
# siglo-xx
+ Simone de Beauvoir dice que no se nace mujer sino que se llega a serlo => En El segundo sexo, de 1949: ser mujer es también algo que la sociedad enseña.

@ lengua
# tildes
- Las mayúsculas no llevan tilde => La llevan igual: Ángel, África, ÉPOCA.
- «Solo» lleva tilde cuando es adverbio => No hace falta. La Academia deja ponerla solo si quien escribe ve riesgo de confusión.
- «Guion» lleva tilde ; «Truhan» lleva tilde => Desde 2010 se escriben sin ella: a efectos de tilde son monosílabos.
+ Los monosílabos no llevan tilde => Salvo la diacrítica, que distingue parejas: tú y tu, él y el, té y te.
# complementos
- El sujeto es siempre quien hace la acción => En «Me gustan las manzanas» o en una pasiva no la hace. Se busca por la concordancia.
- El complemento directo nunca lleva preposición => Lleva «a» si es una persona: «Vi a tu hermana».
- El atributo aparece con cualquier verbo => Solo con los copulativos, *ser, estar* y *parecer*, y con los que hacen su papel, como *quedarse* en «se quedó triste». Con los demás es predicativo.
+ El sujeto y el verbo concuerdan en número y persona => Es la prueba más segura para encontrarlo.
- El complemento indirecto se sustituye por lo, la, los, las => Se sustituye por le, les. Lo, la, los, las es la prueba del directo.
- Las oraciones con «haber» tienen sujeto => «Hay tres libros» es impersonal: «tres libros» es el complemento directo.
- «Se vive bien aquí» es una pasiva refleja => Es impersonal: no hay sujeto. En la pasiva refleja, el verbo concuerda con él: «Se venden pisos».
+ «Se venden pisos» es una pasiva refleja => «Pisos» es el sujeto: por eso el verbo va en plural.
# sintaxis
- Todas las oraciones tienen sujeto => Las impersonales, no: «Llueve», «Hay leche», «Hace frío».
- Se dice «habían muchas personas» ; Está bien dicho «habían muchas personas» => Es «había»: el verbo haber impersonal va en singular. «Personas» es el complemento directo.
# relativas
- Las explicativas van sin comas => Llevan comas: «Los alumnos, que estudiaron, aprobaron» habla de todos. Sin comas es especificativa.
# formar-palabras
- «Submarino» es una palabra compuesta => Es derivada con prefijo: sub- no va solo.
- «Paraguas» es una palabra derivada => Es compuesta: para y aguas son dos raíces.
+ «Enrojecer» es una palabra parasintética => Prefijo y sufijo a la vez: no existen «enrojo» ni «rojecer».
- «Fútbol» es una palabra patrimonial => Es un préstamo del inglés adaptado.
# variedades
- El dialecto es peor que la lengua => Es una variedad de la lengua. Ninguna es mejor: todo el mundo habla alguna.
- El euskera viene del latín => No tiene parientes conocidos. Vienen del latín el castellano, el catalán y el gallego.
- El valenciano y el catalán son lenguas distintas => Para la filología, y para la Acadèmia Valenciana de la Llengua, son nombres de la misma lengua, con sus variedades.
# lit-98-27
- Antonio Machado es de la Generación del 27 ; Machado pertenece a la Generación del 27 => Se le incluye en la del 98, tras empezar en el modernismo.
- La Generación del 27 rechazó la tradición => La unió con la vanguardia: homenajearon a Góngora y usaron el romance.
- Rubén Darío es español => Nació en Nicaragua. Trajo el modernismo a España.
+ Unamuno es de la Generación del 98 ; Unamuno pertenece a la Generación del 98 => Con Baroja, Azorín, Machado y Maeztu.
# generacion-27
- Miguel Hernández escribió Campos de Castilla ; Lorca escribió Campos de Castilla => Es de Antonio Machado, de 1912.
+ Lorca escribió La casa de Bernarda Alba => En 1936. Se estrenó en 1945, en Buenos Aires.
# machado-valle
+ Valle-Inclán creó el esperpento => Deforma la realidad como un espejo cóncavo. La primera obra que lo lleva es Luces de bohemia.
# la-regenta
- La Regenta es de Galdós ; Galdós escribió La Regenta => Es de Leopoldo Alas, Clarín. De Galdós es Fortunata y Jacinta.
# novela-experimental
+ Tiempo de silencio es de Luis Martín-Santos => De 1962. Con ella empieza la novela experimental.
# lit-posguerra
- La familia de Pascual Duarte es de Delibes ; Delibes escribió La colmena => Las dos son de Camilo José Cela. De Delibes son El camino y Cinco horas con Mario.
+ Nada es de Carmen Laforet => Ganó el primer premio Nadal: el de 1944, con la novela publicada en 1945.
# boom
- Cien años de soledad es de Vargas Llosa ; Vargas Llosa escribió Cien años de soledad => Es de Gabriel García Márquez, de 1967.
# compuesta
- Dos oraciones coordinadas dependen una de otra => Están al mismo nivel. Depender es cosa de las subordinadas.
# lit-realismo
+ Fortunata y Jacinta es de Galdós ; Galdós escribió Fortunata y Jacinta => Se publicó en 1887, en cuatro partes.
# poesia-posguerra
+ Blas de Otero es un poeta social => Primero existencial, con Ángel fieramente humano, y después social, con Pido la paz y la palabra.
# teatro-posguerra
+ Historia de una escalera es de Buero Vallejo ; Buero Vallejo escribió Historia de una escalera => Se estrenó en 1949: tres generaciones que no consiguen salir de la escalera.

@ geografia
# conceptos-mapa-relieve
-! Una escala 1:500 000 es mayor que una 1:25 000 ; La escala 1:500 000 da más detalle que la 1:25 000 => Al revés: cuanto mayor es el denominador, menor es la escala y menos detalle da.
# relieve
- El pico más alto de España está en la península ; El Mulhacén es el pico más alto de España => Es el Teide, de unos 3715 m. El Mulhacén, de unos 3479 m, es el más alto de la península.
+ La Meseta está inclinada hacia el oeste ; La Meseta se inclina hacia el Atlántico => Por eso el Duero, el Tajo y el Guadiana van al Atlántico.
-! La España caliza está en el oeste => En el oeste está la silícea. La caliza dibuja una Z invertida por el norte y el este.
- Los Pirineos son más antiguos que la Meseta => La Meseta es el resto de una cordillera mucho más vieja. Los Pirineos son de la orogenia alpina.
# clima
- En España hay un solo clima => Oceánico, mediterráneo con sus variantes, de montaña y subtropical en Canarias.
+ El clima mediterráneo tiene el verano seco => Es su rasgo más claro. Por el anticiclón de las Azores, que sube en verano.
-! En el clima oceánico llueve poco => Llueve más de 800 mm al año, repartidos todo el año, con dos meses secos como mucho.
# agua-vegetacion
- El río más caudaloso de España es el Tajo ; El Tajo es el río más caudaloso de España => El más largo de la península es el Tajo. El más caudaloso de España, el Ebro; el Duero lleva más en su desembocadura, en Portugal.
- Los ríos mediterráneos son largos y regulares => Son cortos, salvo el Ebro, y muy irregulares, con crecidas en otoño.
# envejecimiento
-! La población española crece porque nacen más personas de las que mueren ; El crecimiento natural de España es positivo => Mueren más de las que nacen desde hace años. Si crece es por la inmigración.
- La tasa de natalidad es el número de hijos por mujer => Eso es la fecundidad en su índice sintético. La natalidad son nacidos por cada mil habitantes.
# migraciones
+ En los años sesenta muchos españoles emigraron a Europa => A Alemania, Francia y Suiza sobre todo.
# ciudad
- El ensanche es la parte más antigua de la ciudad => La más antigua es el casco histórico. El ensanche es del siglo XIX, con calles en cuadrícula.
# pac-pesca
- La agricultura es el sector que más empleo da en España => Da cerca del 4 %. El que más, los servicios, con más de tres de cada cuatro.
# union-europea
+ España entró en la Unión Europea en 1986 => Entonces se llamaba Comunidad Económica Europea.
- Todos los países de la Unión Europea usan el euro => Dinamarca o Suecia, por ejemplo, no.
# territorio
- España tiene quince comunidades autónomas => Diecisiete, y dos ciudades autónomas: Ceuta y Melilla.
# climas-peninsula
+ La costa cantábrica tiene un clima oceánico => Suave y lluvioso todo el año.
- El clima de Canarias es mediterráneo => Es subtropical: suave todo el año, por los alisios y la corriente fría.
# agua-guardada
+ El Ebro desemboca en el Mediterráneo ; El río Ebro desemboca en el mar Mediterráneo => En un delta. Es el único gran río peninsular que va hacia allí.
- El Guadalquivir desemboca en el Mediterráneo => En el Atlántico, por Sanlúcar de Barrameda.
# poblacion
- La población española está repartida por igual ; La población de España se reparte de forma uniforme => Se junta en la costa, en Madrid y en las islas. El interior se vacía.
+ La población española está envejecida => Hay más mayores de 64 años que menores de 16: nacen pocos y se vive mucho.
# red-urbana
+ Madrid y Barcelona son las mayores áreas metropolitanas de España => Después, Valencia y Sevilla.
# energia-espana
- España produce la mayor parte del petróleo que usa => Lo importa casi todo.
# turismo-transporte
+ España recibe más turistas que habitantes tiene => En 2024 llegaron más de 90 millones de turistas extranjeros.

@ geologia
# tectonica
- Los continentes flotan sobre un mar de magma ; Las placas flotan sobre magma líquido => El manto de debajo es roca sólida, que con mucho tiempo se deforma y fluye.
- Las placas son lo mismo que los continentes => Una placa lleva corteza y parte del manto, y muchas tienen océano y continente.
# bordes
- En las dorsales se destruye corteza => Se crea. Se destruye en las zonas de subducción.
+ En las zonas de subducción hay terremotos y volcanes => La placa que baja roza y, al soltar agua, hace fundir el manto.
- En una falla transformante se crea corteza => Ni se crea ni se destruye: las placas se deslizan. Hay terremotos y casi nunca volcanes.
# pliegues-fallas
-! En una falla normal el bloque de encima sube => Baja, porque se estira. Sube en la inversa, por compresión.
+ En un anticlinal las rocas más antiguas están en el centro => En un sinclinal, en el centro están las más modernas.
# igneas
- El granito es una roca volcánica => Es plutónica: se enfrió despacio dentro de la Tierra y por eso se le ven los cristales.
+ El basalto y el gabro tienen la misma composición => Uno se enfría deprisa fuera y el otro despacio dentro.
# sedimentarias-metamorficas
- El mármol viene de la arenisca => Viene de la caliza. De la arenisca sale la cuarcita.
- En el metamorfismo la roca se funde => Cambia en estado sólido. Si se funde, ya es magma.
# minerales-rocas
- Un mineral y una roca son lo mismo => El mineral tiene una composición y una estructura definidas. La roca es una mezcla de minerales, o de uno solo en mucha cantidad.
+ El diamante es el mineral más duro => Vale 10 en la escala de Mohs.
# datacion
+ En una serie sin deformar el estrato más antiguo es el de abajo ; El estrato de abajo es el más antiguo => Es el principio de superposición.
- El carbono 14 sirve para fechar dinosaurios ; Con carbono 14 se fecha una roca de millones de años => Solo llega a unos 50 000 años. Para las rocas se usan uranio-plomo o potasio-argón.
# eras
- Los dinosaurios y los humanos vivieron a la vez => Los separan unos 65 millones de años. Los dinosaurios no aviares se extinguieron hace 66.
# terremotos-volcanes
- La magnitud de un terremoto es distinta en cada lugar => La magnitud es una sola: la energía. Lo que cambia con el lugar es la intensidad.
- Un terremoto de magnitud 7 libera el doble de energía que uno de 6 => Unas 32 veces más: la escala es logarítmica.
- Los terremotos se pueden predecir => Se sabe dónde son probables, no cuándo van a ocurrir.
+ Las ondas S no atraviesan los líquidos => Por eso se sabe que el núcleo externo es líquido.
- Las ondas S llegan antes que las ondas P ; Las ondas S son más rápidas que las P => Las P son las primeras: por eso se llaman así.
+ Los volcanes con magma muy viscoso son más explosivos => El gas no puede escapar y la presión sube.
# capas-fluidas
- El agujero de la capa de ozono causa el calentamiento global ; El agujero de ozono es la causa del cambio climático => Son dos problemas. El ozono filtra los rayos ultravioleta; calientan los gases de efecto invernadero.
- El efecto invernadero es siempre malo => Sin él la Tierra estaría a unos 18 grados bajo cero. El problema es que lo estamos aumentando.
# acuiferos
- El agua subterránea está en grandes lagos bajo tierra => Casi toda llena los poros y las grietas de las rocas.
+ La sobreexplotación de un acuífero costero lo saliniza => Al bajar el agua dulce, entra la del mar.
# procesos-externos
- La reptación es un movimiento brusco del terreno => Es lentísima: milímetros o centímetros al año. Brusco es un desprendimiento.
+ La meteorización química cambia los minerales de la roca ; La meteorización química altera la composición de la roca => La física la rompe en trozos, pero iguales por dentro.
- Meteorización y erosión son lo mismo => La meteorización rompe la roca en su sitio. La erosión arranca y se lleva los trozos.
# rio
- Los torrentes no pueden formar valles => Bajan con mucha fuerza y excavan valles en V.
- La parte media de un torrente se llama cono de deyección => Es el canal de desagüe. El cono está al final, donde suelta lo que lleva.
+ Las marmitas de gigante se pueden formar en granito => Las excavan los cantos al girar en un remolino. En La Pedriza y en el Jerte están en granito.
# hielo-viento-mar
- La zona de ablación de un glaciar está en la cabecera => Está en la parte baja, donde el hielo se pierde. Arriba está la de acumulación.
+ Las plataformas de abrasión se forman por la erosión del mar => Es la superficie plana que deja el acantilado al retroceder.
- Un valle glaciar tiene forma de V => Tiene forma de U. En V son los de los ríos.
- La vegetación costera no influye en la acción del mar => Las raíces de los manglares frenan el oleaje y sujetan el sedimento.
+ La mayor parte de los desiertos cálidos está cerca de los trópicos => Allí baja aire seco. El Sáhara es el ejemplo.
# karst
- El granito forma cuevas kársticas => Las forma la caliza, que se disuelve con agua cargada de CO₂.
# inundaciones
+ La deforestación aumenta la erosión del suelo ; La deforestación aumenta el riesgo de inundación => Sin raíces ni hojas, el agua corre por encima y se lleva la tierra.
# recursos-suelo
- El petróleo es una energía renovable ; El carbón es renovable => Tardó millones de años en formarse: lo gastamos mucho más deprisa.

@ tecnologia
# dureza-choque-fatiga
- Un material duro es siempre tenaz ; Duro y tenaz es lo mismo => Dureza es resistencia a que lo rayen. Tenacidad, la energía que aguanta antes de romperse. El vidrio es duro y frágil.
# aceros-fases
+ Cuanto más carbono tiene un acero más duro es => Y también más frágil.
- El templado hace al acero más tenaz => Lo hace más duro y más frágil. El revenido le devuelve tenacidad.
# carnot
- Una máquina térmica puede tener un rendimiento del 100 % ; Se puede convertir todo el calor en trabajo en un ciclo => Lo prohíbe el segundo principio: siempre hay que soltar calor al foco frío.
+ El rendimiento de Carnot solo depende de las temperaturas de los focos => $\eta=1-T_f/T_c$, en kelvin.
# nevera-bomba
- El COP de una bomba de calor no puede ser mayor que 1 ; La eficiencia de una bomba de calor es menor que uno => Suele valer 3 o 4: mueve más calor que la energía que gasta.
- Una nevera abierta enfría la cocina => La calienta: saca por detrás el calor que quita más el del motor.
# impedancia-potencia
- En una bobina la corriente va adelantada a la tensión => Va retrasada 90°. Adelantada va en un condensador.
+ En resonancia la impedancia de un circuito RLC en serie es mínima => Vale R: la bobina y el condensador se compensan. La corriente es máxima.
# control-digital
+ Con puertas NAND se puede hacer cualquier circuito lógico ; La puerta NAND es universal => También con puertas NOR.
- En una puerta XOR la salida es 1 si las dos entradas son iguales => Es 1 si son distintas. Con iguales, 1 lo da la XNOR.
# automaticos
- En un sistema de lazo cerrado no se mide la salida => Se mide y se compara: eso es la realimentación. En lazo abierto no.
# materiales
+ En la zona elástica el material recupera su forma => Al soltar vuelve a como estaba. Pasado el límite, queda deformado.
# electricidad
- En un circuito en serie la intensidad es distinta en cada resistencia => Es la misma en todas. Lo que se reparte es la tensión.
+ En paralelo la tensión es la misma en todas las ramas ; En un circuito en paralelo la tensión es igual en todas las ramas => Lo que se reparte es la intensidad.
- Al poner resistencias en paralelo la resistencia total aumenta => Baja: hay más caminos. Es menor que la más pequeña.
# neumatica
- El aire comprimido sirve para mover cargas muy grandes con precisión => El aire se comprime y es menos preciso. Para eso se usa la hidráulica.
# circular
- Reciclar es lo primero en la economía circular => Antes van reducir y reutilizar. Reciclar gasta energía.

@ arte
# antigua
+ La columna dórica no tiene basa => Se apoya directamente en el estilóbato. La jónica y la corintia sí tienen.
- El Partenón es de orden jónico => Es dórico, con un friso jónico dentro.
# roma-arco
- El arco de medio punto lo inventaron los góticos => Es anterior: lo usó Roma por todas partes. El gótico usa el apuntado.
# romanico
- Las iglesias románicas tienen grandes ventanales => Los muros sostienen el peso: son gruesos y con vanos pequeños. Los ventanales son del gótico.
# gotico
+ El arbotante lleva el empuje de la bóveda al contrafuerte => Por eso el muro queda libre y se abre en vidrieras.
- La bóveda gótica es de cañón => Es de crucería. La de cañón es la típica del románico.
# gran-pintura
- La Capilla Sixtina la pintó Leonardo ; Leonardo pintó la bóveda de la Capilla Sixtina => Fue Miguel Ángel, de 1508 a 1512. De Leonardo son la Gioconda y la Última Cena.
# velazquez
- Las meninas es de Goya ; Goya pintó Las meninas ; Picasso pintó Las meninas => Es de Velázquez, de 1656. Picasso hizo en 1957 una serie de versiones.
+ Las meninas es de Velázquez ; Velázquez pintó Las meninas => En 1656. Él mismo sale en el cuadro, con el pincel.
# goya
+ Goya grabó Los desastres de la guerra => Ochenta y dos estampas sobre la guerra de la Independencia y el hambre.
- Goya pintó el Guernica => Es de Picasso, de 1937.
# impresionismo
- Van Gogh es impresionista ; Van Gogh es un pintor impresionista => Es posimpresionista: parte de su color claro, pero lo usa para expresar.
- Los impresionistas pintaban solo en el estudio => Salían al aire libre a cazar la luz del momento.
# vanguardias-clave
- El cubismo pinta desde un solo punto de vista => Junta varios a la vez en el mismo cuadro.
# gaudi
- Gaudí terminó la Sagrada Familia => Murió en 1926 con la obra a medias.
# egipto
- Las pirámides eran palacios => Eran tumbas de faraones.
# renacimiento-barroco
- El Renacimiento empezó en Francia => En Italia, en la Florencia del siglo XV.
+ El Barroco busca el movimiento y la emoción ; El arte barroco busca el movimiento => Diagonales, curvas, luz fuerte. El Renacimiento busca el equilibrio.
# bernini
- El David de Bernini es del Renacimiento => Es barroco: lo pilla en pleno giro. Del Renacimiento son el de Donatello y el de Miguel Ángel.
# guernica
+ El Guernica es de Picasso ; Picasso pintó el Guernica => En 1937, para el pabellón de la República en la Exposición de París.
# dada-surrealismo
+ Dalí es surrealista ; Dalí es un pintor surrealista => Con Miró y Magritte. El sueño pintado con detalle de fotografía.

@ generales
# dia-estaciones
- En verano la Tierra está más cerca del Sol ; Las estaciones se deben a la distancia al Sol => Se deben a la inclinación del eje. A comienzos de julio es cuando estamos más lejos.
# luna
- La cara oculta de la Luna siempre está a oscuras ; La cara oculta de la Luna está siempre oscura => Recibe tanta luz del Sol como la otra. La llamamos oculta porque desde la Tierra no se ve: la Luna tarda lo mismo en girar sobre sí misma que alrededor de la Tierra.
- Las fases de la Luna las causa la sombra de la Tierra => Es la parte iluminada que vemos desde aquí. La sombra de la Tierra causa los eclipses.
- La Luna tiene luz propia => Refleja la del Sol.
# gen-insulina
- Los alimentos normales no tienen genes => Todo lo que ha estado vivo los tiene: un tomate de huerta también.
# energia-trabajo
- La energía mecánica siempre se conserva ; La energía mecánica se conserva siempre => Solo si no hay rozamiento ni otra fuerza no conservativa que haga trabajo. Lo que se conserva siempre es la energía total.
# calor
- El calor y la temperatura son lo mismo => La temperatura dice lo agitadas que están las partículas. El calor es energía que pasa de lo caliente a lo frío.
- Una manta da calor => Impide que se escape el tuyo: es un aislante.
# materia-reacciones
- En una reacción química se pierde masa ; La masa de los productos es menor que la de los reactivos => La masa se conserva: es la ley de Lavoisier. Si falta, se ha ido en forma de gas.
# universo-tierra
-! La Tierra es plana => Es casi una esfera, algo achatada por los polos. Se nota en los eclipses de Luna: su sombra siempre es redonda.
- El Sol gira alrededor de la Tierra => Es la Tierra la que gira alrededor del Sol, una vuelta al año. El día y la noche se deben a que además gira sobre sí misma.
- Un año luz es un tiempo ; El año luz mide tiempo ; Un año luz es una medida de tiempo => Es una distancia: la que recorre la luz en un año, unos 9,46 billones de kilómetros.
- La Gran Muralla china se ve desde la Luna => Desde la Luna no se distingue ninguna construcción. La muralla es larga, pero muy estrecha.
- En el espacio se oyen las explosiones ; En el espacio hay sonido => El sonido necesita un medio que vibre. En el vacío no hay nada que lo lleve.
# evolucion-salud
- El ser humano viene del mono ; El hombre viene del mono ; Venimos del mono => No de los monos de hoy. Chimpancés y humanos compartimos un antepasado que vivió hace unos seis o siete millones de años.
- Las vacunas causan autismo ; Las vacunas producen autismo => Se ha estudiado en más de un millón de niños y no hay relación. El trabajo que lo decía, de 1998, tenía datos falseados y se retiró.
- La homeopatía cura ; La homeopatía funciona ; La homeopatía está demostrada => Los estudios serios no encuentran más efecto que el de un placebo. Suele estar tan diluida que no queda ni una molécula de la sustancia.
# biologia-general
- Solo usamos el 10 % del cerebro ; Usamos solo el 10 % del cerebro ; Usamos el 10 % del cerebro => Se usa entero, aunque no todo a la vez. Se ve en las imágenes del cerebro, y una lesión puede dejar secuelas en casi cualquier zona.
- La sangre de las venas es azul ; La sangre es azul en las venas => Siempre es roja: más oscura cuando lleva poco oxígeno. Las venas se ven azuladas por cómo atraviesa la luz la piel.
# clima-riesgos
- Si hace frío, no hay cambio climático ; Un invierno frío demuestra que no hay cambio climático => El tiempo es lo que pasa unos días; el clima, la media de treinta años. Un invierno frío no cambia la tendencia.
- El efecto invernadero es malo ; El efecto invernadero siempre es malo => El natural hace habitable la Tierra: sin él la media sería de unos −18 °C, en vez de 15 °C. El problema es que lo estamos aumentando.
# fuerzas-energia
- Los cuerpos pesados caen más rápido ; Un objeto pesado cae más rápido que uno ligero ; Lo que más pesa cae antes => Sin aire caen a la vez: más peso, pero también más masa que mover. Una pluma tarda más por el rozamiento con el aire.
- Para que algo se mueva hace falta una fuerza constante ; Todo lo que se mueve necesita una fuerza => Sin fuerzas, sigue igual, en línea recta y a la misma velocidad: es la primera ley de Newton. En la calle se para por el rozamiento.
# geosfera-general
- El interior de la Tierra es todo líquido ; La Tierra está rellena de lava ; Debajo de la corteza todo es lava => El manto es sólido, aunque fluye muy despacio. Solo es líquido el núcleo externo.
# mol
- Lo natural no tiene química ; Los productos naturales no llevan química => Todo es química: el agua, el aire y una manzana. Que algo sea natural no lo hace bueno: también lo es el veneno de una seta.
`;
