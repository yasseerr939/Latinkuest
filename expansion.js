/* LatinKuest: materiales originales y fragmentos clásicos de dominio público. */
const LEXICON = `
Naturaleza|arbor, arboris f.|árbol
Naturaleza|folium, folii n.|hoja
Naturaleza|radix, radicis f.|raíz
Naturaleza|ramus, rami m.|rama
Naturaleza|flos, floris m.|flor
Naturaleza|herba, herbae f.|hierba
Naturaleza|gramen, graminis n.|césped
Naturaleza|semen, seminis n.|semilla
Naturaleza|frumentum, frumenti n.|trigo
Naturaleza|messis, messis f.|cosecha
Naturaleza|vitis, vitis f.|vid
Naturaleza|oliva, olivae f.|aceituna
Naturaleza|pirus, piri f.|peral
Naturaleza|malum, mali n.|manzana
Naturaleza|nux, nucis f.|nuez
Naturaleza|hortus, horti m.|jardín
Naturaleza|nemus, nemoris n.|arboleda
Naturaleza|campus, campi m.|llanura
Naturaleza|pratum, prati n.|prado
Naturaleza|vallis, vallis f.|valle
Naturaleza|collis, collis m.|colina
Naturaleza|rupes, rupis f.|roca
Naturaleza|saxum, saxi n.|peñasco
Naturaleza|lapis, lapidis m.|piedra
Naturaleza|arena, arenae f.|arena
Naturaleza|pulvis, pulveris m.|polvo
Naturaleza|lutum, luti n.|barro
Naturaleza|solum, soli n.|suelo
Naturaleza|fons, fontis m.|fuente
Naturaleza|rivus, rivi m.|arroyo
Naturaleza|lacus, lacus m.|lago
Naturaleza|palus, paludis f.|pantano
Naturaleza|litus, litoris n.|costa
Naturaleza|insula, insulae f.|isla
Naturaleza|ora, orae f.|orilla
Naturaleza|unda, undae f.|ola
Naturaleza|aer, aeris m.|aire
Naturaleza|ventus, venti m.|viento
Naturaleza|nubes, nubis f.|nube
Naturaleza|imber, imbris m.|lluvia
Naturaleza|pluvia, pluviae f.|lluvia
Naturaleza|nix, nivis f.|nieve
Naturaleza|glacies, glaciei f.|hielo
Naturaleza|gelu, gelus n.|helada
Naturaleza|caelum, caeli n.|cielo
Naturaleza|sol, solis m.|sol
Naturaleza|luna, lunae f.|luna
Naturaleza|stella, stellae f.|estrella
Naturaleza|lux, lucis f.|luz
Naturaleza|umbra, umbrae f.|sombra
Naturaleza|nebula, nebulae f.|niebla
Naturaleza|ignis, ignis m.|fuego
Naturaleza|fumus, fumi m.|humo
Naturaleza|cinis, cineris m.|ceniza
Tiempo|annus, anni m.|año
Tiempo|mensis, mensis m.|mes
Tiempo|hora, horae f.|hora
Tiempo|nox, noctis f.|noche
Tiempo|aurora, aurorae f.|amanecer
Tiempo|vesper, vesperi m.|tarde
Tiempo|meridies, meridiei m.|mediodía
Tiempo|ver, veris n.|primavera
Tiempo|aestas, aestatis f.|verano
Tiempo|autumnus, autumni m.|otoño
Tiempo|hiems, hiemis f.|invierno
Tiempo|aetas, aetatis f.|edad
Tiempo|saeculum, saeculi n.|siglo
Tiempo|initium, initii n.|principio
Tiempo|finis, finis m.|fin
Tiempo|mora, morae f.|demora
Tiempo|intervallum, intervalli n.|intervalo
Ciudad|oppidum, oppidi n.|población fortificada
Ciudad|vicus, vici m.|barrio
Ciudad|forum, fori n.|plaza pública
Ciudad|platea, plateae f.|calle ancha
Ciudad|pons, pontis m.|puente
Ciudad|murus, muri m.|muro
Ciudad|turris, turris f.|torre
Ciudad|aedificium, aedificii n.|edificio
Ciudad|aedes, aedis f.|edificio
Ciudad|tectum, tecti n.|techo
Ciudad|paries, parietis m.|pared
Ciudad|fenestra, fenestrae f.|ventana
Ciudad|ianua, ianuae f.|puerta
Ciudad|atrium, atrii n.|atrio
Ciudad|cubiculum, cubiculi n.|habitación
Ciudad|taberna, tabernae f.|tienda
Ciudad|officina, officinae f.|taller
Ciudad|bibliotheca, bibliothecae f.|biblioteca
Ciudad|schola, scholae f.|escuela
Ciudad|portus, portus m.|puerto
Ciudad|mercatus, mercatus m.|mercado
Ciudad|moenia, moenium n. pl.|murallas
Ciudad|columna, columnae f.|columna
Ciudad|gradus, gradus m.|escalón
Ciudad|scalae, scalarum f. pl.|escalera
Ciudad|limen, liminis n.|umbral
Objetos|mensa, mensae f.|mesa
Objetos|sella, sellae f.|silla
Objetos|lectus, lecti m.|lecho
Objetos|arca, arcae f.|cofre
Objetos|cista, cistae f.|cesta
Objetos|urna, urnae f.|urna
Objetos|vas, vasis n.|recipiente
Objetos|poculum, poculi n.|vaso
Objetos|ampulla, ampullae f.|frasco
Objetos|lucerna, lucernae f.|lámpara
Objetos|candela, candelae f.|vela
Objetos|funis, funis m.|cuerda
Objetos|clavis, clavis f.|llave
Objetos|malleus, mallei m.|martillo
Objetos|instrumentum, instrumenti n.|instrumento
Objetos|ferrum, ferri n.|hierro
Objetos|aurum, auri n.|oro
Objetos|argentum, argenti n.|plata
Objetos|aes, aeris n.|bronce
Objetos|lignum, ligni n.|madera
Objetos|lana, lanae f.|lana
Objetos|linum, lini n.|lino
Objetos|vestis, vestis f.|vestido
Objetos|tunica, tunicae f.|túnica
Objetos|calceus, calcei m.|zapato
Objetos|saccus, sacci m.|saco
Objetos|charta, chartae f.|papel
Objetos|tabula, tabulae f.|tablilla
Objetos|stilus, stili m.|estilete
Objetos|cera, cerae f.|cera
Objetos|calamus, calami m.|caña de escribir
Alimentos|panis, panis m.|pan
Alimentos|cibus, cibi m.|alimento
Alimentos|lac, lactis n.|leche
Alimentos|caseus, casei m.|queso
Alimentos|mel, mellis n.|miel
Alimentos|sal, salis m.|sal
Alimentos|oleum, olei n.|aceite
Alimentos|ovum, ovi n.|huevo
Alimentos|pomum, pomi n.|fruta
Alimentos|faba, fabae f.|haba
Alimentos|lens, lentis f.|lenteja
Alimentos|farina, farinae f.|harina
Alimentos|prandium, prandii n.|almuerzo
Alimentos|cena, cenae f.|cena
Personas|homo, hominis m.|ser humano
Personas|vir, viri m.|varón
Personas|femina, feminae f.|mujer
Personas|pater, patris m.|padre
Personas|mater, matris f.|madre
Personas|frater, fratris m.|hermano
Personas|soror, sororis f.|hermana
Personas|filius, filii m.|hijo
Personas|filia, filiae f.|hija
Personas|avus, avi m.|abuelo
Personas|avia, aviae f.|abuela
Personas|familia, familiae f.|familia
Personas|iuvenis, iuvenis m./f.|joven
Personas|senex, senis m.|anciano
Personas|infans, infantis m./f.|infante
Personas|discipulus, discipuli m.|alumno
Personas|magister, magistri m.|maestro
Personas|doctor, doctoris m.|docente
Personas|lector, lectoris m.|lector
Personas|scriptor, scriptoris m.|escritor
Personas|agricola, agricolae m.|agricultor
Personas|faber, fabri m.|artesano
Personas|mercator, mercatoris m.|comerciante
Personas|nauta, nautae m.|marinero
Personas|medicus, medici m.|médico
Personas|viator, viatoris m.|viajero
Personas|hospes, hospitis m./f.|huésped
Personas|vicinus, vicini m.|vecino
Personas|socius, socii m.|compañero
Personas|iudex, iudicis m.|juez
Personas|senator, senatoris m.|senador
Personas|dux, ducis m./f.|guía
Personas|populus, populi m.|pueblo
Personas|turba, turbae f.|multitud
Cuerpo|caput, capitis n.|cabeza
Cuerpo|oculus, oculi m.|ojo
Cuerpo|auris, auris f.|oreja
Cuerpo|nasus, nasi m.|nariz
Cuerpo|os, oris n.|boca
Cuerpo|dens, dentis m.|diente
Cuerpo|lingua, linguae f.|lengua
Cuerpo|collum, colli n.|cuello
Cuerpo|umerus, umeri m.|hombro
Cuerpo|bracchium, bracchii n.|brazo
Cuerpo|digitus, digiti m.|dedo
Cuerpo|pes, pedis m.|pie
Cuerpo|genu, genus n.|rodilla
Cuerpo|cor, cordis n.|corazón
Cuerpo|corpus, corporis n.|cuerpo
Cuerpo|cutis, cutis f.|piel
Cuerpo|sanguis, sanguinis m.|sangre
Cuerpo|os, ossis n.|hueso
Cuerpo|vox, vocis f.|voz
Cuerpo|vultus, vultus m.|rostro
Cuerpo|salus, salutis f.|salud
Cuerpo|somnus, somni m.|sueño
Animales|equus, equi m.|caballo
Animales|asinus, asini m.|asno
Animales|ovis, ovis f.|oveja
Animales|capra, caprae f.|cabra
Animales|bos, bovis m./f.|buey / vaca
Animales|canis, canis m./f.|perro
Animales|avis, avis f.|ave
Animales|piscis, piscis m.|pez
Animales|apis, apis f.|abeja
Animales|formica, formicae f.|hormiga
Animales|columba, columbae f.|paloma
Animales|hirundo, hirundinis f.|golondrina
Animales|aquila, aquilae f.|águila
Animales|mus, muris m.|ratón
Animales|lepus, leporis m.|liebre
Animales|cervus, cervi m.|ciervo
Animales|lupus, lupi m.|lobo
Animales|vulpes, vulpis f.|zorro
Animales|leo, leonis m.|león
Ideas|mens, mentis f.|mente
Ideas|animus, animi m.|ánimo
Ideas|memoria, memoriae f.|memoria
Ideas|ratio, rationis f.|razón
Ideas|scientia, scientiae f.|conocimiento
Ideas|doctrina, doctrinae f.|enseñanza
Ideas|disciplina, disciplinae f.|disciplina
Ideas|studium, studii n.|estudio
Ideas|cura, curae f.|cuidado
Ideas|labor, laboris m.|trabajo
Ideas|opus, operis n.|obra
Ideas|officium, officii n.|deber
Ideas|virtus, virtutis f.|virtud
Ideas|iustitia, iustitiae f.|justicia
Ideas|veritas, veritatis f.|verdad
Ideas|libertas, libertatis f.|libertad
Ideas|amicitia, amicitiae f.|amistad
Ideas|fides, fidei f.|confianza
Ideas|spes, spei f.|esperanza
Ideas|gaudium, gaudii n.|alegría
Ideas|timor, timoris m.|temor
Ideas|dolor, doloris m.|dolor
Ideas|patientia, patientiae f.|paciencia
Ideas|constantia, constantiae f.|constancia
Ideas|prudentia, prudentiae f.|prudencia
Ideas|fortitudo, fortitudinis f.|fortaleza
Ideas|temperantia, temperantiae f.|moderación
Ideas|honor, honoris m.|honor
Ideas|gloria, gloriae f.|gloria
Ideas|fama, famae f.|reputación
Ideas|error, erroris m.|error
Ideas|causa, causae f.|causa
Ideas|exemplum, exempli n.|ejemplo
Ideas|argumentum, argumenti n.|argumento
Ideas|quaestio, quaestionis f.|pregunta
Ideas|responsum, responsi n.|respuesta
Ideas|sententia, sententiae f.|opinión
Ideas|sermo, sermonis m.|conversación
Ideas|oratio, orationis f.|discurso
Ideas|littera, litterae f.|letra
Ideas|pagina, paginae f.|página
Ideas|versus, versus m.|verso
Ideas|historia, historiae f.|historia
Ideas|narratio, narrationis f.|relato
Ideas|numerus, numeri m.|número
Ideas|modus, modi m.|modo
Ideas|forma, formae f.|forma
Ideas|genus, generis n.|género
Ideas|species, speciei f.|aspecto
Ideas|ordo, ordinis m.|orden
Ideas|pars, partis f.|parte
Ideas|totum, toti n.|conjunto
Ideas|materia, materiae f.|materia
Ideas|natura, naturae f.|naturaleza
Ideas|vis, vis f.|fuerza
Ideas|potestas, potestatis f.|poder
Ideas|ius, iuris n.|derecho
Ideas|mos, moris m.|costumbre
Ideas|pactum, pacti n.|acuerdo
Ideas|pretium, pretii n.|precio
Ideas|pecunia, pecuniae f.|dinero
Ideas|merces, mercedis f.|salario
Ideas|donum, doni n.|regalo
Ideas|auxilium, auxilii n.|ayuda
Ideas|utilitas, utilitatis f.|utilidad
Ideas|commodum, commodi n.|ventaja
Ideas|difficultas, difficultatis f.|dificultad
Ideas|facultas, facultatis f.|capacidad
Adjetivos|altus, -a, -um|alto / profundo
Adjetivos|humilis, -e|bajo / humilde
Adjetivos|brevis, -e|breve
Adjetivos|latus, -a, -um|ancho
Adjetivos|angustus, -a, -um|estrecho
Adjetivos|gravis, -e|pesado / grave
Adjetivos|levis, -e|ligero
Adjetivos|fortis, -e|valiente / fuerte
Adjetivos|debilis, -e|débil
Adjetivos|facilis, -e|fácil
Adjetivos|difficilis, -e|difícil
Adjetivos|utilis, -e|útil
Adjetivos|necessarius, -a, -um|necesario
Adjetivos|aptus, -a, -um|adecuado
Adjetivos|certus, -a, -um|seguro / cierto
Adjetivos|dubius, -a, -um|dudoso
Adjetivos|verus, -a, -um|verdadero
Adjetivos|falsus, -a, -um|falso
Adjetivos|iustus, -a, -um|justo
Adjetivos|honestus, -a, -um|honrado
Adjetivos|sapiens, sapientis|sabio
Adjetivos|prudens, prudentis|prudente
Adjetivos|doctus, -a, -um|instruido
Adjetivos|peritus, -a, -um|experimentado
Adjetivos|diligens, diligentis|diligente
Adjetivos|laetus, -a, -um|contento
Adjetivos|tristis, -e|triste
Adjetivos|quietus, -a, -um|tranquilo
Adjetivos|liber, libera, liberum|libre
Adjetivos|plenus, -a, -um|lleno
Adjetivos|vacuus, -a, -um|vacío
Adjetivos|totus, -a, -um|entero
Adjetivos|solus, -a, -um|solo
Adjetivos|unus, -a, -um|uno
Adjetivos|duo, duae, duo|dos
Adjetivos|tres, tria|tres
Adjetivos|primus, -a, -um|primero
Adjetivos|secundus, -a, -um|segundo
Adjetivos|tertius, -a, -um|tercero
Adjetivos|ultimus, -a, -um|último
Adjetivos|proximus, -a, -um|más cercano
Adjetivos|antiquus, -a, -um|antiguo
Adjetivos|vetus, veteris|viejo
Adjetivos|recens, recentis|reciente
Adjetivos|clarus, -a, -um|claro / ilustre
Adjetivos|obscurus, -a, -um|oscuro
Adjetivos|albus, -a, -um|blanco
Adjetivos|niger, nigra, nigrum|negro
Adjetivos|ruber, rubra, rubrum|rojo
Adjetivos|viridis, -e|verde
Adjetivos|aureus, -a, -um|dorado
Adjetivos|calidus, -a, -um|caliente
Adjetivos|frigidus, -a, -um|frío
Adjetivos|siccus, -a, -um|seco
Adjetivos|umidus, -a, -um|húmedo
Adjetivos|durus, -a, -um|duro
Adjetivos|mollis, -e|suave
Adjetivos|lentus, -a, -um|lento
Adjetivos|celer, celeris, celere|rápido
Adjetivos|laevus, -a, -um|izquierdo
Adjetivos|dexter, dextra, dextrum|derecho
Adjetivos|communis, -e|común
Adjetivos|proprius, -a, -um|propio
Adjetivos|similis, -e|semejante
Adjetivos|dissimilis, -e|diferente
Adjetivos|diversus, -a, -um|distinto
Adjetivos|aequus, -a, -um|igual / justo
Adjetivos|integer, integra, integrum|íntegro
Adjetivos|pauci, -ae, -a|pocos
Verbos|amo, amare|amar
Verbos|laudo, laudare|alabar
Verbos|hortor, hortari|exhortar
Verbos|curro, currere|correr
Verbos|ambulo, ambulare|caminar
Verbos|festino, festinare|apresurarse
Verbos|propero, properare|darse prisa
Verbos|venio, venire|venir
Verbos|advenio, advenire|llegar
Verbos|redeo, redire|regresar
Verbos|abeo, abire|marcharse
Verbos|intro, intrare|entrar
Verbos|exeo, exire|salir
Verbos|ascendo, ascendere|subir
Verbos|descendo, descendere|bajar
Verbos|transeo, transire|atravesar
Verbos|sequor, sequi|seguir
Verbos|maneo, manere|quedarse
Verbos|sto, stare|estar de pie
Verbos|sedeo, sedere|sentarse
Verbos|iaceo, iacere|yacer
Verbos|surgo, surgere|levantarse
Verbos|dormio, dormire|dormir
Verbos|vigilo, vigilare|estar despierto
Verbos|habito, habitare|habitar
Verbos|vivo, vivere|vivir
Verbos|nascor, nasci|nacer
Verbos|cresco, crescere|crecer
Verbos|floreo, florere|florecer
Verbos|colo, colere|cultivar
Verbos|sero, serere|sembrar
Verbos|meto, metere|segar
Verbos|colligo, colligere|recoger
Verbos|servo, servare|conservar
Verbos|custodio, custodire|custodiar
Verbos|aedifico, aedificare|construir
Verbos|facio, facere|hacer
Verbos|efficio, efficere|realizar
Verbos|paro, parare|preparar
Verbos|aperio, aperire|abrir
Verbos|claudo, claudere|cerrar
Verbos|pono, ponere|poner
Verbos|tollo, tollere|levantar / retirar
Verbos|fero, ferre|llevar
Verbos|porto, portare|transportar
Verbos|mitto, mittere|enviar
Verbos|accipio, accipere|recibir
Verbos|recipio, recipere|recobrar
Verbos|do, dare|dar
Verbos|reddo, reddere|devolver
Verbos|emo, emere|comprar
Verbos|vendo, vendere|vender
Verbos|solvo, solvere|soltar / pagar
Verbos|numero, numerare|contar
Verbos|metior, metiri|medir
Verbos|divido, dividere|dividir
Verbos|iungo, iungere|unir
Verbos|separo, separare|separar
Verbos|muto, mutare|cambiar
Verbos|moveo, movere|mover
Verbos|teneo, tenere|sostener
Verbos|capio, capere|tomar
Verbos|relinquo, relinquere|dejar atrás
Verbos|invenio, invenire|encontrar
Verbos|quaero, quaerere|buscar
Verbos|perdo, perdere|perder
Verbos|reperio, reperire|hallar
Verbos|lego, legere|leer
Verbos|scribo, scribere|escribir
Verbos|disco, discere|aprender
Verbos|doceo, docere|enseñar
Verbos|intellego, intellegere|comprender
Verbos|scio, scire|saber
Verbos|nescio, nescire|ignorar
Verbos|cognosco, cognoscere|conocer
Verbos|memini, meminisse|recordar
Verbos|obliviscor, oblivisci|olvidar
Verbos|recordor, recordari|acordarse
Verbos|cogito, cogitare|pensar
Verbos|puto, putare|opinar
Verbos|existimo, existimare|estimar
Verbos|iudico, iudicare|juzgar
Verbos|delibero, deliberare|deliberar
Verbos|statuo, statuere|establecer
Verbos|constituo, constituere|decidir
Verbos|incipio, incipere|comenzar
Verbos|finio, finire|terminar
Verbos|perficio, perficere|completar
Verbos|conor, conari|intentar
Verbos|studeo, studere|dedicarse a
Verbos|laboro, laborare|trabajar
Verbos|exerceo, exercere|ejercitar
Verbos|disputo, disputare|debatir
Verbos|dico, dicere|decir
Verbos|loquor, loqui|hablar
Verbos|narro, narrare|narrar
Verbos|rogo, rogare|preguntar / pedir
Verbos|interrogo, interrogare|preguntar
Verbos|respondeo, respondere|responder
Verbos|moneo, monere|advertir
Verbos|ostendo, ostendere|mostrar
Verbos|demonstro, demonstrare|demostrar
Verbos|explico, explicare|explicar
Verbos|audio, audire|oír
Verbos|sentio, sentire|sentir
Verbos|video, videre|ver
Verbos|specto, spectare|observar
Verbos|aspicio, aspicere|mirar
Verbos|tango, tangere|tocar
Verbos|rideo, ridere|reír
Verbos|gaudeo, gaudere|alegrarse
Verbos|timeo, timere|temer
Verbos|spero, sperare|esperar
Verbos|desidero, desiderare|desear
Verbos|volo, velle|querer
Verbos|nolo, nolle|no querer
Verbos|malo, malle|preferir
Verbos|possum, posse|poder
Verbos|debeo, debere|deber
Verbos|licet, licere|estar permitido
Verbos|oportet, oportere|ser conveniente
Verbos|prosum, prodesse|beneficiar
Verbos|iuvo, iuvare|ayudar
Verbos|adiuvo, adiuvare|auxiliar
Verbos|consulo, consulere|consultar
Verbos|peto, petere|solicitar / dirigirse a
Verbos|exspecto, exspectare|esperar
Verbos|promitto, promittere|prometer
Verbos|credo, credere|creer
Verbos|confido, confidere|confiar
Verbos|obtempero, obtemperare|obedecer
Verbos|pareo, parere|obedecer
Verbos|caveo, cavere|precaverse
Verbos|vito, vitare|evitar
Verbos|curo, curare|cuidar
Verbos|sano, sanare|curar
Verbos|voco, vocare|llamar
Verbos|appello, appellare|llamar / denominar
Verbos|saluto, salutare|saludar
Verbos|taceo, tacere|callar
Verbos|ceno, cenare|cenar
Verbos|edo, edere|comer
Verbos|bibo, bibere|beber
Verbos|coquo, coquere|cocinar
Verbos|lavo, lavare|lavar
Palabras funcionales|ego|yo
Palabras funcionales|tu|tú
Palabras funcionales|nos|nosotros
Palabras funcionales|vos|vosotros
Palabras funcionales|se|se / a sí mismo
Palabras funcionales|is, ea, id|él / ella / ello
Palabras funcionales|hic, haec, hoc|este
Palabras funcionales|ille, illa, illud|aquel
Palabras funcionales|iste, ista, istud|ese
Palabras funcionales|ipse, ipsa, ipsum|mismo
Palabras funcionales|idem, eadem, idem|el mismo
Palabras funcionales|qui, quae, quod|que / el cual
Palabras funcionales|quis, quid|quién / qué
Palabras funcionales|aliquis, aliquid|alguien / algo
Palabras funcionales|quisquam|alguien (contextos no afirmativos)
Palabras funcionales|quidam, quaedam, quoddam|cierto / un determinado
Palabras funcionales|nemo|nadie
Palabras funcionales|nihil|nada
Palabras funcionales|quisque|cada uno
Palabras funcionales|uter, utra, utrum|cuál de dos
Palabras funcionales|neuter, neutra, neutrum|ninguno de los dos
Palabras funcionales|alter, altera, alterum|el otro de dos
Palabras funcionales|alius, alia, aliud|otro
Palabras funcionales|meus, -a, -um|mío
Palabras funcionales|tuus, -a, -um|tuyo
Palabras funcionales|noster, nostra, nostrum|nuestro
Palabras funcionales|vester, vestra, vestrum|vuestro
Palabras funcionales|suus, -a, -um|suyo (reflexivo)
Palabras funcionales|ab|desde / por (agente)
Palabras funcionales|a|desde / por (agente)
Palabras funcionales|de|desde / acerca de
Palabras funcionales|e|fuera de / desde
Palabras funcionales|apud|junto a / en casa de
Palabras funcionales|contra|contra
Palabras funcionales|propter|a causa de
Palabras funcionales|ob|a causa de
Palabras funcionales|trans|al otro lado de
Palabras funcionales|ultra|más allá de
Palabras funcionales|citra|de este lado de
Palabras funcionales|circum|alrededor de
Palabras funcionales|iuxta|al lado de
Palabras funcionales|praeter|excepto / junto a
Palabras funcionales|versus|hacia (pospuesto)
Palabras funcionales|pro|delante de / en favor de
Palabras funcionales|prae|delante de / en comparación con
Palabras funcionales|sub|debajo de
Palabras funcionales|super|encima de / acerca de
Palabras funcionales|at|pero
Palabras funcionales|ac|y
Palabras funcionales|atque|y
Palabras funcionales|aut|o
Palabras funcionales|vel|o / incluso
Palabras funcionales|neque|y no / ni
Palabras funcionales|nec|ni
Palabras funcionales|nam|pues
Palabras funcionales|itaque|así pues
Palabras funcionales|ergo|por tanto
Palabras funcionales|si|si
Palabras funcionales|nisi|si no / a menos que
Palabras funcionales|quamquam|aunque
Palabras funcionales|quamvis|aunque
Palabras funcionales|dum|mientras / hasta que
Palabras funcionales|donec|hasta que
Palabras funcionales|postquam|después de que
Palabras funcionales|antequam|antes de que
Palabras funcionales|quoniam|puesto que
Palabras funcionales|quod|porque / lo cual
Palabras funcionales|ut|como / para que / que
Palabras funcionales|ne|para que no / que no
Palabras funcionales|an|o (interrogativo)
Palabras funcionales|num|acaso (espera no)
Palabras funcionales|nonne|acaso no (espera sí)
Palabras funcionales|quomodo|cómo
Palabras funcionales|quando|cuándo
Palabras funcionales|unde|de dónde
Palabras funcionales|qua|por dónde
Palabras funcionales|quantus, -a, -um|cuán grande
Palabras funcionales|quot|cuántos
Palabras funcionales|tot|tantos
Palabras funcionales|tam|tan
Palabras funcionales|ita|así
Palabras funcionales|sic|así
Palabras funcionales|tunc|entonces
Palabras funcionales|nunc|ahora
Palabras funcionales|mox|pronto
Palabras funcionales|statim|inmediatamente
Palabras funcionales|deinde|después
Palabras funcionales|denique|finalmente
Palabras funcionales|primum|primeramente
Palabras funcionales|iterum|de nuevo
Palabras funcionales|adhuc|hasta ahora / todavía
Palabras funcionales|nondum|todavía no
Palabras funcionales|diu|durante mucho tiempo
Palabras funcionales|paulisper|por un poco de tiempo
Palabras funcionales|cotidie|cada día
Palabras funcionales|interdum|a veces
Palabras funcionales|raro|raramente
Palabras funcionales|olim|en otro tiempo
Palabras funcionales|hodiernus, -a, -um|de hoy
Palabras funcionales|procul|lejos
Palabras funcionales|longe|lejos
Palabras funcionales|domi|en casa
Palabras funcionales|foris|fuera
Palabras funcionales|intus|dentro
Palabras funcionales|huc|hacia aquí
Palabras funcionales|illuc|hacia allí
Palabras funcionales|inde|de allí
Palabras funcionales|hinc|de aquí
Palabras funcionales|ubique|en todas partes
Palabras funcionales|nusquam|en ninguna parte
Palabras funcionales|alibi|en otro lugar
Palabras funcionales|multum|mucho
Palabras funcionales|parum|poco
Palabras funcionales|satis|bastante
Palabras funcionales|nimis|demasiado
Palabras funcionales|fere|casi / generalmente
Palabras funcionales|valde|mucho / intensamente
Palabras funcionales|paene|casi
Palabras funcionales|etiam|también / incluso
Palabras funcionales|quoque|también
Palabras funcionales|tamen|sin embargo
Palabras funcionales|tantum|solamente
Palabras funcionales|solum|solo / solamente
Palabras funcionales|fortasse|quizá
Palabras funcionales|certe|ciertamente
Palabras funcionales|recte|correctamente
Palabras funcionales|male|mal
Palabras funcionales|facile|fácilmente
Palabras funcionales|diligenter|diligentemente
Palabras funcionales|paulatim|poco a poco
Palabras funcionales|simul|al mismo tiempo
Palabras funcionales|una|juntamente
Objetos|acus, acus f.|aguja
Naturaleza|alnus, alni f.|aliso
Naturaleza|abies, abietis f.|abeto
Naturaleza|fagus, fagi f.|haya
Naturaleza|quercus, quercus f.|roble
Naturaleza|pinus, pinus f.|pino
Naturaleza|salix, salicis f.|sauce
Naturaleza|populus, populi f.|álamo
Naturaleza|ulmus, ulmi f.|olmo
Naturaleza|ficus, ficus f.|higuera
Naturaleza|morus, mori f.|morera
Naturaleza|palma, palmae f.|palmera
Naturaleza|hedera, hederae f.|hiedra
Naturaleza|lilium, lilii n.|lirio
Naturaleza|viola, violae f.|violeta
Naturaleza|spina, spinae f.|espina
Naturaleza|spica, spicae f.|espiga
Naturaleza|culmus, culmi m.|tallo
Naturaleza|cortex, corticis m.|corteza
Naturaleza|truncus, trunci m.|tronco
Naturaleza|caulis, caulis m.|tallo
Naturaleza|caespes, caespitis m.|terrón de césped
Naturaleza|pascuum, pascui n.|pastizal
Naturaleza|saltus, saltus m.|bosque / desfiladero
Naturaleza|spelunca, speluncae f.|cueva
Naturaleza|specus, specus m.|caverna
Naturaleza|antrum, antri n.|gruta
Naturaleza|monticulus, monticuli m.|colina pequeña
Naturaleza|promunturium, promunturii n.|promontorio
Naturaleza|sinus, sinus m.|bahía / pliegue
Naturaleza|alveus, alvei m.|cauce
Naturaleza|gurges, gurgitis m.|remolino
Naturaleza|unda, undae f.|ola
Naturaleza|fluctus, fluctus m.|ola / oleaje
Naturaleza|torrens, torrentis m.|torrente
Naturaleza|stillicidium, stillicidii n.|goteo
Naturaleza|ros, roris m.|rocío
Naturaleza|pruina, pruinae f.|escarcha
Naturaleza|grando, grandinis f.|granizo
Naturaleza|procella, procellae f.|tempestad
Naturaleza|tempestas, tempestatis f.|tiempo atmosférico / tormenta
Naturaleza|tonitrus, tonitrus m.|trueno
Naturaleza|fulgur, fulguris n.|relámpago
Naturaleza|fulmen, fulminis n.|rayo
Naturaleza|aura, aurae f.|brisa
Naturaleza|sidus, sideris n.|astro
Naturaleza|orbis, orbis m.|círculo / mundo
Naturaleza|mundus, mundi m.|mundo
Naturaleza|crepusculum, crepusculi n.|crepúsculo
Naturaleza|tenebrae, tenebrarum f. pl.|tinieblas
Naturaleza|calor, caloris m.|calor
Naturaleza|frigus, frigoris n.|frío
Naturaleza|sitis, sitis f.|sed
Naturaleza|fames, famis f.|hambre
Naturaleza|siccitas, siccitatis f.|sequedad
Naturaleza|umor, umoris m.|humedad
Naturaleza|odor, odoris m.|olor
Naturaleza|color, coloris m.|color
Naturaleza|sonus, soni m.|sonido
Naturaleza|ruina, ruinae f.|derrumbe
Ciudad|urbs, urbis f.|ciudad
Ciudad|civitas, civitatis f.|ciudadanía / comunidad política
Ciudad|municipium, municipii n.|municipio
Ciudad|colonia, coloniae f.|colonia
Ciudad|provincia, provinciae f.|provincia
Ciudad|regio, regionis f.|región
Ciudad|fines, finium m. pl.|territorio / fronteras
Ciudad|terminus, termini m.|límite
Ciudad|via, viae f.|camino
Ciudad|semita, semitae f.|senda
Ciudad|callis, callis m.|sendero
Ciudad|trivium, trivii n.|cruce de tres caminos
Ciudad|currus, currus m.|carro
Ciudad|plaustrum, plaustri n.|carreta
Ciudad|rota, rotae f.|rueda
Ciudad|navis, navis f.|nave
Ciudad|velum, veli n.|vela (de barco)
Ciudad|remus, remi m.|remo
Ciudad|ancora, ancorae f.|ancla
Ciudad|puppis, puppis f.|popa
Ciudad|prora, prorae f.|proa
Ciudad|gubernaculum, gubernaculi n.|timón
Ciudad|cursus, cursus m.|curso / trayecto
Ciudad|vestibulum, vestibuli n.|entrada
Ciudad|aula, aulae f.|sala / patio
Ciudad|camera, camerae f.|bóveda
Ciudad|trabs, trabis f.|viga
Ciudad|tegula, tegulae f.|teja
Ciudad|later, lateris m.|ladrillo
Ciudad|caementum, caementi n.|piedra de construcción
Ciudad|marmor, marmoris n.|mármol
Ciudad|pavimentum, pavimenti n.|pavimento
Ciudad|canalis, canalis m.|canal
Ciudad|aquaeductus, aquaeductus m.|acueducto
Ciudad|horreum, horrei n.|granero
Ciudad|stabulum, stabuli n.|establo
Objetos|crater, crateris m.|vasija grande
Objetos|patina, patinae f.|plato
Objetos|catinus, catini m.|cuenco
Objetos|lagena, lagenae f.|botella
Objetos|amphora, amphorae f.|ánfora
Objetos|sporta, sportae f.|cesta
Objetos|corbis, corbis m./f.|cesto
Objetos|rete, retis n.|red
Objetos|hamus, hami m.|gancho
Objetos|fibula, fibulae f.|broche
Objetos|acus, acus f.|aguja
Objetos|filum, fili n.|hilo
Objetos|textum, texti n.|tejido
Objetos|pallium, pallii n.|manto
Objetos|cingulum, cinguli n.|cinturón
Objetos|solea, soleae f.|sandalia
Objetos|anulus, anuli m.|anillo
Objetos|gemma, gemmae f.|piedra preciosa
Objetos|sigillum, sigilli n.|sello
Objetos|speculum, speculi n.|espejo
Objetos|pecten, pectinis m.|peine
Objetos|spongia, spongiae f.|esponja
Objetos|pannus, panni m.|paño
Objetos|pulvinar, pulvinaris n.|cojín
Objetos|vestimentum, vestimenti n.|prenda
Objetos|libellus, libelli m.|librito
Objetos|volumen, voluminis n.|rollo / volumen
Objetos|codex, codicis m.|libro manuscrito
Objetos|atramentum, atramenti n.|tinta
Objetos|pergamena, pergamenae f.|pergamino
Objetos|cera, cerae f.|cera
Objetos|plumbum, plumbi n.|plomo
Objetos|stannum, stanni n.|estaño
Objetos|vitrum, vitri n.|vidrio
Objetos|testa, testae f.|tiesto
Objetos|materies, materiei f.|material / madera
Objetos|dolium, dolii n.|tinaja
Objetos|capsa, capsae f.|caja
Objetos|loculus, loculi m.|cajita
Objetos|libra, librae f.|balanza
Objetos|pondus, ponderis n.|peso
Objetos|mensura, mensurae f.|medida
Objetos|regula, regulae f.|regla
Ideas|propositum, propositi n.|propósito
Ideas|intentio, intentionis f.|intención
Ideas|voluntas, voluntatis f.|voluntad
Ideas|arbitrium, arbitrii n.|decisión
Ideas|conatus, conatus m.|esfuerzo
Ideas|diligentia, diligentiae f.|diligencia
Ideas|industria, industriae f.|aplicación
Ideas|opera, operae f.|esfuerzo / servicio
Ideas|dignitas, dignitatis f.|dignidad
Ideas|auctoritas, auctoritatis f.|autoridad
Ideas|gravitas, gravitatis f.|seriedad
Ideas|modestia, modestiae f.|modestia
Ideas|humanitas, humanitatis f.|humanidad / cultura
Ideas|benignitas, benignitatis f.|bondad
Ideas|beneficium, beneficii n.|beneficio
Ideas|gratia, gratiae f.|gratitud / favor
Ideas|misericordia, misericordiae f.|compasión
Ideas|clementia, clementiae f.|clemencia
Ideas|aequitas, aequitatis f.|equidad
Ideas|concordia, concordiae f.|concordia
Ideas|societas, societatis f.|asociación
Ideas|communio, communionis f.|comunidad
Ideas|nuntius, nuntii m.|mensaje / mensajero
Ideas|rumor, rumoris m.|rumor
Ideas|silentium, silentii n.|silencio
Ideas|strepitus, strepitus m.|ruido
Ideas|consuetudo, consuetudinis f.|costumbre
Ideas|cognitio, cognitionis f.|conocimiento
Ideas|intellectus, intellectus m.|entendimiento
Ideas|ingenium, ingenii n.|talento natural
Ideas|iudicium, iudicii n.|juicio
Ideas|differentia, differentiae f.|diferencia
Ideas|similitudo, similitudinis f.|semejanza
Ideas|contrarium, contrarii n.|contrario
Ideas|principium, principii n.|principio
Ideas|medium, medii n.|medio
Ideas|exitus, exitus m.|resultado / salida
Ideas|eventus, eventus m.|suceso
Ideas|occasio, occasionis f.|ocasión
Ideas|fortuna, fortunae f.|suerte / situación
Ideas|casus, casus m.|caso / acontecimiento
Ideas|effectus, effectus m.|efecto
Ideas|factum, facti n.|hecho
Ideas|actio, actionis f.|acción
Ideas|motus, motus m.|movimiento
Ideas|quies, quietis f.|descanso
Ideas|otium, otii n.|ocio
Ideas|negotium, negotii n.|ocupación
Ideas|recreatio, recreationis f.|recuperación
Ideas|remedium, remedii n.|remedio
Ideas|medicina, medicinae f.|medicina
Ideas|valetudo, valetudinis f.|estado de salud
Ideas|aeger, aegra, aegrum|enfermo
Ideas|morbus, morbi m.|enfermedad
Ideas|penuria, penuriae f.|escasez
Ideas|copia, copiae f.|abundancia
Ideas|inopia, inopiae f.|carencia
Ideas|divitiae, divitiarum f. pl.|riquezas
Ideas|paupertas, paupertatis f.|pobreza
Ideas|sumptus, sumptus m.|gasto
Ideas|quaestus, quaestus m.|ganancia
Ideas|lucrum, lucri n.|beneficio económico
Ideas|debitum, debiti n.|deuda
Ideas|ratio, rationis f.|razón
Ideas|patrimonium, patrimonii n.|patrimonio
Ideas|thesaurus, thesauri m.|tesoro
Ideas|aerarium, aerarii n.|tesoro público
Ideas|tributum, tributi n.|tributo
Ideas|iusiurandum, iurisiurandi n.|juramento
Ideas|testimonium, testimonii n.|testimonio
Ideas|testis, testis m./f.|testigo
Ideas|pactio, pactionis f.|pacto
Ideas|foedus, foederis n.|tratado
Ideas|legatio, legationis f.|embajada
Ideas|decretum, decreti n.|decreto
Ideas|senatus, senatus m.|senado
Ideas|comitium, comitii n.|lugar de asamblea
Ideas|res publica, rei publicae f.|república / Estado
Adjetivos|acer, acris, acre|agudo
Adjetivos|alacer, alacris, alacre|vivaz
Adjetivos|audax, audacis|audaz
Adjetivos|constans, constantis|constante
Adjetivos|fidelis, -e|fiel
Adjetivos|mitis, -e|suave / apacible
Adjetivos|lenis, -e|suave
Adjetivos|severus, -a, -um|severo
Adjetivos|modestus, -a, -um|modesto
Adjetivos|benignus, -a, -um|bondadoso
Adjetivos|gratus, -a, -um|agradecido / grato
Adjetivos|cautus, -a, -um|precavido
Adjetivos|sollicitus, -a, -um|preocupado
Adjetivos|tutus, -a, -um|seguro
Adjetivos|validus, -a, -um|fuerte
Adjetivos|sanus, -a, -um|sano
Adjetivos|firmus, -a, -um|firme
Adjetivos|stabilis, -e|estable
Adjetivos|mobilis, -e|móvil
Adjetivos|liquidus, -a, -um|líquido
Adjetivos|solidus, -a, -um|sólido
Adjetivos|planus, -a, -um|plano
Adjetivos|asper, aspera, asperum|áspero
Adjetivos|rotundus, -a, -um|redondo
Adjetivos|quadratus, -a, -um|cuadrado
Adjetivos|rectus, -a, -um|recto
Adjetivos|curvus, -a, -um|curvo
Adjetivos|obliquus, -a, -um|oblicuo
Adjetivos|interior, interius|interior
Adjetivos|exterior, exterius|exterior
Adjetivos|superior, superius|superior
Adjetivos|inferior, inferius|inferior
Adjetivos|medius, -a, -um|medio
Adjetivos|extremus, -a, -um|extremo
Adjetivos|superbus, -a, -um|orgulloso
Adjetivos|sordidus, -a, -um|sucio
Adjetivos|purus, -a, -um|puro
Adjetivos|nitidus, -a, -um|brillante
Adjetivos|pallidus, -a, -um|pálido
Adjetivos|fuscus, -a, -um|oscuro
Adjetivos|caeruleus, -a, -um|azulado
Adjetivos|flavus, -a, -um|amarillo
Adjetivos|dulcis, -e|dulce
Adjetivos|amarus, -a, -um|amargo
Adjetivos|acidus, -a, -um|ácido
Adjetivos|salsus, -a, -um|salado
Adjetivos|insipidus, -a, -um|insípido
Adjetivos|fertilis, -e|fértil
Adjetivos|sterilis, -e|estéril
Adjetivos|aridus, -a, -um|árido
Adjetivos|densus, -a, -um|denso
Adjetivos|rarus, -a, -um|escaso
Adjetivos|copiosus, -a, -um|abundante
Adjetivos|frequens, frequentis|frecuente
Adjetivos|maturus, -a, -um|maduro
Adjetivos|immaturus, -a, -um|inmaduro
Adjetivos|diuturnus, -a, -um|duradero
Adjetivos|temporarius, -a, -um|temporal
Adjetivos|quotidianus, -a, -um|cotidiano
Adjetivos|annuus, -a, -um|anual
Adjetivos|publicus, -a, -um|público
Adjetivos|privatus, -a, -um|privado
Adjetivos|domesticus, -a, -um|doméstico
Adjetivos|urbanus, -a, -um|urbano
Adjetivos|rusticus, -a, -um|rural
Adjetivos|peregrinus, -a, -um|extranjero
Adjetivos|externus, -a, -um|externo
Numerales|novem|nueve
Numerales|quattuor|cuatro
Numerales|quinque|cinco
Numerales|sex|seis
Numerales|septem|siete
Numerales|octo|ocho
Numerales|decem|diez
Numerales|viginti|veinte
Numerales|triginta|treinta
Numerales|quadraginta|cuarenta
Numerales|quinquaginta|cincuenta
Numerales|sexaginta|sesenta
Numerales|septuaginta|setenta
Numerales|octoginta|ochenta
Numerales|nonaginta|noventa
Numerales|centum|cien
Numerales|mille|mil
Adjetivos|quartus, -a, -um|cuarto
Adjetivos|quintus, -a, -um|quinto
Adjetivos|sextus, -a, -um|sexto
Adjetivos|septimus, -a, -um|séptimo
Adjetivos|octavus, -a, -um|octavo
Adjetivos|nonus, -a, -um|noveno
Adjetivos|decimus, -a, -um|décimo
Verbos|addo, addere|añadir
Verbos|adimo, adimere|quitar
Verbos|extraho, extrahere|extraer
Verbos|traho, trahere|arrastrar
Verbos|duco, ducere|conducir
Verbos|reduco, reducere|reconducir
Verbos|adduco, adducere|llevar hacia
Verbos|proficiscor, proficisci|partir
Verbos|progredior, progredi|avanzar
Verbos|regredior, regredi|retroceder
Verbos|ingredior, ingredi|entrar
Verbos|egredior, egredi|salir
Verbos|pervenio, pervenire|llegar hasta
Verbos|occurro, occurrere|salir al encuentro
Verbos|convenio, convenire|reunirse / convenir
Verbos|consisto, consistere|detenerse
Verbos|subsisto, subsistere|pararse
Verbos|cito, citare|llamar / citar
Verbos|refero, referre|referir / llevar de vuelta
Verbos|transfero, transferre|trasladar
Verbos|confero, conferre|reunir / comparar
Verbos|differo, differre|diferir / aplazar
Verbos|offero, offerre|ofrecer
Verbos|praebeo, praebere|proporcionar
Verbos|tribuo, tribuere|atribuir
Verbos|distribuo, distribuere|distribuir
Verbos|restituo, restituere|restaurar
Verbos|instituo, instituere|establecer / instruir
Verbos|instruo, instruere|equipar / instruir
Verbos|struo, struere|construir
Verbos|compono, componere|componer
Verbos|expono, exponere|exponer
Verbos|suppono, supponere|poner debajo
Verbos|describo, describere|describir
Verbos|rescribo, rescribere|escribir en respuesta
Verbos|conscribo, conscribere|redactar
Verbos|exprimo, exprimere|expresar
Verbos|significo, significare|significar
Verbos|appareo, apparere|aparecer
Verbos|pateo, patere|estar abierto
Verbos|lateo, latere|estar oculto
Verbos|tego, tegere|cubrir
Verbos|protego, protegere|proteger
Verbos|aperio, aperire|abrir
Verbos|operio, operire|cubrir
Verbos|orno, ornare|adornar
Verbos|impleo, implere|llenar
Verbos|expleo, explere|completar
Verbos|sicco, siccare|secar
Verbos|madeo, madere|estar mojado
Verbos|calefacio, calefacere|calentar
Verbos|frigeo, frigere|estar frío
Verbos|spargo, spargere|esparcir
Verbos|misceo, miscere|mezclar
Verbos|haurio, haurire|sacar líquido
Verbos|fundo, fundere|verter
Verbos|fluo, fluere|fluir
Verbos|nato, natare|nadar
Verbos|navigo, navigare|navegar
Verbos|volo, volare|volar (1.ª conjugación)
Verbos|sono, sonare|sonar
Verbos|clamo, clamare|gritar
Verbos|susurro, susurrare|susurrar
Verbos|imitor, imitari|imitar
Verbos|repeto, repetere|repetir / volver a buscar
Verbos|trado, tradere|entregar / transmitir
Verbos|dissero, disserere|disertar
Verbos|dubito, dubitare|dudar
Verbos|probo, probare|aprobar / demostrar
Verbos|approbo, approbare|aprobar
Verbos|nego, negare|negar
Verbos|affirmo, affirmare|afirmar
Verbos|fateor, fateri|reconocer
Verbos|confiteor, confiteri|confesar
Verbos|polliceor, polliceri|prometer
Verbos|vereor, vereri|temer / respetar
Verbos|miror, mirari|admirarse
Verbos|observo, observare|observar
Verbos|considero, considerare|considerar
Verbos|contemplor, contemplari|contemplar
Verbos|inspicio, inspicere|examinar
Verbos|exploro, explorare|explorar
Verbos|experior, experiri|experimentar
Verbos|tempto, temptare|intentar
Verbos|corrigo, corrigere|corregir
Verbos|emendo, emendare|enmendar
Verbos|reparo, reparare|reparar
Verbos|renovo, renovare|renovar
Verbos|augeo, augere|aumentar
Verbos|minuo, minuere|disminuir
Verbos|supero, superare|superar
Verbos|praesto, praestare|cumplir / sobresalir
Verbos|valeo, valere|estar sano / valer
Verbos|decet, decere|convenir
Verbos|doleo, dolere|doler
Verbos|placeo, placere|agradar
Verbos|displiceo, displicere|desagradar
Verbos|opto, optare|desear
Verbos|eligo, eligere|elegir
Verbos|sumo, sumere|tomar
Verbos|consumo, consumere|consumir
Verbos|parco, parcere|perdonar / ahorrar
Verbos|ignosco, ignoscere|perdonar
Verbos|compleo, complere|llenar
Verbos|desino, desinere|cesar
Verbos|cesso, cessare|cesar / estar inactivo
Verbos|continuo, continuare|continuar
Verbos|persevero, perseverare|perseverar
Verbos|sustineo, sustinere|sostener / soportar
Verbos|tolero, tolerare|soportar
Verbos|patior, pati|padecer / soportar
Verbos|fruor, frui|disfrutar
Verbos|utor, uti|usar
Verbos|fungor, fungi|desempeñar
`.trim().split('\n').map(line=>{const [group,entry,es]=line.split('|');return {group,entry:entry,es}});
const existingEntries = new Set(V.map(x=>norm(x[0])));
const lexKeys = new Set();
const EXPANDED_VOCAB = LEXICON.filter(x=>{
 if(!x.entry||!x.es||lexKeys.has(norm(x.entry)))return false;
 lexKeys.add(norm(x.entry));return true;
});
for(const x of EXPANDED_VOCAB){if(!existingEntries.has(norm(x.entry))){V.push([x.entry,x.es]);existingEntries.add(norm(x.entry));}}
const priorVocabCount=PRACTICE.voc.length;
PRACTICE.voc.push(...V.slice(priorVocabCount).map((_,i)=>vocabQ(priorVocabCount+i)));
const PARTICLES = [
 ['ad','Acusativo','hacia / junto a','ad urbem'],['ante','Acusativo','antes de / delante de','ante portam'],['apud','Acusativo','junto a / en casa de','apud amicum'],['contra','Acusativo','contra','contra ventum'],['inter','Acusativo','entre','inter arbores'],['per','Acusativo','por / a través de','per silvam'],['post','Acusativo','detrás de / después de','post cenam'],['propter','Acusativo','a causa de','propter pluviam'],['trans','Acusativo','al otro lado de','trans flumen'],['ab / a','Ablativo','desde / por','ab urbe'],['cum','Ablativo','con','cum amico'],['de','Ablativo','desde / acerca de','de libro'],['ex / e','Ablativo','de dentro de / desde','ex villa'],['sine','Ablativo','sin','sine mora'],['pro','Ablativo','en favor de / delante de','pro amico'],['in','Acusativo / ablativo','dirección / ubicación','in urbem / in urbe'],['sub','Acusativo / ablativo','dirección / ubicación debajo','sub arborem / sub arbore']
];
const FUNCTION_RULES=[
 ['Relativo qui, quae, quod','Concuerda con el antecedente en género y número; el caso depende de su función en la subordinada.','Librum quem legis video.','Veo el libro que lees.'],
 ['Interrogativo quis, quid','Quis pregunta por una persona; quid, por una cosa. El neutro quid es nominativo o acusativo singular.','Quid legis?','¿Qué lees?'],
 ['Quod y quia','Quod puede ser relativo neutro o conjunción causal/completiva; quia suele introducir causa.','Disco quia scire volo.','Aprendo porque quiero saber.'],
 ['Coordinación','Et, ac y atque unen; sed y autem contrastan; aut y vel presentan alternativas; neque y nec niegan coordinadamente.','Legit et scribit.','Lee y escribe.'],
 ['Subordinación','Ut con subjuntivo puede expresar finalidad o consecuencia; ne niega una finalidad. Si introduce una condición; cum puede ser temporal, causal o concesivo.','Legit ut discat.','Lee para aprender.'],
 ['Interrogativa indirecta','El verbo de la interrogativa indirecta suele ir en subjuntivo.','Rogo quid legas.','Pregunto qué lees.'],
 ['Adverbios','Son invariables y modifican verbos, adjetivos u otros adverbios.','Discipulus diligenter legit.','El alumno lee diligentemente.'],
 ['Participios y gerundivo','El participio concuerda como adjetivo; el gerundivo con esse expresa obligación.','Liber legendus est.','El libro debe leerse.']
];
CHAPTERS.push(['Particulae','Palabras que conectan','Preposiciones, pronombres, partículas y subordinación.']);
const ch=CHAPTERS.length-1;
function addGrammar(title,example,translation,rule,qs){L(ch,title,'Sintaxis',example,translation,rule,qs);}
addGrammar('Preposiciones de acusativo','Ad urbem ambulo.','Camino hacia la ciudad.','Ad, ante, apud, contra, inter, per, post, propter y trans rigen acusativo.',PARTICLES.filter(x=>x[1]==='Acusativo').map(x=>M('Sintaxis','¿Qué caso rige '+x[0]+'?','Acusativo',['Ablativo','Dativo'],x[3]+' · '+x[2])));
addGrammar('Preposiciones de ablativo','Cum amico ambulo.','Camino con un amigo.','A/ab, e/ex, cum, de, sine y pro rigen ablativo.',PARTICLES.filter(x=>x[1]==='Ablativo').map(x=>M('Sintaxis','¿Qué caso rige '+x[0]+'?','Ablativo',['Acusativo','Genitivo'],x[3]+' · '+x[2])));
addGrammar('In y sub: lugar o dirección','In urbe manet; in urbem it.','Permanece en la ciudad; va a la ciudad.','In y sub suelen regir acusativo en movimiento hacia un lugar y ablativo en posición estática.',[
 M('Sintaxis','In urbe manet: ¿qué caso tiene urbe?','Ablativo',['Acusativo','Dativo'],'Se expresa ubicación.'),M('Sintaxis','In urbem it: ¿qué caso tiene urbem?','Acusativo',['Ablativo','Genitivo'],'Se expresa dirección.'),M('Sintaxis','Sub arbore sedet: ¿qué caso tiene arbore?','Ablativo',['Dativo','Acusativo'],'Lugar donde se sienta.'),input('Sintaxis','Completa: in ___ it (urbs, urbis).','urbem','Acusativo singular de dirección.'),input('Sintaxis','Completa: in ___ habitat (villa, villae).','villa','Ablativo singular de ubicación.')]);
