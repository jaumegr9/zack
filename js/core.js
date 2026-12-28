/* Zack · núcleo: textos, corrección de respuestas y explicaciones. Sin dependencias del navegador. */
(function (G) {
  'use strict';
  const Z = G.Z = G.Z || {};
  Z.units = []; Z.sections = []; Z.items = {}; Z.verbs = {}; Z.order = [];
  Z.known = { de: new Set(), es: new Set() };
  Z.vforms = {};   // forma normalizada -> [{inf, p, form}]
  Z.nouns = {};    // sustantivo normalizado -> {art, sg, pl, id, isPl}
  Z.gloss = {};    // forma normalizada -> traducción
  Z.proper = new Set();

  /* ---------- texto ---------- */
  // {a/b} alternativas (se muestra la primera) · [x] opcional (no se muestra) · " // " traducción alternativa completa
  function expand(str) {
    const out = [];
    for (const alt of str.split(' // ')) {
      let acc = [''];
      const re = /\{([^}]*)\}|\[([^\]]*)\]|([^{[]+)/g; let m;
      while ((m = re.exec(alt))) {
        let opts;
        if (m[1] !== undefined) opts = m[1].split('/');
        else if (m[2] !== undefined) opts = ['', ...m[2].split('/')];
        else opts = [m[3]];
        const next = [];
        for (const a of acc) for (const o of opts) { next.push(a + o); if (next.length > 600) break; }
        acc = next;
      }
      out.push(...acc.map(s => s.replace(/\s+/g, ' ').replace(/ ([.,!?])/g, '$1').trim()));
    }
    return out;
  }
  const show = str => { const s = expand(str)[0]; return s ? s.replace(/^([¿¡]?)([a-záéíóúñäöü])/, (m, a, b) => (/[.!?]$/.test(s) ? a + b.toUpperCase() : m)) : ''; };
  const punct = /[.,;:!?¿¡"“”„«»()…–—]/g;
  const nDe = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/a\u0308/g, 'ae').replace(/o\u0308/g, 'oe').replace(/u\u0308/g, 'ue')
    .replace(punct, ' ').replace(/[’'`´-]/g, '').replace(/\s+/g, ' ').replace(/\bgerne\b/g, 'gern').trim();
  const nEs = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(punct, ' ')
    .replace(/[’'`´-]/g, '').replace(/\s+/g, ' ').trim();
  const norm = (s, l) => l === 'de' ? nDe(s) : nEs(s);
  const words = s => s.replace(/[.,;:!?¿¡"“”„«»()…]/g, ' ').replace(/ – /g, ' ').split(/\s+/).filter(Boolean);

  function dist(a, b) { // Damerau-Levenshtein
    const n = a.length, m = b.length;
    if (Math.abs(n - m) > 3) return 9;
    const d = Array.from({ length: n + 1 }, (_, i) => [i, ...Array(m).fill(0)]);
    for (let j = 0; j <= m; j++) d[0][j] = j;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[n][m];
  }

  const endDe = new Set(['', 'e', 'en', 'er', 'es', 'em', 't', 'st', 'et', 'est', 'te', 'ten', 'n', 's', 'r', 'm']);
  const endEs = new Set(['', 's', 'o', 'a', 'os', 'as', 'e', 'es', 'en', 'an', 'n', 'mos', 'is']);
  const one = w => w.replace(/ae/g, 'ä').replace(/oe/g, 'ö').replace(/ue/g, 'ü'); // una ä cuenta como una sola letra
  /* huecos y conjugaciones: perdona un despiste al teclear, pero no lo que se está practicando (terminación, vocal, umlaut) */
  function slip(mine, target) {
    const a = nDe(mine).split(' '), b = nDe(target).split(' '), df = [];
    if (a.length !== b.length) return null;
    for (let i = 0; i < a.length; i++) {
      if (a[i] === b[i]) continue;
      const u = one(a[i]), t = one(b[i]), vow = w => w.replace(/[^aeiouyäöü]/g, ''), same = [...u].sort().join('') === [...t].sort().join('');
      if (t.length < 5 || u.slice(same ? -1 : -2) !== t.slice(same ? -1 : -2) || !isTypo(a[i], b[i], 'de', true)) return null;
      if (same ? u.replace(/ei/g, 'ie') === t.replace(/ei/g, 'ie') : vow(u) !== vow(t)) return null;
      df.push([a[i], b[i]]);
    }
    return df.length === 1 ? df : null;
  }
  function isTypo(u, t, lang, noun) {
    if (t.length < 4 || u.length < 3 || /\d/.test(u + t)) return false;
    const d = Math.min(dist(u, t), lang === 'de' ? dist(one(u), one(t)) : 9);
    if (d > (t.length >= 9 ? 2 : 1)) return false;
    if (Z.known[lang].has(u)) return false;
    if (u.replace(/(.)\1/g, '$1') === t.replace(/(.)\1/g, '$1')) return true; // consonante doble
    let p = 0; while (p < u.length && p < t.length && u[p] === t[p]) p++;
    const ends = lang === 'de' ? endDe : endEs;
    if (!noun && p >= 2 && ends.has(u.slice(p)) && ends.has(t.slice(p))) return false;
    return true;
  }

  /* ---------- español: pronombres, gerundio, sinónimos, orden ---------- */
  const canonEs = [
    [/\b(auto|carro)(s?)\b/g, 'coche$2'], [/\b(computadora|computador|pc)\b/g, 'ordenador'], [/\b(apartamento|departamento)(s?)\b/g, 'piso$2'],
    [/\b(celular|telefono movil)\b/g, 'movil'], [/\blind([oa]s?)\b/g, 'bonit$1'], [/\bmama\b/g, 'madre'], [/\bpapa\b/g, 'padre'],
    [/\bjugo\b/g, 'zumo'], [/\bpapas\b/g, 'patatas'], [/\bbus\b/g, 'autobus'], [/\bbici\b/g, 'bicicleta'], [/\btele\b/g, 'television'],
    [/\bestadounidense/g, 'americano'], [/\balla\b/g, 'alli'], [/\bahi\b/g, 'alli'], [/\baca\b/g, 'aqui'], [/\bsolamente\b/g, 'solo'], [/\ben casa de\b/g, 'con'],
    [/\bcole\b/g, 'colegio'], [/\bfoto\b/g, 'fotografia'], [/\bfotos\b/g, 'fotografias'], [/\bpeli(s?)\b/g, 'pelicula$1'], [/\bprofe\b/g, 'profesor'],
    [/\bvale\b/g, 'de acuerdo'], [/\bok\b/g, 'de acuerdo'], [/\bquizas\b/g, 'quiza'], [/\btal vez\b/g, 'quiza'], [/\ba lo mejor\b/g, 'quiza'],
    [/\bdeprisa\b/g, 'rapido'], [/\brapidamente\b/g, 'rapido'], [/\bdespacio\b/g, 'lento'], [/\blentamente\b/g, 'lento'],
    [/\bpequenit/g, 'pequen'], [/\bnovi([oa])\b/g, 'novi$1'], [/\bcomenzar\b/g, 'empezar'], [/\bcomienza/g, 'empieza'], [/\bcomenzo\b/g, 'empezo'],
    [/\bgafas\b/g, 'gafas'], [/\bal lado de\b/g, 'junto a'], [/\bal lado del\b/g, 'junto al'], [/\bdetras del\b/g, 'detras de el'],
    [/\bcon frecuencia\b/g, 'a menudo'], [/\bfrecuentemente\b/g, 'a menudo'], [/\brealmente\b/g, 'de verdad'],
    [/\baunque\b/g, 'aunque'], [/\besta manana\b/g, 'esta manana'], [/\bcatarro\b/g, 'resfriado']
  ];
  const canon = s => { for (const [r, x] of canonEs) s = s.replace(r, x); return s; };
  const pronEs = { ich: ['yo'], du: ['tu'], er: ['el'], sie: ['ella', 'ellos', 'ellas', 'usted', 'ustedes'], es: ['eso', 'ello', 'esto'], wir: ['nosotros', 'nosotras'], ihr: ['vosotros', 'vosotras'] };
  function dropPron(toks, set) { // todas las versiones quitando pronombres permitidos
    let acc = [[]];
    for (const t of toks) {
      const n = [];
      for (const a of acc) { n.push([...a, t]); if (set.has(t)) n.push([...a]); }
      acc = n.slice(0, 64);
    }
    return acc.map(a => a.join(' '));
  }
  const estar = { estoy: ['o', 'o', 'oy'], estas: ['as', 'es'], esta: ['a', 'e'], estamos: ['amos', 'emos', 'imos'], estais: ['ais', 'eis', 'is'], estan: ['an', 'en'] };
  const gerIrr = { durmiendo: ['duerm', 'dorm'], haciendo: ['hag', 'hac'], leyendo: ['le'], jugando: ['jueg', 'jug'], viendo: ['ve', 'v'], lloviendo: ['lluev'], yendo: ['v'], pidiendo: ['pid', 'ped'],
    diciendo: ['dig', 'dic', 'dec'], cerrando: ['cierr', 'cerr'], pensando: ['piens', 'pens'], nevando: ['niev'], empezando: ['empiez', 'empez'], sonriendo: ['sonri'], poniendo: ['pong', 'pon'], trayendo: ['traig', 'tra'], oyendo: ['oig', 'oy'], sirviendo: ['sirv', 'serv'], almorzando: ['almuerz'], contando: ['cuent', 'cont'], volviendo: ['vuelv', 'volv'], buscando: ['busc'], conduciendo: ['conduzc', 'conduc'] };
  function unGer(s) { // "estoy comiendo" -> "como"
    const m = s.match(/\b(estoy|estas|esta|estamos|estais|estan) ([a-zñ]+(?:ando|iendo|yendo))\b/);
    if (!m) return [];
    const stems = gerIrr[m[2]] || [m[2].replace(/(ando|iendo|yendo)$/, '')], r = [];
    for (const st of stems) for (const e of estar[m[1]]) r.push(s.replace(m[0], st + e));
    return r;
  }
  /* «mañana jugaré» y «mañana voy a jugar» valen por el presente alemán con valor de futuro */
  const futIrr = { ir: 'voy vas va vamos vais van', tendr: 'tengo tienes tiene tenemos teneis tienen', vendr: 'vengo vienes viene venimos venis vienen', har: 'hago haces hace hacemos haceis hacen', ser: 'soy eres es somos sois son', estar: 'estoy estas esta estamos estais estan', podr: 'puedo puedes puede podemos podeis pueden',
    saldr: 'salgo sales sale salimos salis salen', querr: 'quiero quieres quiere queremos quereis quieren', sabr: 'se sabes sabe sabemos sabeis saben', jugar: 'juego juegas juega jugamos jugais juegan', empezar: 'empiezo empiezas empieza empezamos empezais empiezan', dormir: 'duermo duermes duerme dormimos dormis duermen', volver: 'vuelvo vuelves vuelve volvemos volveis vuelven', ver: 'veo ves ve vemos veis ven' };
  const infIrr = { tener: 'tendr', venir: 'vendr', hacer: 'har', poder: 'podr', salir: 'saldr', querer: 'querr', saber: 'sabr' };
  function unFut(s) {
    const en = ['e', 'as', 'a', 'emos', 'eis', 'an'], pr = { a: ['o', 'as', 'a', 'amos', 'ais', 'an'], e: ['o', 'es', 'e', 'emos', 'eis', 'en'], i: ['o', 'es', 'e', 'imos', 'is', 'en'] };
    const pres = (inf, p) => futIrr[inf] ? futIrr[inf].split(' ')[p] : pr[inf.slice(-2, -1)] ? inf.slice(0, -2) + pr[inf.slice(-2, -1)][p] : null;
    let m = s.match(/\b(voy|vas|va|vamos|vais|van) a ([a-zñ]+r)(se)?\b/);
    if (m) { const f = pres(infIrr[m[2]] || m[2], ['voy', 'vas', 'va', 'vamos', 'vais', 'van'].indexOf(m[1])); return f ? [s.replace(m[0], f)] : []; }
    m = s.match(/\b([a-zñ]*r)(e|as|a|emos|eis|an)\b/);
    if (m) { const f = pres(m[1], en.indexOf(m[2])); return f ? [s.replace(m[0], f)] : []; }
    return [];
  }
  const advEs = new Set('hoy manana ahora tambien siempre ayer nunca normalmente aqui alli ya todavia despues antes luego en con a por los el este esta esa desde sin para de quiza primero cada pronto entonces solo juntos juntas mucho muy de'.split(' '));
  function movedEs(u, t) { // mismo contenido con un complemento cambiado de sitio
    if (u.length !== t.length || u.length < 3 || [...u].sort().join() !== [...t].sort().join()) return false;
    const T = t.join(' ');
    for (let i = 0; i < u.length; i++) for (let j = i + 1; j <= u.length; j++) {
      if (j - i > 4 || !advEs.has(u[i])) continue;
      const blk = u.slice(i, j), rest = [...u.slice(0, i), ...u.slice(j)];
      for (let k = 0; k <= rest.length; k++) {
        if (blk.length === 1 && 'el los en con a por para de sin desde'.split(' ').includes(blk[0])) continue;
        if ([...rest.slice(0, k), ...blk, ...rest.slice(k)].join(' ') === T) return true;
      }
    }
    return false;
  }

  /* ---------- alemán: órdenes válidos con el verbo en 2.ª posición ---------- */
  const subj = new Set(['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'man']);
  const seps = new Set('ab an auf aus ein mit vor zu zurueck los weg fern statt teil her hin nach weiter herunter runter raus weh kennen leid'.split(' '));
  function v2ok(u, tRaw) {
    if (/,/.test(tRaw) || /\?/.test(tRaw)) return false;
    const t = nDe(tRaw).split(' ');
    if (u.length !== t.length || [...u].sort().join() !== [...t].sort().join()) return false;
    const v = t.findIndex((w, i) => i > 0 && i < 6 && Z.vforms[w] && Z.vforms[w].some(f => f.p < 6));
    if (v < 1) return false;
    const uv = u.indexOf(t[v]); if (uv < 1) return false;
    const T = t.join(' '), F = u.slice(0, uv), front = t.slice(0, v), mid = t.slice(v + 1), um = u.slice(uv + 1);
    if (['nicht', 'gern', 'sehr', 'zu', 'auch', 'kein', 'keine', 'keinen', 'und', 'aber', 'oder', 'denn'].includes(F[0]) || seps.has(F[F.length - 1])) return false;
    if (['und', 'aber', 'oder', 'denn'].includes(front[0])) return false;
    if (F.join(' ') === front.join(' ')) return um.join(' ') === mid.join(' ');
    // F debe ser un bloque contiguo del centro
    let at = -1;
    for (let i = 0; i + F.length <= mid.length; i++) if (mid.slice(i, i + F.length).join(' ') === F.join(' ')) { at = i; break; }
    const cj = w => ['und', 'aber', 'oder', 'denn'].includes(w);
    if (at < 0 || mid.slice(0, at).some(cj)) return false; // no se cruza de una frase a la otra
    const next = mid[at + F.length], prev = mid[at - 1];
    if (/^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|kein|keine|keinen|mein|meine|meinen|meinem|meiner|dein|deine|in|im|ins|am|um|mit|zu|zum|zur|auf|an|bei|beim|nach|von|vom|aus|fuer|ohne|sehr|zu|jeden|nicht)$/.test(prev || '')) return false;
    if (/^(der|die|das|den|dem|ein|eine|einen|einem|einer|sehr|in|im|ins|am|um|mit|zum|zur|auf|an|bei|nach|von|vom|aus|fuer)$/.test(F[F.length - 1])) return false;
    if (F.length === 1 && Z.vforms[F[0]] && !Z.nouns[F[0]]) return false;
    const rest = [...mid.slice(0, at), ...mid.slice(at + F.length)];
    if (subj.has(front[0]) && front.length === 1) return um.join(' ') === [front[0], ...rest].join(' ');
    for (let k = 0; k <= rest.length; k++) {
      if (rest.slice(0, k).some(cj)) break;
      if (k && k === rest.length && (seps.has(rest[k - 1]) || (Z.vforms[rest[k - 1]] && !Z.nouns[rest[k - 1]]))) continue;
      if ([...rest.slice(0, k), ...front, ...rest.slice(k)].join(' ') === um.join(' ')) return true;
    }
    return false;
  }

  /* ---------- corrección ---------- */
  const artEs = /^(el|la|los|las|un|una|unos|unas) /;
  /* devuelve {ok, typo:[[escrito,correcto]], note, best, noArt} */
  /* números con cifras: «21» vale igual que escrito con letras */
  const DE1 = 'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split(' '), DE10 = ' zehn zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig'.split(' ');
  const ES1 = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' '), ES10 = ' diez veinte treinta cuarenta cincuenta sesenta setenta ochenta noventa'.split(' '), ES100 = ' ciento doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos'.split(' ');
  function numDe(n) {
    const u = k => k === 1 ? 'ein' : DE1[k];
    if (n < 20) return DE1[n];
    if (n < 100) return (n % 10 ? u(n % 10) + 'und' : '') + DE10[n / 10 | 0];
    if (n > 1099 && n < 2000) return numDe(n / 100 | 0) + 'hundert' + (n % 100 ? numDe(n % 100) : ''); // años: neunzehnhundert…
    if (n < 1000) return (n < 200 ? '' : u(n / 100 | 0)) + 'hundert' + (n % 100 ? numDe(n % 100) : '');
    return (n < 2000 ? '' : numDe(n / 1000 | 0)) + 'tausend' + (n % 1000 ? numDe(n % 1000) : '');
  }
  function numEs(n) {
    if (n < 30) return ES1[n];
    if (n < 100) return ES10[n / 10 | 0] + (n % 10 ? ' y ' + ES1[n % 10] : '');
    if (n === 100) return 'cien';
    if (n < 1000) return ES100[n / 100 | 0] + (n % 100 ? ' ' + numEs(n % 100) : '');
    return (n < 2000 ? '' : numEs(n / 1000 | 0) + ' ') + 'mil' + (n % 1000 ? ' ' + numEs(n % 1000) : '');
  }
  const cifras = (s, lang) => s.replace(/(^|[^\d.,:])(\d{1,4})(?![\d]|[.,:]\d)/g, (m, a, d) => a + (lang === 'de' ? numDe(+d) : numEs(+d))).replace(/ ?€/g, lang === 'de' ? ' Euro' : ' euros');
  /* «A und B» y «B und A»: dos frases completas, o dos nombres, en el otro orden */
  function gira(u, t, lang) {
    const y = lang === 'de' ? 'und' : 'y', i = t.indexOf(y); if (i < 1 || t.lastIndexOf(y) !== i || u.length !== t.length) return false;
    const A = t.slice(0, i), B = t.slice(i + 1), T = u.join(' '), fr = p => p.length > 2 && !Z.vforms[p[0]] && p.slice(1, 4).some(w => Z.vforms[w] && Z.vforms[w].some(f => f.p < 6));
    if (lang === 'de' ? fr(A) && fr(B) : A.length > 2 && B.length > 2) if ([...B, y, ...A].join(' ') === T) return true;
    for (let k = 1; k < 3; k++) for (let j = 1; j < 3; j++) {
      if (A.length < k || B.length < j) continue;
      const a = A.slice(-k), b = B.slice(0, j), nom = p => lang === 'de' ? !!Z.nouns[p[p.length - 1]] && (p.length === 1 || detRe.test(p[0])) : p[p.length - 1].length > 3 && (p.length === 1 || artEs.test(p[0] + ' '));
      if (nom(a) && nom(b) && (k === j) && [...A.slice(0, -k), ...b, y, ...a, ...B.slice(j)].join(' ') === T) return true;
    }
    return false;
  }
  function check(target, input, lang, ctx) {
    const all = Array.isArray(target) ? target : expand(target), r0 = check1(all, input, lang, ctx);
    if (r0.ok || !/\d/.test(input + all[0])) return r0;
    const T = all.map(v => cifras(v, lang)), w = cifras(input, lang), vs = [w];
    if (lang === 'de') { if (/\beins\b/.test(w)) vs.push(...['ein', 'eine', 'einen'].map(v => w.replace(/\beins\b/g, v))); if (/\b(hundert|tausend)/.test(w)) vs.push(w.replace(/\b(hundert|tausend)/g, 'ein$1')); }
    else if (/uno\b/.test(w)) vs.push(w.replace(/veintiuno\b/g, 'veintiún').replace(/\buno\b/g, 'un'), w.replace(/uno\b/g, 'una'));
    let r1 = null;
    for (const v of vs) { const r = check1(T, v, lang, ctx); if (r.ok) return Object.assign(r, { best: all[T.indexOf(r.best)] || r.best }); r1 = r1 || r; }
    return Object.assign(r1, { best: all[T.indexOf(r1.best)] || r1.best });
  }
  function check1(target, input, lang, ctx) {
    ctx = ctx || {};
    const all = Array.isArray(target) ? target : expand(target);
    const raw = input.trim(), u = norm(raw, lang), best0 = all[0];
    if (!u) return { ok: false, best: best0, typo: [] };
    let users = [u];
    if (lang === 'es') {
      users = [canon(u)]; users.push(...unGer(users[0]));
      const de = ctx.de ? nDe(ctx.de).split(' ') : [];
      const set = new Set(de.flatMap(w => pronEs[w] || []));
      if (de.some(w => /^(morgen|naechste[nrs]?|bald|spaeter|uebermorgen|samstag|sonntag|wochenende|abend)$/.test(w))) users.push(...unFut(users[0]));
      if (set.size) users = [...new Set(users.flatMap(x => dropPron(x.split(' '), set)))];
    }
    let bestT = null, bestD = 99;
    for (const v of all) {
      let ts = [lang === 'es' ? canon(nEs(v)) : nDe(v)];
      if (lang === 'es') {
        const marked = v.toLowerCase().replace(punct, ' ').trim().split(/\s+/);
        const pr = new Set(['yo', 'tú', 'él', 'ella', 'ellos', 'ellas', 'nosotros', 'nosotras', 'vosotros', 'vosotras', 'usted', 'ustedes']);
        const prev = new Set(['a', 'de', 'con', 'para', 'por', 'que', 'sin', 'en']); // tras preposición no es sujeto
        if (marked.some(w => pr.has(w))) ts.push(canon(nEs(marked.filter((w, i) => !(pr.has(w) && !(prev.has(marked[i - 1]) && marked[i - 1] !== 'que'))).join(' '))));
        if (ctx.word) ts.push(...ts.map(t => t.replace(artEs, '')));
      }
      for (const t of ts) for (const x of users) {
        const xs = ctx.word && lang === 'es' ? [x, x.replace(artEs, '')] : [x];
        for (const y of xs) {
          if (y === t || y.replace(/ /g, '') === t.replace(/ /g, '')) return done(true, v, []);
          const a = y.split(' '), b = t.split(' ');
          if (a.length === b.length) {
            const df = []; let bad = false;
            const orig = lang === 'de' ? words(v) : [];
            for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) {
              if (isTypo(a[i], b[i], lang, lang === 'de' && /^[A-ZÄÖÜ]/.test(orig[i] || '') && (i > 0 || ctx.word || !!Z.nouns[b[i]]))) df.push([a[i], b[i]]); else bad = true;
            }
            if (!bad && df.length <= Math.max(1, Math.floor(b.length / 4))) { if (!bestT || df.length < bestT.typo.length) bestT = done(true, v, df); }
          }
          if (gira(y.split(' '), t.split(' '), lang)) return done(true, v, []);
          if (lang === 'es' ? movedEs(y.split(' '), t.split(' ')) : v2ok(y.split(' '), v)) return done(true, v, []);
          const d = align(y.split(' '), t.split(' ')).cost;
          if (d < bestD) { bestD = d; if (!bestT) users.near = v; }
        }
      }
    }
    if (bestT) return bestT;
    return { ok: false, best: users.near || best0, typo: [] };
    function done(ok, best, typo) {
      let note = '';
      if (lang === 'de' && ok && !typo.length) {
        const A = words(raw), B = words(best);
        if (A.length === B.length) {
          const c = B.find((w, i) => nDe(w) === nDe(A[i]) && /^[A-ZÄÖÜ]/.test(w) && /^[a-zäöü]/.test(A[i]) && (Z.nouns[nDe(w)]));
          if (c) note = 'Recuerda: los sustantivos van siempre con mayúscula: ' + c + '.';
        }
      }
      return { ok, best, typo, note };
    }
  }

  function align(a, b) { // alineación por palabras
    const n = a.length, m = b.length, d = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
    for (let i = 0; i <= n; i++) d[i][0] = i; for (let j = 0; j <= m; j++) d[0][j] = j;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    const ops = []; let i = n, j = m;
    while (i || j) {
      if (i && j && d[i][j] === d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) { ops.unshift([a[i - 1], b[j - 1], j - 1]); i--; j--; }
      else if (i && d[i][j] === d[i - 1][j] + 1) { ops.unshift([a[i - 1], null, j]); i--; }
      else { ops.unshift([null, b[j - 1], j - 1]); j--; }
    }
    return { cost: d[n][m], ops };
  }

  /* ---------- explicación breve del error ---------- */
  const persons = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
  const G_ES = { der: 'masculino', die: 'femenino', das: 'neutro' };
  const detRe = /^(d(er|ie|as|en|em|es)|(k|m|d|s)?ein(e|en|em|er|es)?|ihr(e|en|em|er)?|unser(e|en|em|er)?)$/;
  function why(best, input, lang, ctx) {
    ctx = ctx || {};
    const B = words(best), b = norm(best, lang).split(' '), a = norm(input, lang).split(' ').filter(Boolean);
    if (!a.length) return '';
    const q = x => '«' + x + '»';
    if (a.length === b.length && [...a].sort().join() === [...b].sort().join()) {
      if (lang === 'es') return 'Las palabras están bien, pero el orden no.';
      const m = best.match(/\b(weil|dass|wenn|ob|damit|als|obwohl|nachdem|bevor|während)\b/i);
      if (m && (/,/.test(best))) return 'Las palabras están bien, pero el orden no: detrás de ' + q(m[1].toLowerCase()) + ' el verbo conjugado va al final de su frase.';
      if (/\?$/.test(best) && Z.vforms[b[0]]) return 'Las palabras están bien, pero el orden no: en las preguntas de sí o no, el verbo va en primer lugar.';
      const last = b[b.length - 1];
      if (seps.has(last)) return 'Las palabras están bien, pero el orden no: el prefijo ' + q(B[B.length - 1]) + ' se separa y va al final.';
      if (a[a.length - 1] !== last && Z.vforms[last] && !Z.nouns[last]) return 'Las palabras están bien, pero el orden no: ' + q(B[B.length - 1]) + ' va al final de la frase.';
      if (Z.vforms[b[1]] && a[1] === b[1]) return 'Las palabras están bien, pero el orden no.';
      return 'Las palabras están bien, pero el orden no: en alemán el verbo conjugado ocupa la segunda posición.';
    }
    const ops = align(a, b).ops.filter(o => o[0] !== o[1]);
    const rawU = {}; words(input).forEach(w => rawU[norm(w, lang)] = w);
    const o = ops.find(x => x[0] && x[1]) || ops[0]; if (!o) return '';
    const [x, y, j] = o, X = rawU[x] || x, Y = B[j] || y;
    if (lang === 'de') {
      if (x && y && detRe.test(x) && detRe.test(y)) {
        for (let k = j + 1; k < Math.min(b.length, j + 4); k++) {
          const n = Z.nouns[b[k]];
          if (n) {
            const head = n.isPl ? q(n.pl) + ' es plural' : q(n.sg) + ' es ' + G_ES[n.art] + ' (' + n.art + ' ' + n.sg + ')';
            let c = '';
            const e = y.replace(/^(d|k|m|s)?ein|^ihr|^unser|^d/, '');
            if (!n.isPl && n.art === 'der' && e === 'en') c = ' y aquí es complemento directo o va tras una preposición de acusativo: ' + q(Y);
            else if (e === 'em' || (!n.isPl && n.art === 'die' && e === 'er') || (n.isPl && e === 'en')) c = ' y aquí va en dativo: ' + q(Y);
            else c = ': aquí se dice ' + q(Y);
            return head + c + '.';
          }
        }
        return 'Aquí hace falta ' + q(Y) + ', no ' + q(X) + '.';
      }
      const fx = Z.vforms[x], fy = Z.vforms[y];
      if (x && y && fx && fy) {
        const s = fy.find(f => fx.some(g => g.inf === f.inf));
        if (s) {
          const sj = b.find(w => subj.has(w));
          return s.p < 6 ? 'Es el verbo ' + q(s.inf) + ', pero con ' + q(sj && sj !== 'man' ? sj : persons[s.p]) + ' la forma es ' + q(Y) + '.' : 'Es el verbo ' + q(s.inf) + ', pero aquí la forma es ' + q(Y) + '.';
        }
      }
    }
    if (!x) return 'Te falta ' + q(Y) + '.';
    if (!y) return 'Te sobra ' + q(X) + '.';
    let t = 'Has puesto ' + q(X) + ' y es ' + q(Y) + '.';
    if (lang === 'de' && Z.gloss[x] && Z.gloss[x] !== Z.gloss[y]) t += ' ' + q(X) + ' significa «' + Z.gloss[x] + '».';
    return t;
  }

  /* ---------- carga de contenido ---------- */
  const lines = s => (s || '').split('\n').map(x => x.trim()).filter(Boolean);
  const F = l => l.split('|').map(x => x.trim());
  Z.section = o => { Z.sections.push(Object.assign({ id: 's' + (Z.sections.length + 1) }, o, { units: [] })); };
  Z.unit = o => {
    const u = { n: Z.units.length, id: o.id || 'u' + (Z.units.length + 1), t: o.t, goal: o.goal, cards: o.cards || [], words: [], sents: [], drills: [], dlg: null, sec: Z.sections.length - 1 };
    const add = it => { it.u = u.n; if (Z.items[it.id]) { if (Z.dupes) Z.dupes.push(it.id + ' u' + (u.n + 1)); return it.id; } Z.items[it.id] = it; return it.id; };
    for (const l of lines(o.words)) {
      const [de, pl, es, xde, xes] = F(l), m = de.match(/^(der|die|das) (.+)$/);
      const it = { id: 'w:' + de, k: 'w', de, es, xde, xes, noun: !!m && pl !== '' && pl !== 'pl', pl, art: m && m[1], sg: m && m[2] };
      if (pl === 'pl') it.plOnly = true;
      u.words.push(add(it));
    }
    for (const l of lines(o.sents)) { const [de, es, tip] = F(l); u.sents.push(add({ id: 's:' + expand(de)[0], k: 's', de, es, tip })); }
    for (const l of lines(o.drills)) { // frase con ___ | respuesta | otras | traducción | porqué
      const [de, a, w, es, ex] = F(l);
      u.drills.push(add({ id: 'd:' + de + '=' + a, k: 'd', de, a: a.split('/').map(x => x.trim()), w: w.split('/').map(x => x.trim()), es, why: ex }));
    }
    if (o.dlg) u.dlg = { title: o.dlg.title, lines: lines(o.dlg.lines).map(l => { const [who, de, es] = F(l), g = de.match(/\*([^*]+)\*/); return { who, de: de.replace(/\*/g, ''), gd: de.replace(/\*[^*]+\*/, '___'), es, gap: g && g[1] }; }),
      qs: lines(o.dlg.qs).map(l => { const [q, a, ...w] = F(l); return { q, a, w }; }) };
    Z.units.push(u); Z.sections[u.sec].units.push(u.n);
  };

  /* ---------- verbos ---------- */
  // infinitivo | español | raíz irregular de du/er | auxiliar + participio | unidad   (o formas completas separadas por comas)
  Z.addVerbs = s => {
    for (const l of lines(s)) {
      let [inf, es, irr, perf, un] = F(l), pres, pre = '';
      if (inf.includes('·')) [pre, inf] = inf.split('·');
      if (irr.includes(',')) pres = irr.split(',').map(x => x.trim());
      else {
        const stem = /e(l|r)n$/.test(inf) ? inf.slice(0, -1) : inf.slice(0, -2);
        const ir = irr || stem, dt = /(t|d|chn|ffn|gn|dm|tm)$/;
        const s2 = irr ? (/(s|ß|z|x)$/.test(ir) ? ir + 't' : ir + 'st') : (dt.test(ir) ? ir + 'est' : /(s|ß|z|x)$/.test(ir) ? ir + 't' : ir + 'st');
        const s3 = irr ? (/t$/.test(ir) ? ir : ir + 't') : (dt.test(ir) ? ir + 'et' : ir + 't');
        const s5 = dt.test(stem) ? stem + 'et' : stem + 't';
        pres = [/eln$/.test(inf) ? stem.slice(0, -2) + 'le' : stem + 'e', s2, s3, inf, s5, inf];
      }
      const base = pres;
      if (pre) { pres = pres.map(f => f + ' ' + pre); inf = pre + inf; }
      const v = Z.verbs[inf] = { inf, es, pres, perf, part: perf ? perf.split(' ')[1] : '', aux: perf ? perf.split(' ')[0] : '', uid: 'u' + un, u: +un - 1 };
      base.forEach((f, p) => reg(f, inf, p)); reg(inf, inf, 6); if (v.part) reg(v.part, inf, 7);
    }
  };
  Z.addPast = s => { for (const l of lines(s)) { const [inf, forms, un] = F(l), f = forms.split(',').map(x => x.trim()); if (Z.verbs[inf]) { Z.verbs[inf].past = f; Z.verbs[inf].puid = 'u' + un; } f.forEach((x, p) => reg(x, inf, p)); } };
  function reg(f, inf, p) { const k = nDe(f); (Z.vforms[k] = Z.vforms[k] || []).push({ inf, p, form: f }); }

  /* los id de línea y estación son permanentes: el progreso se guarda con ellos, no con la posición */
  Z.at = id => Z.units.findIndex(u => u.id === id);
  Z.finish = () => {
    for (const v of Object.values(Z.verbs)) { const i = Z.at(v.uid); if (i >= 0) v.u = i; if (v.puid) { const k = Z.at(v.puid); v.pu = k < 0 ? 999 : k; } }
    let h = 7; for (const s of Z.units.map(u => u.id + u.words.length + '.' + u.sents.length + '.' + u.drills.length).join() + Object.keys(Z.items).length) h = (h * 31 + s.charCodeAt(0)) >>> 0; Z.sig = h.toString(36);
    const kn = (s, l) => { for (const v of expand(s)) for (const w of norm(v, l).split(' ')) Z.known[l].add(w); };
    for (const id in Z.items) {
      const it = Z.items[id];
      if (it.k === 'w') {
        kn(it.de, 'de'); it.es.split('/').forEach(e => kn(e, 'es')); kn(it.xde, 'de'); kn(it.xes, 'es');
        const g = it.es.split('/')[0].trim();
        if (it.noun || it.plOnly) {
          const sg = nDe(it.sg);
          Z.nouns[sg] = { art: it.art, sg: it.sg, pl: it.pl, id, isPl: !!it.plOnly }; Z.gloss[sg] = g;
          if (it.pl && it.pl !== '-' && it.pl !== 'pl') { const p = nDe(it.pl); kn(it.pl, 'de'); if (!Z.nouns[p]) { Z.nouns[p] = { art: 'die', sg: it.sg, pl: it.pl, id, isPl: true }; Z.gloss[p] = g + ' (plural)'; } const dp = /[ns]$/.test(p) ? p : p + 'n'; Z.known.de.add(dp); if (!Z.gloss[dp]) Z.gloss[dp] = g + ' (plural)'; }
        } else Z.gloss[nDe(it.de)] = g;
      } else { kn(it.de.replace('___', it.a ? it.a[0] : ''), 'de'); kn(it.es, 'es'); if (it.w) it.w.forEach(x => kn(x, 'de')); }
    }
    for (const f in Z.vforms) { Z.known.de.add(f); if (!Z.gloss[f]) { const v = Z.verbs[Z.vforms[f][0].inf]; Z.gloss[f] = v.es + ' (' + v.inf + ')'; } }
    for (const u of Z.units) if (u.dlg) for (const l of u.dlg.lines) { kn(l.de, 'de'); kn(l.es, 'es'); }
    Object.assign(Z.gloss, Z.extraGloss || {});
    // equivalencias: misma traducción
    Z.byEs = {};
    for (const id in Z.items) { const it = Z.items[id]; if (it.k === 'w') for (const e of esAlts(it)) (Z.byEs[e] = Z.byEs[e] || []).push(id); }
  };
  const esAlts = it => it.es.split('/').flatMap(x => expand(x.trim())).map(x => nEs(x.replace(/\([^)]*\)/g, '')).replace(artEs, ''));
  Z.sameEs = it => { const s = new Set(); for (const e of esAlts(it)) for (const i of Z.byEs[e] || []) s.add(i); return s; };
  Z.deForms = it => { const r = expand(it.de); for (const i of Z.sameEs(it)) if (i !== it.id) r.push(...expand(Z.items[i].de)); return r; };
  Z.esForms = it => { const r = it.es.split('/').flatMap(x => expand(x.trim())); const c = r.map(x => x.replace(/\s*\([^)]*\)/g, '').trim()); return [...new Set([...c, ...r])]; };
  Object.assign(Z, { expand, show, nDe, nEs, norm, words, dist, check, why, align, persons, G_ES, lines, esAlts, seps, isTypo, slip, cifras, v2ok });
  if (typeof module !== 'undefined') module.exports = Z;
})(typeof window !== 'undefined' ? window : globalThis);
