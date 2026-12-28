/* Línea U3 · mismo formato que s1.js (ver tools/CONTENIDO.md) */
Z.section({ id: 's3', line: 'U3', t: 'A la mesa', d: 'Comer, comprar y pedir en un restaurante', c: '#008f85' });

Z.unit({ id: 'u11', t: '¿Qué necesitas?', goal: 'Di qué compras: el acusativo',
cards: [
{ t: 'Der se convierte en den', b: `
Lo que compras, comes o ves es el complemento directo. En alemán va en **acusativo**, y solo cambia el masculino:
= Género | Sujeto | Complemento
= masculino | **der** Käse | **den** Käse
= femenino | **die** Milch | **die** Milch
= neutro | **das** Brot | **das** Brot
= plural | **die** Eier | **die** Eier
> Der Käse ist gut. | El queso es bueno.
> Ich kaufe den Käse. | Compro el queso.
! En español «el queso» no cambia nunca. En alemán pregúntate siempre: ¿hace la acción (**der**) o la recibe (**den**)?` },
{ t: 'Einen, keinen, meinen', b: `
Con «un», «ningún» y los posesivos pasa lo mismo: solo cambia el masculino, que añade **-en**.
= Género | un / una | no… ningún
= masculino | ein**en** Apfel | kein**en** Apfel
= femenino | eine Banane | keine Banane
= neutro | ein Ei | kein Ei
> Ich brauche einen Apfel. | Necesito una manzana.
> Wir haben keinen Zucker. | No tenemos azúcar.
! Con **sein** no hay complemento directo: Das ist **ein** Apfel, no «das ist einen Apfel».` }],
words: `
backen||hacer (en el horno) / hornear|Wir backen einen Kuchen.|{Hacemos/Horneamos} {un pastel/una tarta/un bizcocho}.
das Brot|Brote|el pan|Das Brot ist gut.|El pan {es bueno/está bueno}.
der Käse|-|el queso|Ich kaufe den Käse.|Compro el queso.
die Milch|-|la leche|Ich trinke gern Milch.|Me gusta {beber/tomar} leche. // Me gusta la leche.
der Apfel|Äpfel|la manzana|Der Apfel ist klein.|La manzana es pequeña.
das Ei|Eier|el huevo|Ich brauche ein Ei.|Necesito un huevo.
frisch||fresco / fresca|Das Brot ist frisch.|El pan {es/está} fresco. // El pan es del día.
der Kaffee|Kaffees|el café|Mein Vater trinkt viel Kaffee.|Mi padre {bebe/toma} mucho café.
der Zucker|-|el azúcar|Haben wir Zucker?|¿Tenemos azúcar?
das Fleisch|-|la carne|Anna kauft kein Fleisch.|Anna no compra carne.
die Zitrone|Zitronen|el limón|Ich brauche eine Zitrone.|Necesito un limón.
holen||ir a buscar / ir a por / traer|Ich hole den Kaffee.|{Voy a buscar/Voy a por/Traigo/Voy por} el café.
das Gemüse|-|la verdura / las verduras|Das Gemüse ist frisch.|La verdura {es/está} fresca. // Las verduras {son/están} frescas.
das Obst|-|la fruta|Wir kaufen oft Obst.|Compramos fruta a menudo. // Muchas veces compramos fruta. // Compramos mucha fruta.
lecker||rico / rica / delicioso / deliciosa|Der Kuchen ist lecker!|¡{La tarta/El pastel} está {rica/rico/deliciosa/delicioso/buena/bueno}!
der Tee|Tees|el té|Trinkst du den Tee?|¿Te {bebes/tomas} el té? // ¿{Bebes/Tomas} el té?
der Saft|Säfte|el zumo|Der Saft ist kalt.|El zumo está frío.
die Butter|-|la mantequilla|Wo ist die Butter?|¿Dónde está la mantequilla?
das Essen|-|la comida|Das Essen ist kalt.|La comida está fría.
die Banane|Bananen|el plátano / la banana|Ich brauche drei Bananen.|Necesito tres {plátanos/bananas}.
die Tomate|Tomaten|el tomate|Die Tomate ist frisch.|El tomate {es/está} fresco.
der Kuchen|Kuchen|el pastel / la tarta / el bizcocho|Meine Mutter macht einen Kuchen.|Mi madre hace {un pastel/una tarta/un bizcocho}.
die Kartoffel|Kartoffeln|la patata|Wir kochen Kartoffeln.|{Cocemos/Cocinamos/Hervimos} patatas.
der Reis|-|el arroz|Kochst du den Reis?|¿{Cocinas/Cueces/Haces} [tú] el arroz?
das Salz|-|la sal|Ich brauche das Salz.|Necesito la sal.`,
sents: `
Ich kaufe den Käse und das Brot.|Compro el queso y el pan.|«Käse» es masculino: como complemento directo, der pasa a den.
Der Käse ist lecker.|El queso está {rico/bueno/delicioso}.|Aquí «der Käse» es el sujeto y no cambia.
Brauchst du einen Apfel?|¿Necesitas una manzana?
Wir haben keinen Zucker.|No tenemos azúcar.|Masculino y complemento directo: kein pasa a keinen.
Meine Mutter kauft den Fisch.|Mi madre compra el pescado.
Ich trinke keinen Kaffee.|No {bebo/tomo} café.
Wer holt den Kuchen?|¿Quién {va a buscar/trae/va a por/va por/busca} {el pastel/la tarta/el bizcocho}?
Paul kocht das Gemüse.|Paul {cocina/cuece/hace/hierve} {la verdura/las verduras}.
Wir brauchen Eier, Milch und Butter.|Necesitamos huevos, leche y mantequilla.
Kaufst du heute das Obst?|¿Compras [tú] hoy la fruta?
Lukas hat einen Kuchen und viel Hunger.|Lukas tiene {un pastel/una tarta/un bizcocho} y mucha hambre.
Das ist kein Tee, das ist Kaffee.|{Eso/Esto} no es té, es café. // No es té, es café.|Con «sein» no hay complemento directo: kein, no keinen.`,
drills: `
Ich kaufe ___ Käse.|den|der/das|Compro el queso.|«Käse» es masculino y aquí es complemento directo: den.
___ Käse ist gut.|Der|Den/Das|El queso es bueno.|Aquí el queso es el sujeto de la frase: der.
Wir brauchen ___ Milch.|die|der/den|Necesitamos la leche.|El femenino no cambia en acusativo: die.
Paul holt ___ Kuchen.|den|der/die|Paul va a buscar el pastel.|«der Kuchen» es masculino y complemento directo: den.
Kochst du ___ Fleisch?|das|den/der|¿Cocinas la carne?|El neutro no cambia en acusativo: das.
Ich brauche ___ Apfel.|einen|ein/eine|Necesito una manzana.|«Apfel» es masculino en alemán: einen.
Anna kauft ___ Banane.|eine|einen/ein|Anna compra un plátano.|«Banane» es femenino en alemán: eine.
Das ist ___ Apfel.|ein|einen/eine|Esto es una manzana.|Con «sein» no hay complemento directo: ein.
Wir haben ___ Zucker.|keinen|kein/keine|No tenemos azúcar.|«Zucker» es masculino y complemento directo: keinen.
Ich trinke ___ Kaffee.|meinen|mein/meine|Me bebo mi café.|Los posesivos siguen la misma regla que ein: meinen.`,
dlg: { title: 'La nevera vacía', lines: `
Anna|Ich habe Hunger. Haben wir *Brot*?|Tengo hambre. ¿Tenemos pan?
Lukas|Ja, aber wir haben *keinen* Käse.|Sí, pero no tenemos queso.
Anna|Und Eier? Ich *brauche* zwei Eier.|¿Y huevos? Necesito dos huevos.
Lukas|Nein. Wir haben *einen* Apfel.|No. Tenemos una manzana.
Anna|Einen Apfel? Das ist nicht *viel*!|¿Una manzana? ¡Eso no es mucho!
Lukas|Ich *kaufe* jetzt Brot, Käse und Eier.|Ahora compro pan, queso y huevos.
Anna|Super! Und ich mache den Kaffee.|¡Genial! Y yo hago el café.
Lukas|Wir haben auch keinen Kaffee …|Tampoco tenemos café…`, qs: `
¿Qué hay en casa?|Pan y una manzana|Queso y huevos|Café y pan
¿Quién va a comprar?|Lukas|Anna|Los dos` } });

