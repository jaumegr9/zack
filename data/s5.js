/* Línea U5 · el dativo, las preposiciones y la ciudad (estaciones 21 a 25) */
Z.section({ id: 's5', line: 'U5', t: 'Por la ciudad', d: 'Moverte, orientarte y decir dónde está cada cosa', c: '#7b4fd6' });

Z.unit({ id: 'u21', t: '¿Cómo vas?', goal: 'Di en qué vas y adónde',
cards: [
{ t: 'El dativo', b: `
Detrás de algunas palabras, como **mit** (con), el artículo cambia. Ese caso se llama **dativo**.
= Normal | Dativo
= **der** / ein Bus | mit **dem** / ein**em** Bus
= **das** / ein Auto | mit **dem** / ein**em** Auto
= **die** / eine Bahn | mit **der** / ein**er** Bahn
= **die** Kinder (plural) | mit **den** Kinder**n**
> Ich fahre mit dem Bus. | Voy en autobús.
Con **mein, dein, kein** pasa igual: mit mein**em** Bruder, mit mein**er** Mutter.
! Aquí **der** no es masculino: es «die» en dativo. Y se va «con» el autobús, no «en» él.` },
{ t: 'zu y von: a y de', b: `
**zu** (a, hacia) y **von** (de, desde) llevan siempre dativo. Casi siempre se juntan con el artículo:
= Se junta | Resultado
= zu + dem | **zum** Bahnhof
= zu + der | **zur** Schule
= von + dem | **vom** Bahnhof
> Wie komme ich zum Bahnhof? | ¿Cómo llego a la estación?
> Der Bus kommt vom Zentrum. | El autobús viene del centro.
! «von der» no se junta: von **der** Schule. Y con ciudades no se usa «zu», sino **nach**: nach Berlin.` }],
words: `
der Bus|Busse|el autobús|Der Bus kommt um acht.|El autobús {viene/llega} a las ocho.
mit||con / en (un transporte)|Ich fahre mit dem Bus.|Voy en autobús. // Voy con el autobús.
der Zug|Züge|el tren|Der Zug ist schnell.|El tren es rápido.
die Autobahn|Autobahnen|la autopista / la autovía|Wir fahren auf der Autobahn.|Vamos por la {autopista/autovía}.
der Stau|Staus|el atasco|Im Zentrum ist oft Stau.|En el centro {a menudo/muchas veces} hay {atasco/atascos}.
die U-Bahn|U-Bahnen|el metro|Ich fahre mit der U-Bahn.|Voy en metro. // Voy con el metro.
zu||a (hacia) / a / hacia / demasiado|Gehst du zu Anna?|¿Vas {a casa de/a ver a/adonde} Anna?
die Stadt|Städte|la ciudad|Die Stadt ist groß.|La ciudad es grande.
der Bahnhof|Bahnhöfe|la estación (de tren) / la estación|Wir gehen zum Bahnhof.|Vamos a la estación.
das Zentrum|Zentren|el centro|Das Zentrum ist sehr schön.|El centro es muy {bonito/hermoso}.
von||de / desde|Er kommt von der Arbeit.|{Él/} viene {del trabajo/de trabajar}.
die Haltestelle|Haltestellen|la parada|Wo ist die Haltestelle?|¿Dónde está la parada?
die Fahrkarte|Fahrkarten|el billete (de transporte) / el billete|Ich kaufe eine Fahrkarte.|Compro un billete.
zu Fuß||a pie / andando / caminando|Ich gehe zu Fuß.|Voy {a pie/andando/caminando}.
einsteigen||subir (a un transporte) / subirse / subir / montarse|Wir steigen hier ein.|{Subimos/Nos subimos/Montamos/Nos montamos} aquí.
aussteigen||bajar (de un transporte) / bajarse / bajar|Steigst du hier aus?|¿{Bajas/Te bajas} aquí?
umsteigen||hacer transbordo / cambiar (de línea o tren)|Ich steige in Berlin um.|{Hago transbordo/Cambio de tren/Cambio} en Berlín.
das Taxi|Taxis|el taxi|Das Taxi ist da.|El taxi {está/ya está} aquí. // Ha llegado el taxi.
die Straßenbahn|Straßenbahnen|el tranvía|Die Straßenbahn kommt jetzt.|El tranvía {viene/llega} ahora. // Ahora {viene/llega} el tranvía.
das Motorrad|Motorräder|la moto / la motocicleta|Sein Motorrad ist alt.|Su moto es {vieja/antigua}.
das Dorf|Dörfer|el pueblo|Ich wohne in einem Dorf.|Vivo en un pueblo.
der Fahrer|Fahrer|el conductor / el chófer|Der Fahrer wartet nicht.|El conductor no espera.
direkt||directo / directa / directamente|Fährt der Bus direkt zum Bahnhof?|¿El autobús va directo a la estación? // ¿Va el autobús directo a la estación? // ¿El autobús va directamente a la estación?
die Fahrt|Fahrten|el trayecto / el viaje|Die Fahrt kostet drei Euro.|El {trayecto/viaje} cuesta tres euros.
weit||lejos|Ist das weit?|¿Está lejos [eso/esto]? // ¿[Eso/Esto] está lejos? // ¿Queda lejos?`,
sents: `
Ich fahre mit dem Fahrrad zur Schule.|Voy en bicicleta {a la escuela/al colegio/al instituto}. // Voy {a la escuela/al colegio/al instituto} en bicicleta.|Primero cómo (mit dem Fahrrad) y después adónde (zur Schule).
Wie komme ich zum Bahnhof?|¿Cómo {llego/voy} a la estación?
Fährst du mit dem Auto oder mit dem Zug?|¿Vas en coche o en tren?
Meine Mutter fährt mit der U-Bahn.|Mi madre va en metro.
Wir gehen zu Fuß zum Bahnhof.|Vamos {a pie/andando/caminando} a la estación. // Vamos a la estación {a pie/andando/caminando}.
Der Zug kommt von Berlin.|El tren viene de Berlín.
Ich wohne mit meinem Bruder in der Stadt.|Vivo con mi hermano en la ciudad. // Vivo en la ciudad con mi hermano.
Hast du eine Fahrkarte?|¿Tienes billete? // ¿Tienes un billete?
Die Haltestelle ist nicht weit von der Schule.|La parada no está lejos {de la escuela/del colegio/del instituto}.
Anna spielt mit den Kindern.|Anna juega con los niños.|En dativo plural el sustantivo también añade -n: mit den Kindern.
Der Bus ist langsam, aber pünktlich.|El autobús es lento, pero puntual.
Wo steigen wir um?|¿Dónde {hacemos transbordo/cambiamos/cambiamos de tren/cambiamos de línea}?`,
drills: `
Ich fahre mit ___ Bus.|dem|der/den|Voy en autobús.|«mit» pide dativo, y «der Bus» en dativo es «dem Bus».
Wir fahren mit ___ U-Bahn.|der|dem/die|Vamos en metro.|«die U-Bahn» en dativo es «der U-Bahn».
Er fährt mit ___ Auto. (un)|einem|einer/ein|Va en un coche.|«das Auto» es neutro: en dativo, «einem Auto».
Sie wohnt mit ___ Schwester. (su)|ihrer|ihrem/ihre|Vive con su hermana.|Femenino en dativo: la terminación es -er, «mit ihrer Schwester».
Ich spiele mit ___ Kindern.|den|dem/die|Juego con los niños.|En dativo plural el artículo es «den» y el sustantivo acaba en -n (salvo los plurales en -s).
Ich gehe ___ Schule.|zur|zum/zu|Voy a la escuela.|zu + der = zur, porque «Schule» es femenino.
Wie komme ich ___ Bahnhof?|zum|zur/nach|¿Cómo llego a la estación?|zu + dem = zum, porque «Bahnhof» es masculino.
Der Bus kommt ___ Zentrum.|vom|zum/zur|El autobús viene del centro.|von + dem = vom. «zum» sería hacia el centro.
Ich komme von ___ Arbeit.|der|dem/die|Vengo del trabajo.|«von» pide dativo y «Arbeit» es femenino: von der Arbeit, sin juntarse.
Wir fahren ___ Berlin.|nach|zu/zum|Vamos a Berlín.|Con ciudades y con países sin artículo se usa «nach».`,
dlg: { title: 'En la parada', lines: `
Anna|Entschuldigung, fährt der Bus *zum* Bahnhof?|Perdona, ¿el autobús va a la estación?
Paul|Nein, er fährt zur *Schule*.|No, va a la escuela.
Anna|Und wie *komme* ich zum Bahnhof?|¿Y cómo llego a la estación?
Paul|Mit *der* U-Bahn. Du steigst im Zentrum um.|En metro. Haces transbordo en el centro.
Anna|Ist das *weit*?|¿Está lejos?
Paul|Nein. Ich gehe immer zu *Fuß*.|No. Yo voy siempre a pie.
Anna|Hast du kein Fahrrad?|¿No tienes bicicleta?
Paul|Doch, aber es ist sehr alt!|¡Sí, pero es muy vieja!`, qs: `
¿Adónde quiere ir Anna?|A la estación|A la escuela|Al centro
¿Cómo va Paul a la estación?|A pie|En metro|En bicicleta` } });

