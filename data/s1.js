/* Línea U1 · palabra: alemán | plural | español | ejemplo | traducción  ·  frase: alemán | español | pista  ·  hueco: frase | respuesta | otras | traducción | porqué */
Z.section({ id: 's1', line: 'U1', t: 'Primeros pasos', d: 'Saludar, presentarte y contar lo que haces', c: '#6fae2e', ink: 1 });

Z.unit({ id: 'u1', t: '¡Hola!', goal: 'Saluda y di quién eres',
cards: [
{ t: 'Yo soy, tú eres', b: `
El verbo **sein** es a la vez «ser» y «estar». Una preocupación menos.
= Persona | sein | heißen (llamarse)
= **ich** (yo) | ich **bin** | ich **heiße**
= **du** (tú) | du **bist** | du **heißt**
> Ich bin Anna. | Soy Anna.
> Ich bin müde. | Estoy cansado.
> Du heißt Lukas. | Te llamas Lukas.
! En español decimos «soy Anna» sin «yo». En alemán el pronombre es obligatorio: **ich** bin Anna, nunca «bin Anna».` },
{ t: 'Cómo suena', b: `
El alemán se lee casi como se escribe. Lo que cambia respecto al español:
= Letra | Suena como | Ejemplo
= **ß** | una s fuerte | hei**ß**e
= **ei** | «ai» | n**ei**n
= **ie** | una i larga | w**ie**
= **ch** | tras i o e, una j muy suave | i**ch**
= **z** | «ts» | **z**wei
= **h** | se oye, como un soplo | **H**allo
= **ü** | di «i» con labios de «u» | Tsch**ü**ss
! La **w** suena como una v de verdad, mordiendo el labio, y la **v** casi siempre suena como f.` }],
words: `
Hallo||hola|Hallo, ich bin Lukas.|Hola, soy Lukas.
ich||yo|Ich bin Anna.|Soy Anna.
du||tú|Du bist Paul.|Eres Paul.
ich bin||soy / estoy / yo soy / yo estoy|Ich bin hier.|Estoy aquí.
und||y / e|Ich bin Anna, und du?|Soy Anna, ¿y tú?
danke||gracias|Danke, gut!|¡Bien, gracias!
ja||sí|Ja, ich bin Paul.|Sí, soy Paul.
nein||no|Nein, ich bin Lukas.|No, soy Lukas.
du bist||eres / estás / tú eres / tú estás|Bist du müde?|¿Estás {cansado/cansada}?
ich heiße||me llamo / yo me llamo|Ich heiße Marie.|Me llamo Marie.
du heißt||te llamas / tú te llamas|Du heißt Paul.|Te llamas Paul.
wie||cómo / como|Wie heißt du?|¿Cómo te llamas?
müde||cansado / cansada|Ich bin müde.|Estoy {cansado/cansada}.
gut||bien / bueno / buena|Mir geht es gut.|Estoy bien. // Me va bien.
Guten Morgen||buenos días (por la mañana) / buenos días|Guten Morgen, Anna!|¡Buenos días, Anna!
Guten Tag||buenos días (formal, durante el día) / buenas tardes / buenos días|Guten Tag, ich heiße Paul.|{Buenos días/Buenas tardes}, me llamo Paul.
Guten Abend||buenas noches (al llegar) / buenas tardes / buenas noches|Guten Abend, Lukas!|¡{Buenas noches/Buenas tardes}, Lukas!
Gute Nacht||buenas noches (al ir a dormir) / buenas noches|Gute Nacht, Marie!|¡Buenas noches, Marie!
Tschüss||adiós / hasta luego / chao|Tschüss, Paul!|¡Adiós, Paul! // ¡Hasta luego, Paul!
bis morgen||hasta mañana|Tschüss, bis morgen!|¡Adiós, hasta mañana!
bitte||por favor / de nada|Ja, bitte!|¡Sí, por favor!
hier||aquí|Ja, ich bin hier.|Sí, estoy aquí.
auch||también|Ich bin auch müde.|Yo también estoy {cansado/cansada}. // También estoy {cansado/cansada}. // Estoy {cansado/cansada} también.
neu||nuevo / nueva|Bist du neu hier?|¿Eres {nuevo/nueva} aquí?
Entschuldigung||perdón / perdona / disculpa / disculpe / perdone|Entschuldigung, wie heißt du?|{Perdona/Perdón/Disculpa}, ¿cómo te llamas?
Freut mich||encantado / encantada / mucho gusto|Freut mich, ich bin Marie.|{Encantada/Encantado/Mucho gusto}, soy Marie.`,
sents: `
Hallo, wie heißt du?|Hola, ¿cómo te llamas?
Ich heiße Anna, und du?|Me llamo Anna, ¿y tú?
Wie geht es dir?|¿Cómo estás? // ¿Qué tal [estás]? // ¿Cómo te va?|Es una frase hecha: literalmente, «¿cómo te va?».
Danke, gut. Und dir?|Bien, gracias. ¿Y tú? // Gracias, bien. ¿Y tú?|Respondemos «und dir?» porque la pregunta era «wie geht es dir?».
Bist du Lukas?|¿Eres Lukas?
Nein, ich bin Paul.|No, soy Paul.
Ich bin auch neu hier.|Yo también soy {nuevo/nueva} aquí. // También soy {nuevo/nueva} aquí.
Du bist müde.|Estás {cansado/cansada}.
Guten Morgen, ich bin Marie.|Buenos días, soy Marie.
Tschüss, Anna, bis morgen!|¡Adiós, Anna, hasta mañana!
Entschuldigung, bist du Paul?|{Perdona/Perdón/Disculpa}, ¿eres Paul?
Ja, ich heiße auch Anna.|Sí, yo también me llamo Anna. // Sí, me llamo Anna también.`,
drills: `
Ich ___ Lukas.|bin|bist/heißt|Soy Lukas.|Con «ich», el verbo «sein» es «bin».
Du ___ müde.|bist|bin/heiße|Estás cansado.|Con «du», el verbo «sein» es «bist».
Ich ___ Marie.|heiße|heißt/bist|Me llamo Marie.|Con «ich», casi todos los verbos acaban en -e: ich heiße.
Wie ___ du?|heißt|heiße/bin|¿Cómo te llamas?|Con «du», el verbo acaba en -st. Como «heiß» ya termina en ß, solo se añade una t: du heißt.
___ bin hier.|Ich|Du/Wie|Estoy aquí.|En alemán el sujeto no se omite: «ich bin».
___ bist neu.|Du|Ich/Wie|Eres nuevo.|«bist» solo va con «du».
Wie geht es ___?|dir|du/ich|¿Cómo estás?|Es una expresión fija: «Wie geht es dir?».
___ heißt du?|Wie|Ich/Ja|¿Cómo te llamas?|Para preguntar «cómo» se usa «wie».
Ich bin ___ müde.|auch|und/bitte|Yo también estoy cansado.|«auch» (también) va después del verbo.
___ Nacht, Anna!|Gute|Guten/Gut|¡Buenas noches, Anna!|Se dice «Guten Morgen», «Guten Tag» y «Guten Abend», pero «Gute Nacht».`,
dlg: { title: 'El primer día', lines: `
Lukas|*Hallo*! Bist du neu hier?|¡Hola! ¿Eres nueva aquí?
Anna|Ja, ich *bin* neu.|Sí, soy nueva.
Lukas|Wie *heißt* du?|¿Cómo te llamas?
Anna|Ich *heiße* Anna. Und du?|Me llamo Anna. ¿Y tú?
Lukas|Ich bin Lukas. *Freut* mich!|Soy Lukas. ¡Encantado!
Anna|Wie geht es *dir*?|¿Cómo estás?
Lukas|Danke, gut. Ich bin müde.|Bien, gracias. Estoy cansado.
Anna|Ich *auch*! Tschüss, Lukas!|¡Yo también! ¡Adiós, Lukas!`, qs: `
¿Quién es nueva?|Anna|Lukas|Los dos
¿Cómo están Lukas y Anna?|Cansados|Enfermos|Contentos` } });

