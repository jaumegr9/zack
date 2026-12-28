/* Línea U2 */
Z.section({ id: 's2', line: 'U2', t: 'Mi gente y mis cosas', d: 'Género, plural, negación, preguntas y familia', c: '#d8343b' });

Z.unit({ id: 'u6', t: 'der, die, das', goal: 'Los tres géneros y tu familia',
cards: [
{ t: 'Tres géneros', b: `
En alemán hay masculino, femenino y **neutro**. El artículo «el/la» tiene tres formas:
= Género | Artículo | Ejemplo
= masculino | ~m{der} | ~m{der} Vater (el padre)
= femenino | ~f{die} | ~f{die} Mutter (la madre)
= neutro | ~n{das} | ~n{das} Kind (el niño)
En la app cada género tiene su color: azul, rosa y verde.
> Der Vater ist groß. | El padre es alto.
> Das Kind ist klein. | El niño es pequeño.
! No te fíes del español: «la mesa» es ~m{der} Tisch y «la chica» es ~n{das} Mädchen. Aprende cada palabra con su artículo, como si fuera una sola.` },
{ t: 'Trucos que sí funcionan', b: `
No hay regla para todo, pero la terminación ayuda mucho:
= Terminación | Género | Ejemplo
= -ung, -heit, -keit | ~f{die} | die Wohnung
= -ie, -ion, -schaft | ~f{die} | die Familie, die Nation
= -in (mujeres) | ~f{die} | die Freundin
= -e (casi siempre) | ~f{die} | die Schule
= -chen | ~n{das} | das Mädchen
= -er (quien hace algo) | ~m{der} | der Lehrer
Los días, los meses y las estaciones son masculinos: ~m{der} Montag.
> Die Familie wohnt in Hamburg. | La familia vive en Hamburgo.` }],
words: `
die Familie|Familien|la familia|Die Familie ist groß.|La familia es grande.
der Vater|Väter|el padre|Der Vater arbeitet viel.|El padre trabaja mucho.
die Mutter|Mütter|la madre|Die Mutter kommt aus Hamburg.|La madre {es/viene} de Hamburgo.
das Kind|Kinder|el niño / la niña / el hijo|Das Kind spielt gern.|{Al niño/A la niña} le gusta jugar.
groß||grande / alto / alta|Der Mann ist groß.|El hombre es {alto/grande}.
klein||pequeño / pequeña / bajo / baja|Das Kind ist klein.|{El niño es pequeño/La niña es pequeña}.
der Bruder|Brüder|el hermano|Der Bruder heißt Jonas.|El hermano se llama Jonas.
die Schwester|Schwestern|la hermana|Die Schwester ist zehn Jahre alt.|La hermana tiene diez años.
die Eltern|pl|los padres|Die Eltern sind zu Hause.|Los padres están en casa.
die Geschwister|pl|los hermanos (hermanos y hermanas) / los hermanos|Hast du Geschwister?|¿Tienes hermanos?
der Sohn|Söhne|el hijo|Der Sohn lernt Deutsch.|El hijo {aprende/estudia} alemán.
die Tochter|Töchter|la hija|Die Tochter tanzt gern.|A la hija le gusta bailar.
das Mädchen|Mädchen|la chica / la niña / la muchacha|Das Mädchen lacht.|La {chica/niña} {se ríe/ríe}.
der Junge|Jungen|el chico / el niño / el muchacho|Der Junge ist müde.|El {chico/niño} está cansado.
die Oma|Omas|la abuela / la yaya|Die Oma kocht gut.|La abuela cocina bien.
der Opa|Opas|el abuelo / el yayo|Der Opa ist achtzig.|El abuelo tiene ochenta [años].
der Hund|Hunde|el perro|Der Hund ist müde.|El perro está cansado.
die Katze|Katzen|el gato / la gata|Die Katze ist alt.|{El gato es viejo/La gata es vieja}.
das Haus|Häuser|la casa|Das Haus ist klein.|La casa es pequeña.
schön||bonito / bonita / guapo / guapa / precioso|Das Haus ist schön.|La casa es bonita.
nett||simpático / simpática / amable / majo / maja|Die Lehrerin ist nett.|La profesora es {simpática/amable/maja}.
der Lehrer|Lehrer|el profesor / el maestro|Der Lehrer spricht Spanisch.|El profesor habla {español/castellano}.
die Lehrerin|Lehrerinnen|la profesora / la maestra|Die Lehrerin heißt Weber.|La profesora se llama Weber.
der Name|Namen|el nombre|Der Name ist schön.|El nombre es bonito.
die Leute|pl|la gente|Die Leute sind nett.|La gente es {simpática/amable/maja}.`,
sents: `
Der Hund ist klein und die Katze ist groß.|El perro es pequeño y {el gato/la gata} es grande.
Wie heißt das Mädchen?|¿Cómo se llama la {chica/niña}?
Das Kind ist sechs Jahre alt.|{El niño/La niña} tiene seis años.
Die Schwester wohnt in Hamburg.|La hermana vive en Hamburgo.
Der Vater und die Mutter arbeiten heute.|El padre y la madre trabajan hoy. // Hoy trabajan el padre y la madre.
Wo ist der Hund?|¿Dónde está el perro?
Das Haus ist alt, aber schön.|La casa es {vieja/antigua}, pero bonita.
Die Leute hier sind sehr nett.|La gente aquí es muy {simpática/amable/maja}. // La gente de aquí es muy {simpática/amable/maja}.|«die Leute» es plural en alemán: por eso el verbo es «sind».
Der Junge spielt und das Mädchen lernt.|El {chico/niño} juega y la {chica/niña} {estudia/aprende}.
Die Oma kommt am Sonntag.|La abuela viene el domingo.
Die Eltern sind nicht zu Hause.|Los padres no están en casa.
Hast du Geschwister?|¿Tienes hermanos?|«Geschwister» incluye hermanos y hermanas.`,
drills: `
___ Vater ist nett.|Der|Die/Das|El padre es simpático.|«Vater» es masculino: der.
___ Mutter arbeitet.|Die|Der/Das|La madre trabaja.|«Mutter» es femenino: die.
___ Kind ist müde.|Das|Der/Die|El niño está cansado.|«Kind» es neutro, sea niño o niña: das.
___ Haus ist groß.|Das|Die/Der|La casa es grande.|«Haus» es neutro, aunque «la casa» sea femenino en español.
___ Hund ist hier.|Der|Das/Die|El perro está aquí.|«Hund» es masculino: der.
___ Mädchen lacht.|Das|Die/Der|La chica se ríe.|Todo lo que acaba en -chen es neutro, también «Mädchen».
___ Schule ist alt.|Die|Das/Der|El instituto es viejo.|Casi todas las palabras acabadas en -e son femeninas.
___ Lehrerin ist nett.|Die|Der/Das|La profesora es simpática.|Las mujeres con -in son siempre femeninas.
___ Lehrer kommt morgen.|Der|Das/Die|El profesor viene mañana.|Las personas acabadas en -er suelen ser masculinas.
___ Montag ist lang.|Der|Die/Das|El lunes es largo.|Los días de la semana son masculinos.`,
dlg: { title: 'Una foto de familia', lines: `
Marie|Wer ist *das*?|¿Quién es ese?
Paul|Das ist *der* Vater von Anna.|Es el padre de Anna.
Marie|Und das *Mädchen*?|¿Y la chica?
Paul|Das ist Lea, die *Schwester*.|Es Lea, la hermana.
Marie|Wie *alt* ist Lea?|¿Cuántos años tiene Lea?
Paul|Sie ist acht und sehr *nett*.|Tiene ocho y es muy simpática.
Marie|Der Hund ist auch schön!|¡El perro también es bonito!
Paul|Das ist die *Katze*, Marie!|¡Es el gato, Marie!`, qs: `
¿Quién es Lea?|La hermana de Anna|La madre de Anna|La hermana de Paul
¿Qué confunde Marie?|El gato con un perro|A la madre con la hermana|La casa de Anna` } });