Z.unit({ id: 'u22', t: '¿Te ayudo?', goal: 'Ayuda, da las gracias y di qué te gusta',
cards: [
{ t: 'A mí, a ti, a él…', b: `
Los pronombres también tienen dativo. Equivalen a «me, te, le» o «a mí, a ti, a él»:
= Persona | Dativo
= ich / du | **mir** / **dir**
= er, es / sie (ella) | **ihm** / **ihr**
= wir / ihr | **uns** / **euch**
= sie (ellos) / Sie | **ihnen** / **Ihnen**
> Kannst du mir helfen? | ¿Me puedes ayudar?
> Kommst du mit uns? | ¿Vienes con nosotros?
! En español «me» sirve para todo. En alemán hay dos: **mich** (acusativo: me ves) y **mir** (dativo: me das algo).` },
{ t: 'Verbos con dativo', b: `
Unos pocos verbos piden dativo siempre. Apréndelos así: **helfen** (ayudar), **danken** (dar las gracias), **antworten** (responder), **gehören** (pertenecer), **gefallen** (gustar), **schmecken** (gustar una comida).
> Ich helfe dem Mann. | Ayudo al hombre.
> Das Buch gehört mir. | El libro es mío.
> Die Stadt gefällt mir. | Me gusta la ciudad.
**gefallen** funciona como «gustar»: lo que gusta es el sujeto. Si son varias cosas, el verbo va en plural: Die Bilder **gefallen** mir.
! «Lo ayudo» es Ich helfe **ihm**, nunca «ihn».` }],
words: `
mir||me (a mí) / a mí / me|Das gefällt mir.|[Eso/Esto] me gusta.
dir||te (a ti) / a ti / te|Ich helfe dir.|Te ayudo. // Yo te ayudo.
helfen||ayudar|Kannst du mir helfen?|¿Me puedes ayudar? // ¿Puedes ayudarme? // ¿Me ayudas?
gefallen||gustar|Berlin gefällt mir sehr.|Berlín me gusta mucho. // Me gusta mucho Berlín.
ihm||le (a él) / a él / le|Wir helfen ihm.|{Le/Lo} ayudamos [a él].
gehören||pertenecer / ser de|Das Auto gehört ihm.|El coche {es suyo/es de él/le pertenece/le pertenece a él}.
danken||dar las gracias / agradecer|Ich danke dir.|Te doy las gracias. // Te lo agradezco.
ihnen||les (a ellos) / a ellos / a ellas / les|Die Musik gefällt ihnen.|La música les gusta. // Les gusta la música. // {A ellos/A ellas} les gusta la música.
fehlen||faltar / echar de menos|Du fehlst mir.|Te echo de menos. // Me haces falta. // Me faltas.
leidtun||dar pena / sentir (lamentar)|Das tut mir leid.|Lo siento. // Lo siento mucho. // {Eso/Esto} me da pena.
zuhören||escuchar (con atención) / escuchar / atender|Kannst du mir bitte zuhören?|¿{Me puedes escuchar/Puedes escucharme}, por favor? // Por favor, ¿{me puedes escuchar/puedes escucharme}?
passen||ir bien (convenir) / quedar bien / ir bien / encajar|Passt dir der Montag?|¿Te {va/viene} bien el lunes? // ¿El lunes te {va/viene} bien?
schenken||regalar|Was schenkst du ihm?|¿Qué le regalas [a él]?
die Freude|Freuden|la alegría|Musik macht mir Freude.|La música me {da alegría/alegra/hace feliz}.
der Glückwunsch|Glückwünsche|la felicitación / la enhorabuena|Herzlichen Glückwunsch zum Geburtstag!|¡{Feliz cumpleaños/Muchas felicidades por tu cumpleaños/Felicidades por tu cumpleaños/Muchas felicidades/Felicidades}!
zeigen||enseñar (mostrar) / mostrar / enseñar|Ich zeige dir die Stadt.|Te {enseño/muestro} la ciudad.
die Blume|Blumen|la flor|Er schenkt ihr Blumen.|{Él/} le regala flores [a ella].
leihen||prestar / dejar (prestado)|Kannst du mir Geld leihen?|¿{Me puedes prestar/Puedes prestarme/Me puedes dejar/Puedes dejarme/Me prestas/Me dejas} dinero?
folgen||seguir|Folgen Sie mir bitte!|¡{Sígame/Síganme}, por favor! // Por favor, ¡{sígame/síganme}!
gratulieren||felicitar / dar la enhorabuena|Wir gratulieren dir!|¡Te felicitamos! // ¡Te damos la enhorabuena!
die Hilfe|Hilfen|la ayuda|Danke für die Hilfe!|¡Gracias por la ayuda! // ¡Gracias por tu ayuda!
das Paket|Pakete|el paquete|Das Paket ist für Marie.|El paquete es para Marie.
die Überraschung|Überraschungen|la sorpresa|Das Geschenk ist eine Überraschung.|El regalo es una sorpresa.
der Brief|Briefe|la carta|Ich schreibe dir einen Brief.|Te escribo una carta.
wem||a quién (dativo) / a quién / de quién|Wem gehört das Handy?|¿De quién es el móvil? // ¿A quién {le pertenece/pertenece} el móvil?`,
sents: `
Kannst du mir bitte helfen?|¿Me puedes ayudar, por favor? // ¿Puedes ayudarme, por favor? // Por favor, ¿{me puedes ayudar/puedes ayudarme}? // ¿Me ayudas, por favor?
Die Stadt gefällt mir sehr gut.|La ciudad me gusta mucho. // Me gusta mucho la ciudad. // La ciudad me gusta muchísimo.|«sehr gut gefallen» es gustar mucho.
Gefällt dir das Geschenk?|¿Te gusta el regalo?
Wem gehört der Schlüssel?|¿De quién es la llave? // ¿A quién {le pertenece/pertenece} la llave?
Ich helfe meiner Mutter in der Küche.|Ayudo a mi madre en la cocina. // Le ayudo a mi madre en la cocina.
Wir danken Ihnen für die Hilfe.|Le damos las gracias por {la/su} ayuda. // Les damos las gracias por {la/su} ayuda. // Le agradecemos {la/su} ayuda. // Les agradecemos {la/su} ayuda.|Con mayúscula, «Ihnen» es «a usted» o «a ustedes».
Es tut mir leid.|Lo siento. // Lo siento mucho.|Es una frase hecha: literalmente, «me da pena».
Was schenken wir ihr zum Geburtstag?|¿Qué le regalamos [a ella] por su cumpleaños? // ¿Qué le regalamos [a ella] {para su/para el/por el/de} cumpleaños?|«ihr» puede ser «vosotros», pero aquí es dativo: «a ella».
Er schickt ihnen eine Nachricht.|{Él/} les {envía/manda} un mensaje.
Das Auto gehört den Nachbarn.|El coche es de los vecinos. // El coche {pertenece/les pertenece} a los vecinos.
Schmeckt euch das Brot?|¿Os gusta el pan? // ¿Está {bueno/rico} el pan?
Ich zeige euch mein Zimmer.|Os {enseño/muestro} mi habitación. // Os {enseño/muestro} mi cuarto.`,
drills: `
Kannst du ___ helfen? (a mí)|mir|mich/ich|¿Me puedes ayudar?|«helfen» pide dativo: mir, no mich.
Ich zeige ___ die Stadt. (a ti)|dir|dich/du|Te enseño la ciudad.|La persona a quien enseñas algo va en dativo: dir.
Paul hat viel Arbeit. Wir helfen ___.|ihm|ihn/ihr|Paul tiene mucho trabajo. Le ayudamos.|«er» en dativo es «ihm».
Anna hat Geburtstag. Was schenkst du ___?|ihr|ihm/sie|Es el cumpleaños de Anna. ¿Qué le regalas?|«sie» (ella) en dativo es «ihr».
Kommst du mit ___? (nosotros)|uns|wir/euch|¿Vienes con nosotros?|«mit» pide dativo, y «wir» en dativo es «uns».
Ich helfe ___ Mann.|dem|den/der|Ayudo al hombre.|«helfen» lleva dativo: der Mann pasa a dem Mann.
Das Handy gehört ___ Frau.|der|die/dem|El móvil es de la mujer.|«gehören» lleva dativo, y «die Frau» en dativo es «der Frau».
Das Zimmer ___ mir. (gefallen)|gefällt|gefallen/gefällst|Me gusta la habitación.|Manda lo que gusta: das Zimmer es singular, «gefällt».
Die Geschenke ___ mir. (gefallen)|gefallen|gefällt/gefalle|Me gustan los regalos.|Los regalos son varios, así que el verbo va en plural.
Sie dankt ___ Vater. (su)|ihrem|ihren/ihrer|Le da las gracias a su padre.|«danken» lleva dativo: masculino con -em, «ihrem Vater».`,
dlg: { title: 'Un regalo para Marie', lines: `
Anna|Marie hat morgen *Geburtstag*!|¡Mañana es el cumpleaños de Marie!
Lukas|Oh! Was schenken wir *ihr*?|¡Oh! ¿Qué le regalamos?
Anna|Ein Buch? *Gefällt* dir die Idee?|¿Un libro? ¿Te gusta la idea?
Lukas|Ja! Kannst du *mir* helfen?|¡Sí! ¿Puedes ayudarme?
Anna|Gern. Passt es *dir* heute um fünf?|Con gusto. ¿Te va bien hoy a las cinco?
Lukas|Ja. Und wem *gehört* das Handy hier?|Sí. ¿Y de quién es este móvil?
Anna|Es gehört Marie!|¡Es de Marie!
Lukas|Super, das ist unser Geschenk!|¡Genial, ese es nuestro regalo!`, qs: `
¿Qué propone regalar Anna?|Un libro|Un móvil|Música
¿De quién es el móvil?|De Marie|De Lukas|De Anna` } });