addGrammar('Qui, quae, quod','Puella quae legit studet.','La niña que lee estudia.',FUNCTION_RULES[0][1],[
 M('Sintaxis','¿Qué caso tiene quae?','Nominativo',['Acusativo','Genitivo'],'Sujeto de legit.','Puella quae legit studet.'),M('Sintaxis','¿Qué caso tiene quem?','Acusativo',['Nominativo','Dativo'],'CD de legis.','Librum quem legis video.'),M('Sintaxis','¿Qué antecedente tiene quod?','verbum',['liber','puella'],'Verbum es neutro singular.','Verbum quod scribis intellego.'),input('Sintaxis','Completa el relativo: libri ___ legimus (los libros que leemos).','quos','Acusativo masculino plural.'),input('Sintaxis','Completa: puella, ___ librum do.','cui','Dativo singular.')]);
addGrammar('Quis, quid y quod','Quid quaeris?','¿Qué buscas?',FUNCTION_RULES[1][1]+' '+FUNCTION_RULES[2][1],[
 M('Sintaxis','Quis venit? ¿Qué pregunta quis?','Quién',['Qué','Dónde'],'Interrogativo de persona.'),M('Sintaxis','Quid legis? ¿Qué función tiene quid?','CD',['CI','CC de lugar'],'Es lo que se lee.'),M('Sintaxis','Disco quod tempus habeo. ¿Qué valor tiene quod?','Causal',['Relativo','Interrogativo'],'Estudio porque tengo tiempo; quod introduce una causa.'),input('Sintaxis','Escribe el interrogativo neutro singular de cosa.','quid','Quid significa qué.')]);
