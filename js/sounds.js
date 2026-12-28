/* Zack · sonidos: distinguir, entender y repetir. Se abre con Z.sounds.open(). Datos en data/sounds.js */
(function (G) {
  'use strict';
  const Z = G.Z, D = document, st = Z.store, A = Z.audio;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const one = a => a[Math.floor(Math.random() * a.length)];
  const CSS = `
#zs{position:fixed;inset:0;z-index:15;background:var(--bg);color:var(--ink);font-family:var(--body);display:flex;flex-direction:column;--zb:var(--btn,var(--ink));--zo:var(--on-btn,var(--bg))}
#zs *{box-sizing:border-box}
#zs h1,#zs h2,#zs b{font-family:var(--disp)}#zs p{margin:0}
.zs-top{display:flex;align-items:center;gap:12px;padding:calc(var(--st) + 10px) 14px 8px}
.zs-x{width:44px;height:44px;display:grid;place-items:center;color:var(--mute);flex:none}.zs-x svg{width:24px}
.zs-bar{flex:1;height:8px;border-radius:4px;background:var(--soft);overflow:hidden}.zs-bar i{display:block;height:100%;background:var(--zb);border-radius:4px;transition:width .3s}
.zs-cnt{min-width:46px;text-align:right;color:var(--mute);font:700 15px var(--disp);font-variant-numeric:tabular-nums}
.zs-body{flex:1;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:6px 20px 22px;display:flex;flex-direction:column}
.zs-body>*{flex:none}.zs-body::-webkit-scrollbar{display:none}
.zs-body h1{font-size:30px;font-weight:800;margin:0 0 8px}.zs-body h2{font-size:24px;font-weight:800;line-height:1.2;margin:0 0 16px}
.zs-mute{color:var(--mute);font-size:15.5px;line-height:1.4}
.zs-note{background:var(--soft);border-radius:18px;padding:14px 16px;margin-top:14px;font-size:15.5px;line-height:1.45}.zs-note b{display:block;margin-bottom:3px;font-size:16.5px}
.zs-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;min-height:58px;padding:10px 18px;border-radius:20px;background:var(--zb);color:var(--zo);font:800 19px/1.15 var(--disp)}
.zs-btn small{font:600 13.5px var(--body);opacity:.8;margin-top:2px}.zs-btn.alt{background:var(--soft);color:var(--ink)}.zs-btn:active{transform:scale(.98)}
.zs-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.zs-list{margin-top:18px}
.zs-it{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:12px 0;min-height:68px;border-bottom:1px solid var(--line)}
.zs-it:last-child{border:0}.zs-it>span:nth-child(2){flex:1;min-width:0}
.zs-l{flex:none;width:76px;font:800 19px/1.1 var(--disp);white-space:nowrap}
.zs-it b{display:block;font-size:17px;font-weight:700}.zs-it small{display:block;color:var(--mute);font-size:14.5px;line-height:1.3}
.zs-lv{flex:none;display:flex;gap:3px}.zs-lv i{width:7px;height:7px;border-radius:50%;background:var(--line)}.zs-lv i.on{background:var(--ink)}
.zs-how{margin:4px 0 0;padding:0;list-style:none;counter-reset:n}.zs-how li{counter-increment:n;position:relative;padding:0 0 12px 38px;font-size:17.5px;line-height:1.4}
.zs-how li:before{content:counter(n);position:absolute;left:0;top:0;width:26px;height:26px;border-radius:50%;background:var(--soft);font:800 14px/26px var(--disp);text-align:center}
.zs-lips{display:flex;align-items:center;gap:14px;margin:0 0 16px;font-size:15.5px;color:var(--mute)}.zs-lips svg{width:78px;height:58px;flex:none;color:var(--ink)}
.zs-pair{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px}
.zs-w{min-height:76px;border-radius:18px;background:var(--card);border:2px solid var(--line);padding:10px 12px;text-align:center;overflow-wrap:break-word}
.zs-w b{display:block;font-size:21px;font-weight:800}.zs-w small{color:var(--mute);font-size:14px;line-height:1.25;display:block}
.zs-w.on,.zs-o.on{border-color:var(--ink)}
.zs-play{display:flex;justify-content:center;align-items:center;gap:16px;margin:14px 0 24px}
.zs-spk{width:96px;height:96px;border-radius:50%;background:var(--zb);color:var(--zo);display:grid;place-items:center;transition:transform .15s}.zs-spk svg{width:44px;height:44px}
.zs-spk.s{width:66px;height:66px;background:var(--soft);color:var(--ink)}.zs-spk.s svg{width:32px;height:32px}.zs-spk:active{transform:scale(.94)}.zs-spk.on{transform:scale(1.06)}
.zs-os{display:grid;gap:10px}.zs-o{min-height:62px;padding:12px 18px;border-radius:20px;background:var(--card);border:2px solid var(--line);font:700 19px/1.25 var(--disp);text-align:left}
.zs-os.two{grid-template-columns:1fr 1fr}.zs-os.two .zs-o{text-align:center;min-height:92px;font-size:22px;padding:10px 8px;overflow-wrap:break-word}
.zs-o small{display:block;font:500 14px/1.25 var(--body);color:var(--mute);margin-top:3px}
.zs-o.ok{border-color:var(--ok);background:var(--okbg)}.zs-o.ko{border-color:var(--ko);background:var(--kobg)}
.zs-foot{padding:12px 20px calc(var(--sb) + 14px)}
.zs-fb{border-radius:24px 24px 0 0;padding:16px 20px calc(var(--sb) + 14px)}.zs-fb.g{background:var(--okbg)}.zs-fb.b{background:var(--kobg)}
.zs-fb>b{font-size:21px;font-weight:800;display:block;margin-bottom:4px}.zs-fb.g>b{color:var(--ok)}.zs-fb.b>b{color:var(--ko)}.zs-fb p{font-size:16.5px;line-height:1.4}.zs-fb .zs-btn{margin-top:12px}
.zs-big{font:800 32px/1.2 var(--disp);text-align:center;margin:18px 0 6px;overflow-wrap:break-word}
.zs-c{text-align:center}
.zs-ses .zs-top{background:var(--card)}.zs-st{flex:1 0 auto!important;display:flex;flex-direction:column;justify-content:center;background:var(--card);margin:-6px -20px 18px;padding:14px 20px 22px;border-radius:0 0 34px 34px}.zs-st h2{text-align:center;margin:0 0 10px}.zs-st .zs-play{margin:14px 0 6px}
.zs-rec{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.zs-rec .zs-btn{font-size:16.5px;min-height:54px}.zs-rec .live{background:var(--ko);color:var(--bg)}
.zs-nums{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin:18px 0;text-align:center}.zs-nums b{display:block;font-size:28px;font-weight:800}.zs-nums span{font-size:14px;color:var(--mute)}`;
  const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>';
  const SPK = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.500a5 5 0 0 1 0 7M18.500 6a8.500 8.500 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>';
  const SNAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 19h15c3 0 4-2 4-5V9M21 9l1-3M19 9l-1-3M15 13a5.500 5.500 0 1 0-6 6"/><path d="M12 13.500a2.500 2.500 0 1 0-2.500 2.500"/></svg>';
  const lips = l => l ? `<div class="zs-lips"><svg viewBox="0 0 78 58" aria-hidden="true"><ellipse cx="39" cy="29" rx="${l[0] / 2 + 9}" ry="${l[1] / 2 + 9}" fill="none" stroke="currentColor" stroke-width="7"/></svg><span>${esc(l[2])}</span></div>` : '';

  let root = null, ses = null, run = 0, rec = null;
  const list = () => Z.soundList || [], get = id => list().find(s => s.id === id);
  /* progreso: S.snd[id] = { n sesiones, l nivel de 0 a 4, t último día, m { pareja: fallos } } */
  const P = id => { const S = st.S; if (!S.snd || typeof S.snd !== 'object') S.snd = {}; return S.snd[id] || { n: 0, l: 0, t: 0, m: {} }; };
  const put = (id, f) => { const p = P(id); p.m = p.m || {}; f(p); st.S.snd[id] = p; };
  const mode = () => !A.has() ? 'none' : !st.S.set.audio ? 'off' : Date.now() < (st.S.set.mute || 0) ? 'mute' : 'ok';
  const hear = () => mode() === 'ok';

  /* reproduce una o dos palabras seguidas; si iOS no avisa del final, sigue igualmente */
  function play(words, slow, el) {
    const my = ++run; A.stop(); let i = 0;
    const next = () => {
      if (my !== run || !root) return;
      if (i >= words.length) { if (el) el.classList.remove('on'); return; }
      const w = words[i++]; let gone = 0, tm = 0;
      const go = () => { if (gone) return; gone = 1; clearTimeout(tm); setTimeout(next, i < words.length ? 380 : 0); };
      if (el) el.classList.add('on');
      if (!A.say(w, slow, on => { if (!on) go(); })) { if (el) el.classList.remove('on'); return; }
      tm = setTimeout(go, 1800 + w.length * (slow ? 260 : 130));
    };
    next();
  }
  const speak = (t, slow) => `<button class="zs-spk ${slow ? 's' : ''}" data-z="say" data-w="${esc(t)}" ${slow ? 'data-slow="1"' : ''} aria-label="${slow ? 'Escuchar despacio' : 'Escuchar'}">${slow ? SNAIL : SPK}</button>`;

  /* ---------- lista ---------- */
  function paint(body, foot, top) {
    root.classList.toggle('zs-ses', !!top);
    root.innerHTML = `<div class="zs-top"><button class="zs-x" data-z="${top ? 'quit' : 'close'}" aria-label="Cerrar">${X}</button>${top || ''}</div><div class="zs-body">${body}</div>${foot || ''}`;
  }
  const CREDIT = 'La voz es sintética. Sirve de guía, pero no siempre es perfecta: si puedes, escucha también a personas que hablen alemán.';
  function home() {
    ses = null; stopRec(); A.stop(); run++;
    const m = mode();
    const warn = m === 'none' ? `<div class="zs-note"><b>No encuentro una voz alemana</b>Sin ella no puedes hacer los ejercicios de oído, pero sí aprender cómo se hace cada sonido y cómo se lee. Para añadir una voz, ve a Ajustes del iPhone, Accesibilidad, Lectura y selección, Voces, Alemán. Después cierra Zack y vuelve a abrirla.</div>`
      : m === 'off' ? `<div class="zs-note"><b>Tienes la voz apagada</b>Actívala para poder escuchar.<button class="zs-btn" style="margin-top:12px" data-z="voice">Activar la voz</button></div>`
        : m === 'mute' ? `<div class="zs-note"><b>Dijiste que ahora no podías escuchar</b>Mientras tanto verás solo los ejercicios sin sonido.<button class="zs-btn" style="margin-top:12px" data-z="voice">Ya puedo escuchar</button></div>` : '';
    paint(`<h1>Sonidos</h1><p class="zs-mute">Aprende a distinguir y a pronunciar lo que en español no existe. Las sesiones mezclan los sonidos que peor llevas.</p>${warn}
<div class="zs-two" style="margin-top:18px"><button class="zs-btn" data-z="mix" data-v="2">2 min<small>Mezcla</small></button><button class="zs-btn alt" data-z="mix" data-v="5">5 min<small>Mezcla</small></button></div>
<div class="zs-list">${list().map(s => { const l = P(s.id).l; return `<button class="zs-it" data-z="topic" data-v="${s.id}"><span class="zs-l">${esc(s.s)}</span><span><b>${esc(s.t)}</b><small>${esc(s.sub)}</small></span><span class="zs-lv" role="img" aria-label="Nivel ${l} de 4">${[1, 2, 3, 4].map(i => `<i class="${i <= l ? 'on' : ''}"></i>`).join('')}</span></button>`; }).join('')}</div>
<p class="zs-mute" style="margin-top:14px">${CREDIT}</p>`);
  }
  const wbtn = w => hear() ? `<button class="zs-w" data-z="say" data-w="${esc(w.de)}"><b lang="de">${esc(w.de)}</b><small>${esc(w.es)}</small></button>` : `<div class="zs-w"><b lang="de">${esc(w.de)}</b><small>${esc(w.es)}</small></div>`;
  function topic(id) {
    const s = get(id), ex = s.pairs[0];
    paint(`<h1>${esc(s.t)}</h1>${lips(s.lips)}<ol class="zs-how">${s.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol>
${ex ? `${hear() ? '<p class="zs-mute">Toca cada palabra y compara.</p>' : ''}<div class="zs-pair">${wbtn(ex[0])}${wbtn(ex[1])}</div>` : ''}
<div class="zs-note"><b>Si hablas español</b>${esc(s.es)}</div><div class="zs-note"><b>Si hablas catalán</b>${esc(s.ca)}</div>`,
      `<div class="zs-foot zs-two"><button class="zs-btn" data-z="one" data-v="2" data-id="${id}">2 min</button><button class="zs-btn alt" data-z="one" data-v="5" data-id="${id}">5 min</button></div>`);
    const x = root.querySelector('.zs-x'); x.dataset.z = 'home'; x.setAttribute('aria-label', 'Volver a la lista');
  }

  /* ---------- sesión ---------- */
  function build(ids, len) {
    const n = len === 2 ? 10 : 24, h = hear(), pool = [];
    for (const id of ids) {
      const s = get(id), m = P(id).m || {}, w = k => Math.random() - (m[k] ? .5 : 0); // antes lo que se ha fallado
      const by = (a, k) => a.map(x => [w(k(x)), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
      const ps = by(s.pairs, p => p[0].de + '/' + p[1].de), q = [];
      const rules = by(s.rules, r => r.q).map(r => ({ k: 'rule', id, r })), reps = shuf(s.rep).map(r => ({ k: 'rep', id, r }));
      if (!h) { q.push(...rules, ...reps); pool.push(q); continue; }
      const pick = ps.map(p => ({ k: 'pick', id, p, a: Math.random() < .5 ? 0 : 1 }));
      const same = shuf([...shuf(ps).slice(0, 4).map(p => ({ k: 'same', id, p, eq: 0 })), ...shuf(s.same.length ? s.same : ps).slice(0, 4).map((p, i) => ({ k: 'same', id, p: s.same.length ? p : [p[i % 2], p[i % 2]], eq: 1, hom: !!s.same.length }))]);
      while (pick.length || same.length || rules.length || reps.length) for (const a of [pick, rules, pick, same, reps, pick]) if (a.length) q.push(a.shift());
      pool.push(q);
    }
    const out = []; while (out.length < n && pool.some(q => q.length)) for (const q of pool) if (q.length && out.length < n) out.push(q.shift());
    return out;
  }
  function start(ids, len) {
    const q = build(ids, len); if (!q.length) return;
    ses = { q, i: 0, len, t0: Date.now(), ok: 0, bad: 0, rep: 0, by: {}, one: ids.length === 1 ? ids[0] : null }; show();
  }
  function mix(len) { // los flojos y los que llevan más tiempo sin salir, primero
    const day = Z.todayN(), v = s => { const p = P(s.id); return (p.n ? p.l * 3 - Math.min(9, day - p.t) - Object.keys(p.m || {}).length : 4) + Math.random() * 3; };
    start(list().map(s => [v(s), s.id]).sort((a, b) => a[0] - b[0]).slice(0, len === 2 ? 3 : 5).map(x => x[1]), len);
  }
  function show() {
    stopRec(); const s = ses, e = s.q[s.i];
    if (!e || (s.i && Date.now() - s.t0 > s.len * 6e4)) return end();
    s.done = 0;
    const top = `<div class="zs-bar"><i style="width:${s.i / s.q.length * 100}%"></i></div><span class="zs-cnt">${s.i + 1}/${s.q.length}</span>`;
    if (e.k === 'pick') {
      paint(`<div class="zs-st"><h2>¿Qué palabra oyes?</h2><div class="zs-play">${speak(e.p[e.a].de)}${speak(e.p[e.a].de, 1)}</div></div><div class="zs-os two">${e.p.map((w, i) => `<button class="zs-o" data-z="ans" data-v="${i}"><span lang="de">${esc(w.de)}</span><small>${esc(w.es)}</small></button>`).join('')}</div>`, '', top);
      play([e.p[e.a].de], false, root.querySelector('.zs-spk'));
    } else if (e.k === 'same') {
      const w = e.p[0].de + '~' + e.p[1].de;
      paint(`<div class="zs-st"><h2>Oirás dos palabras. ¿Suenan igual o distinto?</h2><div class="zs-play">${speak(w)}${speak(w, 1)}</div></div><div class="zs-os two"><button class="zs-o" data-z="ans" data-v="1">Igual</button><button class="zs-o" data-z="ans" data-v="0">Distinto</button></div>`, '', top);
      play(w.split('~'), false, root.querySelector('.zs-spk'));
    } else if (e.k === 'rule') {
      e.o = e.o || shuf([e.r.a, ...e.r.w]);
      paint(`<div class="zs-st"><h2>${esc(e.r.q)}</h2></div><div class="zs-os">${e.o.map((o, i) => `<button class="zs-o" data-z="ans" data-v="${i}">${esc(o)}</button>`).join('')}</div>`, '', top);
    } else {
      const h = hear();
      paint(`<div class="zs-st"><h2>${h ? 'Escucha y repite en voz alta' : 'Léelo en voz alta'}</h2><p class="zs-big" lang="de">${esc(e.r.de)}</p><p class="zs-mute zs-c">${esc(e.r.es)}</p>${h ? `<div class="zs-play" style="margin:20px 0 8px">${speak(e.r.de)}${speak(e.r.de, 1)}</div>` : ''}</div><div class="zs-note"><b>Fíjate</b>${esc(e.r.tip)}</div><div id="zs-r">${recBox()}</div>`,
        `<div class="zs-foot zs-two"><button class="zs-btn alt" data-z="said" data-v="0">Me cuesta</button><button class="zs-btn" data-z="said" data-v="1">Me sale</button></div>`, top);
      if (h) play([e.r.de], false, root.querySelector('.zs-spk'));
    }
  }
  function fb(ok, head, txt, words) {
    const last = ses.i + 1 >= ses.q.length;
    root.insertAdjacentHTML('beforeend', `<div class="zs-fb ${ok ? 'g' : 'b'}" role="status"><b>${head}</b>${txt ? `<p>${txt}</p>` : ''}${words && hear() ? `<p class="zs-mute" style="margin-top:8px">Toca para comparar:</p><div class="zs-pair">${words.map(wbtn).join('')}</div>` : ''}<button class="zs-btn" data-z="next">${last ? 'Terminar' : 'Seguir'}</button></div>`);
    if (st.S.set.sound) ok ? A.ok() : A.ko();
  }
  function answer(b) {
    const e = ses.q[ses.i], v = +b.dataset.v; if (ses.done) return; ses.done = 1; run++; A.stop();
    let ok, right, key;
    if (e.k === 'pick') { ok = v === e.a; right = e.a; key = e.p[0].de + '/' + e.p[1].de; }
    else if (e.k === 'same') { ok = v === e.eq; right = e.eq; key = e.eq ? '' : e.p[0].de + '/' + e.p[1].de; }
    else { ok = e.o[v] === e.r.a; right = e.o.indexOf(e.r.a); key = e.r.q; }
    root.querySelectorAll('.zs-o').forEach(o => { if (+o.dataset.v === right) o.classList.add('ok'); else if (o === b) o.classList.add('ko'); o.disabled = true; });
    const r = ses.by[e.id] = ses.by[e.id] || [0, 0]; r[ok ? 0 : 1]++; ses[ok ? 'ok' : 'bad']++;
    if (key) put(e.id, p => { if (ok) { if (p.m[key] && --p.m[key] < 1) delete p.m[key]; } else p.m[key] = Math.min(3, (p.m[key] || 0) + 1); });
    if (!ok && !e.again) ses.q.splice(Math.min(ses.q.length, ses.i + 4), 0, Object.assign({}, e, { again: 1, o: null, a: e.k === 'pick' ? (Math.random() < .5 ? 0 : 1) : e.a })); // vuelve una vez más
    st.save();
    const s = get(e.id);
    if (e.k === 'rule') fb(ok, ok ? '¡Bien!' : 'Era: ' + esc(e.r.a), esc(e.r.why));
    else if (e.k === 'pick') fb(ok, ok ? '¡Buen oído!' : 'Era «' + esc(e.p[e.a].de) + '»', ok ? '' : esc(s.how[{ ue: 2, oe: 2, ch: 1 }[e.id] || 0]), e.p);
    else if (e.eq) fb(ok, ok ? '¡Bien!' : 'Suenan igual', e.hom ? `«${esc(e.p[0].de)}» y «${esc(e.p[1].de)}» se escriben distinto y se pronuncian igual.` : `Era dos veces «${esc(e.p[0].de)}».`);
    else fb(ok, ok ? '¡Buen oído!' : 'Suenan distinto', '', e.p);
  }
  function end() {
    A.stop(); run++; const s = ses, secs = Math.min(s.len * 60 + 60, (Date.now() - s.t0) / 1000), xp = s.ok + s.rep, day = Z.todayN(), up = [];
    for (const id in s.by) { const [a, b] = s.by[id], p = a / (a + b);
      put(id, r => { r.n++; if (a + b >= 2) { if (p >= .8 && r.l < 4 && (r.t !== day || r.l < 2)) { r.l++; up.push(get(id).t); } else if (p < .5 && r.l > 0) r.l--; } r.t = day; }); }
    if (xp + s.bad > 0) st.addSession(xp, secs, s.ok, s.bad); st.save();
    if (st.S.set.sound) A.win();
    const tot = s.ok + s.bad, weak = Object.keys(s.by).sort((a, b) => s.by[b][1] - s.by[a][1])[0], w = weak && s.by[weak][1] ? get(weak) : null;
    paint(`<h1 style="margin-top:12px">Sesión terminada</h1><div class="zs-nums"><div><b>${tot ? Math.round(s.ok / tot * 100) + ' %' : '–'}</b><span>de aciertos</span></div><div><b>${s.rep}</b><span>frases repetidas</span></div><div><b>+${xp}</b><span>XP</span></div></div>
${up.length ? `<div class="zs-note"><b>Subes de nivel</b>${esc(up.join(', '))}</div>` : ''}${w ? `<div class="zs-note"><b>Lo que más te ha costado: ${esc(w.t)}</b>${esc(w.how[w.how.length - 1])}</div>` : ''}`,
      `<div class="zs-foot zs-two"><button class="zs-btn alt" data-z="more">Otra vez</button><button class="zs-btn" data-z="home">Hecho</button></div>`);
  }

  /* ---------- grabarse y comparar: el audio no sale del móvil ni se guarda ---------- */
  const canRec = () => !!(G.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  let clip = null, player = null;
  function recBox() {
    if (!canRec()) return '';
    const live = rec && rec.on;
    return `<div class="zs-rec" ${live || clip ? '' : 'style="grid-template-columns:1fr"'}><button class="zs-btn alt ${live ? 'live' : ''}" data-z="rec">${live ? 'Parar' : clip ? 'Grabar otra vez' : 'Grabarme y comparar'}</button>${live || !clip ? (live ? '<p class="zs-mute" style="align-self:center">Grabando… Habla ahora.</p>' : '') : '<button class="zs-btn alt" data-z="mine">Oírme</button>'}</div>${live || clip ? '' : '<p class="zs-mute zs-c" style="margin-top:8px">La grabación no se guarda ni sale de tu móvil.</p>'}`;
  }
  const recPaint = () => { const b = root && root.querySelector('#zs-r'); if (b) b.innerHTML = recBox(); };
  function stopRec() {
    if (player) { player.pause(); player = null; }
    if (rec) { rec.drop = 1; clearTimeout(rec.tm); try { if (rec.mr && rec.mr.state !== 'inactive') rec.mr.stop(); } catch (e) { /* ya parado */ } if (rec.str) rec.str.getTracks().forEach(t => t.stop()); rec = null; }
    if (clip) { URL.revokeObjectURL(clip); clip = null; }
  }
  async function toggleRec() {
    if (rec) { if (rec.on) rec.mr.stop(); return; }
    A.stop(); run++; stopRec();
    const r = rec = { on: 0 };
    try {
      const str = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (rec !== r) { str.getTracks().forEach(t => t.stop()); return; }
      r.str = str; const parts = [], mr = r.mr = new MediaRecorder(str);
      mr.ondataavailable = ev => { if (ev.data && ev.data.size) parts.push(ev.data); };
      mr.onstop = () => { str.getTracks().forEach(t => t.stop()); clearTimeout(r.tm); if (r.drop || rec !== r) return; rec = null; if (parts.length) clip = URL.createObjectURL(new Blob(parts, { type: mr.mimeType || 'audio/mp4' })); recPaint(); if (clip) mine(); };
      mr.start(); r.on = 1; r.tm = setTimeout(() => { if (mr.state !== 'inactive') mr.stop(); }, 8000); recPaint();
    } catch (e) {
      if (r.str) r.str.getTracks().forEach(t => t.stop()); if (rec === r) rec = null;
      const b = root && root.querySelector('#zs-r'); if (b) b.innerHTML = '<p class="zs-mute zs-c" style="margin-top:12px">No puedo usar el micrófono. No pasa nada: repite en voz alta y compara de oído.</p>';
    }
  }
  function mine() { if (!clip) return; A.stop(); run++; if (player) player.pause(); player = new Audio(clip); const p = player.play(); if (p && p.catch) p.catch(() => { /* habrá que tocar «Oírme» */ }); }

  /* ---------- abrir, cerrar y toques ---------- */
  function tap(ev) {
    const b = ev.target.closest('[data-z]'); ev.stopPropagation(); if (!b || !root.contains(b)) return;
    const v = b.dataset.v;
    switch (b.dataset.z) {
      case 'close': return close();
      case 'home': return home();
      case 'quit': return home();
      case 'topic': return topic(v);
      case 'one': return start([b.dataset.id], +v);
      case 'mix': return mix(+v);
      case 'more': return ses.one ? start([ses.one], ses.len) : mix(ses.len);
      case 'voice': st.S.set.audio = true; st.S.set.mute = 0; st.save(); return home();
      case 'say': if (rec && rec.on) return; if (player) player.pause(); return play(b.dataset.w.split('~'), !!b.dataset.slow, b);
      case 'ans': return answer(b);
      case 'next': ses.i++; return show();
      case 'said': if (ses.done) return; ses.done = 1; if (+v) ses.rep++; else { ses.rep++; const e = ses.q[ses.i]; if (!e.again) ses.q.splice(Math.min(ses.q.length, ses.i + 4), 0, Object.assign({}, e, { again: 1 })); } ses.i++; return show();
      case 'rec': return toggleRec();
      case 'mine': return mine();
    }
  }
  const hide = () => { if (D.hidden && root) { A.stop(); run++; if (rec) { stopRec(); recPaint(); } } };
  function open() {
    if (root) return;
    if (!D.getElementById('zs-css')) { const c = D.createElement('style'); c.id = 'zs-css'; c.textContent = CSS; D.head.appendChild(c); }
    root = D.createElement('div'); root.id = 'zs'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Sonidos');
    root.addEventListener('click', tap); D.addEventListener('visibilitychange', hide); D.body.appendChild(root); home();
  }
  function close() {
    stopRec(); A.stop(); run++; ses = null; D.removeEventListener('visibilitychange', hide); root.remove(); root = null;
    if (Z.ui && Z.ui.render) Z.ui.render(true);
  }
  Z.sounds = { open, close, sub: () => { const n = list().filter(s => (st.S.snd || {})[s.id] && st.S.snd[s.id].l >= 3).length; return n ? n + ' de ' + list().length + ' sonidos dominados' : 'Distingue y pronuncia ü, ö, ich, z…'; } };
})(window);
