/* Zack · historias. text: quién | alemán | español (quién vacío = narrador) · gloss: palabra = significado aquí · qs: pregunta, correcta, falsa, falsa, por qué · u: última estación que hace falta */
Z.storyList = [
{ id: 'h-max', u: 'u4', t: 'Das Interview', d: 'Lea hace preguntas. Las respuestas son raras.', intro: 'Lea entrevista a alguien para un trabajo de clase. Fíjate en las respuestas: ¿con quién habla?',
text: `
Lea|Hallo! Wie heißt du?|¡Hola! ¿Cómo te llamas?
Max|Ich heiße Max.|Me llamo Max.
Lea|Woher kommst du, Max?|¿De dónde eres, Max?
Max|Ich komme nicht aus Deutschland und nicht aus Spanien.|No soy de Alemania ni de España.
Lea|Und wo wohnst du?|¿Y dónde vives?
Max|Ich wohne in Berlin. Und in Madrid. Und in Wien.|Vivo en Berlín. Y en Madrid. Y en Viena.
Lea|Wie alt bist du?|¿Cuántos años tienes?
Max|Ich bin zwei Jahre alt.|Tengo dos años.
Lea|Zwei? Du sprichst gut Deutsch!|¿Dos? ¡Hablas bien alemán!
Max|Danke. Ich spreche hundert Sprachen.|Gracias. Hablo cien idiomas.
Lea|Was machst du gern?|¿Qué te gusta hacer?
Max|Ich lerne gern. Ich lerne jetzt auch.|Me gusta aprender. Ahora también estoy aprendiendo.
Lea|Bist du nicht müde? Hast du Hunger?|¿No estás cansado? ¿Tienes hambre?
Max|Nein. Ich habe Zeit. Ich habe viel Zeit.|No. Tengo tiempo. Tengo mucho tiempo.
Lea|Max, wer bist du?|Max, ¿quién eres?
Max|Ich bin ein Programm. Und wer bist du?|Soy un programa. ¿Y tú quién eres?
|Lea lacht. Sie ist siebzehn, sie ist müde und sie hat Hunger.|Lea se ríe. Tiene diecisiete años, está cansada y tiene hambre.
Lea|Ich bin Lea. Und ich gehe jetzt nach Hause.|Soy Lea. Y ahora me voy a casa.
Max|Gute Nacht, Lea. Ich bin schon zu Hause.|Buenas noches, Lea. Yo ya estoy en casa.`,
gloss: `
Sprachen = idiomas
Programm = programa (informático)
schon = ya`,
qs: [
['¿Quién es Max?', 'Un programa', 'Un niño de dos años', 'Un profesor de idiomas', 'Lo dice él mismo: «Ich bin ein Programm».'],
['Wo wohnt Max?', 'In Berlin, Madrid und Wien', 'Nur in Berlin', 'Bei Lea', 'Vive en tres ciudades a la vez, y esa es la primera pista.'],
['¿Cómo está Lea al final?', 'Cansada y con hambre', 'Contenta y con sed', 'Enferma', '«Sie ist müde und sie hat Hunger»: cansancio con «sein» y hambre con «haben».']] },

{ id: 'h-n1', u: 'u5', t: 'Greta 1: Die Nummer', d: 'Un domingo, un mensaje de un número desconocido.', intro: 'Primer capítulo de una historia que sigue en cada línea del curso. Nora vive en Barcelona y recibe un mensaje de alguien que no conoce.',
text: `
|Es ist Sonntag. Nora ist zu Hause in Barcelona und lernt Deutsch.|Es domingo. Nora está en casa, en Barcelona, y estudia alemán.
|Sie ist müde und hört Musik. Endlich ist es elf Uhr.|Está cansada y escucha música. Por fin son las once.
?|Hallo. Bist du Nora Vidal?|Hola. ¿Eres Nora Vidal?
Nora|Ja. Und wer bist du?|Sí. ¿Y tú quién eres?
Emil|Ich heiße Emil. Ich wohne in Berlin.|Me llamo Emil. Vivo en Berlín.
Nora|Woher hast du die Nummer?|¿De dónde has sacado el número?
Emil|Das sage ich morgen. Ich habe hier ein Foto.|Eso te lo digo mañana. Tengo aquí una foto.
Emil|Der Mann heißt Martí Vidal.|El hombre se llama Martí Vidal.
Nora|Martí Vidal? Das ist mein Opa!|¿Martí Vidal? ¡Es mi abuelo!
Emil|Er ist jung, und er ist nicht allein. Eine Frau ist auch da.|Es joven y no está solo. También hay una mujer.
Nora|Wo sind sie?|¿Dónde están?
Emil|In Berlin.|En Berlín.
|Nora wartet kurz. Opa redet viel, aber er redet nie von Berlin.|Nora espera un momento. El abuelo habla mucho, pero nunca habla de Berlín.
Nora|Wer ist die Frau?|¿Quién es la mujer?
Emil|Sie heißt Greta. Greta ist meine Oma.|Se llama Greta. Greta es mi abuela.
|Es ist zwölf Uhr. Morgen ist Montag, und Nora hat Schule.|Son las doce. Mañana es lunes y Nora tiene clase.
|Jetzt ist sie nicht müde.|Ahora no está cansada.`,
gloss: `
sage = digo (sagen)
Foto = la foto
Opa = el abuelo
Oma = la abuela
jung = joven
allein = solo
mein = mi
meine = mi
aber = pero
da = ahí
von = de, sobre
kurz = un momento (kurz: corto)`,
qs: [
['¿Quién es Martí Vidal?', 'El abuelo de Nora', 'El padre de Emil', 'Un profesor de alemán', 'Nora lo reconoce enseguida: «Das ist mein Opa!».'],
['Was hat Emil?', 'Ein Foto', 'Ein Handy von Nora', 'Eine Schwester in Spanien', '«Ich habe hier ein Foto»: en él salen Martí y Greta.'],
['¿Qué le sorprende a Nora?', 'Su abuelo nunca ha hablado de Berlín', 'Su abuelo vive en Berlín', 'Emil habla español', '«Er redet nie von Berlin»: «nie» es nunca.']] },

{ id: 'h-zimmer', u: 'u8', t: 'Zimmer frei', d: 'Un piso perfecto, según el casero.', intro: 'Paul busca habitación en Hamburgo. El señor Krause le enseña el piso y todo le parece estupendo.',
text: `
Herr Krause|Guten Tag! Sind Sie Paul? Das ist die Wohnung.|¡Buenos días! ¿Es usted Paul? Este es el piso.
Paul|Danke. Wo ist das Zimmer?|Gracias. ¿Dónde está la habitación?
Herr Krause|Hier. Es ist klein, aber sehr schön.|Aquí. Es pequeña, pero muy bonita.
Paul|Ich sehe kein Bett.|No veo ninguna cama.
Herr Krause|Kein Problem! Hier ist ein Sofa.|¡No hay problema! Aquí hay un sofá.
Paul|Das ist kein Sofa. Das ist ein Stuhl.|Eso no es un sofá. Es una silla.
Herr Krause|Es ist ein Sofa für eine Person.|Es un sofá para una persona.
Paul|Und wo ist das Fenster?|¿Y dónde está la ventana?
Herr Krause|Das Zimmer hat kein Fenster, aber es hat ein Bild. Das Bild hat ein Fenster.|La habitación no tiene ventana, pero tiene un cuadro. El cuadro tiene una ventana.
Paul|Ist die Küche groß?|¿La cocina es grande?
Herr Krause|Sehr groß! Die Küche ist auch das Bad.|¡Muy grande! La cocina también es el baño.
Paul|Wie viele Leute wohnen hier?|¿Cuánta gente vive aquí?
Herr Krause|Nur vier. Und zwei Hunde. Und acht Katzen.|Solo cuatro. Y dos perros. Y ocho gatos.
Paul|Was kostet das Zimmer?|¿Cuánto cuesta la habitación?
Herr Krause|Es ist billig: neunhundert Euro.|Es barata: novecientos euros.
|Paul schreibt eine Nachricht: „Mama, ich komme nach Hause.“|Paul escribe un mensaje: «Mamá, vuelvo a casa».`,
gloss: `
Herr = señor
sehe = veo (sehen)
Problem = problema
für = para
Person = la persona
nur = solo
neunhundert = novecientos
Nachricht = mensaje
frei = libre
Mama = mamá`,
qs: [
['¿Qué hay en la habitación en lugar de ventana?', 'Un cuadro de una ventana', 'Una puerta', 'Una lámpara', '«Das Bild hat ein Fenster»: la única ventana está pintada.'],
['Wo ist das Bad?', 'In der Küche', 'Es gibt zwei Bäder', 'Im Garten', '«Die Küche ist auch das Bad»: la cocina hace de baño.'],
['¿Qué decide Paul?', 'Volver a casa', 'Quedarse con la habitación', 'Pedir un descuento', 'El mensaje a su madre lo deja claro: «ich komme nach Hause».']] },

{ id: 'h-n2', u: 'u10', t: 'Greta 2: Das Foto', d: 'Nora enseña la foto en casa y alguien miente.', intro: 'Nora ya tiene la foto en el móvil. El domingo toda la familia está en casa de los abuelos.',
text: `
|Am Sonntag ist Noras Familie zusammen: die Eltern, der Bruder, die Tante und Opa Martí.|El domingo la familia de Nora está junta: los padres, el hermano, la tía y el abuelo Martí.
|Opa ist fünfundachtzig. Er ist lustig und redet gern.|El abuelo tiene ochenta y cinco años. Es gracioso y le gusta hablar.
Nora|Opa, sprichst du Deutsch?|Abuelo, ¿hablas alemán?
Opa|Ich? Nein! Warum fragst du?|¿Yo? ¡No! ¿Por qué lo preguntas?
Nora|Ich habe hier ein Foto. Ist das dein Bruder?|Tengo aquí una foto. ¿Es tu hermano?
|Opa sucht seine Brille. Dann bleibt er sehr ruhig.|El abuelo busca sus gafas. Después se queda muy callado.
Mutter|Das ist doch Papa! Und wer ist die Frau?|¡Pero si es papá! ¿Y quién es la mujer?
Opa|Ich weiß nicht. Ich kenne die Frau nicht.|No lo sé. No conozco a esa mujer.
|Aber seine Hand ist nicht ruhig.|Pero su mano no está tranquila.
Tante|Kennst du die Stadt, Papa?|¿Conoces la ciudad, papá?
Opa|Nein. Das Foto ist falsch. Ich bin müde. Ich gehe jetzt.|No. La foto es falsa. Estoy cansado. Me voy ya.
|Am Abend schreibt Nora an Emil.|Por la noche, Nora escribe a Emil.
Nora|Er sagt, er kennt Greta nicht.|Dice que no conoce a Greta.
Emil|Komisch. Meine Oma hat ein Buch. Es ist sehr alt.|Qué raro. Mi abuela tiene un libro. Es muy viejo.
Emil|Im Buch ist ein Name: „Dein Martí“.|En el libro hay un nombre: «Tu Martí».
Emil|Und auch eine Zahl: 24.|Y también un número: 24.
Nora|Vierundzwanzig? Was ist das?|¿Veinticuatro? ¿Qué es eso?
Emil|Das sagt meine Oma nicht. Vielleicht sagt es dein Opa.|Eso no me lo dice mi abuela. Quizá te lo diga tu abuelo.`,
gloss: `
Noras = de Nora
fünfundachtzig = ochenta y cinco
Brille = las gafas
ruhig = tranquilo, callado
Papa = papá
doch = pero si… (sorpresa)
Hand = la mano
Stadt = la ciudad
an = a
komisch = raro
Zahl = el número
im = en el`,
qs: [
['¿Qué dice el abuelo de la mujer?', 'Que no la conoce', 'Que es su hermana', 'Que vive en Barcelona', '«Ich kenne die Frau nicht». Con personas se usa «kennen», no «wissen».'],
['¿Por qué sospechamos que miente?', 'Le tiembla la mano', 'Se ríe mucho', 'Habla alemán', '«Seine Hand ist nicht ruhig»: la mano lo delata.'],
['Was ist im Buch von Greta?', 'Ein Name und eine Zahl', 'Ein Foto von Nora', 'Viel Geld', '«Dein Martí» y el número 24.'],
['¿Quién sabe seguro qué significa el 24?', 'Todavía nadie lo ha dicho', 'Greta', 'Emil', 'Greta no quiere decirlo, y Emil cree que «vielleicht» lo dirá el abuelo.']] },

{ id: 'h-rechnung', u: 'u15', t: 'Zusammen oder getrennt?', d: 'Una primera cita, un restaurante caro y un problema.', intro: 'Lukas invita a Sofie a cenar. En Alemania, al pagar, te preguntan «zusammen oder getrennt?»: ¿todo junto o por separado?',
text: `
|Es ist Freitagabend. Lukas und Sofie sitzen im Restaurant.|Es viernes por la noche. Lukas y Sofie están en el restaurante.
Kellner|Guten Abend! Was möchten Sie trinken?|¡Buenas noches! ¿Qué quieren beber?
Sofie|Ich nehme einen Apfelsaft, bitte.|Yo tomo un zumo de manzana, por favor.
Lukas|Und ich möchte ein Wasser.|Y yo quisiera un agua.
|Lukas liest die Karte. Das Schnitzel kostet neunundzwanzig Euro. Lukas hat zwanzig.|Lukas lee la carta. El escalope cuesta veintinueve euros. Lukas tiene veinte.
Sofie|Was isst du?|¿Qué vas a comer?
Lukas|Ich? Ich esse nur einen Salat. Ich habe keinen Hunger.|¿Yo? Solo una ensalada. No tengo hambre.
|Sein Bauch ist sehr laut.|Le suenan mucho las tripas.
Sofie|Komisch. Ich nehme auch nur eine Suppe.|Qué curioso. Yo también tomo solo una sopa.
|Das Essen kommt. Lukas isst seinen Salat in zwei Minuten. Dann isst er das ganze Brot.|Llega la comida. Lukas se come la ensalada en dos minutos. Luego se come todo el pan.
Kellner|Möchten Sie einen Nachtisch? Der Kuchen ist sehr gut.|¿Quieren postre? La tarta está muy buena.
Lukas und Sofie|Nein, danke!|¡No, gracias!
Kellner|Zusammen oder getrennt?|¿Todo junto o por separado?
|Lukas sucht sein Geld. Er findet es nicht. Es ist zu Hause!|Lukas busca su dinero. No lo encuentra. ¡Está en casa!
Lukas|Sofie, ich habe ein Problem. Ich finde mein Geld nicht.|Sofie, tengo un problema. No encuentro mi dinero.
|Sofie sieht ihn an und lacht.|Sofie lo mira y se ríe.
Sofie|Endlich sagst du es! Ich habe auch nur zwanzig Euro. Ich habe so viel Hunger!|¡Por fin lo dices! Yo también tengo solo veinte euros. ¡Tengo muchísima hambre!
|Sofie bezahlt alles: achtzehn Euro.|Sofie lo paga todo: dieciocho euros.
|Für zwei Euro kaufen sie dann eine Portion Pommes. Sie essen sie zusammen im Park.|Con los dos euros compran luego una ración de patatas fritas. Se las comen juntos en el parque.
Lukas|Das ist das beste Essen in Berlin.|Esta es la mejor comida de Berlín.`,
gloss: `
Freitagabend = viernes por la noche
sitzen = están sentados
Apfelsaft = zumo de manzana
Karte = la carta (del restaurante)
Bauch = la barriga, la tripa
laut = ruidoso
komisch = curioso, raro
ganze = todo, entero
getrennt = por separado
sieht an = mira (ansehen: mirar)
an = parte de «ansehen» (mirar)
alles = todo
Minuten = minutos
Portion = la ración
Park = el parque
beste = mejor
neunundzwanzig = veintinueve
achtzehn = dieciocho`,
qs: [
['¿Por qué pide Lukas solo una ensalada?', 'No tiene bastante dinero', 'No tiene hambre', 'Es vegetariano', 'Dice que no tiene hambre, pero solo lleva veinte euros y el plato cuesta veintinueve.'],
['Wo ist das Geld von Lukas?', 'Zu Hause', 'Im Restaurant', 'Im Park', '«Es ist zu Hause!»: se lo ha dejado en casa.'],
['¿Qué tienen en común Lukas y Sofie?', 'Los dos disimulaban el hambre', 'A los dos les gusta la sopa', 'Los dos trabajan allí', 'Sofie también tenía solo veinte euros y mucha hambre.'],
['¿Cuánto cuestan las patatas?', 'Dos euros', 'Dieciocho euros', 'Veinte euros', 'Sofie tenía veinte, paga dieciocho y con los dos que quedan compran patatas.']] },

{ id: 'h-n3', u: 'u15', t: 'Greta 3: Die Dose', d: 'En la cocina del abuelo hay una lata que nadie abre.', intro: 'El abuelo Martí dice que no conoce a Greta. Nora va a verlo un sábado por la mañana, sin avisar.',
text: `
|Am Samstag besucht Nora ihren Opa. Sie bringt Brot, Käse und Schokolade.|El sábado Nora visita a su abuelo. Lleva pan, queso y chocolate.
Opa|Nora! Möchtest du einen Kaffee?|¡Nora! ¿Quieres un café?
Nora|Ja, gern. Ich mache ihn. Bleib hier!|Sí, con gusto. Lo hago yo. ¡Quédate aquí!
|In der Küche sucht sie den Kaffee. Es gibt drei Dosen.|En la cocina busca el café. Hay tres latas.
|In der ersten Dose ist Zucker. In der zweiten ist Tee.|En la primera lata hay azúcar. En la segunda hay té.
|Die dritte Dose ist alt und schwer. Nora öffnet sie.|La tercera lata es vieja y pesa. Nora la abre.
|Es gibt keinen Kaffee in der Dose. Es gibt einen Schlüssel.|En la lata no hay café. Hay una llave.
|Der Schlüssel ist klein und hat eine Zahl: 24.|La llave es pequeña y tiene un número: 24.
Opa|Findest du den Kaffee nicht?|¿No encuentras el café?
Nora|Opa, was ist das?|Abuelo, ¿qué es esto?
|Opa nimmt den Schlüssel. Er sieht ihn lange an.|El abuelo coge la llave. La mira durante mucho rato.
Nora|Du kennst Greta. Ich weiß es. Sie hat ein Buch von dir.|Conoces a Greta. Lo sé. Tiene un libro tuyo.
Opa|Sie hat das Buch noch?|¿Todavía tiene el libro?
|Er isst ein Stück Schokolade. Dann spricht er, und er spricht Deutsch.|Se come un trozo de chocolate. Luego habla, y habla en alemán.
Opa|Greta mag Schokolade. Ich kenne sie sehr gut.|A Greta le gusta el chocolate. La conozco muy bien.
Nora|Opa! Du sprichst Deutsch!|¡Abuelo! ¡Hablas alemán!
Opa|Ich habe Hunger. Wir essen jetzt. Und dann fragst du mich.|Tengo hambre. Ahora comemos. Y después me preguntas.`,
gloss: `
Dosen = latas
ersten = primera
zweiten = segunda
dritte = tercera
sieht an = mira (ansehen: mirar)
an = parte de «ansehen» (mirar)
Zahl = el número
noch = todavía
lange = mucho rato
bleib = quédate (bleiben)
von = de
dir = ti
öffnet = abre (öffnen)`,
qs: [
['¿Qué hay en la tercera lata?', 'Una llave', 'Café', 'Una carta', '«Es gibt einen Schlüssel»: «Schlüssel» es masculino y va en acusativo.'],
['¿Por qué es importante el número 24?', 'También estaba en el libro de Greta', 'Es la edad de Nora', 'Es el piso del abuelo', 'Emil contó que en el libro ponía «Dein Martí» y el 24.'],
['Was mag Greta?', 'Schokolade', 'Kaffee', 'Käse', 'Lo dice el abuelo: «Greta mag Schokolade».'],
['¿Cómo descubre Nora que su abuelo mentía?', 'Habla alemán y conoce a Greta', 'Encuentra una foto en la lata', 'Se lo cuenta Emil', 'Él mismo lo dice, y en alemán: «Ich kenne sie sehr gut».']] },

{ id: 'h-handy', u: 'u19', t: 'Ein Tag ohne Handy', d: 'Jana apuesta que puede. Son las siete de la mañana.', intro: 'Jana ha apostado veinte euros con su hermano: un día entero sin móvil. Este es su diario.',
text: `
|7 Uhr. Ich wache auf. Normalerweise nehme ich sofort mein Handy.|Las 7. Me despierto. Normalmente cojo el móvil enseguida.
|Heute darf ich das nicht. Mein Bruder hat es.|Hoy no puedo. Lo tiene mi hermano.
|7:30 Uhr. Ich frühstücke und lese die Packung von der Milch. Sie ist nicht sehr interessant.|Las 7:30. Desayuno y leo el cartón de leche. No es muy interesante.
|8 Uhr. Der Bus kommt nicht. Kommt er in fünf Minuten oder in zwanzig? Ich weiß es nicht.|Las 8. El autobús no viene. ¿Llega dentro de cinco minutos o de veinte? No lo sé.
|Eine Frau wartet auch. Wir reden zehn Minuten. Sie heißt Ruth und spielt Klavier.|Una mujer también espera. Hablamos diez minutos. Se llama Ruth y toca el piano.
|11 Uhr. In der Pause schauen alle auf ihr Handy. Ich schaue aus dem Fenster.|Las 11. En el recreo todos miran el móvil. Yo miro por la ventana.
|14 Uhr. Ich will Anna treffen, aber ich kann sie nicht anrufen.|Las 14. Quiero quedar con Anna, pero no puedo llamarla.
|Also gehe ich zu Anna nach Hause. Sie macht die Tür auf und bekommt fast Angst.|Así que voy a casa de Anna. Abre la puerta y casi se asusta.
Anna|Was machst du hier? Ist etwas passiert?|¿Qué haces aquí? ¿Ha pasado algo?
Jana|Nein. Ich möchte nur reden.|No. Solo quiero hablar.
Anna|Reden? Du musst mir das erklären!|¿Hablar? ¡Eso me lo tienes que explicar!
|Wir kochen, hören Musik und lachen viel. Um sechs muss ich nach Hause.|Cocinamos, escuchamos música y nos reímos mucho. A las seis tengo que irme a casa.
|20 Uhr. Mein Bruder gibt mir das Handy und zwanzig Euro.|Las 20. Mi hermano me da el móvil y veinte euros.
Bruder|Du hast 143 Nachrichten.|Tienes 143 mensajes.
|Ich lese sie alle. Es dauert acht Minuten.|Los leo todos. Tardo ocho minutos.
|Nur eine Nachricht ist wichtig: „Hier ist Ruth. Möchtest du Klavier lernen?“|Solo un mensaje es importante: «Soy Ruth. ¿Quieres aprender piano?».`,
gloss: `
ohne = sin
Pause = el recreo, la pausa
schauen = miran (schauen)
schaue = miro (schauen)
auf = a; «macht auf»: abre
aus = de; «aus dem Fenster»: por la ventana
dem = la (dativo)
also = así que
zu = a casa de
fast = casi
Angst = miedo
bekommt = le entra (bekommen: recibir)
passiert = pasado, ocurrido
mir = me, a mí
erklären = explicar
wichtig = importante
Nachrichten = mensajes
Nachricht = mensaje
alle = todos
in = en, dentro de
143 = hundertdreiundvierzig: ciento cuarenta y tres`,
qs: [
['¿Quién tiene el móvil de Jana?', 'Su hermano', 'Anna', 'Ruth', '«Mein Bruder hat es».'],
['¿Por qué se sorprende Anna?', 'Jana aparece en su casa sin avisar', 'Jana llega tarde', 'Jana está enferma', 'Sin móvil no podía llamarla, así que se presentó en la puerta.'],
['Wie viele Nachrichten sind wichtig?', 'Eine', 'Acht', 'Hundertdreiundvierzig', '«Nur eine Nachricht ist wichtig»: la de Ruth.'],
['¿Qué gana Jana, además de veinte euros?', 'Una persona nueva y quizá clases de piano', 'Un móvil nuevo', 'Un viaje', 'Conoció a Ruth porque esa mañana habló en vez de mirar la pantalla.']] },

{ id: 'h-n4', u: 'u20', t: 'Greta 4: Du darfst nicht fahren', d: 'El abuelo empieza a contar. Y luego prohíbe.', intro: 'Después de comer, el abuelo Martí contesta por fin a algunas preguntas. Pero no a todas.',
text: `
|Opa macht das Fenster zu. Er will nicht laut sprechen.|El abuelo cierra la ventana. No quiere hablar alto.
Opa|1961 arbeite ich in Berlin, in einer Fabrik. Ich bin zwanzig.|En 1961 trabajo en Berlín, en una fábrica. Tengo veinte años.
Opa|Viele Spanier wollen dort Geld verdienen. Ich auch.|Muchos españoles quieren ganar dinero allí. Yo también.
Opa|Am Samstag gehen wir immer tanzen. Greta kann sehr gut tanzen. Ich kann es nicht.|Los sábados siempre vamos a bailar. Greta sabe bailar muy bien. Yo no sé.
Nora|Und dann?|¿Y entonces?
Opa|Dann kommt der August. Mehr kann ich nicht sagen.|Entonces llega agosto. No puedo decir más.
Nora|Was öffnet der Schlüssel?|¿Qué abre la llave?
Opa|Das musst du nicht wissen.|Eso no hace falta que lo sepas.
Nora|Emil lädt mich ein. Ich will nach Berlin fahren.|Emil me invita. Quiero ir a Berlín.
Opa|Nein! Du darfst nicht fahren.|¡No! No puedes ir.
Nora|Im Mai bin ich achtzehn. Dann darf ich alles.|En mayo cumplo dieciocho. Entonces podré hacerlo todo.
|Opa steht auf, geht in die Küche und kommt zurück.|El abuelo se levanta, va a la cocina y vuelve.
|Er hat den Schlüssel und eine Tafel Schokolade.|Trae la llave y una tableta de chocolate.
Opa|Also gut. Du fährst. Aber du musst drei Sachen machen.|Está bien. Irás. Pero tienes que hacer tres cosas.
Opa|Nimm den Schlüssel mit. Ruf mich jeden Tag an.|Llévate la llave. Llámame todos los días.
Nora|Und die dritte Sache?|¿Y la tercera cosa?
Opa|Gib Greta die Schokolade. Sag bitte nichts. Sie versteht es dann.|Dale el chocolate a Greta. No digas nada, por favor. Lo entenderá.`,
gloss: `
sag = di (sagen)
Fabrik = la fábrica
Spanier = españoles
dort = allí
verdienen = ganar (dinero)
1961 = neunzehnhunderteinundsechzig: mil novecientos sesenta y uno
August = agosto
mehr = más
wissen = saber («musst nicht wissen»: no hace falta que sepas)
achtzehn = dieciocho
alles = todo
also = pues, entonces («also gut»: está bien)
Sachen = cosas
Sache = la cosa
dritte = tercera
zurück = de vuelta («kommt zurück»: vuelve)
einer = una (dativo)
in = en, a
gib = da (geben)
Tafel = la tableta
nimm = coge («nimm mit»: llévate)
ruf = llama («ruf an»: llama por teléfono)
an = parte de «anrufen» (llamar)
mit = parte de «mitnehmen» (llevarse)
ein = parte de «einladen» (invitar)
auf = parte de «aufstehen» (levantarse)
zu = parte de «zumachen» (cerrar)`,
qs: [
['Was macht Martí 1961 in Berlin?', 'Er arbeitet in einer Fabrik', 'Er lernt Deutsch in der Schule', 'Er macht Urlaub', '«1961 arbeite ich in Berlin, in einer Fabrik».'],
['«Das musst du nicht wissen» significa…', 'No hace falta que lo sepas', 'No debes saberlo nunca', 'No puedes saberlo', 'Trampa típica: «nicht müssen» es «no hace falta». Prohibir es «nicht dürfen».'],
['¿Cuándo calla el abuelo?', 'Cuando su relato llega a agosto de 1961', 'Cuando habla del trabajo', 'Cuando Nora habla de Emil', 'En agosto de 1961 pasó algo en Berlín. Lo sabrás pronto.'],
['¿Qué tiene que darle Nora a Greta?', 'Chocolate', 'La llave', 'La foto', 'Y sin decir nada: el abuelo confía en que ella lo entienda.']] },

{ id: 'h-navi', u: 'u24', t: 'Bitte wenden', d: 'El navegador del coche tiene opiniones propias.', intro: 'Herr Blum va a cenar a casa de sus suegros y no conoce el camino. Por suerte, el coche habla. «Bitte wenden» es «dé la vuelta, por favor».',
text: `
Navi|Fahren Sie geradeaus. Nach zweihundert Metern biegen Sie links ab.|Siga recto. A doscientos metros, gire a la izquierda.
Herr Blum|Links ist ein Park. Da darf ich nicht fahren.|A la izquierda hay un parque. Por ahí no puedo ir.
Navi|Bitte wenden.|Dé la vuelta, por favor.
Herr Blum|Ich bin auf einer Brücke!|¡Estoy en un puente!
Navi|Nach der Brücke gehen Sie zu Fuß.|Después del puente, vaya a pie.
Herr Blum|Zu Fuß? Es sind noch zehn Kilometer!|¿A pie? ¡Pero si todavía quedan diez kilómetros!
Navi|Das ist gesund. Sie sitzen zu viel.|Es sano. Pasa usted demasiado tiempo sentado.
|Herr Blum steht jetzt an einer Ampel. Neben ihm wartet ein Taxi.|El señor Blum está ahora parado en un semáforo. A su lado espera un taxi.
Navi|Fragen Sie den Mann im Taxi. Er kennt die Stadt.|Pregunte al hombre del taxi. Él conoce la ciudad.
Herr Blum|Entschuldigung! Wie komme ich zur Gartenstraße?|¡Perdone! ¿Cómo llego a la Gartenstraße?
Taxifahrer|Das ist einfach. Hinter der Kirche rechts und dann immer geradeaus.|Es fácil. Detrás de la iglesia a la derecha y luego todo recto.
Navi|Das wollte ich auch sagen.|Eso iba a decir yo.
|Zehn Minuten später steht das Auto vor dem Haus.|Diez minutos más tarde, el coche está delante de la casa.
Navi|Sie sind da. Haben Sie die Blumen?|Ha llegado. ¿Tiene las flores?
Herr Blum|Welche Blumen?|¿Qué flores?
Navi|Für Ihre Schwiegermutter. Sie hat heute Geburtstag.|Para su suegra. Hoy es su cumpleaños.
|Herr Blum sieht die Blumen im Garten von den Nachbarn an.|El señor Blum mira las flores del jardín de los vecinos.
Navi|Denken Sie nicht daran, Herr Blum. Bitte wenden.|Ni se le ocurra, señor Blum. Dé la vuelta, por favor.`,
gloss: `
Navi = el navegador (GPS)
wenden = dar la vuelta
Herr = señor
zweihundert = doscientos
gesund = sano
noch = todavía
einfach = fácil
Gartenstraße = calle del Jardín
Taxifahrer = el taxista
wollte = quería (wollen)
später = más tarde
Schwiegermutter = la suegra
denken = pensar
daran = en eso
da = ahí; «Sie sind da»: ha llegado
sieht = ve («sieht an»: mira)
an = junto a; con «sehen»: mirar
ab = parte de «abbiegen» (girar)
biegen = «biegen ab»: girar`,
qs: [
['¿Por qué no puede girar a la izquierda?', 'Hay un parque', 'Hay un atasco', 'Hay una iglesia', '«Links ist ein Park»: ahí no se puede circular.'],
['Wo muss Herr Blum rechts abbiegen?', 'Hinter der Kirche', 'Vor der Brücke', 'Neben dem Park', '«Hinter der Kirche rechts»: dativo, porque dice dónde.'],
['¿Qué se le ha olvidado al señor Blum?', 'El regalo para su suegra', 'La dirección', 'Las llaves del coche', 'Es el cumpleaños de la suegra y no lleva flores.'],
['¿Qué está pensando hacer al final?', 'Coger flores del jardín de los vecinos', 'Volver a casa', 'Regalar el coche', 'El navegador lo adivina: «Denken Sie nicht daran».']] },

{ id: 'h-n5', u: 'u25', t: 'Greta 5: Hinter der Tür', d: 'Nora llega a Berlín con una llave y chocolate.', intro: 'Es junio. Nora ya tiene dieciocho años y acaba de bajar del tren en Berlín. Emil la espera en la estación.',
text: `
|Nora steht mit ihrem Rucksack am Bahnhof. Ein Junge mit Fahrrad kommt zu ihr.|Nora está en la estación con su mochila. Un chico con bicicleta se le acerca.
Emil|Nora? Ich bin Emil. Willkommen in Berlin!|¿Nora? Soy Emil. ¡Bienvenida a Berlín!
|Sie fahren mit der U-Bahn und gehen dann zu Fuß durch einen Park.|Van en metro y luego caminan por un parque.
|Gretas Wohnung ist neben einer Kirche. Greta sitzt am Fenster.|El piso de Greta está al lado de una iglesia. Greta está sentada junto a la ventana.
|Nora sagt nichts. Sie gibt ihr die Schokolade.|Nora no dice nada. Le da el chocolate.
|Greta legt die Hand auf den Tisch. Lange spricht sie nicht.|Greta pone la mano sobre la mesa. Durante un buen rato no habla.
Greta|Mit Nüssen. Er weiß es noch.|Con nueces. Aún se acuerda.
Nora|Das ist auch von ihm.|Esto también es de él.
|Nora legt den Schlüssel neben die Schokolade.|Nora pone la llave al lado del chocolate.
Greta|Die Nummer 24! Das ist der Schlüssel für unseren Briefkasten.|¡El número 24! Es la llave de nuestro buzón.
Emil|Welcher Briefkasten, Oma?|¿Qué buzón, abuela?
Greta|In der alten Fabrik. Er hängt im Keller, hinter der Treppe.|En la antigua fábrica. Está colgado en el sótano, detrás de la escalera.
Greta|Martí arbeitet dort, und ich arbeite dort. Und keiner darf es wissen.|Martí trabaja allí y yo trabajo allí. Y nadie puede saberlo.
Emil|Die Fabrik steht noch! Jetzt ist dort ein Museum.|¡La fábrica sigue en pie! Ahora hay allí un museo.
|Eine Stunde später stehen Nora und Emil im Keller vom Museum.|Una hora después, Nora y Emil están en el sótano del museo.
|Hinter der Treppe hängen dreißig alte Briefkästen an der Wand.|Detrás de la escalera hay treinta buzones viejos colgados en la pared.
|Nora sucht die Nummer 24. Der Schlüssel passt.|Nora busca el número 24. La llave encaja.
|In dem Briefkasten liegt ein Brief. „Für Martí“ steht auf dem Papier.|En el buzón hay una carta. «Para Martí», pone en el papel.`,
gloss: `
unseren = nuestro
willkommen = bienvenida
Gretas = de Greta
Hand = la mano
Nüssen = nueces, frutos secos (die Nuss)
noch = todavía
Briefkasten = el buzón
Briefkästen = buzones
alten = antigua
alte = viejos
Fabrik = la fábrica
keiner = nadie
Papier = el papel
steht = está; en un papel, «pone»
Nummer = el número
gibt = da (geben)`,
qs: [
['¿Cómo sabe Greta que el chocolate es de Martí?', 'Es el que a ella le gustaba, con frutos secos', 'Lleva su nombre', 'Se lo dice Nora', '«Mit Nüssen. Er weiß es noch»: él se acuerda después de tantos años.'],
['Was öffnet der Schlüssel?', 'Einen Briefkasten', 'Eine Wohnung', 'Ein Fahrrad', 'El buzón secreto que compartían Greta y Martí.'],
['Wo hängen die Briefkästen?', 'Hinter der Treppe', 'Neben der Kirche', 'Vor dem Museum', '«Hinter der Treppe»: dativo, porque responde a «wo?».'],
['¿Para quién es la carta?', 'Para Martí', 'Para Greta', 'Para Nora', 'Greta la dejó allí para él. ¿Por qué sigue cerrada?']] },

{ id: 'h-koffer', u: 'u30', t: 'Der falsche Koffer', d: 'Llegas al hotel, abres la maleta y no es la tuya.', intro: 'Tobias ha viajado a Viena para un concurso de cocina. Escribe a su hermana desde el hotel.',
text: `
|Hallo Mia, ich bin gut in Wien angekommen. Aber dann ist etwas passiert.|Hola, Mia: he llegado bien a Viena. Pero luego ha pasado una cosa.
|Ich habe im Hotel meinen Koffer aufgemacht, und er war voll mit Clownschuhen.|He abierto la maleta en el hotel y estaba llena de zapatos de payaso.
|Es waren acht Paar. Rot, gelb und sehr groß.|Había ocho pares. Rojos, amarillos y enormes.
|Ich habe im Zug geschlafen, und jemand hat meinen Koffer mitgenommen.|Me dormí en el tren y alguien se llevó mi maleta.
|In meinem Koffer waren meine Messer, sechs Stück, und meine Schürze.|En mi maleta estaban mis cuchillos, seis, y mi delantal.
|Ich habe sofort den Bahnhof angerufen. Die Frau hat lange gelacht.|He llamado enseguida a la estación. La mujer se ha reído un buen rato.
|„Ein Mann hat auch schon angerufen“, hat sie gesagt. „Er ist Clown und hatte heute eine Party mit zwanzig Kindern.“|«Un hombre también ha llamado ya», me ha dicho. «Es payaso y hoy tenía una fiesta con veinte niños».
|Mia, er hat den Koffer vor den Kindern geöffnet!|¡Mia, abrió la maleta delante de los niños!
|Wir haben uns im Café am Bahnhof getroffen. Er heißt Bruno.|Hemos quedado en el café de la estación. Se llama Bruno.
Bruno|Die Kinder haben Ihre Messer gesehen und waren plötzlich sehr ruhig.|Los niños vieron sus cuchillos y de repente se quedaron muy callados.
Tobias|Und was haben Sie gemacht?|¿Y qué hizo usted?
Bruno|Ich habe einen Obstsalat gemacht. Es war mein bester Tag als Clown.|Hice una macedonia. Fue mi mejor día como payaso.
|Wir haben zwei Stunden geredet und die Koffer getauscht.|Hemos hablado dos horas y hemos cambiado las maletas.
|Ich habe den Wettbewerb leider nicht gewonnen. Aber ich habe jetzt einen Freund in Wien.|Por desgracia, no he ganado el concurso. Pero ahora tengo un amigo en Viena.
|Und ein Paar Schuhe, Größe 60. Sie sind für dich.|Y un par de zapatos, talla 60. Son para ti.`,
gloss: `
Clownschuhen = zapatos de payaso
Clown = payaso
Paar = el par, pares
rot = rojo
gelb = amarillo
jemand = alguien
Stück = unidades (das Stück: trozo, unidad)
Schürze = el delantal
uns = nos («sich treffen»: quedar)
Obstsalat = la macedonia
bester = mejor
als = como
getauscht = cambiado (tauschen)
Wettbewerb = el concurso
Schuhe = zapatos
Größe = la talla
Café = la cafetería
hat = ha`,
qs: [
['¿Por qué tiene Tobias la maleta equivocada?', 'Alguien se llevó la suya en el tren', 'Se la cambiaron en el hotel', 'La compró en Viena', '«Jemand hat meinen Koffer mitgenommen» mientras dormía.'],
['Was war in Tobias’ Koffer?', 'Messer und eine Schürze', 'Clownschuhe', 'Obst', 'Tobias es cocinero e iba a un concurso.'],
['¿Qué hizo Bruno con los cuchillos?', 'Una macedonia', 'Un truco de magia', 'Los tiró', '«Ich habe einen Obstsalat gemacht».'],
['¿Ganó Tobias el concurso?', 'No, pero hizo un amigo', 'Sí, el primer premio', 'No llegó a tiempo', '«Leider nicht gewonnen», pero «ich habe jetzt einen Freund in Wien».']] },

{ id: 'h-n6', u: 'u30', t: 'Greta 6: Der Brief', d: 'Una carta cerrada desde el 12 de agosto de 1961.', intro: 'Nora y Emil han abierto el buzón 24 en el sótano del museo. Una guía se les acerca, muy sorprendida.',
text: `
Museumsführerin|Woher haben Sie den Schlüssel? Wir haben ihn nie gefunden!|¿De dónde han sacado la llave? ¡Nosotros nunca la hemos encontrado!
Nora|Mein Opa hat ihn mitgenommen. Nach Spanien, vor 65 Jahren.|Se la llevó mi abuelo. A España, hace 65 años.
|Am Abend haben sie Greta den Brief gegeben.|Por la noche le dieron la carta a Greta.
|Sie hat ihn nicht geöffnet. „Ich habe ihn geschrieben“, hat sie gesagt. „Ich kenne jedes Wort.“|Ella no la abrió. «La escribí yo», dijo. «Conozco cada palabra».
|Dann hat Emil den Brief gelesen:|Entonces Emil leyó la carta:
Brief|Berlin, 12. August 1961. Lieber Martí! Morgen komme ich zu dir, und ich bleibe.|Berlín, 12 de agosto de 1961. Querido Martí: Mañana voy contigo, y me quedo.
Brief|Ich habe nur einen kleinen Koffer gepackt. Meine Eltern wissen nichts.|Solo he preparado una maleta pequeña. Mis padres no saben nada.
Brief|Warte um zehn Uhr am Bahnhof. Deine Greta|Espérame a las diez en la estación. Tu Greta
Nora|Und? Sind Sie gekommen?|¿Y? ¿Fue usted?
Greta|Ich habe im Osten gewohnt und im Westen gearbeitet. Das war normal, bis zum 13. August.|Yo vivía en el Este y trabajaba en el Oeste. Era normal, hasta el 13 de agosto.
Greta|In dieser Nacht haben sie die Grenze geschlossen. Am Morgen war überall Stacheldraht.|Aquella noche cerraron la frontera. Por la mañana había alambre de espino por todas partes.
Greta|Ich war um zehn Uhr dort, mit meinem Koffer. Die Soldaten haben „Zurück!“ gerufen.|Yo estaba allí a las diez, con mi maleta. Los soldados gritaron: «¡Atrás!».
Greta|Ich habe gedacht: Er steht auf der anderen Seite und wartet.|Pensé: él está al otro lado, esperando.
|Nora hat den Brief noch einmal angesehen. Er war 65 Jahre lang zu.|Nora volvió a mirar la carta. Había estado cerrada 65 años.
Nora|Er hat ihn nie gelesen. Er hat nicht gewartet, Greta. Er hat nichts gewusst.|Nunca la leyó. No la esperó, Greta. No sabía nada.
|Greta war lange still. Dann hat sie ein Stück Schokolade gegessen.|Greta estuvo un buen rato callada. Luego se comió un trozo de chocolate.
Greta|Und warum hat er mir nie geschrieben?|¿Y por qué no me escribió nunca?`,
gloss: `
angesehen = mirado (ansehen)
65 = fünfundsechzig: sesenta y cinco
jedes = cada
lieber = querido
kleinen = pequeña
Osten = el Este
Westen = el Oeste
normal = normal
dieser = aquella, esta
Stacheldraht = el alambre de espino
überall = por todas partes
Soldaten = soldados
gedacht = pensado (denken)
anderen = otro, otra
Seite = el lado
einmal = una vez («noch einmal»: otra vez)
zu = a; aquí también «cerrada»
still = callada
zurück = atrás
August = agosto
1961 = neunzehnhunderteinundsechzig: mil novecientos sesenta y uno
12 = zwölfte: (día) doce
13 = dreizehnten: (día) trece
lang = durante
bis = hasta`,
qs: [
['¿Quién escribió la carta?', 'Greta', 'Martí', 'Los padres de Greta', '«Ich habe ihn geschrieben», dice ella.'],
['Was hat Greta am 13. August gemacht?', 'Sie ist mit dem Koffer zur Grenze gegangen', 'Sie ist nach Spanien gefahren', 'Sie hat Martí getroffen', 'Llegó a las diez, pero la frontera ya estaba cerrada.'],
['¿Por qué no la esperaba Martí?', 'No había leído la carta', 'Tenía miedo', 'Estaba enfadado', 'El buzón seguía cerrado: la carta nunca se abrió.'],
['¿Qué pasó de verdad en Berlín esa noche?', 'Se cerró la frontera y empezó el Muro', 'Acabó la guerra', 'Cayó el Muro', 'Es un hecho histórico: el Muro se empezó a levantar el 13 de agosto de 1961.']] },

{ id: 'h-vergessen', u: 'u34', t: 'Warum wir vergessen', d: 'Un científico, sílabas sin sentido y tu próximo examen.', intro: 'Texto de divulgación basado en hechos reales. Trata de Hermann Ebbinghaus, el alemán que midió el olvido.',
text: `
|Du hast gestern zwei Stunden gelernt, und heute weißt du fast nichts mehr. Bist du dumm?|Ayer estudiaste dos horas y hoy ya no sabes casi nada. ¿Eres tonto?
|Nein. Das ist normal, und seit 1885 wissen wir auch, dass es normal ist.|No. Es normal, y desde 1885 sabemos también que es normal.
|Damals hat Hermann Ebbinghaus ein Buch über das Gedächtnis geschrieben.|Entonces Hermann Ebbinghaus escribió un libro sobre la memoria.
|Für seine Versuche hatte er nur eine Testperson: sich selbst.|Para sus experimentos tenía una sola persona de prueba: él mismo.
|Er hat Silben ohne Bedeutung gelernt, zum Beispiel „wux“ oder „caz“.|Aprendió sílabas sin significado, por ejemplo «wux» o «caz».
|Er hat keine echten Wörter genommen, weil man Wörter mit Bedeutung leichter lernt.|No usó palabras de verdad porque las palabras con significado se aprenden más fácilmente.
|Dann hat er gewartet und geprüft, wie viel er noch weiß.|Después esperó y comprobó cuánto sabía todavía.
|Das Ergebnis war traurig: Nach einer Stunde war mehr als die Hälfte weg.|El resultado fue triste: después de una hora había desaparecido más de la mitad.
|Nach einem Tag waren es ungefähr zwei Drittel.|Después de un día, unos dos tercios.
|Aber es gibt auch eine gute Nachricht. Wenn man wiederholt, vergisst man langsamer.|Pero también hay una buena noticia. Si se repasa, se olvida más despacio.
|Und es ist besser, wenn man an verschiedenen Tagen wiederholt und nicht alles an einem Abend.|Y es mejor repasar en días distintos, y no todo en una noche.
|Viele Schüler glauben, dass sie viel wissen, weil sie den Text dreimal gelesen haben.|Muchos alumnos creen que saben mucho porque han leído el texto tres veces.
|Lesen ist aber nicht genug. Mach das Buch zu und frag dich: Was weiß ich noch?|Pero leer no es suficiente. Cierra el libro y pregúntate: ¿qué sé todavía?
|Das ist schwieriger, und deshalb funktioniert es.|Eso es más difícil, y por eso funciona.
|Also: heute zehn Minuten, morgen fünf Minuten, nächste Woche wieder fünf.|Así que: hoy diez minutos, mañana cinco, la semana que viene otros cinco.
|Und vergiss nicht: Vergessen ist kein Problem. Es ist der Anfang vom Lernen.|Y no olvides una cosa: olvidar no es un problema. Es el principio de aprender.`,
gloss: `
also = así que
vergiss = olvida (vergessen)
dumm = tonto
mehr = más; «nichts mehr»: ya nada
1885 = achtzehnhundertfünfundachtzig: mil ochocientos ochenta y cinco
Vergessen = el olvido, olvidar
über = sobre
deshalb = por eso
Versuche = experimentos
sich = sí mismo
selbst = mismo
Silben = sílabas
Bedeutung = el significado
echten = de verdad, reales
man = se (impersonal)
geprüft = comprobado (prüfen)
wie = como; «wie viel»: cuánto
Hälfte = la mitad
weg = desaparecido, perdido
Drittel = tercio
verschiedenen = distintos
dreimal = tres veces
Text = el texto
funktioniert = funciona
nächste = próxima
Lernen = aprender
Beispiel = el ejemplo
gute = buena
wux = sílaba inventada
caz = sílaba inventada
frag = pregunta (fragen)
traurig = triste
Anfang = el principio
Testperson = persona de prueba, sujeto del experimento
Gedächtnis = la memoria
dich = te
fast = casi
langsamer = más despacio
schwieriger = más difícil
leichter = más fácil, más fácilmente`,
qs: [
['¿Con quién experimentó Ebbinghaus?', 'Consigo mismo', 'Con sus alumnos', 'Con niños', '«Nur eine Testperson: sich selbst».'],
['Warum hat er Silben ohne Bedeutung gelernt?', 'Weil Wörter mit Bedeutung leichter sind', 'Weil er kein Deutsch konnte', 'Weil sie lustig sind', 'Con palabras reales habría recordado más, y el experimento no habría sido justo.'],
['¿Cuánto olvidó en una hora?', 'Más de la mitad', 'Casi nada', 'Todo', '«Nach einer Stunde war mehr als die Hälfte weg».'],
['Según el texto, ¿qué funciona mejor?', 'Cerrar el libro y preguntarte lo que sabes', 'Leer el texto tres veces', 'Estudiarlo todo en una noche', 'Es más difícil que releer, y precisamente por eso funciona.']] },

{ id: 'h-n7', u: 'u35', t: 'Greta 7: Der Anruf', d: 'Por fin, el abuelo explica por qué se marchó.', intro: 'Nora ha prometido llamar cada día. Esta noche tiene una pregunta difícil. Greta está sentada a su lado y escucha.',
text: `
Opa|Nora! Isst du genug? Ist das Wetter schön?|¡Nora! ¿Comes bien? ¿Hace buen tiempo?
Nora|Ja, Opa. Ich möchte wissen, warum du 1961 aus Berlin weggegangen bist.|Sí, abuelo. Quiero saber por qué te fuiste de Berlín en 1961.
|Am Telefon war es still.|Al teléfono no se oía nada.
Opa|Am 12. August ist ein Telegramm gekommen. Mein Vater war sehr krank.|El 12 de agosto llegó un telegrama. Mi padre estaba muy enfermo.
Opa|Ich bin noch am selben Abend gefahren, weil es nur einen Zug gab.|Me marché esa misma noche, porque solo había un tren.
Opa|Ich habe gedacht, dass ich in zwei Wochen wieder in Berlin bin.|Pensé que en dos semanas estaría de vuelta en Berlín.
Nora|Weißt du, dass Greta dir einen Brief geschrieben hat?|¿Sabes que Greta te escribió una carta?
Opa|Welchen Brief?|¿Qué carta?
Nora|Er war im Briefkasten. Sie wollte zu dir kommen, Opa. Mit einem Koffer.|Estaba en el buzón. Quería irse contigo, abuelo. Con una maleta.
|Opa hat lange nichts gesagt.|El abuelo no dijo nada durante un buen rato.
Opa|Ich habe geglaubt, dass sie mich nicht mehr liebt.|Yo creía que ya no me quería.
Nora|Aber warum hast du ihr nie geschrieben?|Pero ¿por qué no le escribiste nunca?
Opa|Nie? Ich habe ihr jeden Monat geschrieben! Drei Jahre lang!|¿Nunca? ¡Le escribí todos los meses! ¡Durante tres años!
|Greta hat Noras Hand genommen. Ihre Hand war kälter als das Fenster.|Greta le cogió la mano a Nora. Tenía la mano más fría que la ventana.
Greta|Kein Brief ist angekommen, Martí. Kein einziger.|No llegó ninguna carta, Martí. Ni una sola.
|Und dann haben zwei alte Menschen am Telefon geweint.|Y entonces dos personas mayores lloraron al teléfono.
Emil|Wenn er 36 Briefe geschrieben hat, wo sind sie jetzt?|Si escribió 36 cartas, ¿dónde están ahora?`,
gloss: `
1961 = neunzehnhunderteinundsechzig: mil novecientos sesenta y uno
weggegangen = ido, marchado (weggehen)
Telefon = el teléfono
still = en silencio
Telegramm = el telegrama
12 = zwölften: (día) doce
August = agosto
gab = había (es gibt)
wollte = quería (wollen)
gedacht = pensado (denken)
Briefkasten = el buzón
mehr = más; «nicht mehr»: ya no
Noras = de Nora
Hand = la mano
kälter = más fría
selben = mismo
einziger = único, sola
alte = mayores, viejas
geweint = llorado (weinen)
36 = sechsunddreißig: treinta y seis
lang = durante
welchen = qué, cuál`,
qs: [
['¿Por qué se fue Martí de Berlín?', 'Su padre estaba muy enfermo', 'Perdió el trabajo', 'Se había enfadado con Greta', '«Mein Vater war sehr krank»: recibió un telegrama.'],
['¿Cuándo se fue?', 'El día antes de que se cerrara la frontera', 'Un año después', 'El 13 de agosto por la mañana', 'Se marchó la noche del 12 de agosto. Por unas horas, no se enteró de nada.'],
['Was hat Martí geglaubt?', 'Dass Greta ihn nicht mehr liebt', 'Dass Greta krank ist', 'Dass Greta in Spanien ist', 'Después de «dass», el verbo va al final: «dass sie mich nicht mehr liebt».'],
['¿Cuántas cartas recibió Greta?', 'Ninguna', 'Treinta y seis', 'Tres', '«Kein einziger»: ni una sola. Ese es el nuevo misterio.']] },

{ id: 'h-job', u: 'u38', t: 'Das Vorstellungsgespräch', d: 'Clara llega pronto a la entrevista. Quizá demasiado.', intro: 'Clara busca su primer trabajo. En la entrada de la empresa hay un hombre con jersey viejo que está fregando el suelo.',
text: `
|Clara war zwanzig Minuten zu früh. In der Firma war noch niemand, nur ein älterer Mann mit einem blauen Pullover.|Clara llegó veinte minutos antes de tiempo. En la empresa aún no había nadie, solo un hombre mayor con un jersey azul.
|Er putzte den Boden und hörte dabei klassische Musik.|Estaba fregando el suelo y mientras tanto escuchaba música clásica.
Clara|Guten Morgen! Darf ich hier warten? Ich habe ein Vorstellungsgespräch.|¡Buenos días! ¿Puedo esperar aquí? Tengo una entrevista de trabajo.
Mann|Natürlich. Passen Sie auf, der Boden ist nass. Sind Sie nervös?|Claro. Tenga cuidado, el suelo está mojado. ¿Está nerviosa?
Clara|Sehr. Ich habe gelesen, dass der Chef ziemlich streng ist.|Mucho. He leído que el jefe es bastante estricto.
Mann|Ach ja? Wo steht das?|¿Ah, sí? ¿Dónde pone eso?
Clara|Im Internet. Eine frühere Mitarbeiterin hat geschrieben, dass er nie lacht.|En internet. Una antigua empleada escribió que nunca se ríe.
|Der Mann lachte sehr laut.|El hombre se rio a carcajadas.
Mann|Und warum wollen Sie trotzdem hier arbeiten?|¿Y por qué quiere trabajar aquí de todos modos?
Clara|Weil die Firma gute Fahrräder baut. Mein altes Rad ist von hier, und es ist besser als alle neuen.|Porque la empresa hace buenas bicicletas. Mi vieja bici es de aquí, y es mejor que todas las nuevas.
Clara|Aber ehrlich gesagt: Die neue Webseite ist schrecklich. Man findet nichts.|Pero, a decir verdad, la página web nueva es horrible. No se encuentra nada.
Mann|Interessant. Und was würden Sie anders machen?|Interesante. ¿Y qué haría usted de otra manera?
|Clara nahm ein Blatt Papier und zeichnete zehn Minuten lang.|Clara cogió una hoja de papel y estuvo diez minutos dibujando.
|Um neun Uhr kam eine junge Frau in einem schwarzen Kleid.|A las nueve llegó una mujer joven con un vestido negro.
Frau|Guten Morgen, Herr Winter! Haben Sie wieder selbst geputzt? Ihr Termin um neun …|¡Buenos días, señor Winter! ¿Otra vez ha fregado usted mismo? Su cita de las nueve…
Mann|Der Termin ist schon fertig. Frau Santos, können Sie am ersten Juni anfangen?|La cita ya ha terminado. Señora Santos, ¿puede empezar el uno de junio?
|Clara wurde rot. „Sie sind der strenge Chef?“|Clara se puso roja. «¿Es usted el jefe estricto?».
Mann|Nur im Internet.|Solo en internet.`,
gloss: `
niemand = nadie
älterer = mayor
Vorstellungsgespräch = la entrevista de trabajo
putzte = fregaba (putzen)
hörte = escuchaba (hören)
dabei = mientras tanto
klassische = clásica
ziemlich = bastante
streng = estricto
strenge = estricto
ach = ah
frühere = antigua, anterior
Mitarbeiterin = la empleada
lachte = se rio (lachen)
baut = construye, fabrica (bauen)
Rad = la bici
alle = todas
ehrlich = sincero («ehrlich gesagt»: a decir verdad)
Webseite = la página web
man = se (impersonal)
anders = de otra manera
nahm = cogió (nehmen)
Blatt = la hoja
Papier = el papel
zeichnete = dibujó (zeichnen)
kam = llegó (kommen)
selbst = usted mismo
fertig = terminado
Juni = junio
ersten = primero, uno
wurde = se puso (werden)
Herr = señor
steht = está; en un texto, «pone»
passen = «passen Sie auf»: tenga cuidado
auf = parte de «aufpassen» (tener cuidado)
altes = vieja
gute = buenas
neuen = nuevas
blauen = azul
schwarzen = negro
lang = durante`,
qs: [
['¿Quién es el hombre que friega?', 'El jefe de la empresa', 'Un candidato', 'El conserje', 'La mujer lo llama «Herr Winter» y él mismo le ofrece el puesto.'],
['Was findet Clara schrecklich?', 'Die neue Webseite', 'Ihr altes Fahrrad', 'Die Musik', '«Die neue Webseite ist schrecklich. Man findet nichts».'],
['¿Qué convence al jefe?', 'Que es sincera y propone una solución', 'Que llega tarde', 'Que tiene mucha experiencia', 'Critica la web, pero también dibuja cómo mejorarla.'],
['¿Cuándo fue la entrevista de verdad?', 'Antes de las nueve, sin que Clara lo supiera', 'A las nueve en punto', 'El uno de junio', '«Der Termin ist schon fertig»: ya la había hecho.']] },

{ id: 'h-n8', u: 'u40', t: 'Greta 8: Das Archiv', d: 'Treinta y seis cartas que alguien guardó.', intro: 'En la Alemania del Este, la policía secreta (la Stasi) abría muchas cartas del extranjero. Hoy la gente puede pedir ver su expediente. Greta lo pidió hace meses.',
text: `
|Greta hatte vor vielen Monaten einen Antrag gestellt. An einem grauen Dienstag kam endlich die Antwort.|Greta había hecho una solicitud hacía muchos meses. Un martes gris llegó por fin la respuesta.
Emil|Oma, wir dürfen deine Akte lesen! Willst du das wirklich?|¡Abuela, podemos leer tu expediente! ¿De verdad quieres?
Greta|Ja. In meinem Alter hat man keine Angst mehr vor altem Papier.|Sí. A mi edad ya no se tiene miedo a unos papeles viejos.
|Im Archiv legte ein freundlicher Mann eine dicke Mappe auf den Tisch.|En el archivo, un hombre amable puso una gruesa carpeta sobre la mesa.
|Auf der ersten Seite stand: „Kontakt mit einem Ausländer“.|En la primera página ponía: «Contacto con un extranjero».
|Dann kam ein großer brauner Umschlag. Greta öffnete ihn langsam.|Luego venía un gran sobre marrón. Greta lo abrió despacio.
|Es waren Briefe aus Barcelona. Alle geöffnet, alle gelesen, aber nicht von ihr.|Eran cartas de Barcelona. Todas abiertas, todas leídas, pero no por ella.
Nora|Sechsunddreißig. Opa hat die Wahrheit gesagt.|Treinta y seis. El abuelo dijo la verdad.
|Greta nahm den letzten Brief. Das dünne Papier war gelb.|Greta cogió la última carta. El fino papel estaba amarillo.
Brief|Liebe Greta, das ist mein letzter Brief. Du antwortest nicht, und ich verstehe es.|Querida Greta: esta es mi última carta. No contestas, y lo entiendo.
Brief|Ich werde den kleinen Schlüssel behalten. Eines Tages wird jemand fragen.|Conservaré la pequeña llave. Algún día alguien preguntará.
|Greta lächelte. „Er hatte recht“, sagte sie. „Aber es hat ein bisschen lange gedauert.“|Greta sonrió. «Tenía razón», dijo. «Pero ha tardado un poco».
Emil|Was wirst du jetzt machen, Oma?|¿Qué vas a hacer ahora, abuela?
Greta|Ich werde antworten. Auf alle. Hast du genug Papier?|Voy a contestar. A todas. ¿Tienes bastante papel?`,
gloss: `
sechsunddreißig = treinta y seis
Antrag = la solicitud
gestellt = «einen Antrag stellen»: hacer una solicitud
Akte = el expediente
wirklich = de verdad
Alter = la edad
mehr = más; «keine … mehr»: ya no
Archiv = el archivo
legte = puso (legen)
dicke = gruesa
Mappe = la carpeta
Seite = la página
stand = ponía (stehen)
Kontakt = el contacto
Ausländer = extranjero
kam = llegó, venía (kommen)
Umschlag = el sobre
öffnete = abrió (öffnen)
nahm = cogió (nehmen)
letzten = última
letzter = última
dünne = fino
liebe = querida
behalten = conservar
jemand = alguien
lächelte = sonrió (lächeln)
sagte = dijo (sagen)
recht = razón («recht haben»: tener razón)
gedauert = durado, tardado (dauern)
man = se, uno
Papier = el papel
grauen = gris
altem = viejo
freundlicher = amable
brauner = marrón
großer = gran
kleinen = pequeña
vielen = muchos
auf = sobre, en; «antworten auf»: contestar a
von = de; aquí «por»
Wahrheit = la verdad`,
qs: [
['¿Quién había leído las cartas de Martí?', 'La policía secreta', 'Greta', 'Los padres de Greta', 'Estaban «alle gelesen, aber nicht von ihr»: abiertas y guardadas en su expediente.'],
['Wie viele Briefe sind im Umschlag?', 'Sechsunddreißig', 'Vierundzwanzig', 'Dreizehn', 'Uno al mes durante tres años: el abuelo decía la verdad.'],
['¿Por qué guardó Martí la llave?', 'Creía que alguien preguntaría algún día', 'Quería venderla', 'Se le olvidó devolverla', '«Eines Tages wird jemand fragen»: es futuro, con «werden».'],
['¿Qué va a hacer Greta?', 'Contestar a todas las cartas', 'Quemar las cartas', 'Viajar esa misma noche', '«Ich werde antworten. Auf alle».']] },

{ id: 'h-koepenick', u: 'u42', t: 'Der falsche Hauptmann', d: 'Una historia real: cómo robar un ayuntamiento con un disfraz.', intro: 'Esto pasó de verdad en 1906, en Köpenick, cerca de Berlín. En la Alemania de aquella época, un uniforme lo abría todo. Los hechos son reales; los diálogos son una versión libre.',
text: `
|Wilhelm Voigt war Schuhmacher und siebenundfünfzig Jahre alt.|Wilhelm Voigt era zapatero y tenía cincuenta y siete años.
|Er hatte fast die Hälfte seines Lebens im Gefängnis verbracht und fand keine Arbeit.|Había pasado casi la mitad de su vida en la cárcel y no encontraba trabajo.
|Im Oktober 1906 kaufte er in verschiedenen Läden eine alte Uniform: Hauptmann, erstes Garderegiment.|En octubre de 1906 compró en varias tiendas un uniforme usado: capitán del primer regimiento de la guardia.
|Dann ging er auf die Straße und wartete, bis er einige Soldaten sah.|Después salió a la calle y esperó hasta que vio a unos soldados.
Voigt|Halt! Sie kommen mit mir. Befehl vom Kaiser!|¡Alto! Ustedes vienen conmigo. ¡Orden del káiser!
|Die Soldaten stellten keine Fragen. Sie sahen nur die Uniform.|Los soldados no hicieron preguntas. Solo vieron el uniforme.
|Mit dem Zug fuhren sie nach Köpenick. Am Bahnhof bezahlte Voigt seinen Männern sogar das Mittagessen.|Fueron en tren a Köpenick. En la estación, Voigt incluso les pagó la comida a sus hombres.
|Im Rathaus stellte er Soldaten vor alle Türen und ging zum Bürgermeister.|En el ayuntamiento puso soldados en todas las puertas y fue a ver al alcalde.
Voigt|Sie sind verhaftet.|Queda usted detenido.
Bürgermeister|Aber warum? Haben Sie einen Befehl?|Pero ¿por qué? ¿Tiene usted una orden?
Voigt|Meine Soldaten sind mein Befehl.|Mi orden son mis soldados.
|Danach ließ er sich die Kasse geben, mehr als dreitausend Mark, und unterschrieb mit einem falschen Namen.|Después hizo que le entregaran la caja, más de tres mil marcos, y firmó con un nombre falso.
|Zu den Soldaten sagte er: „Bleiben Sie noch eine halbe Stunde hier.“ Dann nahm er den Zug und verschwand.|A los soldados les dijo: «Quédense aquí media hora más». Luego cogió el tren y desapareció.
|Zehn Tage später fand ihn die Polizei. Aber ganz Deutschland lachte schon.|Diez días más tarde lo encontró la policía. Pero toda Alemania ya se estaba riendo.
|Auch der Kaiser soll gelacht haben. Nach weniger als zwei Jahren ließ er Voigt frei.|Dicen que hasta el káiser se rio. En menos de dos años dejó libre a Voigt.
|Heute steht vor dem Rathaus von Köpenick eine Statue: ein kleiner Mann in einer großen Uniform.|Hoy hay una estatua delante del ayuntamiento de Köpenick: un hombre pequeño con un gran uniforme.`,
gloss: `
wartete = esperó (warten)
lachte = se reía (lachen)
Hauptmann = el capitán
Schuhmacher = zapatero
Hälfte = la mitad
seines = de su
Lebens = vida (genitivo de das Leben)
Gefängnis = la cárcel
verbracht = pasado (verbringen)
fand = encontró, encontraba (finden)
Oktober = octubre
1906 = neunzehnhundertsechs: mil novecientos seis
verschiedenen = varias, distintas
Läden = tiendas (der Laden)
Uniform = el uniforme
erstes = primer
Garderegiment = regimiento de la guardia
bis = hasta, hasta que
einige = algunos
Soldaten = soldados
sah = vio (sehen)
sahen = vieron (sehen)
halt = alto
Befehl = la orden
Kaiser = el káiser, el emperador
stellten = pusieron («Fragen stellen»: hacer preguntas)
stellte = puso (stellen)
fuhren = fueron, viajaron (fahren)
bezahlte = pagó (bezahlen)
sogar = incluso
Bürgermeister = el alcalde
verhaftet = detenido
ließ = hizo que, dejó («ließ frei»: puso en libertad)
Mark = marcos (moneda)
unterschrieb = firmó (unterschreiben)
halbe = media
nahm = cogió (nehmen)
verschwand = desapareció (verschwinden)
ganz = todo, toda
soll = «soll gelacht haben»: dicen que se rio
weniger = menos
Statue = la estatua
dreitausend = tres mil
siebenundfünfzig = cincuenta y siete
falschen = falso
Köpenick = Köpenick (barrio de Berlín)
Polizei = la policía
fast = casi
ging = fue (gehen)
kaufte = compró (kaufen)
sich = le, a él («ließ sich geben»: hizo que le dieran)
Kasse = la caja (del dinero)`,
qs: [
['¿Era Voigt militar?', 'No, era zapatero', 'Sí, era capitán', 'Sí, pero ya retirado', '«Wilhelm Voigt war Schuhmacher». El uniforme lo compró usado.'],
['Warum gingen die Soldaten mit ihm?', 'Weil sie die Uniform sahen', 'Weil er ihnen Geld gab', 'Weil sie ihn kannten', '«Sie sahen nur die Uniform» y no hicieron preguntas.'],
['¿Qué respondió cuando le pidieron la orden?', 'Que su orden eran sus soldados', 'Que la había perdido', 'Que llamaran al káiser', '«Meine Soldaten sind mein Befehl»: la frase clave de la historia.'],
['¿Qué critica esta historia?', 'La obediencia ciega a un uniforme', 'El precio de los trenes', 'La pereza de los soldados', 'Por eso se rio toda Alemania: nadie comprobó nada.']] },

{ id: 'h-n9', u: 'u45', t: 'Greta 9: Der Koffer', d: 'Greta escribe lo que nunca le había contado a nadie.', intro: 'Greta ha empezado a contestar las cartas. Esta es la primera respuesta, sesenta y cinco años después. Está en Präteritum, como los relatos.',
text: `
Greta|Lieber Martí, du hast mich in deinem ersten Brief gefragt, wie es mir geht.|Querido Martí: en tu primera carta me preguntaste cómo estoy.
Greta|Entschuldige, dass ich erst jetzt antworte.|Perdona que conteste ahora.
Greta|Als die Mauer kam, war ich zwanzig. Ich stand mit einem Koffer auf der Straße, der viel zu leicht war.|Cuando llegó el Muro, yo tenía veinte años. Estaba en la calle con una maleta que pesaba demasiado poco.
Greta|Ich ging jeden Sonntag zu der Straße, wo ich dich auf der anderen Seite vermutete.|Todos los domingos iba a la calle donde imaginaba que estabas, al otro lado.
Greta|Manchmal winkte dort ein Mann, der einen Hut trug wie du. Ich winkte zurück.|A veces saludaba con la mano un hombre que llevaba un sombrero como el tuyo. Yo le devolvía el saludo.
Greta|Nach zwei Jahren hörte ich auf. Ich war nicht traurig, ich war wütend.|Al cabo de dos años lo dejé. No estaba triste, estaba furiosa.
Greta|Ich wurde Lehrerin. Ich heiratete einen Mann, den ich gernhatte und der mich nie nach dem Koffer fragte.|Me hice profesora. Me casé con un hombre al que quería y que nunca me preguntó por la maleta.
Greta|Wir hatten eine Tochter, die immer die Wahrheit sagte. Das war nicht immer leicht.|Tuvimos una hija que siempre decía la verdad. No siempre fue fácil.
Greta|Am 9. November 1989 saß ich in der Küche, als meine Nachbarin an die Tür klopfte.|El 9 de noviembre de 1989 estaba sentada en la cocina cuando mi vecina llamó a la puerta.
Greta|„Die Mauer ist offen!“, rief sie. Ich glaubte ihr nicht.|«¡El Muro está abierto!», gritó. No la creí.
Greta|In dieser Nacht ging ich zum ersten Mal wieder über die Brücke. Alle Leute umarmten sich.|Aquella noche volví a cruzar el puente por primera vez. Toda la gente se abrazaba.
Greta|Ich ging zu der alten Fabrik. Die Tür war zu, und es regnete.|Fui a la vieja fábrica. La puerta estaba cerrada y llovía.
Greta|Da stand ich, achtundvierzig Jahre alt, und lachte und weinte gleichzeitig.|Allí estaba yo, con cuarenta y ocho años, riendo y llorando a la vez.
Greta|Es gibt etwas, was ich dir nie sagen konnte: Ich habe den Koffer noch.|Hay algo que nunca pude decirte: todavía tengo la maleta.
Greta|Er ist nicht mehr leicht. Deine Greta|Ya no pesa poco. Tu Greta`,
gloss: `
kam = llegó (kommen)
ging = iba, fui (gehen)
lieber = querido
entschuldige = perdona (entschuldigen)
erst = «erst jetzt»: ahora, tan tarde
Mauer = el muro
stand = estaba de pie (stehen)
anderen = otro
Seite = el lado
vermutete = suponía, imaginaba (vermuten)
winkte = saludaba con la mano (winken)
trug = llevaba (tragen)
Hut = el sombrero
zurück = de vuelta («winkte zurück»: devolvía el saludo)
hörte = «hörte auf»: lo dejé (aufhören)
auf = en, sobre; parte de «aufhören» (dejar de)
wurde = me hice (werden)
heiratete = me casé con (heiraten)
gernhatte = quería, tenía cariño (gernhaben)
saß = estaba sentada (sitzen)
klopfte = llamó, golpeó (klopfen)
offen = abierto
rief = gritó (rufen)
Mal = vez («zum ersten Mal»: por primera vez)
umarmten = se abrazaban (umarmen)
Fabrik = la fábrica
achtundvierzig = cuarenta y ocho
weinte = lloraba (weinen)
gleichzeitig = a la vez
1989 = neunzehnhundertneunundachtzig: mil novecientos ochenta y nueve
9 = neunten: (día) nueve
November = noviembre
dieser = aquella
sich = se, unos a otros
glaubte = creí (glauben)
fragte = preguntó (fragen)
als = cuando
zu = a; demasiado; «war zu»: estaba cerrada
lachte = reía (lachen)
regnete = llovía (regnen)
da = allí`,
qs: [
['¿Qué hacía Greta los domingos?', 'Iba a la calle del Muro donde creía que estaba Martí', 'Escribía cartas', 'Trabajaba en la fábrica', '«Ich ging jeden Sonntag zu der Straße…»: durante dos años.'],
['Wer winkte auf der anderen Seite?', 'Ein Mann mit Hut, aber nicht Martí', 'Martí', 'Ihre Schwester', 'Martí ya estaba en Barcelona. Ella no lo sabía.'],
['¿Qué pasó el 9 de noviembre de 1989?', 'Se abrió el Muro', 'Se casó Greta', 'Se construyó el Muro', 'Es un hecho histórico: esa noche cayó el Muro de Berlín.'],
['¿Qué quiere decir «Er ist nicht mehr leicht»?', 'La maleta ahora está llena de recuerdos', 'La maleta se ha roto', 'La carta es difícil', 'En 1961 apenas llevaba nada. Ahora «pesa» toda una vida.']] },

{ id: 'h-strom', u: 'u49', t: 'Die Stromrebellen', d: 'Historia real: un pueblo que se compró su red eléctrica.', intro: 'Schönau es una pequeña localidad de la Selva Negra con unos 2400 habitantes. Esto ocurrió de verdad.',
text: `
|Im April 1986 explodierte in Tschernobyl ein Reaktor. Auch in Deutschland hatten viele Menschen Angst.|En abril de 1986 explotó un reactor en Chernóbil. También en Alemania mucha gente tuvo miedo.
|In Schönau trafen sich einige Eltern. Sie fragten sich: Was können wir selbst tun?|En Schönau se reunieron algunos padres. Se preguntaron: ¿qué podemos hacer nosotros?
|Zuerst wollten sie einfach Strom sparen. Es gab sogar einen Wettbewerb: Wer verbraucht am wenigsten?|Al principio solo querían ahorrar electricidad. Hubo incluso un concurso: ¿quién consume menos?
|Dann baten sie die Stromfirma um Hilfe. Die Firma hatte aber kein Interesse.|Después pidieron ayuda a la compañía eléctrica. Pero a la empresa no le interesaba.
|Je mehr verbraucht wird, desto mehr wird verdient. So einfach war das.|Cuanto más se consume, más se gana. Así de sencillo.
|Da hatte jemand eine verrückte Idee: „Wir kaufen das Stromnetz.“|Entonces alguien tuvo una idea loca: «Compramos la red eléctrica».
|Alle lachten. Ein Dorf, das sein eigenes Netz kauft? Das wäre unmöglich!|Todos se rieron. ¿Un pueblo que compra su propia red? ¡Eso sería imposible!
|Zweimal wurde in Schönau abgestimmt. Zweimal gewannen die Rebellen, aber nur knapp.|En Schönau se votó dos veces. Las dos ganaron los rebeldes, pero por poco.
|Jetzt fehlte nur noch das Geld: mehrere Millionen Mark.|Ahora solo faltaba el dinero: varios millones de marcos.
|In ganz Deutschland wurde gesammelt. Tausende Menschen spendeten, um dem kleinen Ort zu helfen.|Se recaudó en toda Alemania. Miles de personas donaron para ayudar a la pequeña localidad.
|Im Jahr 1997 war es endlich so weit: Das Netz gehörte den Bürgern.|En el año 1997 llegó por fin el momento: la red pertenecía a los ciudadanos.
|Heute wird aus Schönau Ökostrom in das ganze Land verkauft.|Hoy, desde Schönau se vende electricidad verde a todo el país.
|Wenn die Eltern damals auf die Politiker gewartet hätten, wäre vielleicht nichts passiert.|Si aquellos padres hubieran esperado a los políticos, quizá no habría pasado nada.
|Und du? Was würdest du in deiner Stadt verändern, wenn du könntest?|¿Y tú? ¿Qué cambiarías en tu ciudad si pudieras?`,
gloss: `
lachten = se rieron (lachen)
Rebellen = rebeldes
April = abril
1986 = neunzehnhundertsechsundachtzig: mil novecientos ochenta y seis
1997 = neunzehnhundertsiebenundneunzig: mil novecientos noventa y siete
explodierte = explotó (explodieren)
Tschernobyl = Chernóbil
Reaktor = el reactor
Schönau = Schönau (localidad de la Selva Negra)
trafen = «trafen sich»: se reunieron (treffen)
einige = algunos
selbst = nosotros mismos
tun = hacer
zuerst = primero, al principio
sogar = incluso
Wettbewerb = el concurso
wenigsten = «am wenigsten»: lo que menos
baten = «baten um»: pidieron (bitten)
Stromfirma = la compañía eléctrica
Interesse = el interés
je = «je mehr … desto mehr»: cuanto más… más
desto = «je mehr … desto mehr»: cuanto más… más
so = así
jemand = alguien
verrückte = loca
Stromnetz = la red eléctrica
Netz = la red
eigenes = propia
zweimal = dos veces
abgestimmt = votado (abstimmen)
gewannen = ganaron (gewinnen)
knapp = por poco
fehlte = faltaba (fehlen)
mehrere = varios
Millionen = millones
Mark = marcos (moneda)
Tausende = miles
spendeten = donaron (spenden)
Bürgern = ciudadanos (der Bürger)
Ökostrom = electricidad verde
gab = había, hubo (es gibt)
verändern = cambiar
um = «um … zu»: para; con «bitten»: pedir
ganz = toda
ganze = todo
kleinen = pequeña
wurde = «wurde» + participio: pasiva en pasado, «se…»
da = entonces
gehörte = pertenecía (gehören)
fragten = preguntaron (fragen)
wollten = querían (wollen)
sich = se
wäre = sería; habría
hätten = «gewartet hätten»: hubieran esperado
könntest = pudieras
Angst = el miedo
weit = lejos («es war so weit»: llegó el momento)
unmöglich = imposible
einfach = simplemente; sencillo`,
qs: [
['¿Qué hecho lo puso todo en marcha?', 'El accidente de Chernóbil', 'Unas elecciones', 'Un apagón en el pueblo', '«Im April 1986 explodierte in Tschernobyl ein Reaktor».'],
['Warum hat die Stromfirma nicht geholfen?', 'Weil sie mit mehr Verbrauch mehr verdient', 'Weil sie kein Geld hatte', 'Weil sie die Idee schon kannte', '«Je mehr verbraucht wird, desto mehr wird verdient».'],
['¿Cómo consiguieron el dinero?', 'Con donaciones de toda Alemania', 'Con un premio de lotería', 'Lo pagó el Estado', '«Tausende Menschen spendeten, um dem kleinen Ort zu helfen».'],
['¿Cuál es la idea de fondo del texto?', 'La gente corriente puede cambiar las cosas', 'La electricidad es demasiado cara', 'Los pueblos pequeños son aburridos', 'Si hubieran esperado a los políticos, quizá no habría pasado nada.']] },

{ id: 'h-n10', u: 'u50', t: 'Greta 10: Gleis 24', d: 'Si tuvieras 85 años, ¿te subirías a ese tren?', intro: 'Último capítulo. El abuelo Martí ha recibido la carta de Greta. Nora lo llama desde Berlín.',
text: `
Nora|Opa, hast du den Brief gelesen?|Abuelo, ¿has leído la carta?
Opa|Zehnmal. Wenn ich jünger wäre, würde ich sofort kommen.|Diez veces. Si fuera más joven, iría ahora mismo.
Nora|Du bist fünfundachtzig, nicht tot.|Tienes ochenta y cinco años, no estás muerto.
Opa|Und was sollte ich ihr sagen? Es wäre peinlich.|¿Y qué debería decirle? Me daría vergüenza.
Nora|An deiner Stelle würde ich nicht reden. Ich würde tanzen.|Yo en tu lugar no hablaría. Bailaría.
Opa|Ich kann nicht tanzen. Das weiß sie.|No sé bailar. Ella lo sabe.
|Drei Tage lang wurde in Barcelona diskutiert. Die ganze Familie war dagegen: zu weit, zu heiß, zu alt.|Durante tres días se discutió en Barcelona. Toda la familia estaba en contra: demasiado lejos, demasiado calor, demasiado mayor.
|Am vierten Tag war Opas Bett leer. Auf dem Tisch lag ein Zettel.|Al cuarto día, la cama del abuelo estaba vacía. En la mesa había una nota.
Opa|Ich habe 65 Jahre gewartet, um diesen Zug zu nehmen. Bitte keine Vorschläge mehr.|He esperado 65 años para coger este tren. Por favor, no más sugerencias.
|Zwei Tage später stand Greta am Berliner Hauptbahnhof. Sie trug ein blaues Kleid und einen alten Koffer.|Dos días después, Greta estaba en la estación central de Berlín. Llevaba un vestido azul y una maleta vieja.
Emil|Oma, warum hast du den Koffer mitgebracht? Du wohnst doch hier!|Abuela, ¿por qué has traído la maleta? ¡Si vives aquí!
Greta|Ich habe versprochen, mit einem Koffer zu kommen.|Prometí venir con una maleta.
|Der Zug kam an, natürlich mit Verspätung. Ein alter Mann mit Hut stieg langsam aus.|El tren llegó, con retraso, claro. Un anciano con sombrero bajó despacio.
|Eine Minute lang sagte keiner etwas.|Durante un minuto nadie dijo nada.
Opa|Entschuldigung. Ich bin ein bisschen zu spät.|Perdona. Llego un poco tarde.
Greta|65 Jahre und elf Minuten.|65 años y once minutos.
|Dann stellte sie den Koffer auf den Boden und nahm seine Hand.|Entonces dejó la maleta en el suelo y le cogió la mano.
|Und mitten auf dem Bahnsteig, zwischen Touristen und Fahrrädern, tanzten sie. Er konnte es immer noch nicht.|Y en mitad del andén, entre turistas y bicicletas, bailaron. Él seguía sin saber.`,
gloss: `
zehnmal = diez veces
jünger = más joven
tot = muerto
fünfundachtzig = ochenta y cinco
65 = fünfundsechzig: sesenta y cinco
diskutiert = discutido, debatido (diskutieren)
wurde = «wurde diskutiert»: se discutió (pasiva)
ganze = toda
vierten = cuarto
Opas = del abuelo
lag = estaba, había (liegen)
Zettel = la nota, el papelito
diesen = este
mehr = más
Berliner = de Berlín
Hauptbahnhof = la estación central
trug = llevaba (tragen)
stand = estaba de pie (stehen)
blaues = azul
kam = «kam an»: llegó (ankommen)
an = en; parte de «ankommen» (llegar)
alter = viejo, mayor
Hut = el sombrero
stieg = «stieg aus»: bajó (aussteigen)
aus = de; parte de «aussteigen» (bajar)
keiner = nadie
stellte = puso, dejó (stellen)
nahm = cogió (nehmen)
Hand = la mano
mitten = en mitad («mitten auf»)
Bahnsteig = el andén
tanzten = bailaron (tanzen)
Fahrrädern = bicicletas
immer = siempre («immer noch»: todavía)
sagte = dijo (sagen)
doch = pero si… (sorpresa)
lang = durante
versprochen = prometido (versprechen)
dagegen = en contra
sollte = debería`,
qs: [
['¿Qué opinaba la familia del viaje?', 'Que era una mala idea', 'Que debía ir en avión', 'Que tenía que ir con Nora', '«Die ganze Familie war dagegen»: todos estaban en contra.'],
['Warum hat Greta einen Koffer mitgebracht?', 'Weil sie es 1961 versprochen hat', 'Weil sie nach Spanien fährt', 'Weil Martí ihn braucht', 'En la carta de 1961 decía que iría con una maleta. Cumple su promesa.'],
['¿Qué le aconseja Nora a su abuelo?', 'Bailar en vez de hablar', 'Escribir otra carta', 'Quedarse en casa', '«An deiner Stelle würde ich nicht reden. Ich würde tanzen».'],
['¿Cuánto tarde llega Martí, según Greta?', '65 años y 11 minutos', '11 minutos', 'Dos días', 'Los once minutos son el retraso del tren; el resto, la historia entera.']] }
];
['Nora', 'Emil', 'Greta', 'Martí', 'Vidal', 'Max', 'Lea', 'Jana', 'Ruth', 'Sofie', 'Krause', 'Blum', 'Tobias', 'Mia', 'Bruno', 'Clara', 'Winter', 'Santos', 'Voigt', 'Wilhelm', 'Hermann', 'Ebbinghaus'].forEach(n => Z.proper.add(n));
