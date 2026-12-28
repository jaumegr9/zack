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

  const blank = () => ({ v: 1, app: 'zack', created: today(), xp: 0, best: 0, streak: 0, last: '', days: {}, srs: {}, prog: {}, tests: {}, err: {}, acc: {}, tr: {}, pace: 1, saved: 0, bk: '',
    set: { len: 2, goal: 20, rate: 1, voice: '', audio: true, sound: true, theme: 'auto', mute: 0 } });
  let S = blank();

  function migrate(o) { // las versiones nuevas solo añaden campos; nunca se borra nada
    const b = blank();
    if (!o || typeof o !== 'object' || o.app !== 'zack') return null;
    const r = Object.assign({}, b, o); r.set = Object.assign({}, b.set, o.set || {});
    for (const k of ['days', 'srs', 'prog', 'tests', 'err', 'acc', 'tr']) if (!r[k] || typeof r[k] !== 'object') r[k] = {};
    for (const [a, z] of Object.entries(Z.renamed || {})) for (const k of ['srs', 'err', 'acc']) if (r[k][a] !== undefined && r[k][z] === undefined) { r[k][z] = r[k][a]; delete r[k][a]; }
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
      c[4]++; c[1] = Math.max(1.4, c[1] - 0.2); c[0] = 0; c[2] = t;
      const e = S.err[id] = S.err[id] || { n: 0, ok: 0 }; e.n++; e.ok = 0; e.t = t;
    } else {
      const e = S.err[id];
      if (e && (force || c[2] <= t)) { e.ok++; if (e.ok >= 2) delete S.err[id]; }
      if (c[2] > t) return; // adelantado: no cuenta como repaso
      c[3]++;
      const i = c[0];
      c[0] = i === 0 ? 1 : i === 1 ? 3 : i === 3 ? 7 : Math.min(180, Math.round(i * (soft ? 1.4 : c[1])));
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
  function addSession(xp, secs, ok, bad) {
    const t = today(), d = S.days[t] = S.days[t] || { x: 0, n: 0, s: 0, c: 0, w: 0 };
    const before = d.x;
    d.x += xp; d.n++; d.s += Math.round(secs); d.c += ok; d.w += bad; S.xp += xp;
    let up = false;
    const gap = S.last ? dayNum(t) - dayNum(S.last) : 99;
    if (gap > 0) { S.streak = gap === 1 ? S.streak + 1 : 1; S.last = t; up = true; }
    S.best = Math.max(S.best, S.streak);
    return { up, goal: before < S.set.goal && d.x >= S.set.goal };
  }

  /* ---------- camino ---------- */
  const LES = 5;
  const P = u => S.prog[u + 1] || [0, 0, 0, 0, 0];
  const lessonDone = (u, l) => P(u)[l] === 3;
  const unitDone = u => P(u).every(x => x === 3);
  const secDone = s => Z.sections[s].units.every(unitDone);
  const tested = s => !!S.tests[s + 1];
  function setPart(u, l, part) { const p = S.prog[u + 1] = P(u).slice(); p[l] |= part; }
  function secOpen(s) { return s === 0 || (Z.sections[s - 1] && secDone(s - 1) && tested(s - 1)) || !!S.tests['o' + (s + 1)]; }
  function unitOpen(u) { const s = Z.units[u].sec, us = Z.sections[s].units; return unitDone(u) || (secOpen(s) && (us[0] === u || unitDone(u - 1))); }
  function current() { // primer paso pendiente
    for (let s = 0; s < Z.sections.length; s++) {
      for (const u of Z.sections[s].units) if (!unitDone(u)) { const l = P(u).findIndex(x => x !== 3); return { u, l, part: P(u)[l] & 1 ? 2 : 1 }; }
      if (!tested(s)) return { test: s };
    }
    return null;
  }
  function skipSection(s) { // examen superado sin hacer las lecciones: también da por sabidas las anteriores
    const t = todayN(); let k = 0;
    for (let i = 0; i <= s; i++) {
      for (const u of Z.sections[i].units) if (!unitDone(u)) {
        S.prog[u + 1] = [3, 3, 3, 3, 3];
        for (const id of Z.units[u].words) if (!S.srs[id]) S.srs[id] = [10, 2.3, t + 3 + (k++ % 40), 1, 0];
      }
      if (!S.tests[i + 1]) S.tests[i + 1] = { ok: 1, p: 100, d: today(), skip: i < s ? 1 : 0 };
    }
    if (Z.sections[s + 1]) S.tests['o' + (s + 2)] = 1;
  }

  /* ---------- copia de seguridad ---------- */
  const exportText = () => JSON.stringify(Object.assign({}, S, { exported: new Date().toISOString() }));
  function parseBackup(txt) { let o; try { o = migrate(JSON.parse(String(txt).trim())); } catch (e) { return null; } return o && typeof o.xp === 'number' ? o : null; }
  function replace(o) { try { localStorage.setItem(KEY + '.anterior', JSON.stringify(S)); } catch (e) { /* sin espacio */ } S = o; Z.S = S; save(); return S; }

  Object.assign(Z, { store: { load, save, flush, grade, level, due, streakNow, doneToday, addSession, P, lessonDone, unitDone, secDone, secOpen, unitOpen, tested, setPart, current, skipSection, exportText, parseBackup, replace, LES,
    get S() { return S; }, reset() { replace(blank()); }, blank },
    dayStr, dayNum, numToStr, today, todayN,
    ses: { save(x) { try { x ? localStorage.setItem(SKEY, JSON.stringify(x)) : localStorage.removeItem(SKEY); } catch (e) { /* sin espacio */ } },
      load() { try { const x = JSON.parse(localStorage.getItem(SKEY)); return x && Array.isArray(x.q) && x.i < x.q.length && x.q.every(Z.validEx) ? x : null; } catch (e) { return null; } } } });
})(typeof window !== 'undefined' ? window : globalThis);
