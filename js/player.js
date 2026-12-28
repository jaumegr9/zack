/* Zack · reproductor de sesiones: muestra ejercicios, corrige, guarda tras cada respuesta */
(function (G) {
  'use strict';
  const Z = G.Z, st = Z.store, U = Z.ui, $ = U.$, esc = U.esc, I = U.I, app = $('#app');
  const it = id => Z.items[id];
  let s = null, x = null, state = 0, t0 = 0, sel = null, picked = [], tick = 0, tries = 0;
  const F = Z.fx;
  const humor = m => { const c = $('.bar .cara'); if (c) c.outerHTML = F.perro(m, 0, 'cara').replace('class="perro', 'class="cara perro'); };
  const LIM = { 2: 180, 5: 300 };
  const isTest = () => s.type === 'test' || s.type === 'level';

  Z.play = (ses, resume) => {
    s = ses; Z.playing = true;
    if (!resume) { Object.assign(s, { i: 0, ok: 0, bad: 0, ms: 0, xp: 0, miss: [], est0: Z.make.total(s.q) / st.S.pace, learned: 0 }); s.n0 = s.q.filter(e => e.k !== 'new' && e.k !== 'card').length; }
    D0(); show();
  };
  const D0 = () => { document.body.classList.remove('kb'); clearInterval(tick); if (isTest()) tick = setInterval(() => { const c = $('.cnt'); if (!s || !c) return; const left = LIM[5] - (s.ms + el()) / 1000; c.textContent = mmss(left); if (left <= 0) finish(true); }, 500); };
  const mmss = v => { v = Math.max(0, Math.ceil(v)); return Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0'); };
  let hidAt = 0, hid = 0;
  document.addEventListener('visibilitychange', () => { if (!s) return; if (document.hidden) { hidAt = Date.now(); Z.audio.stop(); persist(); } else if (hidAt) { hid += Date.now() - hidAt; hidAt = 0; } });
  const el = () => Math.min(isTest() ? 1e9 : 60000, Date.now() - t0 - hid); // el tiempo con la app cerrada o parada no cuenta
  const persist = () => { if (s) Z.ses.save(state === 1 ? Object.assign({}, s, { i: s.i + 1, last: null }) : s); }; // ya contestado: al volver sigue en el siguiente

  const say = (t, slow) => Z.canHear() && Z.audio.say(t, slow, on => { const b = $('.ex .spk:not(.slow)'); if (b) b.classList.toggle('on', on); });
  const deOf = e => { const o = it(e.id); if (!o) return ''; return o.k === 'w' ? (['tiles', 'gapw'].includes(e.k) || e.x ? Z.show(o.xde) : o.de) : o.k === 's' ? Z.show(o.de) : o.de.replace('___', o.a[0]); };
  /* palabras tocables con su significado */
  const gloss = t => esc(t).replace(/[A-Za-zÄÖÜäöüß]+/g, w => Z.gloss[Z.nDe(w)] ? `<span class="gl" data-a="gl" data-t="${w}">${w}</span>` : w);
  U.act.gl = (e, b) => { const n = Z.nouns[Z.nDe(e.t)]; U.toast((n && !n.isPl ? n.art + ' ' : '') + e.t + ': ' + Z.gloss[Z.nDe(e.t)]); };
  const shortEs = o => o.es.split('/')[0].trim();

  function show() {
    if (!s) return;
    x = s.q[s.i];
    while (x && x.k === 'lis' && !Z.canHear()) x = s.q[s.i] = Z.mute(x);
    if (!x) return finish();
    state = 0; persist(); sel = null; picked = []; tries = 0; t0 = Date.now(); hid = 0; hidAt = 0;
    const p = s.i / s.q.length * 100, first = !$('.ph');
    if (first || !$('.ex')) { app.className = 'play'; app.innerHTML = `<div class="ph"><button class="x" data-a="quit" aria-label="Salir">${I.x}</button><div class="bar" role="progressbar" aria-label="Zack crece según avanzas">${F.perro('feliz', 0, 'tras').replace('class="perro', 'class="tras perro')}<i></i>${F.perro('feliz', 0, 'cara').replace('class="perro', 'class="cara perro')}</div><span class="cnt"></span></div><div class="ex"></div><div class="foot"></div>`; U.tint(); }
    app.classList.remove('r-ok', 'r-ko'); humor('feliz');
    const fb = $('.fb'); if (fb) fb.outerHTML = '<div class="foot"></div>';
    $('.bar').style.setProperty('--p', (s.lv ? Math.min(1, s.i / 18) : p / 100).toFixed(3));
    if (!isTest()) $('.cnt').textContent = (s.i + 1) + '/' + s.q.length; else $('.cnt').textContent = mmss(LIM[5] - s.ms / 1000);
    const ex = $('.ex'), n = ex.cloneNode(false); ex.replaceWith(n); n.scrollTop = 0;
    const tg = x.rep ? '<span class="tag">Otra vez</span>' : x.rv ? '<span class="tag">Repaso</span>' : '';
    n.className = 'ex ent' + (x.k === 'new' ? ' solo' : ''); n.innerHTML = V[x.k]().replace(/<div class="(stage|pad full)">/, m => m + tg);
    foot(); $('.foot').classList.toggle('lim', x.k === 'new' || (x.k === 'dlg' && !x.o)); if (A[x.k]) A[x.k]();
  }
  function foot() {
    const f = $('.foot'); if (!f) return;
    if (x.k === 'new' || x.k === 'card') f.innerHTML = `<button class="btn" data-a="next">${x.k === 'card' ? 'Entendido' : 'Seguir'}</button>`;
    else if (x.k === 'pairs' || x.k === 'art') f.innerHTML = '';
    else if (x.k === 'dlg' && !x.o) f.innerHTML = '<button class="btn" data-a="next">Seguir</button>';
    else if (['art', 'mc', 'gap', 'gapw', 'dlg', 'q', 'conj', 'case', 'lis'].includes(x.k) && x.o) f.innerHTML = x.k === 'lis' ? noHear() : '';
    else f.innerHTML = `<button class="btn" id="chk" data-a="check" disabled>Comprobar</button>` + (x.k === 'lis' ? noHear() : '<button class="link" style="width:100%" data-a="dunno">No lo sé</button>');
  }
  const noHear = () => '<button class="link" style="width:100%" data-a="nohear">Ahora no puedo escuchar</button>';
  const opts = (o, cls) => `<div class="opts ${cls || ''}">${o.map(v => `<button class="opt" data-a="opt" data-v="${esc(v[0])}">${v[1]}</button>`).join('')}</div>`;
  const spks = (t, big) => `<div class="${big ? 'lis' : 'row'}">${U.spk(t)}${big ? U.spk(t, true) : ''}</div>`;
  const input = ph => `<textarea class="inp" id="inp" rows="${x.k === 'type' && it(x.id).k !== 'w' || x.x || x.k === 'lis' ? 2 : 1}" lang="${lang() === 'de' ? 'de' : 'es'}" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="done" placeholder="${ph}" aria-label="${ph}"></textarea>` + (lang() === 'de' ? `<div class="keys">${[...'äöüß'].map(c => `<button data-a="key" data-v="${c}" aria-label="${c}">${c}</button>`).join('')}</div>` : '');
  const lang = () => x.d === 'de-es' ? 'es' : 'de';

  /* ---------- vistas ---------- */
  const stage = (ask, in_, mid) => `<div class="stage"><p class="ask">${ask}</p>${mid === 0 ? in_ : `<div class="mid">${in_}</div>`}</div>`, pad = h => `<div class="pad">${h}</div>`;
  const big = (h, t) => `<span class="big ${t.length > 15 ? 'l' : ''}">${h}</span>`;
  const V = {
    card: () => `<div class="pad full"><div class="card">${U.cardHtml(x.u, x.c)}</div></div>`,
    new() { const o = it(x.id), pl = U.plural(o); return `<div class="stage"><div class="fic">${o.noun ? `<span class="gend g${o.art}">${Z.G_ES[o.art]}</span>` : ''}<div lang="de">${big(U.gen(o), o.de)}</div>${pl ? `<div class="pl">${pl}</div>` : ''}<div class="es">${esc(o.es.split('/').map(v => Z.show(v.trim())).join(' / '))}</div>${U.compu(o)}<div class="row" style="justify-content:center">${U.spk(o.de)}${U.spk(o.de, true)}</div><div class="exa"><b lang="de" class="fr">${glossRol(Z.show(o.xde))}</b><span class="mute">${esc(Z.show(o.xes))}</span></div></div></div>`; },
    mc() { const o = it(x.id), sh = shortEs(o); return x.d === 'de-es' ? stage('¿Qué significa?', `<div class="prompt c">${big(U.gen(o), o.de).replace('<span', '<span lang="de"')}${U.spk(o.de)}</div>`) + pad(opts(x.o.map(i => [i, esc(shortEs(it(i)))]))) : stage('¿Cómo se dice en alemán?', `<div class="prompt c">${big(esc(sh), sh)}</div>`) + pad(opts(x.o.map(i => [i, U.gen(it(i))]))); },
    art() { const o = it(x.id); return stage('¿der, die o das?', `<div class="fic art"><div lang="de">${big(`<span class="gapbox" style="background:var(--soft)">&nbsp;</span> ${esc(o.sg)}`, o.sg + 'xxxx')}</div><div class="es">${esc(shortEs(o).replace(/^(el|la|los|las) /, ''))}</div></div>`) + pad(opts(['der', 'die', 'das'].map(a => [a, a]), 'three').replace(/class="opt" data-a="opt" data-v="(der|die|das)"/g, 'class="opt g$1" data-a="opt" data-v="$1"')); },
    pairs() { const L = x.ids, R = x.r, b = (i, d) => `<button class="opt" data-a="pair" data-v="${esc(i)}" data-d="${d}" lang="${d}">${d === 'de' ? U.gen(it(i)) : esc(shortEs(it(i)))}</button>`; return stage('Une las parejas', '') + pad(`<div class="pairs">${L.map((_, k) => b(L[k], 'de') + b(R[k], 'es')).join('')}</div>`); },
    tiles() { const o = it(x.id), de = x.d === 'de-es'; const src = de ? Z.show(o.k === 'w' ? o.xde : o.de) : Z.show(o.k === 'w' ? o.xes : o.es); return stage(de ? 'Tradúcela al español' : 'Dilo en alemán. Toca o arrastra', `<div class="prompt">${de ? U.spk(src) : ''}<span class="sent">${de ? gloss(src) : esc(src)}</span></div>`) + pad(tileBox()); },
    lis() {
      const t = x.m === 'mc' ? it(x.id).de : deOf(Object.assign({}, x, { x: 1 }));
      return stage(x.m === 'mc' ? '¿Qué palabra oyes?' : x.m === 'es' ? '¿Qué quiere decir?' : x.m === 'type' ? 'Escribe lo que oyes' : 'Ordena lo que oyes', spks(t, true)) + pad(x.m === 'mc' ? opts(x.o.map(i => [i, U.gen(it(i))])) : x.m === 'es' ? opts(x.o.map(i => [i, esc(oraEs(it(i)))])) : x.m === 'type' ? input('Escribe en alemán') : tileBox());
    },
    type() { const o = it(x.id), de = x.d === 'de-es', w = o.k === 'w' && !x.x, src = de ? (w ? o.de : deOf(x)) : Z.show(w ? shortEs(o) : o.k === 'w' ? o.xes : o.es); return stage(de ? 'Escríbelo en español' : w && o.noun ? 'Escríbelo en alemán, con artículo' : 'Escríbelo en alemán', `<div class="prompt">${de ? U.spk(src) : ''}${w ? big(esc(src), src) : `<span class="sent">${de ? gloss(src) : esc(src)}</span>`}</div>`) + pad(input(de ? 'Escribe en español' : 'Escribe en alemán')); },
    gap() { const o = it(x.id); return stage('Completa la frase', `<div class="sent" lang="de">${gapHtml(o.de)}</div><div>${esc(Z.show(o.es))}</div>`) + pad(opts(x.o.map(v => [v, esc(v === '-' ? '(nada)' : v)]), 'two')); },
    gapt() { const o = it(x.id); return stage('Escribe lo que falta', `<div class="sent" lang="de">${gapHtml(o.de)}</div><div>${esc(Z.show(o.es))}</div>`) + pad(input('Solo la parte que falta')); },
    gapw() { const o = it(x.id), k = Z.gapPos(o), w = o.xde.split(' '), pt = (w[k].match(/[.,!?]+$/) || [''])[0]; w[k] = '___' + pt; return stage('Completa la frase', `<div class="sent" lang="de">${gapHtml(w.join(' '))}</div><div>${esc(Z.show(o.xes))}</div>`) + pad(opts(x.o.map(i => [i, esc(it(i).sg || it(i).de)]), 'two')); },
    dlg() {
      const D = Z.units[x.u].dlg, me = D.lines[0].who, from = Math.max(0, x.a - 2);
      const m = (l, k) => { const last = k === x.i && x.o, d = last ? gapHtml(l.gd, 1) : gloss(l.de); return `<div class="msg ${l.who === me ? '' : 'r'}"><small>${esc(l.who)}</small><b lang="de">${d}</b><em>${esc(l.es)}</em></div>`; };
      return stage(esc(D.title), `<div class="chat">${D.lines.slice(from, x.i + 1).map((l, k) => m(l, from + k)).join('')}</div>`, 0) + (x.o ? pad(opts(x.o.map(v => [v, esc(v)]))) : '');
    },
    q() { const D = Z.units[x.u].dlg, q = D.qs[x.i]; return stage('Según el diálogo', `<div class="sent">${esc(q.q)}</div>`) + pad(opts(x.o.map(v => [v, esc(v)]))); },
    conj() {
      const v = Z.verbs[x.v], P = Z.persons[x.p], t = { pres: 'presente', past: 'Präteritum', perf: 'Perfekt con er/sie/es' }[x.t];
      return stage(`Conjuga en ${t}`, `<div><b class="d" style="font-size:22px">${esc(v.inf)}</b>, ${esc(v.es)}</div><div class="big l" lang="de">${x.t === 'perf' ? 'er/sie/es' : esc(P)} <span class="gapbox">&nbsp;</span></div>`) + pad(x.ty ? input(x.t === 'perf' ? 'hat o ist + participio' : 'Escribe la forma') : opts(x.o.map(a => [a, esc(a)]), 'two'));
    },
    case() { return stage('¿Qué forma va aquí?', `<div class="sent" lang="de">${gapHtml(x.de)}</div><div>${esc(x.es)}</div>`) + pad(x.ty ? input('Escribe la palabra que falta') : opts(x.o.map(a => [a, esc(a)]), 'two')); }
  };
  const oraEs = o => Z.show(o.k === 'w' ? o.xes : o.es);
  /* texto alemán con colores y, además, tocable */
  const glossRol = t => U.rol(t).replace(/(<[^>]+>)|([A-Za-zÄÖÜäöüß]+)/g, (m, tag, w) => tag || (Z.gloss[Z.nDe(w)] ? `<span class="gl" style="text-decoration:none" data-a="gl" data-t="${w}">${w}</span>` : w));
  const gapHtml = (t, dia) => t.split('___').map(p => dia ? esc(p) : gloss(p)).join('<span class="gapbox">&nbsp;</span>');
  const tileBox = () => `<div class="ans" id="ans" aria-label="Tu respuesta"></div><div class="bank">${x.b.map((w, i) => `<button class="tile" data-a="tile" data-v="${i}">${esc(w)}</button>`).join('')}</div>`;
  /* ---------- al aparecer ---------- */
  const auto = () => setTimeout(() => { if (s && x && state === 0) say(x.k === 'new' || x.k === 'mc' || (x.k === 'type' && it(x.id).k === 'w' && !x.x) || x.m === 'mc' ? it(x.id).de : deOf(x.k === 'lis' ? Object.assign({}, x, { x: 1 }) : x)); }, 180);
  const focus = () => { const i = $('#inp'); if (i) { i.addEventListener('input', () => { $('#chk').disabled = !i.value.trim(); }); i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (state === 1) U.act.next(); else if (i.value.trim()) U.act.check(); } }); i.focus({ preventScroll: true }); } };
  const drag = () => F.tiles({ locked: () => state !== 0, put: pon, sync: lee });
  const A = { new: () => { auto(); F.lanza($('.fic'), { locked: () => state !== 0, go: () => { if (s && x.k === 'new') U.act.next(); } }); }, art: () => F.lanza($('.fic'), { art: 1, locked: () => state !== 0, go: v => { const b = $(`.opt.g${v}`); if (b) b.click(); } }), mc: () => x.d === 'de-es' && auto(), lis: () => { auto(); focus(); if (x.b) drag(); }, tiles: () => { if (x.d === 'de-es') auto(); drag(); }, type: () => { if (x.d === 'de-es') auto(); focus(); }, gapt: focus, conj: focus, case: focus, dlg: () => setTimeout(() => { if (s && x && x.k === 'dlg' && !x.o && state === 0) say(Z.units[x.u].dlg.lines[x.i].de); }, 200) };

  /* ---------- interacción ---------- */
  const slipped = (df, best) => ({ typo: df.length, why: 'Se escribe <mark>' + esc(Z.words(best).find(w => Z.nDe(w) === df[0][1]) || best) + '</mark>.' });
  const pon = i => { Z.audio.tap(); if ((x.k === 'lis' || x.d === 'es-de') && Z.canHear()) Z.audio.say(x.b[i]); }, lee = () => { picked = [...document.querySelectorAll('#ans .tile')].map(t => +t.dataset.v); const c = $('#chk'); if (c) c.disabled = !picked.length; };
  const llena = (v, right) => { // el hueco enseña lo que has puesto y, si no es eso, cambia a la forma buena
    const g = $('.ex .gapbox'); if (!g || v === '-' || right === '-') return; const ok = v === right; g.textContent = v || ' '; g.classList.add('ya', ok ? 'ok' : 'ko');
    if (!ok) setTimeout(() => { if (!g.isConnected) return; g.classList.remove('ya', 'ko'); void g.offsetWidth; g.textContent = right; g.classList.add('ya', 'ok'); }, v ? 650 : 0);
  };
  Object.assign(U.act, {
    key(e) { const i = $('#inp'); if (!i || state) return; const a = i.selectionStart, b = i.selectionEnd; i.value = i.value.slice(0, a) + e.v + i.value.slice(b); i.focus({ preventScroll: true }); i.setSelectionRange(a + 1, a + 1); i.dispatchEvent(new Event('input')); },
    tile(e, b) {
      if (state) return; const i = +e.v;
      if (b.closest('#ans')) { const o = F.rects($('#ans').children), k = $(`.bank [data-v="${i}"]`), r = b.getBoundingClientRect(); b.remove(); k.classList.remove('used'); F.flip(o, 200); F.flip(new Map([[k, r]]), 260); }
      else { const c = b.cloneNode(true); $('#ans').append(c); F.flip(new Map([[c, b.getBoundingClientRect()]]), 260); b.classList.add('used'); pon(i); }
      F.toc(); lee();
    },
    pair(e, b) {
      if (state || b.classList.contains('gone')) return;
      if (e.d === 'de') say(it(e.v).de);
      if (!sel || sel.dataset.d === e.d) { if (sel) sel.classList.remove('sel'); sel = sel === b ? null : b; if (sel) b.classList.add('sel'); return; }
      const a = sel; sel = null; a.classList.remove('sel');
      F.toc(); if (a.dataset.v === e.v) { [a, b].forEach(k => k.classList.add('gone')); Z.audio.tap(); if (!document.querySelector('.pairs .opt:not(.gone)')) { x.bad = x.bad || []; const okk = !x.bad.length; x.ids.forEach(i => { if (!x.bad.includes(i) && st.level(i) >= 0) st.grade(i, true); }); done(okk, { pairs: 1 }); } }
      else { x.bad = [...new Set([...(x.bad || []), a.dataset.d === 'de' ? a.dataset.v : e.v])]; st.grade(a.dataset.d === 'de' ? a.dataset.v : e.v, false); Z.audio.ko(); [a, b].forEach(k => { k.classList.add('ko', 'shake'); setTimeout(() => k.classList.remove('ko', 'shake'), 420); }); }
    },
    opt(e, b) {
      if (state) return; const v = e.v; let right, why = '', sol = '', es = '', tts = '';
      const o = it(x.id), mark = r => document.querySelectorAll('.opts .opt').forEach(k => { if (k.dataset.v === String(r)) k.classList.add('ok'); else if (k === b) k.classList.add('ko'); else k.classList.add('dim'); });
      if (x.k === 'lis' && x.m === 'es') { right = x.id; sol = deOf(Object.assign({}, x, { x: 1 })); es = oraEs(o); tts = sol; } else if (x.k === 'mc' || x.k === 'lis') { right = x.id; const w = it(v); sol = U.gen(o); es = shortEs(o); tts = o.de; if (v !== right) why = `«${esc(w.de)}» significa «${esc(shortEs(w))}».`; }
      if (x.k === 'art') { right = o.art; sol = `<span class="${o.art}">${o.art}</span> ${esc(o.sg)}`; es = shortEs(o) + (o.pl !== '-' ? ' · plural: die ' + o.pl : ''); tts = o.de; if (v !== right) why = artWhy(o, v); }
      if (x.k === 'gapw') { right = x.id; const w = it(v); sol = esc(o.xde); es = Z.show(o.xes); tts = Z.show(o.xde); if (v !== right) why = `«${esc(w.sg || w.de)}» significa «${esc(shortEs(w))}».`; }
      if (x.k === 'gap') { right = o.a[0]; sol = esc(o.de.replace('___', o.a[0]).replace(' -', '')); es = Z.show(o.es); tts = o.de.replace('___', o.a[0]); why = esc(o.why || ''); }
      if (x.k === 'dlg') { const l = Z.units[x.u].dlg.lines[x.i]; right = l.gap; sol = esc(l.de); es = l.es; tts = l.de; if (v !== right && Z.gloss[Z.nDe(v)]) why = `«${esc(v)}» significa «${esc(Z.gloss[Z.nDe(v)])}».`; }
      if (x.k === 'q') { right = Z.units[x.u].dlg.qs[x.i].a; sol = esc(right); }
      if (x.k === 'conj') { right = Z.conjAns(x); ({ sol, es, why, tts } = conjInfo()); }
      if (x.k === 'case') { right = x.a; sol = esc(x.de.replace('___', x.a)); es = x.es; why = esc(x.why); tts = x.de.replace('___', x.a); }
      const ok = v === String(right); mark(right); F.toc();
      if (x.k === 'gapw') llena(it(v).sg || it(v).de, it(right).sg || it(right).de); else if (['gap', 'case', 'conj', 'dlg', 'art'].includes(x.k)) llena(v, String(right));
      done(ok, { sol, es, why, tts, mine: v });
    },
    check() {
      if (state) return; const o = it(x.id); let r, target, l = lang(), mine, ctx = {}, best = '', es = '', tts = '', extra = '';
      if (x.k === 'tiles' || x.m === 'tiles') mine = picked.map(i => x.b[i]).join(' '); else mine = $('#inp').value;
      if (/^\s*\d+\s*$/.test(mine) && l === 'de' && !isTest() && (x.k === 'gapt' || (o && o.k === 'w' && x.k === 'type' && !x.x)) && tries < 2) { // aquí se practica cómo se escribe el número
        tries++; const i = $('#inp'); i.classList.add('shake'); setTimeout(() => i.classList.remove('shake'), 400); U.toast('Escríbelo con letras, así lo practicas'); i.focus(); i.select(); return;
      }
      if (x.k === 'conj' || x.k === 'case') { target = [x.k === 'conj' ? Z.conjAns(x) : x.a]; const u = Z.nDe(mine), a = Z.nDe(target[0]); r = { ok: u === a, typo: [], best: target[0] }; const c = x.k === 'conj' ? conjInfo() : { sol: esc(x.de.replace('___', x.a)), es: x.es, why: esc(x.why), tts: x.de.replace('___', x.a) }; const sl = !r.ok && Z.slip(mine, target[0]); llena(sl ? target[0] : mine.trim(), r.ok ? mine.trim() : target[0]); return done(r.ok || !!sl, Object.assign(c, { mine }, sl ? slipped(sl, target[0]) : {})); }
      if (x.k === 'gapt') { const u = Z.nDe(mine), full = Z.nDe(o.de.replace('___', o.a[0])); const ok = o.a.some(a => Z.nDe(a) === u) || u === full, by = ok ? null : o.a.find(a => Z.slip(mine, a)), g = by || o.a[0]; if (u !== full) llena(by || mine.trim(), ok ? mine.trim() : g); return done(ok || !!by, Object.assign({ sol: esc(o.de.replace('___', g)), es: Z.show(o.es), why: esc(o.why || ''), tts: o.de.replace('___', g), mine }, by ? slipped(Z.slip(mine, by), by) : {})); }
      const sen = o.k === 's' || x.k === 'tiles' || x.x || x.k === 'lis', dStr = o.k === 'w' ? o.xde : o.de, eStr = o.k === 'w' ? o.xes : o.es;
      if (sen) { target = Z.expand(l === 'de' ? dStr : eStr); if (x.k === 'lis') target = [Z.show(dStr)]; ctx.de = Z.show(dStr); if (l === 'de') target = [Z.show(dStr), ...target]; }
      else { target = l === 'de' ? Z.deForms(o) : Z.esForms(o); ctx.word = true; ctx.de = o.de; }
      r = Z.check(target, mine, l, ctx);
      const ak = x.id + '|' + l + (sen ? '|s' : '');
      if (!r.ok && x.k !== 'lis' && (st.S.acc[ak] || []).includes(Z.norm(mine, l))) r = { ok: true, best: target[0], typo: [] };
      if (!r.ok && l === 'de' && !sen && o.noun && tries < 1 && !isTest()) { // olvidó el artículo: una oportunidad
        const u = Z.nDe(mine), nn = Z.deForms(o).some(f => Z.nDe(f).replace(/^(der|die|das) /, '') === u || (Z.dist(Z.nDe(f).replace(/^(der|die|das) /, ''), u) < 2 && u.length > 4 && !/^(der|die|das|ein|eine) /.test(u)));
        if (nn) { tries++; const i = $('#inp'); i.classList.add('shake'); setTimeout(() => i.classList.remove('shake'), 400); U.toast('Falta el artículo: ¿der, die o das?'); i.focus(); i.setSelectionRange(0, 0); return; }
      }
      best = r.ok && r.best ? r.best : r.best;
      if (l === 'de') { tts = sen ? cap(best) : best; es = sen ? Z.show(eStr) : shortEs(o); } else { tts = Z.show(sen ? dStr : o.de); es = tts; }
      let sol = esc(sen ? cap(best) : best), why = '';
      if (r.typo.length) { why = 'Se escribe ' + r.typo.map(([, b]) => { const w = Z.words(best).find(q => Z.norm(q, l) === b) || b; return '<mark>' + esc(w) + '</mark>'; }).join(' y ') + '.'; }
      else if (r.note) why = esc(r.note);
      if (!r.ok) {
        why = !sen && l === 'de' && o.noun && Z.nDe(mine).replace(/^(der|die|das) /, '') === Z.nDe(o.sg) ? artWhy(o, Z.nDe(mine).split(' ')[0]) : !sen ? wordWhy(o, mine, l) : esc(Z.why(best, mine, l, ctx));
        if (o.tip) why += (why ? ' ' : '') + esc(o.tip);
        if (o.k === 's' || o.k === 'w') extra = x.k === 'tiles' || x.k === 'lis' || isTest() ? '' : '<button class="link" data-a="accept" style="width:100%">Mi respuesta también es correcta</button>';
      }
      if (x.b) { const W = Z.words(cap(best)); setTimeout(() => { if (s && state === 1 && $('#ans')) F.reorder(W, w => Z.norm(w, l), l === 'de' ? w => /class="vb"/.test(U.rol('x ' + w)) : null); }, r.ok ? 0 : 480); }
      done(r.ok, { sol, es, why, tts, mine, typo: r.typo.length, extra, ak, best: x.b ? '' : cap(best) });
    },
    dunno() { if (state) return; const i = $('#inp'); if (i) i.value = ''; const o = it(x.id); let r = {}; if (x.k === 'conj' || x.k === 'case') llena('', x.k === 'conj' ? Z.conjAns(x) : x.a); if (x.k === 'conj') r = conjInfo(); else if (x.k === 'case') r = { sol: esc(x.de.replace('___', x.a)), es: x.es, why: esc(x.why), tts: x.de.replace('___', x.a) }; else if (x.k === 'gapt') { llena('', o.a[0]); r = { sol: esc(o.de.replace('___', o.a[0])), es: Z.show(o.es), why: esc(o.why || ''), tts: o.de.replace('___', o.a[0]) }; } else { const sen = o.k === 's' || x.x, d = Z.show(sen && o.k === 'w' ? o.xde : o.de), e = sen ? Z.show(o.k === 'w' ? o.xes : o.es) : shortEs(o), toEs = x.d === 'de-es'; r = { sol: esc(toEs ? e : d), es: toEs ? d : e, tts: d, why: '' }; } done(false, Object.assign(r, { skip: 1 })); },
    accept() { // la persona sabe que su traducción vale
      const i = s.last; if (!i) return; const L = st.S.acc[i.ak] = st.S.acc[i.ak] || []; L.push(i.norm);
      if (i.srs) st.S.srs[i.id] = i.srs; else delete st.S.srs[i.id]; if (i.err) st.S.err[i.id] = i.err; else delete st.S.err[i.id];
      st.grade(i.id, true); s.bad--; s.ok++; s.xp++; s.miss.pop(); if (i.rep) s.q.pop(); st.save(); U.toast('Anotado: la próxima vez la daré por buena'); s.last = null; advance();
    },
    nohear() { if (state) return; st.S.set.mute = Date.now() + 30 * 60000; st.save(); Z.audio.stop(); U.toast('De acuerdo: media hora sin ejercicios de escuchar'); show(); },
    next() { if (!s || (state === 0 && !['new', 'card'].includes(x.k) && !(x.k === 'dlg' && !x.o))) return; if (state === 0) { if (x.k === 'new' && st.level(x.id) < 0) { st.S.srs[x.id] = [0, 2.3, Z.todayN(), 0, 0]; s.learned++; st.save(); } s.ms += el(); } advance(); },
    quit() { if (isTest()) U.open('<h2>¿Dejas el control?</h2><p>El tiempo se queda parado y puedes seguir después.</p><button class="btn" data-a="close">Seguir ahora</button><button class="btn alt" data-a="leave">Salir</button>'); else U.act.leave(); },
    leave() { s.ms += el(); if (state) { s.i++; } if (s.i >= s.q.length) { U.close(); return finish(); } persist(); U.close(); end0(); U.toast('Guardado. Puedes seguir donde lo dejaste.'); U.tab = 'ruta'; U.render(); },
    again(e) { end0(); const n = st.S.set.len; const q = Z.make.quick(+e.v || n); Z.play(q); },
    home() { end0(); U.tab = 'ruta'; U.render(); }
  });
  const cap = t => /[.!?]$/.test(t) ? t.replace(/^([¿¡]?)(.)/, (m, a, b) => a + b.toUpperCase()) : t;
  const end0 = () => { clearInterval(tick); Z.audio.stop(); s = null; Z.playing = false; };
  function advance() { if (state === 1) s.ms += el(); s.i++; s.last = null; Z.audio.stop(); const lim = LIM[s.len];
    if (!isTest() && s.ms / 1000 > lim - 12 && s.i < s.q.length) return finish(true); // nunca pasa del máximo
    if (!isTest()) { const f = s.ms / 1000 / Math.max(20, s.done0 = (s.done0 || 0) + Z.make.est(x)); // recorta lo opcional si va justo
      let left = s.q.slice(s.i).reduce((a, e) => a + Z.make.est(e), 0) * Math.max(.6, Math.min(2.5, f));
      for (let k = s.q.length - 1; k >= s.i && s.ms / 1000 + left > lim - 10; k--) if (s.q[k].op && !s.q[k].rep) { left -= Z.make.est(s.q[k]) * f; s.q.splice(k, 1); } }
    show(); }

  function artWhy(o, v) {
    const n = Z.nDe(o.sg), rules = [[/ung$/, 'die', 'Las palabras en -ung son siempre femeninas.'], [/(heit|keit)$/, 'die', 'Las palabras en -heit y -keit son siempre femeninas.'], [/schaft$/, 'die', 'Las palabras en -schaft son siempre femeninas.'], [/(tion|taet)$/, 'die', 'Las palabras en -tion y -tät son siempre femeninas.'], [/chen$/, 'das', 'Las palabras en -chen son siempre neutras.'], [/in$/, 'die', o.per ? 'Las mujeres con -in son siempre femeninas.' : ''], [/e$/, 'die', 'Casi todas las palabras acabadas en -e son femeninas.']];
    const r = rules.find(([re, a, t]) => t && a === o.art && re.test(n));
    const es = shortEs(o), ge = /^la /.test(es) ? 'femenino' : /^el /.test(es) ? 'masculino' : '';
    let t = `«${esc(o.sg)}» es ${Z.G_ES[o.art]}.`; if (r) t += ' ' + r[2]; else if (ge && ge !== Z.G_ES[o.art]) t += ` No te fíes del español: «${esc(es)}» es ${ge}.`; void v; return t;
  }
  function wordWhy(o, mine, l) {
    const m = Z.norm(mine, l); if (!m) return '';
    const h = Z.wordIds.find(i => i !== o.id && (l === 'de' ? Z.nDe(it(i).de) === m || Z.nDe(it(i).sg || '#') === m.replace(/^(der|die|das|ein|eine) /, '') : Z.esForms(it(i)).some(f => Z.nEs(f) === m)));
    return h ? (l === 'de' ? `«${esc(it(h).de)}» significa «${esc(shortEs(it(h)))}».` : `«${esc(shortEs(it(h)))}» se dice «${esc(it(h).de)}».`) : o.noun && l === 'de' ? `Es ${Z.G_ES[o.art]}${o.pl !== '-' ? ' y el plural es «die ' + esc(o.pl) + '»' : ''}.` : '';
  }
  function conjInfo() {
    const v = Z.verbs[x.v], a = Z.conjAns(x), P = x.t === 'perf' ? 'er' : ['ich', 'du', 'er', 'wir', 'ihr', 'sie'][x.p];
    let why = x.t === 'perf' ? (v.aux === 'ist' ? 'Lleva «sein» porque indica movimiento o cambio de estado.' : 'Lleva «haben», como la mayoría de los verbos.') : '';
    if (x.t === 'perf' && ['sein', 'bleiben'].includes(v.inf)) why = `«${v.inf}» forma el Perfekt con «sein».`;
    const f = x.t === 'pres' ? v.pres : x.t === 'past' ? v.past : null;
    if (f) why = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'].map((p, i) => (i === x.p ? '<mark>' : '') + p + ' ' + esc(f[i]) + (i === x.p ? '</mark>' : '')).join(', ') + '.';
    return { sol: P + ' ' + esc(a), es: v.inf + ': ' + v.es, why, tts: P + ' ' + a };
  }

  /* ---------- resultado ---------- */
  const YES = ['¡Eso es!', '¡Muy bien!', '¡Perfecto!', '¡Bien visto!', 'Genau!', 'Richtig!'], NO = ['No es eso', 'Todavía no', 'Esta se resiste'];
  function done(ok, r) {
    state = 1; const sp = el(); s.ms += sp; const e = Z.make.est(x);
    if (!isTest() && sp > 700) st.S.pace = Math.max(.7, Math.min(1.8, st.S.pace * .97 + Math.min(3, sp / 1000 / e) * .03));
    const inp = $('#inp'); if (inp) { inp.readOnly = true; inp.blur(); }
    const key = x.id, o = it(key), before = o && st.S.srs[key] ? st.S.srs[key].slice() : null, eb = o && st.S.err[key] ? Object.assign({}, st.S.err[key]) : null;
    if (o && x.k !== 'pairs') { if (!(isTest() && s.skip && ok)) st.grade(key, ok, !!r.typo || x.k === 'art', s.type === 'err'); if (s.lv && ok && st.S.srs[key] && st.S.srs[key][0] < 7) { st.S.srs[key][0] = 7; st.S.srs[key][2] = Z.todayN() + 7; } }
    const tr = x.k === 'art' ? 'a:' + x.id : x.k === 'conj' ? 'v:' + x.v + ':' + x.t + ':' + x.p : x.k === 'case' ? x.key : s.type === 'orden' ? 'o:' + x.id : s.type === 'oido' ? 'l:' + x.id : '';
    if (tr) st.S.tr[tr] = ok ? Math.max(0, (st.S.tr[tr] || 0) - 1) : Math.min(5, (st.S.tr[tr] || 0) + 2);
    if (ok) { s.ok++; if (!x.rep) s.xp++; } else {
      s.bad++; if (!r.pairs) s.miss.push({ sol: r.sol, es: r.es, why: r.why });
      if (!isTest() && !r.pairs && (x.rep || 0) < 2) { const c = Object.assign({}, x, { rep: (x.rep || 0) + 1 }); delete c.rv; delete c.op; if (c.o && c.k !== 'art') c.o = Z.shuf(c.o); if (c.b) c.b = Z.shuf(c.b); s.q.push(c); }
    }
    s.last = !ok && r.ak ? { id: key, ak: r.ak, norm: Z.norm(r.mine || '', lang()), srs: before, err: eb, rep: !isTest() && (x.rep || 0) < 2 } : null;
    if (s.lv) Z.make.levelNext(s, ok);
    t0 = Date.now(); hid = 0; // leer la corrección también cuenta
    st.save();
    persist();
    s.run = ok ? (s.run || 0) + 1 : 0; app.classList.add(ok ? 'r-ok' : 'r-ko'); humor(ok ? 'guau' : 'uy'); ok ? Z.audio.ok(s.run) : Z.audio.ko(); if (ok && s.run % 10 === 0) F.zas(s.run); if (ok) F.toc();
    if (r.tts && Z.canHear()) setTimeout(() => state === 1 && Z.audio.say(r.tts), ok ? 260 : 420);
    const n = x.rep || 0;
    const head = r.pairs ? (ok ? U_(YES) : '¡Hecho!') : ok ? (r.typo ? '¡Bien! Ojo con una letra' : n ? '¡Ahora sí!' : U_(YES)) : r.skip ? 'Apréndela ahora' : U_(NO);
    const deSol = r.sol && (['gap', 'gapt', 'gapw', 'case', 'dlg'].includes(x.k) || (x.k === 'lis' && x.m !== 'mc') || ((x.k === 'type' || x.k === 'tiles') && (it(x.id).k === 's' || x.x || x.k === 'tiles'))), toDe = x.d !== 'de-es';
    if (deSol && toDe && !/<mark/.test(r.sol)) r.sol = `<span class="fr">${U.rol(plain(r.sol))}</span>`; else if (deSol && !toDe && r.es) r.es2 = `<span class="fr">${U.rol(r.es)}</span>`;
    let tu = ''; if (!ok && r.mine && r.best && !r.skip) { const l = lang(), B = Z.words(r.best).map(w => Z.norm(w, l)); tu = `<p class="tu">Tú: ${Z.words(r.mine).map(w => { const k = B.indexOf(Z.norm(w, l)); if (k >= 0) { B[k] = null; return esc(w); } return `<s>${esc(w)}</s>`; }).join(' ')}</p>`; }
    const sol = r.sol && (!ok || r.typo || r.es) ? `<div class="row">${r.tts ? U.spk(r.tts) : ''}<div class="grow"><p class="sol">${r.sol}</p>${r.es ? `<p class="mute">${r.es2 || esc(r.es)}</p>` : ''}</div></div>` : '';
    const why = r.why && (!ok || r.typo || (x.k !== 'gap' && x.k !== 'gapt' && x.k !== 'case' && x.k !== 'conj') || x.rep) ? `<p class="why">${r.why}</p>` : '';
    const pr = r.pairs && !ok ? `<p class="why">${x.bad.map(i => `${U.gen(it(i))}: ${esc(shortEs(it(i)))}`).join('<br>')}</p>` : '';
    $('.foot').outerHTML = `<div class="fb ${ok || r.pairs ? 'g' : 'b'}"><h3>${head}</h3>${tu}${sol}${why}${pr}<button class="btn ${ok || r.pairs ? 'ok' : 'ko'}" data-a="next">Continuar</button>${r.extra || ''}</div>`;
    const c = $('.opt.ok'); if (c) c.scrollIntoView({ block: 'nearest' });
  }
  const plain = h => h.replace(/<[^>]+>/g, '').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const U_ = a => a[Math.floor(Math.random() * a.length)];

  /* ---------- final ---------- */
  function finish(timeUp) {
    clearInterval(tick); if (!s) return; const f = s; Z.audio.stop(); U.close();
    const secs = Math.min(LIM[f.len], f.ms / 1000), ans = f.ok + f.bad; let head = '', sub = '', mood = 'feliz', pass = true;
    f.xp += f.len === 5 ? 6 : 3; if (!f.bad && ans > 5) f.xp += 2;
    if (f.type === 'level') return levelEnd(f, secs);
    if (f.type === 'test') {
      const p = Math.round(f.ok / f.q.length * 100); pass = p >= 80;
      if (pass) { f.xp += 10; if (f.skip) st.skipSection(f.s); st.setTest(f.s, { ok: 1, p: Math.max(p, ((st.testOf(f.s) || {}).skip ? 0 : (st.testOf(f.s) || {}).p) || 0), d: Z.today() }); }
      else if (!f.skip) { if (!st.tested(f.s)) st.setTest(f.s, { ok: 0, p, d: Z.today() }); }
      const nx = Z.sections[f.s + 1];
      head = pass ? (f.skip ? '¡Prueba superada!' : '¡Control superado!') : 'Todavía no';
      sub = `${p} % de aciertos. ` + (pass ? (nx ? `Se abre la línea ${nx.line}: ${nx.t}.` : 'Has completado todo el recorrido.') : `Hace falta un 80 %. ${f.skip ? 'Lo mejor es hacer las estaciones de esta línea.' : 'Repasa los fallos y repítelo cuando quieras. Ya puedes seguir adelante.'}`) + (timeUp ? ' Se acabó el tiempo.' : ''); mood = pass ? 'guau' : 'uy';
    } else {
      const acc = ans ? f.ok / ans : 1; mood = acc > .7 ? 'guau' : 'feliz';
      head = acc === 1 ? '¡Sin un solo fallo!' : acc > .8 ? '¡Muy buen trabajo!' : '¡Hecho!';
      if (f.type === 'lesson') { const was = st.lessonDone(f.u, f.l); f.parts.forEach(p => st.setPart(f.u, f.l, p)); const d = st.lessonDone(f.u, f.l);
        for (const p of f.parts) { for (const e of Z.make.part(f.u, f.l, p)) if (e.k === 'new' && st.level(e.id) < 0) st.S.srs[e.id] = [0, 2.3, Z.todayN(), 0, 0]; }
        sub = d ? (st.unitDone(f.u) && !was ? `Has completado la estación «${esc(f.title)}».` : 'Lección completada.') : 'Media lección hecha. Otra sesión de 2 min y la completas.'; }
      if (timeUp) sub += ' Se acabó el tiempo: lo que faltaba pasa a tus repasos.';
    }
    const r = st.addSession(f.xp, secs, f.ok, f.bad, f.type), S = st.S; st.save(); Z.ses.save(null);
    const seen = new Set(), ms = f.miss.filter(m => m.sol && !seen.has(m.sol) && seen.add(m.sol)).slice(0, 8);
    const nw = [...new Set(f.q.filter(e => e.k === 'new').map(e => e.id))], done1 = f.type === 'lesson' && st.unitDone(f.u);
    app.className = 'play'; app.innerHTML = `<div class="end"><section class="hero">${done1 ? '' : ''}<h1>${head}</h1>${sub ? `<p>${sub}</p>` : ''}<div class="can">${F.perro(mood, 120 + Math.round((ans ? f.ok / ans : 1) * 110))}</div></section><div class="lista">
${done1 ? `<div><h3>Lo que ya sabes</h3><p style="font-size:18px">${esc(Z.units[f.u].goal)}.</p></div>` : ''}
${ms.length ? `<div class="miss"><h3>Míralo otra vez</h3><ul>${ms.map(m => `<li><span class="grow"><b>${m.sol}</b><span class="mute">${esc(m.es || '')}</span>${m.why ? `<p class="sm" style="margin-top:4px">${m.why}</p>` : ''}</span></li>`).join('')}</ul></div>` : ''}
${nw.length ? `<div><h3>Te llevas ${U.pl(nw.length, 'palabra', 'palabras')}</h3><ul class="wl">${nw.map(i => `<li>${U.spk(it(i).de)}<span class="grow"><b>${U.gen(it(i))}</b><span class="mute">${esc(shortEs(it(i)))}</span></span></li>`).join('')}</ul></div>` : ''}
<div class="dato" style="flex-wrap:wrap"><span><b>${ans ? Math.round(f.ok / ans * 100) : 100} %</b> de aciertos</span><span><b>${mmss(secs)}</b> min</span><span><b>+<span id="xp">${f.xp}</span></b> XP${r.goal ? ', objetivo hecho' : ''}</span></div>${r.up ? `<div class="row d" style="font-size:19px"><span style="width:30px">${I.fire.replace('<svg', '<svg width="30"')}</span>${S.streak === 1 ? 'Primer día seguido' : S.streak + ' días seguidos'}</div>` : ''}</div></div>
<div class="foot" style="display:grid;gap:9px"><button class="btn" data-a="home">Terminar</button><button class="btn alt" data-a="again" data-v="${S.set.len}">Otra de ${S.set.len} min</button></div>`;
    F.sube($('#xp'), f.xp); U.tint();
    s = null; Z.playing = false; Z.lastEnd = { type: f.type, secs, n: f.q.length, n0: f.n0, timeUp: !!timeUp, pass };
    Z.audio.win();
  }
  function levelEnd(f, secs) {
    const u = Math.min(f.lv.lo + 1, Z.units.length - 1), U1 = Z.units[u], S = st.S; st.startAt(u); st.addSession(f.xp, secs, f.ok, f.bad); st.save(); Z.ses.save(null);
    app.className = 'play'; app.innerHTML = `<div class="end"><section class="hero"><h1>${u ? 'Empiezas en «' + esc(U1.t) + '»' : 'Empezamos por el principio'}</h1><p>${u ? `Línea ${Z.sections[U1.sec].line}, estación ${u + 1} de ${Z.units.length}. Te saltas ${U.pl(u, 'estación', 'estaciones')}, pero siguen abiertas por si quieres hacerlas.` : 'Irá rápido: lo que ya te suena te costará muy poco.'}</p><div class="can">${F.perro('guau', 90 + u * 5)}</div></section><div class="lista">
<div class="dato"><span><b>${f.ok} de ${f.ok + f.bad}</b> aciertos</span><span><b>${mmss(secs)}</b> min</span></div>
${u ? '<p>Las palabras de lo que te saltas irán saliendo en los repasos, unas pocas cada día. Así aparece lo que falte, sobre todo artículos y terminaciones.</p>' : ''}</div></div>
<div class="foot" style="display:grid;gap:9px"><button class="btn" data-a="home">Ver mi ruta</button>${u ? `<button class="btn alt" data-a="startat" data-v="${u - 1}">Mejor una estación antes</button>` : ''}</div>`;
    void S; s = null; Z.playing = false; Z.lastEnd = { type: 'level', secs, u, n0: f.ok + f.bad }; Z.audio.win(); U.tint();
  }
  Z.dbg = () => ({ s, x, state }); // para las pruebas automáticas
})(window);