Z.unit({ id: 'u23', t: 'Todo recto', goal: 'Pregunta por un sitio y explica el camino',
cards: [
{ t: 'Preposiciones con acusativo', b: `
Cinco preposiciones van siempre con acusativo. Solo cambia el masculino: der pasa a **den**, ein a **einen**.
= Alemán | Español
= **durch** | por, a través de
= **für** | para, por
= **gegen** | contra
= **ohne** | sin
= **um** | alrededor de
> Wir gehen durch den Park. | Vamos por el parque.
> Das ist für meinen Bruder. | Esto es para mi hermano.
Truco: las iniciales forman **FUDGO** (für, um, durch, gegen, ohne).
! «Por» no siempre es «für»: por el parque es **durch** den Park.` },
{ t: 'Preposiciones con dativo', b: `
Ya conoces **mit, zu** y **von**. También van siempre con dativo:
= Alemán | Español
= **aus** | de (origen, salir de)
= **bei** | en casa de, cerca de
= **nach** | a (ciudad), después de
= **seit** | desde hace
= **gegenüber** | enfrente de
> Ich wohne bei meinen Eltern. | Vivo en casa de mis padres.
> Nach der Ampel gehst du links. | Después del semáforo vas a la izquierda.
bei + dem se junta: **beim**.
! «Vivo aquí desde hace un año» va en presente, como en español: Ich wohne **seit einem Jahr** hier.` }],
words: `
der Park|Parks|el parque|Der Park ist sehr schön.|El parque es muy {bonito/hermoso}.
durch||a través de / por (a través de) / por|Wir gehen durch den Park.|Vamos {por/a través del} parque. // Vamos por el parque. // Pasamos por el parque. // Atravesamos el parque. // Cruzamos el parque.
die Richtung|Richtungen|la dirección (hacia dónde) / la dirección / el sentido|Ist das die Richtung zum Bahnhof?|¿{Es esta/Es esa/Esta es/Esa es} la dirección {a/hacia/de} la estación?
der Kreisverkehr|Kreisverkehre|la rotonda / la glorieta|Der Kreisverkehr ist sehr groß.|La {rotonda/glorieta} es muy grande.
gegen||contra / en contra de|Wir spielen gegen die Nachbarn.|Jugamos contra los vecinos.
die Straße|Straßen|la calle / la carretera|Die Straße ist lang.|La calle es larga.
die Ecke|Ecken|la esquina / el rincón|Der Bus fährt um die Ecke.|El autobús {dobla/gira/gira en} la esquina.
geradeaus||todo recto / recto|Gehen Sie immer geradeaus!|¡{Vaya/Siga} [siempre/todo] recto! // ¡{Vayan/Sigan} [siempre/todo] recto!
links||a la izquierda / izquierda|Die Schule ist links.|{La escuela/El colegio/El instituto} está a la izquierda.
rechts||a la derecha / derecha|Dann gehst du rechts.|{Luego/Después/Entonces} {vas/giras/tiras} a la derecha.
bei||en casa de / con / cerca de|Ich bin bei Marie.|Estoy en casa de Marie. // Estoy con Marie.
nach||después de / a (una ciudad o país) / a|Nach der Schule habe ich Zeit.|Después {de la escuela/del colegio/del instituto/de clase} tengo tiempo.
seit||desde hace / desde|Ich wohne seit einem Jahr hier.|Vivo aquí desde hace un año. // Hace un año que vivo aquí. // Llevo un año viviendo aquí.
die Ampel|Ampeln|el semáforo|Die Ampel ist rot.|El semáforo está {rojo/en rojo}.
die Kreuzung|Kreuzungen|el cruce|Nach der Kreuzung gehst du links.|Después del cruce {vas/giras/tiras} a la izquierda.
der Weg|Wege|el camino|Ist das der Weg zum Bahnhof?|¿Es {este/ese} el camino {a/hacia/de} la estación? // ¿{Este/Ese} es el camino {a/hacia/de} la estación?
überqueren||cruzar (una calle) / cruzar / atravesar|Wir überqueren die Straße.|{Cruzamos/Atravesamos} la calle.
abbiegen||girar / doblar / torcer|Biegen Sie hier links ab!|¡{Gire/Doble/Tuerza} aquí a la izquierda! // ¡{Giren/Doblen/Tuerzan} aquí a la izquierda!
der Platz|Plätze|la plaza / el sitio|Der Platz ist sehr groß.|La plaza es muy grande.
die Brücke|Brücken|el puente|Die Brücke ist alt.|El puente es {viejo/antiguo}.
der Fluss|Flüsse|el río|Der Fluss ist lang und schön.|El río es largo y bonito.
der Stadtplan|Stadtpläne|el plano (de la ciudad) / el plano / el mapa|Ohne Stadtplan finde ich nichts.|Sin [un] {plano/mapa} no encuentro nada.
der Meter|Meter|el metro (medida) / el metro|Es sind nur hundert Meter.|Son solo cien metros. // Solo son cien metros.
gegenüber||enfrente / enfrente de / frente a|Die Haltestelle ist gegenüber.|La parada está enfrente.
der Kilometer|Kilometer|el kilómetro|Das sind nur zwei Kilometer.|Son solo dos kilómetros. // Solo son dos kilómetros.`,
sents: `
Gehen Sie geradeaus und dann links.|{Vaya/Siga} [todo] recto y {luego/después} a la izquierda. // {Vayan/Sigan} [todo] recto y {luego/después} a la izquierda.
Wie komme ich zum Platz?|¿Cómo {llego/voy} a la plaza?
Wir gehen durch die Stadt.|Vamos por la ciudad. // Paseamos por la ciudad. // Caminamos por la ciudad. // {Atravesamos/Cruzamos} la ciudad.
Das Geschenk ist für meinen Vater.|El regalo es para mi padre.
Ohne dich gehe ich nicht.|Sin ti no voy. // Sin ti no me voy. // No voy sin ti. // No me voy sin ti.
Die Haltestelle ist gegenüber dem Park.|La parada está {enfrente del/frente al} parque.
Nach der Ampel biegst du rechts ab.|Después del semáforo {giras/doblas/tuerces} a la derecha. // Tras el semáforo {giras/doblas/tuerces} a la derecha.
Seit zwei Jahren lerne ich Deutsch.|Desde hace dos años {aprendo/estudio} alemán. // Hace dos años que {aprendo/estudio} alemán. // Llevo dos años {aprendiendo/estudiando} alemán.|Tras «seit», el plural va en dativo: zwei Jahren.
Lukas wohnt bei seiner Mutter.|Lukas vive {con/en casa de} su madre.
Ich suche die Straße, aber ich habe keinen Stadtplan.|Busco la calle, pero no tengo [un/ningún] {plano/mapa}.
Das Taxi wartet um die Ecke.|El taxi espera {a la vuelta de la esquina/a la vuelta/doblando la esquina}.|«um die Ecke» es «a la vuelta de la esquina».
Wir fragen den Fahrer.|{Preguntamos/Le preguntamos} al conductor.|En alemán «fragen» lleva acusativo: den Fahrer.`,
drills: `
Wir gehen durch ___ Park.|den|dem/der|Vamos por el parque.|«durch» pide acusativo: der Park pasa a den Park.
Das ist für ___ Bruder. (mi)|meinen|meinem/mein|Esto es para mi hermano.|«für» pide acusativo: meinen Bruder.
Ich trinke Kaffee ___ Milch.|ohne|für/gegen|Bebo café sin leche.|«ohne» es «sin».
Heute spielen wir ___ Paul und Lukas.|gegen|um/durch|Hoy jugamos contra Paul y Lukas.|«gegen» es «contra».
Das Geschenk ist für ___. (ti)|dich|dir/du|El regalo es para ti.|«für» va con acusativo: dich, no dir.
Ich wohne ___ meinen Eltern.|bei|zu/für|Vivo en casa de mis padres.|Vivir en casa de alguien se dice con «bei» y dativo.
Nach ___ Kreuzung gehst du links.|der|die/dem|Después del cruce vas a la izquierda.|«nach» pide dativo: die Kreuzung pasa a der Kreuzung.
Ich lerne ___ einem Jahr Deutsch.|seit|nach/bei|Aprendo alemán desde hace un año.|«seit» marca algo que empezó antes y sigue ahora.
Die Schule ist gegenüber ___ Park.|dem|den/der|La escuela está enfrente del parque.|«gegenüber» pide dativo: dem Park.
Er kommt aus ___ Haus.|dem|das/den|Sale de la casa.|«aus» pide dativo: das Haus pasa a dem Haus.`,
dlg: { title: 'Perdido en la ciudad', lines: `
Paul|Entschuldigung, ich *suche* den Bahnhof.|Perdone, busco la estación.
Marie|Gehen Sie hier *geradeaus* bis zur Ampel.|Vaya por aquí todo recto hasta el semáforo.
Paul|Und dann?|¿Y luego?
Marie|Dann *rechts* und durch den Park.|Luego a la derecha y por el parque.
Paul|Durch den Park. Ist das *weit*?|Por el parque. ¿Está lejos?
Marie|Nein, nur fünfhundert *Meter*.|No, solo quinientos metros.
Paul|Vielen Dank für *Ihre* Hilfe!|¡Muchas gracias por su ayuda!
Marie|Bitte! Hier, der Stadtplan ist für Sie.|¡De nada! Tenga, el plano es para usted.`, qs: `
¿Hacia dónde gira Paul en el semáforo?|A la derecha|A la izquierda|Sigue recto
¿Por dónde tiene que pasar?|Por el parque|Por el puente|Por la plaza` } });