Z.unit({ id: 'u7', t: 'Ni uno: ein y kein', goal: 'Un, una y cómo negar bien',
cards: [
{ t: 'ein, eine y kein, keine', b: `
«Un, una» es **ein** o **eine**. Para negarlo se pone una **k** delante: **kein, keine** («ningún, ninguna»).
= Género | un / una | ningún / ninguna
= ~m{der} Tisch | ein Tisch | kein Tisch
= ~n{das} Bett | ein Bett | kein Bett
= ~f{die} Lampe | ein**e** Lampe | kein**e** Lampe
= plural | (nada) | kein**e** Lampen
> Das ist eine Lampe. | Esto es una lámpara.
> Das ist kein Tisch. | Esto no es una mesa.
! En español negamos el verbo («no tengo tiempo»). En alemán se niega el sustantivo: Ich habe **keine** Zeit.` },
{ t: '¿nicht o kein?', b: `
= Niegas… | Usa | Ejemplo
= un sustantivo sin artículo o con ein | **kein** | Ich habe kein Geld.
= todo lo demás | **nicht** | Ich bin nicht müde.
**nicht** va detrás del verbo y delante de lo que niega. Si niegas la frase entera, va al final.
> Das Zimmer ist nicht groß. | La habitación no es grande.
> Ich verstehe das nicht. | No entiendo eso.
Si el sustantivo lleva der, die o das, también se usa «nicht»: Das ist **nicht der** Lehrer.` }],
words: `
der Tisch|Tische|la mesa|Das ist ein Tisch.|{Esto/Eso/Esta/Esa} es una mesa.
der Stuhl|Stühle|la silla|Der Stuhl ist alt.|La silla es {vieja/antigua}.
die Lampe|Lampen|la lámpara|Die Lampe ist neu.|La lámpara es nueva.
das Bett|Betten|la cama|Das Bett ist groß.|La cama es grande.
kein||ningún (no… un) / ningún / ninguno / no|Das ist kein Hund!|¡{Eso/Esto/Ese/Este} no es un perro!
das Zimmer|Zimmer|la habitación / el cuarto|Das Zimmer ist klein.|{La habitación es pequeña/El cuarto es pequeño}.
die Wohnung|Wohnungen|el piso / la vivienda|Die Wohnung ist schön.|{El piso es bonito/La vivienda es bonita}.
die Küche|Küchen|la cocina|Die Küche ist neu.|La cocina es nueva.
das Bad|Bäder|el baño / el cuarto de baño|Wo ist das Bad?|¿Dónde está el {baño/cuarto de baño}?
die Tür|Türen|la puerta|Die Tür ist hier.|La puerta está aquí.
das Fenster|Fenster|la ventana|Das Fenster ist klein.|La ventana es pequeña.
der Garten|Gärten|el jardín|Der Garten ist sehr schön.|El jardín es muy bonito.
das Geld|-|el dinero|Ich habe kein Geld.|No tengo dinero.
verstehen||entender / comprender|Ich verstehe das nicht.|No {entiendo/comprendo} {eso/esto}. // No lo {entiendo/comprendo}.
sehr||muy|Das Zimmer ist sehr schön.|{La habitación es muy bonita/El cuarto es muy bonito}.
billig||barato / barata|Die Lampe ist billig.|La lámpara es barata.
teuer||caro / cara|Die Wohnung ist nicht teuer.|{El piso no es caro/La vivienda no es cara}.
aber||pero|Das Haus ist klein, aber schön.|La casa es pequeña, pero bonita.
oder||o|Ist das ein Hund oder eine Katze?|¿{Eso/Esto} es un perro o un gato? // ¿Es un perro o un gato?
das Bild|Bilder|el cuadro / la imagen / la foto|Das Bild ist schön.|{El cuadro es bonito/La imagen es bonita/La foto es bonita}.
der Schrank|Schränke|el armario|Der Schrank ist sehr groß.|El armario es muy grande.
das Sofa|Sofas|el sofá|Das Sofa ist teuer.|El sofá es caro.
der Fernseher|Fernseher|el televisor / la televisión / la tele|Der Fernseher ist sehr alt.|{El televisor es muy viejo/La televisión es muy vieja}.
brauchen||necesitar|Ich brauche eine Lampe.|Necesito una lámpara.
glauben||creer|Das glaube ich nicht.|{Eso/Esto} no lo creo. // No lo creo. // No me {lo/} creo {eso/esto}. // No creo {eso/esto}. // No me lo creo.`,
sents: `
Ich habe keine Zeit.|No tengo tiempo.|«Zeit» es femenino y no lleva artículo: se niega con «keine».
Das ist kein Bett, das ist ein Sofa.|{Esto/Eso} no es una cama, es un sofá.
Die Wohnung ist nicht groß.|{El piso no es grande/La vivienda no es grande}.
Wir haben kein Geld.|No tenemos dinero.
Hast du kein Handy?|¿No tienes móvil?
Das ist nicht der Lehrer.|{Ese/Este/Eso/Esto} no es el profesor.
Ist das eine Katze oder ein Hund?|¿{Eso/Esto} es un gato o un perro? // ¿Es un gato o un perro?
Das Zimmer hat ein Fenster und eine Tür.|{La habitación/El cuarto} tiene una ventana y una puerta.
Er arbeitet heute nicht.|{Él/} hoy no trabaja. // Hoy [él] no trabaja. // [Él] no trabaja hoy.
Das Sofa ist schön, aber sehr teuer.|El sofá es bonito, pero muy caro.
Ich verstehe kein Deutsch.|No {entiendo/comprendo} [el] alemán. // No {entiendo/comprendo} nada de alemán.
Brauchst du eine Lampe?|¿Necesitas una lámpara?`,
drills: `
Das ist ___ Lampe.|eine|ein/einen|Esto es una lámpara.|«Lampe» es femenino: eine.
Das ist ___ Tisch.|ein|eine/einer|Esto es una mesa.|«Tisch» es masculino: ein, sin terminación.
Das ist ___ Bett.|ein|eine/einen|Esto es una cama.|«Bett» es neutro: ein, sin terminación.
Ich habe ___ Zeit.|keine|nicht/kein|No tengo tiempo.|Se niega un sustantivo sin artículo, y «Zeit» es femenino: keine.
Das ist ___ Haus.|kein|keine/nicht|Esto no es una casa.|«Haus» es neutro: kein, sin terminación.
Das Zimmer ist ___ groß.|nicht|kein/keine|La habitación no es grande.|«groß» no es un sustantivo: se niega con «nicht».
Er hat ___ Geld.|kein|nicht/keine|No tiene dinero.|«Geld» es un sustantivo neutro sin artículo: kein.
Anna kommt heute ___.|nicht|kein/nein|Anna no viene hoy.|Se niega la frase entera: «nicht», y va al final.
Wir haben ___ Kinder.|keine|nicht/kein|No tenemos hijos.|Con un sustantivo en plural: keine.
Das ist ___ die Lehrerin.|nicht|keine/kein|Esa no es la profesora.|El sustantivo ya lleva «die»: entonces se usa «nicht».`,
dlg: { title: 'El piso nuevo', lines: `
Anna|Das ist die *Küche*. Sie ist sehr klein.|Esta es la cocina. Es muy pequeña.
Lukas|Wo ist das *Sofa*?|¿Dónde está el sofá?
Anna|Ich habe *kein* Sofa. Stühle habe ich auch nicht.|No tengo sofá. Sillas tampoco tengo.
Lukas|Brauchst du *eine* Lampe? Ich habe zwei.|¿Necesitas una lámpara? Yo tengo dos.
Anna|Ja, gern! Lampen sind hier *teuer*.|¡Sí, con gusto! Las lámparas son caras aquí.
Lukas|Und ist die Wohnung *billig*?|¿Y el piso es barato?
Anna|Nein, billig ist sie *nicht*.|No, barato no es.
Lukas|Aber sie ist schön!|¡Pero es bonito!`, qs: `
¿Qué le falta a Anna?|El sofá y las sillas|La cocina|La cama
¿Cómo es el piso?|Bonito, pero no barato|Feo y caro|Grande y barato` } });