addGrammar('Et, sed, autem y otras conjunciones','Legit et scribit, sed non audit.','Lee y escribe, pero no escucha.',FUNCTION_RULES[3][1],[
 M('Sintaxis','¿Qué expresa et?','Adición',['Causa','Oposición'],'Une elementos.'),M('Sintaxis','¿Qué expresa sed?','Oposición',['Finalidad','Adición'],'Sed = pero.'),M('Sintaxis','¿Qué expresa neque?','Coordinación negativa',['Interrogación','Causa'],'Neque = y no / ni.'),M('Sintaxis','¿Qué expresa aut?','Alternativa',['Causa','Tiempo'],'Aut = o.'),M('Sintaxis','¿Qué expresa igitur?','Conclusión',['Oposición','Condición'],'Igitur = por tanto.')]);
addGrammar('Ut, ne, cum, si y dum','Legit ut discat.','Lee para aprender.',FUNCTION_RULES[4][1],[
 M('Sintaxis','¿Qué expresa ut discat?','Finalidad',['Causa','Condición'],'Ut + subjuntivo expresa la finalidad en esta frase.'),M('Sintaxis','Tacemus ne discipulum impediamus. ¿Qué expresa ne?','Finalidad negativa',['Concesión','Causa'],'Callamos para no molestar al alumno.'),M('Sintaxis','Si venit, manebo. ¿Qué expresa si?','Condición',['Finalidad','Causa'],'Si viene, me quedaré.'),M('Sintaxis','Dum legis, scribo. ¿Qué expresa dum?','Tiempo',['Causa','Consecuencia'],'Mientras lees, escribo.'),M('Sintaxis','Rogo quid legas. ¿Qué construcción es quid legas?','Interrogativa indirecta',['Relativa','Final'],'Depende de rogo.')]);