Z.unit({ id: 'u12', t: '¿Qué comes?', goal: 'Las comidas y los verbos que cambian',
cards: [
{ t: 'De e a i: ich esse, du isst', b: `
Algunos verbos muy usados cambian la vocal, pero solo con **du** y con **er, sie, es**:
= Persona | essen | nehmen | geben
= ich | esse | nehme | gebe
= du | **isst** | **nimmst** | **gibst**
= er, sie, es | **isst** | **nimmt** | **gibt**
= wir / sie, Sie | essen | nehmen | geben
= ihr | esst | nehmt | gebt
> Isst du Fleisch? | ¿Comes carne?
> Er nimmt die Suppe. | Él toma la sopa.
! En español cambian más personas (pido, pides, piden). En alemán, **ich** nunca cambia: ich nehme.` },
{ t: 'De e a ie: du siehst, du liest', b: `
Otros verbos cambian la **e** por **ie**, que suena como una i larga. De nuevo, solo con du y con er, sie, es:
= Persona | sehen (ver) | lesen (leer)
= ich | sehe | lese
= du | **siehst** | **liest**
= er, sie, es | **sieht** | **liest**
= wir / sie, Sie | sehen | lesen
= ihr | seht | lest
> Siehst du den Teller? | ¿Ves el plato?
> Paul liest die Zeitung. | Paul lee el periódico.
! La raíz de «lesen» acaba en -s, así que con «du» solo se añade -t: **du liest**.` }],
words: `
essen||comer|Wir essen oft Fisch.|Comemos pescado a menudo. // Muchas veces comemos pescado. // Comemos mucho pescado.
das Frühstück|Frühstücke|el desayuno|Das Frühstück ist lecker.|El desayuno está {rico/bueno/delicioso}.
nehmen||tomar / coger|Ich nehme einen Kaffee.|{Tomo/Me tomo/Cojo/Tomaré/Quiero} un café.
die Suppe|Suppen|la sopa|Die Suppe ist kalt.|La sopa está fría.
der Salat|Salate|la ensalada / la lechuga|Der Salat ist frisch.|La {ensalada/lechuga} {es/está} fresca.
der Teller|Teller|el plato|Wo ist mein Teller?|¿Dónde está mi plato?
genug||suficiente / bastante|Wir haben genug Brot.|Tenemos {suficiente/bastante} pan. // Tenemos pan {suficiente/bastante/de sobra}.
geben||dar|Ihr gebt immer viel.|Siempre dais mucho.
frühstücken||desayunar|Wir frühstücken zu Hause.|Desayunamos en casa.
das Brötchen|Brötchen|el panecillo|Ich esse ein Brötchen.|{Como/Me como} un panecillo.
das Messer|Messer|el cuchillo|Das Messer ist neu.|El cuchillo es nuevo.
die Gabel|Gabeln|el tenedor|Ich habe keine Gabel.|No tengo tenedor.
der Löffel|Löffel|la cuchara|Brauchst du einen Löffel?|¿Necesitas una cuchara?
sehen||ver|Wir sehen den Mann.|Vemos al {hombre/señor}.
das Mittagessen|Mittagessen|el almuerzo / la comida del mediodía|Wann ist das Mittagessen?|¿{Cuándo/A qué hora} es {el almuerzo/la comida}?
die Nudeln|pl|la pasta / los fideos / los macarrones|Die Nudeln sind lecker.|{La pasta está rica/La pasta está buena/La pasta está deliciosa/Los fideos están ricos/Los fideos están buenos}.
lesen||leer|Wir lesen gern.|Nos gusta leer.
die Zeitung|Zeitungen|el periódico / el diario|Mein Vater liest die Zeitung.|Mi padre lee el {periódico/diario}.
das Glas|Gläser|el vaso|Das Glas ist klein.|El vaso es pequeño.
das Abendessen|Abendessen|la cena|Lukas macht das Abendessen.|Lukas {hace/prepara} la cena.
der Schinken|Schinken|el jamón|Ich kaufe den Schinken.|Compro el jamón.
die Wurst|Würste|la salchicha / el embutido|Die Wurst ist lecker.|La salchicha está {rica/buena/deliciosa}. // El embutido está {rico/bueno}.
die Tasse|Tassen|la taza|Die Tasse ist schön.|La taza es bonita.
satt||lleno (sin hambre) / llena / satisfecho / satisfecha|Danke, ich bin satt.|Gracias, estoy {lleno/llena/satisfecho/satisfecha}.
vergessen||olvidar / olvidarse|Wir vergessen immer das Salz.|Siempre {olvidamos la sal/nos olvidamos la sal/nos olvidamos de la sal/se nos olvida la sal}.`,
sents: `
Was isst du gern?|¿Qué te gusta comer?
Ich esse ein Brötchen und trinke Kaffee.|{Como/Me como} un panecillo y {bebo/tomo} café.
Anna nimmt den Salat.|Anna {toma/coge/pide} la {ensalada/lechuga}.|nehmen es muy irregular: du nimmst, er nimmt.
Isst dein Bruder Fleisch?|¿Come carne tu hermano? // ¿Tu hermano come carne?
Siehst du meine Tasse?|¿Ves mi taza?
Paul liest manchmal die Zeitung.|Paul lee a veces el {periódico/diario}. // A veces Paul lee el {periódico/diario}.
Du vergisst immer den Löffel!|¡Siempre {olvidas/te olvidas/te olvidas de} la cuchara! // ¡Siempre se te olvida la cuchara!|vergessen cambia como essen: du vergisst.
Marie isst keinen Schinken.|Marie no come jamón.
Wann frühstückst du am Sonntag?|¿Cuándo desayunas el domingo? // ¿Cuándo desayunas los domingos? // ¿A qué hora desayunas {el domingo/los domingos}?
Am Abend essen wir oft Suppe.|Por la {noche/tarde} {comemos/cenamos/tomamos} a menudo sopa. // Por la {noche/tarde} {comemos/cenamos/tomamos} sopa a menudo. // Muchas veces {comemos/cenamos/tomamos} sopa por la noche.
Nimmst du Zucker?|¿{Tomas/Quieres/Coges} azúcar?
Mein Vater gibt immer viel.|Mi padre siempre da mucho.`,
drills: `
Du ___ zu viel. (essen)|isst|esst/esse|Comes demasiado.|essen cambia la e por i con «du»: du isst.
Ich ___ die Suppe. (nehmen)|nehme|nimme/nimmt|Tomo la sopa.|Con «ich» la vocal no cambia nunca: ich nehme.
Lukas ___ einen Tee. (nehmen)|nimmt|nehmt/nimmst|Lukas toma un té.|Con er, sie y es: er nimmt, con doble m.
Ihr ___ kein Fleisch. (essen)|esst|isst/essen|No coméis carne.|Con «ihr» la vocal no cambia: ihr esst.
Was ___ du? (geben)|gibst|gebst/gibt|¿Qué das?|geben cambia la e por i: du gibst.
___ du den Teller? (sehen)|Siehst|Sehst/Sieht|¿Ves el plato?|sehen cambia la e por ie: du siehst.
Paul ___ die Zeitung. (lesen)|liest|lest/lese|Paul lee el periódico.|lesen cambia la e por ie: er liest.
Ich ___ kein Glas. (sehen)|sehe|siehe/sieht|No veo ningún vaso.|Con «ich» no hay cambio: ich sehe.
Wir ___ gern. (lesen)|lesen|liesen/lest|Nos gusta leer.|Con «wir» el verbo es igual que el infinitivo.
Marie ___ das Messer. (sehen)|sieht|seht/siehst|Marie ve el cuchillo.|Con er, sie y es: sie sieht.`,
dlg: { title: 'Desayuno en casa de Paul', lines: `
Paul|Guten Morgen! *Nimmst* du Kaffee oder Tee?|¡Buenos días! ¿Tomas café o té?
Marie|Ich *nehme* einen Tee, bitte.|Tomo un té, por favor.
Paul|*Isst* du ein Brötchen?|¿Comes un panecillo?
Marie|Ja, gern. Ich sehe *kein* Messer.|Sí, encantada. No veo ningún cuchillo.
Paul|Oh, ich *vergesse* immer die Messer!|¡Ay, siempre me olvido de los cuchillos!
Marie|Und was *liest* du?|¿Y qué lees?
Paul|Ich lese die Zeitung. Ich lerne Spanisch!|Leo el periódico. ¡Aprendo español!
Marie|Super! Das Frühstück ist sehr lecker.|¡Genial! El desayuno está muy rico.`, qs: `
¿Qué toma Marie?|Té|Café|Zumo
¿Qué ha olvidado Paul?|Los cuchillos|Los panecillos|El periódico` } });