Z.unit({ id: 'u8', t: 'Más de uno', goal: 'Los plurales y las cosas de clase',
cards: [
{ t: 'Cinco maneras de hacer plural', b: `
No basta con añadir una -s. El artículo, eso sí, es siempre **die**.
= Terminación | Singular | Plural
= -e (a veces con ¨) | der Tisch | die Tisch**e**
= -er (a veces con ¨) | das Buch | die B**ü**ch**er**
= -(e)n | die Lampe | die Lampe**n**
= -s | das Handy | die Handy**s**
= nada (o solo ¨) | der Lehrer | die Lehrer
> Die Bücher sind neu. | Los libros son nuevos.
! La -s no es lo normal: la llevan sobre todo palabras extranjeras, como Handy o Foto. Aprende el plural a la vez que la palabra: das Buch, **die Bücher**.` },
{ t: 'Pistas para acertar', b: `
= Si la palabra… | El plural suele ser
= es femenina y acaba en -e | + **n**: Taschen
= es femenina y acaba en -ung | + **en**: Wohnungen
= acaba en -in | + **nen**: Lehrerinnen
= es der o das y acaba en -er, -en, -el o -chen | igual (a veces con ¨): Zimmer
= acaba en vocal (a, i, o, u) | + **s**: Fotos
En plural todo se simplifica: ~m{der}, ~f{die} y ~n{das} pasan a ser **die**, y no existe «unos»: simplemente no se pone nada.
> Ich habe Bücher. | Tengo libros. / Tengo unos libros.` }],
words: `
das Buch|Bücher|el libro|Das Buch ist gut.|El libro es bueno. // El libro está bien.
das Heft|Hefte|el cuaderno / la libreta|Das Heft ist neu.|{El cuaderno es nuevo/La libreta es nueva}.
der Stift|Stifte|el lápiz / el boli / el bolígrafo|Der Stift ist hier.|El {lápiz/boli/bolígrafo} está aquí.
die Tasche|Taschen|el bolso / la bolsa|Die Tasche ist teuer.|{El bolso es caro/La bolsa es cara}.
der Rucksack|Rucksäcke|la mochila|Der Rucksack ist groß.|La mochila es grande.
die Klasse|Klassen|la clase (el grupo) / la clase|Die Klasse ist klein.|La clase es pequeña.
die Hausaufgabe|Hausaufgaben|los deberes / la tarea|Ich mache die Hausaufgaben.|Hago los deberes. // Hago la tarea.
der Computer|Computer|el ordenador|Der Computer ist alt.|El ordenador es viejo.
das Foto|Fotos|la fotografía / la foto|Das Foto ist schön.|La foto es bonita.
das Wort|Wörter|la palabra|Das Wort ist sehr lang.|La palabra es muy larga.
der Satz|Sätze|la frase / la oración|Der Satz ist kurz.|La {frase/oración} es corta.
die Sprache|Sprachen|el idioma / la lengua|Wie viele Sprachen sprichst du?|¿Cuántos idiomas hablas? // ¿Cuántas lenguas hablas?
schreiben||escribir|Wir schreiben zehn Sätze.|Escribimos diez {frases/oraciones}.
fragen||preguntar|Der Lehrer fragt viel.|El profesor pregunta mucho.
antworten||responder / contestar|Die Schüler antworten nicht.|Los {alumnos/estudiantes} no {responden/contestan}.
die Frage|Fragen|la pregunta|Hast du Fragen?|¿Tienes preguntas?
die Antwort|Antworten|la respuesta|Die Antwort ist nein.|La respuesta es no.
richtig||correcto / correcta / bien|Die Antwort ist richtig.|La respuesta es correcta. // La respuesta está bien.
falsch||incorrecto / incorrecta / falso / falsa / equivocado / mal|Das ist falsch.|{Eso/Esto} es {falso/incorrecto}. // {Eso/Esto} está mal.
leicht||fácil / ligero / ligera|Das ist leicht.|{Eso/Esto} es fácil. // Es fácil.
schwer||difícil / pesado / pesada|Die Wörter sind schwer.|Las palabras son difíciles.
interessant||interesante|Die Bücher sind interessant.|Los libros son interesantes.
viele||muchos / muchas|Anna hat viele Bücher.|Anna tiene muchos libros.
der Kurs|Kurse|el curso|Der Kurs ist interessant.|El curso es interesante.
die Lösung|Lösungen|la solución|Die Lösung ist leicht.|La solución es fácil.`,
sents: `
Die Kinder machen die Hausaufgaben.|Los {niños/hijos} hacen los deberes. // Los {niños/hijos} hacen la tarea.
Ich habe zwei Brüder und eine Schwester.|Tengo dos hermanos y una hermana.
Die Häuser sind sehr teuer.|Las casas son muy caras.
Wie viele Sprachen sprichst du?|¿Cuántos idiomas hablas? // ¿Cuántas lenguas hablas?
Die Wörter sind lang und schwer.|Las palabras son largas y difíciles.
Hast du Bücher zu Hause?|¿Tienes libros en casa?
Die Lehrerinnen fragen viel.|Las profesoras preguntan mucho.
Er braucht Hefte und Stifte.|{Él/} necesita {cuadernos/libretas} y {lápices/bolis/bolígrafos}.
Sind die Antworten richtig?|¿Son correctas las respuestas? // ¿Las respuestas son correctas? // ¿Están bien las respuestas?
Wir haben keine Fragen.|No tenemos preguntas. // No tenemos ninguna pregunta.
Die Stühle sind alt, aber schön.|Las sillas son {viejas/antiguas}, pero bonitas.
Die Schüler schreiben viele Sätze.|Los {alumnos/estudiantes} escriben muchas {frases/oraciones}.`,
drills: `
___ Bücher sind neu.|Die|Das/Der|Los libros son nuevos.|En plural el artículo es siempre «die».
Ich habe zwei ___. (Buch)|Bücher|Buchs/Buche|Tengo dos libros.|das Buch, die Bücher: diéresis y -er.
Die ___ sind groß. (Tisch)|Tische|Tischs/Tischen|Las mesas son grandes.|der Tisch, die Tische: se añade -e.
Wir haben drei ___. (Kind)|Kinder|Kinds/Kinden|Tenemos tres hijos.|das Kind, die Kinder: se añade -er.
Die ___ sind teuer. (Handy)|Handys|Handyen/Handyer|Los móviles son caros.|Las palabras extranjeras suelen añadir -s.
Hier sind drei ___. (Tasche)|Taschen|Tasches/Tascher|Aquí hay tres bolsos.|Femenino acabado en -e: se añade -n.
Zwei ___ kommen heute. (Freundin)|Freundinnen|Freundins/Freundinen|Hoy vienen dos amigas.|Las palabras en -in añaden -nen: Freundinnen.
Das Haus hat vier ___. (Zimmer)|Zimmer|Zimmers/Zimmern|La casa tiene cuatro habitaciones.|Las palabras en -er no suelen cambiar en plural.
Die Fotos ___ schön.|sind|ist/seid|Las fotos son bonitas.|«Fotos» es plural: sind.
Ich habe ___.|Fragen|Fragens/eine Fragen|Tengo unas preguntas.|En alemán no hay «unos, unas»: no se pone artículo.`,
dlg: { title: 'Antes de clase', lines: `
Lukas|Hast du die *Hausaufgaben*?|¿Tienes los deberes?
Anna|Ja. Aber die Sätze sind *schwer*.|Sí. Pero las frases son difíciles.
Lukas|Wie *viele* Sätze sind das?|¿Cuántas frases son?
Anna|Zwanzig! Und zehn *Fragen*.|¡Veinte! Y diez preguntas.
Lukas|Oh nein! Ich habe *kein* Heft.|¡Ay, no! No tengo cuaderno.
Anna|Hier, ich habe zwei *Hefte*.|Toma, tengo dos cuadernos.
Lukas|Danke! Hast du auch zwei *Stifte*?|¡Gracias! ¿Tienes también dos bolis?
Anna|Lukas! Was hast du im Rucksack?|¡Lukas! ¿Qué llevas en la mochila?`, qs: `
¿Qué le falta a Lukas?|Un cuaderno y bolis|La mochila|El libro
¿Cuántas preguntas hay?|Diez|Veinte|Dos` } });

