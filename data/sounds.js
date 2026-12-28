/* Zack · los sonidos del alemán para quien habla español y catalán.
   Z.sound({ id permanente, s letras, t título, how pasos, es y ca comparación, lips [ancho, alto, texto],
     pairs  «palabra=traducción/palabra=traducción» (suenan distinto),
     same   igual, pero las dos suenan igual,
     rules  «pregunta|correcta|otra/otra|por qué»,
     rep    «alemán|español|en qué fijarse» })
   El progreso se guarda con el id y con las palabras de cada pareja: no cambies un id ya publicado. */
(function (Z) {
  'use strict';
  const L = t => (t || '').trim().split('\n').map(x => x.trim()).filter(Boolean);
  const pair = l => l.split('/').map(p => { const [de, es] = p.split('='); return { de, es }; });
  Z.soundList = [];
  Z.sound = o => Z.soundList.push(Object.assign(o, { pairs: L(o.pairs).map(pair), same: L(o.same).map(pair),
    rules: L(o.rules).map(l => { const [q, a, w, why] = l.split('|'); return { q, a, w: w.split('/'), why }; }),
    rep: L(o.rep).map(l => { const [de, es, tip] = l.split('|'); return { de, es, tip }; }) }));

  Z.sound({ id: 'ue', s: 'ü', t: 'La ü', sub: 'Brüder no es Bruder', lips: [22, 20, 'Labios redondos, lengua de «i»'],
    how: ['Di una «i» larga: iiii.', 'No muevas la lengua.', 'Redondea los labios como para silbar. Lo que sale es la ü.'],
    es: 'No existe en español. Si te sale «u», has echado la lengua atrás. Si te sale «i», te faltan labios.',
    ca: 'En catalán tampoco existe: la ü de «qüestió» es una u normal.',
    pairs: `
Bruder=hermano/Brüder=hermanos
Mutter=madre/Mütter=madres
Kuchen=pastel/Küchen=cocinas
fuhr=fue (en vehículo)/für=para
musste=tuvo que/müsste=tendría que
vier=cuatro/für=para
Tier=animal/Tür=puerta
liegen=estar tumbado/lügen=mentir
Kissen=cojín/küssen=besar
spielen=jugar/spülen=fregar`,
    rules: `
¿Cómo colocas la lengua para la ü?|Como en la «i»|Como en la «u»/Como en la «a»|La lengua se queda delante, como en la «i». Solo cambian los labios.
¿Y los labios?|Redondos, como para silbar|Estirados, como al sonreír/Muy abiertos|Sin labios redondos, «für» suena como «vier».
Si en vez de ü dices «i» en «Tür», ¿qué se entiende?|Tier (animal)|Tor (portería)/Teer (alquitrán)|Tür y Tier solo se diferencian en los labios.
Si no tienes la tecla ü, ¿cómo la escribes?|ue|uu/iu|fuer es für. Pasa igual con ä (ae) y ö (oe).`,
    rep: `
fünf Brüder|cinco hermanos|Labios redondos en las dos ü.
Die Tür ist grün.|La puerta es verde.|Empieza diciendo «i» y luego redondea.
Tschüss, bis später!|¡Adiós, hasta luego!|La ü de «Tschüss» es corta.` });

  Z.sound({ id: 'oe', s: 'ö', t: 'La ö', sub: 'schön no es schon', lips: [26, 26, 'Labios redondos, lengua de «e»'],
    how: ['Di una «e» larga: eeee.', 'Deja la lengua quieta.', 'Redondea los labios. Eso es la ö.'],
    es: 'No existe en español. Se parece a la «eu» francesa de «bleu».',
    ca: 'En catalán tampoco existe. No es la «o» abierta de «porta»: la lengua va delante.',
    pairs: `
schon=ya/schön=bonito
konnte=podía/könnte=podría
Ofen=horno/Öfen=hornos
Vogel=pájaro/Vögel=pájaros
Tochter=hija/Töchter=hijas
große=grande/Größe=talla, tamaño
kennen=conocer/können=poder
lesen=leer/lösen=resolver
Sehne=tendón/Söhne=hijos
Hefe=levadura/Höfe=patios`,
    rules: `
¿De qué vocal sale la ö?|De una «e» con labios redondos|De una «o» más larga/De una «a» cerrada|Lengua de «e», labios de «o».
Dices «schon» en vez de «schön». ¿Qué has dicho?|Ya|Bonito/Tarde|«schon» es «ya» y «schön» es «bonito».
Si dices «kennen» con los labios redondos, ¿qué sale?|können (poder)|konnten (podían)/kannten (conocían)|La única diferencia está en los labios.
¿En qué se diferencian «konnte» y «könnte»?|Podía y podría|Podía y pude/No se diferencian|Los puntos cambian el sonido y también el significado.`,
    rep: `
schöne Töchter|hijas guapas|La primera ö es larga y la segunda, corta.
Ich möchte zwölf Brötchen.|Quisiera doce panecillos.|Tres ö seguidas: no dejes de redondear.
Könnten Sie das hören?|¿Podría oír eso?|No digas «konnten».` });

  Z.sound({ id: 'eiie', s: 'ei · ie', t: 'ei o ie', sub: 'Wein, Wien y el lío de siempre',
    how: ['«ei» se lee «ai»: mein suena «main».', '«ie» es una «i» larga: Liebe suena «liibe».', 'Truco: si la i va al final (ei), oyes una i detrás de una «a». Si la e va al final (ie), la e no suena y solo alarga la i.'],
    es: 'El peligro es leer las letras a la española. «ie» nunca suena como en «tiene», y «ei» no suena como en «rey».',
    ca: '«ei» suena como en «mai», no como en «rei». «ie» suena como la i de «nit», pero más larga.',
    pairs: `
Wein=vino/Wien=Viena
Leid=pena/Lied=canción
Beine=piernas/Biene=abeja
heiß=caliente/hieß=se llamaba
bleiben=quedarse/blieben=se quedaron
schreiben=escribir/schrieben=escribieron
reisen=viajar/Riesen=gigantes
Zeile=línea/Ziele=metas
steigen=subir/stiegen=subieron`,
    rules: `
¿Cómo suena la «ei» de «mein»?|ai|ei/i larga|«ei» siempre suena «ai»: mein, drei, Zeit.
¿Cómo suena la «ie» de «vier»?|i larga|ie/ai|«ie» es una i larga, en una sola sílaba.
¿Cuál de estas palabras suena con «ai»?|drei|vier/sieben|drei lleva ei. vier y sieben llevan ie, i larga.
¿Qué palabra tiene una i larga?|Liebe|Leib/leider|Liebe lleva ie. Las otras dos llevan ei, que suena «ai».`,
    rep: `
Der Wein kommt aus Wien.|El vino viene de Viena.|Primero «ai» y luego i larga.
Wie viel Zeit bleibt?|¿Cuánto tiempo queda?|i larga, i larga, «ai», «ai».
Meine Liebe, ich schreibe dir.|Querida, te escribo.|No mezcles los dos sonidos.` });

  Z.sound({ id: 'eu', s: 'eu · äu', t: 'eu y äu', sub: 'neun y nein no son lo mismo',
    how: ['«eu» y «äu» suenan igual: «oi», como en «hoy».', '«au» suena como en español: «causa».', '«ei» es «ai». Así que nein suena «nain» y neun suena «noin».'],
    es: 'Leer «eu» como en «Europa» es el error más típico: Europa, en alemán, empieza por «oi».',
    ca: 'Es el sonido de «noi». neun suena casi como «noi» con una n al final.',
    pairs: `
neun=nueve/nein=no
Feuer=fuego/Feier=fiesta
euer=vuestro/Eier=huevos
Eule=búho/Eile=prisa
Leute=gente/Laute=sonidos
Heu=heno/Hai=tiburón
heulen=llorar, aullar/heilen=curar
Bäume=árboles/Baum=árbol
Häuser=casas/heiser=ronco`,
    same: `
Häute=pieles/heute=hoy
läuten=sonar (campanas)/Leuten=gente (dativo)`,
    rules: `
¿Cómo suena «eu» en «Deutsch»?|oi|eu/ai|Deutsch suena «doich».
¿Qué diferencia hay al hablar entre «äu» y «eu»?|Ninguna|«äu» es más larga/«äu» suena «au»|Las dos suenan «oi»: Häuser, Leute.
¿Por qué «Häuser» se escribe con äu?|Porque viene de Haus|Porque es plural y ya/Porque suena distinto|La äu te avisa de la palabra con au: Baum, Bäume.
¿Cuál suena «ai»?|nein|neun/neu|nein lleva ei. Las otras llevan eu, que suena «oi».`,
    rep: `
Heute kommen neun Leute.|Hoy vienen nueve personas.|Tres veces «oi».
Nein, nicht neun!|¡No, nueve no!|Primero «ai», luego «oi».
Deutsche Freunde in Europa|amigos alemanes en Europa|También «Europa» empieza por «oi».` });

  Z.sound({ id: 'ch', s: 'ch', t: 'ich y ach', sub: 'Una ch suave y otra fuerte',
    how: ['Detrás de a, o, u y au es fuerte, como la «j» de «bajo»: Nacht, Buch.', 'En el resto de casos es suave. Di «i» y, sin mover la lengua, sopla solo aire: ich, nicht, Milch.', 'El final -chen siempre lleva la suave: Mädchen.'],
    es: 'La fuerte ya la tienes, es nuestra jota. La suave es nueva: es más un soplido que una «ch» o una «sh».',
    ca: 'La suave no es la «x» de «caixa»: eso es la «sch» alemana. La lengua queda más plana y los labios no se redondean.',
    pairs: `
Kirche=iglesia/Kirsche=cereza
Fichte=abeto/fischte=pescaba
Löcher=agujeros/Löscher=extintor
Männchen=macho, hombrecito/Menschen=personas
dich=te, a ti/Tisch=mesa
Buch=libro/Busch=arbusto`,
    rules: `
¿Cómo es la ch de «Nacht»?|Fuerte, como nuestra «j»|Suave, como un soplido/Como la «ch» de «chico»|Va detrás de a: fuerte.
¿Y la de «Milch»?|Suave, como un soplido|Fuerte, como nuestra «j»/Como una «k»|Detrás de consonante es suave.
«Buch» lleva la fuerte. ¿Y «Bücher»?|La suave|La fuerte/Una «k»|Al cambiar u por ü, la ch pasa a ser suave.
¿Cómo suena la ch de «sechs»?|Como una «k»|Como nuestra «j»/No se pronuncia|«chs» suele sonar «ks»: sechs, wachsen.
¿Cómo acaba «wichtig» en alemán estándar?|Como «ich»|Con una «g» fuerte/La g no suena|El final -ig se pronuncia como «ich». En el sur también oirás «ik».`,
    rep: `
Ich möchte nicht.|No quiero.|Tres ch suaves: solo aire.
acht Bücher und ein Buch|ocho libros y un libro|Fuerte, suave, fuerte.
Das Mädchen lacht.|La chica se ríe.|Suave en «Mädchen» y fuerte en «lacht».` });

  Z.sound({ id: 'sch', s: 'sch · st', t: 'sch, st y sp', sub: 'El sonido de mandar callar', lips: [24, 24, 'Labios hacia fuera'],
    how: ['«sch» es el «shhh» de mandar callar, con los labios hacia fuera.', 'Al empezar palabra, «st» suena «scht» y «sp» suena «schp»: Straße, Spiel.', 'En medio o al final, «st» suena normal: Fenster, ist.'],
    es: 'No es nuestra «ch»: no hay golpe al empezar, el aire sale seguido. Y no pongas una «e» delante: Spanien, no «eschpanien».',
    ca: 'Es la «x» de «caixa» o «xocolata».',
    pairs: `
Tasche=bolsa, bolso/Tasse=taza
Busch=arbusto/Bus=autobús
Masche=punto (de lana)/Masse=masa
Schein=billete, brillo/sein=ser, estar
Schuppe=escama/Suppe=sopa
Schal=bufanda/Saal=sala
löschen=borrar/lösen=resolver`,
    rules: `
¿Cómo empieza «Straße»?|scht|st/est|Al principio de palabra, «st» suena «scht».
¿Y la «st» de «Fenster»?|st, como en español|scht/cht|En medio de palabra no cambia.
¿Cómo suena «Spanien» al empezar?|schp|sp/esp|«sp» al principio suena «schp», y sin «e» delante.
«aufstehen»: ¿cómo suena esa «st»?|scht|st/s|«stehen» conserva su «scht» aunque lleve un prefijo delante.`,
    rep: `
Sprechen Sie Spanisch?|¿Habla usted español?|«schp» en las dos palabras.
Die Schule ist in der Stadt.|La escuela está en la ciudad.|«ist» con s normal; «Stadt» con «scht».
Fischers Fritz fischt frische Fische.|Fritz, el de los Fischer, pesca peces frescos.|Es un trabalenguas alemán famoso. Primero despacio.` });

  Z.sound({ id: 'z', s: 'z', t: 'La z', sub: 'zehn empieza con «ts»',
    how: ['Pon la lengua como para una «t».', 'Suéltala en una «s»: ts, ts, ts.', 'Es un solo golpe, como en «pizza». «tz» suena igual: Katze.'],
    es: 'Nunca es la «z» de «zapato». Y no la suavices: si te comes la t, «Zeit» parece «seit».',
    ca: 'Es el final de «tots» o de «gats», pero también al empezar palabra. No es la «z» de «zero».',
    pairs: `
Zeit=tiempo/seit=desde
zieht=tira/sieht=ve
Zoll=aduana/soll=debe
Zahl=número/Saal=sala
Zoo=zoo/so=así
Ziege=cabra/Siege=victorias
Katze=gato/Kasse=caja (para pagar)
heizen=calentar/heißen=llamarse
reizen=irritar/reißen=romper, rasgar`,
    rules: `
¿Cómo suena la z de «zehn»?|ts|La z de «zapato»/Una s suave|Siempre «ts», en cualquier posición.
¿Qué palabra tiene el mismo sonido?|pizza|zapato/casa|«pizza» se dice «pitsa»: ese es el sonido.
¿Cómo suena la «tz» de «Platz»?|Igual que la z: ts|Como una t larga/Como una s|«tz» y «z» suenan igual. La t avisa de que la vocal anterior es corta.
Y la «c» de «Celsius», ¿cómo suena?|ts|k/s sin más|Delante de e e i, la c de las palabras extranjeras suele sonar «ts».`,
    rep: `
zwei und zwanzig|dos y veinte|Empieza cada palabra con «ts».
Die Katze sitzt im Zimmer.|El gato está sentado en la habitación.|Tres veces «ts».
Zum Zahnarzt? Keine Zeit!|¿Al dentista? ¡No hay tiempo!|Un golpe de lengua en cada z.` });

  Z.sound({ id: 's', s: 's · ß', t: 's con zumbido y ß', sub: 'reisen o reißen',
    how: ['Delante de vocal, la «s» zumba como una abeja: Sonne, lesen.', 'Ponte la mano en el cuello: con la s de «Sonne» notas vibración.', '«ss» y «ß» no vibran: son como la s española.'],
    es: 'En español la s suena así solo por contagio, en «mismo» o «desde». Alarga ese zumbido.',
    ca: 'Lo tienes hecho: es la s de «casa» y la z de «zero». «ss» y «ß» son la ss de «passar».',
    pairs: `
reisen=viajar/reißen=romper, rasgar
weise=sabio/weiße=blanca
Fliesen=azulejos/fließen=fluir
Nase=nariz/nasse=mojada
Hase=liebre/hasse=odio
Wiese=prado/wisse=sepa
Rasen=césped/Rassen=razas (de perros)`,
    rules: `
¿Cómo es la s de «Sonne»?|Con zumbido|Como la s de «sol»/Como «ts»|Delante de vocal, la s vibra.
¿Qué te dice la ß de «Straße»?|Que la vocal anterior es larga|Que la vocal anterior es corta/Que la s vibra|ß va tras vocal larga o diptongo; ss, tras vocal corta.
¿Cómo suena la ß?|Como una s española|Como una b/Como una z española|ß es una s sin vibración, nunca una b.
¿Y la s de «Haus», al final?|Sin vibrar|Con zumbido/No suena|Al final la s no vibra. En «Häuser», delante de vocal, sí.`,
    rep: `
Sieben Hasen lesen.|Siete liebres leen.|Las tres palabras empiezan o siguen con zumbido.
Ich heiße Susi.|Me llamo Susi.|«heiße» sin zumbido; «Susi» con dos.
Die Sonne ist heiß.|El sol quema.|Zumbido solo en «Sonne».` });

  Z.sound({ id: 'len', s: 'a · aa', t: 'Vocales largas y cortas', sub: 'Stadt o Staat',
    how: ['En alemán, la duración cambia el significado.', 'Larga: con h detrás (Sohn), vocal doble (Staat), ie, o una sola consonante (leben).', 'Corta: con dos consonantes detrás (Bett, kommen).'],
    es: 'En español todas duran más o menos igual. Exagera: la larga vale por dos y la corta se corta en seco.',
    ca: 'En catalán tampoco cuenta la duración, pero te ayuda esto: la «e» y la «o» cortas son abiertas, como en «cel» y «porta», y las largas son cerradas, como en «fer» y «sol·licitar».',
    pairs: `
Staat=estado, país/Stadt=ciudad
Beet=bancal/Bett=cama
bieten=ofrecer/bitten=pedir
Miete=alquiler/Mitte=centro
ihn=lo, a él/in=en
ihm=le, a él/im=en el
Ofen=horno/offen=abierto
Höhle=cueva/Hölle=infierno
fühlen=sentir/füllen=llenar
wen=a quién/wenn=si, cuando
kam=vino/Kamm=peine
Hüte=sombreros/Hütte=cabaña`,
    rules: `
¿Cómo es la «e» de «Bett»?|Corta|Larga/Muda|Dos consonantes detrás: vocal corta.
¿Para qué sirve la h de «Sohn»?|Alarga la vocal|Se pronuncia como una «j»/Separa dos sílabas|Detrás de una vocal, la h no suena: solo alarga.
¿Cuál tiene la vocal larga?|Ofen|offen/kommen|Una sola consonante detrás: larga. ff y mm la acortan.
«Fuß» y «Fluss»: ¿cuál es larga?|Fuß|Fluss/Las dos|Con ß, vocal larga; con ss, corta.`,
    rep: `
Die Stadt ist in diesem Staat.|La ciudad está en este estado.|Corta en «Stadt», larga en «Staat».
Bitte komm in die Mitte!|¡Ven al centro, por favor!|Todas cortas, sin alargar.
Wir wohnen sehr ruhig.|Vivimos muy tranquilos.|Cuatro vocales largas.` });

  Z.sound({ id: 'er', s: '-er · -e', t: 'El final -er', sub: 'bitte o bitter',
    how: ['El final «-er» no lleva r: suena parecido a una «a» corta y relajada.', 'El final «-e» es una vocal floja, sin fuerza y con la boca casi quieta.', 'Lehrer acaba casi en «a»; Lehre, en esa «e» floja.'],
    es: 'No marques una «r» española al final ni digas una «e» clara. Relaja la boca y no pongas fuerza ahí.',
    ca: 'La «-e» alemana es la vocal neutra del catalán central: la última de «pare» o «casa». La «-er» es algo más abierta.',
    pairs: `
bitte=por favor/bitter=amargo
Lehre=enseñanza/Lehrer=profesor
eine=una/einer=uno, a una
jede=cada (femenino)/jeder=cada (masculino)
Spiele=juegos/Spieler=jugador
Fische=peces/Fischer=pescador
leide=sufro/leider=por desgracia
Wette=apuesta/Wetter=tiempo
Kelle=cucharón/Keller=sótano
Liebe=amor/lieber=mejor, preferiblemente
meine=mi (femenino)/meiner=a mi (femenino), el mío`,
    rules: `
¿Cómo acaba «Lehrer» al hablar?|En una «a» corta y floja|En una r fuerte/En «e» clara|El «-er» final se vuelve casi una vocal.
¿Cómo es la última «e» de «danke»?|Floja, sin fuerza|Clara, como en «café»/No se pronuncia|Se dice con la boca relajada.
¿Por qué importa distinguir -e y -er?|Cambia el género o la palabra|Es solo acento regional/Solo importa al escribir|jede Frau, jeder Mann: el final te da el género.
¿Dónde suena también casi como «a» la r?|En «vier» y «Uhr»|En «rot» y «Regen»/En «Straße» y «drei»|Detrás de vocal larga, la r final se vuelve vocal.`,
    rep: `
Der Lehrer ist leider krank.|El profesor está enfermo, por desgracia.|Dos finales en «a» floja.
jeder Bruder, jede Schwester|cada hermano, cada hermana|Fíjate en jeder y jede.
Bitte, das Wetter ist super!|¡Vamos, hace un tiempo genial!|Floja en «Bitte», casi «a» en «Wetter».` });

  Z.sound({ id: 'w', s: 'w · v · f', t: 'w, v y f', sub: 'wir o vier',
    how: ['«w»: apoya los dientes de arriba en el labio de abajo y haz vibrar la voz.', '«f»: la misma postura, pero solo aire.', '«v» suena casi siempre «f»: Vater, viel, von. En palabras extranjeras suena como la w: Vase.'],
    es: 'Nuestra b y nuestra v se hacen con los dos labios. Para la w alemana, los dientes tienen que tocar el labio.',
    ca: 'La w es la «v» que se conserva en Mallorca y en parte del País Valencià y del Camp de Tarragona.',
    pairs: `
wir=nosotros/vier=cuatro
Wein=vino/fein=fino
Wetter=tiempo/Vetter=primo
Wort=palabra/fort=fuera, lejos
Wand=pared/fand=encontró
was=qué/Fass=barril
Wolle=lana/volle=llena
Wall=muralla/Fall=caso, caída
Wein=vino/Bein=pierna
Welt=mundo/bellt=ladra`,
    rules: `
¿Cómo suena la v de «Vater»?|f|b/w alemana|En palabras alemanas, la v suena «f».
¿Y la v de «Vase» o «Video»?|Como la w alemana|Como f/Como b española|En palabras extranjeras, la v vibra.
¿Qué toca el labio de abajo al decir «wir»?|Los dientes de arriba|El labio de arriba/Nada|Con los dos labios saldría una b.
¿Cómo suena «Volkswagen» al empezar?|«folks»|«bolks»/«volks» con vibración|La V es una f y la w vibra: «folksvaguen».`,
    rep: `
Wir sind vier.|Somos cuatro.|Con voz en «wir», solo aire en «vier».
Was will der Vater?|¿Qué quiere el padre?|w, w, f.
Wie viel Wein wollen wir?|¿Cuánto vino queremos?|Solo «viel» empieza por f.` });

  Z.sound({ id: 'h', s: 'h', t: 'La h que se oye', sub: 'Haus o aus',
    how: ['Echa el aire como para empañar un cristal: hhh.', 'Al principio de palabra se oye siempre: Haus, haben.', 'Detrás de vocal no suena, solo la alarga: gehen, Uhr.'],
    es: 'Ni muda ni jota. Es más suave que la j de «jamón»: la garganta no rasca.',
    ca: 'La h catalana también es muda. Se parece a la de «ehem» cuando carraspeas flojito.',
    pairs: `
Haus=casa/aus=de, desde
Hund=perro/und=y
heiß=caliente/Eis=hielo, helado
hier=aquí/ihr=vosotros
Halle=sala, pabellón/alle=todos
hoffen=esperar (desear)/offen=abierto
Hecke=seto/Ecke=esquina
halt=para, alto/alt=viejo
Hände=manos/Ende=final
heilen=curar/eilen=darse prisa`,
    rules: `
¿Se oye la h de «Haus»?|Sí, es aire|No, es muda/Sí, como una jota fuerte|Sin h, «Haus» se convierte en «aus».
¿Se oye la h de «gehen»?|No, solo alarga la e|Sí, siempre/Sí, como una g|Entre vocales y detrás de vocal, no suena.
¿Se oye la h de «woher»?|Sí|No/Solo al cantar|«her» conserva su h: wo + her.
Dices «Und» en vez de «Hund». ¿Qué has dicho?|Y|Perro/Mano|La h es lo único que los distingue.`,
    rep: `
Hallo, wie heißt du?|Hola, ¿cómo te llamas?|Dos h con aire.
Mein Hund ist hier im Haus.|Mi perro está aquí, en casa.|Empaña el cristal tres veces.
Heute habe ich Hunger.|Hoy tengo hambre.|Tres h suaves, sin rascar.` });

  Z.sound({ id: 'r', s: 'r', t: 'La r alemana', sub: 'Atrás, en la garganta',
    how: ['Haz gárgaras sin agua, muy flojito: esa es la zona.', 'Al principio de palabra o sílaba suena ahí atrás: rot, Straße.', 'Detrás de vocal larga y en «-er» casi desaparece: vier, Lehrer.'],
    es: 'La r vibrante española se entiende sin problema y en algunas regiones se usa. Lo importante es no marcarla al final.',
    ca: 'Tampoco es la r de «ràdio». Al final de palabra pasa algo que ya conoces: en «cantar» o «flor» el catalán también la pierde.',
    pairs: `
Rose=rosa/Hose=pantalón
Reis=arroz/heiß=caliente
Rand=borde/Hand=mano
raus=fuera/Haus=casa
Rot=rojo/Not=necesidad, apuro
Reise=viaje/leise=en voz baja
Regen=lluvia/legen=poner (tumbado)`,
    rules: `
¿Dónde se hace la r de «rot»?|Atrás, en la garganta|Con la punta de la lengua/Con los labios|Es un roce suave atrás, como al hacer gárgaras.
¿Cómo suena la r de «Uhr»?|Casi como una «a»|Muy marcada/Como una «l»|Detrás de vocal larga se vuelve vocal: «ua».
Si haces la r española en «rot», ¿qué pasa?|Se entiende igual|Significa otra cosa/No te entienden|Es solo acento. En Baviera también la hacen vibrar.
¿En qué palabra se oye bien la r?|Regen|Wasser/Tür|En Regen va al principio. En las otras, al final, casi no suena.`,
    rep: `
rote Rosen im Regen|rosas rojas bajo la lluvia|Roce suave atrás, sin fuerza.
Drei Brüder reisen.|Tres hermanos viajan.|En «Brüder», la última r casi no suena.
Vier Uhr? Sehr gern!|¿A las cuatro? ¡Con mucho gusto!|Aquí las r finales se vuelven vocal.` });

  Z.sound({ id: 'ng', s: 'ng · nk', t: 'ng y nk', sub: 'singen o sinken',
    how: ['Di «tengo» y párate justo antes de la g: esa n de atrás es «ng».', 'En «singen» no hay g: la n pasa directa a la vocal.', 'En «nk» sí se oye la k: danke, Bank.'],
    es: 'El error típico es decir «sin-guen». Tapa la g: el aire sale solo por la nariz.',
    ca: 'Es el final de «sang» o «fang» en catalán central: sin g y sin k.',
    pairs: `
singen=cantar/sinken=bajar, hundirse
Engel=ángel/Enkel=nieto
bang=inquieto/Bank=banco
Schlange=serpiente, cola/schlanke=delgada
Zange=tenazas/zanke=riño`,
    rules: `
¿Se oye la g de «Hunger»?|No|Sí, como en «hongo»/Sí, como una k|«ng» es un solo sonido por la nariz.
¿Se oye la k de «danke»?|Sí|No/Suena como g|En «nk» la k se oye siempre.
«singen» y «sinken» se diferencian en…|la k|la vocal/el acento|singen no lleva ni g ni k; sinken lleva k.
¿Y en «eingehen» (ein + gehen)?|Se oyen la n y la g|Suena como «singen»/La g es muda|Son dos piezas distintas: cada letra suena por su lado.`,
    rep: `
Der Junge singt lange.|El chico canta mucho rato.|Ninguna g.
Danke, ich habe keinen Hunger.|Gracias, no tengo hambre.|k en «Danke», sin g en «Hunger».
ein langer Frühling|una primavera larga|Acaba en la nariz.` });

  Z.sound({ id: 'fin', s: '-b -d -g', t: 'Finales fuertes', sub: 'Tag acaba en k',
    how: ['Al final de palabra, b, d y g se endurecen: suenan p, t y k.', 'Tag suena «tak» y Hund suena «hunt».', 'Si detrás hay vocal, vuelven a ser suaves: Tage, Hunde.'],
    es: 'Los españoles solemos suavizar o comernos ese final. En alemán, ciérralo con un golpe de aire.',
    ca: 'En catalán ya lo haces: «verd» acaba en t, «àrab» en p y «mag» en k.',
    pairs: `
leiden=sufrir/leiten=dirigir
Seide=seda/Seite=página, lado
baden=bañarse/baten=pidieron
Boden=suelo/Boten=mensajeros
Gasse=callejón/Kasse=caja (para pagar)
Garten=jardín/Karten=cartas, entradas
packen=hacer la maleta/backen=hornear`,
    same: `
Rad=rueda, bici/Rat=consejo
seid=sois/seit=desde
Bund=federación/bunt=de colores
Tod=muerte/tot=muerto
wird=se hace, será/Wirt=dueño del bar`,
    rules: `
¿Cómo acaba «Hund»?|En t|En d suave/No suena la d|Al final, la d se endurece.
¿Y «Hunde», en plural?|Con d suave|Con t/Sin d|Detrás hay vocal: la d vuelve a ser suave.
¿Cómo suena la g de «Tag»?|k|g de «gato»/j|Al final, g suena k: «tak».
«Rad» y «Rat», ¿suenan igual?|Sí|No, Rad es más larga/No, cambia la vocal|La d final suena t, así que son idénticas. Las distingue la frase.`,
    rep: `
Guten Tag, der Hund ist gelb.|Buenos días, el perro es amarillo.|Termina en k, t y p.
Seid ihr seit Montag hier?|¿Estáis aquí desde el lunes?|«Seid» y «seit» suenan igual.
Ein Tag, zwei Tage.|Un día, dos días.|k en «Tag» y g suave en «Tage».` });

  Z.sound({ id: 'ac', s: 'ÁU·to', t: 'Dónde va la fuerza', sub: 'aufstehen y verstehen',
    how: ['Casi siempre va en la primera sílaba: Arbeit, Vater.', 'En los verbos separables, en el prefijo: aufstehen, anrufen.', 'Con be-, er-, ge-, ver-, ent- y zer-, en la siguiente: verstehen, besuchen.'],
    es: 'En español la fuerza suele caer al final, y eso se cuela al hablar alemán. Lleva la fuerza al principio y deja lo demás flojo.',
    ca: 'Te ayuda la costumbre del catalán central: las sílabas sin fuerza se relajan. En alemán pasa lo mismo con las «e».',
    rules: `
¿Dónde va la fuerza en «Arbeit»?|AR-beit|ar-BEIT|Lo normal en alemán: primera sílaba.
¿Y en «aufstehen»?|AUF-ste-hen|auf-STE-hen/auf-ste-HEN|Es separable: la fuerza va en el prefijo.
¿Y en «verstehen»?|ver-STE-hen|VER-ste-hen/ver-ste-HEN|ver- nunca lleva la fuerza y nunca se separa.
¿Y en «besuchen»?|be-SU-chen|BE-su-chen/be-su-CHEN|be- tampoco la lleva.
¿Y en «studieren»?|stu-DIE-ren|STU-die-ren/stu-die-REN|Los verbos en -ieren la llevan en «ie».
¿Y en «Student»?|stu-DENT|STU-dent|Muchas palabras internacionales la llevan al final.
¿Y en «Geburtstag»?|ge-BURTS-tag|GE-burts-tag/ge-burts-TAG|ge- no lleva la fuerza: pasa a la siguiente sílaba.
¿Y en «anrufen»?|AN-ru-fen|an-RU-fen/an-ru-FEN|an- es un prefijo separable: ich rufe an.
¿Y en «Musik»?|mu-SIK|MU-sik|Como en «música», pero la fuerza va al final.
¿Cómo sabes de oído si un verbo es separable?|El prefijo lleva la fuerza|El prefijo suena flojo/No se puede saber|AUFstehen se separa; verSTEhen no.`,
    rep: `
Ich stehe um sieben auf.|Me levanto a las siete.|La fuerza cae en «sieben» y en «auf».
Verstehst du die Arbeit?|¿Entiendes el trabajo?|ver-STEHST y AR-beit.
Alles Gute zum Geburtstag!|¡Feliz cumpleaños!|AL-les GU-te, ge-BURTS-tag.` });
})(window.Z);