Z.unit({ id: 'u2', t: '¿De dónde eres?', goal: 'Habla de otras personas, países e idiomas',
cards: [
{ t: 'El verbo sein, completo', b: `
= Persona | sein
= ich / du | **bin** / **bist**
= er, sie, es (él, ella, ello) | **ist**
= wir (nosotros) | **sind**
= ihr (vosotros) | **seid**
= sie (ellos) / Sie (usted) | **sind**
> Er ist aus Spanien. | Él es de España.
> Wir sind aus Barcelona. | Somos de Barcelona.
! **sie** puede ser «ella» o «ellos»: lo aclara el verbo (sie **ist** / sie **sind**). Con mayúscula, **Sie** es «usted» o «ustedes».` },
{ t: 'De dónde vienes', b: `
Para decir de dónde eres se usa **kommen aus** (venir de) o **sein aus**.
> Woher kommst du? | ¿De dónde eres?
> Ich komme aus Spanien. | Soy de España.
Las terminaciones: ich komm**e**, du komm**st**, er/sie komm**t**, wir komm**en**, ihr komm**t**, sie komm**en**.
! Los idiomas y los países van siempre con mayúscula: **Deutsch**, **Spanisch**, **Spanien**.` }],
words: `
er||él|Er ist aus Berlin.|{Él/} es de Berlín.
sie||ella / ellos / ellas|Sie ist Lehrerin.|{Ella/} es profesora.
wir||nosotros / nosotras|Wir sind hier.|Estamos aquí.
ihr||vosotros / vosotras|Seid ihr müde?|¿Estáis {cansados/cansadas}?
Sie||usted / ustedes|Sind Sie Frau Weber?|¿Es usted la señora Weber?
aus||de (origen) / de / desde|Ich bin aus Madrid.|Soy de Madrid.
kommen||venir|Ich komme aus Barcelona.|Vengo de Barcelona. // Soy de Barcelona.
woher||de dónde|Woher kommst du?|¿De dónde {eres/vienes}?
wo||dónde|Wo bist du?|¿Dónde estás?
wer||quién|Wer ist das?|¿Quién es [ese/esa/este/esta]?
das ist||este es / esta es / esto es / ese es / esa es / eso es|Das ist Paul.|{Este/Ese} es Paul.
Deutschland||Alemania|Berlin ist in Deutschland.|Berlín está en Alemania.
Spanien||España|Wir sind aus Spanien.|Somos de España.
Österreich||Austria|Wien ist in Österreich.|Viena está en Austria.
die Schweiz|-|Suiza|Sie kommt aus der Schweiz.|{Ella es/Ella viene/Es/Viene} de Suiza.
Deutsch||alemán (idioma) / alemán|Ich spreche ein bisschen Deutsch.|Hablo un poco de alemán. // Hablo un poco alemán.
Spanisch||español (idioma) / español / castellano|Wir sprechen Spanisch.|Hablamos {español/castellano}.
Katalanisch||catalán (idioma) / catalán|Ich spreche auch Katalanisch.|También hablo catalán. // Hablo también catalán. // Yo también hablo catalán.
sprechen||hablar|Sprichst du Deutsch?|¿Hablas alemán?
ein bisschen||un poco / un poquito|Ich bin ein bisschen müde.|Estoy un poco {cansado/cansada}.
in||en|Er ist in Berlin.|{Él/} está en Berlín.
der Freund|Freunde|el amigo / el novio|Er ist ein Freund.|{Él/} es un amigo.
die Freundin|Freundinnen|la amiga / la novia|Das ist Marie, eine Freundin.|{Esta/Esa} es Marie, una amiga.
die Frau|Frauen|la mujer / la señora|Die Frau heißt Marie.|La mujer se llama Marie.
der Mann|Männer|el hombre / el marido|Wer ist der Mann?|¿Quién es el hombre?
nicht||no (negación) / no|Ich bin nicht müde.|No estoy {cansado/cansada}.`,
sents: `
Woher kommt ihr?|¿De dónde {sois/venís}?
Wir kommen aus Spanien.|{Somos/Venimos} de España.
Sie sind aus Österreich.|{Ellos/Ellas/} son de Austria.
Das ist Anna. Sie ist aus Berlin.|{Esta/Esa} es Anna. [Ella] es de Berlín.
Er kommt nicht aus Deutschland.|{Él/} no {es/viene} de Alemania.|«nicht» va detrás del verbo, al revés que nuestro «no».
Ich spreche Spanisch und Katalanisch.|Hablo {español/castellano} y catalán.
Sprechen Sie Deutsch?|¿Habla usted alemán? // ¿Hablan ustedes alemán? // ¿Habla alemán? // ¿Hablan alemán?
Wer ist die Frau?|¿Quién es la {mujer/señora}?
Sie spricht ein bisschen Spanisch.|{Ella/} habla un poco [de] {español/castellano}.
Seid ihr aus der Schweiz?|¿Sois de Suiza?|«die Schweiz» es de los pocos países con artículo: «aus der Schweiz».
Wir sind nicht müde.|No estamos {cansados/cansadas}.
Wo ist Paul?|¿Dónde está Paul?`,
drills: `
Er ___ aus Madrid.|ist|bist/sind|Es de Madrid.|Con er, sie y es, el verbo «sein» es «ist».
Wir ___ in Berlin.|sind|seid/ist|Estamos en Berlín.|Con «wir» se usa «sind».
Ihr ___ neu hier.|seid|sind/bist|Sois nuevos aquí.|Con «ihr» (vosotros) se usa «seid».
Woher ___ du?|kommst|kommt/komme|¿De dónde eres?|Con «du» el verbo acaba en -st.
Anna ___ aus Österreich.|kommt|kommst/kommen|Anna es de Austria.|Anna equivale a «sie» (ella): el verbo acaba en -t.
Paul und Marie ___ aus Spanien.|sind|ist/seid|Paul y Marie son de España.|Son dos personas, como «sie» (ellos): sind.
Ich komme ___ Barcelona.|aus|in/wo|Soy de Barcelona.|El origen se dice con «aus».
___ ist das? Das ist Paul.|Wer|Wo/Wie|¿Quién es? Es Paul.|«wer» es «quién» y «wo» es «dónde». Se confunden mucho.
___ ist Anna? In Berlin.|Wo|Wer/Woher|¿Dónde está Anna? En Berlín.|«wo» significa «dónde». No lo confundas con el inglés.
Ich bin ___ müde.|nicht|nein/auch|No estoy cansado.|«nein» responde a una pregunta; para negar una frase se usa «nicht», detrás del verbo.`,
dlg: { title: 'En el albergue', lines: `
Marie|Hallo! *Woher* kommt ihr?|¡Hola! ¿De dónde sois?
Paul|Wir *kommen* aus Spanien.|Somos de España.
Marie|Und wer ist *das*?|¿Y quién es esa?
Paul|Das ist Anna. *Sie* ist aus Österreich.|Es Anna. Es de Austria.
Marie|*Sprichst* du Deutsch, Paul?|¿Hablas alemán, Paul?
Paul|Ja, ein *bisschen*.|Sí, un poco.
Marie|Super! Ich spreche ein bisschen Spanisch.|¡Genial! Yo hablo un poco de español.
Paul|Freut *mich*!|¡Encantado!`, qs: `
¿De dónde es Anna?|De Austria|De España|De Alemania
¿Qué idioma habla un poco Marie?|Español|Catalán|Austriaco` } });