addGrammar('Adverbios y preguntas','Ubi habitas?','¿Dónde vives?',FUNCTION_RULES[6][1],[
 M('Sintaxis','¿Qué pregunta unde?','De dónde',['Adónde','Cuándo'],'Origen.'),M('Sintaxis','¿Qué pregunta quo?','Adónde',['De dónde','Quién'],'Dirección.'),M('Sintaxis','¿Qué pregunta cur?','Por qué',['Qué','Cuánto'],'Causa.'),M('Sintaxis','¿Qué expresa cotidie?','Cada día',['Nunca','Ayer'],'Frecuencia.'),M('Sintaxis','¿Qué significa paulatim?','Poco a poco',['De repente','Nunca'],'Modo.')]);
const CLASSICAL=[
 {title:'El valor del tiempo',level:'Intermedio',source:'Séneca · Epistulae morales 1, 3 (fragmento)',text:'Dum differtur vita transcurrit. Omnia, Lucili, aliena sunt, tempus tantum nostrum est.',gloss:{dum:'mientras',differtur:'se aplaza (presente pasivo)',vita:'vida, sujeto',transcurrit:'transcurre',omnia:'todas las cosas',lucili:'Lucilio (vocativo)',aliena:'ajenas',sunt:'son',tempus:'tiempo',tantum:'solamente',nostrum:'nuestro',est:'es'},translation:'Mientras se aplaza la vida, esta transcurre. Todo, Lucilio, es ajeno; solo el tiempo es nuestro.',qs:[M('Sintaxis','¿Qué valor tiene dum?','Temporal',['Causal','Final'],'Dum introduce simultaneidad.'),M('Verbos','¿Qué voz tiene differtur?','Pasiva',['Activa','Deponente'],'Presente de indicativo pasivo.'),M('Sintaxis','¿Qué caso tiene Lucili?','Vocativo',['Genitivo','Acusativo'],'Es una llamada al destinatario.')]},
 {title:'Los estudios',level:'Intermedio',source:'Cicerón · Pro Archia 16 (fragmento)',text:'Haec studia adulescentiam alunt, senectutem oblectant, secundas res ornant, adversis perfugium ac solacium praebent.',gloss:{haec:'estos',studia:'estudios (sujeto)',adulescentiam:'juventud',alunt:'alimentan',senectutem:'vejez',oblectant:'deleitan',secundas:'favorables',res:'circunstancias',ornant:'adornan',adversis:'en las adversas (dativo)',perfugium:'refugio',ac:'y',solacium:'consuelo',praebent:'proporcionan'},translation:'Estos estudios alimentan la juventud, deleitan la vejez, adornan las circunstancias favorables y procuran refugio y consuelo en las adversas.',qs:[M('Sintaxis','¿Cuál es el sujeto de alunt?','Haec studia',['adulescentiam','senectutem'],'Nominativo neutro plural.'),M('Sintaxis','¿Qué caso tiene senectutem?','Acusativo',['Dativo','Nominativo'],'CD de oblectant.'),M('Verbos','¿Qué persona expresa praebent?','3.ª plural',['1.ª plural','3.ª singular'],'Terminación -nt.')]},
 {title:'Responsabilidad compartida',level:'Avanzado',source:'Cicerón · De officiis I, 22 (fragmento)',text:'Non nobis solum nati sumus ortusque nostri partem patria vindicat, partem amici.',gloss:{non:'no',nobis:'para nosotros',solum:'solamente',nati:'nacidos',sumus:'hemos (con nati)',ortusque:'y del nacimiento',nostri:'nuestro',partem:'parte',patria:'patria',vindicat:'reclama',amici:'amigos'},translation:'No hemos nacido solo para nosotros; la patria reclama una parte de nuestro nacimiento, los amigos otra.',qs:[M('Sintaxis','¿Qué caso tiene nobis?','Dativo',['Nominativo','Acusativo'],'Dativo de interés.'),M('Verbos','¿Qué construcción es nati sumus?','Perfecto deponente',['Presente activo','Futuro pasivo'],'Perfecto de nascor.'),M('Sintaxis','¿Qué función tiene -que?','Conjunción copulativa',['Preposición','Pronombre'],'Une las dos proposiciones.')]},
 {title:'Recuperar el tiempo',level:'Avanzado',source:'Séneca · Epistulae morales 1, 1 (fragmento)',text:'Vindica te tibi, et tempus quod adhuc aut auferebatur aut subripiebatur aut excidebat collige et serva.',gloss:{vindica:'reivindica',te:'a ti',tibi:'para ti',et:'y',tempus:'tiempo',quod:'que',adhuc:'hasta ahora',aut:'o',auferebatur:'era arrebatado',subripiebatur:'era sustraído',excidebat:'se escapaba',collige:'recoge',serva:'conserva'},translation:'Recupérate para ti mismo, y recoge y conserva el tiempo que hasta ahora era arrebatado, sustraído o se te escapaba.',qs:[M('Verbos','¿Qué modo tiene collige?','Imperativo',['Indicativo','Subjuntivo'],'Orden dirigida a una segunda persona.'),M('Sintaxis','¿Cuál es el antecedente de quod?','tempus',['te','tibi'],'Relativo neutro singular.'),M('Verbos','¿Qué tiempo tiene auferebatur?','Imperfecto',['Perfecto','Futuro'],'Marca -ba- y voz pasiva.')]}
];
READINGS.push(...CLASSICAL);
PRACTICE.syntax.push(...lessons.filter(l=>l.ch===ch).flatMap(l=>l.qs));
PRACTICE.reading.push(...CLASSICAL.flatMap(r=>r.qs.map(q=>({...q,context:r.text}))));