Z.unit({ id: 'u13', t: 'En el supermercado', goal: 'Pregunta qué hay y cuánto cuesta',
cards: [
{ t: 'Es gibt: hay', b: `
**Es gibt** significa «hay» y no cambia: vale para una cosa o para muchas. Lo que hay va siempre en acusativo.
> Es gibt einen Supermarkt. | Hay un supermercado.
> Es gibt heute keinen Fisch. | Hoy no hay pescado.
> Gibt es hier eine Bäckerei? | ¿Hay una panadería aquí?
En las preguntas se da la vuelta: **Gibt es…?**
! No digas «es ist ein Supermarkt» para «hay». Y cuidado con el masculino: es gibt **einen** Markt, no «ein Markt».` },
{ t: 'Cantidades y precios', b: `
Entre la cantidad y el producto no se pone nada. Olvida el «de»:
= Español | Alemán
= un kilo **de** patatas | ein Kilo Kartoffeln
= una botella **de** agua | eine Flasche Wasser
= dos latas **de** tomate | zwei Dosen Tomaten
> Was kostet das? | ¿Cuánto cuesta esto?
> Das kostet zwei Euro zehn. | Cuesta dos euros con diez.
! No traduzcas el «de»: «ein Kilo von Kartoffeln» es un error. Tras un número, «Kilo» y «Euro» no cambian: **zwei Kilo**, **fünf Euro**.` }],
words: `
es gibt||hay|Es gibt heute Fisch.|Hoy hay pescado.
der Supermarkt|Supermärkte|el supermercado|Wo ist der Supermarkt?|¿Dónde está el supermercado?
der Kunde|Kunden|el cliente|Der Kunde bezahlt das Brot.|El cliente paga el pan.
der Verkäufer|Verkäufer|el vendedor / el dependiente|Der Verkäufer ist sehr nett.|El {vendedor/dependiente} es muy {amable/simpático/majo}.
die Flasche|Flaschen|la botella|Ich kaufe eine Flasche Wasser.|Compro una botella de agua.
bezahlen||pagar|Wir bezahlen das Essen.|Pagamos la comida.
die Münze|Münzen|la moneda|Ich habe nur eine Münze.|Solo tengo una moneda. // Tengo solo una moneda.
der Markt|Märkte|el mercado|Der Markt ist am Samstag.|El mercado es el sábado. // El mercado es los sábados.
das Kilo|Kilos|el kilo|Das Kilo kostet drei Euro.|El kilo cuesta tres euros.
etwas||algo / un poco|Brauchst du etwas?|¿Necesitas algo?
nichts||nada|Ich kaufe heute nichts.|Hoy no compro nada.
die Bäckerei|Bäckereien|la panadería|Die Bäckerei ist klein.|La panadería es pequeña.
der Laden|Läden|la tienda|Der Laden ist neu.|La tienda es nueva.
verkaufen||vender|Sie verkaufen Obst und Gemüse.|{Ellos/Ellas/} venden fruta y {verdura/verduras}. // Vende usted fruta y {verdura/verduras}.
der Preis|Preise|el precio|Der Preis ist gut.|El precio es bueno. // El precio está bien.
die Dose|Dosen|la lata|Ich brauche eine Dose Tomaten.|Necesito una lata de {tomate/tomates}.
die Packung|Packungen|el paquete / el envase|Eine Packung Reis, bitte.|Un paquete de arroz, por favor.
offen||abierto / abierta|Ist die Bäckerei offen?|¿Está abierta la panadería? // ¿La panadería está abierta?
das Stück|Stücke|el trozo / la porción / el pedazo / la pieza|Ich nehme ein Stück Kuchen.|{Tomo/Cojo/Me tomo/Quiero} {un trozo/una porción/un pedazo} de {pastel/tarta/bizcocho}.
die Kasse|Kassen|la caja (para pagar) / la caja|Wo ist die Kasse?|¿Dónde está la caja?
die Tüte|Tüten|la bolsa|Brauchen Sie eine Tüte?|¿Necesita [usted] una bolsa? // ¿Necesitan [ustedes] una bolsa?
das Angebot|Angebote|la oferta|Das Angebot ist gut.|La oferta es buena. // La oferta está bien.
das Bier|Biere|la cerveza|Das Bier ist kalt.|La cerveza está fría.
der Wein|Weine|el vino|Der Wein ist teuer.|El vino es caro.
die Schokolade|Schokoladen|el chocolate|Paul isst gern Schokolade.|A Paul le gusta [comer] [el] chocolate.`,
sents: `
Gibt es hier einen Supermarkt?|¿Hay un supermercado aquí? // ¿Hay algún supermercado {aquí/por aquí}? // ¿Hay un supermercado por aquí?|Supermarkt es masculino y tras «es gibt» va en acusativo: einen.
Es gibt heute keinen Fisch.|Hoy no hay pescado.
Was kostet eine Flasche Wasser? // Wie viel kostet eine Flasche Wasser?|¿Cuánto cuesta una botella de agua? // ¿Cuánto vale una botella de agua? // ¿Qué cuesta una botella de agua?
Ich brauche ein Kilo Kartoffeln.|Necesito un kilo de patatas.|Entre la cantidad y el producto no se pone nada.
Der Käse ist hier sehr teuer.|El queso es muy caro aquí. // El queso aquí es muy caro. // Aquí el queso es muy caro.
Wir bezahlen zusammen.|Pagamos {juntos/juntas}.
Gibt es noch Brot?|¿Queda pan? // ¿Todavía hay pan? // ¿Aún hay pan? // ¿Hay todavía pan? // ¿Todavía queda pan? // ¿Aún queda pan? // ¿Hay más pan?|«noch» es «todavía»: ¿todavía hay pan?
Am Sonntag ist der Laden nicht offen.|El domingo la tienda no está abierta. // Los domingos la tienda no está abierta. // El domingo no está abierta la tienda. // Los domingos no está abierta la tienda. // La tienda no está abierta {el domingo/los domingos}.
Marie kauft zwei Dosen Tomaten.|Marie compra dos latas de {tomate/tomates}.
Ich habe nur zehn Euro.|Solo tengo diez euros. // Tengo solo diez euros. // No tengo más que diez euros.
Lukas verkauft sein Handy.|Lukas vende su móvil.
Hier gibt es nichts!|¡Aquí no hay nada!`,
drills: `
Es ___ hier einen Markt.|gibt|ist/hat|Aquí hay un mercado.|«Hay» se dice «es gibt», no «es ist».
Es gibt hier ___ Supermarkt.|einen|ein/der|Aquí hay un supermercado.|Tras «es gibt» va acusativo, y Supermarkt es masculino: einen.
___ hier eine Bäckerei?|Gibt es|Es gibt/Ist es|¿Hay una panadería aquí?|En la pregunta el verbo va primero: gibt es.
Heute gibt es ___ Fisch.|keinen|kein/keine|Hoy no hay pescado.|Fisch es masculino y va en acusativo: keinen.
Es ___ drei Bäckereien.|gibt|geben/sind|Hay tres panaderías.|«es gibt» no cambia aunque haya muchas cosas.
Ein Kilo ___, bitte.|Äpfel|von Äpfel/Apfel|Un kilo de manzanas, por favor.|Sin «de»: la cantidad y el producto van seguidos.
Ich kaufe eine ___ Wasser.|Flasche|Dose/Packung|Compro una botella de agua.|«Flasche» es botella. No la confundas con lata ni con paquete.
Was ___ das?|kostet|gibt/bezahlt|¿Cuánto cuesta eso?|El precio se pregunta con «kosten»: was kostet das?
Zwei ___ Kartoffeln, bitte.|Kilo|Kilos/Stück|Dos kilos de patatas, por favor.|Tras un número, las medidas masculinas y neutras no cambian: zwei Kilo.
Das kostet fünf ___.|Euro|Euros/Preis|Cuesta cinco euros.|Con precios, «Euro» no lleva plural: fünf Euro.`,
dlg: { title: 'En la frutería', lines: `
Verkäufer|Guten Tag! Was *brauchen* Sie?|¡Buenos días! ¿Qué necesita?
Anna|Ein *Kilo* Äpfel, bitte.|Un kilo de manzanas, por favor.
Verkäufer|Gern. Brauchen Sie noch *etwas*?|Con mucho gusto. ¿Necesita algo más?
Anna|Ja. *Gibt* es heute Tomaten?|Sí. ¿Hay tomates hoy?
Verkäufer|Ja, und sie sind sehr *billig*!|Sí, ¡y son muy baratos!
Anna|Super, dann nehme ich zwei Kilo.|Genial, entonces me llevo dos kilos.
Verkäufer|Das *kostet* sechs Euro. Eine Tüte?|Son seis euros. ¿Una bolsa?
Anna|Nein, danke. Hier sind zehn Euro.|No, gracias. Aquí tiene diez euros.`, qs: `
¿Cuántos kilos de tomates compra Anna?|Dos|Uno|Seis
¿Qué no quiere Anna?|Una bolsa|Manzanas|Tomates` } });