Z.unit({ id: 'u3', t: 'Números y edad', goal: 'Cuenta hasta cien y di lo que tienes',
cards: [
{ t: 'El verbo haben: tener', b: `
= Persona | haben
= ich / du | **habe** / **hast**
= er, sie, es | **hat**
= wir / sie, Sie | **haben**
= ihr | **habt**
> Ich habe Zeit. | Tengo tiempo.
> Hast du Hunger? | ¿Tienes hambre?
! La edad se dice con **sein**, no con «tener»: Ich **bin** 17 Jahre alt. «Ich habe 17 Jahre» es el error típico.` },
{ t: 'Los números, al revés', b: `
Del 13 al 19 se añade **-zehn**: drei**zehn**, vier**zehn**. Las decenas acaban en **-zig**: vier**zig**.
Del 21 al 99 se dice primero la unidad: 21 es **einundzwanzig**, «uno y veinte», todo junto.
= 24 | vier**und**zwanzig
= 35 | fünf**und**dreißig
> Ich bin siebzehn Jahre alt. | Tengo diecisiete años.
! Al apuntar un teléfono o un precio, espera a oír el número entero: en **vierunddreißig** (34) primero suena el 4.` }],
words: `
haben||tener / haber|Ich habe Zeit.|Tengo tiempo.
eins||uno|Eins, zwei, drei!|¡Uno, dos, tres!
zwei||dos|Ich habe zwei Freunde hier.|Tengo dos amigos aquí.
drei||tres|Wir sind drei.|Somos tres.
vier||cuatro|Er hat vier Freunde.|{Él/} tiene cuatro amigos.
fünf||cinco|Es ist fünf Uhr.|Son las cinco.
sechs||seis|Sie ist sechs Jahre alt.|{Ella/} tiene seis años.
sieben||siete|Ihr seid sieben.|Sois siete.
acht||ocho|Es ist acht Uhr.|Son las ocho.
neun||nueve|Er ist neun Jahre alt.|{Él/} tiene nueve años.
zehn||diez|Zehn Euro, bitte.|Diez euros, por favor.
elf||once|Wir sind elf Freunde.|Somos once amigos.
zwölf||doce|Es ist zwölf Uhr.|Son las doce.
siebzehn||diecisiete|Ich bin siebzehn Jahre alt.|Tengo diecisiete años.
zwanzig||veinte|Er ist zwanzig.|{Él/} tiene veinte [años].
hundert||cien / ciento|Du hast hundert Euro.|Tienes cien euros.
das Jahr|Jahre|el año|Das Jahr ist neu.|El año es nuevo.
alt||viejo / vieja / antiguo / antigua / mayor|Wie alt bist du?|¿Cuántos años tienes?
die Zeit|Zeiten|el tiempo (horas) / el tiempo|Hast du Zeit?|¿Tienes tiempo?
der Hunger|-|el hambre|Ich habe Hunger.|Tengo hambre.
der Durst|-|la sed|Wir haben Durst.|Tenemos sed.
die Nummer|Nummern|el número|Hast du die Nummer?|¿Tienes el número?
das Handy|Handys|el móvil|Das Handy ist neu.|El móvil es nuevo.
wie viel||cuánto / cuánta|Wie viel ist das?|¿Cuánto es [eso/esto]?
der Euro|Euro|el euro|Das sind zwanzig Euro.|Son veinte euros.`,
sents: `
Ich bin siebzehn Jahre alt.|Tengo diecisiete años.|La edad se dice con «sein»: ich bin … Jahre alt.
Wie alt ist Anna?|¿Cuántos años tiene Anna? // ¿Qué edad tiene Anna?
Sie ist einundzwanzig.|{Ella/} tiene veintiuno. // [Ella] tiene veintiún años.
Hast du Hunger?|¿Tienes hambre?
Wir haben nicht viel Zeit.|No tenemos mucho tiempo.
Er hat das Handy.|{Él/} tiene el móvil.
Habt ihr Durst?|¿Tenéis sed?
Ich habe fünfzig Euro.|Tengo cincuenta euros.
Paul und Marie haben Zeit.|Paul y Marie tienen tiempo.
Haben Sie die Nummer?|¿Tiene [usted] el número? // ¿Tienen [ustedes] el número?
Das Handy ist drei Jahre alt.|El móvil tiene tres años.
Ich habe Hunger und Durst.|Tengo hambre y sed.`,
drills: `
Ich ___ Hunger.|habe|hat/bin|Tengo hambre.|Hambre, sed y tiempo se tienen: van con «haben».
Ich ___ siebzehn Jahre alt.|bin|habe/hat|Tengo diecisiete años.|En alemán la edad se «es», no se «tiene»: ich bin … Jahre alt.
___ du Zeit?|Hast|Hat/Habt|¿Tienes tiempo?|Con «du»: du hast.
Er ___ zwei Freunde.|hat|hast/habt|Tiene dos amigos.|Con er, sie y es: hat.
Ihr ___ Durst.|habt|haben/hat|Tenéis sed.|Con «ihr»: ihr habt.
Wie alt ___ du?|bist|hast/habt|¿Cuántos años tienes?|La edad va con «sein»: Wie alt bist du?
24 = ___|vierundzwanzig|zwanzigvier/vierzig|veinticuatro|Primero la unidad y luego la decena: cuatro-y-veinte.
17 = ___|siebzehn|siebenzehn/siebzig|diecisiete|«sieben» pierde la -en: siebzehn, siebzig.
30 = ___|dreißig|dreizig/dreizehn|treinta|Es la única decena con ß: dreißig.
56 = ___|sechsundfünfzig|fünfundsechzig/sechsfünfzig|cincuenta y seis|Primero el 6 y después el 50: sechs-und-fünfzig.`,
dlg: { title: 'Una fiesta de cumpleaños', lines: `
Anna|Hallo Paul! *Wie* alt bist du?|¡Hola, Paul! ¿Cuántos años tienes?
Paul|Ich *bin* siebzehn. Und du?|Tengo diecisiete. ¿Y tú?
Anna|Ich bin *zwanzig*.|Tengo veinte.
Paul|*Hast* du Hunger?|¿Tienes hambre?
Anna|Nein, danke. Ich habe *Durst*.|No, gracias. Tengo sed.
Paul|Hast du die *Nummer* von Marie?|¿Tienes el número de Marie?
Anna|Ja: drei, fünf, acht, null, zwei.|Sí: tres, cinco, ocho, cero, dos.
Paul|Danke! Das *Handy* ist neu.|¡Gracias! El móvil es nuevo.`, qs: `
¿Cuántos años tiene Anna?|Veinte|Diecisiete|Doce
¿Qué le pasa a Anna?|Tiene sed|Tiene hambre|Está cansada
¿Cómo empieza el número de Marie?|3-5-8|5-3-8|3-8-5` } });

