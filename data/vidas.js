// Vidas: cuándo y dónde nacieron y murieron las personas del temario. Lo usa el asistente («¿cuándo nació Lorca?», «¿de qué siglo es Molière?»).
// Una por línea: nombre | otros nombres, separados por ; | nacimiento | muerte | edad al morir | dónde nació | dónde murió | materia/leccion
// Los años antes de Cristo llevan «-» y los aproximados, una «h» delante: h-427. Sin muerte, la persona vive (dato de diciembre de 2026). La edad va solo si se conocen los dos días.
// Datos de Wikidata (CC0), comparados con los del glosario y revisados a mano: lugares con el nombre que se usa en clase.
window.VIDAS = String.raw`
Ada Lovelace |  | 1815 | 1852 | 36 | Londres | Londres | tecnologia/informatica-emergente
Adam Smith |  | 1723 | 1790 |  | Kirkcaldy | Edimburgo | empresa/empresa-entorno
Adolfo Suárez |  | 1932 | 2014 | 81 | Cebreros | Madrid | historia/transicion
Adriano |  | 76 | 138 | 62 | Itálica | Bayas, cerca de Nápoles | latin/roma
Agustín de Hipona | San Agustín | 354 | 430 | 75 | Tagaste, en la actual Argelia | Hipona | filosofia/medieval
Alan Turing |  | 1912 | 1954 | 41 | Londres | Wilmslow | tecnologia/informatica-emergente
Albert Einstein | Einstein | 1879 | 1955 | 76 | Ulm, en Alemania | Princeton, en Estados Unidos | fisica/fisica-moderna
Alberto Durero | Durero | 1471 | 1528 | 56 | Núremberg | Núremberg | dibujoartistico/dibujo-historia
Alberto Giacometti |  | 1901 | 1966 | 64 | Borgonovo | Coira | arte/arte-actual
Alejandro Lerroux | Lerroux | 1864 | 1949 | 85 | La Rambla | Madrid | historia/bienio-frente-popular
Alejandro Magno |  | -356 | -323 |  | Pela | Babilonia | griego/guerras-griegas
Alejo Carpentier |  | 1904 | 1980 | 75 | Lausana | París | lengua/boom
Alessandro Volta | Volta | 1745 | 1827 | 82 | Como | Como | quimica/pilas
Alexander Calder |  | 1898 | 1976 | 78 | Lawnton, en Pensilvania | Nueva York | arte/arte-actual
Alexander Fleming | Fleming | 1881 | 1955 | 73 | Darvel, en Escocia | Londres | biologia/microbiologia
Alfonsina Storni |  | 1892 | 1938 | 46 | Sala Capriasca | Mar del Plata | lengua/lit-actual-hispanoamerica
Alfonso Sastre |  | 1926 | 2021 | 95 | Madrid | Fuenterrabía | lengua/teatro-posguerra
Alfonso X | Alfonso X de Castilla; Alfonso X el Sabio | 1221 | 1284 | 62 | Toledo | Sevilla | historia/tres-culturas-navarra
Alfonso XII |  | 1857 | 1885 | 27 | Madrid | El Pardo | historia/restauracion
Alfonso XIII | Alfonso XIII de España | 1886 | 1941 | 54 | Madrid | Roma | historia/alfonso-xiii
Alfred Wegener | Wegener | 1880 | 1930 | 50 | Berlín | Groenlandia | geologia/tectonica
Almanzor |  | h938 | 1002 |  | Algeciras | Medinaceli | historia/al-andalus
Alonso Berruguete |  | h1490 | 1561 |  | Paredes de Nava | Toledo | arte/escultura-renacentista
Alonso Cano |  | 1601 | 1667 | 66 | Granada | Granada | arte/siglo-oro-arte
Alvar Aalto |  | 1898 | 1976 | 78 | Kuortane | Helsinki | arte/arquitectura-xx
Álvaro Cunqueiro |  | 1911 | 1981 | 69 | Mondoñedo | Vigo | gallego/narrativa-actual
Amadeo I | Amadeo de Saboya; Amadeo I de España | 1845 | 1890 | 44 | Turín | Turín | historia/sexenio
Amedeo Avogadro | Avogadro | 1776 | 1856 | 79 | Turín | Turín | quimica/estructura-atomica
Ana María Matute |  | 1925 | 2014 | 88 | Barcelona | Barcelona | lengua/lit-posguerra
Anaxágoras |  | h-500 | h-428 |  | Clazómenas | Lámpsaco | filosofia/presocraticos
André Breton | Breton | 1896 | 1966 | 70 | Tinchebray | París | arte/dada-surrealismo
André-Marie Ampère | Ampère | 1775 | 1836 | 61 | Lyon | Marsella | fisica/corrientes
Andrea Palladio | Palladio | 1508 | 1580 | 71 | Padua | Vicenza | arte/arquitectura-clave
Andreu Nin | Andrés Nin | 1892 | 1937 | 45 | El Vendrell | Alcalá de Henares | historia/retaguardias
Andy Warhol | Warhol | 1928 | 1987 | 58 | Pittsburgh | Nueva York | arte/arte-actual
Ángel González |  | 1925 | 2008 | 82 | Oviedo | Madrid | lengua/poesia-posguerra
Aníbal |  | -247 | -183 |  | Cartago |  | latin/roma
Antoine Lavoisier | Lavoisier | 1743 | 1794 | 50 | París | París | quimica/estructura-atomica
Antoine Watteau | Watteau | 1684 | 1721 | 36 | Valenciennes | Nogent-sur-Marne | arte/rococo-neoclasicismo
Antón Chéjov | Chéjov | 1860 | 1904 | 44 | Taganrog | Badenweiler | dramatica/teatro-moderno
Antoni Gaudí | Gaudí | 1852 | 1926 | 73 | Reus | Barcelona | arte/gaudi
Antonin Artaud | Artaud | 1896 | 1948 | 51 | Marsella | Ivry-sur-Seine | dramatica/grotowski-artaud
Antonio Buero Vallejo | Buero Vallejo; Buero | 1916 | 2000 | 83 | Guadalajara | Madrid | lengua/teatro-posguerra
Antonio Canova | Canova | 1757 | 1822 | 64 | Possagno | Venecia | arte/rococo-neoclasicismo
Antonio Cánovas del Castillo | Cánovas | 1828 | 1897 | 69 | Málaga | Mondragón | historia/restauracion
Antonio Machado | Machado | 1875 | 1939 | 63 | Sevilla | Colliure, en Francia | lengua/lit-98-27
Antonio Maura | Maura | 1853 | 1925 | 72 | Palma | Torrelodones | historia/alfonso-xiii
Antonio Vivaldi |  | 1678 | 1741 | 63 | Venecia | Viena | musica/barroco-clasicismo
Ánxel Fole |  | 1903 | 1986 | 82 | Lugo | Lugo | gallego/narrativa-actual
Aristófanes |  | h-445 | h-385 |  | Atenas | Atenas | griego/comedia-griega
Aristóteles |  | -384 | -322 |  | Estagira | Calcis | filosofia/etica-aristoteles
Arnold Schönberg |  | 1874 | 1951 | 76 | Viena | Los Ángeles | musica/siglo-xx-musica
Arquímedes |  | h-287 | -212 |  | Siracusa | Siracusa | 
Artemisia Gentileschi |  | 1593 | h1654 |  | Roma | Nápoles | arte/mujeres-arte
Arthur Schopenhauer | Schopenhauer | 1788 | 1860 | 72 | Dánzig, hoy Gdansk | Fráncfort del Meno | filosofia/nietzsche
Arturo Pérez-Reverte |  | 1951 |  |  | Cartagena |  | lengua/novela-hoy
Arturo Soria |  | 1844 | 1920 | 75 | Madrid | Madrid | geografia/ciudad
Astor Piazzolla |  | 1921 | 1992 | 71 | Mar del Plata | Buenos Aires | musica/jazz-flamenco
Auguste Rodin | Rodin | 1840 | 1917 | 77 | París | Meudon, junto a París | arte/escultura-xix
Augusto | Octavio; Octavio Augusto | -63 | 14 |  | Roma | Nola | latin/roma
Averroes |  | 1126 | 1198 | 72 | Córdoba | Marrakech | filosofia/tomas-aquino
Axular |  | 1556 | 1644 |  | Urdax | Sara, en Lapurdi | euskera/literatura-eus
Azorín | José Martínez Ruiz | 1873 | 1967 | 93 | Monóvar | Madrid | lengua/lit-98-27
Baldomero Espartero | Espartero | 1793 | 1879 | 85 | Granátula de Calatrava | Logroño | historia/isabel-ii
Bartolomé Esteban Murillo | Murillo | 1617 | 1682 |  | Sevilla | Sevilla | arte/siglo-oro-arte
Benito Pérez Galdós | Galdós; Pérez Galdós | 1843 | 1920 | 76 | Las Palmas de Gran Canaria | Madrid | lengua/lit-realismo
Beno Gutenberg |  | 1889 | 1960 | 70 | Darmstadt | Pasadena | geologia/capas-fluidas
Benvenuto Cellini | Cellini | 1500 | 1571 | 70 | Florencia | Florencia | arte/escultura-renacentista
Bernard Bolzano |  | 1781 | 1848 | 67 | Praga | Praga | 
Bernardo Atxaga |  | 1951 |  |  | Asteasu |  | euskera/narrativa-eus
Bernat Etxepare | Bernat Dechepare | h1480 | h1545 |  | Bussunarits-Sarrasquette |  | euskera/literatura-eus
Bernhard Riemann |  | 1826 | 1866 | 39 | Breselenz | Selasca | 
Berthe Morisot |  | 1841 | 1895 | 54 | Bourges | París | arte/impresionismo
Bertolt Brecht | Brecht | 1898 | 1956 | 58 | Augsburgo | Berlín | escenicas/politico-crueldad
Blas de Otero |  | 1916 | 1979 | 63 | Bilbao | Madrid | lengua/poesia-posguerra
Boabdil |  | h1459 | h1533 |  | Granada | Fez | historia/al-andalus
Bramante | Donato Bramante | 1444 | 1514 |  | Fermignano | Roma | arte/arquitectura-clave
Buenaventura Durruti |  | 1896 | 1936 | 40 | León | Madrid | historia/retaguardias
Camarón de la Isla | Camarón | 1950 | 1992 | 41 | San Fernando | Barcelona | musica/jazz-flamenco
Camille Claudel |  | 1864 | 1943 | 78 | Fère-en-Tardenois | Montdevergues | arte/escultoras-impresionistas
Camilo José Cela | Cela | 1916 | 2002 | 85 | Iria Flavia, en Padrón | Madrid | lengua/lit-posguerra
Caravaggio |  | 1571 | 1610 | 38 | Milán | Porto Ercole | fundamentos/espacio
Carl Friedrich Gauss |  | 1777 | 1855 | 77 | Brunswick | Gotinga | fisica/gauss
Carles Riba |  | 1893 | 1959 | 65 | Barcelona | Barcelona | catalan/avantguarda-postguerra
Carlos Arniches |  | 1866 | 1943 | 76 | Alicante | Madrid | lengua/lit-teatro-xx
Carlos Fuentes |  | 1928 | 2012 | 83 | Ciudad de Panamá | Ciudad de México | lengua/boom
Carlos I | Carlos I de España; Carlos V; Carlos I de España y V de Alemania | 1500 | 1558 | 58 | Gante | Yuste | historia/austrias-mayores
Carlos II |  | 1661 | 1700 | 38 | Madrid | Madrid | historia/austrias-menores
Carlos III | Carlos III de España | 1716 | 1788 | 72 | Madrid | Madrid | historia/borbones
Carlos IV |  | 1748 | 1819 | 70 | Portici, junto a Nápoles | Roma | historia/crisis-antiguo-regimen
Carlos María Isidro de Borbón | Carlos María Isidro; don Carlos | 1788 | 1855 | 66 | Aranjuez | Trieste | historia/isabel-ii
Carmen Laforet |  | 1921 | 2004 | 82 | Barcelona | Majadahonda | lengua/lit-posguerra
Carmen Martín Gaite |  | 1925 | 2000 | 74 | Salamanca | Madrid | lengua/lit-posguerra
Caspar David Friedrich |  | 1774 | 1840 | 65 | Greifswald | Dresde | arte/siglo-xix
Cassandre |  | 1901 | 1968 | 67 | Járkov | París | diseno/quien-hizo-que
Castelao |  | 1886 | 1950 | 63 | Rianjo | Buenos Aires | gallego/nos-vangarda
Caterina Albert, «Víctor Català» | Víctor Català; Caterina Albert | 1869 | 1966 | 96 | La Escala | La Escala | catalan/modernisme-noucentisme
Catulo |  | h-84 | h-54 |  | Verona | Roma | latin/lirica-latina
Celso Emilio Ferreiro |  | 1912 | 1979 | 67 | Celanova | Vigo | gallego/nos-vangarda
César Vallejo |  | 1892 | 1938 | 46 | Santiago de Chuco | París | lengua/novela-hoy
Charles Darwin | Darwin | 1809 | 1882 | 73 | Shrewsbury, en Inglaterra | Downe, cerca de Londres | biologia/evolucion
Charles-Augustin de Coulomb | Coulomb | 1736 | 1806 | 70 | Angulema | París | fisica/campo-electrico
Christiaan Huygens | Huygens | 1629 | 1695 | 66 | La Haya | La Haya | fisica/optica-fisica
Cicerón |  | -106 | -43 |  | Arpino | Formia | latin/prosa-latina
Clara Campoamor |  | 1888 | 1972 | 84 | Madrid | Lausana | historia/segunda-republica
Clara Schumann |  | 1819 | 1896 | 76 | Leipzig | Fráncfort del Meno | musica/romanticismo-musical
Claude Debussy | Debussy | 1862 | 1918 | 55 | Saint-Germain-en-Laye | París | musica/siglo-xx-musica
Claude Monet | Monet | 1840 | 1926 | 86 | París | Giverny, en Francia | arte/impresionismo
Claudio Monteverdi |  | 1567 | 1643 | 76 | Cremona | Venecia | musica/opera-ballet
Claudio Rodríguez |  | 1934 | 1999 | 65 | Zamora | Madrid | lengua/poesia-posguerra
Cleopatra |  | -69 | -30 |  | Alejandría, en Egipto | Alejandría, en Egipto | latin/roma
Coco Chanel |  | 1883 | 1971 | 87 | Saumur | París | fundamentos/objetos-danza
Concepción Arenal |  | 1820 | 1893 | 73 | Ferrol | Vigo | historia/mujeres-movimientos
Concha Méndez |  | 1898 | 1986 | 88 | Madrid | Ciudad de México | lengua/generacion-27
Constantino | Constantino el Grande | 272 | 337 | 65 | Naissus, hoy Niš, en Serbia | Nicomedia | latin/roma
Cristóbal Balenciaga | Balenciaga | 1895 | 1972 | 77 | Guetaria | Jávea | fundamentos/objetos-danza
Cristóbal Colón | Colón | h1451 | 1506 |  | Génova | Valladolid | historia/monarquia-hispanica
Dámaso Alonso |  | 1898 | 1990 | 91 | Madrid | Madrid | lengua/poesia-posguerra
Dámaso Berenguer |  | 1873 | 1953 | 79 | San Juan de los Remedios | Madrid | historia/primo-de-rivera
David Hume | Hume | 1711 | 1776 | 65 | Edimburgo | Edimburgo | filosofia/hume
David Ricardo |  | 1772 | 1823 | 51 | Londres | Gatcombe Park, en Inglaterra | empresa/empresa-entorno
Demócrito |  | h-460 | h-360 |  | Abdera |  | filosofia/presocraticos
Demóstenes |  | -384 | -322 |  | Atenas | la isla de Calauria | griego/prosa-griega
Diego Velázquez | Velázquez | 1599 | 1660 |  | Sevilla | Madrid | arte/velazquez
Dmitri Mendeléiev | Mendeléiev; Dmitri Mendeléyev; Mendeleiev; Mendeleev | 1834 | 1907 | 72 | Tobolsk | San Petersburgo | quimica/tabla-periodica
Dolores Ibárruri | La Pasionaria; Pasionaria | 1895 | 1989 | 93 | Gallarta | Madrid | historia/guerra-civil
Dorothea Lange |  | 1895 | 1965 | 70 | Hoboken | San Francisco | arte/foto-cine-urbanismo
Duccio | Duccio di Buoninsegna | h1255 | h1319 |  | Siena | Siena | arte/pintura-gotica
Duke Ellington |  | 1899 | 1974 | 75 | Washington D. C. | Nueva York | musica/jazz-flamenco
Eadweard Muybridge |  | 1830 | 1904 | 74 | Kingston-upon-Thames | Kingston-upon-Thames | arte/foto-cine-urbanismo
Edgar Degas | Degas | 1834 | 1917 | 83 | París | París | arte/impresionismo
Édouard Manet |  | 1832 | 1883 | 51 | París | París | arte/realismo-manet
Eduardo Blanco Amor |  | 1897 | 1979 | 82 | Orense | Vigo | gallego/narrativa-actual
Eduardo Dato |  | 1856 | 1921 | 64 | La Coruña | Madrid | historia/alfonso-xiii
Eduardo Mendoza |  | 1943 |  |  | Barcelona |  | lengua/novela-hoy
Eduardo Pondal |  | 1835 | 1917 | 82 | Puenteceso | La Coruña | gallego/literatura-gal
Edvard Munch | Munch | 1863 | 1944 | 80 | Ådalsbruk | Ekely, cerca de Oslo | fundamentos/fauvismo-expresionismo
Egon Schiele |  | 1890 | 1918 | 28 | Tulln an der Donau | Viena | 
El Bosco | Bosco | h1450 | 1516 |  | Bolduque | Bolduque | arte/pintura-gotica
El duque de Wellington | Wellington; Duque de Wellington | 1769 | 1852 | 83 | Dublín | Walmer, en Inglaterra | historia/crisis-antiguo-regimen
El Greco | Greco; Doménikos Theotokópoulos | 1541 | 1614 | 72 | Candía, en Creta | Toledo | arte/renacimiento-barroco
El Lissitzky | El Lisitski; Lissitzky | 1890 | 1941 | 51 | Pochínok | Moscú | arte/abstraccion
Élisabeth Vigée Le Brun | Marie Louise Élisabeth Vigée Lebrun | 1755 | 1842 | 86 | París | París | arte/mujeres-arte
Elton Mayo |  | 1880 | 1949 | 68 | Adelaida | Guildford | empresa/motivacion
Elvis Presley |  | 1935 | 1977 | 42 | Tupelo | Memphis | musica/ruido-repeticion
Émile Zola | Zola | 1840 | 1902 | 62 | París | París | lengua/lit-realismo
Emilia Pardo Bazán | Pardo Bazán | 1851 | 1921 | 69 | La Coruña | Madrid | lengua/lit-realismo
Emilio Castelar | Castelar | 1832 | 1899 | 66 | Cádiz | San Pedro del Pinatar | historia/sexenio
Emilio Mola |  | 1887 | 1937 | 49 | Placetas | Alcocero de Mola | historia/guerra-civil
Enric Prat de la Riba | Prat de la Riba | 1870 | 1917 | 46 | Castelltersol | Castelltersol | historia/nacionalismos-98
Enric Valor |  | 1911 | 2000 | 88 | Castalla | Valencia | valenciano/narrativa-teatre
Enrique Granados | Granados | 1867 | 1916 | 48 | Lérida | el canal de la Mancha, al hundirse su barco | musica/opera-nacionalismos
Epicuro |  | -341 | -270 |  | Samos | Atenas | filosofia/helenismo
Ernest Rutherford | Rutherford | 1871 | 1937 | 66 | Nueva Zelanda | Cambridge | quimica/estructura-atomica
Ernestina de Champourcin |  | 1905 | 1999 | 93 | Vitoria | Madrid | lengua/generacion-27
Ernst Ludwig Kirchner |  | 1880 | 1938 | 58 | Aschaffenburg | Davos, en Suiza | arte/vanguardias-clave
Ernst Neufert | Neufert | 1900 | 1986 | 85 | Freyburg | Rolle | diseno/producto-espacios
Erwin Schrödinger | Schrödinger | 1887 | 1961 | 73 | Viena | Viena | quimica/estructura-atomica
Esquilo |  | h-525 | -456 |  | Eleusis | Gela | griego/tragicos
Estanislao Figueras | Figueras | 1819 | 1882 | 62 | Barcelona | Madrid | historia/sexenio
Eugène Delacroix | Delacroix | 1798 | 1863 | 65 | Saint-Maurice | París | arte/siglo-xix
Eugène Ionesco | Ionesco | 1909 | 1994 | 84 | Slatina | París | dramatica/absurdo-bunraku
Eugeni d’Ors | Eugeni d'Ors; Eugenio d'Ors | 1881 | 1954 | 73 | Barcelona | Villanueva y Geltrú | catalan/modernisme-noucentisme
Eurípides |  | h-480 | -406 |  | Salamina | Pela | griego/tragicos
Fanny Mendelssohn |  | 1805 | 1847 | 41 | Hamburgo | Berlín | musica/romanticismo-musical
Federica Montseny |  | 1905 | 1994 | 88 | Madrid | Toulouse | historia/retaguardias
Federico García Lorca | Lorca; García Lorca | 1898 | 1936 | 38 | Fuente Vaqueros | Víznar, fusilado | lengua/lit-teatro-xx
Felipe González |  | 1942 |  |  | Sevilla |  | historia/democracia
Felipe II | Felipe II de España | 1527 | 1598 | 71 | Valladolid | El Escorial | historia/austrias-mayores
Felipe III | Felipe III de España | 1578 | 1621 | 42 | Madrid | Madrid | historia/austrias-menores
Felipe IV | Felipe IV de España | 1605 | 1665 | 60 | Valladolid | Madrid | historia/austrias-menores
Felipe V | Felipe V de España | 1683 | 1746 | 62 | Versalles | Madrid | historia/borbones
Felipe VI | Felipe VI de España | 1968 |  |  | Madrid |  | historia/constitucion-1978
Felix Mendelssohn | Mendelssohn | 1809 | 1847 | 38 | Hamburgo | Leipzig | musica/romanticismo-musical
Fernando de Rojas |  | h1470 | 1541 |  | La Puebla de Montalbán | Talavera de la Reina | dramatica/teatro-espanol
Fernando el Católico | Fernando II de Aragón | 1452 | 1516 | 63 | Sos, hoy Sos del Rey Católico | Madrigalejo | historia/monarquia-hispanica
Fernando VI |  | 1713 | 1759 | 45 | Madrid | Villaviciosa de Odón | historia/borbones
Fernando VII | Fernando VII de España | 1784 | 1833 | 48 | El Escorial | Madrid | historia/fernando-vii
Filippo Brunelleschi | Brunelleschi | 1377 | 1446 |  | Florencia | Florencia | arte/arquitectura-clave
Filippo Tommaso Marinetti | Marinetti | 1876 | 1944 | 67 | Alejandría, en Egipto | Bellagio | arte/vanguardias-clave
Fra Angelico |  | h1395 | 1455 |  | Vicchio | Roma | arte/pintores-clave
Francesc Macià | Macià | 1859 | 1933 | 74 | Villanueva y Geltrú | Barcelona | historia/reformas-republica
Francesca Caccini |  | 1587 | h1641 |  | Florencia | Florencia | musica/opera-ballet
Francesco Borromini |  | 1599 | 1667 | 67 | Bissone | Roma | arte/arquitectura-barroca
Francis Bacon |  | 1561 | 1626 | 65 | Londres | Londres | filosofia/revolucion-cientifica
Francis Crick | Crick | 1916 | 2004 | 88 | Northampton | La Jolla | biologia/biomoleculas
Francisco Asenjo Barbieri |  | 1823 | 1894 | 70 | Madrid | Madrid | musica/opera-nacionalismos
Francisco Cambó | Cambó | 1876 | 1947 | 70 | Verges | Buenos Aires | historia/nacionalismos-98
Francisco de Goya | Goya | 1746 | 1828 | 82 | Fuendetodos | Burdeos | arte/goya
Francisco de Quevedo | Quevedo | 1580 | 1645 | 64 | Madrid | Villanueva de los Infantes | lengua/comentario-texto
Francisco de Zurbarán | Zurbarán | 1598 | 1664 | 65 | Fuente de Cantos | Madrid | arte/siglo-oro-arte
Francisco Franco | Franco | 1892 | 1975 | 82 | Ferrol | Madrid | historia/franquismo
Francisco Giner de los Ríos |  | 1839 | 1915 | 75 | Ronda | Madrid | historia/restauracion
Francisco Largo Caballero | Largo Caballero | 1869 | 1946 | 76 | Madrid | París | historia/retaguardias
Francisco Pi y Margall | Pi y Margall | 1824 | 1901 | 77 | Barcelona | Madrid | historia/sexenio
Francisco Serrano y Domínguez | Francisco Serrano | 1810 | 1885 | 74 | San Fernando, en Cádiz | Madrid | historia/sexenio
Frank Gehry |  | 1929 | 2025 | 96 | Toronto | Santa Mónica | arte/arquitectura-xx
Frank Lloyd Wright |  | 1867 | 1959 | 91 | Richland Center | Phoenix | arte/arquitectura-xx
Frans Hals |  | h1582 | 1666 |  | Amberes | Haarlem | arte/pintura-barroca
Franz Liszt | Liszt | 1811 | 1886 | 74 | Raiding | Bayreuth | musica/romanticismo-musical
Franz Marc |  | 1880 | 1916 | 36 | Múnich | Braquis | arte/vanguardias-clave
Franz Schubert | Schubert | 1797 | 1828 | 31 | Viena | Viena | musica/romanticismo-musical
Frédéric Chopin | Chopin | 1810 | 1849 | 39 | Żelazowa Wola | París | musica/romanticismo-musical
Frederick Winslow Taylor | Taylor | 1856 | 1915 | 59 | Filadelfia | Filadelfia | empresa/motivacion
Frida Kahlo |  | 1907 | 1954 | 47 | Ciudad de México | Ciudad de México | fundamentos/surrealismo
Friedrich Engels | Engels | 1820 | 1895 | 74 | Barmen, hoy Wuppertal | Londres | filosofia/marx
Friedrich Nietzsche | Nietzsche | 1844 | 1900 | 55 | Röcken, en Alemania | Weimar | filosofia/nietzsche
Fritz Haber |  | 1868 | 1934 | 65 | Breslavia | Basilea | quimica/le-chatelier
Gabriel Aresti |  | 1933 | 1975 | 41 | Bilbao | Bilbao | euskera/literatura-eus
Gabriel Celaya |  | 1911 | 1991 | 80 | Hernani | Madrid | lengua/poesia-posguerra
Gabriel García Márquez | García Márquez; Gabo | 1927 | 2014 | 87 | Aracataca | Ciudad de México | lengua/boom
Gabriela Mistral |  | 1889 | 1957 | 67 | Vicuña | Hempstead | lengua/novela-hoy
Galileo Galilei | Galileo | 1564 | 1642 | 77 | Pisa | Arcetri, cerca de Florencia | filosofia/revolucion-cientifica
Garcilaso de la Vega | Garcilaso | h1501 | 1536 |  | Toledo | Niza | lengua/comentario-texto
Gaspar Melchor de Jovellanos | Jovellanos | 1744 | 1811 | 67 | Gijón | Puerto de Vega | historia/reformismo-ilustrado
Georg Friedrich Händel | Haendel; Händel; Handel | 1685 | 1759 | 74 | Halle | Londres | musica/barroco-clasicismo
Georg Wilhelm Friedrich Hegel | Hegel | 1770 | 1831 | 61 | Stuttgart | Berlín | filosofia/marx
George Berkeley | Berkeley | 1685 | 1753 | 67 | Kilkenny, en Irlanda | Oxford | filosofia/politica-moderna
George Boole | Boole | 1815 | 1864 | 49 | Lincoln | Cork, en Irlanda | 
Georges Bizet | Bizet | 1838 | 1875 | 36 | París | Bougival | musica/opera-nacionalismos
Georges Braque | Braque | 1882 | 1963 | 81 | Argenteuil | París | arte/vanguardias-clave
Georges Seurat | Seurat; Georges Pierre Seurat | 1859 | 1891 | 31 | París | París | arte/posimpresionismo
Gerardo Diego |  | 1896 | 1987 | 90 | Santander | Madrid | lengua/generacion-27
Giacomo Puccini | Puccini | 1858 | 1924 | 65 | Lucca | Bruselas | musica/opera-nacionalismos
Giambologna | Juan de Bolonia | 1529 | 1608 |  | Douai | Florencia | arte/escultura-renacentista
Gian Lorenzo Bernini | Bernini | 1598 | 1680 | 81 | Nápoles | Roma | arte/bernini
Gioachino Rossini | Rossini | 1792 | 1868 | 76 | Pésaro | París | musica/opera-ballet
Giorgione |  | h1477 | 1510 |  | Castelfranco Véneto | Venecia | arte/pintores-clave
Giotto |  | h1267 | 1337 |  | Vicchio | Florencia | arte/pintura-gotica
Giovanni Paolo Panini | Giovanni Pannini | 1691 | 1765 | 74 | Piacenza | Roma | arte/roma-panteon-retrato
Giovanni Pierluigi da Palestrina | Palestrina | 1525 | 1594 |  | Palestrina | Roma | musica/renacimiento-musical
Giuseppe Verdi | Verdi | 1813 | 1901 | 87 | Le Roncole | Milán | musica/opera-nacionalismos
Gloria Fuertes |  | 1917 | 1998 | 81 | Madrid | Madrid | lengua/poesia-posguerra
Gonzalo Queipo de Llano | Queipo de Llano | 1875 | 1951 | 76 | Tordesillas | Camas | historia/guerra-civil
Gregor Mendel | Mendel | 1822 | 1884 | 61 | Hynčice, en la actual Chequia | Brno | biologia/herencia
Gregorio Fernández |  | 1576 | 1636 |  | Sarria | Valladolid | arte/siglo-oro-arte
Guido de Arezzo |  | h992 | h1050 |  | Arezzo | Arezzo | musica/edad-media-renacimiento
Guillaume de Machaut |  | h1300 | 1377 |  | Reims | Reims | musica/polifonia-partitura
Guillermo de Ockham | Ockham | h1287 | h1349 |  | Ockham | Múnich | filosofia/ley-navaja
Gustav Klimt |  | 1862 | 1918 | 55 | Viena | Viena | 
Gustav Mahler | Mahler | 1860 | 1911 | 50 | Kaliště | Viena | musica/romanticismo-musical
Gustave Courbet | Courbet | 1819 | 1877 | 58 | Ornans | La Tour-de-Peilz | arte/realismo-manet
Gustavo Adolfo Bécquer | Bécquer | 1836 | 1870 | 34 | Sevilla | Madrid | lengua/lit-realismo
Hannah Arendt |  | 1906 | 1975 | 69 | Hannover | Nueva York | filosofia/arendt
Hans Christian Ørsted | Oersted; Ørsted | 1777 | 1851 | 73 | Rudkøbing | Copenhague | fisica/corrientes
Harriet Taylor Mill | Harriet Taylor | 1807 | 1858 | 51 | Londres | Aviñón | filosofia/primer-feminismo
Hector Berlioz |  | 1803 | 1869 | 65 | La Côte-Saint-André | París | musica/romanticismo-musical
Hector Guimard |  | 1867 | 1942 | 75 | Lyon | Nueva York | 
Heinrich Rudolf Hertz | Hertz | 1857 | 1894 | 36 | Hamburgo | Bonn | fisica/optica-fisica
Henri Becquerel |  | 1852 | 1908 | 55 | París | Le Croisic | fisica/desintegracion
Henri Cartier-Bresson | Cartier-Bresson | 1908 | 2004 | 95 | Chanteloup-en-Brie | Montjustin | fundamentos/arte-comunicacion
Henri de Toulouse-Lautrec | Toulouse-Lautrec | 1864 | 1901 | 36 | Albi |  | arte/posimpresionismo
Henri Fayol |  | 1841 | 1925 | 84 | Estambul | París | empresa/direccion-organizacion
Henri Matisse | Matisse | 1869 | 1954 | 84 | Le Cateau-Cambrésis | Niza | arte/vanguardias-clave
Henrik Ibsen | Ibsen | 1828 | 1906 | 78 | Skien, en Noruega | Oslo | dramatica/teatro-moderno
Heráclito | Heráclito de Éfeso | h-540 | h-480 |  | Éfeso |  | filosofia/presocraticos
Heródoto | Herodoto | h-484 | h-425 |  | Halicarnaso |  | griego/prosa-griega
Hilma af Klint |  | 1862 | 1944 | 81 | Solna, en Suecia | Danderyd, en Suecia | arte/abstraccion
Hipatia |  | h360 | 415 |  | Alejandría, en Egipto | Alejandría, en Egipto | filosofia/helenismo
Honoré Daumier | Daumier | 1808 | 1879 | 70 | Marsella | Valmondois | arte/realismo-manet
Horacio |  | -65 | -8 | 56 | Venosa | Roma | latin/lirica-latina
Ígor Stravinski | Stravinsky; Stravinski; Igor Stravinsky | 1882 | 1971 | 88 | Oranienbaum, cerca de San Petersburgo | Nueva York | musica/siglo-xx-musica
Ildefonso Cerdá | Cerdà | 1815 | 1876 | 60 | Centelles | Caldas de Besaya | geografia/ciudad
Immanuel Kant | Kant | 1724 | 1804 | 79 | Königsberg, hoy Kaliningrado | Königsberg, hoy Kaliningrado | filosofia/kant
Imre Lakatos | Lakatos | 1922 | 1974 | 51 | Debrecen | Londres | filosofia/siglo-xx
Indalecio Prieto |  | 1883 | 1962 | 78 | Oviedo | Ciudad de México | historia/segunda-republica
Isaac Albéniz |  | 1860 | 1909 | 48 | Camprodón | Cambo-les-Bains | musica/opera-nacionalismos
Isaac Newton | Newton | 1643 | 1727 | 84 | Woolsthorpe, en Inglaterra | Londres | fisica/campo-gravitatorio
Isabel Allende |  | 1942 |  |  | Lima |  | lengua/lit-actual-hispanoamerica
Isabel II |  | 1830 | 1904 | 73 | Madrid | París | historia/isabel-ii
Isabel la Católica | Isabel I; Isabel I de Castilla | 1451 | 1504 | 53 | Madrigal de las Altas Torres | Medina del Campo | historia/monarquia-hispanica
Isabel-Clara Simó |  | 1943 | 2020 | 76 | Alcoy | Barcelona | valenciano/narrativa-teatre
Isadora Duncan |  | 1877 | 1927 | 50 | San Francisco | Niza | musica/danza-historia
Isócrates |  | -436 | -338 |  | Atenas | Atenas | griego/prosa-griega
J. M. W. Turner | Turner | 1775 | 1851 | 76 | Londres | Londres | arte/siglo-xix
J. V. Foix | Josep Vicenç Foix | 1893 | 1987 | 94 | Barcelona | Barcelona | catalan/avantguarda-postguerra
Jacint Verdaguer | Jacinto Verdaguer | 1845 | 1902 | 57 | Folgarolas | Barcelona | catalan/literatura-cat
Jacinto Benavente |  | 1866 | 1954 | 87 | Madrid | Madrid | lengua/lit-teatro-xx
Jackson Pollock |  | 1912 | 1956 | 44 | Cody | Springs | expresion/palabras-dibujo
Jacques Lecoq | Lecoq | 1921 | 1999 | 77 | París | Boulogne-Billancourt, junto a París | escenicas/happening-mimo
Jacques-Louis David |  | 1748 | 1825 | 77 | París | Bruselas | arte/rococo-neoclasicismo
Jaime Gil de Biedma | Gil de Biedma | 1929 | 1990 | 60 | Barcelona | Barcelona | lengua/poesia-posguerra
Jaime I | Jaime I de Aragón; Jaime I el Conquistador | 1208 | 1276 | 68 | Montpellier | Valencia | historia/reinos-cristianos
James Clerk Maxwell | Maxwell | 1831 | 1879 | 48 | Edimburgo | Cambridge | fisica/movimiento-ondulatorio
James Prescott Joule |  | 1818 | 1889 | 70 | Salford | Sale | tecnologia/termicas
James Watson | Watson | 1928 | 2025 | 97 | Chicago | East Northport, en Nueva York | biologia/biomoleculas
James Watt | Watt | 1736 | 1819 | 83 | Greenock | Birmingham | tecnologia/termicas
Jan van Eyck |  | h1390 | 1441 |  | Maaseik | Brujas | arte/pintura-gotica
Javier Cercas |  | 1962 |  |  | Ibahernando |  | lengua/novela-hoy
Jean-Auguste-Dominique Ingres | Ingres | 1780 | 1867 | 86 | Montauban, en Francia | París | dibujoartistico/dibujo-historia
Jean-Baptiste Lully | Lully | 1632 | 1687 | 54 | Florencia | París | musica/opera-ballet
Jean-François Millet | Millet | 1814 | 1875 | 60 | Gruchy | Barbizon | arte/realismo-manet
Jean-Honoré Fragonard | Fragonard | 1732 | 1806 | 74 | Grasse | París | arte/rococo-neoclasicismo
Jean-Jacques Rousseau | Rousseau | 1712 | 1778 | 66 | Ginebra | Ermenonville | filosofia/politica-moderna
Jean-Paul Sartre | Sartre | 1905 | 1980 | 74 | París | París | filosofia/existencialismo
Jenofonte |  | h-430 | h-354 |  | Atenas | Corinto | griego/prosa-griega
Jeremy Bentham | Bentham | 1748 | 1832 | 84 | Houndsditch | Londres | filosofia/primer-feminismo
Jerzy Grotowski | Grotowski | 1933 | 1999 | 65 | Resovia | Pontedera | dramatica/grotowski-artaud
Jesús Moncada |  | 1941 | 2005 | 63 | Mequinenza | Barcelona | catalan/avantguarda-postguerra
Joan Brossa |  | 1919 | 1998 | 79 | Barcelona | Barcelona | catalan/avantguarda-postguerra
Joan Fuster |  | 1922 | 1992 | 69 | Sueca | Sueca | valenciano/fuster-estelles
Joan Maragall |  | 1860 | 1911 | 51 | Barcelona | Barcelona | catalan/modernisme-noucentisme
Joan Miró | Miró | 1893 | 1983 | 90 | Barcelona | Palma | arte/dada-surrealismo
Joan Salvat-Papasseit |  | 1894 | 1924 | 30 | Barcelona | Barcelona | catalan/avantguarda-postguerra
Joaquín Costa |  | 1846 | 1911 | 64 | Monzón | Graus | historia/restauracion
Joaquín Ruiz-Giménez |  | 1913 | 2009 | 96 | Hoyo de Manzanares | Madrid | historia/oposicion-franquismo
Joaquín Sorolla | Sorolla | 1863 | 1923 | 60 | Valencia | Madrid | arte/impresionismo
Joaquín Turina |  | 1882 | 1949 | 66 | Sevilla | Madrid | musica/opera-nacionalismos
Johann Sebastian Bach | Bach | 1685 | 1750 | 65 | Eisenach | Leipzig | musica/barroco-clasicismo
Johannes Brahms | Brahms | 1833 | 1897 | 63 | Hamburgo | Viena | musica/romanticismo-musical
Johannes Gutenberg |  | h1400 | 1468 |  | Maguncia | Maguncia | 
Johannes Kepler | Kepler | 1571 | 1630 | 58 | Weil der Stadt | Ratisbona | filosofia/revolucion-cientifica
Johannes Vermeer |  | 1632 | 1675 |  | Delft | Delft | arte/pintura-barroca
John Cage |  | 1912 | 1992 | 79 | Los Ángeles | Nueva York | musica/ruido-repeticion
John Constable | Constable | 1776 | 1837 | 60 | East Bergholt | Londres | arte/siglo-xix
John Dalton |  | 1766 | 1844 | 77 | Eaglesfield, en Inglaterra | Mánchester | quimica/estructura-atomica
John Locke | Locke | 1632 | 1704 | 72 | Wrington | High Laver | filosofia/politica-moderna
John Maynard Keynes | Keynes | 1883 | 1946 | 62 | Cambridge | Firle | empresa/empresa-entorno
John Rawls | Rawls | 1921 | 2002 | 81 | Baltimore | Lexington, en Estados Unidos | filosofia/poderes
John Stuart Mill | Stuart Mill | 1806 | 1873 | 66 | Londres | Aviñón | filosofia/primer-feminismo
Jorge de Oteiza | Oteiza | 1908 | 2003 | 94 | Orio | San Sebastián | arte/arte-actual
Jorge Guillén |  | 1893 | 1984 | 91 | Valladolid | Málaga | lengua/generacion-27
Jorge Luis Borges | Borges | 1899 | 1986 | 86 | Buenos Aires | Ginebra | lengua/lit-actual-hispanoamerica
José Ángel Valente |  | 1929 | 2000 | 71 | Orense | Ginebra | lengua/poesia-posguerra
José Antonio Primo de Rivera |  | 1903 | 1936 | 33 | Madrid | Alicante | historia/bienio-frente-popular
José Bonaparte | José I | 1768 | 1844 | 76 | Corte, en Córcega | Florencia | historia/crisis-antiguo-regimen
José Calvo Sotelo | Calvo Sotelo | 1893 | 1936 | 43 | Tuy | Madrid | historia/guerra-civil
José Canalejas | Canalejas | 1854 | 1912 | 58 | Ferrol | Madrid | historia/alfonso-xiii
José de Espronceda | Espronceda | 1808 | 1842 | 34 | Almendralejo | Madrid | lengua/lit-realismo
José de Ribera | Ribera | 1591 | 1652 | 61 | Játiva | Nápoles | arte/siglo-oro-arte
José Hierro |  | 1922 | 2002 | 80 | Madrid | Madrid | lengua/poesia-posguerra
José Luis López Aranguren |  | 1909 | 1996 | 86 | Ávila | Madrid | historia/oposicion-franquismo
José Luis Rodríguez Zapatero | Zapatero | 1960 |  |  | Valladolid |  | historia/democracia
José María Aznar | Aznar | 1953 |  |  | Madrid |  | historia/democracia
José María de Pereda | Pereda | 1833 | 1906 | 73 | Santander | Santander | lengua/lit-realismo
José María de Torrijos y Uriarte | José María Torrijos | 1791 | 1831 | 40 | Madrid | Málaga | historia/fernando-vii
José María Gil Robles | Gil Robles; José María Gil-Robles | 1898 | 1980 | 81 | Salamanca | Madrid | historia/bienio-frente-popular
José Millán-Astray |  | 1879 | 1954 | 74 | La Coruña | Madrid | historia/guerra-civil
José Ortega y Gasset | Ortega y Gasset; Ortega | 1883 | 1955 | 72 | Madrid | Madrid | filosofia/ortega-zambrano
José Sanjurjo |  | 1872 | 1936 | 64 | Pamplona | Estoril | historia/reformas-republica
José Zorrilla |  | 1817 | 1893 | 75 | Valladolid | Madrid | dramatica/siglo-de-oro-romanticismo
Josep Carner |  | 1884 | 1970 | 86 | Barcelona | Bruselas | catalan/modernisme-noucentisme
Josep Pla |  | 1897 | 1981 | 84 | Palafrugell | Llofriu | catalan/avantguarda-postguerra
Joseph Alois Schumpeter | Schumpeter | 1883 | 1950 | 66 | Třešť | Salisbury | empresa/empresa-entorno
Joseph Haydn | Haydn | 1732 | 1809 | 77 | Rohrau | Viena | musica/clasicismo-musical
Joseph John Thomson | Thomson | 1856 | 1940 | 83 | Mánchester | Cambridge | quimica/estructura-atomica
Joseph Paxton |  | 1803 | 1865 | 61 | Bedford | Londres | arte/hierro
Juan Álvarez Mendizábal | Mendizábal | 1790 | 1853 | 63 | Chiclana de la Frontera | Madrid | historia/constituciones-desamortizacion
Juan Carlos I | Juan Carlos I de España | 1938 |  |  | Roma |  | historia/transicion
Juan de Herrera |  | h1530 | 1597 |  | Roiz | Madrid | arte/arquitectura-clave
Juan de Juni |  | h1506 | 1577 |  | Joigny | Valladolid | arte/escultura-renacentista
Juan de Villanueva | Villanueva | 1739 | 1811 | 71 | Madrid | Madrid | arte/rococo-neoclasicismo
Juan del Encina |  | 1468 | 1529 |  | Salamanca | León | musica/renacimiento-musical
Juan Goytisolo |  | 1931 | 2017 | 86 | Barcelona | Marrakech | lengua/novela-experimental
Juan Gris |  | 1887 | 1927 | 40 | Madrid | Boulogne-Billancourt, junto a París | fundamentos/abstraccion
Juan Marsé |  | 1933 | 2020 | 87 | Barcelona | Barcelona | lengua/novela-experimental
Juan Martínez Montañés | Martínez Montañés | 1568 | 1649 | 81 | Alcalá la Real | Sevilla | arte/siglo-oro-arte
Juan Negrín | Negrín | 1892 | 1956 | 64 | Las Palmas de Gran Canaria | París | historia/retaguardias
Juan Prim | Prim | 1814 | 1870 | 56 | Reus | Madrid | historia/sexenio
Juan Ramón Jiménez | Juan Ramón | 1881 | 1958 | 76 | Moguer | San Juan de Puerto Rico | lengua/lit-98-27
Juan Rulfo |  | 1917 | 1986 | 68 | Sayula, en Jalisco | Ciudad de México | lengua/lit-actual-hispanoamerica
Julio César | César | -100 | -44 |  | Roma | Roma | latin/prosa-latina
Julio Cortázar | Cortázar | 1914 | 1984 | 69 | Bruselas | París | lengua/boom
Karl Marx | Marx | 1818 | 1883 | 64 | Tréveris | Londres | filosofia/marx
Karl Popper | Popper | 1902 | 1994 | 92 | Viena | Londres | filosofia/siglo-xx
Karlheinz Stockhausen | Stockhausen | 1928 | 2007 | 79 | Kerpen, cerca de Colonia | Kürten | musica/ruido-repeticion
Käthe Kollwitz |  | 1867 | 1945 | 77 | Königsberg, hoy Kaliningrado | Moritzburg | fundamentos/fauvismo-expresionismo
Katsushika Hokusai |  | 1760 | 1849 | 88 | Edo, hoy Tokio | Edo, hoy Tokio | arte/impresionismo
Kazimir Malévich | Malévich | 1879 | 1935 | 56 | Kiev | San Petersburgo | fundamentos/abstraccion
Kirmen Uribe |  | 1970 |  |  | Ondárroa |  | euskera/narrativa-eus
Konstantín Stanislavski | Stanislavski | 1863 | 1938 | 75 | Moscú | Moscú | dramatica/teatro-moderno
Lauaxeta |  | 1905 | 1937 | 31 | Lauquíniz | Vitoria-Gasteiz | euskera/literatura-eus
Le Corbusier |  | 1887 | 1965 | 77 | La Chaux-de-Fonds | Roquebrune-Cap-Martin, en Francia | arte/arquitectura-xx
Leandro Fernández de Moratín | Moratín | 1760 | 1828 | 68 | Madrid | París | dramatica/siglo-de-oro-romanticismo
Leon Battista Alberti | Alberti | 1404 | 1472 | 68 | Génova | Roma | arte/arquitectura-clave
Leonardo da Vinci | Leonardo; Da Vinci | 1452 | 1519 | 67 | Anchiano, junto a Vinci | Amboise, en Francia | arte/gran-pintura
Leonhard Euler |  | 1707 | 1783 | 76 | Basilea | San Petersburgo | 
Leopoldo Alas, «Clarín» | Leopoldo Alas, Clarín; Clarín; Leopoldo Alas | 1852 | 1901 | 49 | Zamora | Oviedo | lengua/la-regenta
Leopoldo Calvo-Sotelo |  | 1926 | 2008 | 82 | Madrid | Pozuelo de Alarcón | historia/democracia
Leopoldo O'Donnell | O'Donnell | 1809 | 1867 | 58 | Santa Cruz de Tenerife | Biarritz | historia/isabel-ii
Leovigildo |  |  | 586 |  |  | Toledo | historia/roma-visigodos
Linus Pauling |  | 1901 | 1994 | 93 | Portland | Big Sur, en California | quimica/enlace
Lisias |  | h-445 | h-380 |  | Atenas | Atenas | griego/prosa-griega
Lluís Companys | Companys | 1882 | 1940 | 58 | Tarrós | Barcelona | historia/reformas-republica
Lope de Vega | Lope | 1562 | 1635 | 72 | Madrid | Madrid | dramatica/teatro-espanol
Lord Kelvin | William Thomson; Kelvin | 1824 | 1907 | 83 | Belfast | Largs | tecnologia/carnot
Lorenzo Ghiberti |  | 1378 | 1455 |  | Florencia | Florencia | arte/escultura-renacentista
Louis Daguerre |  | 1787 | 1851 | 63 | Cormeilles-en-Parisis | Bry-sur-Marne | arte/foto-cine-urbanismo
Louis de Broglie | De Broglie | 1892 | 1987 | 94 | Dieppe | Louveciennes | fisica/fisica-moderna
Louis Pasteur | Pasteur | 1822 | 1895 | 72 | Dole | Marnes-la-Coquette, cerca de París | biologia/microbiologia
Louise Bourgeois |  | 1911 | 2010 | 98 | París | Nueva York | arte/arte-actual
Lucrecio |  | h-99 | h-55 |  | Pompeya | Roma | latin/literatura-latina
Ludwig Feuerbach | Feuerbach | 1804 | 1872 | 68 | Landshut | Rechenberg | filosofia/ideologia
Ludwig Mies van der Rohe | Mies van der Rohe | 1886 | 1969 | 83 | Aquisgrán | Chicago | movimientos/edificios-ciudad
Ludwig van Beethoven | Beethoven | 1770 | 1827 | 56 | Bonn | Viena | musica/clasicismo-musical
Ludwig Wittgenstein | Wittgenstein | 1889 | 1951 | 62 | Viena | Cambridge | filosofia/wittgenstein
Luis Buñuel | Buñuel | 1900 | 1983 | 83 | Calanda | Ciudad de México | fundamentos/surrealismo
Luis Carrero Blanco | Carrero Blanco | 1904 | 1973 | 69 | Santoña | Madrid | historia/oposicion-franquismo
Luis Cernuda |  | 1902 | 1963 | 61 | Sevilla | Ciudad de México | lengua/generacion-27
Luis de Góngora | Góngora | 1561 | 1627 | 65 | Córdoba | Córdoba | lengua/generacion-27
Luis Martín-Santos |  | 1924 | 1964 | 39 | Larache | Vitoria | lengua/novela-experimental
Luisa Roldán, «La Roldana» | Luisa Roldán; La Roldana | 1652 | 1706 | 53 | Sevilla | Madrid | arte/siglo-oro-arte
Lynn Margulis |  | 1938 | 2011 | 73 | Chicago | Amherst | biologia/celula
Maimónides |  | h1138 | 1204 |  | Córdoba | El Cairo | filosofia/tomas-aquino
Manuel Antonio |  | 1900 | 1930 | 29 | Rianjo | Asados | gallego/nos-vangarda
Manuel Azaña | Azaña | 1880 | 1940 | 60 | Alcalá de Henares | Montauban, en Francia | historia/segunda-republica
Manuel Curros Enríquez | Curros Enríquez | 1851 | 1908 | 56 | Celanova | La Habana | gallego/literatura-gal
Manuel de Falla |  | 1876 | 1946 | 69 | Cádiz | Alta Gracia, en Argentina | musica/opera-nacionalismos
Manuel Fraga |  | 1922 | 2012 | 89 | Vilalba | Madrid | historia/transicion
Manuel Godoy | Godoy | 1767 | 1851 | 84 | Badajoz | París | historia/crisis-antiguo-regimen
Manuel Machado |  | 1874 | 1947 | 72 | Sevilla | Madrid | lengua/machado-valle
Manuel Rivas |  | 1957 |  |  | La Coruña |  | gallego/narrativa-actual
Marcel Duchamp |  | 1887 | 1968 | 81 | Blainville-Crevon | Neuilly-sur-Seine, junto a París | arte/dada-surrealismo
Marcelino Camacho |  | 1918 | 2010 | 92 | La Rasa | Madrid | historia/oposicion-franquismo
Marco Antonio |  | h-83 | -30 |  | Roma | Alejandría, en Egipto | latin/roma
Marco Aurelio |  | 121 | 180 | 58 | Roma | Vindobona, hoy Viena | filosofia/estoicos
Margarita Nelken |  | 1894 | 1968 | 73 | Madrid | Ciudad de México | historia/segunda-republica
María de la O Lejárraga | María Lejárraga | 1874 | 1974 | 99 | San Millán de la Cogolla | Buenos Aires | escenicas/espana-directoras
María Zambrano |  | 1904 | 1991 | 86 | Vélez-Málaga | Madrid | filosofia/ortega-zambrano
Marianne Brandt |  | 1893 | 1983 | 89 | Chemnitz | Kirchberg | diseno/bauhaus
Mariano José de Larra | Larra | 1809 | 1837 | 27 | Madrid | Madrid | lengua/lit-realismo
Mariano Rajoy | Rajoy | 1955 |  |  | Santiago de Compostela |  | historia/democracia
Marie Curie | Curie | 1867 | 1934 | 66 | Varsovia | Passy, en los Alpes franceses | fisica/fisica-nuclear
Mario Benedetti |  | 1920 | 2009 | 88 | Paso de los Toros | Montevideo | lengua/boom
Mario Vargas Llosa | Vargas Llosa | 1936 | 2025 | 89 | Arequipa | Lima | lengua/boom
Marius Petipa |  | 1818 | 1910 | 92 | Marsella | Gurzuf | musica/danza-historia
Martin Heidegger | Heidegger | 1889 | 1976 | 86 | Messkirch | Friburgo de Brisgovia | filosofia/existencialismo
Maruja Mallo |  | 1902 | 1995 | 93 | Viveiro | Madrid | lengua/generacion-27
Mary Cassatt |  | 1844 | 1926 | 82 | Allegheny | Le Mesnil-Théribus | arte/impresionismo
Mary Wollstonecraft |  | 1759 | 1797 | 38 | Londres | Londres | filosofia/primer-feminismo
Masaccio |  | 1401 | 1428 |  | San Giovanni Valdarno | Roma | arte/pintores-clave
Maurice Ravel |  | 1875 | 1937 | 62 | Ciboure | París | musica/siglo-xx-musica
Max Horkheimer | Horkheimer | 1895 | 1973 | 78 | Stuttgart | Núremberg | filosofia/frankfurt-arendt
Max Planck | Planck | 1858 | 1947 | 89 | Kiel | Gotinga | fisica/fisica-moderna
Menandro |  | h-342 | h-290 |  | Atenas |  | griego/comedia-griega
Mercè Rodoreda | Rodoreda | 1908 | 1983 | 74 | Barcelona | Gerona | catalan/avantguarda-postguerra
Michael Faraday |  | 1791 | 1867 | 75 | Londres | Hampton Court | fisica/induccion
Michel Foucault | Foucault | 1926 | 1984 | 57 | Poitiers | París | filosofia/siglo-xx
Michel Rolle | Rolle | 1652 | 1719 | 67 | Ambert | París | 
Miguel Ángel | Miguel Ángel Buonarroti | 1475 | 1564 | 88 | Caprese Michelangelo | Roma | arte/escultura-renacentista
Miguel Ángel Asturias |  | 1899 | 1974 | 74 | Ciudad de Guatemala | Madrid | lengua/boom
Miguel de Cervantes | Cervantes | 1547 | 1616 | 68 | Alcalá de Henares | Madrid | lengua/lit-realismo
Miguel de Unamuno | Unamuno | 1864 | 1936 | 72 | Bilbao | Salamanca | lengua/lit-98-27
Miguel Delibes |  | 1920 | 2010 | 89 | Valladolid | Valladolid | lengua/novela-experimental
Miguel Hernández |  | 1910 | 1942 | 31 | Orihuela | la cárcel de Alicante | lengua/generacion-27
Miguel Mihura |  | 1905 | 1977 | 72 | Madrid | Madrid | lengua/teatro-posguerra
Miguel Primo de Rivera | Primo de Rivera | 1870 | 1930 | 60 | Jerez de la Frontera | París | historia/primo-de-rivera
Milton Glaser |  | 1929 | 2020 | 91 | Nueva York | Nueva York | diseno/quien-hizo-que
Molière |  | 1622 | 1673 | 51 | París | París | dramatica/generos-dramaticos
Montesquieu |  | 1689 | 1755 | 66 | La Brède, cerca de Burdeos | París | filosofia/poderes
Napoleón Bonaparte | Napoleón | 1769 | 1821 | 51 | Ajaccio, en Córcega | la isla de Santa Elena | historia/crisis-antiguo-regimen
Narcís Oller |  | 1846 | 1930 | 83 | Valls | Barcelona | catalan/literatura-cat
Nerón |  | 37 | 68 | 30 | Antium, hoy Anzio | Roma | latin/roma
Nicéphore Niépce | Joseph Nicéphore Niépce | 1765 | 1833 | 68 | Chalon-sur-Saône | Saint-Loup-de-Varennes | arte/foto-cine-urbanismo
Niceto Alcalá-Zamora |  | 1877 | 1949 | 71 | Priego de Córdoba | Buenos Aires | historia/segunda-republica
Nicolás Copérnico | Copérnico | 1473 | 1543 | 70 | Torún | Frombork | filosofia/revolucion-cientifica
Nicolas Léonard Sadi Carnot | Sadi Carnot | 1796 | 1832 | 36 | París | París | tecnologia/carnot
Nicolás Maquiavelo | Maquiavelo | 1469 | 1527 | 58 | Florencia | Sant'Andrea in Percussina | filosofia/politica-moderna
Nicolás Salmerón | Salmerón | 1838 | 1908 | 70 | Alhama de Almería | Pau, en Francia | historia/sexenio
Niels Bohr | Bohr | 1885 | 1962 | 77 | Copenhague | Copenhague | quimica/estructura-atomica
Nikola Tesla |  | 1856 | 1943 | 86 | Smiljan, en la actual Croacia | Nueva York | fisica/alternador
Octavio Paz |  | 1914 | 1998 | 84 | Ciudad de México | Ciudad de México | lengua/novela-hoy
Olympe de Gouges |  | 1748 | 1793 | 45 | Montauban, en Francia | París | filosofia/primer-feminismo
Oscar Wilde |  | 1854 | 1900 | 46 | Dublín | París | dramatica/comedia-drama
Ovidio |  | -43 | 17 |  | Sulmona | Tomis, en la actual Rumanía | latin/literatura-latina
Pablo Gargallo |  | 1881 | 1934 | 53 | Maella | Reus | arte/arte-actual
Pablo Iglesias Posse | Pablo Iglesias | 1850 | 1925 | 75 | Ferrol | Madrid | historia/movimiento-obrero
Pablo Neruda |  | 1904 | 1973 | 69 | Parral | Santiago de Chile | lengua/lit-actual-hispanoamerica
Pablo Picasso | Picasso | 1881 | 1973 | 91 | Málaga | Mougins, en Francia | arte/guernica
Paco de Lucía |  | 1947 | 2014 | 66 | Algeciras | Playa del Carmen | musica/jazz-flamenco
Paolo Veronese | Veronés | 1528 | 1588 |  | Verona | Venecia | arte/pintores-clave
Parménides | Parménides de Elea | h-515 | h-450 |  | Elea, en el sur de Italia |  | filosofia/presocraticos
Paul Cézanne | Cézanne | 1839 | 1906 | 67 | Aix-en-Provence | Aix-en-Provence | arte/posimpresionismo
Paul Feyerabend | Feyerabend | 1924 | 1994 | 70 | Viena | Genolier | filosofia/siglo-xx
Paul Gauguin | Gauguin | 1848 | 1903 | 54 | París | Atuona | arte/posimpresionismo
Paul Klee |  | 1879 | 1940 | 60 | Münchenbuchsee | Muralto | 
Paul Rand |  | 1914 | 1996 | 82 | Nueva York | Norwalk | diseno/quien-hizo-que
Pedro Calderón de la Barca | Calderón de la Barca | 1600 | 1681 | 81 | Madrid | Madrid | dramatica/teatro-espanol
Pedro Pablo Rubens |  | 1577 | 1640 | 62 | Siegen | Amberes | arte/pintura-barroca
Pedro Salinas |  | 1891 | 1951 | 60 | Madrid | Boston | lengua/generacion-27
Pedro Sánchez |  | 1972 |  |  | Madrid |  | historia/democracia
Pere Calders |  | 1912 | 1994 | 81 | Barcelona | Barcelona | catalan/avantguarda-postguerra
Pere Gimferrer |  | 1945 |  |  | Barcelona |  | lengua/poesia-posguerra
Pere Quart |  | 1899 | 1986 | 86 | Sabadell | Barcelona | catalan/avantguarda-postguerra
Pericles |  | h-495 | -429 |  | Atenas | Atenas | griego/grecia
Peter Brook |  | 1925 | 2022 | 97 | Londres | París | dramatica/teatro-moderno
Philippa Foot |  | 1920 | 2010 | 90 | Owston Ferry | Oxford | filosofia/siglo-xx
Piero della Francesca |  | h1415 | 1492 |  | Sansepolcro | Sansepolcro | arte/pintores-clave
Pierre-Auguste Renoir | Renoir | 1841 | 1919 | 78 | Limoges | Cagnes-sur-Mer | arte/impresionismo
Pierre-Simon Laplace |  | 1749 | 1827 | 77 | Beaumont-en-Auge | París | 
Piet Mondrian |  | 1872 | 1944 | 71 | Amersfoort | Nueva York | arte/abstraccion
Píndaro |  | h-518 | h-438 |  | Cinoscéfalas, junto a Tebas | Argos | griego/odisea-lirica
Pío Baroja |  | 1872 | 1956 | 83 | San Sebastián | Madrid | lengua/lit-98-27
Piotr Ilich Chaikovski | Chaikovski; Tchaikovsky | 1840 | 1893 | 53 | Vótkinsk | San Petersburgo | musica/opera-ballet
Pitágoras | Pitágoras de Samos | h-570 | h-495 |  | Samos | Metaponto, en el sur de Italia | filosofia/presocraticos
Platón |  | h-427 | -347 |  | Atenas | Atenas | filosofia/alma-ciudad
Plauto |  | h-254 | h-184 |  | Sarsina | Roma | latin/comedia-latina
Plinio el Viejo |  | h20 | 79 |  | Como | Estabia, junto al Vesubio | latin/prosa-latina
Plotino |  | h205 | 270 |  |  |  | filosofia/medieval
Pompeu Fabra |  | 1868 | 1948 | 80 | Barcelona | Prada, en el Rosellón | catalan/dialectes-societat
Práxedes Mateo Sagasta | Sagasta; Práxedes Mateo-Sagasta | 1825 | 1903 | 77 | Torrecilla en Cameros | Madrid | historia/restauracion
Propercio |  | h-47 | h-15 |  | Asís | Roma | latin/lirica-latina
Protágoras |  | h-490 | h-420 |  | Abdera |  | filosofia/socrates
Rafael | Rafael Sanzio; Rafael de Urbino | 1483 | 1520 | 37 | Urbino | Roma | arte/gran-pintura
Rafael Alberti | Alberti | 1902 | 1999 | 96 | El Puerto de Santa María | El Puerto de Santa María | lengua/generacion-27
Rafael del Riego | Riego | 1784 | 1823 | 39 | Tuña, en Asturias | Madrid | historia/fernando-vii
Rafael Sánchez Ferlosio |  | 1927 | 2019 | 91 | Roma | Madrid | lengua/lit-posguerra
Ramón de la Cruz |  | 1731 | 1794 | 62 | Madrid | Madrid | dramatica/tipos-personajes
Ramón Gómez de la Serna | Gómez de la Serna | 1888 | 1963 | 74 | Madrid | Buenos Aires | lengua/vanguardias
Ramón María del Valle-Inclán | Valle-Inclán; Valle Inclán | 1866 | 1936 | 69 | Villanueva de Arosa | Santiago de Compostela | lengua/machado-valle
Ramón María Narváez | Narváez | 1800 | 1868 | 67 | Loja | Madrid | historia/isabel-ii
Ramón Otero Pedrayo | Otero Pedrayo | 1888 | 1976 | 88 | Orense | Orense | gallego/nos-vangarda
Ramon Saizarbitoria |  | 1944 |  |  | San Sebastián |  | euskera/narrativa-eus
Rembrandt |  | 1606 | 1669 | 63 | Leiden | Ámsterdam | dibujoartistico/dibujo-historia
Remedios Varo |  | 1908 | 1963 | 54 | Anglés | Ciudad de México | fundamentos/surrealismo
René Descartes | Descartes | 1596 | 1650 | 53 | La Haye, hoy Descartes, en Francia | Estocolmo | filosofia/descartes
René Magritte | Magritte | 1898 | 1967 | 68 | Lessines | Schaerbeek | fundamentos/surrealismo
Richard Wagner |  | 1813 | 1883 | 69 | Leipzig | Venecia | musica/opera-nacionalismos
Robert Hooke |  | 1635 | 1703 | 67 | Freshwater | Londres | biologia/celula
Robert Schumann | Schumann | 1810 | 1856 | 46 | Zwickau | Bonn | musica/romanticismo-musical
Rodrigo Díaz de Vivar, «el Cid» | El Cid; Cid; Rodrigo Díaz de Vivar; el Cid Campeador | h1048 | 1099 |  |  | Valencia | historia/reinos-cristianos
Rogier van der Weyden |  | h1399 | 1464 |  | Tournai | Bruselas | arte/pintura-gotica
Rosa Chacel |  | 1898 | 1994 | 96 | Valladolid | Madrid | lengua/generacion-27
Rosalía de Castro |  | 1837 | 1885 | 48 | Santiago de Compostela | Padrón | gallego/literatura-gal
Rosalind Franklin |  | 1920 | 1958 | 37 | Londres | Londres | biologia/biomoleculas
Roy Lichtenstein | Lichtenstein | 1923 | 1997 | 73 | Nueva York | Nueva York | arte/arte-actual
Rubén Darío |  | 1867 | 1916 | 49 | Metapa, hoy Ciudad Darío | León | lengua/lit-98-27
Sabino Arana |  | 1865 | 1903 | 38 | Bilbao | Pedernales | historia/nacionalismos-98
Salustio |  | -86 | h-35 |  | Amiternum | Roma | latin/prosa-latina
Salvador Dalí | Dalí | 1904 | 1989 | 84 | Figueras | Figueras | arte/dada-surrealismo
Salvador Espriu |  | 1913 | 1985 | 71 | Santa Coloma de Farnés | Barcelona | catalan/avantguarda-postguerra
Samuel Beckett | Beckett | 1906 | 1989 | 83 | Dublín | París | dramatica/absurdo-bunraku
Sandro Botticelli |  | 1445 | 1510 |  | Florencia | Florencia | arte/gran-pintura
Santiago Carrillo | Carrillo | 1915 | 2012 | 97 | Gijón | Madrid | historia/transicion
Santiago Ramón y Cajal | Ramón y Cajal; Cajal | 1852 | 1934 | 82 | Petilla de Aragón | Madrid | biologia/celula
Santiago Rusiñol |  | 1861 | 1931 | 70 | Barcelona | Aranjuez | catalan/modernisme-noucentisme
Saul Bass |  | 1920 | 1996 | 75 | Nueva York | Los Ángeles | diseno/quien-hizo-que
Séneca |  | h-4 | 65 |  | Córdoba | Roma | latin/prosa-latina
Serguéi Diáguilev | Diaghilev; Diáguilev | 1872 | 1929 | 57 |  | Venecia | musica/danza-historia
Severo Ochoa |  | 1905 | 1993 | 88 | Luarca | Madrid | biologia/codigo-genetico
Sigmund Freud | Freud | 1856 | 1939 | 83 | Příbor | Londres | filosofia/siglo-xx
Simone de Beauvoir |  | 1908 | 1986 | 78 | París | París | filosofia/libertad-beauvoir
Sócrates |  | h-470 | -399 |  | Atenas | Atenas | filosofia/socrates
Sófocles |  | h-496 | -406 |  | Colono, junto a Atenas | Atenas | griego/tragicos
Sofonisba Anguissola |  | h1532 | 1625 |  | Cremona | Palermo | arte/mujeres-arte
Solón |  | h-630 | h-560 |  | Atenas |  | griego/grecia
Svante Arrhenius | Svante August Arrhenius | 1859 | 1927 | 68 | Vik, cerca de Upsala | Estocolmo | quimica/cinetica
Søren Kierkegaard | Kierkegaard | 1813 | 1855 | 42 | Copenhague | Copenhague | filosofia/existencialismo
Tácito |  | h55 | h120 |  |  |  | latin/prosa-latina
Tales de Mileto | Tales | h-624 | h-546 |  | Mileto |  | filosofia/presocraticos
Terencio |  | h-190 | -159 |  | Cartago |  | latin/comedia-latina
Theodor Adorno | Adorno | 1903 | 1969 | 65 | Fráncfort del Meno | Visp, en Suiza | filosofia/frankfurt-arendt
Théodore Géricault |  | 1791 | 1824 | 32 | Ruan | París | arte/siglo-xix
Thomas Edison | Thomas Alva Edison | 1847 | 1931 | 84 | Milan, en Ohio | West Orange | tecnologia/electricidad
Thomas Hobbes | Hobbes | 1588 | 1679 | 91 | Westport | Hardwick Hall | filosofia/politica-moderna
Thomas Kuhn | Kuhn | 1922 | 1996 | 73 | Cincinnati | Cambridge, en Massachusetts | filosofia/siglo-xx
Thomas Malthus | Malthus | 1766 | 1834 | 68 | Westcott | Bath | geografia/poblacion
Thomas Young |  | 1773 | 1829 | 55 | Milverton | Londres | fisica/interferencias
Tibulo |  | h-50 | h-15 |  | Gabii | Roma | latin/lirica-latina
Tirso de Molina |  | 1579 | 1648 |  | Madrid | Almazán | dramatica/siglo-de-oro-romanticismo
Tito Livio |  | -59 | 17 |  | Padua | Padua | latin/prosa-latina
Tiziano |  | h1490 | 1576 |  | Pieve di Cadore | Venecia | arte/gran-pintura
Tomás de Aquino | Santo Tomás; Santo Tomás de Aquino | h1225 | 1274 |  | Roccasecca, en Italia | la abadía de Fossanova | filosofia/tomas-aquino
Tomás de Zumalacárregui | Zumalacárregui | 1788 | 1835 | 46 | Ormáiztegui | Cegama | historia/isabel-ii
Tomás Luis de Victoria |  | 1548 | 1611 |  | Ávila | Madrid | musica/renacimiento-musical
Trajano |  | 53 | 117 | 63 | Itálica | Selinunte, en Cilicia | historia/roma-visigodos
Tucídides |  | h-460 | h-400 |  | Atenas | Atenas | griego/prosa-griega
Txillardegi |  | 1929 | 2012 | 82 | San Sebastián | San Sebastián | euskera/narrativa-eus
Umberto Boccioni |  | 1882 | 1916 | 33 | Regio de Calabria | Verona | arte/vanguardias-clave
Utagawa Hiroshige |  | 1797 | 1858 |  | Edo, hoy Tokio | Edo, hoy Tokio | arte/impresionismo
Vasili Kandinski | Kandinsky; Kandinski | 1866 | 1944 | 78 | Moscú | Neuilly-sur-Seine, junto a París | fundamentos/abstraccion
Vaslav Nijinsky | Nijinsky | 1889 | 1950 | 61 | Kiev | Londres | musica/danza-historia
Verrocchio |  | h1435 | 1488 |  | Florencia | Venecia | arte/escultura-renacentista
Vicent Andrés Estellés |  | 1924 | 1993 | 68 | Burjasot | Valencia | valenciano/fuster-estelles
Vicente Aleixandre |  | 1898 | 1984 | 86 | Sevilla | Madrid | lengua/generacion-27
Vicente Blasco Ibáñez | Blasco Ibáñez | 1867 | 1928 | 60 | Valencia | Menton | lengua/lit-realismo
Vicente Risco |  | 1884 | 1963 | 78 | Orense | Orense | gallego/nos-vangarda
Victor Horta |  | 1861 | 1947 | 86 | Gante | Bruselas | 
Victor Vasarely | Vasarely | 1906 | 1997 | 90 | Pécs | París | arte/arte-actual
Victoria Kent |  | 1892 | 1987 | 95 | Málaga | Nueva York | historia/reformas-republica
Vincent van Gogh | Van Gogh | 1853 | 1890 | 37 | Zundert | Auvers-sur-Oise | arte/posimpresionismo
Virgilio |  | -70 | -19 | 50 | Andes, cerca de Mantua | Bríndisi | latin/literatura-latina
Walter Gropius | Gropius | 1883 | 1969 | 86 | Berlín | Boston | arte/arquitectura-xx
Werner Heisenberg | Heisenberg | 1901 | 1976 | 74 | Wurzburgo | Múnich | fisica/fisica-moderna
Willebrord Snell | Snell; Willebrord Snel van Royen | 1580 | 1626 | 46 | Leiden | Leiden | fisica/optica-fisica
William Morris |  | 1834 | 1896 | 62 | Londres | Londres | 
William Shakespeare | Shakespeare | 1564 | 1616 |  | Stratford-upon-Avon | Stratford-upon-Avon | escenicas/raices-autores
William Van Alen |  | 1883 | 1954 | 70 | Nueva York | Nueva York | arte/arquitectura-xx
Wladimir Köppen | Köppen | 1846 | 1940 | 93 | San Petersburgo | Graz | geografia/clima
Wolfgang Amadeus Mozart | Mozart | 1756 | 1791 | 35 | Salzburgo | Viena | musica/opera-ballet
Xabier de Lizardi | Lizardi | 1896 | 1933 | 36 | Zarauz | Tolosa | euskera/literatura-eus
Zaha Hadid |  | 1950 | 2016 | 65 | Bagdad | Miami | movimientos/edificios-ciudad
Abderramán I |  | 731 | 788 | 57 | Damasco | Córdoba | historia/al-andalus
Abderramán III |  | 891 | 961 | 70 | Córdoba | Córdoba | historia/al-andalus
Alfonso VI |  | h1040 | 1109 |  |  | Toledo | historia/reinos-cristianos
Antonio de Nebrija | Nebrija | h1444 | 1522 |  | Lebrija, en Sevilla | Alcalá de Henares | historia/monarquia-hispanica
Antonio Tejero | Tejero | 1932 | 2026 | 93 | Alhaurín el Grande, en Málaga | Alzira, en Valencia | historia/democracia
Arsenio Martínez Campos | Martínez Campos | 1831 | 1900 | 68 | Segovia | Zarauz | historia/restauracion
Atahualpa |  | h1500 | 1533 |  |  | Cajamarca, en Perú | historia/austrias-mayores
Bartolomé de las Casas |  | h1484 | 1566 |  | Sevilla | Madrid | historia/austrias-mayores
Carlos Arias Navarro | Arias Navarro | 1908 | 1989 | 80 | Madrid | Madrid | historia/transicion
El cardenal Cisneros | Francisco Jiménez de Cisneros; Cisneros | h1436 | 1517 |  | Torrelaguna, en Madrid | Roa, en Burgos | historia/monarquia-hispanica
El conde de Floridablanca | José Moñino; Floridablanca | 1728 | 1808 | 80 | Murcia | Sevilla | historia/reformismo-ilustrado
El conde-duque de Olivares | Olivares; Gaspar de Guzmán | 1587 | 1645 | 58 | Roma | Toro, en Zamora | historia/austrias-menores
El duque de Lerma | Lerma | 1553 | 1625 |  | Tordesillas | Valladolid | historia/austrias-menores
El marqués de Esquilache | Esquilache; Leopoldo de Gregorio | 1699 | 1785 | 85 | Mesina, en Sicilia | Venecia | historia/reformismo-ilustrado
El marqués de la Ensenada | Ensenada; Zenón de Somodevilla | 1702 | 1781 | 79 | Hervías, en La Rioja | Medina del Campo | historia/reformismo-ilustrado
Enrique II |  | 1334 | 1379 | 45 | Sevilla | Santo Domingo de la Calzada | historia/reinos-cristianos
Enrique IV |  | 1425 | 1474 | 49 | Valladolid | Madrid | historia/reinos-cristianos
Fernando III | Fernando III el Santo | h1200 | 1252 |  |  | Sevilla | historia/reinos-cristianos
Francesc Ferrer i Guàrdia | Francisco Ferrer Guardia; Ferrer Guardia | 1859 | 1909 | 50 | Alella, en Barcelona | Barcelona | historia/alfonso-xiii
Francisco Espoz y Mina | Espoz y Mina | 1781 | 1836 | 55 | Idocin, en Navarra | Barcelona | historia/crisis-antiguo-regimen
Francisco Pizarro | Pizarro | h1478 | 1541 |  | Trujillo, en Cáceres | Lima | historia/austrias-mayores
Francisco Silvela | Silvela | 1843 | 1905 | 61 | Madrid | Madrid | historia/restauracion
Gregorio Peces-Barba | Peces-Barba | 1938 | 2012 | 74 | Madrid | Oviedo | historia/constitucion-1978
Hernán Cortés |  | h1485 | 1547 |  | Medellín, en Badajoz | Castilleja de la Cuesta, en Sevilla | historia/austrias-mayores
Jaime Milans del Bosch | Milans del Bosch | 1915 | 1997 | 82 | Madrid | Madrid | historia/democracia
Jordi Solé Tura | Solé Tura | 1930 | 2009 | 79 | Mollet del Vallès, en Barcelona | Barcelona | historia/constitucion-1978
José de San Martín | San Martín | 1778 | 1850 | 72 | Yapeyú, en la actual Argentina | Boulogne-sur-Mer, en Francia | historia/fernando-vii
José Martí |  | 1853 | 1895 | 42 | La Habana | Dos Ríos, en Cuba | historia/nacionalismos-98
José Pedro Pérez-Llorca | Pérez-Llorca | 1940 | 2019 | 78 | Cádiz | Madrid | historia/constitucion-1978
José Rizal | Rizal | 1861 | 1896 | 35 | Calamba, en Filipinas | Manila | historia/nacionalismos-98
Josep Tarradellas | Tarradellas | 1899 | 1988 | 89 | Cervelló, en Barcelona | Barcelona | historia/transicion
Juan de Padilla | Padilla | 1490 | 1521 | 30 | Toledo | Villalar | historia/austrias-mayores
Juan Martín Díez, «el Empecinado» | el Empecinado; Juan Martín Díez | 1775 | 1825 | 49 | Castrillo de Duero, en Valladolid | Roa, en Burgos | historia/crisis-antiguo-regimen
Juana I de Castilla | Juana la Loca; Juana de Castilla | 1479 | 1555 | 75 | Toledo | Tordesillas | historia/monarquia-hispanica
Manuel Pavía | general Pavía | 1827 | 1895 | 67 | Cádiz | Madrid | historia/sexenio
María Cristina de Borbón |  | 1806 | 1878 | 72 | Palermo | Sainte-Adresse, en Francia | historia/isabel-ii
María Cristina de Habsburgo |  | 1858 | 1929 | 70 | Židlochovice, en la actual Chequia | Madrid | historia/restauracion
María Pacheco |  | h1496 | 1531 |  | Granada | Oporto | historia/austrias-mayores
Mariana Pineda |  | 1804 | 1831 | 26 | Granada | Granada | historia/fernando-vii
Miguel Herrero y Rodríguez de Miñón | Herrero de Miñón | 1940 |  |  | Madrid |  | historia/constitucion-1978
Miquel Roca | Miguel Roca; Miquel Roca i Junyent | 1940 |  |  | Cauderan, en Francia |  | historia/constitucion-1978
Pascual Madoz | Madoz | 1806 | 1870 | 64 | Pamplona | Génova | historia/constituciones-desamortizacion
Pedro Rodríguez de Campomanes | Campomanes | 1723 | 1802 | 78 | Sorriba, en Asturias | Madrid | historia/reformismo-ilustrado
Pilar Primo de Rivera |  | 1907 | 1991 | 83 | Madrid | Madrid | historia/franquismo
Rafael Maroto | Maroto | 1783 | 1853 | 69 | Lorca | Valparaíso, en Chile | historia/isabel-ii
Recaredo |  |  | 601 |  |  | Toledo | historia/roma-visigodos
Simón Bolívar | Bolívar | 1783 | 1830 | 47 | Caracas | Santa Marta, en la actual Colombia | historia/fernando-vii
Torcuato Fernández-Miranda | Fernández-Miranda | 1915 | 1980 | 64 | Gijón | Londres | historia/transicion
Valeriano Weyler | Weyler | 1838 | 1930 | 92 | Palma | Madrid | historia/nacionalismos-98
Viriato |  |  | -139 |  |  |  | historia/raices
Alfred Hitchcock | Hitchcock | 1899 | 1980 | 80 | Londres | Los Ángeles | movimientos/nuevos-lenguajes
`;
// Quién gobernó y cuándo: nombre (como arriba, o suelto) | cargo | desde | hasta | nota | e, si fue en España. Una persona puede tener varias líneas.
window.GOBIERNOS = String.raw`
Isabel la Católica | reina de Castilla | 1474 | 1504 | Con Fernando, desde 1475. | e
Fernando el Católico | rey de Aragón | 1479 | 1516 | En Castilla reinó con Isabel, de 1475 a 1504, y fue regente después. | e
Carlos I | rey de España | 1516 | 1556 | Emperador, como Carlos V, desde 1519. Deja el trono a su hijo. | e
Felipe II | rey de España | 1556 | 1598 | Rey de Portugal desde 1580. | e
Felipe III | rey de España | 1598 | 1621 | Gobierna su valido, el duque de Lerma. | e
Felipe IV | rey de España | 1621 | 1665 | Gobierna su valido, el conde-duque de Olivares, hasta 1643. | e
Carlos II | rey de España | 1665 | 1700 | El último Austria. Muere sin hijos. | e
Felipe V | rey de España | 1700 | 1746 | El primer Borbón. En 1724 reinó unos meses su hijo Luis I. | e
Fernando VI | rey de España | 1746 | 1759 |  | e
Carlos III | rey de España | 1759 | 1788 | Antes, rey de Nápoles. | e
Carlos IV | rey de España | 1788 | 1808 | Con Godoy como ministro. Abdica en Bayona. | e
José Bonaparte | rey de España, puesto por Napoleón | 1808 | 1813 | En las zonas ocupadas por los franceses. | e
Fernando VII | rey de España | 1808 | 1833 | De 1808 a 1814 está preso en Francia. | e
Isabel II | reina de España | 1833 | 1868 | Hasta 1843 es menor: hay regencias. | e
Baldomero Espartero | regente | 1840 | 1843 | Durante la minoría de Isabel II. | e
Francisco Serrano y Domínguez | jefe del Gobierno provisional y regente | 1868 | 1871 | Volvió a mandar en 1874. | e
Amadeo I | rey de España | 1871 | 1873 | Lo eligen las Cortes. Renuncia. | e
Alfonso XII | rey de España | 1874 | 1885 | Vuelve a España en enero de 1875. | e
Alfonso XIII | rey de España | 1886 | 1931 | Nace rey. Gobierna desde los 16 años, en 1902; antes, su madre es la regente. | e
Miguel Primo de Rivera | dictador | 1923 | 1930 | Con Alfonso XIII como rey. | e
Niceto Alcalá-Zamora | presidente de la República | 1931 | 1936 |  | e
Manuel Azaña | presidente de la República | 1936 | 1939 | Antes, jefe del Gobierno, de 1931 a 1933 y en 1936. | e
Francisco Largo Caballero | jefe del Gobierno de la República | 1936 | 1937 | De septiembre de 1936 a mayo de 1937. | e
Juan Negrín | jefe del Gobierno de la República | 1937 | 1939 | Hasta el final de la guerra. | e
Francisco Franco | jefe del Estado | 1936 | 1975 | En toda España desde 1939. Lo nombran sus generales el 1 de octubre de 1936. | e
Juan Carlos I | rey de España | 1975 | 2014 | Abdica en su hijo. | e
Felipe VI | rey de España | 2014 |  |  | e
Adolfo Suárez | presidente del Gobierno | 1976 | 1981 | Con UCD. | e
Leopoldo Calvo-Sotelo | presidente del Gobierno | 1981 | 1982 | Con UCD. | e
Felipe González | presidente del Gobierno | 1982 | 1996 | Con el PSOE. | e
José María Aznar | presidente del Gobierno | 1996 | 2004 | Con el PP. | e
José Luis Rodríguez Zapatero | presidente del Gobierno | 2004 | 2011 | Con el PSOE. | e
Mariano Rajoy | presidente del Gobierno | 2011 | 2018 | Con el PP. Cae por una moción de censura. | e
Pedro Sánchez | presidente del Gobierno | 2018 |  | Con el PSOE. | e
Alfonso X | rey de Castilla | 1252 | 1284 |  |
Jaime I | rey de Aragón | 1213 | 1276 |  |
Boabdil | rey de Granada | 1482 | 1492 | Con interrupciones: perdió el trono de 1483 a 1487. |
Leovigildo | rey visigodo | h569 | 586 | Con capital en Toledo. |
Almanzor | gobernante de al-Ándalus en nombre del califa | 978 | 1002 | No fue califa, sino su primer ministro. |
Alejandro Magno | rey de Macedonia | -336 | -323 |  |
Pericles | el político que dirigía Atenas | h-461 | -429 | Lo elegían general casi cada año. |
Julio César | dictador en Roma | -49 | -44 | Perpetuo desde comienzos del 44 a. C. Nunca fue emperador. |
Augusto | el primer emperador de Roma | -27 | 14 |  |
Nerón | emperador de Roma | 54 | 68 |  |
Trajano | emperador de Roma | 98 | 117 |  |
Adriano | emperador de Roma | 117 | 138 |  |
Marco Aurelio | emperador de Roma | 161 | 180 |  |
Constantino | emperador de Roma | 306 | 337 | Único emperador desde el 324. |
Cleopatra | reina de Egipto | -51 | -30 |  |
Napoleón Bonaparte | emperador de los franceses | 1804 | 1815 | Con la interrupción de Elba, de 1814 a 1815. Antes, primer cónsul, desde 1799. |
`;