Z.unit({ id: 'u14', t: '¿Me conoces?', goal: 'Me, te, lo, nos y más verbos que cambian',
cards: [
{ t: 'Me, te, lo, la…', b: `
Son los pronombres que reciben la acción (acusativo):
= Sujeto | Complemento | Español
= ich / du | **mich** / **dich** | me / te
= er | **ihn** | lo
= sie / es | **sie** / **es** | la / lo
= wir / ihr | **uns** / **euch** | nos / os
= sie / Sie | **sie** / **Sie** | los, las / a usted
> Ich liebe dich. | Te quiero.
> Der Topf? Ich suche ihn. | ¿La olla? La busco.
! El pronombre va **detrás** del verbo: ich sehe **dich**. Y sigue el género alemán: der Topf es **ihn**, aunque digamos «la».` },
{ t: 'De a a ä: du schläfst', b: `
Otros verbos cambian la **a** por **ä**. Como siempre, solo con du y con er, sie, es:
= Persona | schlafen | fahren
= ich | schlafe | fahre
= du | schl**ä**fst | f**ä**hrst
= er, sie, es | schl**ä**ft | f**ä**hrt
= wir / sie, Sie | schlafen | fahren
= ihr | schlaft | fahrt
Igual van **waschen** (du wäschst) y **laufen** (du läufst, er läuft).
> Er schläft viel. | Él duerme mucho.
! Los dos puntos cambian el sonido: ä suena como nuestra e. «Du schlafst» es un error.` }],
words: `
mich||me / a mí|Verstehst du mich?|¿Me entiendes? // ¿Me comprendes?
dich||te / a ti|Ich sehe dich nicht.|No te veo.
rufen||llamar (en voz alta) / llamar a gritos|Wir rufen den Hund.|Llamamos al perro.
schlafen||dormir|Meine Eltern schlafen noch.|Mis padres {todavía duermen/duermen todavía/aún duermen/todavía están durmiendo/aún están durmiendo/siguen durmiendo}.
stören||molestar|Stören wir euch?|¿Os molestamos?
der Kühlschrank|Kühlschränke|la nevera / el frigorífico / el refrigerador|Der Kühlschrank ist neu.|La nevera es nueva. // El frigorífico es nuevo.
ihn||lo (a él) / lo / le / a él|Wer kennt ihn?|¿Quién {lo/le} conoce?
fahren||ir (en vehículo) / conducir / ir en coche|Wir fahren nach Hause.|{Vamos/Nos vamos} a casa. // {Vamos/Nos vamos} a casa en coche.
der Ofen|Öfen|el horno / la estufa|Der Ofen ist kalt.|El horno está frío.
der Topf|Töpfe|la olla / la cazuela|Der Topf ist zu klein.|La {olla/cazuela} es demasiado pequeña.
das Rezept|Rezepte|la receta|Ich suche ein Rezept.|Busco una receta.
das Kochbuch|Kochbücher|el libro de cocina|Das Kochbuch ist sehr alt.|El libro de cocina es muy {viejo/antiguo}.
uns||nos / a nosotros|Paul sieht uns nicht.|Paul no nos ve.
treffen||encontrarse con / quedar con / encontrar|Heute treffen wir Lukas.|Hoy {quedamos/nos encontramos/hemos quedado} con Lukas. // Hoy {vemos/encontramos} a Lukas.
die Pfanne|Pfannen|la sartén|Die Pfanne ist neu.|La sartén es nueva.
mischen||mezclar|Wir mischen Milch und Eier.|Mezclamos leche y huevos.
euch||os / a vosotros|Ich verstehe euch nicht.|No os {entiendo/comprendo}.
schneiden||cortar|Wir schneiden das Gemüse.|Cortamos {la verdura/las verduras}.
laufen||correr / caminar / andar|Wir laufen gern.|Nos gusta {correr/caminar/andar}.
der Koch|Köche|el cocinero|Der Koch macht das Essen.|El cocinero {hace/prepara} la comida.
waschen||lavar|Wir waschen das Obst.|Lavamos la fruta.
probieren||probar|Probierst du den Kuchen?|¿Pruebas {el pastel/la tarta/el bizcocho}?
sauber||limpio / limpia|Der Teller ist sauber.|El plato está limpio.
schmutzig||sucio / sucia|Die Gabel ist schmutzig.|El tenedor está sucio.
sofort||enseguida / inmediatamente / ahora mismo / de inmediato|Ich komme sofort.|Voy {enseguida/ahora mismo/inmediatamente/de inmediato}. // Vengo {enseguida/ahora mismo/inmediatamente}. // Enseguida voy.`,
sents: `
Ich liebe dich.|Te quiero. // Te amo.
Kennst du ihn?|¿{Lo/Le} conoces?|er pasa a ihn cuando recibe la acción.
Wir verstehen euch nicht.|No os {entendemos/comprendemos}.|El pronombre va detrás del verbo, y «nicht» al final.
Der Topf ist schmutzig, ich wasche ihn.|La {olla/cazuela} está sucia, la lavo. // La {olla/cazuela} está sucia, yo la lavo.|der Topf es masculino en alemán, así que «la» es ihn.
Lukas schläft am Sonntag sehr lange.|Lukas duerme mucho [tiempo] {el domingo/los domingos}. // Lukas duerme {el domingo/los domingos} mucho [tiempo]. // {El domingo/Los domingos} Lukas duerme mucho [tiempo]. // Lukas duerme hasta tarde {el domingo/los domingos}.
Wann fährst du nach Hause?|¿Cuándo {vas/te vas} a casa?
Meine Schwester trifft uns heute.|Mi hermana {queda/se encuentra/ha quedado} con nosotros hoy. // Hoy mi hermana {queda/se encuentra/ha quedado} con nosotros. // Mi hermana nos {ve/encuentra} hoy.
Schneidest du die Tomaten?|¿Cortas los tomates?
Siehst du mich?|¿Me ves?
Das ist mein Rezept. Ich finde es gut.|{Esta/Esa} es mi receta. {Me parece buena/La encuentro buena/Me parece bien/Me gusta}.|das Rezept es neutro: «la» es es.
Der Koch läuft sehr schnell.|El cocinero {corre/camina/anda} muy {rápido/deprisa}.
Paul fragt mich immer.|Paul siempre me pregunta. // Paul me pregunta siempre.`,
drills: `
Ich liebe ___.|dich|du/mich|Te quiero.|«Te» como complemento directo es «dich».
Kennst du Paul? Ja, ich kenne ___.|ihn|er/sie|¿Conoces a Paul? Sí, lo conozco.|er pasa a ihn en acusativo.
Verstehst du ___?|mich|ich/dich|¿Me entiendes?|ich pasa a mich en acusativo.
Der Topf ist neu. Ich finde ___ schön.|ihn|es/sie|La olla es nueva. Me parece bonita.|El pronombre sigue el género alemán: der Topf, ihn.
Anna sieht ___ nicht.|uns|wir/euch|Anna no nos ve.|wir pasa a uns en acusativo.
Du ___ zu viel. (schlafen)|schläfst|schlafst/schläft|Duermes demasiado.|schlafen cambia la a por ä con «du».
Ich ___ nach Hause. (fahren)|fahre|fähre/fährt|Me voy a casa.|Con «ich» no hay cambio: ich fahre.
Paul ___ die Teller. (waschen)|wäscht|wascht/wäschst|Paul lava los platos.|Con er, sie y es: er wäscht.
Ihr ___ heute lange. (schlafen)|schlaft|schläft/schlafen|Hoy dormís mucho.|Con «ihr» la vocal no cambia: ihr schlaft.
Marie ___ sehr schnell. (laufen)|läuft|lauft/läufst|Marie corre muy rápido.|laufen cambia au por äu: sie läuft.`,
dlg: { title: '¿Quién friega?', lines: `
Marie|Lukas, ich suche den *Topf*!|¡Lukas, busco la olla!
Lukas|Der ist schmutzig. Ich wasche *ihn* sofort.|Está sucia. La lavo enseguida.
Marie|Danke! *Kennst* du mein Rezept?|¡Gracias! ¿Conoces mi receta?
Lukas|Nein, aber ich *probiere* es gern.|No, pero la probaré encantado.
Marie|Gut. *Schneidest* du das Gemüse?|Bien. ¿Cortas la verdura?
Lukas|Ja. Und wo ist Paul?|Sí. ¿Y dónde está Paul?
Marie|Er *schläft* noch!|¡Todavía duerme!
Lukas|Immer das Gleiche! Ich *frage* ihn.|¡Siempre lo mismo! Le voy a preguntar.`, qs: `
¿Cómo está la olla?|Sucia|Limpia|Nueva
¿Qué hace Paul?|Duerme|Corta la verdura|Lava la olla` } });

