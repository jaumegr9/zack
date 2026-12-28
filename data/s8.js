/* Línea U8 · mismo formato que s1.js */
Z.section({ id: 's8', line: 'U8', t: 'Rumbo al futuro', d: 'Ropa, piso, trabajo y planes, con todo lo aprendido', c: '#ff7a2f', ink: 1 });

Z.unit({ id: 'u36', t: '¿Qué me pongo?', goal: 'Describe la ropa con colores',
cards: [
{ t: 'El adjetivo tras ein', b: `
Delante de un nombre, el adjetivo lleva una terminación. Como **ein** no aclara el género, lo enseña el adjetivo:
= Género | Sujeto (nominativo)
= der Rock | ein rot**er** Rock
= die Hose | eine rot**e** Hose
= das Kleid | ein rot**es** Kleid
= plural, sin artículo | rot**e** Schuhe
Mira la última letra: de**r** → rote**r**, da**s** → rote**s**. Con mein, dein o kein pasa lo mismo.
! Detrás de «sein» el adjetivo no cambia: Der Rock ist **rot**. En español siempre concuerda; en alemán, solo delante del nombre.` },
{ t: 'Con el complemento directo', b: `
En acusativo solo cambia el masculino. El resto se queda igual.
= Género | Ich trage… (acusativo)
= der Rock | ein**en** rot**en** Rock
= die Hose | eine rot**e** Hose
= das Kleid | ein rot**es** Kleid
= plural | rot**e** Schuhe
> Ich trage einen blauen Pullover. | Llevo un jersey azul.
> Sie hat ein neues Kleid. | Tiene un vestido nuevo.
! El adjetivo va siempre **delante**: ein roter Rock, nunca «ein Rock rot».` }],
words: `
das Kleid|Kleider|el vestido|Das Kleid ist sehr schön.|El vestido es muy {bonito/precioso}.
die Hose|Hosen|el pantalón / los pantalones|Die Hose ist zu lang.|{El pantalón es demasiado largo/Los pantalones son demasiado largos}. // {El pantalón es muy largo/El pantalón me va largo}.
das Hemd|Hemden|la camisa|Das Hemd ist zu klein.|La camisa es demasiado pequeña. // La camisa me va pequeña.
die Jacke|Jacken|la chaqueta / la cazadora|Nimm eine Jacke mit!|¡Llévate una {chaqueta/cazadora}! // ¡Coge una {chaqueta/cazadora}!
der Rock|Röcke|la falda|Der Rock ist kurz.|La falda es corta.
der Schuh|Schuhe|el zapato|Wo sind meine Schuhe?|¿Dónde están mis zapatos?
der Pullover|Pullover|el jersey / el suéter|Der Pullover ist warm.|El {jersey/suéter} {es caliente/abriga/es calentito/es de abrigo/abriga mucho}.
der Mantel|Mäntel|el abrigo|Ich suche einen Mantel.|Busco un abrigo.
tragen||llevar (ropa) / llevar / llevar puesto / cargar|Sie trägt oft Schwarz.|[Ella] {a menudo viste de negro/viste de negro a menudo/viste a menudo de negro/va a menudo de negro/lleva a menudo negro/suele vestir de negro}. // [Ella] viste mucho de negro.
rot||rojo / roja|Mein Auto ist rot.|Mi coche es rojo.
blau||azul|Das Meer ist blau.|El mar es azul.
grün||verde|Seine Augen sind grün.|Sus ojos son verdes. // [Él] tiene los ojos verdes.
gelb||amarillo / amarilla|Die Sonne ist gelb.|El sol es amarillo.
schwarz||negro / negra|Unsere Katze ist schwarz.|{Nuestra gata/Nuestro gato} es {negra/negro}.
weiß||blanco / blanca|Die Wand ist weiß.|La pared es blanca.
grau||gris|Der Himmel ist heute grau.|El cielo hoy está gris.
braun||marrón / castaño / moreno|Der Tisch ist braun.|La mesa es marrón.
die Farbe|Farben|el color|Welche Farbe magst du?|¿Qué color te gusta?
das T-Shirt|T-Shirts|la camiseta|Das T-Shirt kostet zehn Euro.|La camiseta cuesta diez euros.
die Mütze|Mützen|el gorro / la gorra|Im Winter trage ich eine Mütze.|En invierno llevo {gorro/un gorro/gorra/una gorra}.
die Größe|Größen|la talla / el tamaño|Welche Größe haben Sie?|¿Qué talla {tiene/usa/lleva} [usted]? // ¿Qué talla {tienen/usan/llevan} [ustedes]?
eng||estrecho / ajustado / estrecha / ajustada|Die Hose ist zu eng.|{El pantalón es/El pantalón está/El pantalón me va} demasiado {estrecho/ajustado}. // {Los pantalones son/Los pantalones están/Los pantalones me van} demasiado {estrechos/ajustados}.
bunt||de colores / colorido / multicolor / colorida|Deine Socken sind sehr bunt!|¡Tus calcetines {son muy coloridos/son de muchos colores/tienen muchos colores/son de colores}!
anprobieren||probarse (ropa) / probarse|Kann ich das Hemd anprobieren?|¿{Puedo probarme/Me puedo probar} la camisa?
die Brille|Brillen|las gafas|Ohne Brille sehe ich nichts.|Sin gafas no veo nada.`,
sents: `
Das ist ein schönes Kleid.|{Ese/Este/Eso/Esto} es un {vestido bonito/bonito vestido}. // Es un {vestido bonito/bonito vestido}.
Ich suche eine schwarze Hose.|Busco un pantalón negro. // Busco {unos pantalones negros/pantalones negros}.
Er trägt einen blauen Pullover.|[Él] lleva un {jersey/suéter} azul.|Masculino y complemento directo: las dos palabras acaban en -en.
Marie hat neue Schuhe gekauft.|Marie {ha comprado/se ha comprado/compró/se compró} zapatos nuevos. // Marie {ha comprado/se ha comprado/compró/se compró} unos zapatos nuevos.
Das ist ein guter Mantel.|{Ese/Este/Eso/Esto} es un {buen abrigo/abrigo bueno}. // Es un {buen abrigo/abrigo bueno}.
Hast du ein weißes Hemd?|¿Tienes una camisa blanca?
Mein roter Rock ist zu kurz.|Mi falda roja es {demasiado/muy} corta.
Ich brauche einen warmen Mantel für den Winter.|Necesito un abrigo {caliente/de abrigo/calentito/que abrigue} para el invierno.
Die grüne Jacke passt mir nicht.|La {chaqueta/cazadora} verde no me {queda bien/va bien/viene/cabe/está bien/vale/entra}.
Kann ich die Schuhe in Größe 40 anprobieren?|¿{Puedo probarme/Me puedo probar} los zapatos en la talla 40? // ¿{Puedo probarme/Me puedo probar} los zapatos {en un/del/en el/en} 40? // ¿{Puedo probarme/Me puedo probar} los zapatos {de la/en} talla 40?
Sie trägt eine rote Mütze.|[Ella] lleva {un gorro rojo/una gorra roja}.
Ich habe keine schwarzen Schuhe.|No tengo zapatos negros. // No tengo ningún zapato negro.|Con «keine» y plural, el adjetivo acaba en -en.`,
drills: `
Das ist ein ___ Rock. (rot)|roter|rote/rotes|Es una falda roja.|«Rock» es masculino (der): el adjetivo muestra la -r.
Das ist ein ___ Kleid. (blau)|blaues|blauer/blaue|Es un vestido azul.|«Kleid» es neutro (das): el adjetivo muestra la -s.
Das ist eine ___ Jacke. (neu)|neue|neuer/neues|Es una chaqueta nueva.|«Jacke» es femenino: eine neue Jacke.
Der Mantel ist ___. (schwarz)|schwarz|schwarzer/schwarze|El abrigo es negro.|Detrás de «sein» el adjetivo no lleva terminación.
Das sind ___ Schuhe. (schön)|schöne|schönen/schöner|Son unos zapatos bonitos.|En plural y sin artículo, el adjetivo acaba en -e.
Ich trage einen ___ Pullover. (grün)|grünen|grüner/grünes|Llevo un jersey verde.|Masculino en acusativo: einen grünen.
Sie kauft ___ grauen Mantel.|einen|ein/eine|Compra un abrigo gris.|«Mantel» es masculino y es complemento directo: einen.
Er hat ein ___ Hemd. (weiß)|weißes|weißen/weißer|Tiene una camisa blanca.|«Hemd» es neutro: en acusativo no cambia, ein weißes.
Ich brauche eine ___ Hose. (schwarz)|schwarze|schwarzen/schwarzes|Necesito un pantalón negro.|El femenino es igual en nominativo y en acusativo: -e.
Wir suchen ___ T-Shirts. (bunt)|bunte|bunten/buntes|Buscamos camisetas de colores.|Plural sin artículo: el adjetivo acaba en -e.`,
dlg: { title: 'En el probador', lines: `
Verkäufer|Guten Tag! Kann ich Ihnen *helfen*?|¡Buenos días! ¿Puedo ayudarle?
Anna|Ja, ich suche einen *warmen* Pullover.|Sí, busco un jersey que abrigue.
Verkäufer|Welche *Farbe* möchten Sie?|¿Qué color quiere?
Anna|Rot oder blau. Und keine zu enge *Größe*, bitte.|Rojo o azul. Y una talla no muy ajustada, por favor.
Verkäufer|Hier ist ein *roter* Pullover in Größe M.|Aquí tiene un jersey rojo de la talla M.
Anna|Schön! Kann ich ihn *anprobieren*?|¡Qué bonito! ¿Puedo probármelo?
Verkäufer|Natürlich. Passt er Ihnen?|Por supuesto. ¿Le queda bien?
Anna|Ja, perfekt. Ich nehme ihn!|Sí, perfecto. ¡Me lo llevo!`, qs: `
¿Qué busca Anna?|Un jersey|Un abrigo|Una falda
¿De qué color se lo lleva?|Rojo|Azul|Negro` } });