Z.unit({ id: 'u9', t: 'El verbo manda', goal: 'El orden de la frase y las preguntas',
cards: [
{ t: 'El verbo, siempre segundo', b: `
En una frase normal el verbo conjugado es el **segundo elemento**. Delante puede ir el sujeto u otra cosa, pero solo una.
= 1 | 2 | 3
= Ich | **lerne** | heute Deutsch.
= Heute | **lerne** | ich Deutsch.
= Am Montag | **kommt** | Paul.
«Segundo elemento» no es «segunda palabra»: «am Montag» cuenta como uno solo.
> Morgen spielt Anna Tennis. | Mañana Anna juega al tenis.
! En español decimos «hoy yo estudio». En alemán, si empiezas con «heute», el sujeto salta detrás del verbo: heute **lerne ich**.` },
{ t: 'Preguntar', b: `
Preguntas de sí o no: el **verbo** va primero.
> Kommst du heute? | ¿Vienes hoy?
Con palabra interrogativa: esa palabra y luego el verbo.
> Warum lernst du Deutsch? | ¿Por qué aprendes alemán?
= Alemán | Español
= wer / was | quién / qué
= wo / woher / wohin | dónde / de dónde / adónde
= wann / warum | cuándo / por qué
A una pregunta con «no» se contesta **doch** para decir que sí: Kommst du nicht? **Doch!**
! **wer** es «quién» y **wo** es «dónde». Se cruzan muy fácilmente.` }],
words: `
wann||cuándo|Wann kommst du?|¿Cuándo vienes?
warum||por qué|Warum lachst du?|¿Por qué te ríes?
wohin||adónde / a dónde|Wohin gehst du?|¿Adónde vas? // ¿A dónde vas? // ¿Dónde vas?
welcher||cuál / qué (cuál)|Welcher Tag ist heute?|¿Qué día es hoy?
doch||que sí (respuesta) / que sí / sí|Doch, ich komme!|¡Que sí, {vengo/voy}! // ¡Sí, sí que {vengo/voy}! // ¡Sí que {vengo/voy}!
dann||entonces / luego / después|Dann gehe ich nach Hause.|{Entonces/Luego/Después} {voy/me voy} a casa.
vielleicht||quizá / quizás / tal vez / a lo mejor|Vielleicht kommt er morgen.|Quizá {venga/viene} mañana. // Quizá [él] {venga/viene} mañana.
wissen||saber|Das weiß ich nicht.|{Eso/Esto} no lo sé. // No lo sé.
kennen||conocer|Kennst du Paul?|¿Conoces a Paul?
sagen||decir|Was sagst du?|¿Qué dices?
leider||por desgracia / desgraciadamente / lamentablemente|Leider habe ich keine Zeit.|{Por desgracia/Desgraciadamente/Lamentablemente} no tengo tiempo.
natürlich||claro / por supuesto / naturalmente|Natürlich komme ich!|¡{Claro/Por supuesto} que {vengo/voy}!
normalerweise||normalmente|Normalerweise arbeite ich am Montag.|Normalmente trabajo {el lunes/los lunes}.
manchmal||a veces|Manchmal koche ich.|A veces cocino.
zusammen||juntos / juntas|Wir lernen zusammen.|{Estudiamos/Aprendemos} {juntos/juntas}.
allein||solo / sola|Wohnst du allein?|¿Vives {solo/sola}?
der Nachmittag|Nachmittage|la tarde|Am Nachmittag lerne ich.|Por la tarde estudio.
der Abend|Abende|la noche (hasta acostarse) / la noche / la tarde|Am Abend spielen wir.|Por la noche jugamos. // Por la tarde jugamos.
der Morgen|Morgen|la mañana|Der Morgen ist kalt.|La mañana {es/está} fría.
die Nacht|Nächte|la noche (de madrugada) / la noche|Die Nacht ist kurz.|La noche es corta.
die Party|Partys|la fiesta|Die Party ist am Samstag.|La fiesta es el sábado.
das Problem|Probleme|el problema|Das ist kein Problem.|{Eso/Esto} no es {un/ningún/} problema. // No hay problema.
die Idee|Ideen|la idea|Das ist eine gute Idee.|{Esa/Esta/Eso/Esto} es una buena idea. // Es una buena idea.
bleiben||quedarse / permanecer|Am Abend bleiben wir zu Hause.|Por la noche nos quedamos en casa. // Esta noche nos quedamos en casa.
das Tennis|-|el tenis|Anna spielt gern Tennis.|A Anna le gusta jugar al tenis.`,
sents: `
Heute lerne ich mit Anna.|Hoy {estudio/aprendo} con Anna.|Empieza por «heute», así que después van el verbo y «ich».
Warum kommst du nicht?|¿Por qué no vienes?
Am Abend bin ich zu Hause.|Por la noche estoy en casa. // Esta noche estoy en casa.
Wann ist die Party?|¿Cuándo es la fiesta?
Wohin geht ihr?|¿Adónde vais? // ¿A dónde vais? // ¿Dónde vais?
Vielleicht bleibt sie zu Hause.|Quizá [ella] {se quede/se queda} en casa.
Kennst du Marie nicht? Doch!|¿No conoces a Marie? ¡Que sí! // ¿No conoces a Marie? ¡Sí! // ¿No conoces a Marie? ¡Claro que sí!|«doch» contradice una pregunta negativa: «ja» no valdría.
Am Wochenende spielen wir zusammen Tennis.|El fin de semana jugamos juntos al tenis. // Los fines de semana jugamos juntos al tenis.
Weißt du die Antwort?|¿Sabes la respuesta?
Leider habe ich ein Problem.|{Por desgracia/Desgraciadamente/Lamentablemente} tengo un problema.
Manchmal arbeitet Paul allein.|A veces Paul trabaja solo.
Wer kommt am Samstag?|¿Quién viene el sábado?`,
drills: `
Heute ___ Tennis.|spiele ich|ich spiele/ich spielen|Hoy juego al tenis.|El verbo es el segundo elemento: heute, spiele, ich.
Am Montag ___ Anna.|kommt|sie kommt/kommen|El lunes viene Anna.|Después de «am Montag» va directamente el verbo.
Morgen ___ zu Hause.|bleiben wir|wir bleiben/bleiben|Mañana nos quedamos en casa.|Primero el verbo y después el sujeto, y el sujeto no se omite.
Vielleicht ___ keine Zeit.|hat er|er hat/er ist|Quizá no tenga tiempo.|«vielleicht» ocupa el primer lugar; el verbo, el segundo.
Ich ___ heute Deutsch.|lerne|heute lerne/lernen|Hoy estudio alemán.|Sujeto, verbo y luego el tiempo.
___ du morgen?|Kommst|Du kommst/Kommt|¿Vienes mañana?|En las preguntas de sí o no, el verbo va primero.
___ ist die Party? Am Samstag.|Wann|Wo/Wer|¿Cuándo es la fiesta? El sábado.|«wann» es «cuándo».
___ gehst du? Nach Hause.|Wohin|Woher/Wer|¿Adónde vas? A casa.|«wohin» es «hacia dónde» y «woher», «de dónde».
___ lernst du Deutsch?|Warum|Wer/Wohin|¿Por qué aprendes alemán?|«warum» es «por qué».
Hast du kein Geld? ___, ich habe zehn Euro.|Doch|Ja/Nein|¿No tienes dinero? Que sí, tengo diez euros.|Para llevar la contraria a una negación se usa «doch».`,
dlg: { title: '¿Vienes a la fiesta?', lines: `
Marie|*Wann* ist die Party?|¿Cuándo es la fiesta?
Paul|Am Samstag. *Kommst* du nicht?|El sábado. ¿No vienes?
Marie|*Doch*! Natürlich komme ich.|¡Que sí! Claro que voy.
Paul|Super! Und *wer* kommt noch?|¡Genial! ¿Y quién más viene?
Marie|Anna. *Vielleicht* kommt auch Lukas.|Anna. Quizá venga también Lukas.
Paul|*Warum* vielleicht?|¿Por qué «quizá»?
Marie|Am Samstag *arbeitet* er oft.|Los sábados trabaja a menudo.
Paul|Dann kommt er am Abend.|Entonces viene por la noche.`, qs: `
¿Va Marie a la fiesta?|Sí|No|No lo sabe
¿Por qué puede faltar Lukas?|Porque trabaja|Porque está enfermo|Porque estudia` } });

