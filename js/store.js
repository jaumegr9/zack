/* Zack · progreso, repaso espaciado, racha y copias de seguridad */
(function (G) {
  'use strict';
  const Z = G.Z, KEY = 'zack.progreso', SKEY = 'zack.sesion';
  const pad = n => String(n).padStart(2, '0');
  const now = () => new Date();
  const dayStr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const dayNum = s => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
  const today = () => dayStr(now()), todayN = () => dayNum(today());
  const numToStr = n => { const d = new Date(n * 864e5); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); };

  const blank = () => ({ v: 2, app: 'zack', created: today(), xp: 0, best: 0, streak: 0, last: '', days: {}, srs: {}, prog: {}, skip: {}, tests: {}, err: {}, acc: {}, tr: {}, pace: 1, saved: 0, bk: '',
    set: { len: 2, goal: 20, rate: 1, voice: '', audio: true, sound: true, theme: 'auto', mute: 0 } });
  let S = blank();

  function migrate(o) { // las versiones nuevas solo añaden campos; nunca se borra nada
    const b = blank();
    if (!o || typeof o !== 'object' || o.app !== 'zack') return null;
    const r = Object.assign({}, b, o), from = o.v || 1; r.v = b.v; r.set = Object.assign({}, b.set, o.set || {});
    for (const k of ['days', 'srs', 'prog', 'skip', 'tests', 'err', 'acc', 'tr']) if (!r[k] || typeof r[k] !== 'object') r[k] = {};
    for (const [a, z] of Object.entries(Z.renamed || {})) for (const k of ['srs', 'err', 'acc']) if (r[k][a] !== undefined && r[k][z] === undefined) { r[k][z] = r[k][a]; delete r[k][a]; }
    if (from < 2) { // v1 numeraba las estaciones por posición; desde v2 se usan sus id permanentes
      const re = (x, p) => Object.fromEntries(Object.entries(x).filter(([k]) => /^\d+$/.test(k)).map(([k, v]) => [p + k, v]));
      r.prog = re(r.prog, 'u'); r.skip = re(r.skip, 'u'); r.tests = re(r.tests, 's');
    }
    return r;
  }
  /* doble copia: localStorage + IndexedDB */
  let db = null;
  function idb() {
    return new Promise(res => {
      if (db) return res(db);
      try { const q = indexedDB.open('zack', 1); q.onupgradeneeded = () => q.result.createObjectStore('kv'); q.onsuccess = () => res(db = q.result); q.onerror = () => res(null); } catch (e) { res(null); }
    });
  }
  let tmr = 0;
  function save() {
    S.saved = Date.now();
    let ok = true;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { ok = false; }
    clearTimeout(tmr); tmr = setTimeout(flush, 400);
    return ok;
  }
  async function flush() { const d = await idb(); if (!d) return; try { d.transaction('kv', 'readwrite').objectStore('kv').put(JSON.stringify(S), KEY); } catch (e) { /* sin copia secundaria */ } }
  async function load() {
    let a = null, b = null;
    try { const raw = localStorage.getItem(KEY); if (raw) { a = migrate(JSON.parse(raw)); if (!a) localStorage.setItem(KEY + '.dañado', raw); } } catch (e) { try { localStorage.setItem(KEY + '.dañado', localStorage.getItem(KEY)); } catch (x) { /* nada */ } }
    const d = await Promise.race([idb(), new Promise(r => setTimeout(() => r(null), 1500))]);
    if (d) b = await new Promise(r => { try { const q = d.transaction('kv').objectStore('kv').get(KEY); q.onsuccess = () => { try { r(migrate(JSON.parse(q.result))); } catch (e) { r(null); } }; q.onerror = () => r(null); } catch (e) { r(null); } });
    S = a && b ? (b.saved > a.saved ? b : a) : (a || b || blank());
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* opcional */ }
    return S;
  }

  /* ---------- repaso espaciado: [intervalo, facilidad, día en que toca, aciertos, fallos] ---------- */
  function grade(id, ok, soft, force) {
    const t = todayN(); let c = S.srs[id];
    if (!c) c = S.srs[id] = [0, 2.3, t, 0, 0];
    if (!ok) {
      c[4]++; c[1] = Math.max(1.5, c[1] - 0.15); if (c[0] > 3) c[5] = c[0]; c[0] = 0; c[2] = t; // c[5]: intervalo que tenía antes de olvidarlo
      const e = S.err[id] = S.err[id] || { n: 0, ok: 0 }; e.n++; e.ok = 0; e.t = t;
    } else {
      const e = S.err[id];
      if (e && (force || c[2] <= t)) { e.ok++; if (e.ok >= 2) delete S.err[id]; }
      if (c[2] > t) return; // adelantado: no cuenta como repaso
      c[3]++;
      const i = c[0];
      const first = c[3] === 1 && !c[4], w = !!(Z.items[id] && Z.items[id].k === 'w');
      if (i === 0) c[0] = c[5] ? 1 : first ? (w ? 2 : 14) : 1; // una frase bien hecha a la primera no necesita volver pronto: sus palabras ya se repasan solas
      else if (c[5]) { c[0] = Math.max(3, Math.round(c[5] * .4)); c.length = 5; } // olvidada y recuperada: vuelve a parte de su intervalo
      else c[0] = i < 3 ? 5 : Math.min(240, Math.max(i + 2, Math.round(i * (soft ? 1.5 : c[1]))));
      if (!soft) c[1] = Math.min(2.8, c[1] + 0.03);
      const fz = c[0] >= 7 ? Math.round((Math.random() - 0.5) * c[0] * 0.2) : 0; // reparte los repasos
      c[2] = t + c[0] + fz;
    }
  }
  const level = id => { const c = S.srs[id]; if (!c) return -1; const i = c[0]; return i < 1 ? 0 : i < 3 ? 1 : i < 7 ? 2 : i < 16 ? 3 : 4; };
  function due() {
    const t = todayN(), r = [];
    for (const id in S.srs) if (Z.items[id] && S.srs[id][2] <= t) r.push(id);
    return r.sort((a, b) => (S.srs[a][0] - S.srs[b][0]) || (S.srs[a][2] - S.srs[b][2]) || (a < b ? -1 : 1));
  }

  /* ---------- racha y objetivo ---------- */
  function streakNow() { // la racha sigue viva hasta que acaba el día siguiente
    if (!S.last) return 0;
    return todayN() - dayNum(S.last) <= 1 ? S.streak : 0;
  }
  const doneToday = () => S.last === today() || (S.last && dayNum(S.last) > todayN());
  function addSession(xp, secs, ok, bad, type) {
    const t = today(), d = S.days[t] = S.days[t] || { x: 0, n: 0, s: 0, c: 0, w: 0 };
    const before = d.x;
    d.x += xp; d.n++; d.s += Math.round(secs); d.c += ok; d.w += bad; S.xp += xp;
    let up = false;
    const gap = S.last ? dayNum(t) - dayNum(S.last) : 99;
    if (gap > 0) { S.streak = gap === 1 ? S.streak + 1 : 1; S.last = t; up = true; }
    S.best = Math.max(S.best, S.streak);
    if (type === 'review') S.rev = (S.rev || 0) + 1; else if (type === 'lesson' || type === 'test') S.rev = 0; // para alternar repaso y materia nueva
    return { up, goal: before < S.set.goal && d.x >= S.set.goal };
  }

  /* ---------- camino ---------- */
  const LES = 5;
  const uid = u => Z.units[u].id, sid = s => Z.sections[s].id;
  const P = u => S.prog[uid(u)] || [0, 0, 0, 0, 0];
  const lessonDone = (u, l) => P(u)[l] === 3;
  const unitDone = u => P(u).every(x => x === 3);
  const front = () => { for (let u = Z.units.length - 1; u >= 0; u--) if (unitDone(u)) return u; return -1; }; // última estación hecha
  const lastOf = s => Z.sections[s].units[Z.sections[s].units.length - 1];
  const secDone = s => front() >= lastOf(s);
  const tested = s => !!S.tests[sid(s)];
  const testOf = s => S.tests[sid(s)];
  const setTest = (s, v) => { S.tests[sid(s)] = v; };
  const skipped = u => !!S.skip[uid(u)];
  function setPart(u, l, part) { const p = S.prog[uid(u)] = P(u).slice(); p[l] |= part; S.begun = 1; }
  function step(u) { const p = P(u), l = p.findIndex(x => x !== 3); return { u, l, part: p[l] & 1 ? 2 : 1 }; }
  function current() { // siguiente paso: después de lo último hecho; las estaciones nuevas intercaladas quedan abiertas atrás
    const f = front();
    if (f >= 0) { const s = Z.units[f].sec; if (f === lastOf(s) && !tested(s)) return { test: s }; }
    for (let u = f + 1; u < Z.units.length; u++) if (!unitDone(u)) return step(u);
    for (let u = 0; u < f; u++) if (!unitDone(u)) return step(u);
    return null;
  }
  function unitOpen(u) { const c = current(); return unitDone(u) || u < front() || !!(c && c.u === u); }
  function secOpen(s) { return Z.sections[s].units.some(unitOpen); }
  const markSkipped = (u, iv, day) => { S.prog[uid(u)] = [3, 3, 3, 3, 3]; for (const id of Z.units[u].words) if (!S.srs[id]) S.srs[id] = [iv, 2.3, day(), 1, 0]; };
  function skipSection(s) { // examen superado sin hacer las lecciones: también da por sabidas las anteriores
    const t = todayN(); let k = 0;
    for (let i = 0; i <= s; i++) {
      for (const u of Z.sections[i].units) if (!unitDone(u)) { S.skip[uid(u)] = 1; markSkipped(u, 7, () => t + 2 + Math.floor(k++ / 8)); }
      if (!tested(i)) setTest(i, { ok: 1, p: 100, d: today(), skip: 1 });
    }
    S.begun = 1;
  }

  /* empezar en una estación concreta: las anteriores quedan saltadas, abiertas por si apetece hacerlas */
  function startAt(u) {
    const t = todayN(); let k = 0;
    for (const { n } of Z.units) {
      if (n < u && !unitDone(n)) { S.skip[uid(n)] = 1; markSkipped(n, 10, () => t + 1 + Math.floor(k++ / 6)); } // se comprueban poco a poco en los repasos
      if (n >= u && skipped(n)) { delete S.prog[uid(n)]; delete S.skip[uid(n)]; }
    }
    Z.sections.forEach((s, i) => { const l = lastOf(i); if (l < u && !tested(i)) setTest(i, { ok: 1, p: 100, d: today(), skip: 1 }); else if (l >= u && tested(i) && testOf(i).skip) delete S.tests[s.id]; });
    S.begun = 1;
  }

  /* ---------- copia de seguridad ---------- */
  const exportText = () => JSON.stringify(Object.assign({}, S, { exported: new Date().toISOString() }));
  function parseBackup(txt) { let o; try { o = migrate(JSON.parse(String(txt).trim())); } catch (e) { return null; } return o && typeof o.xp === 'number' ? o : null; }
  function replace(o) { try { localStorage.setItem(KEY + '.anterior', JSON.stringify(S)); } catch (e) { /* sin espacio */ } S = o; Z.S = S; save(); flush(); return S; }

  /* sesión a medias: cada ejercicio lleva la huella de su contenido, para poder seguir aunque una actualización cambie otras cosas */
  function huella(e) {
    const it = i => { const o = Z.items[i]; return o ? [o.de, o.es, o.a, o.w, o.xde, o.xes, o.pl] : 0; }, U = e.u === undefined ? null : Z.units[e.u];
    const t = JSON.stringify([e.id && it(e.id), e.ids && e.ids.map(it), e.v && Z.verbs[e.v], U && [U.id, e.k === 'card' ? U.cards[e.c] : e.k === 'q' ? U.dlg.qs[e.i] : e.k === 'dlg' ? U.dlg.lines : 0]]);
    let h = 7; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return h.toString(36);
  }
  const idDe = i => Z.units[i] && Z.units[i].id, uix = id => Z.units.findIndex(u => u.id === id);
  function sella(x) {
    x.sig = Z.sig; x.n = Z.units.length; if (x.u !== undefined) x.uid = idDe(x.u); if (x.s !== undefined) x.sid = Z.sections[x.s].id;
    for (const e of x.q) if (!e.h) { if (e.u !== undefined) e.uid = idDe(e.u); e.h = huella(e); }
  }
  function recupera(x) {
    if (!x.q.every(e => e.h)) return x.sig === Z.sig && x.q.every(Z.validEx) ? x : null; // guardada por una versión antigua
    if (x.uid && (x.u = uix(x.uid)) < 0) return null;
    if (x.sid && (x.s = Z.sections.findIndex(s => s.id === x.sid)) < 0) return null;
    const vale = e => { if (e.uid && (e.u = uix(e.uid)) < 0) return false; return Z.validEx(e) && huella(e) === e.h; }, si = x.q.map(vale);
    if (si.every(Boolean) && (x.type !== 'level' || x.n === Z.units.length)) return x;
    if (x.type === 'test' || x.type === 'level') return null; // un control a medias tiene que estar completo
    const antes = si.slice(0, x.i).filter(Boolean).length; x.q = x.q.filter((e, k) => si[k]); x.i = antes;
    return x.i < x.q.length ? x : null;
  }
  Object.assign(Z, { store: { load, save, flush, grade, level, due, streakNow, doneToday, addSession, P, lessonDone, unitDone, secDone, secOpen, unitOpen, tested, testOf, setTest, skipped, front, setPart, current, skipSection, startAt, exportText, parseBackup, replace, LES,
    get S() { return S; }, reset() { replace(blank()); }, blank },
    dayStr, dayNum, numToStr, today, todayN,
    ses: { save(x) { try { if (x) sella(x); x ? localStorage.setItem(SKEY, JSON.stringify(x)) : localStorage.removeItem(SKEY); } catch (e) { /* sin espacio */ } },
      load() { try { const x = JSON.parse(localStorage.getItem(SKEY)); return x && Array.isArray(x.q) && x.i <= x.q.length ? recupera(x) : null; } catch (e) { return null; } } } });
})(typeof window !== 'undefined' ? window : globalThis);