Z.unit({ id: 'u37', t: 'Se alquila piso', goal: 'Busca piso y describe dónde vives',
cards: [
{ t: 'El adjetivo tras der, die, das', b: `
Aquí el artículo ya marca el género, así que el adjetivo se relaja: solo **-e** o **-en**.
= Género | Sujeto | Compl. directo
= der | der alt**e** Aufzug | **den** alt**en** Aufzug
= die | die alt**e** Küche | die alt**e** Küche
= das | das alt**e** Haus | das alt**e** Haus
= plural | die alt**en** Möbel | die alt**en** Möbel
> Die neue Wohnung ist hell. | El piso nuevo es luminoso.
> Ich nehme den kleinen Tisch. | Me quedo la mesa pequeña.
! Compara: **das** alte Haus, pero **ein** altes Haus. La -s aparece una sola vez: en el artículo o en el adjetivo.` },
{ t: 'En dativo, siempre -en', b: `
La regla más agradecida: en dativo y con artículo, el adjetivo acaba siempre en **-en**.
= Género | Dativo
= der / das | in **dem** (im) alt**en** Haus
= der / das | in ein**em** alt**en** Haus
= die | in ein**er** groß**en** Stadt
= plural | mit **den** neu**en** Möbeln
> Wir wohnen in einem alten Haus. | Vivimos en una casa antigua.
> Sie lebt mit netten Leuten zusammen. | Vive con gente maja.
! Recuerda: **mit, von, bei, zu, aus** y **in** (si no hay movimiento) piden dativo.` }],
words: `
vermieten||alquilar (a otra persona) / alquilar / poner en alquiler|Sie vermietet ein Zimmer.|[Ella] alquila una habitación.
die Miete|Mieten|el alquiler|Wie hoch ist die Miete?|¿{Cuánto es/De cuánto es/A cuánto sube/Cuánto cuesta} el alquiler?
hell||luminoso / claro / luminosa / clara|Das Zimmer ist sehr hell.|La habitación es muy {luminosa/clara}. // La habitación tiene mucha luz.
dunkel||oscuro / oscura|Im Winter ist es früh dunkel.|En invierno {oscurece/anochece/se hace de noche} {pronto/temprano}.
gemütlich||acogedor / acogedora|Deine Wohnung ist so gemütlich!|¡Tu piso es tan acogedor! // ¡Qué acogedor es tu piso!
modern||moderno / moderna|Die Küche ist modern.|La cocina es moderna.
der Eingang|Eingänge|la entrada|Der Eingang ist links.|La entrada está a la izquierda.
der Vermieter|Vermieter|el casero / el propietario|Der Vermieter wohnt im Haus.|El {casero/propietario} vive en {el edificio/la casa/el mismo edificio}.
umziehen||mudarse|Wir möchten im Mai umziehen.|{Queremos/Quisiéramos/Nos gustaría/Querríamos} mudarnos en mayo. // Nos {queremos/querríamos} mudar en mayo.
der Umzug|Umzüge|la mudanza|Ich helfe dir beim Umzug.|Te ayudo con la mudanza. // Te ayudo en la mudanza.
die WG|WGs|el piso compartido|Lukas wohnt in einer WG.|Lukas vive en un piso compartido. // Lukas comparte piso.
der Mitbewohner|Mitbewohner|el compañero de piso|Mein Mitbewohner kocht gern.|A mi compañero de piso le gusta cocinar.
die Mitbewohnerin|Mitbewohnerinnen|la compañera de piso|Wir suchen eine Mitbewohnerin.|Buscamos [una] compañera de piso.
der Quadratmeter|Quadratmeter|el metro cuadrado|Das Zimmer hat zwölf Quadratmeter.|La habitación tiene doce metros cuadrados.
die Heizung|Heizungen|la calefacción|Die Heizung ist sehr alt.|La calefacción es muy {vieja/antigua}.
der Vertrag|Verträge|el contrato|Der Vertrag ist für ein Jahr.|El contrato es {para/por/de} un año.
unterschreiben||firmar|Hier müssen Sie unterschreiben.|Aquí {tiene que/debe} firmar. // Tiene que firmar aquí. // Aquí {tienen que/deben} firmar.
die Anzeige|Anzeigen|el anuncio|Ich habe Ihre Anzeige gelesen.|He {leído/visto} su anuncio. // Leí su anuncio.
möbliert||amueblado / amueblada|Ist das Zimmer möbliert?|¿{Está amueblada la habitación/La habitación está amueblada}?
einziehen||entrar a vivir / instalarse|Wann kann ich einziehen?|¿Cuándo {puedo entrar a vivir/puedo instalarme/me puedo instalar/puedo mudarme}?
der Makler|Makler|el agente inmobiliario|Der Makler zeigt uns die Wohnung.|El agente inmobiliario nos {enseña/muestra} el piso.
der Stock|Stock|la planta (piso) / el piso / la planta|Ich wohne im dritten Stock.|Vivo en {el tercer piso/la tercera planta/un tercero/el tercero}.
das Dach|Dächer|el tejado / el techo|Das Dach ist rot.|El tejado es rojo.
die Garage|Garagen|el garaje|Das Haus hat eine Garage.|La casa tiene [un] garaje.
die Terrasse|Terrassen|la terraza|Die Terrasse ist groß.|La terraza es grande.`,
sents: `
Die neue Wohnung ist sehr hell.|El piso nuevo es muy {luminoso/claro}. // El nuevo piso es muy {luminoso/claro}. // {El piso nuevo/El nuevo piso} tiene mucha luz.
Ich nehme das kleine Zimmer.|{Me quedo/Me quedo con/Cojo/Elijo} la habitación pequeña.
Kennst du den neuen Mitbewohner?|¿Conoces {al nuevo compañero de piso/al compañero de piso nuevo}?|Masculino en acusativo: den … -en.
Wir wohnen in einem alten Haus.|Vivimos en una casa {vieja/antigua}. // Vivimos en {un edificio antiguo/un edificio viejo}.
Der alte Aufzug ist sehr langsam.|El {ascensor viejo/viejo ascensor/ascensor antiguo} es muy lento. // El {ascensor viejo/viejo ascensor/ascensor antiguo} va muy lento.
Anna wohnt in einer kleinen WG.|Anna vive en un piso compartido pequeño. // Anna vive en un pequeño piso compartido.
Die Miete ist zu hoch, aber die Lage ist gut.|El alquiler es {demasiado/muy} {alto/caro}, pero la {ubicación/zona/situación} es buena.
Ich möchte ein Zimmer mit einem großen Fenster.|{Quiero/Quisiera/Me gustaría/Querría} una habitación con una ventana grande. // {Quiero/Quisiera/Me gustaría/Querría} una habitación con un ventanal.
Das alte Dach ist nicht mehr sicher.|El tejado {viejo/antiguo} ya no es seguro. // El viejo tejado ya no es seguro.
Wann ziehst du um?|¿Cuándo te mudas?
Wir haben den neuen Vertrag schon unterschrieben.|Ya {hemos firmado/firmamos} {el contrato nuevo/el nuevo contrato}.
Mit den neuen Möbeln ist es gemütlicher.|Con los {muebles nuevos/nuevos muebles} es más acogedor. // Con los {muebles nuevos/nuevos muebles} está más acogedor.|En dativo plural, todo acaba en -n: den neuen Möbeln.`,
drills: `
Die ___ Küche ist modern. (neu)|neue|neuen/neues|La cocina nueva es moderna.|Detrás de «die» en singular, el adjetivo acaba en -e.
Ich nehme den ___ Tisch. (klein)|kleinen|kleine/kleiner|Me quedo la mesa pequeña.|Masculino en acusativo: den kleinen.
Das ___ Haus hat keinen Aufzug. (alt)|alte|altes/alten|La casa antigua no tiene ascensor.|«das» ya lleva la -s, así que el adjetivo acaba en -e.
Die ___ Möbel sind schön. (alt)|alten|alte/alter|Los muebles antiguos son bonitos.|En plural con artículo, el adjetivo acaba en -en.
___ neue Vermieter ist nett.|Der|Den/Das|El nuevo casero es majo.|«Vermieter» es masculino y es el sujeto: der.
Wir wohnen in einer ___ Stadt. (groß)|großen|große/großer|Vivimos en una ciudad grande.|«in» sin movimiento pide dativo, y ahí el adjetivo acaba en -en.
Er wohnt in einem ___ Haus. (modern)|modernen|modernes/moderner|Vive en una casa moderna.|En dativo con artículo, siempre -en.
Ich spreche mit dem ___ Vermieter. (neu)|neuen|neue/neuer|Hablo con el nuevo casero.|«mit» pide dativo: dem neuen.
Sie lebt in ___ kleinen WG.|einer|eine/einem|Vive en un piso compartido pequeño.|«die WG» en dativo: einer.
Das Zimmer mit ___ großen Fenster ist hell.|dem|das/den|La habitación de la ventana grande es luminosa.|«mit» pide dativo y «das Fenster» pasa a «dem Fenster».`,
dlg: { title: 'Una habitación en Berlín', lines: `
Paul|Hallo! Ich habe die *Anzeige* gelesen. Ist das Zimmer noch frei?|¡Hola! He leído el anuncio. ¿Aún está libre la habitación?
Lea|Ja! Hier ist das Zimmer. Es hat vierzehn *Quadratmeter*.|¡Sí! Esta es la habitación. Tiene catorce metros cuadrados.
Paul|Schön *hell*! Wie hoch ist die Miete?|¡Qué luminosa! ¿Cuánto es el alquiler?
Lea|Vierhundert Euro, mit *Heizung*.|Cuatrocientos euros, con calefacción.
Paul|Und wer wohnt hier?|¿Y quién vive aquí?
Lea|Ich und ein *netter* Mitbewohner aus Wien.|Yo y un compañero de piso muy majo de Viena.
Paul|Ich nehme das Zimmer! Wann kann ich *kommen*?|¡Me quedo la habitación! ¿Cuándo puedo venir?
Lea|Du kannst am ersten Mai *einziehen*.|Puedes instalarte el uno de mayo.`, qs: `
¿Cuánto cuesta la habitación?|400 euros|140 euros|500 euros
¿Cuántas personas viven ya allí?|Dos|Una|Tres` } });