Z.unit({ id: 'u24', t: '¿Dónde está?', goal: 'Sitúa los lugares de la ciudad',
cards: [
{ t: '¿Dónde? + dativo', b: `
Nueve preposiciones de lugar llevan dativo cuando dices **dónde** está algo (**wo?**):
= Alemán | Español
= **in** / **an** | en, dentro / junto a, en
= **auf** / **unter** | encima, sobre / debajo
= **über** / **zwischen** | por encima / entre
= **vor** / **hinter** | delante / detrás
= **neben** | al lado de
> Das Auto steht vor dem Haus. | El coche está delante de la casa.
> Die Bank ist neben der Post. | El banco está al lado de Correos.
! No añadas «de»: delante **de** la casa es solo **vor** dem Haus, nunca «vor von».` },
{ t: 'im, am y stehen, liegen', b: `
Dos se juntan con el artículo:
= Se junta | Ejemplo
= in + dem = **im** | im Park (en el parque)
= an + dem = **am** | am Fluss (junto al río)
Con femenino no: **in der** Stadt, **an der** Ampel.
Para «estar», el alemán precisa la postura: **stehen** (de pie) y **liegen** (tumbado o situado).
> Paul steht an der Haltestelle. | Paul está en la parada.
> Das Dorf liegt am Meer. | El pueblo está junto al mar.
! «En» tiene dos versiones: dentro es **in**; encima es **auf**. El libro en la mesa: **auf** dem Tisch.` }],
words: `
die Post|-|Correos / la oficina de correos / el correo|Wo ist die Post?|¿Dónde está {Correos/la oficina de correos}?
neben||al lado de / junto a|Er wohnt neben der Schule.|{Él/} vive {al lado de la escuela/al lado del colegio/al lado del instituto/junto a la escuela/junto al colegio/junto al instituto}.
vor||delante de / antes de / hace (tiempo)|Das Taxi wartet vor dem Haus.|El taxi espera {delante de/frente a} la casa.
hinter||detrás de|Der Park ist hinter dem Bahnhof.|El parque está detrás de la estación.
stehen||estar de pie / estar (de pie) / estar|Wir stehen vor der Tür.|Estamos {delante de/en/ante} la puerta. // Estamos de pie {delante de/ante} la puerta.
die Bank|Banken|el banco (de dinero) / el banco|Die Bank ist im Zentrum.|El banco está en el centro.
die Kirche|Kirchen|la iglesia|Die Kirche ist sehr alt.|La iglesia es muy {antigua/vieja}.
zwischen||entre|Paul steht zwischen Anna und Marie.|Paul está [de pie] entre Anna y Marie.
das Museum|Museen|el museo|Wir sind im Museum.|Estamos en el museo.
auf||encima de / sobre / en (encima)|Das Buch liegt auf dem Tisch.|El libro está {encima de/sobre/en} la mesa.
unter||debajo de / bajo|Die Katze ist unter dem Bett.|{El gato/La gata} está debajo de la cama.
über||por encima de / sobre / encima de|Die Lampe hängt über dem Tisch.|La lámpara {cuelga/está colgada/está} {encima de/sobre/por encima de} la mesa.
an||junto a / en (al lado de) / a|Paul wartet an der Haltestelle.|Paul espera en la parada.
liegen||estar tumbado / estar situado / estar (tumbado o situado) / estar|Der Hund liegt unter dem Tisch.|El perro está [tumbado] debajo de la mesa.
das Krankenhaus|Krankenhäuser|el hospital|Sie arbeitet im Krankenhaus.|{Ella/} trabaja en el hospital. // [Ella] trabaja en un hospital.
das Rathaus|Rathäuser|el ayuntamiento|Das Rathaus ist am Platz.|El ayuntamiento está en la plaza.
die Bibliothek|Bibliotheken|la biblioteca|Ich lerne in der Bibliothek.|{Estudio/Aprendo} en la biblioteca.
das Theater|Theater|el teatro|Das Theater ist neben dem Rathaus.|El teatro está {al lado del/junto al} ayuntamiento.
das Gebäude|Gebäude|el edificio|Das Gebäude ist sehr groß.|El edificio es muy grande.
der Turm|Türme|la torre|Der Turm ist neben der Kirche.|La torre está {al lado de/junto a} la iglesia.
das Stadion|Stadien|el estadio|Wir spielen heute im Stadion.|Hoy jugamos en el estadio.
der Parkplatz|Parkplätze|el aparcamiento / el parking|Der Parkplatz ist hinter dem Museum.|El {aparcamiento/parking} está detrás del museo.
parken||aparcar|Wo parkst du das Auto?|¿Dónde aparcas el coche?
in der Nähe||cerca / cerca de aquí|Ist hier eine Bank in der Nähe?|¿Hay un banco {cerca/cerca de aquí/por aquí cerca/aquí cerca}?
dort||allí / ahí|Dort ist die Polizei.|{Allí/Ahí} está la policía.`,
sents: `
Die Post ist neben der Bank.|Correos está {al lado del/junto al} banco. // La oficina de correos está {al lado del/junto al} banco.
Das Auto steht vor dem Haus.|El coche está {delante de/frente a} la casa.|«stehen» se usa para lo que está de pie o apoyado, también los coches.
Wir warten am Bahnhof.|Esperamos en la estación.|an + dem = am. «am Bahnhof» vale para toda la zona de la estación.
Mein Handy liegt auf dem Bett.|Mi móvil está {encima de/sobre/en} la cama.
Gibt es hier in der Nähe eine Bibliothek?|¿Hay {una biblioteca cerca/una biblioteca cerca de aquí/una biblioteca por aquí cerca/por aquí cerca una biblioteca/aquí cerca una biblioteca}?
Das Theater ist zwischen dem Rathaus und der Kirche.|El teatro está entre el ayuntamiento y la iglesia.
Hinter der Schule ist ein Park.|Detrás {de la escuela/del colegio/del instituto} hay un parque.|«hay» también se puede decir con «ist» cuando sitúas algo.
Die Kinder sind im Garten.|Los niños están en el jardín.
Was liegt unter dem Stuhl?|¿Qué hay debajo de la silla? // ¿Qué está debajo de la silla?
Barcelona liegt am Meer.|Barcelona está {junto al/en el/a orillas del} mar. // Barcelona tiene mar.|«das Meer» es el mar.
Sie wohnt über uns.|{Ella/} vive {encima de nosotros/encima de nosotras/encima nuestro/sobre nosotros}.
An der Ampel steht die Polizei.|En el semáforo está la policía. // La policía está en el semáforo.`,
drills: `
Das Auto steht vor ___ Haus.|dem|das/der|El coche está delante de la casa.|¿Dónde está? Con dativo: das Haus pasa a dem Haus.
Die Post ist neben ___ Bank.|der|die/dem|Correos está al lado del banco.|«die Bank» en dativo es «der Bank».
Der Park ist ___ dem Bahnhof. (detrás)|hinter|vor/unter|El parque está detrás de la estación.|«hinter» es detrás y «vor» es delante.
Die Katze liegt ___ dem Tisch. (debajo)|unter|über/auf|El gato está debajo de la mesa.|«unter» es debajo; «auf» es encima, tocando.
Ich stehe ___ Anna und Paul.|zwischen|auf/in|Estoy entre Anna y Paul.|Entre dos personas o cosas: «zwischen».
Wir sind ___ Park.|im|ins/in der|Estamos en el parque.|Dentro de un sitio masculino: in + dem = im.
Ich warte ___ Fluss. (junto al)|am|im/an der|Espero junto al río.|an + dem = am. «im Fluss» sería dentro del agua.
Er arbeitet in ___ Bibliothek.|der|dem/die|Trabaja en la biblioteca.|Femenino en dativo: in der. No se junta.
Das Buch ___ auf dem Tisch. (tumbado)|liegt|sitzt/hängt|El libro está en la mesa.|Lo que está plano «liegt».
Der Schlüssel liegt ___ dem Tisch.|auf|in/an|La llave está en la mesa.|En la superficie de la mesa es «auf», no «in».`,
dlg: { title: '¿Dónde estás?', lines: `
Lukas|Hallo Anna, wo *bist* du?|Hola, Anna, ¿dónde estás?
Anna|Ich stehe vor *dem* Museum.|Estoy delante del museo.
Lukas|Vor dem Museum? Ich *bin* im Museum!|¿Delante del museo? ¡Yo estoy en el museo!
Anna|Ist Marie auch *dort*?|¿Marie también está ahí?
Lukas|Nein, sie wartet *am* Rathaus.|No, espera en el ayuntamiento.
Anna|Am Rathaus? Das ist *neben* der Kirche, oder?|¿En el ayuntamiento? Está al lado de la iglesia, ¿no?
Lukas|Ja, zwischen der Kirche und dem Theater.|Sí, entre la iglesia y el teatro.
Anna|Gut, dann gehen wir zu Marie!|¡Bien, pues vamos con Marie!`, qs: `
¿Dónde está Lukas?|Dentro del museo|Delante del museo|En el teatro
¿Dónde está el ayuntamiento?|Entre la iglesia y el teatro|Detrás del museo|Delante de la iglesia` } });