Z.unit({ id: 'u4', t: '¿Qué haces?', goal: 'El presente de los verbos regulares',
cards: [
{ t: 'El presente regular', b: `
Quita **-en** al infinitivo y añade la terminación:
= Persona | wohnen (vivir en un sitio)
= ich | wohn**e**
= du | wohn**st**
= er, sie, es | wohn**t**
= wir / sie, Sie | wohn**en**
= ihr | wohn**t**
> Ich wohne in Barcelona. | Vivo en Barcelona.
> Er lernt Deutsch. | Él aprende alemán.
! No existe «estoy haciendo». **Ich lerne** vale para «aprendo» y para «estoy aprendiendo».` },
{ t: 'Me gusta: gern', b: `
Para decir que te gusta hacer algo, añade **gern** detrás del verbo.
> Ich spiele gern Fußball. | Me gusta jugar al fútbol.
> Sie hört gern Musik. | Le gusta escuchar música.
Si no te gusta, **nicht gern**:
> Ich koche nicht gern. | No me gusta cocinar.
! No busques un verbo «gustar». Di la acción y añade «gern», que es como «con gusto».` }],
words: `
wohnen||vivir (en un sitio) / vivir / residir|Ich wohne in Barcelona.|Vivo en Barcelona.
lernen||aprender / estudiar|Wir lernen Deutsch.|{Aprendemos/Estudiamos} alemán.
machen||hacer|Was machst du?|¿Qué haces?
was||qué|Was ist das?|¿Qué es {eso/esto}?
spielen||jugar / tocar (un instrumento) / tocar|Ihr spielt Fußball.|Jugáis al fútbol.
der Fußball|Fußbälle|el fútbol / el balón de fútbol / el balón|Er spielt gern Fußball.|{A él/} le gusta jugar al fútbol.
gern||con gusto (me gusta…) / con gusto / me gusta|Ich lerne gern Deutsch.|Me gusta aprender alemán. // Me gusta estudiar alemán.
hören||oír / escuchar|Ich höre Musik.|{Escucho/Oigo} música.
die Musik|-|la música|Die Musik ist gut.|La música es buena.
kochen||cocinar / cocer|Mein Freund kocht gern.|A mi {amigo/novio} le gusta cocinar.
trinken||beber / tomar|Wir trinken Wasser.|Bebemos agua.
das Wasser|-|el agua|Das Wasser ist kalt.|El agua está fría.
kalt||frío / fría|Es ist kalt.|Hace frío. // Está {frío/fría}.
gehen||ir (a pie) / ir / caminar|Wir gehen nach Hause.|Vamos a casa. // Nos vamos a casa.
nach Hause||a casa|Ich gehe jetzt nach Hause.|Ahora {voy/me voy} a casa.
zu Hause||en casa|Ich bin zu Hause.|Estoy en casa.
jetzt||ahora|Was machst du jetzt?|¿Qué haces ahora?
kaufen||comprar|Sie kauft Wasser.|{Ella/} compra agua.
die Schule|Schulen|la escuela / el colegio / el instituto|Die Schule ist alt.|{La escuela es vieja/La escuela es antigua/El colegio es viejo/El colegio es antiguo}.
der Schüler|Schüler|el alumno / el estudiante (de colegio)|Der Schüler lernt viel.|El {alumno/estudiante} {estudia/aprende} mucho.
die Schülerin|Schülerinnen|la alumna / la estudiante (de colegio)|Die Schülerin heißt Anna.|La {alumna/estudiante} se llama Anna.
viel||mucho / mucha|Du lernst viel.|{Estudias/Aprendes} mucho.
schwimmen||nadar|Schwimmst du gern?|¿Te gusta nadar?
tanzen||bailar|Marie tanzt gut.|Marie baila bien.
lachen||reír / reírse|Ihr lacht viel.|Os reís mucho. // Reís mucho.`,
sents: `
Ich wohne in Barcelona und lerne Deutsch.|Vivo en Barcelona y {estudio/aprendo} alemán.
Wo wohnst du?|¿Dónde vives?
Was machst du gern?|¿Qué te gusta hacer?
Er spielt gern Fußball.|{A él/} le gusta jugar al fútbol.
Wir hören zu Hause Musik.|{Escuchamos/Oímos} música en casa. // En casa {escuchamos/oímos} música.
Sie wohnt nicht in Berlin.|{Ella/} no vive en Berlín.
Trinkst du Wasser?|¿Bebes agua?
Ich koche nicht gern.|No me gusta cocinar.
Was macht ihr jetzt?|¿Qué hacéis ahora?
Anna und Paul gehen nach Hause.|Anna y Paul {van/se van} a casa.
Der Schüler hört gern Musik.|Al {alumno/estudiante} le gusta {escuchar/oír} música.
Wir lernen viel und spielen auch viel.|{Estudiamos/Aprendemos} mucho y también jugamos mucho. // {Estudiamos/Aprendemos} mucho y jugamos mucho también.`,
drills: `
Ich ___ in Spanien. (wohnen)|wohne|wohnst/wohnt|Vivo en España.|Con «ich» la terminación es -e.
Du ___ gut Deutsch. (lernen)|lernst|lernt/lerne|Aprendes bien alemán.|Con «du» la terminación es -st.
Er ___ Fußball. (spielen)|spielt|spielst/spielen|Juega al fútbol.|Con er, sie y es la terminación es -t.
Wir ___ Musik. (hören)|hören|hört/höre|Escuchamos música.|Con «wir» el verbo es igual que el infinitivo.
Ihr ___ Wasser. (trinken)|trinkt|trinken/trinkst|Bebéis agua.|Con «ihr» la terminación es -t.
Was ___ Anna? (machen)|macht|machst/machen|¿Qué hace Anna?|Anna es «ella»: terminación -t.
Ich tanze ___.|gern|gut/viel|Me gusta bailar.|«gern» detrás del verbo significa que te gusta hacerlo.
Ich gehe ___ Hause.|nach|zu/in|Voy a casa.|Con movimiento, «nach Hause». Si ya estás allí, «zu Hause».
Ich bin ___ Hause.|zu|nach/in|Estoy en casa.|Sin movimiento, «zu Hause». Para ir, «nach Hause».
Anna und Paul ___ viel. (lachen)|lachen|lacht/lachst|Anna y Paul se ríen mucho.|Son ellos: el verbo es igual que el infinitivo.`,
dlg: { title: 'Un mensaje de Lukas', lines: `
Lukas|Hallo Marie! Was *machst* du?|¡Hola, Marie! ¿Qué haces?
Marie|Ich bin zu *Hause* und lerne.|Estoy en casa y estudio.
Lukas|Was *lernst* du?|¿Qué estudias?
Marie|Spanisch. Und du?|Español. ¿Y tú?
Lukas|Ich *höre* Musik und koche.|Escucho música y cocino.
Marie|Kochst du *gern*?|¿Te gusta cocinar?
Lukas|Ja! Kommst du *jetzt*?|¡Sí! ¿Vienes ahora?
Marie|Gern! Ich habe *Hunger*!|¡Con mucho gusto! ¡Tengo hambre!`, qs: `
¿Dónde está Marie?|En casa|En la escuela|Con Lukas
¿Qué hace Lukas?|Escucha música y cocina|Estudia español|Juega al fútbol` } });