Z.unit({ id: 'u38', t: 'Currículum', goal: 'Trabajo, causas y lo que tuviste que hacer',
cards: [
{ t: 'deshalb y trotzdem', b: `
**deshalb** es «por eso» y **trotzdem** es «aun así». Ocupan el primer lugar de su frase, así que detrás va el **verbo** y luego el sujeto.
> Ich bin krank, deshalb bleibe ich zu Hause. | Estoy enfermo, por eso me quedo en casa.
> Ich bin krank, trotzdem arbeite ich. | Estoy enfermo; aun así, trabajo.
= Conector | Verbo
= weil, dass, wenn, ob | al final
= deshalb, trotzdem | justo detrás
! No es «deshalb ich bleibe». Compara: …, deshalb **bleibe ich**; pero …, weil ich **krank bin**.` },
{ t: 'Pude, tuve que, quise', b: `
En pasado, los verbos modales no suelen usar el Perfekt: usan el Präteritum. Pierden la diéresis y añaden **-te**.
= Persona | können · müssen · wollen
= ich, er, sie | konn**te** · muss**te** · woll**te**
= du | konn**test** · muss**test** · woll**test**
= wir, sie, Sie | konn**ten** · muss**ten** · woll**ten**
= ihr | konn**tet** · muss**tet** · woll**tet**
> Gestern musste ich arbeiten. | Ayer tuve que trabajar.
! «er konnte» no lleva -t al final: ich y er son iguales, también en pasado.` }],
words: `
deshalb||por eso / por lo tanto / por ello|Ich habe Hunger, deshalb koche ich.|Tengo hambre, por eso cocino.
trotzdem||aun así / a pesar de todo / sin embargo / de todos modos|Es regnet, trotzdem gehen wir.|Llueve, {aun así/sin embargo/pero aun así/a pesar de todo/pero} vamos. // Llueve; vamos de todos modos.
der Beruf|Berufe|la profesión / el oficio|Was sind Sie von Beruf?|¿A qué se {dedica/dedican}? // ¿Cuál es su profesión? // ¿En qué {trabaja/trabajan} [usted/ustedes]? // ¿Qué profesión {tiene/tienen}?
der Chef|Chefs|el jefe|Mein Chef ist sehr freundlich.|Mi jefe es muy amable.
die Chefin|Chefinnen|la jefa|Die Chefin hat keine Zeit.|La jefa no tiene tiempo.
die Firma|Firmen|la empresa / la compañía|Die Firma ist in Hamburg.|La empresa está en Hamburgo.
das Büro|Büros|la oficina / el despacho|Ich bin noch im Büro.|Todavía estoy en {la oficina/el despacho}. // Aún estoy en {la oficina/el despacho}. // Sigo en {la oficina/el despacho}.
der Kollege|Kollegen|el compañero de trabajo / el colega / el compañero|Ein Kollege hilft mir.|Un {compañero/colega/compañero de trabajo} me ayuda.
die Kollegin|Kolleginnen|la compañera de trabajo / la colega / la compañera|Meine Kollegin heißt Marie.|Mi {compañera/colega/compañera de trabajo} se llama Marie.
die Stelle|Stellen|el puesto de trabajo / el puesto / el empleo|Sie hat eine neue Stelle.|[Ella] tiene {un puesto nuevo/un nuevo puesto/un empleo nuevo/un nuevo empleo/un trabajo nuevo/un nuevo trabajo/un puesto de trabajo nuevo/un nuevo puesto de trabajo}.
bewerben||solicitar (un puesto) / solicitar / presentarse|Ich bewerbe mich um die Stelle.|{Solicito/Me presento para/Me postulo para/Me presento a/Opto a} {el puesto/el empleo/el puesto de trabajo}.
die Bewerbung|Bewerbungen|la solicitud de trabajo / la solicitud / la candidatura|Schicken Sie uns Ihre Bewerbung!|¡Envíenos su {solicitud/candidatura/solicitud de trabajo}! // ¡Mándenos su {solicitud/candidatura/solicitud de trabajo}!
verdienen||ganar (dinero) / ganar / merecer|Er verdient nicht viel.|[Él] no gana mucho.
das Gehalt|Gehälter|el sueldo / el salario|Das Gehalt ist gut.|El {sueldo/salario} es bueno. // El {sueldo/salario} está bien.
das Praktikum|Praktika|las prácticas|Im Sommer mache ich ein Praktikum.|En verano hago [unas] prácticas.
die Erfahrung|Erfahrungen|la experiencia|Ich habe noch keine Erfahrung.|{Todavía/Aún} no tengo experiencia.
die Karriere|Karrieren|la carrera profesional / la carrera|Karriere ist nicht alles.|La carrera [profesional] no lo es todo.
der Ingenieur|Ingenieure|el ingeniero|Mein Onkel ist Ingenieur.|Mi tío es ingeniero.
die Ingenieurin|Ingenieurinnen|la ingeniera|Anna will Ingenieurin werden.|Anna quiere ser ingeniera.
der Anwalt|Anwälte|el abogado|Der Anwalt arbeitet zu viel.|El abogado trabaja demasiado.
die Anwältin|Anwältinnen|la abogada|Ich spreche mit der Anwältin.|Hablo con la abogada.
das Gespräch|Gespräche|la conversación / la charla / la entrevista|Das Gespräch war kurz.|La {conversación/charla/entrevista} fue {corta/breve}.
arbeitslos||en paro / desempleado / parado / desempleada / parada|Sie ist seit Mai arbeitslos.|[Ella] está {en paro/desempleada/parada/en el paro} desde mayo. // [Ella] lleva {en paro/desempleada/en el paro} desde mayo.
selbstständig||autónomo / independiente / autónoma|Mein Vater ist selbstständig.|Mi padre es {autónomo/independiente}.
kündigen||dejar el trabajo / despedir / dimitir / rescindir|Ich möchte kündigen.|{Quiero/Quisiera/Me gustaría/Querría} {dejar el trabajo/dimitir/dejar mi trabajo}.`,
sents: `
Ich bin müde, deshalb gehe ich nach Hause.|Estoy {cansado/cansada}, por eso {voy/me voy} a casa.|«deshalb» ocupa el lugar 1; luego van el verbo y el sujeto.
Er ist krank, trotzdem arbeitet er.|[Él] está {enfermo/malo}, {aun así/sin embargo/pero aun así/a pesar de todo/pero} trabaja. // [Él] está {enfermo/malo}; trabaja de todos modos.
Gestern musste ich lange arbeiten.|Ayer {tuve/he tenido} que trabajar {mucho/mucho tiempo/hasta tarde/muchas horas}.
Als Kind wollte ich Arzt werden.|De {pequeño/pequeña/niño/niña} quería ser {médico/doctor}. // Cuando era {pequeño/pequeña/niño/niña} quería ser {médico/doctor}.|El oficio va sin artículo, como en español.
Wir konnten nicht kommen.|No pudimos {venir/ir}. // No podíamos {venir/ir}. // No hemos podido {venir/ir}.
Die Arbeit ist anstrengend, aber interessant.|El trabajo es {cansado/agotador/duro}, pero interesante.
Sie verdient wenig, deshalb sucht sie eine neue Stelle.|[Ella] gana poco, por eso busca {un puesto nuevo/un nuevo puesto/un empleo nuevo/un nuevo empleo/otro trabajo/un trabajo nuevo/un nuevo trabajo/otro empleo/otro puesto}.
Konntest du gestern schlafen?|¿{Pudiste/Has podido/Podías} dormir ayer?
Ich habe keine Erfahrung, trotzdem bewerbe ich mich.|No tengo experiencia, {aun así/sin embargo/pero aun así/a pesar de todo/pero} {me presento/lo solicito/presento mi solicitud/envío mi solicitud/envío una solicitud/me postulo}.
Paul macht ein Praktikum in einer kleinen Firma.|Paul hace [unas] prácticas en una {empresa pequeña/pequeña empresa}.
Musstet ihr am Samstag arbeiten?|¿{Tuvisteis/Teníais/Habéis tenido} que trabajar el sábado?
Meine Chefin wollte mit mir sprechen.|Mi jefa {quería/quiso} hablar conmigo.`,
drills: `
Es ist kalt, deshalb ___ einen Mantel.|trage ich|ich trage/trägt ich|Hace frío, por eso llevo abrigo.|Tras «deshalb» viene el verbo, y después el sujeto.
Ich bin krank, ___ bleibe ich zu Hause.|deshalb/deswegen/darum|trotzdem/weil|Estoy enfermo, por eso me quedo en casa.|Es la consecuencia lógica: deshalb.
Es regnet, ___ spielen wir Fußball.|trotzdem/dennoch|deshalb/weil|Llueve, aun así jugamos al fútbol.|Va en contra de lo esperado: trotzdem.
Ich lerne viel, ___ ich eine Prüfung habe.|weil|deshalb/trotzdem|Estudio mucho porque tengo un examen.|El verbo está al final, y eso solo pasa con «weil».
Er verdient viel, trotzdem ___ er nicht glücklich.|ist|sind/hat|Gana mucho, aun así no es feliz.|Detrás de «trotzdem» va el verbo, que concuerda con «er».
Gestern ___ ich arbeiten. (müssen)|musste|muss/müsste|Ayer tuve que trabajar.|En pasado, «müssen» pierde la diéresis: musste.
Wir ___ nicht schlafen. (können)|konnten|können/konnte|No pudimos dormir.|Con «wir» el pasado acaba en -ten: konnten.
Was ___ du als Kind werden? (wollen)|wolltest|willst/wollte|¿Qué querías ser de pequeño?|Con «du» el pasado acaba en -test.
Er ___ nicht kommen. (können)|konnte|konntet/kann|No pudo venir.|En pasado, «er» y «ich» tienen la misma forma: konnte.
Ihr ___ lange warten. (müssen)|musstet|mussten/müsst|Tuvisteis que esperar mucho.|Con «ihr» el pasado acaba en -tet.`,
dlg: { title: 'La entrevista', lines: `
Chefin|Guten Tag, Herr Müller. *Warum* möchten Sie hier arbeiten?|Buenos días, señor Müller. ¿Por qué quiere trabajar aquí?
Lukas|Weil ich Technik interessant *finde*.|Porque la tecnología me parece interesante.
Chefin|Haben Sie schon *Erfahrung*?|¿Ya tiene experiencia?
Lukas|Ja, ich habe ein *Praktikum* gemacht.|Sí, he hecho unas prácticas.
Chefin|Wie war das?|¿Qué tal?
Lukas|Anstrengend! Ich *musste* früh aufstehen.|¡Cansado! Tenía que levantarme pronto.
Chefin|Wollten Sie trotzdem bleiben?|¿Aun así quería quedarse?
Lukas|Ja, *deshalb* bin ich heute hier!|¡Sí, por eso estoy hoy aquí!`, qs: `
¿Qué experiencia tiene Lukas?|Unas prácticas|Ninguna|Cinco años de trabajo
¿Qué le resultaba cansado?|Madrugar|El jefe|Viajar` } });