Z.unit({ id: 'u10', t: 'Mío, tuyo, suyo', goal: 'Los posesivos: mein, dein, sein, ihr',
cards: [
{ t: 'mein, dein, sein, ihr', b: `
= De quién | Posesivo
= yo / tú | **mein** / **dein**
= él / ella | **sein** / **ihr**
= nosotros / vosotros | **unser** / **euer**
= ellos / usted | **ihr** / **Ihr**
Se comportan como **ein**: con femeninos y plurales añaden **-e**.
> Das ist mein Bruder. | Este es mi hermano.
> Das ist meine Schwester. | Esta es mi hermana.
> Meine Eltern sind nett. | Mis padres son simpáticos.
! No hay plural en -s: «mis» es **meine**, no «meins».` },
{ t: 'Su: ¿de él o de ella?', b: `
«Su» depende en alemán de **quién** tiene la cosa:
= Dueño | su perro | su gata
= Paul (él) | **sein** Hund | **seine** Katze
= Anna (ella) | **ihr** Hund | **ihre** Katze
= ellos | **ihr** Hund | **ihre** Katze
La terminación depende, como siempre, de la cosa.
> Anna und ihr Bruder wohnen hier. | Anna y su hermano viven aquí.
> Paul sucht seine Tasche. | Paul busca su bolso.
! «El perro de Anna» también se dice **Annas Hund**: el nombre con una -s pegada y sin apóstrofo.` }],
words: `
mein||mi|Mein Zimmer ist klein.|Mi {habitación es pequeña/cuarto es pequeño}.
dein||tu|Ist das dein Hund?|¿{Este/Ese/Esto/Eso} es tu perro? // ¿Es tu perro?
sein||su (de él) / su / ser / estar|Sein Bruder heißt Max.|Su hermano se llama Max.
unser||nuestro / nuestra|Unser Haus ist alt.|Nuestra casa es {vieja/antigua}.
euer||vuestro / vuestra|Ist das euer Lehrer?|¿{Este/Ese} es vuestro profesor? // ¿Es vuestro profesor?
suchen||buscar|Anna sucht ihre Tasche.|Anna busca su {bolso/bolsa}.
die Tante|Tanten|la tía|Meine Tante wohnt in Wien.|Mi tía vive en Viena.
der Onkel|Onkel|el tío|Mein Onkel arbeitet viel.|Mi tío trabaja mucho.
der Cousin|Cousins|el primo|Sein Cousin spricht Deutsch.|Su primo habla alemán.
die Cousine|Cousinen|la prima|Ihre Cousine ist sehr nett.|Su prima es muy {simpática/amable/maja}.
der Nachbar|Nachbarn|el vecino|Unser Nachbar hat zwei Hunde.|Nuestro vecino tiene dos perros.
die Nachbarin|Nachbarinnen|la vecina|Die Nachbarin ist sehr alt.|La vecina es muy {mayor/vieja}.
lieben||amar / querer|Ich liebe meine Familie.|{Quiero/Amo} a mi familia.
besuchen||visitar|Wir besuchen unsere Oma.|Visitamos a nuestra abuela.
der Schlüssel|Schlüssel|la llave|Wo ist mein Schlüssel?|¿Dónde está mi llave?
das Auto|Autos|el coche|Ist das euer Auto?|¿{Este/Ese} es vuestro coche? // ¿Es vuestro coche?
das Fahrrad|Fahrräder|la bicicleta / la bici|Dein Fahrrad ist schön.|Tu bici es bonita.
schnell||rápido / rápida|Unser Auto ist schnell.|Nuestro coche es rápido.
das Tier|Tiere|el animal|Hast du Tiere zu Hause?|¿Tienes animales en casa?
der Vogel|Vögel|el pájaro|Der Vogel ist klein und schön.|El pájaro es pequeño y bonito.
der Fisch|Fische|el pez / el pescado|Unser Fisch heißt Nemo.|Nuestro pez se llama Nemo.
verheiratet||casado / casada|Mein Bruder ist verheiratet.|Mi hermano está casado.
jung||joven|Deine Mutter ist sehr jung.|Tu madre es muy joven.
lustig||divertido / divertida / gracioso / graciosa|Euer Onkel ist lustig.|Vuestro tío es {divertido/gracioso}.
der Mensch|Menschen|la persona / el ser humano / el hombre|Er ist ein guter Mensch.|{Él/} es una buena persona.`,
sents: `
Meine Schwester und ihr Freund wohnen in Berlin.|Mi hermana y su novio viven en Berlín. // Mi hermana y su amigo viven en Berlín.
Wie heißt dein Bruder?|¿Cómo se llama tu hermano?
Paul besucht seine Eltern.|Paul visita a sus padres.
Das ist nicht mein Handy.|{Este/Ese/Esto/Eso} no es mi móvil.
Unsere Nachbarn haben drei Katzen.|Nuestros vecinos tienen tres {gatos/gatas}.
Anna und ihr Bruder lernen zusammen.|Anna y su hermano {estudian/aprenden} juntos.
Wo wohnt eure Tante?|¿Dónde vive vuestra tía?|«euer» pierde una e al añadir terminación: eure.
Ist das Ihr Auto, Frau Weber?|¿{Este/Ese} es su coche, señora Weber? // ¿Es su coche, señora Weber? // ¿Es {este/ese} su coche, señora Weber?|«Ihr» con mayúscula es «su» de usted.
Meine Eltern sind verheiratet.|Mis padres están casados.
Er liebt seine Katze.|{Él/} {quiere/ama/adora} a su {gato/gata}.
Dein Hund ist sehr lustig.|Tu perro es muy {divertido/gracioso}.
Annas Vater ist mein Lehrer.|El padre de Anna es mi profesor.`,
drills: `
Das ist ___ Bruder. (yo)|mein|meine/ich|Este es mi hermano.|«Bruder» es masculino: mein, sin terminación.
Das ist ___ Schwester. (yo)|meine|mein/meiner|Esta es mi hermana.|«Schwester» es femenino: meine.
___ Eltern sind nett. (tú)|Deine|Dein/Deins|Tus padres son simpáticos.|En plural, siempre con -e: deine.
___ Haus ist groß. (nosotros)|Unser|Unsere/Euer|Nuestra casa es grande.|«Haus» es neutro: unser, sin -e añadida.
Wo ist ___ Lehrerin? (vosotros)|eure|euer/unsere|¿Dónde está vuestra profesora?|Femenino: euer + e se queda en «eure».
Paul und ___ Mutter sind hier.|seine|ihre/sein|Paul y su madre están aquí.|El dueño es Paul (él): sein-. «Mutter» es femenino: seine.
Anna und ___ Vater sind hier.|ihr|sein/ihre|Anna y su padre están aquí.|La dueña es Anna (ella): ihr. «Vater» es masculino: sin -e.
Marie sucht ___ Tasche.|ihre|seine/ihr|Marie busca su bolso.|De ella: ihr-. «Tasche» es femenino: ihre.
Lukas und Anna sind da. Das ist ___ Hund.|ihr|sein/ihre|Lukas y Anna están ahí. Este es su perro.|De ellos: ihr. «Hund» es masculino, así que no lleva -e.
Das ist ___ Auto. (Anna)|Annas|Anna/von Anna|Es el coche de Anna.|El nombre del dueño lleva una -s pegada, sin apóstrofo.`,
dlg: { title: '¿De quién es el perro?', lines: `
Lukas|Ist das *dein* Hund, Marie?|¿Es tu perro, Marie?
Marie|Nein, das ist der Hund von *meiner* Tante.|No, es el perro de mi tía.
Lukas|Er ist sehr *lustig*!|¡Es muy gracioso!
Marie|Ja, aber *ihre* Katze ist nicht so nett.|Sí, pero su gata no es tan simpática.
Lukas|Hast du auch *Tiere*?|¿Tú también tienes animales?
Marie|Nein, *unsere* Wohnung ist klein. Und du?|No, nuestro piso es pequeño. ¿Y tú?
Lukas|Mein Bruder hat drei *Vögel*.|Mi hermano tiene tres pájaros.
Marie|Drei? Dein Bruder ist auch lustig!|¿Tres? ¡Tu hermano también es gracioso!`, qs: `
¿De quién es el perro?|De la tía de Marie|De Marie|Del hermano de Lukas
¿Por qué Marie no tiene animales?|Su piso es pequeño|No le gustan|Son caros` } });