Z.unit({ id: 'u25', t: 'Cada cosa en su sitio', goal: 'Coloca los muebles: dónde y adónde',
cards: [
{ t: '¿Dónde o adónde?', b: `
Las nueve preposiciones de lugar cambian de caso según la pregunta:
= Pregunta | Caso | Ejemplo
= **wo?** (dónde) | dativo | in **der** Küche
= **wohin?** (adónde) | acusativo | in **die** Küche
> Ich bin in der Küche. | Estoy en la cocina.
> Ich gehe in die Küche. | Voy a la cocina.
in + das se junta: **ins** (ins Bad); an + das: **ans**.
! No depende de si te mueves, sino de si cambias de sitio. «Ich tanze **im** Garten» (bailo en el jardín) lleva dativo: no sales de él.` },
{ t: 'Poner y estar puesto', b: `
«Poner» tiene varios verbos y cada uno tiene su pareja:
= Poner (wohin? + acus.) | Estar (wo? + dat.)
= **stellen** (de pie) | **stehen**
= **legen** (tumbado) | **liegen**
= **hängen** (colgar) | **hängen**
> Ich stelle den Stuhl an die Wand. | Pongo la silla junto a la pared.
> Der Stuhl steht an der Wand. | La silla está junto a la pared.
! No existe un «poner» para todo. Un vaso se **stellt** y un libro plano se **legt**. Piensa si queda de pie o tumbado.` }],
words: `
die Möbel|pl|los muebles|Die Möbel sind neu.|Los muebles son nuevos.
der Vorhang|Vorhänge|la cortina|Der Vorhang ist zu lang.|La cortina es demasiado larga.
stellen||poner (de pie) / poner / colocar|Wohin stellen wir den Schrank?|¿{Dónde/Adónde/En dónde} ponemos el armario? // ¿Dónde colocamos el armario?
das Regal|Regale|la estantería / el estante|Das Buch steht im Regal.|El libro está en {la estantería/el estante}.
legen||poner (tumbado) / poner / colocar / dejar|Ich lege das Handy auf den Tisch.|{Pongo/Dejo/Coloco} el móvil {en/sobre/encima de} la mesa.
die Pflanze|Pflanzen|la planta|Die Pflanze steht am Fenster.|La planta está {junto a/al lado de/en} la ventana.
sitzen||estar sentado / estar sentada|Wir sitzen auf dem Sofa.|Estamos {sentados/sentadas} en el sofá.
die Decke|Decken|el techo / la manta|Die Lampe hängt an der Decke.|La lámpara {cuelga/está colgada} del techo. // La lámpara está en el techo.
die Wand|Wände|la pared|Die Wand ist leer.|La pared está vacía.
hängen||colgar / estar colgado|Das Bild hängt an der Wand.|El cuadro {cuelga/está colgado/está} {en/de} la pared.
der Boden|Böden|el suelo|Der Hund liegt auf dem Boden.|El perro está [tumbado] en el suelo.
der Teppich|Teppiche|la alfombra|Der Teppich liegt unter dem Tisch.|La alfombra está debajo de la mesa.
das Wohnzimmer|Wohnzimmer|el salón / la sala de estar / el comedor|Das Sofa steht im Wohnzimmer.|El sofá está en {el salón/la sala de estar/la sala}.
das Schlafzimmer|Schlafzimmer|el dormitorio / la habitación|Das Schlafzimmer ist klein.|El dormitorio es pequeño. // {La habitación/La habitación de dormir} es pequeña.
der Spiegel|Spiegel|el espejo|Der Spiegel hängt im Bad.|El espejo {cuelga/está colgado/está} en el baño.
der Sessel|Sessel|el sillón / la butaca|Mein Vater sitzt im Sessel.|Mi padre está sentado en {el sillón/la butaca}.
die Badewanne|Badewannen|la bañera|Die Badewanne ist voll.|La bañera está llena.
der Balkon|Balkone|el balcón / la terraza|Wir sitzen auf dem Balkon.|Estamos {sentados/sentadas} en {el balcón/la terraza}.
die Treppe|Treppen|la escalera / las escaleras|Die Treppe ist neben der Tür.|{La escalera está/Las escaleras están} {al lado de/junto a} la puerta.
der Keller|Keller|el sótano|Das Fahrrad steht im Keller.|La bicicleta está en el sótano.
das Kissen|Kissen|el cojín / la almohada|Das Kissen liegt auf dem Sofa.|El cojín está {en el/sobre el/encima del} sofá.
die Kiste|Kisten|la caja / el cajón|Die Kiste steht im Keller.|La caja está en el sótano.
die Sache|Sachen|la cosa|Meine Sachen sind im Auto.|Mis cosas están en el coche.
leer||vacío / vacía|Der Kühlschrank ist leer.|{La nevera está vacía/El frigorífico está vacío}.
voll||lleno / llena|Das Regal ist voll.|{La estantería está llena/El estante está lleno}.`,
sents: `
Ich gehe in die Küche.|Voy a la cocina.|¿Adónde? Acusativo: in die Küche.
Mein Bruder ist in der Küche.|Mi hermano está en la cocina.|¿Dónde? Dativo: in der Küche.
Wohin stellen wir das Sofa?|¿{Dónde/Adónde/En dónde} ponemos el sofá? // ¿Dónde colocamos el sofá?
Das Sofa steht neben dem Fenster.|El sofá está {al lado de/junto a} la ventana.
Leg das Buch bitte auf den Tisch!|¡{Pon/Deja/Coloca} el libro {en/sobre/encima de} la mesa, por favor! // Por favor, {pon/deja/coloca} el libro {en/sobre/encima de} la mesa.
Wir hängen das Bild an die Wand.|Colgamos el cuadro {en/de} la pared. // Vamos a colgar el cuadro {en/de} la pared.
Die Kinder gehen in den Garten.|Los niños {van/salen} al jardín.
Anna sitzt im Garten.|Anna está sentada en el jardín.
Ich stelle die Milch in den Kühlschrank.|{Pongo/Meto} la leche en {la nevera/el frigorífico}.
Deine Sachen liegen auf dem Boden!|¡Tus cosas están {en el/por el/tiradas en el/tiradas por el} suelo!
Der Schrank ist voll, aber der Keller ist leer.|El armario está lleno, pero el sótano está vacío.
Steht der Tisch im Wohnzimmer?|¿Está la mesa en {el salón/la sala de estar/la sala}? // ¿La mesa está en {el salón/la sala de estar/la sala}?`,
drills: `
Ich gehe in ___ Küche.|die|der/den|Voy a la cocina.|¿Adónde? Con cambio de sitio, acusativo: in die Küche.
Ich bin in ___ Küche.|der|die/dem|Estoy en la cocina.|¿Dónde? Sin cambio de sitio, dativo: in der Küche.
Die Kinder gehen in ___ Garten.|den|dem/der|Los niños van al jardín.|¿Adónde? Acusativo: der Garten pasa a den Garten.
Paul geht ___ Bad.|ins|im/in die|Paul va al baño.|in + das = ins. «im Bad» sería estar ya dentro.
___ gehst du? Ins Museum.|Wohin|Wo/Woher|¿Adónde vas? Al museo.|«wohin» es adónde, «wo» es dónde y «woher» es de dónde.
Ich ___ den Stuhl an die Wand. (poner)|stelle|stehe/liege|Pongo la silla junto a la pared.|Colocar algo de pie es «stellen»; «stehen» es estar de pie.
Der Stuhl ___ an der Wand. (estar)|steht|stellt/legt|La silla está junto a la pared.|Ya está colocada: «stehen», con dativo.
Ich ___ das Handy auf den Tisch. (poner)|lege|liege/stehe|Pongo el móvil en la mesa.|Poner algo plano es «legen»; «liegen» es estar tumbado.
Der Teppich ___ auf dem Boden. (estar)|liegt|legt/stellt|La alfombra está en el suelo.|Ya está ahí y es plana: «liegen».
Wir hängen das Bild an ___ Wand.|die|der/den|Colgamos el cuadro en la pared.|¿Adónde? Acusativo: an die Wand.`,
dlg: { title: 'El piso nuevo', lines: `
Marie|*Wohin* stellen wir den Schrank?|¿Dónde ponemos el armario?
Paul|Ins *Schlafzimmer*, neben das Bett.|En el dormitorio, al lado de la cama.
Marie|Und das Sofa?|¿Y el sofá?
Paul|Das Sofa *steht* jetzt im Wohnzimmer.|El sofá está ahora en el salón.
Marie|Das Bild *hängen* wir an die Wand, oder?|El cuadro lo colgamos en la pared, ¿no?
Paul|Ja, *über* das Sofa.|Sí, encima del sofá.
Marie|Ist der *Kühlschrank* voll? Ich habe Hunger.|¿Está llena la nevera? Tengo hambre.
Paul|Nein, er ist leer!|¡No, está vacía!`, qs: `
¿Dónde va el armario?|En el dormitorio|En el salón|En la cocina
¿Qué hay en la nevera?|Nada|Leche|Pan` } });