Z.unit({ id: 'u39', t: 'El mundo que viene', goal: 'Habla del futuro y de lo que harías',
cards: [
{ t: 'werden: el futuro', b: `
**werden** en segundo lugar y el infinitivo **al final**: así se hace el futuro.
= Persona | werden
= ich / du | **werde** / **wirst**
= er, sie, es | **wird**
= wir, sie, Sie | **werden**
= ihr | **werdet**
> Ich werde in Berlin studieren. | Estudiaré en Berlín.
Con una palabra de tiempo basta el presente: Morgen **komme** ich.
! Solo, sin otro verbo, «werden» es «hacerse, ponerse»: Er wird Arzt (será médico), es wird kalt (empieza a hacer frío). «wollen» es querer, no futuro.` },
{ t: 'Podría, haría, querría', b: `
Para pedir con educación o imaginar cosas:
= Persona | würde · könnte · hätte
= ich, er, sie | würd**e** · könnt**e** · hätt**e**
= du | würd**est** · könnt**est** · hätt**est**
= wir, sie, Sie | würd**en** · könnt**en** · hätt**en**
> Könnten Sie mir helfen? | ¿Podría ayudarme?
> Ich würde gern reisen. | Me gustaría viajar.
«Me gustaría hacer algo» es **ich würde gern** + infinitivo al final.
! Los puntos lo cambian todo: k**o**nnte es «pude» y k**ö**nnte es «podría».` }],
words: `
werden||hacerse / volverse / convertirse en / llegar a ser / ponerse|Er will Lehrer werden.|[Él] quiere ser {profesor/maestro}. // [Él] quiere hacerse {profesor/maestro}.
die Zukunft|-|el futuro|Die Zukunft ist spannend.|El futuro es {emocionante/apasionante/interesante}.
irgendwann||en algún momento / algún día|Irgendwann lerne ich das.|{Algún día/En algún momento} {aprenderé eso/lo aprenderé/aprendo eso/aprenderé esto}.
bestimmt||seguramente / seguro que / sin duda|Du schaffst das bestimmt.|{Seguro que/Seguramente/Sin duda} {lo consigues/lo consigues tú/lo conseguirás/lo logras/lo lograrás}. // Lo conseguirás seguro.
wahrscheinlich||probablemente / probable|Wahrscheinlich kommt er später.|Probablemente {venga/viene/vendrá} más tarde. // Probablemente [él] {llegue/llega/llegará} más tarde.
der Laptop|Laptops|el portátil / el ordenador portátil|Mein Laptop ist zu langsam.|Mi {portátil/ordenador portátil} {es/va} demasiado lento.
das Internet|-|el internet / internet|Das Internet ist heute langsam.|{Internet/El internet} hoy {va/está/es} {lento/lenta}.
die App|Apps|la aplicación / la app|Die App ist einfach.|La {aplicación/app} es {fácil/sencilla/simple}.
online||en línea / conectado / por internet / online|Ich kaufe oft online.|{A menudo/Muchas veces} compro {por internet/en línea/en internet/online}. // Compro {a menudo/mucho} {por internet/en línea/en internet/online}.
die E-Mail|E-Mails|el correo electrónico / el correo / el email / el e-mail|Ich schreibe dir eine E-Mail.|Te escribo un {correo/correo electrónico/email/e-mail}.
der Bildschirm|Bildschirme|la pantalla|Der Bildschirm ist schwarz.|La pantalla está negra. // La pantalla está en negro.
funktionieren||funcionar|Das Handy funktioniert nicht.|El móvil no funciona.
kaputt||roto / estropeado / rota / estropeada|Die Lampe ist kaputt.|La lámpara está {rota/estropeada}.
reparieren||reparar / arreglar|Kannst du das reparieren?|¿{Puedes repararlo/Puedes arreglarlo/Lo puedes reparar/Lo puedes arreglar/Puedes reparar eso/Puedes arreglar eso/Puedes reparar esto/Puedes arreglar esto}?
das Passwort|Passwörter|la contraseña|Das Passwort ist falsch.|La contraseña {es incorrecta/está mal/no es correcta/es errónea}.
speichern||guardar (un archivo) / guardar|Du musst den Text speichern.|Tienes que guardar el texto. // Debes guardar el texto.
löschen||borrar / eliminar|Lösch bitte das Foto!|¡{Borra/Elimina} la foto, por favor! // ¡Por favor, {borra/elimina} la foto!
herunterladen||descargar / bajar / descargarse|Ich will die App herunterladen.|Quiero {descargar/bajar/descargarme/bajarme} la {aplicación/app}. // Me quiero {descargar/bajar} la {aplicación/app}.
der Roboter|Roboter|el robot|Der Roboter kann sprechen.|El robot {puede/sabe} hablar.
die Technik|Techniken|la tecnología / la técnica|Die Technik hilft uns.|La {tecnología/técnica} nos ayuda.
erfinden||inventar|Wer hat das erfunden?|¿Quién ha inventado {eso/esto}? // ¿Quién inventó {eso/esto}? // ¿Quién lo {inventó/ha inventado}?
die Umwelt|-|el medio ambiente|Das ist gut für die Umwelt.|{Eso/Esto} es bueno para el medio ambiente. // Es bueno para el medio ambiente.
das Klima|-|el clima|Das Klima ist hier warm.|El clima aquí es cálido.
verändern||cambiar (algo) / cambiar / transformar|Handys verändern unser Leben.|Los móviles {cambian/están cambiando/transforman} {nuestra vida/nuestras vidas}.
die Erde|-|la Tierra / la tierra|Die Erde ist rund.|La Tierra es redonda.`,
sents: `
Ich werde in Deutschland studieren.|{Estudiaré/Voy a estudiar} en Alemania.|El infinitivo va al final: werde … studieren.
Was wirst du nach dem Abitur machen?|¿Qué {harás/vas a hacer} después {del bachillerato/de la selectividad}?
Ich würde gern in Wien leben.|Me gustaría vivir en Viena.
Könnten Sie mir bitte helfen?|¿{Podría/Podrían} ayudarme, por favor? // ¿Me {podría/podrían} ayudar, por favor?
Er wird bestimmt Ingenieur.|{Seguro que/Seguramente/Sin duda} [él] {será/va a ser/se hace/llegará a ser/se hará/acaba siendo} ingeniero.|Sin otro verbo, «werden» es «hacerse».
Roboter werden viele Arbeiten machen.|Los robots {harán/van a hacer} muchos trabajos.
Es wird kalt, nimm deine Jacke mit!|{Empieza a hacer/Está empezando a hacer/Se está poniendo/Va a hacer/Hará} frío, ¡{llévate/coge} {la chaqueta/tu chaqueta/la cazadora/tu cazadora}!
Mein Handy ist kaputt, könntest du es reparieren?|Mi móvil está {roto/estropeado}, ¿{podrías repararlo/podrías arreglarlo/lo podrías reparar/lo podrías arreglar}? // Se me ha {roto/estropeado} el móvil, ¿{podrías repararlo/podrías arreglarlo/lo podrías reparar/lo podrías arreglar}?
Wir müssen die Umwelt schützen.|{Tenemos que/Debemos} proteger el medio ambiente.
Ich hätte gern einen neuen Laptop.|{Me gustaría tener/Quisiera/Querría/Me gustaría} un {portátil nuevo/nuevo portátil/ordenador portátil nuevo}.
Werdet ihr morgen kommen?|¿{Vendréis/Vais a venir} mañana?
Vielleicht wird alles besser.|Quizá todo {mejore/mejora/mejorará}. // Quizá todo {vaya/irá/va} {mejor/a mejor/a ir mejor}. // Quizá {mejore/mejorará} todo.`,
drills: `
Ich ___ in Berlin studieren. (werden)|werde|will/wird|Estudiaré en Berlín.|El futuro es «werden» más infinitivo. «will» sería «quiero».
Was ___ du morgen machen? (werden)|wirst|werdest/wird|¿Qué harás mañana?|«werden» es irregular: du wirst, er wird.
Anna ___ Medizin studieren. (werden)|wird|werdet/wirdet|Anna estudiará Medicina.|Con er, sie y es: wird.
Wir werden ein Haus ___.|kaufen|kauft/gekauft|Compraremos una casa.|Con «werden» el otro verbo va al final en infinitivo.
Es ___ kalt. Mach das Fenster zu! (werden)|wird|werde/wirst|Empieza a hacer frío. ¡Cierra la ventana!|Sin otro verbo, «werden» indica un cambio: es wird kalt.
___ Sie mir helfen, bitte? (können)|Könnten|Konnten/Könnte|¿Podría ayudarme, por favor?|Para pedir con educación, «könnte» con diéresis. Con «Sie»: könnten.
Ich würde gern nach Wien ___.|fahren|fahre/gefahren|Me gustaría ir a Viena.|Detrás de «würde gern», el infinitivo va al final.
Ich ___ gern Klavier spielen.|würde|werde/wurde|Me gustaría tocar el piano.|«Me gustaría» es «ich würde gern»; «werde» sería futuro.
Was ___ du machen? (würde)|würdest|würde/wirst|¿Qué harías?|Con «du» se añade -st: würdest.
Ich ___ gern einen Kaffee. (haben)|hätte|hatte/habe|Quisiera un café.|«hätte gern» pide con educación; «hatte» es «tenía».`,
dlg: { title: 'Dentro de diez años', lines: `
Marie|Was *wirst* du in zehn Jahren machen?|¿Qué harás dentro de diez años?
Paul|Ich werde *Roboter* bauen!|¡Construiré robots!
Marie|Wirklich? Und was können sie dann?|¿En serio? ¿Y qué sabrán hacer?
Paul|Sie werden kochen und das Haus *putzen*.|Cocinarán y limpiarán la casa.
Marie|Super! Dann *würde* ich gern einen kaufen.|¡Genial! Entonces me gustaría comprar uno.
Paul|Und du? Was *möchtest* du machen?|¿Y tú? ¿Qué quieres hacer?
Marie|Ich werde etwas für das *Klima* tun.|Haré algo por el clima.
Paul|Das ist wichtig. Ich helfe dir!|Eso es importante. ¡Te ayudo!`, qs: `
¿Qué quiere construir Paul?|Robots|Casas|Coches
¿A qué quiere dedicarse Marie?|A algo por el clima|A cocinar|A limpiar casas` } });