Z.unit({ id: 'u15', t: 'En el restaurante', goal: 'Pide, di qué te gusta y paga',
cards: [
{ t: 'Ich möchte: quisiera', b: `
Para pedir con educación se usa **ich möchte** (quisiera, me gustaría):
= Persona | möchten
= ich / er, sie, es | **möchte**
= du | **möchtest**
= wir / sie, Sie | **möchten**
= ihr | **möchtet**
> Ich möchte einen Salat. | Quisiera una ensalada.
Si añades otro verbo, va en infinitivo **al final** de la frase:
> Ich möchte eine Suppe bestellen. | Quisiera pedir una sopa.
! La tercera persona no lleva -t: er **möchte**, no «er möchtet».` },
{ t: 'Mögen, für y ohne', b: `
**Mögen** es «gustar» con cosas y personas. Quien siente el gusto es el sujeto:
= Persona | mögen
= ich / er, sie, es | **mag**
= du / ihr | **magst** / **mögt**
= wir / sie, Sie | **mögen**
> Ich mag den Käse. | Me gusta el queso.
Con acciones, usa **gern**: Ich koche gern.
**Für** (para) y **ohne** (sin) van siempre con acusativo:
> Der Salat ist für meinen Bruder. | La ensalada es para mi hermano.
! No digas «mir mag»: ich **mag** Pizza es literalmente «yo aprecio la pizza».` }],
words: `
möchten||quisiera, querría / quisiera / querría / me gustaría / desear|Wir möchten etwas trinken.|{Quisiéramos/Queremos/Nos gustaría/Querríamos} {beber/tomar} algo.
das Restaurant|Restaurants|el restaurante|Das Restaurant ist teuer.|El restaurante es caro.
bestellen||pedir (en un restaurante) / pedir / encargar|Wir bestellen eine Pizza.|Pedimos una pizza.
die Speisekarte|Speisekarten|la carta / el menú|Die Speisekarte, bitte!|¡La carta, por favor! // ¡El menú, por favor!
das Hähnchen|Hähnchen|el pollo|Das Hähnchen ist lecker.|El pollo está {rico/bueno/delicioso}.
mögen||gustar (cosas o personas) / gustar|Kinder mögen Schokolade.|A los niños les gusta el chocolate.
das Eis|-|el helado / el hielo|Möchtest du ein Eis?|¿{Quieres/Quisieras/Te apetece/Te gustaría} un helado?
für||para / por|Der Kaffee ist für dich.|El café es para ti.
der Kellner|Kellner|el camarero|Der Kellner kommt sofort.|El camarero viene {enseguida/ahora mismo/inmediatamente}.
die Kellnerin|Kellnerinnen|la camarera|Die Kellnerin ist sehr nett.|La camarera es muy {amable/simpática/maja}.
das Getränk|Getränke|la bebida|Das Getränk ist zu süß.|La bebida es demasiado dulce. // La bebida está demasiado dulce.
süß||dulce / mono / mona|Der Tee ist sehr süß.|El té está muy dulce. // El té es muy dulce.
die Rechnung|Rechnungen|la cuenta / la factura|Die Rechnung, bitte!|¡La cuenta, por favor!
ohne||sin|Ich trinke Kaffee ohne Zucker.|{Bebo/Tomo} [el] café sin azúcar. // {Bebo/Tomo} el café sin azúcar.
die Pommes|pl|las patatas fritas|Die Pommes sind kalt.|Las patatas fritas están frías.
bringen||traer / llevar|Wir bringen das Brot.|{Traemos/Llevamos} el pan.
der Nachtisch|Nachtische|el postre|Ich nehme keinen Nachtisch.|No {tomo/quiero} postre.
vegetarisch||vegetariano / vegetariana|Ist die Suppe vegetarisch?|¿Es vegetariana la sopa? // ¿La sopa es vegetariana?
das Schnitzel|Schnitzel|el escalope / el filete empanado|Das Schnitzel ist sehr groß.|El {escalope/filete empanado} es muy grande.
scharf||picante / afilado / afilada|Die Suppe ist zu scharf.|La sopa {está/es} demasiado picante. // La sopa pica demasiado.
schmecken||saber bien (comida) / tener buen sabor / estar bueno|Die Nudeln schmecken gut.|{La pasta/El plato de pasta} {sabe bien/está buena/está rica}. // Los fideos {saben bien/están buenos/están ricos}.
der Gast|Gäste|el invitado / el cliente (de un restaurante) / el huésped / la invitada|Der Gast bestellt einen Wein.|El {cliente/invitado} pide un vino.
frei||libre|Ist der Tisch frei?|¿Está libre la mesa? // ¿La mesa está libre?
lieber||preferir (con otro verbo) / preferiblemente / mejor / más bien|Ich trinke lieber Tee.|Prefiero {beber/tomar} té. // Prefiero [el] té.
der Hamburger|Hamburger|la hamburguesa|Ich esse einen Hamburger.|{Como/Me como} una hamburguesa.`,
sents: `
Ich möchte bitte einen Salat. // Einen Salat, bitte. // Ich möchte einen Salat, bitte. // Ich hätte gern einen Salat.|{Quisiera/Querría/Quiero/Me gustaría} una ensalada, por favor.
Was möchten Sie trinken?|¿Qué {quiere/desea/quisiera} {usted beber/usted tomar/beber/tomar}? // ¿Qué {quiere/desea} {beber/tomar} usted? // ¿Qué {quieren/desean} {ustedes beber/ustedes tomar/beber/tomar}?
Magst du Fisch? // Isst du gern Fisch?|¿Te gusta el pescado?
Mein Bruder mag keinen Käse.|A mi hermano no le gusta el queso.|En alemán «mein Bruder» es el sujeto: es quien siente el gusto.
Das Eis ist für meinen Freund.|El helado es para mi {amigo/novio}.|«für» va siempre con acusativo: meinen.
Wir möchten jetzt bestellen.|{Quisiéramos/Queremos/Querríamos/Nos gustaría} pedir ahora. // Ahora {quisiéramos/queremos/querríamos/nos gustaría} pedir.|El segundo verbo va en infinitivo y al final.
Ich nehme das Hähnchen ohne Pommes.|{Tomo/Quiero/Tomaré/Pido/Cojo} el pollo sin patatas fritas.
Trinkst du lieber Wasser oder Saft?|¿Prefieres [beber/tomar] agua o zumo?
Schmeckt das Schnitzel?|¿{Está bueno/Está rico/Sabe bien} el {escalope/filete empanado}? // ¿Te gusta el {escalope/filete empanado}?
Lukas möchte die Rechnung bezahlen.|Lukas {quiere/quisiera/querría} pagar la cuenta. // A Lukas le gustaría pagar la cuenta.
Ist hier noch ein Tisch frei?|¿Queda alguna mesa libre [aquí]? // ¿Hay {alguna/una} mesa libre [aquí]? // ¿Hay aquí {alguna/una} mesa libre? // ¿Todavía hay {alguna/una} mesa libre [aquí]? // ¿Queda [aquí] una mesa libre? // ¿Aún hay {alguna/una} mesa libre [aquí]?
Ohne dich gehe ich nicht!|¡Sin ti no voy! // ¡Sin ti no me voy!|«ohne» también pide acusativo: ohne dich.`,
drills: `
Ich ___ einen Kaffee, bitte.|möchte|möchtet/möchten|Quisiera un café, por favor.|Con «ich»: ich möchte.
Anna ___ ein Eis.|möchte|möchtet/möchtest|Anna quiere un helado.|La tercera persona es igual que «ich»: sie möchte, sin -t.
Was ___ du essen?|möchtest|möchte/möchten|¿Qué quieres comer?|Con «du»: du möchtest.
Ich möchte ___.|Suppe essen|esse Suppe/essen Suppe|Quisiera comer sopa.|El segundo verbo va en infinitivo y al final.
Wir ___ bestellen.|möchten|möchtet/möchte|Quisiéramos pedir.|Con «wir»: wir möchten.
Ich ___ Schokolade.|mag|mage/mögen|Me gusta el chocolate.|mögen es irregular: ich mag, sin -e.
Paul ___ keinen Salat.|mag|magt/magst|A Paul no le gusta la ensalada.|Con er, sie y es: er mag, sin -t.
Der Tee ist für ___ Vater.|meinen|mein/meine|El té es para mi padre.|«für» pide acusativo y Vater es masculino: meinen.
Kaffee ___ Milch, bitte.|ohne|für/nicht|Un café sin leche, por favor.|«Sin» se dice «ohne».
Ich ___ gern.|koche|mag/möchte|Me gusta cocinar.|Con acciones se usa el verbo + gern; mögen es para cosas y personas.`,
dlg: { title: 'Mesa para dos', lines: `
Kellnerin|Guten Abend! Was *möchten* Sie trinken?|¡Buenas noches! ¿Qué desean beber?
Paul|Ich nehme ein *Wasser*, bitte.|Tomaré un agua, por favor.
Kellnerin|Gern. Und was möchten Sie *essen*?|Muy bien. ¿Y qué desean comer?
Paul|Das Hähnchen, aber *ohne* Pommes.|El pollo, pero sin patatas fritas.
Marie|Ich *mag* kein Fleisch. Ist die Suppe vegetarisch?|A mí no me gusta la carne. ¿La sopa es vegetariana?
Kellnerin|Ja, und sie ist sehr *lecker*!|Sí, ¡y está muy rica!
Marie|Gut, dann nehme ich die Suppe.|Bien, entonces tomaré la sopa.
Paul|Und ein Eis *für* uns zwei, bitte!|¡Y un helado para los dos, por favor!`, qs: `
¿Qué come Marie?|Sopa|Pollo|Ensalada
¿Qué piden para compartir?|Un helado|Unas patatas fritas|Un agua` } });

