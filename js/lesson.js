/* Zack · construye lecciones, repasos, exámenes y entrenadores.
   Una sesión es una lista de ejercicios en datos puros: se guarda y se retoma tal cual. */
(function (G) {
  'use strict';
  const Z = G.Z, st = Z.store;
  const R = Math.random;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuf(a).slice(0, n), one = a => a[Math.floor(R() * a.length)];
  const uniq = a => [...new Set(a)];
  const I = id => Z.items[id];
  Z.canHear = () => false; // lo decide la interfaz

  const EST = { new: 5, card: 32, mc: 5, art: 4, pairs: 15, tiles: 13, gap: 8, gapt: 11, gapw: 8, lis: 8, dlg: 8, q: 7, conj: 8, case: 8 };
  const est = x => x.k === 'type' ? (I(x.id).k === 'w' ? 9 : 19) : x.k === 'lis' && x.m === 'type' ? 17 : x.k === 'lis' && x.m === 'tiles' ? 14 : x.k === 'lis' && x.m === 'es' ? 10 : x.ty ? 11 : EST[x.k] || 8;
  const total = q => q.reduce((a, x) => a + est(x), 0) * st.S.pace;
  /* ajusta al ritmo de la persona: quita primero lo opcional */
  function fit(q, len) {
    const max = len === 2 ? 112 : 212;
    while (total(q) > max) { let k = -1; q.forEach((x, i) => { if (x.op) k = i; }); if (k < 0) break; q.splice(k, 1); }
    return q;
  }

  /* ---------- opciones ---------- */
  const kind = it => it.noun || it.plOnly ? 'n' : Z.verbs[it.de] ? 'v' : 'x';
  function others(it, n, dir) {
    const same = Z.sameEs(it), forms = new Set([dir === 'es-de' ? Z.nDe(it.de) : Z.nEs(it.es.split('/')[0])]);
    const maxU = Math.max(it.u, 1), out = [];
    const cand = Z.wordIds.filter(i => i !== it.id && I(i).u <= maxU && !same.has(i));
    const score = i => { const o = I(i); return (kind(o) === kind(it) ? 0 : 4) + (o.u === it.u ? 0 : o.u > it.u - 3 ? 1 : 2) + (it.noun && o.art === it.art ? -.3 : 0) + (Math.abs(o.de.length - it.de.length) > 8 ? 1 : 0) + R() * 1.6; };
    const arr = cand.map(i => [score(i), i]).sort((a, b) => a[0] - b[0]);
    for (const [, i] of arr) { const f = dir === 'es-de' ? Z.nDe(I(i).de) : Z.nEs(I(i).es.split('/')[0]); if (forms.has(f)) continue; forms.add(f); out.push(i); if (out.length === n) break; }
    return out;
  }
  const mc = (id, d, n) => ({ k: 'mc', id, d, o: shuf([id, ...others(I(id), n || 3, d)]) });

  const conf = [['der', 'die', 'das', 'den', 'dem'], ['ein', 'eine', 'einen', 'einem', 'einer'], ['kein', 'keine', 'keinen', 'keinem'], ['mein', 'meine', 'meinen', 'meinem', 'meiner'], ['dein', 'deine', 'deinen', 'deinem'],
    ['nicht', 'kein'], ['im', 'in', 'ins'], ['zu', 'zum', 'zur', 'nach'], ['mich', 'mir', 'ich'], ['dich', 'dir', 'du'], ['ihn', 'ihm', 'er'], ['weil', 'denn', 'dass'], ['wenn', 'als', 'ob'], ['bin', 'habe'], ['bist', 'hast'], ['ist', 'hat'], ['sind', 'haben']];
  const confEs = [['el', 'la', 'los', 'las'], ['un', 'una'], ['mi', 'tu', 'su'], ['es', 'está', 'son'], ['tengo', 'tiene', 'tienes'], ['soy', 'eres', 'es'], ['en', 'a', 'de'], ['no', 'nunca']];
  function toks(s, lang) {
    const w = Z.words(s);
    if (w.length) { const f = w[0], n = Z.norm(f, lang);
      const keep = lang === 'de' ? (Z.nouns[n] && !Z.vforms[n] && Z.nouns[n].sg.length > 1) || Z.proper.has(f) || (f === 'Sie' && Z.formal(s)) || f === 'Ihr' && Z.formal(s) : Z.proper.has(f);
      if (!keep) w[0] = f[0].toLowerCase() + f.slice(1); }
    return w;
  }
  Z.formal = s => /\bSie\b/.test(s.slice(1)) || (/^Sie /.test(s) && /\b(Ihnen|Ihr|Ihre|Ihren)\b/.test(s));
  function bank(it, d) {
    const lang = d === 'es-de' ? 'de' : 'es', src = lang === 'de' ? Z.show(it.k === 'w' ? it.xde : it.de) : Z.show(it.k === 'w' ? it.xes : it.es);
    const w = toks(src, lang), have = new Set(w.map(x => Z.norm(x, lang))), extra = [], want = it.u < 4 ? 2 : it.u < 15 ? 3 : 4;
    const add = x => { const n = Z.norm(x, lang); if (x && !have.has(n) && extra.length < want) { have.add(n); extra.push(x); } };
    for (const t of shuf(w)) { const c = (lang === 'de' ? conf : confEs).find(g => g.includes(t)); if (c && extra.length < 2) add(one(c.filter(x => x !== t))); }
    if (lang === 'de') for (const t of shuf(w)) { const f = Z.vforms[Z.nDe(t)]; if (f && extra.length < want - 1 && f[0].p < 6 && !Z.nouns[Z.nDe(t)]) { const v = Z.verbs[f[0].inf], alt = v.pres.map(x => x.split(' ')[0]).filter(x => Z.nDe(x) !== Z.nDe(t)); add(one(alt)); break; } }
    const pool = shuf(Z.units[it.u].words.concat(Z.units[Math.max(0, it.u - 1)].words)).flatMap(i => toks(lang === 'de' ? Z.show(I(i).xde) : Z.show(I(i).xes), lang)).filter(x => x.length > 2);
    while (extra.length < want && pool.length) add(pool.pop());
    return shuf([...w, ...extra]);
  }
  const tiles = (id, d) => ({ k: 'tiles', id, d, b: bank(I(id), d) });
  const type = (id, d) => ({ k: 'type', id, d });
  const lisWord = id => Z.canHear() ? { k: 'lis', id, m: 'mc', o: shuf([id, ...others(I(id), 3, 'es-de')]) } : mc(id, 'de-es');
  const lisSent = (id, typed) => !Z.canHear() ? tiles(id, 'de-es') : typed ? { k: 'lis', id, m: 'type' } : { k: 'lis', id, m: 'tiles', b: bank(I(id), 'es-de') };
  const drill = (id, typed) => { const it = I(id); return typed && it.a[0].length > 1 ? { k: 'gapt', id } : { k: 'gap', id, o: shuf([it.a[0], ...it.w.slice(0, 3)]) }; };
  function gapPos(it) { const w = Z.nDe(it.sg || it.de), a = it.xde.split(' '); return a.findIndex(x => Z.nDe(x) === w); }
  function gapw(id) {
    const it = I(id);
    if (gapPos(it) < 0) return mc(id, 'es-de');
    const f = x => x.sg || x.de;
    return { k: 'gapw', id, o: shuf([id, ...others(it, 8, 'es-de').filter(i => I(i).pl !== 'pl' && !/ /.test(f(I(i)))).slice(0, 3)]) };
  }
  Z.gapPos = gapPos;
  const pairs = ids => ({ k: 'pairs', ids: shuf(ids), r: shuf(ids) });
  function pairUp(ids, n, u) { // completa hasta n sin traducciones repetidas
    const out = [], seen = new Set();
    const pool = [...ids, ...shuf(Z.wordIds.filter(i => st.S.srs[i] && I(i).u <= u)), ...Z.units[u].words];
    for (const i of pool) { const e = Z.nEs(I(i).es.split('/')[0]); if (seen.has(e) || out.includes(i) || I(i).de.length > 22 || I(i).es.split('/')[0].length > 24) continue; if (out.some(o => Z.sameEs(I(o)).has(i))) continue; seen.add(e); out.push(i); if (out.length === n) break; }
    return out;
  }

  /* ---------- lecciones ---------- */
  function chunk(u, p) { const w = Z.units[u].words, a = Math.round(w.length * p / 6), b = Math.round(w.length * (p + 1) / 6); return w.slice(a, b); }
  const opt = x => Object.assign(x, { op: 1 });
  const dr = (u, k) => { const d = Z.units[u].drills; return d[k % d.length]; };
  Z.lessonNames = ['Palabras y gramática', 'Más palabras', 'Palabras y práctica', 'Frases', 'Diálogo'];

  function wordPart(u, l, part) {
    const p = l * 2 + part - 1, w = chunk(u, p), q = [], U = Z.units[u];
    if (part === 1) { if (l === 0 && U.cards[0]) q.push({ k: 'card', u, c: 0 }); if (l === 2 && U.cards[1]) q.push({ k: 'card', u, c: 1 }); }
    const nn = w.map(id => ({ k: 'new', id })), n = w.length, noun = w.filter(i => I(i).noun);
    q.push(...nn.slice(0, 2), mc(w[0], 'de-es'), mc(w[1], 'es-de'));
    q.push(...nn.slice(2), Z.canHear() ? lisWord(w[2 % n]) : mc(w[2 % n], 'de-es'));
    if (n > 3) q.push(mc(w[3], 'es-de'));
    if (noun.length) q.push({ k: 'art', id: one(noun) });
    q.push(pairs(pairUp(w, 5, u)));
    q.push(drill(dr(u, p), false));
    q.push(opt(gapw(w[(1 + part) % n])));
    q.push(tiles(w[part === 1 ? 0 : 1], u < 3 && part === 1 ? 'de-es' : 'es-de'));
    q.push(type(w[n > 3 ? 3 : 0], u < 2 && l === 0 && part === 1 ? 'de-es' : 'es-de'));
    if (u > 8) q.push(opt(type(w[2 % n], 'es-de')), opt(type(w[0], 'es-de')));
    return q;
  }
  function sentPart(u, part) {
    const U = Z.units[u], h = Math.ceil(U.sents.length / 2), s = part === 1 ? U.sents.slice(0, h) : U.sents.slice(h), q = [];
    const a = u < 5 ? ['T', 'E', 'T', 'L', 'D', 'P'] : u < 20 ? ['T', 'P', 'T', 'L', 'D', 'P'] : ['P', 'T', 'P', 'L', 'P', 'D'];
    const f = { T: i => tiles(i, 'es-de'), E: i => tiles(i, 'de-es'), P: i => type(i, 'es-de'), D: i => type(i, 'de-es'), L: i => lisSent(i, u >= 5) };
    q.push(drill(dr(u, 6 + (part - 1) * 2), u > 4));
    s.forEach((id, i) => { const x = f[a[i % 6]](id); q.push(i > 4 ? opt(x) : x); if (i === 2) q.push(drill(dr(u, 7 + (part - 1) * 2), u > 4)); });
    return q;
  }
  function dlgPart(u, part) {
    const U = Z.units[u], D = U.dlg, q = [];
    if (part === 1) {
      const gaps = D.lines.map(x => x.gap);
      let from = 0;
      D.lines.forEach((x, i) => {
        if (!x.gap) return;
        const pool = uniq([...gaps.filter(g => g && g !== x.gap), ...shuf(U.words.map(w => I(w).sg || I(w).de))]).filter(g => Z.nDe(g) !== Z.nDe(x.gap) && !/ /.test(g));
        const same = pool.filter(g => /^[A-ZÄÖÜ]/.test(g) === /^[A-ZÄÖÜ]/.test(x.gap));
        q.push({ k: 'dlg', u, a: from, i, o: shuf([x.gap, ...uniq([...same, ...pool]).slice(0, 2)]) }); from = i + 1;
      });
      if (from < D.lines.length) q.push({ k: 'dlg', u, a: from, i: D.lines.length - 1, o: null });
      D.qs.forEach((x, i) => q.push({ k: 'q', u, i, o: shuf([x.a, ...x.w]) }));
      const w = pick(U.words, 3); q.push(mc(w[0], 'es-de'), type(w[1], 'es-de'), opt(drill(dr(u, 2), u > 3)));
    } else {
      const w = shuf(U.words.filter(i => st.level(i) < 2)), s = shuf(U.sents);
      q.push(pairs(pairUp(w, 5, u)), drill(dr(u, 3), u > 2), type(w[0] || U.words[0], 'es-de'), tiles(s[0], 'es-de'), drill(dr(u, 5), u > 2), lisSent(s[1], u > 8),
        type(w[1] || U.words[1], 'es-de'), type(s[2], u < 4 ? 'de-es' : 'es-de'), opt(tiles(w[2] || U.words[2], 'es-de')), opt(drill(dr(u, 9), true)));
    }
    return q;
  }
  const part = (u, l, p) => l < 3 ? wordPart(u, l, p) : l === 3 ? sentPart(u, p) : dlgPart(u, p);
  function lesson(u, l, len, rev) {
    const have = st.P(u)[l]; let parts;
    if (have === 3) parts = len === 2 ? [one([1, 2])] : [1, 2];
    else { const miss = [1, 2].filter(p => !(have & p)); parts = len === 2 ? [miss[0]] : miss; }
    let q = parts.flatMap(p => part(u, l, p));
    if (have === 3 && !st.skipped(u)) q = q.filter(x => x.k !== 'new' && x.k !== 'card');
    const r = reviewEx(rev !== undefined ? rev : 0);
    if (len === 5 && parts.length === 1) { // segunda mitad: el resto del tiempo es repaso
      const extra = reviewEx(5, r.map(x => x.id)), prev = part(u, l, 3 - parts[0]).filter(x => !['new', 'card', 'dlg', 'q'].includes(x.k)).slice(-5);
      q.push(...[...extra, ...(have ? prev : [])].slice(0, 8).map(opt));
    }
    if (r.length) { const c = q.findIndex(x => x.k !== 'card'); // con repasos, la lección se aligera un poco
      if (len === 2) { let k = r.length - 1; for (let i = q.length - 1; i >= 0 && k > 0; i--) if (!['new', 'card', 'dlg', 'q'].includes(q[i].k) && i % 2) { q[i].op = 1; k--; } }
      q = [...r, ...q]; void c; }
    return { type: 'lesson', len, u, l, parts, title: Z.units[u].t, sub: Z.lessonNames[l], q: fit(q, len) };
  }

  /* ---------- repasos ---------- */
  function revEx(id) {
    const it = I(id), lv = st.level(id), hard = lv + (R() < .3 ? 1 : 0);
    if (it.k === 'w') {
      if (hard <= 0) return mc(id, 'de-es');
      if (hard === 1) return it.noun && R() < .35 ? { k: 'art', id } : R() < .5 ? mc(id, 'es-de') : lisWord(id);
      if (hard === 2) return R() < .5 ? gapw(id) : type(id, 'es-de');
      if (hard === 3) return R() < .6 ? type(id, 'es-de') : tiles(id, 'es-de');
      return R() < .45 ? type(id, 'es-de') : { k: 'type', id, d: 'es-de', x: 1 };
    }
    if (it.k === 's') return hard <= 1 ? tiles(id, 'es-de') : hard === 2 ? (R() < .5 ? lisSent(id, true) : type(id, 'de-es')) : type(id, 'es-de');
    return drill(id, hard > 1);
  }
  function reviewEx(n, not) { return st.due().filter(i => !(not || []).includes(i)).slice(0, n).map(id => Object.assign(revEx(id), { rv: 1 })); }
  function review(len) {
    const max = len === 2 ? 10 : 22, ids = st.due().slice(0, max);
    let q = shuf(ids).map((id, i) => Object.assign(revEx(id), { rv: 1 }, i >= (len === 2 ? 6 : 12) ? { op: 1 } : {}));
    if (q.length < (len === 2 ? 8 : 16)) { // si hay poco pendiente, completa con lo más flojo
      const t = Z.todayN(), more = Object.keys(st.S.srs).filter(i => I(i) && !ids.includes(i)).sort((a, b) => st.S.srs[a][0] - st.S.srs[b][0] || (st.S.srs[b][4] - st.S.srs[a][4])); void t;
      q.push(...pick(more.slice(0, 40), max - q.length).map(id => opt(revEx(id))));
    }
    return { type: 'review', len, title: 'Repaso', sub: '', q: fit(q, len) };
  }
  const tocaRepaso = (c, n) => !c || (n > 24 && (st.S.rev || 0) < (n > 80 ? 2 : 1)) || (c.test !== undefined && n >= 8 && !st.S.rev);
  function quick(len) {
    const due = st.due(), c = st.current();
    // con muchos pendientes, uno o dos repasos por cada lección: nunca solo repasos, o el curso no avanzaría
    if (tocaRepaso(c, due.length)) return Object.keys(st.S.srs).length ? Object.assign(review(len), { sub: 'Hoy tocan repasos' }) : lesson(0, 0, len);
    if (c.test !== undefined) return due.length >= 8 && !st.S.rev ? review(len) : test(c.test);
    return lesson(c.u, c.l, len, Math.min(due.length, len === 2 ? 3 : 5));
  }
  function mistakes(len) {
    const ids = Object.keys(st.S.err).filter(i => I(i)).sort((a, b) => st.S.err[b].n - st.S.err[a].n).slice(0, len === 2 ? 10 : 22);
    const q = shuf(ids).map((id, i) => Object.assign(I(id).k === 'w' ? (i % 2 ? type(id, 'es-de') : gapw(id)) : I(id).k === 's' ? (i % 3 ? tiles(id, 'es-de') : type(id, 'es-de')) : drill(id, i % 2), i > 7 ? { op: 1 } : {}));
    return { type: 'err', len, title: 'Mis errores', q: fit(q, len) };
  }

  /* ---------- examen de sección: 15 preguntas, 5 minutos ---------- */
  function test(s, skip) {
    const us = Z.sections[s].units, W = us.flatMap(u => Z.units[u].words), S = us.flatMap(u => Z.units[u].sents), q = [];
    const per = us.map(u => pick(Z.units[u].words, 2)), noun = pick(W.filter(i => I(i).noun), 2);
    per.forEach((w, i) => q.push(i % 2 ? mc(w[0], 'es-de') : mc(w[0], 'de-es')));
    noun.slice(0, 1).forEach(id => q.push({ k: 'art', id }));
    us.forEach((u, i) => { if (Z.units[u].drills.length) q.push(drill(one(Z.units[u].drills), i % 2)); });
    const ss = pick(S, 4); q.push(tiles(ss[0], 'es-de'), type(ss[1], 'es-de'), type(ss[2], 'de-es'), type(one(per[per.length - 1]), 'es-de'));
    return { type: 'test', len: 5, s, skip: !!skip, title: 'Control ' + Z.sections[s].line, sub: Z.sections[s].t, q: q.slice(0, 15) };
  }

  /* ---------- prueba de nivel: bloques de 3 preguntas que suben o bajan de estación ---------- */
  function levelBlock(u) {
    const U = Z.units[u], w = pick(U.words.filter(i => I(i).de.length < 18), 6), n = w.find(i => I(i).noun) || w[0], v = w.find(i => i !== n);
    return [mc(v, 'es-de'), drill(one(U.drills.filter(d => I(d).de.length < 60)), u > 2 && R() < .4), u % 2 ? type(n, 'es-de') : tiles(one(U.sents), 'es-de')].map(x => Object.assign(x, { lu: u }));
  }
  function level() { const u = Math.min(2, Z.units.length - 1); return { type: 'level', len: 5, title: 'Prueba de nivel', sub: '', lv: { lo: -1, hi: Z.units.length, u, ok: 0 }, q: levelBlock(u) }; }
  function levelNext(s, ok) { // se llama tras cada respuesta; añade otro bloque o deja que termine
    const L = s.lv; if (ok) L.ok++;
    if (s.i + 1 < s.q.length) return;
    if (L.ok >= 2) L.lo = L.u; else L.hi = L.u;
    L.ok = 0;
    if (L.hi - L.lo <= 1 || s.q.length >= 21) return;
    const up = L.lo + (L.lo < 5 ? 3 : 4); L.u = L.hi === Z.units.length && up < L.hi ? up : Math.floor((L.lo + L.hi) / 2);
    s.q.push(...levelBlock(L.u));
  }

  /* ---------- entrenadores ---------- */
  const reach = () => { let m = Math.max(st.front(), 0); const c = st.current(); if (c && c.u > m) m = c.u; return m; };
  Z.reach = reach;
  const wt = k => 1 + 2.5 * (st.S.tr[k] || 0); // más peso a lo que falla
  function weighted(list, key, n) { const a = list.map(x => [Math.pow(R(), 1 / wt(key(x))), x]).sort((x, y) => y[0] - x[0]); return a.slice(0, n).map(x => x[1]); }
  const TR = { 2: 12, 5: 28 };
  function trArt(len) {
    const m = reach(), ids = Z.wordIds.filter(i => I(i).noun && !I(i).plOnly && I(i).u <= m && (st.S.srs[i] || I(i).u < m));
    const pool = ids.length >= 12 ? ids : Z.wordIds.filter(i => I(i).noun && !I(i).plOnly).slice(0, 30);
    return { type: 'art', len, title: 'Género', q: fit(weighted(pool, i => 'a:' + i, len === 2 ? 16 : 40).map((id, i) => Object.assign({ k: 'art', id }, i > 9 ? { op: 1 } : {})), len) };
  }
  /* orden de la frase: solo frases de estaciones ya vistas, con más peso a lo que falla */
  const vistas = () => { const m = reach(); const a = Z.units.slice(0, m + 1).flatMap(u => u.sents.map(i => [i, u.n])).filter(([i, n]) => st.S.srs[i] || n < m); return (a.length >= 14 ? a : Z.units.slice(0, 3).flatMap(u => u.sents.map(i => [i, u.n]))).slice(-240).map(x => x[0]); };
  function trOrden(len) {
    const ids = vistas().filter(i => { const n = Z.words(Z.show(I(i).de)).length; return n >= 4 && n <= 11; });
    return { type: 'orden', len, title: 'Orden', q: fit(weighted(ids, i => 'o:' + i, len === 2 ? 9 : 18).map((id, i) => Object.assign(tiles(id, 'es-de'), i > 6 ? { op: 1 } : {})), len) };
  }
  /* oído: entender una frase sin leerla, distinguir palabras y reconstruir lo que suena */
  function lisEs(id) {
    const it = I(id), e = Z.show(it.es), L = e.length, pool = vistas().filter(i => i !== id && Z.show(I(i).es) !== e), w = new Set(Z.nDe(Z.show(it.de)).split(' '));
    const near = pool.map(i => [Z.nDe(Z.show(I(i).de)).split(' ').filter(x => w.has(x)).length * 1.5 - Math.abs(Z.show(I(i).es).length - L) / 14 + R(), i]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(x => x[1]);
    return { k: 'lis', id, m: 'es', o: shuf([id, ...near]) };
  }
  function trOido(len) {
    const S = weighted(vistas().filter(i => Z.show(I(i).de).length < 60), i => 'l:' + i, len === 2 ? 8 : 18), m = reach();
    const W = shuf(Z.wordIds.filter(i => I(i).u <= Math.max(m, 2) && I(i).de.length < 20)).slice(0, 8);
    return { type: 'oido', len, title: 'Oído', q: fit(S.map((id, i) => Object.assign(i % 4 === 2 ? lisWord(W[i % W.length]) : i % 4 === 3 ? lisSent(id) : lisEs(id), i > 5 ? { op: 1 } : {})), len) };
  }
  function trConj(len, mode) {
    const m = Math.max(reach(), 3), vs = Object.values(Z.verbs), all = [];
    const tm = mode || 'mix';
    for (const v of vs) {
      if (v.u <= m && (tm === 'mix' || tm === 'pres')) v.pres.forEach((f, p) => all.push({ v: v.inf, t: 'pres', p }));
      if (v.part && v.u <= Math.max(m, tm === 'perf' ? 999 : 0) && (tm === 'perf' || (tm === 'mix' && m >= Z.at('u26')))) all.push({ v: v.inf, t: 'perf', p: 7 }, { v: v.inf, t: 'perf', p: 7 });
      if (v.past && (tm === 'past' || (tm === 'mix' && m >= v.pu))) v.past.forEach((f, p) => all.push({ v: v.inf, t: 'past', p }));
    }
    const seen = {}, q = [];
    for (const x of weighted(all, x => 'v:' + x.v + ':' + x.t + ':' + x.p, all.length)) { if ((seen[x.v] = (seen[x.v] || 0) + 1) > 2) continue; q.push(conjEx(x, q.length)); if (q.length >= TR[len]) break; }
    return { type: 'conj', len, title: 'Conjugación', q: fit(q, len) };
  }
  Z.conjAns = x => { const v = Z.verbs[x.v]; return x.t === 'pres' ? v.pres[x.p] : x.t === 'past' ? v.past[x.p] : v.perf; };
  function conjEx(x, i) {
    const v = Z.verbs[x.v], a = Z.conjAns(x), ty = i % 2 === 1 || (st.S.tr['v:' + x.v + ':' + x.t + ':' + x.p] === 0);
    let o = null;
    if (!ty) {
      let alt;
      if (x.t === 'perf') { const st0 = v.part.replace(/(en|t)$/, ''); alt = uniq([(v.aux === 'hat' ? 'ist ' : 'hat ') + v.part, v.aux + ' ' + st0 + (/t$/.test(v.part) ? 'en' : 't'), v.aux + ' ' + v.inf, (v.aux === 'hat' ? 'ist ' : 'hat ') + v.inf]); }
      else { const f = x.t === 'pres' ? v.pres : v.past; alt = uniq(f); if (alt.length < 4) { const s = v.inf.replace(/e?n$/, ''); alt = uniq([...alt, s + 'e', s + 'st', s + 't', s + 'en']); } }
      o = shuf([a, ...pick(alt.filter(y => y !== a), 3)]);
    }
    return Object.assign({ k: 'conj' }, x, ty ? { ty: 1 } : { o }, i > 8 ? { op: 1 } : {});
  }

  /* casos: frases que funcionan con cualquier sustantivo */
  const DEF = { n: { der: 'der', die: 'die', das: 'das', p: 'die' }, a: { der: 'den', die: 'die', das: 'das', p: 'die' }, d: { der: 'dem', die: 'der', das: 'dem', p: 'den' } };
  const INE = { n: { der: '', die: 'e', das: '', p: 'e' }, a: { der: 'en', die: 'e', das: '', p: 'e' }, d: { der: 'em', die: 'er', das: 'em', p: 'en' } };
  const ADJD = { n: { der: 'e', die: 'e', das: 'e', p: 'en' }, a: { der: 'en', die: 'e', das: 'e', p: 'en' }, d: { der: 'en', die: 'en', das: 'en', p: 'en' } };
  const ADJI = { n: { der: 'er', die: 'e', das: 'es', p: 'en' }, a: { der: 'en', die: 'e', das: 'es', p: 'en' }, d: { der: 'en', die: 'en', das: 'en', p: 'en' } };
  const TPL = [['n', 'Wo ist @?', '¿Dónde está @?', 'es el sujeto de la frase', 'Wo sind @?', '¿Dónde están @?'], ['n', 'Das ist @.', 'Eso es @.', 'con «sein» no hay complemento directo: va nominativo'],
    ['a', 'Das ist für @.', 'Eso es para @.', '«für» siempre pide acusativo', 'Das ist für @.', 'Eso es para @.'], ['a', 'Ich suche @.', 'Busco @.', 'es el complemento directo de «suchen»: acusativo', 'Ich suche @.', 'Busco @.'], ['a', 'Ich brauche @.', 'Necesito @.', 'es el complemento directo de «brauchen»: acusativo', 'Ich brauche @.', 'Necesito @.'],
    ['a', 'Hier siehst du @.', 'Aquí ves @.', 'es el complemento directo de «sehen»: acusativo'],
    ['d', 'Was machst du mit @?', '¿Qué haces con @?', '«mit» siempre pide dativo', 'Was machst du mit @?', '¿Qué haces con @?'], ['d', 'Ich träume von @.', 'Sueño con @.', '«von» siempre pide dativo', 'Ich träume von @.', 'Sueño con @.']];
  const ADJ = [['neu', 'nuevo', 'nueva'], ['alt', 'viejo', 'vieja'], ['klein', 'pequeño', 'pequeña'], ['schön', 'bonito', 'bonita'], ['gut', 'bueno', 'buena']];
  const CN = { n: 'nominativo', a: 'acusativo', d: 'dativo' };
  function caseEx(i, cs, adj, m) {
    const t = one(TPL.filter(x => cs.includes(x[0]))), c = t[0];
    const ns = Z.caseNouns.filter(id => I(id).u <= m && !(I(id).per && /suche|brauche|siehst/.test(t[1])));
    let it = weighted(ns, id => 'c:' + c + ':' + I(id).art, 1).map(I)[0];
    const es0 = it.es.split('/')[0].trim(), fem = /^la /.test(es0), nEs = es0.replace(/^(el|la) /, '');
    let pl = !adj && t[4] && R() < .22 && /[aeiou]$/.test(nEs) && it.pl !== '-' && it.pl !== '';
    const g = pl ? 'p' : it.art, noun = pl ? (c === 'd' && !/[ns]$/.test(it.pl) ? it.pl + 'n' : it.pl) : it.sg;
    const det = pl ? one(['def', 'mein']) : it.pl === '-' ? one(['def', 'mein']) : one(['def', 'def', 'ein', 'mein', 'kein'].filter(x => !(x === 'kein' && t[2].startsWith('¿'))));
    const stem = { ein: 'ein', kein: 'kein', mein: 'mein' }[det];
    const D = det === 'def' ? DEF[c][g] : stem + INE[c][g];
    let nes = pl ? (det === 'def' ? (fem ? 'las ' : 'los ') : 'mis ') + nEs + 's' : (det === 'def' ? (fem ? 'la ' : 'el ') : det === 'ein' ? (fem ? 'una ' : 'un ') : det === 'mein' ? 'mi ' : (fem ? 'ninguna ' : 'ningún ')) + nEs;
    let ans, o, de, why;
    const G = { der: 'masculino', die: 'femenino', das: 'neutro' }[it.art];
    if (adj) {
      const A = one(ADJ), T = det === 'def' ? ADJD : ADJI; ans = A[0] + T[c][g];
      nes = nes + ' ' + (fem ? A[2] : A[1]);
      o = shuf([ans, ...pick(['e', 'en', 'er', 'es', 'em'].map(x => A[0] + x).filter(x => x !== ans), 3)]);
      de = t[1].replace('@', D + ' ___ ' + noun);
      why = '«' + it.sg + '» es ' + G + ' y aquí va en ' + CN[c] + '. ' + (det === 'def' ? 'Tras der/die/das la terminación es -e o -en' : (INE[c][g] === '' ? 'Como «' + D + '» no marca el género, lo marca el adjetivo' : 'Tras «' + D + '»')) + ': ' + D + ' ' + ans + ' ' + noun + '.';
    } else {
      ans = D; const pool = uniq(det === 'def' ? ['der', 'die', 'das', 'den', 'dem'] : ['', 'e', 'en', 'em', 'er'].map(x => stem + x)).filter(x => x !== ans);
      o = shuf([ans, ...pick(pool, 3)]);
      de = (pl ? t[4] : t[1]).replace('@', '___ ' + noun);
      why = '«' + it.sg + '» es ' + G + (pl ? ', pero aquí está en plural,' : '') + ' y ' + t[3] + '. ' + (det === 'def' && !pl && it.art !== D ? it.art + ' → ' + D : 'Forma correcta') + ': ' + D + ' ' + noun + '.';
    }
    let es = (pl ? t[5] : t[2]).replace('@', nes);
    if (det === 'kein') es = 'No: ' + es.replace(/^./, x => x.toLowerCase()), es = es.replace(/^No: (es[oa]) es/, '$1 no es').replace(/^No: /, 'No ').replace(/^eso/, 'Eso').replace(/^No aquí ves/, 'Aquí no ves');
    return Object.assign({ k: 'case', de, a: ans, es, why, key: 'c:' + c + ':' + it.art, c, id0: it.id }, i % 3 === 2 && !adj ? { ty: 1 } : { o }, i > 8 ? { op: 1 } : {});
  }
  function trCase(len, mode) {
    const m = Math.max(reach(), 8); let cs = ['n', 'a', 'd'], adj = 0;
    if (mode === 'akk') cs = ['n', 'a']; else if (mode === 'dat') cs = ['a', 'd']; else if (mode === 'adj') adj = 1; else { cs = m >= Z.at('u21') ? ['n', 'a', 'd'] : ['n', 'a']; adj = m >= Z.at('u36') && Z.at('u36') > 0 ? .4 : 0; }
    const q = [], seen = new Set(); let k = 0;
    while (q.length < TR[len] && k++ < 300) { const x = caseEx(q.length, cs, R() < adj, m); if (seen.has(x.de)) continue; seen.add(x.de); q.push(x); }
    return { type: 'case', len, title: 'Casos y terminaciones', q: fit(q, len) };
  }

  Z.validEx = x => x && x.k && (x.id === undefined || !!I(x.id)) && (!x.o || x.k === 'gap' || x.k === 'dlg' || x.k === 'q' || x.k === 'conj' || x.k === 'case' || x.o.every(i => I(i))) && (!x.ids || x.ids.every(i => I(i))) && (x.u === undefined || !!Z.units[x.u]) && (!x.v || !!Z.verbs[x.v]);
  /* si no se puede escuchar: cambia el ejercicio por otro equivalente */
  Z.mute = x => x.k !== 'lis' ? x : Object.assign(x.m === 'mc' ? mc(x.id, 'de-es') : tiles(x.id, 'de-es'), x.rv ? { rv: 1 } : {}, x.op ? { op: 1 } : {}, x.rep ? { rep: x.rep } : {});
  /* personas y animales: en español piden «a» como complemento directo y no encajan en «busco…, necesito…» */
  const person = /(vater|mutter|eltern|bruder|schwester|sohn|tochter|kind|baby|mädchen|junge|frau|mann|oma|opa|tante|onkel|cousin|cousine|freund|freundin|gast|chef|koch|arzt|hund|katze|tier|vogel|fisch|pferd|maus|lehrer|schüler|nachbar|student|kellner|verkäufer|fahrer|partner|besitzer|besucher|sportler|künstler|musiker|politiker|zuschauer|leser|einwohner|vermieter|mieter|präsident|typ|person|mensch|gruppe|klasse|mannschaft|familie|publikum|polizei|polizist|kunde|kollege|bewerber|mitarbeiter|arbeiter|handwerker|ingenieur|autor|direktor|trainer|spieler|forscher|bäcker|friseur|bürger|erwachsene)$/i;
  const isPer = it => (person.test(it.sg) && it.sg !== "Sekunde") || (/in$/.test(it.sg) && /a$/.test(it.es.split('/')[0].trim()) && !/^(Medizin|Benzin|Bein)$/.test(it.sg));
  const weak = /^(Student|Kollege|Junge|Herr|Name|Nachbar|Polizist|Tourist|Mensch|Kunde|Patient|Neffe|Bär|Held|Prinz|Journalist|Herz|Präsident|Nachbar|Student|Affe|Löwe|Elefant|Gedanke|Zeuge|Experte|Fotograf|Pilot|Soldat|Christ|Glaube|Buchstabe|Wille)$/;
  Z.ready = () => {
    Z.finish(); for (const i in Z.items) { const it = Z.items[i]; if (it.sg) it.per = isPer(it); } Z.wordIds = Z.units.flatMap(u => u.words);
    Z.caseNouns = Z.wordIds.filter(i => { const it = I(i), e = it.es.split('/')[0]; return it.noun && !it.plOnly && !weak.test(it.sg) && /^(el|la) [a-záéíóúñü]+$/.test(e.trim()) && !/^el (agua|aula|hambre|arte|alma)/.test(e) && !/(tag|abend|morgen|nacht|woche|monat|jahr|uhr|minute|stunde|januar|zeit|hunger|durst|angst|glueck|wetter|sommer|winter|herbst|fruehling|sonntag|spaß|hilfe|lust|recht|geburtstag|norden|sueden|osten|westen)$/i.test(Z.nDe(it.sg)); });
  };
  Object.assign(Z, { make: { lesson, review, quick, mistakes, test, level, levelNext, trArt, trConj, trCase, trOrden, trOido, lisEs, tocaRepaso, est, total, part }, shuf, pick, one });
  if (typeof module !== 'undefined') module.exports = Z;
})(typeof window !== 'undefined' ? window : globalThis);