Z.unit({ id: 'u40', t: 'Sueños y metas', goal: 'Cuenta tus sueños y cierra el nivel A2',
cards: [
{ t: '¿Dónde va el verbo?', b: `
Todo el orden de palabras que has visto, en una tabla:
= Tipo de frase | Verbo conjugado
= normal, wann?, wo? | 2.º lugar
= pregunta de sí o no | 1.º lugar
= weil, dass, wenn, ob | al final
= deshalb, trotzdem | justo detrás
Infinitivos, participios y prefijos cierran la frase:
> Ich will das schaffen. | Quiero conseguirlo.
> Ich habe viel gelernt. | He aprendido mucho.
Y con todo a la vez:
> Wenn ich Zeit habe, werde ich reisen. | Si tengo tiempo, viajaré.
! Ante la duda, busca primero el verbo y colócalo; el resto se ordena solo.` },
{ t: 'Los casos, de un vistazo', b: `
= Género | Sujeto | Directo | Dativo
= masc. | der | **den** | dem
= fem. | die | die | **der**
= neutro | das | das | dem
= plural | die | die | **den** + -n
**Acusativo**: complemento directo, für, ohne, durch, gegen.
**Dativo**: a quién, mit, von, zu, bei, aus, nach, seit.
Con **in, an, auf**: ¿adónde? acusativo; ¿dónde? dativo.
> Ich gehe in den Park. | Voy al parque.
> Ich bin im Park. | Estoy en el parque.
! Aprende cada nombre con su artículo: es la mitad del trabajo.` }],
words: `
die Hoffnung|Hoffnungen|la esperanza|Es gibt noch Hoffnung.|{Todavía/Aún} hay {esperanza/esperanzas}.
aufgeben||rendirse / abandonar / renunciar|Du darfst nicht aufgeben!|¡No {debes/puedes/te puedes} {rendirte/abandonar/rendir}! // ¡No te rindas!
das Ziel|Ziele|la meta / el objetivo / el destino|Was ist dein Ziel?|¿Cuál es tu {meta/objetivo}?
erreichen||alcanzar / conseguir / lograr|Du kannst alles erreichen.|Puedes {alcanzarlo/conseguirlo/lograrlo} todo. // Lo puedes {alcanzar/conseguir/lograr} todo. // Puedes {conseguir/lograr/alcanzar} {todo/cualquier cosa}.
der Wunsch|Wünsche|el deseo|Ich habe einen Wunsch.|Tengo un deseo.
das Ausland|-|el extranjero|Ich möchte im Ausland leben.|{Quiero/Quisiera/Me gustaría/Querría} vivir en el extranjero.
das Leben|Leben|la vida|Das Leben ist schön.|La vida es {bella/bonita/hermosa}.
versuchen||intentar / probar|Ich versuche es noch einmal.|Lo intento {otra vez/una vez más/de nuevo}. // Vuelvo a intentarlo. // Lo vuelvo a intentar.
schaffen||conseguir (lograr) / lograr / conseguir / poder con|Wir schaffen das!|¡{Lo conseguiremos/Lo lograremos/Lo conseguimos/Podemos/Podemos con ello/Podemos con esto/Podemos con eso/Podemos hacerlo}!
entscheiden||decidir|Du kannst selbst entscheiden.|Puedes decidir tú {mismo/misma}. // Puedes decidir por ti {mismo/misma}. // Tú {mismo/misma} puedes decidir.
die Entscheidung|Entscheidungen|la decisión|Das war eine gute Entscheidung.|{Esa/Esta/Eso} {fue/ha sido/era} una buena decisión. // {Fue/Ha sido} una buena decisión.
die Möglichkeit|Möglichkeiten|la posibilidad / la oportunidad / la opción|Es gibt viele Möglichkeiten.|Hay muchas {posibilidades/oportunidades/opciones}.
stolz||orgulloso / orgullosa|Ich bin stolz auf dich.|Estoy {orgulloso/orgullosa} de ti.
der Schritt|Schritte|el paso|Das ist der erste Schritt.|{Es/Ese es/Este es/Eso es/Esto es} el primer paso.
der Mut|-|el valor / la valentía / el coraje|Dafür brauchst du Mut.|Para eso {necesitas/hace falta/hay que tener} {valor/valentía/coraje}.
weitermachen||seguir / continuar|Du musst weitermachen!|¡Tienes que {seguir/continuar/seguir adelante}! // ¡Debes {seguir/continuar/seguir adelante}!
der Fortschritt|Fortschritte|el progreso / el avance|Du machst große Fortschritte.|{Haces/Estás haciendo} grandes {progresos/avances}. // Progresas mucho. // Avanzas mucho.
fließend||con fluidez / fluido / fluida|Bald sprichst du fließend Deutsch.|Pronto {hablarás/hablas} alemán {con fluidez/fluido/fluidamente}. // Pronto {hablarás/hablas} con fluidez alemán.
verbessern||mejorar (algo) / mejorar / corregir|Ich will mein Deutsch verbessern.|Quiero mejorar mi alemán.
die Chance|Chancen|la oportunidad / la ocasión|Das ist deine Chance!|¡{Es/Esta es/Esa es} tu oportunidad!
die Angst|Ängste|el miedo|Hab keine Angst!|¡No tengas miedo!
eines Tages||algún día / un día|Eines Tages fahre ich nach Berlin.|{Algún día/Un día} {iré/voy/viajaré} a Berlín.
der Moment|Momente|el momento|Einen Moment, bitte!|¡Un {momento/momentito}, por favor!
gemeinsam||juntos / en común / juntas / común|Wir lernen gemeinsam.|{Estudiamos/Aprendemos} {juntos/juntas}.
überall||en todas partes / por todas partes / en todos lados / por todos lados|Hier sind überall Leute.|Aquí hay gente {por todas partes/en todas partes/por todos lados/en todos lados}.`,
sents: `
Eines Tages werde ich in Berlin wohnen.|{Algún día/Un día} {viviré/voy a vivir} en Berlín.
Ich bin stolz, weil ich viel gelernt habe.|Estoy {orgulloso/orgullosa} porque {he aprendido/aprendí/he estudiado} mucho.
Wenn du weitermachst, wirst du dein Ziel erreichen. // Du wirst dein Ziel erreichen, wenn du weitermachst.|Si {sigues/continúas/sigues adelante}, {alcanzarás/conseguirás/lograrás/vas a alcanzar/vas a conseguir} tu {meta/objetivo}.
Ich träume von einem kleinen Haus am Meer.|Sueño con una {casa pequeña/pequeña casa/casita} {junto al/en el/al lado del/frente al/cerca del} mar.
Ich weiß noch nicht, ob ich im Ausland studiere.|{Todavía/Aún} no sé si {estudiar/estudiaré/voy a estudiar/estudio} en el extranjero. // No sé {todavía/aún} si {estudiar/estudiaré/voy a estudiar/estudio} en el extranjero.
Es war schwierig, trotzdem haben wir es geschafft.|{Fue/Era/Ha sido} {difícil/complicado}, {aun así/sin embargo/pero aun así/a pesar de todo/pero} lo {hemos conseguido/hemos logrado/conseguimos/logramos}.
Hast du dich schon entschieden?|¿Ya te has decidido? // ¿Te has decidido ya? // ¿Ya te decidiste? // ¿Ya lo has decidido?
Ich glaube, dass das die beste Entscheidung war. // Ich glaube, das war die beste Entscheidung.|Creo que {esa/esta/eso/esto} {fue/ha sido/era} la mejor decisión. // Creo que {fue/ha sido} la mejor decisión.
Früher hatte ich Angst vor der Grammatik.|Antes [le] tenía miedo a la gramática. // Antes me daba miedo la gramática.|«tener miedo a» es «Angst haben vor» con dativo.
Ich möchte mein Deutsch verbessern, deshalb übe ich jeden Tag.|{Quiero/Quisiera/Me gustaría/Querría} mejorar mi alemán, por eso practico {todos los días/cada día}.
Alles ist möglich, wenn man es versucht.|Todo es posible {si/cuando} {se intenta/uno lo intenta/lo intentas}.
Das ist nicht das Ende, sondern der Anfang.|{Esto/Eso/Este/Ese} no es el {final/fin}, sino el {principio/comienzo/inicio}. // No es el {final/fin}, sino el {principio/comienzo/inicio}.`,
drills: `
Ich lerne Deutsch, weil ich im Ausland ___.|arbeiten will|will arbeiten/arbeiten wollen|Aprendo alemán porque quiero trabajar en el extranjero.|Con «weil», el verbo conjugado, «will», es la última palabra.
Wenn ich Zeit habe, ___ dir.|helfe ich|ich helfe/helfen ich|Si tengo tiempo, te ayudo.|Después de la frase con «wenn», empieza el verbo.
Ich hoffe, dass wir es ___.|schaffen|schafft/schaffe|Espero que lo consigamos.|Con «dass», el verbo va al final y concuerda con «wir».
Ich habe mein Ziel ___. (erreichen)|erreicht|erreichen/geerreicht|He alcanzado mi meta.|Los verbos que empiezan por er-, be- o ver- no llevan ge- en el participio.
Ich war müde, ___ habe ich weitergemacht.|trotzdem/dennoch|deshalb/weil|Estaba cansado, aun así seguí.|Es lo contrario de lo que se espera: trotzdem.
Ich träume von ___ Reise.|einer|eine/einen|Sueño con un viaje.|«von» pide dativo y «Reise» es femenino: einer.
Wir gehen in ___ Park.|den|dem/der|Vamos al parque.|¿Adónde? Hay movimiento: acusativo, den.
Wir sitzen in ___ Park.|dem|den/das|Estamos sentados en el parque.|¿Dónde? No hay movimiento: dativo, dem.
Das Geschenk ist für ___ Freund. (mein)|meinen|meinem/mein|El regalo es para mi amigo.|«für» siempre pide acusativo: meinen.
Er hat ein großes ___.|Ziel|Traum/Entscheidung|Tiene una gran meta.|«großes» acaba en -s: el nombre es neutro, das Ziel.`,
dlg: { title: '¡A2 completado!', lines: `
Anna|Wir haben es *geschafft*! Der A2-Kurs ist fertig.|¡Lo hemos conseguido! El curso A2 está terminado.
Lukas|Ich bin so *stolz* auf uns!|¡Estoy tan orgulloso de nosotros!
Anna|Am *Anfang* konnte ich nur «Hallo» sagen.|Al principio solo sabía decir «hola».
Lukas|Und jetzt? Was wirst du machen?|¿Y ahora? ¿Qué harás?
Anna|Ich werde weiter üben, *weil* ich nach Wien fahren will.|Seguiré practicando, porque quiero ir a Viena.
Lukas|Hast du keine *Angst*?|¿No tienes miedo?
Anna|Nein! Wenn ich einen Fehler mache, *lerne* ich etwas.|¡No! Si cometo un error, aprendo algo.
Lukas|Das ist die richtige Idee!|¡Esa es la idea correcta!`, qs: `
¿Por qué seguirá practicando Anna?|Quiere ir a Viena|Tiene un examen|Se lo pide Lukas
¿Qué piensa Anna de los errores?|Que sirven para aprender|Que dan miedo|Que hay que evitarlos` } });