const GRAMMAR_TRANSLATIONS=[
 T('Traduce al español: Cum amico in horto sedeo.',['Me siento con un amigo en el jardín','Estoy sentado con un amigo en el jardín','Me siento con mi amigo en el jardín'],'Cum amico indica compañía; in horto, lugar.'),
 T('Traduce al español: Ad bibliothecam ambulamus.',['Caminamos hacia la biblioteca','Vamos andando a la biblioteca','Caminamos a la biblioteca'],'Ad rige acusativo.'),
 T('Traduce al español: Liber quem legis utilis est.',['El libro que lees es útil','Es útil el libro que lees'],'Quem es el CD de legis.'),
 T('Traduce al español: Rogo quid scribas.',['Pregunto qué escribes','Te pregunto qué escribes'],'Interrogativa indirecta con subjuntivo.'),
 T('Traduce al latín: El alumno lee para aprender.',['discipulus legit ut discat','ut discat discipulus legit','legit discipulus ut discat'],'Ut + subjuntivo indica finalidad.','Usa discipulus, lego, ut y disco.'),
 T('Traduce al latín: Sin demora.','sine mora','Sine rige ablativo.'),
 T('Traduce al latín: Después de la cena.','post cenam','Post rige acusativo.'),
 T('Traduce al latín: ¿Qué lees?',['quid legis','legis quid'],'Quid es interrogativo neutro en acusativo.')
];
PRACTICE.translation.push(...GRAMMAR_TRANSLATIONS);


