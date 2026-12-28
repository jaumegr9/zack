/* infinitivo | español | raíz irregular de du y er (o las seis formas) | Perfekt | estación.  «auf·stehen» = verbo separable */
Z.addVerbs(`
sein|ser, estar|bin,bist,ist,sind,seid,sind|ist gewesen|1
heißen|llamarse||hat geheißen|1
haben|tener|habe,hast,hat,haben,habt,haben|hat gehabt|3
kommen|venir||ist gekommen|2
sprechen|hablar|sprich|hat gesprochen|2
wohnen|vivir en un sitio||hat gewohnt|4
lernen|aprender||hat gelernt|4
machen|hacer||hat gemacht|4
spielen|jugar||hat gespielt|4
hören|oír, escuchar||hat gehört|4
kochen|cocinar||hat gekocht|4
trinken|beber||hat getrunken|4
gehen|ir||ist gegangen|4
kaufen|comprar||hat gekauft|4
schwimmen|nadar||ist geschwommen|4
tanzen|bailar||hat getanzt|4
lachen|reír||hat gelacht|4
arbeiten|trabajar||hat gearbeitet|5
finden|encontrar||hat gefunden|5
warten|esperar||hat gewartet|5
reden|charlar||hat geredet|5
kosten|costar||hat gekostet|5
`);
Z.addPast(`
sein|war,warst,war,waren,wart,waren|30
haben|hatte,hattest,hatte,hatten,hattet,hatten|30
`);
['Anna', 'Paul', 'Lukas', 'Marie', 'Berlin', 'Madrid', 'Barcelona', 'Spanien', 'Deutschland', 'Österreich', 'Wien', 'Weber', 'Deutsch', 'Spanisch', 'Katalanisch', 'Brezo', 'Euro', 'Berlín', 'España', 'Alemania', 'Austria', 'Suiza', 'Viena'].forEach(n => Z.proper.add(n));
Z.extraGloss = Object.assign(Z.extraGloss || {}, { einundzwanzig: 'veintiuno', fuenfzig: 'cincuenta', vierundzwanzig: 'veinticuatro', dreissig: 'treinta', sechsundfuenfzig: 'cincuenta y seis', achtzig: 'ochenta', ist: 'es, está (sein)', sind: 'somos, son, están (sein)', seid: 'sois, estáis (sein)', bin: 'soy, estoy (sein)', bist: 'eres, estás (sein)', es: 'ello, eso (neutro)', der: 'el (masculino)', die: 'la, los, las (femenino o plural)', das: 'el, eso (neutro)', ein: 'un', eine: 'una', am: 'en el (día)', geht: 'va (gehen)', dir: 'a ti', mir: 'a mí', uhr: 'hora, en punto', mein: 'mi', null: 'cero', super: 'genial', doch: 'que sí', von: 'de', mich: 'me, a mí', sie: 'ella, ellos' });
