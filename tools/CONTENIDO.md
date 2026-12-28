# Cómo escribir el contenido (`data/sN.js`)

Modelo a seguir: `data/s1.js`. Comprueba siempre con `node tools/valida.js N` (N = sección). Debe salir sin avisos y sin `DUP` tuyos.

## Cada sección
`Z.section({ line: 'U3', t, d, c: '#color', ink: 1 })`: `t` título corto, `d` una línea. `ink: 1` solo si el color es claro (texto oscuro encima).
Colores: U2 #d8343b · U3 #008f85 · U4 #f5b800 (ink) · U5 #7b4fd6 · U6 #1472e6 · U7 #d8408f · U8 #ff7a2f (ink).

## Cada unidad: `Z.unit({ t, goal, cards, words, sents, drills, dlg })`
- **t** (máx. 24 letras) y **goal** (máx. 42).
- **cards**: exactamente 2 fichas `{ t, b }`, cada una legible en 35 s (unas 60-85 palabras) y que quepa en una pantalla de móvil.
  Líneas: `= a | b` tabla (la primera fila es cabecera, máx. 3 columnas cortas, máx. 7 filas) · `> alemán | español` ejemplo con audio · `! aviso` (error típico de hispanohablante; el rótulo se pone solo) · resto = párrafo · `**negrita**`.
- **words**: exactamente 25, repartidas en las 3 primeras lecciones en ese orden (4 o 5 por media lección). Mezcla sustantivos, verbos y otras. `alemán|plural|español|ejemplo|traducción`
  - Sustantivos: `der Hund|Hunde|el perro|…|…`. Plural completo sin artículo, `-` si no se usa, `pl` si solo existe en plural (`die Eltern|pl|los padres`). Los demás dejan el plural vacío: `kochen||cocinar|…`
  - Verbos en infinitivo; los separables juntos (`aufstehen`).
  - Español: alternativas con ` / `, la primera es la que se enseña (corta y sin ambigüedad con otra palabra). Sustantivos con artículo.
  - El ejemplo contiene la palabra (mejor en su forma exacta), tiene 3-8 palabras y es natural.
  - Si el sustantivo es una persona no hace falta marcarlo.
- **sents**: exactamente 12: `alemán|español|pista opcional`. De 3 a 9 palabras, con el tema gramatical de la unidad.
- **drills**: exactamente 10: `frase con ___|respuesta|otra1/otra2|traducción|porqué`. Primero 5 de la ficha 1 y luego 5 de la ficha 2. Solo puede haber UNA respuesta correcta vista la traducción. `respuesta` admite sinónimos con `/`. El porqué: una frase breve que explique la regla. No uses la palabra ` -` suelta.
- **dlg**: `{ title, lines, qs }`. 8 líneas `Nombre|alemán con *hueco*|español`, dos personas; 5-6 líneas con un solo `*hueco*` de una palabra que no se repita en su línea. `qs`: 2 líneas `pregunta en español|correcta|falsa|falsa`.

## Traducciones: que no se marque mal una respuesta buena
En los campos en español de frases y ejemplos (y en alemán si hace falta):
- `{a/b}` alternativas dentro de la frase (se enseña la primera) · `[x]` parte opcional que no se enseña · ` // ` separa traducciones completas.
- Escribe TODAS las razonables: masculino/femenino, «este/ese», «a menudo/muchas veces», orden distinto, «he comido/comí» en Perfekt.
- Ya se aceptan solos: omitir o poner el pronombre sujeto (salvo él/ella sin contexto: escribe `[Él]` o `[Ella]`), tildes que faltan, erratas pequeñas, «estoy comiendo» por «como», y mover un complemento de sitio.
- «du» = tú, «ihr» = vosotros, «Sie» = usted/ustedes. Español de España, siempre «tú» en los textos de la app. Nada de inglés.
- Si una traducción literal suena rara, pon la natural.

## Vocabulario
- Solo palabras de unidades anteriores, de la propia unidad o nombres propios. Mira qué hay con `grep -h '^wort' data/*.js`.
- Una palabra se enseña una sola vez en todo el curso (el validador avisa con DUP de las que ya existen en tu copia: haz `git pull` antes).
- Nombres habituales: Anna, Paul, Lukas, Marie.

## Verbos, nombres y glosas de tu sección (al final de tu archivo)
```
Z.addVerbs(`
infinitivo|español|raíz de du/er o seis formas|Perfekt|unidad
sprechen|hablar|sprich|hat gesprochen|2
schlafen|dormir|schläf|hat geschlafen|19
sein|ser, estar|bin,bist,ist,sind,seid,sind|ist gewesen|1
auf·stehen|levantarse||ist aufgestanden|18
`);
Z.addPast(`können|konnte,konntest,konnte,konnten,konntet,konnten|38`);   // solo Präteritum que se enseñe
['Hamburg'].forEach(n => Z.proper.add(n));
Z.extraGloss = Object.assign(Z.extraGloss || {}, { dem: 'el (dativo)' });  // formas que no salen de words ni de verbos; clave en minúscula, ä=ae ö=oe ü=ue ß=ss
```
TODOS los verbos de tus `words` deben estar en `addVerbs`. La unidad es el número global (1-40). `addPast` exige que el verbo ya esté declarado antes en el orden de carga (s1…s8, verbs): sein y haben ya están en `verbs.js`.