// Active recall of short, high-frequency words. Each row teaches one contextual use;
// reverse exercises accept equivalent Latin forms when they fit the same sentence.
const PARTICLE_MEMORY_ROWS=[
 ['prepositions','ad','hacia','___ urbem ambulo.','Camino hacia la ciudad.',['desde','sin','entre'],'Ad rige acusativo y marca dirección.'],
 ['prepositions','in','en','Liber ___ arca est.','El libro está en el arca.',['hacia','desde','sin'],'In + ablativo (arca) indica ubicación.'],
 ['prepositions','in','hacia el interior de','___ hortum intro.','Entro en el jardín.',['fuera de','desde dentro de','junto a'],'In + acusativo (hortum) indica entrada o dirección.'],
 ['prepositions','cum','con','___ amico ambulo.','Camino con un amigo.',['sin','contra','entre'],'Cum + ablativo expresa compañía.'],
 ['prepositions','sine','sin','___ mora venio.','Vengo sin demora.',['con','a causa de','después de'],'Sine rige ablativo.'],
 ['prepositions','ex','de dentro de','___ arca librum sumo.','Saco un libro del interior del arca.',['hacia','entre','junto a'],'Ex rige ablativo y expresa procedencia desde el interior. Ante vocal se usa ex.'],
 ['prepositions','ab','desde','___ urbe venio.','Vengo desde la ciudad.',['hacia','contra','entre'],'Ab + ablativo indica separación o procedencia. Ante vocal se usa ab.',['ab','ex','de']],
 ['prepositions','de','sobre (acerca de)','___ libro disputamus.','Debatimos acerca del libro.',['sin','antes de','a través de'],'De + ablativo puede introducir el tema de una conversación.'],
 ['prepositions','per','a través de','___ silvam ambulo.','Camino a través del bosque.',['fuera de','sin','después de'],'Per rige acusativo y expresa trayecto.'],
 ['prepositions','inter','entre','___ arbores sedeo.','Me siento entre los árboles.',['detrás de','sin','a causa de'],'Inter rige acusativo.'],
 ['prepositions','ante','antes de','___ cenam lego.','Leo antes de la cena.',['después de','junto a','sin'],'Ante + acusativo indica anterioridad temporal o espacial.'],
 ['prepositions','post','después de','___ cenam scribo.','Escribo después de la cena.',['antes de','entre','a través de'],'Post + acusativo indica posterioridad temporal o espacial.'],
 ['prepositions','apud','en casa de','___ amicum sum.','Estoy en casa de un amigo.',['contra','sin','a causa de'],'Apud rige acusativo y puede significar «en casa de».'],
 ['prepositions','propter','a causa de','___ pluviam maneo.','Me quedo a causa de la lluvia.',['sin','antes de','a través de'],'Propter + acusativo expresa causa.',['propter','ob']],
 ['prepositions','trans','al otro lado de','___ flumen villa est.','La casa está al otro lado del río.',['entre','debajo de','delante de'],'Trans + acusativo indica el otro lado.',['trans','ultra']],
 ['prepositions','sub','debajo de','___ arbore sedeo.','Me siento debajo de un árbol.',['encima de','lejos de','a través de'],'Sub + ablativo indica posición; con acusativo puede indicar dirección.'],
 ['conjunctions','et','y','Legit ___ scribit.','Lee y escribe.',['pero','o','porque'],'Et une elementos mediante coordinación copulativa.',['et','ac','atque']],
 ['conjunctions','sed','pero','Legit, ___ non scribit.','Lee, pero no escribe.',['y','porque','si'],'Sed introduce oposición. Autem también contrasta, pero suele ocupar la segunda posición.',['sed','at','verum']],
 ['conjunctions','aut','o','Lege ___ scribe.','Lee o escribe.',['y','porque','si'],'Aut expresa una alternativa; vel también puede significar «o».',['aut','vel']],
 ['conjunctions','quia','porque','Maneo ___ pluit.','Me quedo porque llueve.',['aunque','mientras','para que'],'Quia introduce causa. Quod y quoniam pueden tener este mismo valor.',['quia','quod','quoniam']],
 ['conjunctions','quod','porque','Disco ___ scire volo.','Aprendo porque quiero saber.',['aunque','si','mientras'],'Aquí quod es una conjunción causal; también puede ser relativo neutro en otros contextos.',['quod','quia','quoniam']],
 ['conjunctions','ut','para que','Magister docet ___ discipuli discant.','El maestro enseña para que los alumnos aprendan.',['porque','aunque','mientras'],'Ut + subjuntivo (discant) expresa aquí finalidad.'],
 ['conjunctions','ne','para que no','Tacemus ___ discipulum impediamus.','Callamos para no molestar al alumno.',['porque','aunque','si'],'Ne introduce una finalidad negativa con subjuntivo.'],
 ['conjunctions','si','si','___ venis, manebo.','Si vienes, me quedaré.',['aunque','porque','o'],'Si introduce una condición.'],
 ['conjunctions','dum','mientras','___ legis, scribo.','Mientras lees, escribo.',['para que','porque','si'],'Dum introduce simultaneidad temporal.'],
 ['conjunctions','neque','ni / y no','Non legit ___ scribit.','No lee ni escribe.',['pero','porque','si'],'Neque o nec coordinan negando.',['neque','nec']],
 ['pronouns','quis','quién','___ venit?','¿Quién viene?',['qué','dónde','cuándo'],'Quis es interrogativo de persona.'],
 ['pronouns','quid','qué','___ legis?','¿Qué lees?',['quién','dónde','por qué'],'Quid es interrogativo neutro; aquí funciona como complemento directo.'],
 ['pronouns','quod','que (relativo neutro)','Verbum ___ scribis intellego.','Entiendo la palabra que escribes.',['porque','si','quién'],'Quod es aquí el relativo neutro singular, referido a verbum y en acusativo.'],
 ['pronouns','qui','que (relativo masculino)','Puer ___ legit studet.','El niño que lee estudia.',['qué','porque','dónde'],'Qui concuerda con puer en masculino singular; aquí es nominativo, sujeto de legit.'],
 ['pronouns','quae','que (relativo femenino)','Puella ___ legit studet.','La niña que lee estudia.',['por qué','si','cuándo'],'Quae concuerda con puella en femenino singular y es sujeto de legit.'],
 ['pronouns','ubi','dónde','___ habitas?','¿Dónde vives?',['adónde','de dónde','cuándo'],'Ubi pregunta por ubicación. También puede tener valor temporal en otros contextos.'],
 ['pronouns','quo','adónde','___ is?','¿Adónde vas?',['dónde','de dónde','quién'],'Quo pregunta por el destino.'],
 ['pronouns','unde','de dónde','___ venis?','¿De dónde vienes?',['adónde','dónde','cuándo'],'Unde pregunta por el origen.'],
 ['pronouns','cur','por qué','___ rides?','¿Por qué ríes?',['qué','cómo','cuándo'],'Cur pregunta por el motivo. Quare también es posible.',['cur','quare','quamobrem']],
 ['pronouns','quando','cuándo','___ venis?','¿Cuándo vienes?',['cómo','quién','adónde'],'Quando pregunta por el tiempo.'],
 ['pronouns','quomodo','cómo','___ hoc facis?','¿Cómo haces esto?',['cuándo','dónde','por qué'],'Quomodo pregunta por el modo.',['quomodo','quemadmodum']],
 ['adverbs','non','no','___ lego.','No leo.',['ya','siempre','a menudo'],'Non niega el verbo.'],
 ['adverbs','semper','siempre','___ lego.','Siempre leo.',['nunca','mañana','ayer'],'Semper es un adverbio de frecuencia que expresa continuidad.'],
 ['adverbs','numquam','nunca','___ mentior.','Nunca miento.',['siempre','a menudo','hoy'],'Numquam niega toda ocasión.',['numquam','nunquam']],
 ['adverbs','saepe','a menudo','___ scribo.','Escribo a menudo.',['nunca','mañana','siempre'],'Saepe indica frecuencia.'],
 ['adverbs','hodie','hoy','___ lego.','Hoy leo.',['ayer','mañana','nunca'],'Hodie indica el día presente.'],
 ['adverbs','cras','mañana','___ scribam.','Mañana escribiré.',['ayer','hoy','nunca'],'Cras indica el día siguiente.'],
 ['adverbs','heri','ayer','___ scripsi.','Ayer escribí.',['mañana','hoy','siempre'],'Heri indica el día anterior.']
];
const PARTICLE_MEMORY=PARTICLE_MEMORY_ROWS.flatMap(([group,lat,es,blank,tr,wrong,explain,accepted])=>{
 const context=blank.replace('___',blank.startsWith('___')?lat[0].toUpperCase()+lat.slice(1):lat);
 const groupHint={prepositions:'Recuerda el caso que rige la preposición y la relación que expresa.',conjunctions:'Recuerda qué relación une las dos acciones o ideas.',pronouns:'Distingue si pregunta por algo o si remite a un antecedente.',adverbs:'Recuerda qué circunstancia expresa la palabra.'}[group];
 return [
  {...M('Sintaxis','¿Qué significa «'+lat+'» en esta frase?',es,wrong,explain,context),hint:groupHint,particleGroup:group,particleMode:'meaning',particleWord:lat},
  {...input('Sintaxis','Completa en latín: «'+tr+'»',accepted||[lat],explain,groupHint,blank),particleGroup:group,particleMode:'recall',particleWord:lat}
 ];
});
const PARTICLE_GRAMMAR=lessons.filter(l=>l.ch===ch).flatMap(l=>l.qs);
// New lesson appended after the existing lessons to preserve their identifiers.
addGrammar('Memoriza las palabras esenciales','Quid legis? Lego et scribo.','¿Qué lees? Leo y escribo.','Quid pregunta por una cosa; et une elementos. Las preposiciones, conjunciones, interrogativos y adverbios se aprenden mejor en contexto, reconociéndolos y recordándolos sin opciones.',[
 ...['quid','et','cum','sed','in','quia','ubi','non'].map((lat,i)=>PARTICLE_MEMORY.find(q=>q.particleWord===lat&&q.particleMode===(i%2?'recall':'meaning'))),
]);
PRACTICE.particles=[...PARTICLE_MEMORY,...PARTICLE_GRAMMAR];