Z.addVerbs(`
vermieten|alquilar a otro||hat vermietet|37
ein·ziehen|instalarse||ist eingezogen|37
auf·geben|rendirse|gib|hat aufgegeben|40
tragen|llevar puesto|träg|hat getragen|36
an·probieren|probarse ropa||hat anprobiert|36
um·ziehen|mudarse||ist umgezogen|37
unterschreiben|firmar||hat unterschrieben|37
bewerben|solicitar un puesto|bewirb|hat beworben|38
verdienen|ganar dinero||hat verdient|38
kündigen|dejar el trabajo||hat gekündigt|38
werden|hacerse, volverse|werde,wirst,wird,werden,werdet,werden|ist geworden|39
funktionieren|funcionar||hat funktioniert|39
reparieren|reparar||hat repariert|39
speichern|guardar||hat gespeichert|39
löschen|borrar||hat gelöscht|39
herunter·laden|descargar|läd|hat heruntergeladen|39
erfinden|inventar||hat erfunden|39
verändern|cambiar||hat verändert|39
erreichen|alcanzar||hat erreicht|40
versuchen|intentar||hat versucht|40
schaffen|conseguir||hat geschafft|40
entscheiden|decidir||hat entschieden|40
weiter·machen|seguir||hat weitergemacht|40
verbessern|mejorar||hat verbessert|40
`);
// Präteritum de los modales: se declaran en U4
[['können', 'konnte,konntest,konnte,konnten,konntet,konnten'], ['müssen', 'musste,musstest,musste,mussten,musstet,mussten'], ['wollen', 'wollte,wolltest,wollte,wollten,wolltet,wollten']]
  .forEach(([v, f]) => { if (Z.verbs[v]) Z.addPast(v + '|' + f + '|38'); });