Z.addVerbs(`
backen|hacer en el horno||hat gebacken|11
holen|ir a buscar||hat geholt|11
essen|comer|esse,isst,isst,essen,esst,essen|hat gegessen|12
nehmen|tomar, coger|nimm|hat genommen|12
geben|dar|gib|hat gegeben|12
frühstücken|desayunar||hat gefrühstückt|12
sehen|ver|sieh|hat gesehen|12
lesen|leer|lies|hat gelesen|12
vergessen|olvidar|vergiss|hat vergessen|12
bezahlen|pagar||hat bezahlt|13
verkaufen|vender||hat verkauft|13
rufen|llamar en voz alta||hat gerufen|14
stören|molestar||hat gestört|14
mischen|mezclar||hat gemischt|14
schlafen|dormir|schläf|hat geschlafen|14
fahren|ir en vehículo, conducir|fähr|ist gefahren|14
treffen|encontrarse con|triff|hat getroffen|14
schneiden|cortar||hat geschnitten|14
laufen|correr, caminar|läuf|ist gelaufen|14
waschen|lavar|wäsch|hat gewaschen|14
probieren|probar||hat probiert|14
möchten|querer (quisiera)|möchte,möchtest,möchte,möchten,möchtet,möchten||15
mögen|gustar|mag,magst,mag,mögen,mögt,mögen|hat gemocht|15
bestellen|pedir||hat bestellt|15
bringen|traer, llevar||hat gebracht|15
schmecken|saber (sabor)||hat geschmeckt|15
`);
Z.extraGloss = Object.assign(Z.extraGloss || {}, {
  den: 'el (masculino, acusativo)', einen: 'un (masculino, acusativo)', keinen: 'ningún, no… (masculino, acusativo)', meinen: 'mi (masculino, acusativo)',
  zu: 'demasiado; a', sehr: 'muy', noch: 'todavía, más', nur: 'solo', zusammen: 'juntos', lange: 'mucho tiempo', abend: 'noche, tarde', wann: 'cuándo',
  pizza: 'la pizza', gleiche: 'mismo', haette: 'tendría (haben)', guten: 'buenos, buenas', hause: 'casa', oh: 'oh'
});