Z.unit({ id: 'u5', t: 'Mi semana', goal: 'Los días y verbos con una e extra',
cards: [
{ t: 'Verbos que añaden una e', b: `
Si la raíz acaba en **-t** o **-d**, se mete una **e** para poder pronunciarla:
= Persona | arbeiten (trabajar)
= ich | arbeit**e**
= du | arbeit**est**
= er, sie, es / ihr | arbeit**et**
= wir / sie, Sie | arbeit**en**
> Er arbeitet heute. | Él trabaja hoy.
> Findest du das gut? | ¿Te parece bien?
Si acaba en **-s, -ß** o **-z**, con «du» solo se añade **-t**: du tan**zt**, du hei**ßt**.` },
{ t: 'Los días de la semana', b: `
Todos son masculinos y van con mayúscula. «El lunes» se dice **am** Montag.
> Am Montag habe ich Schule. | El lunes tengo clase.
> Am Wochenende arbeite ich nicht. | El fin de semana no trabajo.
Si es algo que se repite («los lunes»), se añade -s y va en minúscula: **montags**.
! Si la frase empieza por el día, el verbo sigue siendo el segundo elemento: Am Montag **arbeite ich**, no «am Montag ich arbeite».` }],
words: `
arbeiten||trabajar|Er arbeitet in Berlin.|{Él/} trabaja en Berlín.
der Montag|Montage|el lunes|Am Montag habe ich Schule.|El lunes tengo {clase/colegio/instituto}.
der Dienstag|Dienstage|el martes|Am Dienstag kommt Paul.|El martes viene Paul. // Paul viene el martes.
der Mittwoch|Mittwoche|el miércoles|Heute ist Mittwoch.|Hoy es miércoles.
der Donnerstag|Donnerstage|el jueves|Am Donnerstag spielen wir Fußball.|El jueves jugamos al fútbol.
der Freitag|Freitage|el viernes|Endlich ist Freitag!|¡Por fin es viernes!
der Samstag|Samstage|el sábado|Am Samstag tanzen wir.|El sábado bailamos.
der Sonntag|Sonntage|el domingo|Am Sonntag bin ich zu Hause.|El domingo estoy en casa.
heute||hoy|Heute lerne ich nicht.|Hoy no {estudio/aprendo}.
morgen||mañana|Morgen arbeite ich.|Mañana trabajo.
der Tag|Tage|el día|Der Tag ist lang.|El día es largo.
die Woche|Wochen|la semana|Die Woche hat sieben Tage.|La semana tiene siete días.
das Wochenende|Wochenenden|el fin de semana|Am Wochenende habe ich Zeit.|El fin de semana tengo tiempo. // Los fines de semana tengo tiempo.
endlich||por fin / al fin / finalmente|Endlich habe ich Zeit!|¡Por fin tengo tiempo!
finden||encontrar / parecer|Wie findest du die Musik?|¿Qué te parece la música?
warten||esperar|Anna wartet hier.|Anna espera aquí.
reden||hablar (charlar) / charlar / hablar|Ihr redet viel.|Habláis mucho. // Charláis mucho.
kosten||costar|Das kostet zwei Euro.|{Eso/Esto} cuesta dos euros.
lang||largo / larga|Die Woche ist lang.|La semana es larga.
kurz||corto / corta / breve|Das Wochenende ist kurz.|El fin de semana es corto.
die Arbeit|Arbeiten|el trabajo|Die Arbeit ist gut.|El trabajo es bueno.
der Sport|-|el deporte|Machst du Sport?|¿Haces deporte?
immer||siempre|Du lachst immer.|Siempre te ríes. // Siempre ríes.
nie||nunca / jamás|Er kocht nie.|{Él/} nunca cocina. // [Él] no cocina nunca.
oft||a menudo / muchas veces|Wir spielen oft Fußball.|A menudo jugamos al fútbol. // Jugamos a menudo al fútbol. // Jugamos mucho al fútbol. // Muchas veces jugamos al fútbol.`,
sents: `
Am Montag arbeitet Paul.|El lunes trabaja Paul. // Paul trabaja el lunes.
Was machst du am Wochenende?|¿Qué haces el fin de semana? // ¿Qué haces los fines de semana?
Heute ist Donnerstag.|Hoy es jueves.
Am Samstag habe ich endlich Zeit.|El sábado por fin tengo tiempo. // Por fin tengo tiempo el sábado.|El verbo ocupa el segundo lugar: am Samstag + habe + ich.
Arbeitest du am Sonntag?|¿Trabajas el domingo?
Wartet ihr hier?|¿Esperáis aquí?
Wir machen oft Sport.|{Hacemos deporte a menudo/A menudo hacemos deporte/Hacemos a menudo deporte/Hacemos mucho deporte}.
Morgen spielen wir Fußball.|Mañana jugamos al fútbol.
Er redet immer viel.|{Él/} siempre habla mucho.
Das kostet zwölf Euro.|{Eso/Esto} cuesta doce euros. // Cuesta doce euros.
Ich finde die Arbeit gut.|El trabajo me parece {bueno/bien}. // Me parece {bueno/bien} el trabajo.
Am Freitag kocht Anna nie.|{Los viernes/El viernes} Anna {nunca cocina/no cocina nunca}. // Anna {nunca cocina/no cocina nunca} {los viernes/el viernes}.`,
drills: `
Er ___ heute. (arbeiten)|arbeitet|arbeitt/arbeite|Hoy trabaja.|La raíz acaba en -t, así que se añade una e: arbeitet.
Du ___ zu viel. (arbeiten)|arbeitest|arbeitst/arbeitet|Trabajas demasiado.|Raíz acabada en -t: du arbeitest.
Ihr ___ hier. (warten)|wartet|warten/wartest|Esperáis aquí.|«ihr» lleva -t, con una e delante porque la raíz acaba en -t.
Wie ___ du das? (finden)|findest|findst/findet|¿Qué te parece?|La raíz acaba en -d: du findest.
Du ___ gut. (tanzen)|tanzt|tanzst/tanzen|Bailas bien.|La raíz acaba en -z: con «du» solo se añade -t.
___ Montag habe ich Zeit.|Am|Der/In|El lunes tengo tiempo.|Con los días se usa «am».
Am Dienstag ___ Sport.|mache ich|ich mache/machst du|El martes hago deporte.|El verbo es siempre el segundo elemento: primero «am Dienstag», luego el verbo y después «ich».
Heute ___ Freitag.|ist|hat/sind|Hoy es viernes.|Heute ist + el día.
Das ___ zehn Euro. (kosten)|kostet|kostt/kosten|Cuesta diez euros.|Raíz en -t: es kostet.
Morgen ___ nicht.|arbeite ich|ich arbeite/arbeitet ich|Mañana no trabajo.|Si empiezas por «morgen», el sujeto pasa detrás del verbo.`,
dlg: { title: 'Planes para la semana', lines: `
Paul|Hast du am *Dienstag* Zeit?|¿Tienes tiempo el martes?
Anna|Nein, am Dienstag *arbeite* ich.|No, el martes trabajo.
Paul|Und am Mittwoch?|¿Y el miércoles?
Anna|Am Mittwoch mache ich *Sport*.|El miércoles hago deporte.
Paul|Du hast *nie* Zeit!|¡Nunca tienes tiempo!
Anna|Doch! Am *Wochenende* habe ich Zeit.|¡Que sí! El fin de semana tengo tiempo.
Paul|Super! Am Samstag *kochen* wir.|¡Genial! El sábado cocinamos.
Anna|*Endlich*! Bis Samstag!|¡Por fin! ¡Hasta el sábado!`, qs: `
¿Qué hace Anna el martes?|Trabaja|Hace deporte|Cocina
¿Cuándo quedan?|El sábado|El miércoles|El domingo` } });