['Müller', 'Lea', 'Hamburg', 'Hamburgo'].forEach(n => Z.proper.add(n));
Z.extraGloss = Object.assign(Z.extraGloss || {}, { blaues: 'azul (neutro)', gruenen: 'verde', grauen: 'gris', bunte: 'de colores', moebeln: 'muebles (dativo)', modernen: 'moderno', vierzehn: 'catorce', text: 'texto', loesch: 'borra (löschen)', mach: 'haz (machen)', hab: 'ten (haben)', eines: 'de un; eines Tages: algún día', tages: 'eines Tages: algún día', a2kurs: 'curso A2', wuerde: 'haría (würde + infinitivo)', wuerdest: 'harías (würde + infinitivo)', wuerden: 'harían, haríamos', koennte: 'podría', koenntest: 'podrías', koennten: 'podría (usted), podríamos', haette: 'tendría; hätte gern: quisiera', haettest: 'tendrías', haetten: 'tendríamos, tendrían',
  roter: 'rojo (masculino)', rote: 'roja, rojos', roten: 'rojo', blauen: 'azul', gruene: 'verde', schwarze: 'negro, negra', schwarzen: 'negros', weisses: 'blanco (neutro)', warmen: 'cálido', schoenes: 'bonito (neutro)', neue: 'nuevo, nueva, nuevos', neuen: 'nuevo, nuevos', netter: 'simpático', enge: 'estrecha', kleine: 'pequeño, pequeña', kleinen: 'pequeño, pequeña', alte: 'viejo, vieja', alten: 'viejo, vieja, viejos', grossen: 'grande', grosses: 'gran, grande (neutro)', grosse: 'grandes', gemuetlicher: 'más acogedor', beste: 'mejor', richtige: 'correcta', fertig: 'terminado, listo', dritten: 'tercero', ersten: 'primero', erste: 'primer',
  meer: 'mar', socken: 'calcetines', lage: 'ubicación', hoch: 'alto', frei: 'libre', mai: 'mayo', herr: 'señor', spannend: 'emocionante', rund: 'redonda', schuetzen: 'proteger', bauen: 'construir', putzen: 'limpiar', etwas: 'algo', klavier: 'piano', reise: 'viaje', selbst: 'uno mismo', sondern: 'sino', erst: 'solo, apenas', weiter: 'seguir (weiter + verbo)', leben: 'vida; vivir', lebt: 'vive', perfekt: 'perfecto', wenig: 'poco', nichts: 'nada', ihren: 'su', vierhundert: 'cuatrocientos', man: 'uno, se (impersonal)' });