// Contextual retrieval exercises: separate grammar from translation.
const KU_AUDIT_LATIN=[
 [3,'Puellae librum legunt. ¿Qué forma verbal indica que el sujeto es plural?','legunt',['legit','lego','legimus'],'La terminación -nt del verbo señala tercera persona plural.'],
 [5,'Magister discipulo librum dat. ¿Qué función desempeña discipulo?','Complemento indirecto',['Sujeto','Complemento directo','Complemento agente'],'Discipulo es dativo; librum es acusativo.'],
 [6,'Cum amicis ambulamus. ¿Qué caso tiene amicis aquí?','Ablativo plural',['Dativo plural','Acusativo plural','Genitivo plural'],'Cum de compañía rige ablativo.'],
 [11,'Puella parvam rosam videt. ¿Con qué concuerda parvam?','rosam',['puella','videt','No concuerda con un sustantivo'],'Ambas formas están en femenino acusativo singular.'],
 [17,'Quid legitis? ¿Qué persona y número tiene legitis?','2.ª plural',['1.ª plural','3.ª plural','2.ª singular'],'La terminación -tis marca segunda persona plural.'],
 [20,'Heri epistulam scripsi. ¿Qué tiempo expresa scripsi?','Perfecto de indicativo',['Presente de indicativo','Imperfecto de indicativo','Futuro de indicativo'],'Scripsi presenta una acción pasada acabada.'],
 [22,'Liber a magistro legitur. ¿Quién realiza la acción?','magistro',['liber','legitur','No se expresa'],'A magistro es el complemento agente.'],
 [29,'Librum quem legis video. ¿Qué función cumple quem dentro de la relativa?','CD de legis',['Sujeto de legis','CI de video','Atributo'],'Quem es acusativo, objeto de legis.'],
 [30,'Scimus discipulos laborare. ¿De qué verbo depende el infinitivo?','scimus',['discipulos','laborare','No depende de un verbo'],'Scimus introduce la proposición de infinitivo.'],
 [33,'Tam fessus est ut dormiat. ¿Qué valor tiene ut?','Consecutivo',['Final','Temporal','Causal'],'Tam…ut introduce una consecuencia.'],
 [38,'Rogo ubi habites. ¿Por qué habites está en subjuntivo?','Interrogativa indirecta',['Oración relativa explicativa','Imperativo','Presente histórico'],'La interrogativa indirecta depende de rogo.'],
 [43,'Ambulat ad portam. ¿Qué caso debe tener portam?','Acusativo',['Ablativo','Dativo','Genitivo'],'Ad rige acusativo.'],
 [45,'Sub arbore sedet. ¿Qué expresa sub con ablativo aquí?','Situación',['Dirección hacia un lugar','Compañía','Origen'],'La posición estática exige ablativo.'],
 [47,'Id quod scribis lego. ¿Qué valor tiene quod?','Relativo',['Causal','Interrogativo','Condicional'],'El relativo remite a id.'],
 [49,'Discipulus legit ne erret. ¿Qué expresa ne?','Finalidad negativa',['Consecuencia','Causa','Tiempo'],'Lee para no equivocarse.']
];
for(const [i,p,a,w,e] of KU_AUDIT_LATIN){const q=M('Sintaxis',p,a,w,e);lessons[i].qs.push(q);PRACTICE.syntax.push(q);}