Z.addVerbs(`
verstehen|entender||hat verstanden|7
brauchen|necesitar||hat gebraucht|7
glauben|creer||hat geglaubt|7
schreiben|escribir||hat geschrieben|8
fragen|preguntar||hat gefragt|8
antworten|responder||hat geantwortet|8
wissen|saber|weiß,weißt,weiß,wissen,wisst,wissen|hat gewusst|9
kennen|conocer||hat gekannt|9
sagen|decir||hat gesagt|9
bleiben|quedarse||ist geblieben|9
suchen|buscar||hat gesucht|10
lieben|amar, querer||hat geliebt|10
besuchen|visitar||hat besucht|10
`);
['Hamburg', 'Hamburgo', 'Jonas', 'Lea', 'Max', 'Nemo', 'Frau'].forEach(n => Z.proper.add(n));
Z.extraGloss = Object.assign(Z.extraGloss || {}, { keine: 'ninguna, ningunos', keinen: 'ningún (complemento directo)', einen: 'un (complemento directo)', meine: 'mi, mis', deine: 'tu, tus', seine: 'su, sus (de él)', ihre: 'su, sus (de ella o de ellos)', unsere: 'nuestra, nuestros', eure: 'vuestra, vuestros', mit: 'con', im: 'en el', noch: 'todavía, más', so: 'tan, así', annas: 'de Anna', welche: 'cuál, qué', gute: 'buena', guter: 'buen', oh: 'oh', meiner: 'mi (dativo)', ihren: 'su (complemento directo)', da: 'ahí' });
