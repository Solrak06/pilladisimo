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
Arquímedes |  | h-287 | -212 |  | Siracusa | Siracusa | tecnologia/hidraulica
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
Thomas Bayes |  | h1701 | 1761 |  | Londres | Tunbridge Wells | mat/bayes
Blaise Pascal | Pascal | 1623 | 1662 | 39 | Clermont-Ferrand | París | tecnologia/hidraulica
Isaac Barrow | Barrow | 1630 | 1677 |  | Londres | Londres | mat/definida
Gabriel Cramer | Cramer | 1704 | 1752 | 47 | Ginebra | Bagnols-sur-Cèze | mat/sistemas
Karl Weierstrass | Weierstrass | 1815 | 1897 | 81 | Ostenfelde | Berlín | mat/teoremas
Joseph-Louis Lagrange | Lagrange | 1736 | 1813 | 77 | Turín | París | mat/teoremas
Guillaume de L'Hôpital |  | 1661 | 1704 |  | París | París | mat/limites
Abraham de Moivre |  | 1667 | 1754 | 87 | Vitry-le-François | Londres | mat/aprox-normal
Walther Nernst | Nernst | 1864 | 1941 | 77 |  |  | quimica/pilas
Germain Hess |  | 1802 | 1850 | 48 | Ginebra | San Petersburgo | quimica/hess
Gilbert Lewis |  | 1875 | 1946 | 70 | Weymouth, en Massachusetts | Berkeley | quimica/enlace
Friedrich Hund |  | 1896 | 1997 | 101 | Karlsruhe | Gotinga | quimica/configuracion
Wolfgang Pauli |  | 1900 | 1958 | 58 | Viena | Zúrich | quimica/configuracion
Henry Le Châtelier | Le Châtelier | 1850 | 1936 | 85 | París | Miribel-les-Échelles | quimica/le-chatelier
Johannes Brønsted | Brønsted | 1879 | 1947 | 68 | Varde | Copenhague | quimica/acido-base
Thomas Martin Lowry | Lowry | 1874 | 1936 | 62 |  | Cambridge | quimica/acido-base
Johannes van der Waals | Van der Waals | 1837 | 1923 | 85 | Leiden | Ámsterdam | quimica/intermoleculares
Fritz London |  | 1900 | 1954 | 54 | Breslavia | Durham, en Carolina del Norte | quimica/intermoleculares
Vladímir Markóvnikov | Markóvnikov | 1838 | 1904 | 65 |  | Moscú | quimica/reacciones-organicas
Friedrich Wöhler |  | 1800 | 1882 | 82 | Fráncfort | Gotinga | quimica/organica
Christian Doppler | Doppler | 1803 | 1853 | 49 | Salzburgo | Venecia | fisica/interferencias
Heinrich Lenz | Lenz | 1804 | 1865 | 60 | Tartu, en la actual Estonia | Roma | fisica/induccion
Augustin-Jean Fresnel | Fresnel | 1788 | 1827 | 39 | Broglie | Ville-d'Avray | fisica/optica-fisica
Jean-Baptiste Lamarck | Lamarck | 1744 | 1829 | 85 | Bazentin | París | biologia/evolucion
Alfred Russel Wallace |  | 1823 | 1913 | 90 | Usk, en Gales | Broadstone | biologia/evolucion
Friedrich Miescher | Miescher | 1844 | 1895 | 51 | Basilea | Davos | biologia/biomoleculas
Antonie van Leeuwenhoek | Leeuwenhoek; Van Leeuwenhoek | 1632 | 1723 | 90 | Delft | Delft | biologia/microbiologia
Edward Jenner | Jenner | 1749 | 1823 | 73 | Berkeley, en Inglaterra | Berkeley, en Inglaterra | biologia/vacunas
Robert Koch | Koch | 1843 | 1910 | 66 | Clausthal | Baden-Baden | biologia/microbiologia
Hans Krebs | Krebs | 1900 | 1981 | 81 | Hildesheim | Oxford | biologia/metabolismo
Melvin Calvin |  | 1911 | 1997 | 85 | Saint Paul, en Minnesota | Berkeley, en California | biologia/fotosintesis
Erwin Chargaff | Chargaff | 1905 | 2002 | 96 | Chernivtsí, en la actual Ucrania | Nueva York | biologia/biomoleculas
Thomas Hunt Morgan |  | 1866 | 1945 | 79 | Lexington, en Kentucky | Pasadena | biologia/ligada-sexo
Matthias Schleiden | Schleiden | 1804 | 1881 | 77 | Hamburgo | Fráncfort | biologia/celula
Theodor Schwann | Schwann | 1810 | 1882 | 71 | Neuss | Colonia | biologia/celula
Rudolf Virchow | Virchow | 1821 | 1902 | 80 | Świdwin, en la actual Polonia | Berlín | biologia/celula
Karl Landsteiner | Landsteiner | 1868 | 1943 | 75 | Baden, cerca de Viena | Nueva York | biologia/herencia-especial
Andrija Mohorovičić | Mohorovičić | 1857 | 1936 | 79 | Volosko | Zagreb | geologia/capas-fluidas
Charles Richter | Richter | 1900 | 1985 | 85 | Overpeck, en Ohio | Pasadena | geologia/terremotos-volcanes
Giuseppe Mercalli | Mercalli | 1850 | 1914 | 63 | Milán | Nápoles | geologia/terremotos-volcanes
Friedrich Mohs | Mohs | 1773 | 1839 | 66 | Gernrode | Agordo | geologia/minerales-rocas
Georg Simon Ohm | Ohm | 1789 | 1854 | 65 | Erlangen | Múnich | tecnologia/electricidad
August Wöhler |  | 1819 | 1914 | 94 | Soltau | Hannover | tecnologia/dureza-choque-fatiga
Maurice Karnaugh | Karnaugh | 1924 | 2022 | 98 | Nueva York | Nueva York | tecnologia/karnaugh
Abraham Maslow | Maslow | 1908 | 1970 | 62 | Nueva York | Menlo Park | empresa/motivacion
Frederick Herzberg | Herzberg | 1923 | 2000 | 76 | Lynn, en Massachusetts | Salt Lake City | empresa/motivacion
Douglas McGregor | McGregor | 1906 | 1964 |  | Detroit |  | empresa/motivacion
Michael Porter |  | 1947 |  |  | Ann Arbor, en Míchigan |  | empresa/estrategia
Igor Ansoff | Ansoff | 1918 | 2002 | 83 | Vladivostok | San Diego | empresa/ansoff
Alexander Osterwalder | Osterwalder | 1974 |  |  | San Galo |  | empresa/modelo-negocio
Gottfried Wilhelm Leibniz | Leibniz | 1646 | 1716 | 70 | Leipzig | Hannover | filosofia/mente-cuerpo
Robert Boyle | Boyle | 1627 | 1691 | 64 | Lismore, en Irlanda | Londres | tecnologia/neumatica
Baruch Spinoza | Spinoza | 1632 | 1677 | 44 | Ámsterdam | La Haya | filosofia/mente-cuerpo
William Edwards Deming | Deming | 1900 | 1993 | 93 | Sioux City | Washington | empresa/productividad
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
Pedro Sánchez | presidente del Gobierno | 2018 |  | Con el PSOE. En funciones desde las elecciones del 29 de noviembre de 2026. | e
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
// Hitos: «¿cuándo se aprobó el divorcio?», «¿en qué año entró España en la OTAN?». Una línea por hecho: lo que tiene que decir la pregunta (grupos unidos con +, y dentro de cada uno, comienzos de palabra separados con /; con = delante, la palabra entera) | la fecha | la frase | materia/lección
window.HITOS = String.raw`
funda/nace/nacio/cre/surg/aparec/empez+=eta | 1959 | Nace durante la dictadura de Franco, de un grupo de jóvenes nacionalistas vascos. | historia/memoria
disolv/disuelv/desapar/acab/termin+=eta | 3 de mayo de 2018 | Había dejado las armas antes: anunció el fin definitivo de la violencia el 20 de octubre de 2011. | historia/memoria
dej/abandon/cese/alto+=eta | 20 de octubre de 2011 | Ese día anuncia el fin definitivo de la violencia. Se disolvió en mayo de 2018. | historia/memoria
vot/sufragio+mujer/femenin | 1 de octubre de 1931 | Las Cortes de la Segunda República lo aprueban, con Clara Campoamor al frente. Las mujeres votaron por primera vez en unas generales en noviembre de 1933. | historia/segunda-republica
sufragio+universal/masculin | 1890 | El masculino, definitivo, llega en 1890; antes lo hubo en el Sexenio, desde 1868. El de verdad universal, con las mujeres, es de 1931. | historia/segunda-republica
divorci | 1932 y 1981 | La primera ley es de la Segunda República, en 1932. Franco la quitó. La actual llega en democracia, en julio de 1981. | historia/mujeres-dictadura-democracia
abort+despenaliz/permit/abort | 1985 y 2010 | En 1985 deja de ser delito en tres casos. Desde la ley de 2010 se puede decidir dentro de un plazo, las primeras 14 semanas. | historia/mujeres-dictadura-democracia
matrimonio/bod/cas+homosexual/igualitari/=gay/mismo | 2005 | España fue de los primeros países del mundo en aprobarlo. | historia/democracia
legaliz+comunista/=pce | 9 de abril de 1977 | Fue en plena Semana Santa, dos meses antes de las primeras elecciones: el Sábado Santo rojo. | historia/transicion
fund/cre/nac+comunista/=pce | 1921 | Se unen los dos grupos que se habían separado del PSOE por seguir a la Revolución rusa. | historia/alfonso-xiii
fund/cre/nac+=psoe/socialista | 2 de mayo de 1879 | Lo funda Pablo Iglesias, en Madrid. | historia/movimiento-obrero
fund/cre/nac+=ugt | 1888 | El sindicato socialista, fundado en Barcelona. | historia/movimiento-obrero
fund/cre/nac+=cnt | 1910 | El sindicato anarquista, fundado en Barcelona. | historia/movimiento-obrero
abol/quit/elimin/prohib+pena+muerte | 1978 | La Constitución la prohíbe, salvo en las leyes militares de tiempo de guerra. De ahí desaparece en 1995. | historia/constitucion-1978
abol/prohib/acab/termin+esclavitud+cuba/puerto/peninsula/esclavitud | 1837, 1873 y 1886 | En la Península, en 1837. En Puerto Rico, en 1873. En Cuba, la última, en 1886. | historia/economia-sociedad-xix
cre/fund/empez/establec/instaur+inquisicion | 1478 | La piden los Reyes Católicos al papa. Empieza a actuar en Sevilla, en 1480. | historia/monarquia-hispanica
abol/acab/termin/desapar/elimin/suprim+inquisicion | 1834 | Las Cortes de Cádiz ya la quitaron en 1813, pero Fernando VII la devolvió. Desaparece del todo en 1834. | historia/cadiz-1812
perd/perdio/independ+cuba/filipinas/puerto | 10 de diciembre de 1898 | Se pierden con el Tratado de París, que cierra la guerra con Estados Unidos. Es el desastre del 98. | historia/nacionalismos-98
independ/perd/perdio+america/colonias/americanas | 1810-1824 | Las rebeliones empiezan en 1810 y la derrota de Ayacucho, en 1824, las cierra. Cuba y Puerto Rico siguieron siendo españolas hasta 1898. | historia/fernando-vii
descubr/lleg+america/colon | 12 de octubre de 1492 | Colón llega a una isla de las Bahamas. Había salido de Palos el 3 de agosto. | historia/monarquia-hispanica
conquist/tom/rend/cay/perd/acab+granada | 2 de enero de 1492 | Boabdil entrega la ciudad a los Reyes Católicos. Es el final de al-Ándalus. | historia/monarquia-hispanica
expuls/ech+judi | 31 de marzo de 1492 | Es la fecha del decreto de los Reyes Católicos: o se bautizaban o se iban. | historia/monarquia-hispanica
expuls/ech+morisc | 1609-1614 | Los expulsa Felipe III. Se van unas 300 000 personas, muchas de Valencia y Aragón. | historia/austrias-menores
expuls/ech+jesuita | 1767 | Los expulsa Carlos III, que los culpa del motín de Esquilache. | historia/reformismo-ilustrado
aprob/vot/firm/public/hizo/hici/refrend/promulg/entr/escrib+constitucion+=1978/actual/vigente | 6 de diciembre de 1978 | Ese día se vota en referéndum. Las Cortes la habían aprobado el 31 de octubre, y entra en vigor el 29 de diciembre. | historia/constitucion-1978
aprob/vot/firm/hizo/hici/refrend/promulg/entr/escrib+constitucion | 6 de diciembre de 1978 | Es el día del referéndum de la actual. Las anteriores: 1812, 1837, 1845, 1869, 1876 y 1931. | historia/constitucion-1978
entr/ingres/adhir/incorpor+=otan | 30 de mayo de 1982 | Con Calvo-Sotelo de presidente. En el referéndum de marzo de 1986 ganó seguir dentro. | historia/democracia
referendum/vot+=otan | 12 de marzo de 1986 | Ganó el sí a seguir dentro, con Felipe González. España había entrado en 1982. | historia/democracia
cre/fund/nac/firm/surg+=otan | 4 de abril de 1949 | Doce países firman en Washington una alianza militar frente a la Unión Soviética. | historia/espana-europa-mundo
entr/ingres/adhir/admit+=onu | 14 de diciembre de 1955 | La dictadura de Franco sale del aislamiento gracias a la Guerra Fría. | historia/espana-europa-mundo
cre/fund/nac/surg+=onu | 24 de octubre de 1945 | Nace al acabar la Segunda Guerra Mundial, para que no hubiera otra. | historia/espana-europa-mundo
entr/ingres/adhir/incorpor+=ue/=cee/europea/europa | 1 de enero de 1986 | España y Portugal entran a la vez. El tratado se había firmado el 12 de junio de 1985. | historia/espana-europa-mundo
cre/fund/nac/surg+=ue/=cee/europea | 25 de marzo de 1957 | El Tratado de Roma crea la Comunidad Económica Europea, con seis países. Se llama Unión Europea desde el Tratado de Maastricht, en vigor en 1993. | geografia/union-europea
tratado+roma | 25 de marzo de 1957 | Crea la Comunidad Económica Europea, con seis países: Francia, Alemania, Italia, Bélgica, Países Bajos y Luxemburgo. | geografia/union-europea
maastricht | 7 de febrero de 1992 | Se firma ese día y entra en vigor en noviembre de 1993. Crea la Unión Europea y prepara el euro. | geografia/union-europea
euro/=euros+entr/empez/lleg/cre/adopt/circul/usar | 1999 y 2002 | En 1999 se usa en los bancos. Las monedas y los billetes llegan el 1 de enero de 2002. | geografia/union-europea
brexit/reino+unido/sal/brexit | 31 de enero de 2020 | El Reino Unido deja la Unión Europea. Lo había votado en junio de 2016. | geografia/union-europea
estabilizacion | Julio de 1959 | El Plan de Estabilización abre la economía al exterior y acaba con la autarquía. | historia/economia-franquismo
bombard+guernica | 26 de abril de 1937 | La Legión Cóndor alemana y aviones italianos destruyen la ciudad. | historia/fases-guerra
golpe/intento+tejero/23/=1981/congreso | 23 de febrero de 1981 | Tejero entra en el Congreso con guardias civiles. El rey se pronuncia en contra y el golpe fracasa. | historia/democracia
primeras/primera+elecciones+democratic/democracia/libres | 15 de junio de 1977 | Las primeras libres desde 1936. Las gana la UCD de Adolfo Suárez. | historia/transicion
reforma+politica | 1976 | Las Cortes de Franco la aprueban en noviembre, y se vota en referéndum el 15 de diciembre. | historia/transicion
atentad+atocha/=11/madrid/trenes | 11 de marzo de 2004 | Terroristas yihadistas ponen bombas en trenes de cercanías de Madrid. Mueren 193 personas. | historia/democracia
levant/constru+muro+berlin | 13 de agosto de 1961 | Lo levanta Alemania del Este para que su gente no se fuera. Cae el 9 de noviembre de 1989. | historia/espana-europa-mundo
disolv/disuelv/desapar/cay/cayo/acab/fin/termin/hund+=urss/sovietic | Diciembre de 1991 | Deja de existir a finales de ese mes, y se queda en quince países. | historia/espana-europa-mundo
cre/fund/nac/form+=urss/sovietic | 30 de diciembre de 1922 | Nace tras la Revolución rusa de 1917 y la guerra civil que vino después. | historia/espana-europa-mundo
revolucion+rusa | 1917 | En febrero cae el zar y en octubre toman el poder los bolcheviques de Lenin. | historia/alfonso-xiii
revolucion+francesa | 1789 | Empieza ese año; la toma de la Bastilla es del 14 de julio. Se suele cerrar en 1799, con el golpe de Napoleón. | historia/crisis-antiguo-regimen
bastilla+tom/asalt/bastilla | 14 de julio de 1789 | Es el día que marca el comienzo de la Revolución francesa. | historia/crisis-antiguo-regimen
independ+estados/=eeuu/unidos | 4 de julio de 1776 | Es la fecha de la Declaración de Independencia. La guerra acaba en 1783. | historia/reformismo-ilustrado
hitler+poder/lleg/canciller/sub | 30 de enero de 1933 | Lo nombran canciller. En pocos meses se queda con todo el poder. | filosofia/arendt
bomb+atomica/hiroshima/nagasaki | 6 y 9 de agosto de 1945 | Hiroshima, el 6; Nagasaki, el 9. Japón se rinde pocos días después. | fisica/masa-energia
crac/crack/crisis+=29/=1929/bolsa | Octubre de 1929 | Se hunde la Bolsa de Nueva York y empieza la Gran Depresión. | historia/primo-de-rivera
unific/unid/unio+italia | 1861 | Ese año se proclama el Reino de Italia. Roma se incorpora en 1870. | italiano/temi
unific/unid/unio/reunific+alemania | 1871 y 1990 | En enero de 1871 nace el Imperio alemán. Tras la guerra quedó dividida, y se reunifica el 3 de octubre de 1990. | aleman/themen
fund+roma | 753 a. C. | Es la fecha de la leyenda de Rómulo y Remo. La República empieza en el 509 a. C. y el Imperio, en el 27 a. C. | latin/roma
cay/cayo/caida/acab/fin/termin+imperio/roma/romano | 476 | Ese año deponen al último emperador de Occidente, Rómulo Augústulo. El de Oriente dura hasta 1453. | latin/roma
constantinopla+cay/cayo/caida/tom/conquist/constantinopla | 29 de mayo de 1453 | La toman los turcos otomanos. Es el final del Imperio romano de Oriente. | latin/roma
cristian+oficial/legal/roma/permit | 313 y 380 | En 313, el Edicto de Milán lo permite. En 380, el de Tesalónica lo hace religión oficial del Imperio. | latin/roma
concilio+trento | 1545-1563 | La Iglesia católica responde a la Reforma de Lutero. | historia/austrias-mayores
luter/reforma+protestant/luter/tesis/=95 | 31 de octubre de 1517 | Lutero publica sus 95 tesis contra la venta de indulgencias. | historia/austrias-mayores
imprenta+aparec/nac/lleg/imprenta | Hacia 1450 | Gutenberg la pone en marcha en Maguncia con letras sueltas de metal. En China y Corea ya se imprimía antes. | diseno/historia-diseno
descubr/estructura/helice+=adn | 1953 | Watson y Crick proponen la doble hélice, con la fotografía de Rosalind Franklin. La molécula se conocía desde 1869, cuando la aisló Miescher. | biologia/genetica-molecular
penicilina/antibiotic+descubr/invent/penicilina/primer | 1928 | Alexander Fleming ve que un hongo mata las bacterias de una placa. Se usa en enfermos desde los años cuarenta. | biologia/bacterias
hombre/lleg/pis+luna | 20 de julio de 1969 | Neil Armstrong y Buzz Aldrin, de la misión Apolo 11. | generales/luna
tabla+periodica+mendele/orden/tabla | 1869 | Mendeléyev la ordena por masa atómica y deja huecos para elementos sin descubrir. Hoy va por número atómico. | quimica/tabla-periodica
relatividad+einstein/teoria/relatividad+general/especial/relatividad | 1905 y 1915 | La especial, en 1905. La general, que explica la gravedad, en 1915. | fisica/relatividad
descubr+radiactividad | 1896 | La descubre Becquerel, por casualidad. Marie y Pierre Curie encuentran el polonio y el radio en 1898. | fisica/desintegracion
descubr+electron | 1897 | Lo descubre J. J. Thomson con los rayos catódicos. | quimica/estructura-atomica
descubr+neutron | 1932 | Lo descubre James Chadwick. | quimica/estructura-atomica
descubr+nucleo | 1911 | Rutherford lo deduce al ver rebotar partículas alfa en una lámina de oro. | quimica/estructura-atomica
descubr+proton | 1919 | Lo identifica Rutherford, que le da el nombre poco después. | quimica/estructura-atomica
genoma+secuenci/complet/le/genoma | 2003 | Ese año se da por acabada la lectura del genoma humano. Los huecos que quedaban se cierran en 2022. | biologia/biotecnologia
vacuna+primera/invent/descubr/viruela | 1796 | Edward Jenner protege de la viruela con la de las vacas, y de ahí viene el nombre. | biologia/vacunas
=crispr+tecnica/cas/crispr | 2012 | Charpentier y Doudna publican cómo usarlo para cortar el ADN donde se quiera. Ganaron el Nobel en 2020. | biologia/biotecnologia
oveja/=dolly | 1996 | Dolly fue el primer mamífero clonado a partir de una célula adulta. | biologia/biotecnologia
cine/cinematograf+invent/nac/empez/primer/cre | 28 de diciembre de 1895 | Es el día de la primera sesión de pago de los hermanos Lumière, en París. | arte/cine
fotografia+invent/nac/empez/primer | 1826-1839 | Niépce hace la primera que se conserva hacia 1826. En 1839 se presenta el daguerrotipo, la primera técnica que se extendió. | arte/foto-cine-urbanismo
primer+ferrocarril/tren | 1848 | El primero de la Península une Barcelona y Mataró. En Cuba, entonces española, había otro desde 1837. | historia/industria
lleg/entr/invad/conquist+musulman/arabe | 711 | Ese año vencen al rey Rodrigo en Guadalete. En pocos años dominan casi toda la Península. | historia/al-andalus
batalla+covadonga | Hacia 722 | Se suele poner como comienzo de los reinos cristianos del norte. | historia/reinos-cristianos
conquist/tom+toledo | 1085 | La conquista Alfonso VI de León y Castilla. | historia/reinos-cristianos
navas+tolosa | 16 de julio de 1212 | Los reyes cristianos vencen a los almohades y se abre el camino del Guadalquivir. | historia/reinos-cristianos
cas/boda/matrimonio+catolicos/isabel | 1469 | Se casan en Valladolid. Isabel es reina de Castilla desde 1474 y Fernando, rey de Aragón desde 1479. | historia/monarquia-hispanica
conquist/incorpor/anex/uni+navarra | 1512 | La conquista Fernando el Católico. Se une a Castilla en 1515 y conserva sus leyes. | historia/tres-culturas-navarra
uni/incorpor/anex+portugal | 1580 | Felipe II se hace rey de Portugal, que se rebela en 1640 y vuelve a ser independiente. | historia/austrias-mayores
batalla+lepanto | 7 de octubre de 1571 | La Liga Santa, con España, Venecia y el papa, vence a la flota turca. | historia/austrias-mayores
invencible+armada/invencible+derrot/fracas/hund/invencible | 1588 | La flota que Felipe II manda contra Inglaterra fracasa. | historia/austrias-mayores
westfalia+paz/westfalia | 1648 | Pone fin a la guerra de los Treinta Años. España reconoce la independencia de las Provincias Unidas. | historia/austrias-menores
pirineos+paz/tratado/firm | 1659 | España cede a Francia el Rosellón y parte de la Cerdaña. | historia/austrias-menores
utrecht+paz/utrecht | 1713 | Reconoce a Felipe V como rey, y España pierde sus tierras de Europa, Gibraltar y Menorca. | historia/borbones
perd/perdio/pas+gibraltar | 1704 | La toma una flota inglesa y holandesa en la guerra de Sucesión. España la cede en el Tratado de Utrecht, en 1713. | historia/borbones
1714/11+septiembre/caid/cay/cayo+barcelona | 1714 | El 11 de septiembre, tras más de un año de sitio, Barcelona cae ante el ejército de Felipe V. Cataluña pierde sus instituciones con el Decreto de Nueva Planta de 1716. | historia/borbones
nueva+planta | 1707-1716 | Valencia y Aragón, en 1707; Mallorca, en 1715; Cataluña, en 1716. | historia/borbones
trafalgar | 21 de octubre de 1805 | La flota inglesa de Nelson vence a la francesa y la española. | historia/crisis-antiguo-regimen
bailen | 19 de julio de 1808 | Primera gran derrota de un ejército de Napoleón en campo abierto. | historia/crisis-antiguo-regimen
levant/dos+mayo | 2 de mayo de 1808 | Madrid se levanta contra las tropas francesas, y empieza la guerra de la Independencia. | historia/crisis-antiguo-regimen
desamortizacion+mendizabal | 1836 | Vende los bienes de las órdenes religiosas. La de Madoz, con los de los pueblos, es de 1855. | historia/constituciones-desamortizacion
desamortizacion+madoz | 1855 | Vende sobre todo tierras de los ayuntamientos. | historia/constituciones-desamortizacion
desamortizacion | 1836 y 1855 | La de Mendizábal, en 1836. La de Madoz, en 1855. | historia/constituciones-desamortizacion
guardia+civil+cre/fund/nac | 1844 | La crean los moderados para vigilar el campo y los caminos. | historia/isabel-ii
peseta+cre/nac/empez/adopt/primer | 1868 | Se usa hasta que llegan los billetes de euro, en 2002. | historia/sexenio
moyano | 1857 | Es la primera gran ley de educación, y duró más de cien años. | historia/isabel-ii
exil/march/fue/fug/abandon+alfonso+xiii | 14 de abril de 1931 | Se va el mismo día en que se proclama la República, tras las elecciones municipales del 12. | historia/segunda-republica
estatuto+catal | 1932, 1979 y 2006 | El de la República, en 1932. El de la democracia, en 1979, reformado en 2006. | historia/nacionalismos-memoria
estatuto+vasco/euskadi | 1936 y 1979 | El primero llega ya empezada la guerra. El de Gernika es de 1979. | historia/nacionalismos-memoria
estatuto+galleg/galicia | 1936 y 1981 | Se votó en junio de 1936, pero la guerra impidió aplicarlo. El vigente es de 1981. | historia/nacionalismos-memoria
estatuto+andalu | 1981 y 2007 | El referéndum de iniciativa fue el 28 de febrero de 1980. El Estatuto actual es de 2007. | historia/nacionalismos-memoria
movida+empez/fue/hubo/nac/surg/movida+madrilen/movida | Hacia 1978-1985 | Música, cine y noche de Madrid tras la dictadura, con Almodóvar y Alaska. | historia/democracia
memoria+historica/democratica+ley | 2007 y 2022 | La de Memoria Histórica, en 2007. La de Memoria Democrática, que la sustituye, en 2022. | historia/memoria
exhum/sac/desenterr+franco | 24 de octubre de 2019 | Sus restos salen del Valle de los Caídos y pasan al cementerio de Mingorrubio. | historia/memoria
olimpi/olimpiad+barcelona/=92 | Verano de 1992 | El mismo año de la Expo de Sevilla y del primer AVE. | historia/democracia
primer+=ave/velocidad | 1992 | Une Madrid y Sevilla, el año de la Expo. | geografia/transporte
provincias+divi/cre/hici/hizo | 1833 | Las traza Javier de Burgos. Hoy son 50. | geografia/territorio
comunidades/autonomias+cre/form/nac/hici/divi | 1979-1983 | Los primeros estatutos son los del País Vasco y Cataluña. Ceuta y Melilla son ciudades autónomas desde 1995. | geografia/territorio
fund/cre/nac+=rae/academia | 1713 | La funda el marqués de Villena. Su primer diccionario sale de 1726 a 1739. | lengua/variedades
primera+gramatica | 1492 | La de Antonio de Nebrija, la primera impresa de una lengua moderna de Europa. | lengua/origen-palabras
nobel+echegaray | 1904 | Fue el primer premio Nobel español. | lengua/lit-teatro-xx
nobel+cajal | 1906 | El de Medicina, por descubrir que las neuronas son células separadas. | biologia/celula
nobel+benavente | 1922 | El de Literatura. | lengua/lit-teatro-xx
nobel+jimenez/juan | 1956 | El de Literatura, pocos días antes de morir Zenobia Camprubí. | lengua/vanguardias
nobel+ochoa | 1959 | El de Medicina, por sus trabajos sobre el ARN. | biologia/expresion
nobel+neruda | 1971 | El de Literatura. | lengua/lit-actual-hispanoamerica
nobel+aleixandre | 1977 | El de Literatura, como reconocimiento a toda la generación del 27. | lengua/generacion-27
nobel+marquez | 1982 | El de Literatura. | lengua/boom
nobel+cela | 1989 | El de Literatura. | lengua/lit-posguerra
nobel+llosa | 2010 | El de Literatura. | lengua/boom
homenaje+gongora | Diciembre de 1927 | En Sevilla, a los trescientos años de su muerte. Da nombre a la generación del 27. | lengua/generacion-27
museo/=prado+prado+abr/inaugur/cre/fund | 1819 | Se abre con las colecciones de los reyes. | arte/velazquez
eiffel+constru/levant/inaugur/eiffel | 1889 | Se levanta para la Exposición Universal de París. | arte/hierro
guggenheim+constru/abr/inaugur/guggenheim+bilbao/guggenheim | 1997 | El de Bilbao, de Frank Gehry. El de Nueva York, de Wright, es de 1959. | arte/arquitectura-xx
sixtina+pint/miguel/sixtina+angel/sixtina | 1508-1512 y 1536-1541 | Primero la bóveda; el Juicio Final, en la pared del altar, después. | arte/gran-pintura
primera+exposicion+impresionist | 1874 | En París, en el estudio del fotógrafo Nadar. De un cuadro de Monet sale el nombre. | arte/impresionismo
calculo+invent/descubr/infinitesimal | Finales del siglo XVII | Newton y Leibniz lo inventan cada uno por su lado. | mat/derivadas
reichstag+incend/quem/ardi | 27 de febrero de 1933 | Hitler, canciller desde hacía un mes, lo usa de excusa para quitar derechos y perseguir a los comunistas. | filosofia/arendt
revolucion+industrial | Desde 1760, más o menos | Empieza en Inglaterra, con la máquina de vapor y el textil. A España llega ya en el siglo XIX, sobre todo a Cataluña y al País Vasco. | historia/industria
telefono+invent/patent/cre/primer | 1876 | Es el año de la patente de Alexander Graham Bell. Antonio Meucci tenía aparatos parecidos desde antes. | tecnologia/electricidad
institucion/=ile+libre/=ile+fund/cre/nac/ense | 1876 | La fundan Giner de los Ríos y otros profesores apartados de la universidad. Duró hasta la Guerra Civil. | historia/restauracion
falange+fund/cre/nac | 29 de octubre de 1933 | La funda José Antonio Primo de Rivera, en Madrid. En 1937 Franco la une a los carlistas en un partido único. | historia/bienio-frente-popular
abdic+juan/carlos+=i/carlos | 2 de junio de 2014 | Ese día anuncia que deja la corona. Felipe VI es rey desde el 19 de junio. | historia/democracia
abdic+=v/quinto/carlos | 1556 | Carlos I deja España e Indias a su hijo Felipe II. El Imperio pasa a su hermano Fernando. | historia/austrias-mayores
form/nac/apareci/origin/cre+tierra | Hace unos 4600 millones de años | Se forma a la vez que el resto del sistema solar, de la misma nube de gas y polvo. | geologia/eras
form/nac/apareci/origin+sistema+solar | Hace unos 4600 millones de años | Sale de una nube de gas y polvo que se encoge por su propia gravedad. | generales/universo-tierra
form/nac/apareci/origin/empez/cre+universo/=bang | Hace unos 13 800 millones de años | Es la edad que sale al medir la radiación de fondo y cómo se alejan las galaxias. | fisica/cosmologia
form/nac/apareci/origin/empez+vida/seres | Hace más de 3500 millones de años | Las primeras células eran parecidas a las bacterias. | generales/evolucion-salud
apareci/surg/nac+sapiens/humano/hombre | Hace unos 300 000 años | Los fósiles más antiguos de *Homo sapiens* están en África, en Jebel Irhoud (Marruecos). | generales/evolucion-salud
descubr+oxigeno | Hacia 1774 | Lo aíslan por separado Scheele y Priestley. Lavoisier explica su papel en la combustión y le pone nombre. | quimica/redox
origen+especies+darwin/especies | 1859 | Es el libro en el que Darwin explica la selección natural. | biologia/evolucion
bosson/boson+higgs | 4 de julio de 2012 | Lo anuncia el CERN, con el acelerador LHC. Peter Higgs y otros lo habían propuesto en 1964. | fisica/particulas
ondas+gravitacionales | 14 de septiembre de 2015 | Los detectores LIGO las captan por primera vez. Se anunció en febrero de 2016. Einstein las había previsto en 1916. | fisica/relatividad
chernobil/chernobyl | 26 de abril de 1986 | Revienta un reactor en Ucrania, entonces parte de la Unión Soviética. | fisica/fisica-nuclear
fukushima | 11 de marzo de 2011 | Un terremoto y un tsunami dejan sin refrigeración los reactores. | fisica/fisica-nuclear
constitucion+=1812/=pepa/cadiz | 19 de marzo de 1812 | Es el día de San José: por eso la llaman la Pepa. | historia/cadiz-1812
constitucion+=1931/republica | 9 de diciembre de 1931 | Es la de la Segunda República. | historia/segunda-republica
constitucion+=1876/canovas/restauracion | 30 de junio de 1876 | Es la de la Restauración. Estuvo en uso 47 años, hasta el golpe de Primo de Rivera, en 1923. | historia/restauracion
constitucion+=1869/sexenio | 6 de junio de 1869 | Es la del Sexenio, la primera democrática. | historia/sexenio
semana+tragica | 26 de julio a 2 de agosto de 1909 | Barcelona protesta contra el envío de reservistas a Marruecos. | historia/alfonso-xiii
annual | Julio de 1921 | Los rifeños de Abd el-Krim derrotan al ejército español. Mueren unos 10 000 soldados. | historia/alfonso-xiii
pactos+moncloa | 25 de octubre de 1977 | Gobierno, partidos y sindicatos acuerdan cómo frenar la crisis económica. | historia/transicion
`;
// Año a año: lo más importante de la Historia de España, en frases que se entienden solas («¿qué pasó en 1640?»). año | qué pasó | leccion de Historia
window.ANALES = String.raw`
218 | En el año 218 a. C. los romanos desembarcan en Ampurias, durante la guerra contra Cartago: empieza la conquista de Hispania. | roma-visigodos
409 | Suevos, vándalos y alanos entran en la Península. El poder romano se deshace. | roma-visigodos
476 | Cae el último emperador romano de Occidente. En la Península mandan ya los pueblos germánicos. | roma-visigodos
589 | En el III Concilio de Toledo, el rey visigodo Recaredo hace oficial el catolicismo. | roma-visigodos
711 | Un ejército musulmán cruza el Estrecho y vence al rey visigodo Rodrigo en Guadalete. Es el fin del reino visigodo. | al-andalus
718 | Pelayo se pone al frente de los astures, según la tradición. La batalla de Covadonga suele fecharse en 722. | reinos-cristianos
722 | Pelayo vence en Covadonga, según la fecha más aceptada. Nace el reino de Asturias. | reinos-cristianos
756 | Abderramán I toma Córdoba y crea un emirato independiente de Bagdad. | al-andalus
778 | Los vascones atacan la retaguardia de Carlomagno en Roncesvalles. | reinos-cristianos
929 | Abderramán III se proclama califa en Córdoba. | al-andalus
1002 | Muere Almanzor, y con él se acaba la fuerza del califato. | al-andalus
1031 | Desaparece el califato de Córdoba y al-Ándalus se parte en reinos de taifas. | al-andalus
1035 | Muere Sancho III el Mayor de Navarra y sus hijos se reparten sus tierras: Castilla y Aragón pasan a ser reinos. | reinos-cristianos
1085 | Alfonso VI de León y Castilla toma Toledo. | reinos-cristianos
1086 | Los almorávides, llegados del norte de África, vencen a Alfonso VI en Sagrajas. | al-andalus
1094 | El Cid conquista Valencia. | reinos-cristianos
1118 | Alfonso I el Batallador, rey de Aragón, toma Zaragoza. | reinos-cristianos
1137 | Se acuerda la boda de Petronila de Aragón con Ramón Berenguer IV, conde de Barcelona. De ahí nace la Corona de Aragón. | reinos-cristianos
1147 | Los almohades empiezan a adueñarse de al-Ándalus. Lisboa pasa a manos de Portugal. | al-andalus
1157 | Muere Alfonso VII, y Castilla y León se separan hasta 1230. | reinos-cristianos
1188 | Alfonso IX reúne las Cortes de León, las primeras en las que consta que participan las ciudades. | reinos-cristianos
1195 | Los almohades derrotan a Alfonso VIII de Castilla en Alarcos. | al-andalus
1212 | Los reyes cristianos vencen a los almohades en las Navas de Tolosa y se abre el camino del Guadalquivir. | reinos-cristianos
1229 | Jaime I de Aragón conquista Mallorca. | reinos-cristianos
1230 | Fernando III une para siempre Castilla y León. | reinos-cristianos
1236 | Fernando III toma Córdoba. | reinos-cristianos
1238 | Jaime I entra en Valencia. En Granada nace el reino nazarí, el último de al-Ándalus. | al-andalus
1248 | Fernando III toma Sevilla. | reinos-cristianos
1340 | Alfonso XI de Castilla vence a los benimerines en la batalla del Salado. Ya no habrá más invasiones desde África. | reinos-cristianos
1348 | La Peste Negra llega a la Península. Mueren tantas personas que faltan brazos para el campo. | reinos-cristianos
1369 | Enrique de Trastámara mata a su hermanastro Pedro I y se queda con el trono de Castilla. Empieza la dinastía Trastámara. | reinos-cristianos
1391 | Se asaltan juderías en muchas ciudades. Hay miles de muertos y de bautismos forzados. | tres-culturas-navarra
1412 | Compromiso de Caspe: Fernando de Antequera, un Trastámara, es elegido rey de Aragón. | reinos-cristianos
1462 | Empieza la guerra civil catalana, con campesinos de remensa levantados contra sus señores. | reinos-cristianos
1469 | Isabel de Castilla y Fernando de Aragón se casan en Valladolid. | monarquia-hispanica
1474 | Isabel se proclama reina de Castilla. Tendrá que ganar una guerra contra los partidarios de Juana la Beltraneja. | monarquia-hispanica
1478 | El papa autoriza la Inquisición en Castilla, a petición de los Reyes Católicos. | monarquia-hispanica
1479 | Fernando hereda Aragón: las dos coronas quedan unidas por el matrimonio. En Alcáçovas, Portugal reconoce a Isabel como reina. | monarquia-hispanica
1486 | La Sentencia Arbitral de Guadalupe acaba con los malos usos que sufrían los campesinos de remensa. | monarquia-hispanica
1492 | Los Reyes Católicos toman Granada el 2 de enero y en marzo expulsan a los judíos. Colón llega a América el 12 de octubre. Nebrija publica su *Gramática castellana*. | monarquia-hispanica
1494 | Castilla y Portugal se reparten el Atlántico en el Tratado de Tordesillas. | austrias-mayores
1504 | Muere Isabel la Católica. Hereda Castilla su hija Juana. | monarquia-hispanica
1512 | Fernando el Católico conquista Navarra. | monarquia-hispanica
1516 | Muere Fernando el Católico y hereda todos los reinos su nieto Carlos I. | austrias-mayores
1519 | Carlos I es elegido emperador. Hernán Cortés empieza la conquista de México, y Magallanes sale para dar la vuelta al mundo. | austrias-mayores
1520 | Las ciudades de Castilla se levantan contra Carlos I: es la guerra de las Comunidades. En Valencia siguen las Germanías. | austrias-mayores
1521 | Los comuneros son derrotados en Villalar el 23 de abril. Cortés toma Tenochtitlan. | austrias-mayores
1522 | Elcano termina en Sanlúcar la primera vuelta al mundo. | austrias-mayores
1525 | Las tropas de Carlos I vencen en Pavía y capturan al rey de Francia. | austrias-mayores
1532 | Pizarro captura al inca Atahualpa en Cajamarca. | austrias-mayores
1542 | Las Leyes Nuevas prohíben hacer esclavos a los indígenas y limitan las encomiendas. | austrias-mayores
1545 | Se descubre la plata de Potosí. Empieza el Concilio de Trento. | austrias-mayores
1547 | Carlos I vence a los príncipes protestantes en Mühlberg. | austrias-mayores
1556 | Carlos I deja el trono. Felipe II hereda los reinos hispánicos, Italia, Flandes y América; el Imperio pasa a su tío Fernando. | austrias-mayores
1557 | Felipe II vence a Francia en San Quintín. Ese mismo año, la Hacienda suspende pagos. | austrias-mayores
1561 | Felipe II fija la corte en Madrid. | austrias-mayores
1568 | Se rebelan Flandes y los moriscos de las Alpujarras. | austrias-mayores
1571 | La Liga Santa vence a la flota turca en Lepanto. | austrias-mayores
1580 | Felipe II hereda Portugal y su imperio. | austrias-mayores
1588 | Fracasa la Armada enviada contra Inglaterra. | austrias-mayores
1598 | Muere Felipe II. Empieza Felipe III, el primer Austria menor. | austrias-menores
1609 | Felipe III ordena expulsar a los moriscos y firma con las Provincias Unidas la Tregua de los Doce Años. | austrias-menores
1621 | Empieza el reinado de Felipe IV, con el conde-duque de Olivares. Se acaba la tregua en Flandes. | austrias-menores
1640 | Se rebelan Cataluña y Portugal contra la política de Olivares. | austrias-menores
1643 | Cae Olivares, y los tercios son derrotados en Rocroi. | austrias-menores
1648 | La Paz de Westfalia cierra la guerra de los Treinta Años. España reconoce la independencia de las Provincias Unidas. | austrias-menores
1659 | Paz de los Pirineos: España cede a Francia el Rosellón y parte de la Cerdaña. | austrias-menores
1665 | Muere Felipe IV y hereda Carlos II, con tres años. | austrias-menores
1668 | España reconoce la independencia de Portugal. | austrias-menores
1700 | Muere sin hijos Carlos II, el último Austria. Deja el trono a Felipe de Anjou, nieto de Luis XIV. | borbones
1701 | Felipe V llega a España y empieza la Guerra de Sucesión contra los partidarios del archiduque Carlos. | borbones
1704 | Una flota inglesa y holandesa toma Gibraltar. | borbones
1707 | Felipe V gana en Almansa y quita sus fueros a Valencia y a Aragón. | borbones
1713 | Paz de Utrecht: Europa reconoce a Felipe V, y España pierde sus tierras europeas, Gibraltar y Menorca. | borbones
1714 | El 11 de septiembre, tras más de un año de sitio, Barcelona cae ante el ejército de Felipe V. | borbones
1716 | El Decreto de Nueva Planta de Cataluña suprime sus instituciones. | borbones
1733 | Felipe V firma con Francia el primer Pacto de Familia. | borbones
1746 | Muere Felipe V y empieza el reinado de Fernando VI. | reformismo-ilustrado
1749 | Ensenada ordena el Catastro para repartir mejor los impuestos. También manda la prisión general de los gitanos, la Gran Redada. | reformismo-ilustrado
1759 | Carlos III, que era rey de Nápoles, hereda el trono de España. | reformismo-ilustrado
1766 | Motín de Esquilache: Madrid protesta por el precio del pan y por las normas sobre capas y sombreros. | reformismo-ilustrado
1767 | Carlos III expulsa a los jesuitas. | reformismo-ilustrado
1778 | Se abre el comercio con América a muchos puertos españoles. Se acaba el monopolio de Cádiz. | reformismo-ilustrado
1783 | Paz de Versalles: España recupera Menorca y Florida tras ayudar a las colonias inglesas de América. | reformismo-ilustrado
1788 | Muere Carlos III y empieza Carlos IV. | reformismo-ilustrado
1789 | Estalla la Revolución francesa. Floridablanca cierra la frontera a sus ideas. | crisis-antiguo-regimen
1793 | España entra en guerra contra la Francia que ha guillotinado a Luis XVI. | crisis-antiguo-regimen
1795 | Paz de Basilea con Francia. Jovellanos publica su *Informe sobre la Ley Agraria*. | reformismo-ilustrado
1805 | La flota española y francesa pierde en Trafalgar contra la de Nelson. | crisis-antiguo-regimen
1807 | Godoy firma en Fontainebleau que las tropas de Napoleón crucen España hacia Portugal. | crisis-antiguo-regimen
1808 | En marzo, el motín de Aranjuez derriba a Godoy y Carlos IV deja el trono a Fernando VII. El 2 de mayo se levanta Madrid. En Bayona, los dos reyes entregan la corona a Napoleón, que nombra a su hermano José. En julio, victoria en Bailén. | crisis-antiguo-regimen
1810 | Se reúnen las Cortes en la Isla de León, cerca de Cádiz. En México, el Grito de Dolores empieza la independencia. | cadiz-1812
1812 | El 19 de marzo se aprueba la Constitución de Cádiz, la Pepa. | cadiz-1812
1813 | Wellington vence en Vitoria. Napoleón devuelve la corona a Fernando VII con el Tratado de Valençay. | crisis-antiguo-regimen
1814 | Fernando VII vuelve, anula la Constitución y persigue a los liberales. | fernando-vii
1820 | Riego se pronuncia en Las Cabezas de San Juan y el rey jura la Constitución. Empieza el Trienio Liberal. | fernando-vii
1823 | Los Cien Mil Hijos de San Luis, un ejército francés, devuelven a Fernando VII el poder absoluto. | fernando-vii
1824 | La derrota de Ayacucho acaba con el dominio español en la América continental. | fernando-vii
1830 | Fernando VII publica la Pragmática Sanción, para que pueda reinar una mujer. Nace Isabel. | fernando-vii
1833 | Muere Fernando VII. María Cristina es regente de Isabel II y empieza la primera guerra carlista. Javier de Burgos divide España en provincias. | isabel-ii
1834 | María Cristina concede el Estatuto Real. Hay una epidemia de cólera. | isabel-ii
1835 | Mendizábal llega al Gobierno y cierra conventos. | constituciones-desamortizacion
1836 | Mendizábal desamortiza los bienes del clero. El motín de La Granja obliga a volver a la Constitución de 1812. | constituciones-desamortizacion
1837 | Se aprueba una Constitución progresista. | constituciones-desamortizacion
1839 | Espartero y Maroto firman el Convenio de Vergara: acaba en el norte la primera guerra carlista. | isabel-ii
1840 | María Cristina se marcha, y Espartero toma el poder. Será regente desde 1841. | isabel-ii
1842 | Espartero bombardea Barcelona para acabar con una revuelta. | isabel-ii
1843 | Cae Espartero. Las Cortes declaran mayor de edad a Isabel II, con 13 años. | isabel-ii
1844 | Narváez llega al Gobierno y empieza la Década Moderada. Se crea la Guardia Civil. | isabel-ii
1845 | Se aprueba la Constitución moderada y se reforman los impuestos. | constituciones-desamortizacion
1848 | Se abre el ferrocarril de Barcelona a Mataró, el primero de la Península. | industria
1851 | España firma un Concordato con la Iglesia, que acepta las tierras ya vendidas a cambio de que el Estado la mantenga. | isabel-ii
1854 | O'Donnell se pronuncia en Vicálvaro. Vuelve Espartero: empieza el Bienio Progresista. | isabel-ii
1855 | Desamortización de Madoz y Ley de Ferrocarriles. En Barcelona se hace la primera huelga general. | economia-sociedad-xix
1856 | O'Donnell acaba con el Bienio Progresista, y Narváez vuelve al Gobierno. | isabel-ii
1857 | Ley Moyano, que organiza la enseñanza durante más de un siglo. Se hace el primer censo moderno: 15,5 millones de habitantes. | isabel-ii
1859 | La Unión Liberal de O'Donnell lleva al país a la guerra de África, contra Marruecos. | isabel-ii
1866 | Progresistas y demócratas acuerdan en Ostende echar a Isabel II. Quiebran bancos y ferrocarriles. | sexenio
1868 | En septiembre, la Gloriosa destrona a Isabel II. En octubre empieza en Cuba la guerra de los Diez Años y nace la peseta. | sexenio
1869 | Se aprueba la primera Constitución democrática. | sexenio
1870 | Las Cortes eligen rey a Amadeo de Saboya. En diciembre disparan a Prim, que muere a los tres días. | sexenio
1871 | Amadeo I llega a España y jura la Constitución. | sexenio
1872 | Empieza la última guerra carlista. | sexenio
1873 | Amadeo renuncia y el 11 de febrero se proclama la Primera República. En verano, la revuelta de los cantones. | sexenio
1874 | En enero, el general Pavía disuelve las Cortes. En diciembre, Martínez Campos se pronuncia en Sagunto y vuelve la monarquía. | sexenio
1875 | Alfonso XII entra en España y Cánovas empieza a montar la Restauración. | restauracion
1876 | Se aprueba la Constitución de la Restauración. Acaba la última guerra carlista y se suprimen los fueros vascos. | restauracion
1878 | La Paz de Zanjón cierra la guerra de los Diez Años en Cuba. Una ley electoral vuelve al voto censitario. | restauracion
1879 | Pablo Iglesias funda el PSOE. | movimiento-obrero
1881 | Sagasta forma su primer Gobierno con el rey Alfonso XII: arranca el turno. | restauracion
1885 | Muere Alfonso XII. Cánovas y Sagasta acuerdan en El Pardo sostener la regencia de María Cristina. | restauracion
1886 | Nace Alfonso XIII, ya rey. Se acaba del todo la esclavitud en Cuba. | restauracion
1887 | La Ley de Asociaciones permite los sindicatos. | movimiento-obrero
1888 | Se funda la UGT. Barcelona celebra su primera Exposición Universal. | movimiento-obrero
1890 | Vuelve el sufragio universal masculino. Se celebra el primer Primero de Mayo. | restauracion
1892 | Las Bases de Manresa piden autonomía para Cataluña. | nacionalismos-98
1895 | Empieza en Cuba la guerra definitiva, con José Martí. Sabino Arana funda el PNV. | nacionalismos-98
1897 | Un anarquista asesina a Cánovas. España concede la autonomía a Cuba, tarde. | nacionalismos-98
1898 | Explota el *Maine* en La Habana y Estados Unidos entra en guerra. España pierde Cuba, Puerto Rico y Filipinas con el Tratado de París. | nacionalismos-98
1901 | Se funda la Lliga Regionalista. | nacionalismos-98
1902 | Alfonso XIII empieza a reinar, con 16 años. | alfonso-xiii
1906 | La conferencia de Algeciras reparte Marruecos entre Francia y España. Un anarquista atenta contra Alfonso XIII el día de su boda. | alfonso-xiii
1907 | Empieza el Gobierno largo de Maura. En Cataluña arrasa la coalición Solidaritat Catalana. | alfonso-xiii
1909 | Barcelona se levanta en julio contra el envío de reservistas a Marruecos: es la Semana Trágica. | alfonso-xiii
1910 | Nace la CNT. Las mujeres pueden matricularse en la universidad sin pedir permiso. | movimiento-obrero
1912 | Un anarquista asesina a Canalejas. España y Francia acuerdan el protectorado de Marruecos. | alfonso-xiii
1914 | España se queda neutral en la Primera Guerra Mundial. Nace la Mancomunitat de Catalunya. | alfonso-xiii
1917 | Triple crisis: militares en las Juntas de Defensa, políticos en la Asamblea de Parlamentarios y obreros en la huelga general de agosto. | alfonso-xiii
1918 | La gripe de 1918 mata a unas 200 000 personas en España. | poblacion-ciudades-xix
1919 | La huelga de La Canadiense, en Barcelona, consigue la jornada de ocho horas. | movimiento-obrero
1921 | Matan al presidente Dato en marzo. En julio, desastre de Annual en Marruecos. Nace el PCE. | alfonso-xiii
1923 | El 13 de septiembre, Primo de Rivera da un golpe de Estado que el rey acepta. | primo-de-rivera
1925 | España y Francia desembarcan en Alhucemas. El Directorio Militar da paso al Directorio Civil. | primo-de-rivera
1927 | Varios poetas jóvenes homenajean a Góngora en Sevilla: de ahí el nombre de la generación del 27. Nace la FAI, anarquista. | primo-de-rivera
1929 | Se celebran la Exposición Iberoamericana de Sevilla y la Internacional de Barcelona. En octubre cae la bolsa de Nueva York. | primo-de-rivera
1930 | Dimite Primo de Rivera. En agosto, la oposición pacta en San Sebastián traer la República. | primo-de-rivera
1931 | Los republicanos ganan en las ciudades el 12 de abril, y el 14 se proclama la Segunda República. En octubre las Cortes aprueban el voto de las mujeres, y en diciembre, la Constitución. | segunda-republica
1932 | Fracasa el golpe de Sanjurjo. Se aprueban la Reforma Agraria, el Estatuto de Cataluña y el divorcio. | reformas-republica
1933 | Matanza de Casas Viejas en enero. En noviembre ganan las derechas, en las primeras generales en que votan las mujeres. | bienio-frente-popular
1934 | En octubre, revolución en Asturias y proclamación del Estado catalán. El ejército acaba con las dos. | bienio-frente-popular
1936 | En febrero gana el Frente Popular. El 17 y el 18 de julio, una parte del ejército se subleva y empieza la guerra. El 1 de octubre, Franco es jefe del Estado en su zona. | bienio-frente-popular
1937 | La Legión Cóndor bombardea Gernika en abril. Franco une a falangistas y carlistas en un partido único. En octubre ha caído todo el norte. | fases-guerra
1938 | De julio a noviembre, batalla del Ebro. Franco aprueba el Fuero del Trabajo. | fases-guerra
1939 | En enero cae Barcelona. El 1 de abril, Franco da por terminada la guerra. | fases-guerra
1940 | Franco se reúne con Hitler en Hendaya. Una ley persigue a la masonería y al comunismo. | franquismo
1941 | La División Azul sale a luchar junto a Alemania contra la Unión Soviética. | franquismo
1942 | La Ley de Cortes crea un parlamento sin partidos ni elecciones libres. | franquismo
1945 | Acaba la guerra mundial, y el régimen intenta parecer menos fascista: aprueba el Fuero de los Españoles. | franquismo
1946 | La ONU condena el régimen y pide retirar los embajadores de Madrid. | franquismo
1947 | La Ley de Sucesión declara España un reino en el que Franco manda de por vida. | franquismo
1951 | Barcelona deja de usar el tranvía en protesta por la subida del billete. | oposicion-franquismo
1952 | Se acaban las cartillas de racionamiento. | economia-franquismo
1953 | Franco firma el Concordato con el Vaticano y los pactos con Estados Unidos, que instala bases militares. | franquismo
1955 | España entra en la ONU. | franquismo
1956 | Primeras protestas grandes de estudiantes. Marruecos se hace independiente. | oposicion-franquismo
1957 | Los tecnócratas entran en el Gobierno. Seis países firman el Tratado de Roma, origen de la Unión Europea. | economia-franquismo
1958 | La Ley de Principios del Movimiento repite las ideas del régimen. La de Convenios Colectivos permite negociar salarios. | franquismo
1959 | El Plan de Estabilización acaba con la autarquía. Nace ETA. | economia-franquismo
1962 | Huelgas en Asturias. La oposición se reúne en Múnich, y España pide entrar en la Comunidad Económica Europea. | oposicion-franquismo
1963 | Fusilan al comunista Julián Grimau. Se crea el Tribunal de Orden Público. | oposicion-franquismo
1964 | Arranca el primer Plan de Desarrollo. El régimen celebra sus «25 años de paz». | economia-franquismo
1966 | La Ley de Prensa de Fraga quita la censura previa, pero mantiene las sanciones. Se vota la Ley Orgánica del Estado. | franquismo
1967 | Entra en vigor la Ley Orgánica del Estado. | franquismo
1968 | Guinea Ecuatorial se hace independiente. ETA comete sus primeros asesinatos. | oposicion-franquismo
1969 | Franco nombra sucesor a Juan Carlos de Borbón. Salta el escándalo Matesa. | franquismo
1970 | Proceso de Burgos contra miembros de ETA. La Ley General de Educación hace obligatoria la escuela hasta los 14 años. | oposicion-franquismo
1973 | ETA asesina a Carrero Blanco en diciembre. Empieza la crisis del petróleo. | oposicion-franquismo
1974 | Ejecutan a Salvador Puig Antich. El PCE y otros grupos forman la Junta Democrática. | oposicion-franquismo
1975 | En septiembre, últimos fusilamientos del régimen. En noviembre, la Marcha Verde entra en el Sáhara, y el día 20 muere Franco. El 22, Juan Carlos I es rey. | transicion
1976 | El rey nombra presidente a Suárez en julio. En diciembre se aprueba en referéndum la Ley para la Reforma Política. | transicion
1977 | Asesinan a los abogados laboralistas de Atocha. Se legaliza el PCE. El 15 de junio, primeras elecciones libres desde 1936. En octubre, Pactos de la Moncloa y Ley de Amnistía. | transicion
1978 | El 6 de diciembre se aprueba en referéndum la Constitución. | constitucion-1978
1979 | Primeras elecciones municipales de la democracia. Se votan los estatutos de Cataluña y del País Vasco. | constitucion-1978
1980 | Primeras elecciones autonómicas, en el País Vasco y Cataluña. | constitucion-1978
1981 | Dimite Suárez. El 23 de febrero, Tejero asalta el Congreso y el golpe fracasa. Se aprueba el divorcio. | transicion
1982 | España entra en la OTAN. En octubre, el PSOE de Felipe González gana con mayoría absoluta. | democracia
1985 | España firma su entrada en la Comunidad Económica Europea. Se permite el aborto en tres supuestos. | espana-europa-mundo
1986 | El 1 de enero, España entra en la Comunidad Económica Europea. En marzo, un referéndum decide seguir en la OTAN. | espana-europa-mundo
1988 | El 14 de diciembre, una huelga general para el país. | democracia
1992 | Expo de Sevilla y Juegos Olímpicos de Barcelona. Se firma el Tratado de Maastricht, que crea la Unión Europea. | democracia
1996 | El PP de José María Aznar gana las elecciones. | democracia
1997 | ETA asesina a Miguel Ángel Blanco, y millones de personas salen a la calle. | memoria
2002 | El 1 de enero empiezan a usarse los billetes y las monedas de euro. | espana-europa-mundo
2003 | El Gobierno apoya la guerra de Irak, con grandes manifestaciones en contra. | democracia
2004 | El 11 de marzo, un atentado yihadista en trenes de Madrid deja 193 víctimas mortales. Tres días después gana el PSOE de Zapatero. Se aprueba la ley contra la violencia de género. | democracia
2005 | Se aprueba el matrimonio entre personas del mismo sexo. | mujeres-dictadura-democracia
2006 | Entra en vigor el nuevo Estatut de Cataluña. | nacionalismos-memoria
2007 | Se aprueban la Ley de Igualdad y la Ley de Memoria Histórica. | mujeres-dictadura-democracia
2008 | Estalla la burbuja inmobiliaria y empieza una crisis larga, con mucho paro. | retos-actuales
2010 | El Tribunal Constitucional recorta el Estatut de Cataluña. El Gobierno aplica recortes por la crisis. | nacionalismos-memoria
2011 | El 15 de mayo empieza el 15-M. En octubre, ETA anuncia el fin de la violencia. En noviembre gana el PP de Rajoy. | democracia
2012 | Reforma laboral, rescate a la banca y dos huelgas generales. | retos-actuales
2014 | Juan Carlos I abdica en junio, y empieza el reinado de Felipe VI. | democracia
2015 | Podemos y Ciudadanos entran con fuerza en el Congreso: se acaba el reparto entre dos grandes partidos. | democracia
2017 | El 1 de octubre se vota en Cataluña en un referéndum que el Tribunal Constitucional había suspendido. A final de mes, el Senado autoriza el artículo 155. | nacionalismos-memoria
2018 | ETA se disuelve en mayo. En junio, una moción de censura lleva al Gobierno a Pedro Sánchez. | democracia
2019 | Sacan los restos de Franco del Valle de los Caídos. Hay dos elecciones generales, y Vox entra en el Congreso. | memoria
2020 | Primer Gobierno de coalición desde la República. En marzo, estado de alarma por la covid. | democracia
2021 | Se aprueba la ley que regula la eutanasia. | retos-actuales
2022 | Se aprueba la Ley de Memoria Democrática. | memoria
2024 | Se reforma el artículo 49 de la Constitución, sobre la discapacidad. Se aprueba la ley de amnistía por el *procés*. | nacionalismos-memoria
2026 | Se reforma el artículo 69 de la Constitución, para que Formentera elija su propio senador. En noviembre, el PP gana las elecciones generales. | democracia
`;