Z.addVerbs(`
leid·tun|dar pena|tue,tust,tut,tun,tut,tun|hat leidgetan|22
leihen|prestar||hat geliehen|22
fehlen|faltar||hat gefehlt|22
zu·hören|escuchar con atención||hat zugehört|22
folgen|seguir||ist gefolgt|22
überqueren|cruzar||hat überquert|23
ein·steigen|subir (a un transporte)||ist eingestiegen|21
aus·steigen|bajar (de un transporte)||ist ausgestiegen|21
um·steigen|hacer transbordo||ist umgestiegen|21
helfen|ayudar|hilf|hat geholfen|22
gefallen|gustar|gefäll|hat gefallen|22
gehören|pertenecer||hat gehört|22
danken|dar las gracias||hat gedankt|22
passen|ir bien||hat gepasst|22
schenken|regalar||hat geschenkt|22
zeigen|enseñar, mostrar||hat gezeigt|22
gratulieren|felicitar||hat gratuliert|22
ab·biegen|girar||ist abgebogen|23
stehen|estar de pie||hat gestanden|24
liegen|estar tumbado, estar situado||hat gelegen|24
parken|aparcar||hat geparkt|24
stellen|poner (de pie)||hat gestellt|25
legen|poner (tumbado)||hat gelegt|25
sitzen|estar sentado||hat gesessen|25
hängen|colgar||hat gehängt|25
`);
Z.extraGloss = Object.assign(Z.extraGloss || {}, {
  dem: 'el (dativo)', den: 'el (acusativo) o los, las (dativo plural)', einem: 'un (dativo)', einer: 'una (dativo)',
  meinem: 'mi (dativo)', meiner: 'mi (dativo)', ihrem: 'su (dativo)', ihrer: 'su (dativo)', seiner: 'su (dativo)',
  zum: 'al (zu + dem)', zur: 'a la (zu + der)', vom: 'del (von + dem)', beim: 'en casa del, junto al (bei + dem)',
  im: 'en el (in + dem)', ins: 'al, dentro del (in + das)', ans: 'al (an + das)',
  uns: 'nos, a nosotros', euch: 'os, a vosotros', dich: 'te, a ti (acusativo)', leid: 'pena («es tut mir leid»: lo siento)',
  nachricht: 'mensaje', dank: 'agradecimiento («vielen Dank»: muchas gracias)', fuenfhundert: 'quinientos', herzlichen: 'cordial, de corazón', polizei: 'policía', meer: 'mar', rot: 'rojo', bis: 'hasta'
});
