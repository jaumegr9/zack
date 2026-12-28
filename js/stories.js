/* Zack · historias: leer y escuchar textos cortos por niveles. Pantalla propia; solo usa las variables de color de app.css */
(function (G) {
  'use strict';
  const Z = G.Z, st = Z.store, D = document;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sv = (p, f) => `<svg viewBox="0 0 24 24" fill="${f ? 'currentColor' : 'none'}" ${f ? '' : 'stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${p}</svg>`;
  const I = {
    x: sv('<path d="M5 5l14 14M19 5L5 19"/>'), back: sv('<path d="M15 4l-8 8 8 8"/>'), ok: sv('<path d="M5 12.5l5 5L19.5 7"/>'),
    play: sv('<path d="M7 4.5v15l12.5-7.5z"/>', 1), stop: sv('<rect x="6" y="6" width="12" height="12" rx="2"/>', 1),
    snail: sv('<path d="M2 19h15c3 0 4-2 4-5V9M21 9l1-3M19 9l-1-3M15 13a5.5 5.5 0 1 0-6 6"/><path d="M12 13.5a2.5 2.5 0 1 0-2.5 2.5"/>'),
    es: sv('<path d="M4 5h9M8.500 3v2M11 5c-1 4-3.500 6.500-7 8M6 8c1 2.500 3 4 5.500 5M12 20l4-10 4 10M13.500 17h5"/>'), q: sv('<path d="M8 8.500a4 4 0 1 1 5.800 3.600C12.500 12.800 12 13.500 12 15"/><path d="M12 19.500v.1"/>'),
    eye: sv('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>')
  };
  const CSS = `
#hs{--b:var(--btn,var(--sun));--bt:var(--on-btn,var(--on-sun));--sg:var(--stage,var(--soft));--sr:var(--strong,var(--ink));position:fixed;inset:0;z-index:15;background:var(--bg);color:var(--ink);display:none;flex-direction:column}#hs.on{display:flex}
#hs *{box-sizing:border-box}#hs svg{width:24px;height:24px;display:block}#hs button{font-family:inherit;color:inherit}
.hs-s{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;position:relative}.hs-s::-webkit-scrollbar{display:none}
.hs-top{background:var(--sg);padding:calc(var(--st) + 6px) 20px 26px;border-radius:0 0 32px 32px}
.hs-h{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 -10px 10px;min-height:48px}
.hs-ic{flex:none;width:48px;height:48px;border-radius:24px;display:grid;place-items:center}.hs-ic:active{background:var(--soft)}
.hs-top h1{font:900 38px/1.04 var(--disp);letter-spacing:-.01em;margin:0;text-wrap:balance}.hs-top p{font-size:17px;line-height:1.4;margin:10px 0 0}
.hs-btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:60px;padding:12px 18px;border-radius:20px;font:800 19px/1.2 var(--disp)!important;background:var(--b);color:var(--bt)!important;margin-top:18px;transition:transform .12s}.hs-btn:active{transform:scale(.98)}
.hs-btn.alt{background:var(--soft);color:var(--ink)!important;margin-top:10px}.hs-btn[disabled]{opacity:.6}
.hs-in{padding:22px 20px calc(var(--sb) + 28px)}
.hs-in h2{font:900 24px/1.15 var(--disp);margin:30px 0 10px}.hs-in h2:first-child{margin-top:0}
.hs-gr{background:var(--card);border-radius:24px;padding:6px 0}
.hs-it{display:flex;align-items:flex-start;gap:14px;width:100%;text-align:left;padding:12px 16px;min-height:60px;border-radius:20px}.hs-it:active{background:var(--soft)}
.hs-n{flex:none;width:30px;font:900 20px/24px var(--disp);text-align:center;color:var(--mute)}.hs-it.done .hs-n{color:var(--ok)}.hs-it .hs-n svg{margin:0 auto}
.hs-it>div{flex:1}.hs-it b{display:block;font:800 18px/24px var(--disp)}.hs-it small{display:block;font-size:15px;line-height:1.35;color:var(--mute)}.hs-it.next .hs-n{color:var(--sr)}
.hs-u{font:700 14px/24px var(--disp);color:var(--mute)}
.hs-tx{padding:14px 12px 40px}
.hs-l{padding:9px 10px;border-radius:18px;transition:background .2s}.hs-l.now{background:var(--sg)}
.hs-w{font:800 15px/1.3 var(--disp);color:var(--sr);display:block}
.hs-de{font:500 21px/1.5 var(--body);margin:0}.hs-de button{font:inherit;padding:0;border-radius:5px;display:inline}.hs-de button.x{text-decoration:underline dotted var(--mute) 1.5px;text-underline-offset:5px}.hs-de button.sel{background:var(--ink);color:var(--bg)!important;box-shadow:0 0 0 3px var(--ink)}
.hs-es{font-size:16.5px;line-height:1.4;color:var(--mute);margin:2px 0 0}
.hs-hid .hs-de{filter:blur(8px);opacity:.5}.hs-hid .hs-de button{pointer-events:none}
.hs-bar{display:grid;grid-template-columns:1fr 1fr 76px 1fr 1fr;align-items:center;gap:2px;padding:10px 8px calc(var(--sb) + 8px);background:var(--card);border-radius:28px 28px 0 0;position:relative}.hs-bar.two{grid-template-columns:1fr 1fr}
.hs-bar button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:58px;border-radius:18px;font:700 13.5px/1.1 var(--disp)!important;color:var(--mute)!important}.hs-bar button.on{background:var(--sg);color:var(--ink)!important}
.hs-bar .hs-go{width:68px;height:68px;border-radius:34px;justify-self:center;background:var(--b);color:var(--bt)!important;transition:transform .12s}.hs-bar .hs-go.on{background:var(--b);color:var(--bt)!important}.hs-go:active{transform:scale(.94)}.hs-bar .hs-go svg{width:30px!important;height:30px!important}
.hs-pop{position:absolute;left:0;right:0;bottom:0;background:var(--card);border-radius:32px 32px 0 0;box-shadow:0 -12px 40px rgba(0,0,0,.18);padding:22px 20px calc(var(--sb) + 18px);visibility:hidden;transform:translateY(102%);transition:transform .22s cubic-bezier(.2,.8,.2,1),visibility 0s .22s}.hs-pop.on{visibility:visible;transform:none;transition:transform .22s cubic-bezier(.2,.8,.2,1)}
.hs-pop h2{font:900 34px/1.1 var(--disp);margin:0;overflow-wrap:anywhere}.hs-pop p{margin:4px 0 0;font-size:19px;line-height:1.35}.hs-pop .r{display:flex;align-items:flex-start;gap:14px}.hs-pop .r>div{flex:1}.hs-pop .inf{font-size:16px;color:var(--mute)}
.hs-pop .d{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:10px;margin-top:18px}.hs-pop .hs-btn{margin:0}.hs-spk{flex:none;width:56px;height:56px;border-radius:28px;background:var(--b);color:var(--bt)!important;display:grid;place-items:center}
.hs-dots{display:flex;gap:6px;flex:1}.hs-dots i{height:8px;flex:1;border-radius:4px;background:var(--ink);opacity:.16}.hs-dots i.f{opacity:1;background:var(--sr)}
.hs-top.q{min-height:34vh;display:flex;flex-direction:column}.hs-top.q h1{font-size:31px;line-height:1.12;margin-top:auto}
.hs-o{display:block;width:100%;min-height:62px;padding:14px 18px;margin-bottom:10px;border-radius:20px;background:var(--card);text-align:left;font:700 19px/1.25 var(--disp)!important}.hs-o:active{transform:scale(.985)}
.hs-o.ok{background:var(--okbg);box-shadow:inset 0 0 0 2.5px var(--ok)}.hs-o.ko{background:var(--kobg);box-shadow:inset 0 0 0 2.5px var(--ko)}.hs-o[disabled]{opacity:1}
.hs-why{padding:8px 4px 0}.hs-why b{font:900 21px var(--disp)}.hs-why p{margin:3px 0 0;font-size:17.5px;line-height:1.4}
.hs-dog svg{width:auto!important;height:112px!important;margin:0 0 12px}
.hs-v{list-style:none;padding:8px 18px;margin:0;background:var(--card);border-radius:24px}.hs-v li{padding:9px 0;display:flex;justify-content:space-between;gap:16px}.hs-v b{font:800 18px/1.3 var(--disp)}.hs-v span{text-align:right;color:var(--mute)}
@media(prefers-reduced-motion:reduce){#hs *{transition:none!important}}
`;
  let box = null, S = null, tok = 0, slow = false, tr = false, hid = false, t0 = 0, spent = 0;
  const data = () => Z.storyList || [];
  const prog = () => { const o = st.S; if (!o.st || typeof o.st !== 'object') o.st = {}; return o.st; };
  const get = id => { const p = prog(); return p[id] && typeof p[id] === 'object' ? p[id] : {}; };
  const set = (id, o) => { prog()[id] = Object.assign({}, get(id), o); st.save(); };
  const unitOf = s => Z.units.findIndex(u => u.id === s.u);
  const ready = s => { const u = unitOf(s); return u < 0 || st.unitDone(u) || u < st.front(); };
  const voice = () => !!(Z.audio.has() && st.S.set.audio);

  /* texto: cada línea es «quién | alemán | español»; quién vacío = narrador */
  const lines = s => s._l || (s._l = Z.lines(s.text).map(l => { const [w, de, es] = l.split('|').map(x => x.trim()); return { w, de, es }; }));
  const glos = s => s._g || (s._g = Object.fromEntries(Z.lines(s.gloss || '').map(l => { const i = l.indexOf('='); return [Z.nDe(l.slice(0, i)), l.slice(i + 1).trim()]; })));
  const N20 = 'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split(' '), N10 = ' zehn zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig'.split(' ');
  const numDe = n => n < 20 ? N20[n] : (n % 10 ? (n % 10 === 1 ? 'ein' : N20[n % 10]) + 'und' : '') + N10[Math.floor(n / 10)];
  const NUM = /^\d+([.,:]\d+)?$/;
  /* significado de una palabra tal como aparece: primero el del texto, después el del curso */
  function look(s, raw) {
    const k = Z.nDe(raw), g = glos(s), n = Z.nouns[k], cap = /^[A-ZÄÖÜ]/.test(raw), vf = !(n && cap) && Z.vforms[k] && Z.vforms[k][0];
    let es = g[k], head = raw, inf = '', id = '';
    if (n && cap) { head = n.isPl && n.pl !== n.sg && Z.nDe(n.pl) === k && n.pl !== 'pl' ? 'die ' + n.pl : (n.art + ' ' + n.sg); if (!n.isPl && n.pl && n.pl !== '-') inf = 'plural: die ' + n.pl; if (n.isPl && n.pl !== 'pl') { const b = Z.items[n.id]; if (b) inf = 'singular: ' + b.de; } id = n.id; }
    else if (vf) { if (Z.nDe(vf.inf) !== k) inf = 'del verbo ' + vf.inf; id = 'w:' + vf.inf; }
    else { const c = [raw, raw.toLowerCase()].find(w => Z.items['w:' + w]); if (c) { id = 'w:' + c; head = c; } }
    if (!es) es = Z.gloss[k];
    if (!es && /^\d{1,2}$/.test(raw)) { es = 'el número ' + raw; head = numDe(+raw); }
    if (!es && NUM.test(raw)) es = /:/.test(raw) ? 'una hora' : 'un número';
    if (!es && Z.proper.has(raw)) es = 'nombre propio';
    return { head, es: es || '', inf, id: Z.items[id] ? id : '', extra: !!g[k] && !(Z.items[id]) };
  }
  Z.storyLook = look;
  const cut = de => de.split(/([A-Za-zÄÖÜäöüßéèáàóíúñç0-9][A-Za-zÄÖÜäöüßéèáàóíúñç0-9'’\-]*(?:[.:,]\d+)?)/);

  /* ---------- armazón ---------- */
  function mount() {
    if (box) return;
    const c = D.createElement('style'); c.textContent = CSS; D.head.append(c);
    box = D.createElement('div'); box.id = 'hs'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Historias'); D.body.append(box);
    box.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-h]'); if (b && !b.disabled) { act[b.dataset.h](b.dataset, b); return; } const p = box.querySelector('.hs-pop'); if (p && p.classList.contains('on')) { if (!e.target.closest('.hs-pop')) hidePop(); return; } const l = e.target.closest('.hs-l'); if (l) act.line({ v: l.dataset.n }, l); });
    D.addEventListener('visibilitychange', () => { if (!S) return; if (D.hidden) { halt(); pause(); } else t0 = Date.now(); });
  }
  const pause = () => { if (t0) spent += Math.min(6e5, Date.now() - t0); t0 = 0; };
  function halt() { tok++; Z.audio.stop(); if (box) { box.querySelectorAll('.hs-l.now').forEach(e => e.classList.remove('now')); const b = box.querySelector('[data-h=all]'); if (b) { playBtn(b, false); } } }
  const playBtn = (b, on) => { b.classList.toggle('on', on); b.innerHTML = on ? I.stop : I.play; b.setAttribute('aria-label', on ? 'Parar' : 'Escuchar la historia'); };
  const ic = (a, t, i) => `<button class="hs-ic" data-h="${a}" aria-label="${t}">${i}</button>`;
  const head = (h, a) => `<div class="hs-top"><div class="hs-h">${a === 'close' ? ic('close', 'Cerrar', I.x) : ic('list', 'Volver a las historias', I.back)}</div>${h}</div>`;
  const dog = m => { try { return Z.ui.perro ? `<div class="hs-dog" aria-hidden="true">${Z.ui.perro(m)}</div>` : ''; } catch (e) { return ''; } };

  /* ---------- lista ---------- */
  function sub(s) { const p = get(s.id); return p.d ? `Leída · ${p.b} de ${s.qs.length} preguntas` : p.at ? 'A medias. Sigue donde la dejaste' : s.d; }
  function next() { const s = data().find(x => ready(x) && !get(x.id).d); return s ? { id: s.id, t: s.t, sub: sub(s) } : null; }
  const chap = s => { const m = /^Greta (\d+): (.+)/.exec(s.t); return m ? [m[1], m[2]] : s.id === 'h-wozu' ? ['11', s.t] : null; };
  const secOf = s => { const u = unitOf(s); return Z.sections[u < 0 ? 0 : Z.units[u].sec]; };
  function row(s, nx) {
    const p = get(s.id), c = chap(s), read = !!p.d;
    return `<button class="hs-it ${read ? 'done' : ''} ${nx && nx.id === s.id ? 'next' : ''}" data-h="open" data-v="${s.id}"><span class="hs-n">${read ? I.ok : c ? c[0] : ''}</span><div><b lang="de">${esc(c ? c[1] : s.t)}</b><small>${esc(sub(s))}</small></div><span class="hs-u" aria-label="Nivel ${secOf(s).line}">${secOf(s).line}</span></button>`;
  }
  function list() {
    halt(); S = null; const nx = next(), n = nx && data().find(x => x.id === nx.id), A = data().filter(chap), B = data().filter(s => !chap(s)), any = data().some(s => get(s.id).d || get(s.id).at);
    const hero = n ? `<h1 lang="de">${esc(n.t)}</h1><p>${esc(n.d)}</p><button class="hs-btn" data-h="open" data-v="${n.id}">${get(n.id).at ? 'Seguir leyendo' : 'Leer'}</button>`
      : `<h1>Historias</h1><p>${any ? 'Has leído todas las de tu nivel. Avanza en el curso para la siguiente, o atrévete con una más difícil.' : 'La primera te espera en la estación «' + esc(Z.units[Math.max(0, unitOf(data()[0]))].t) + '». Si ya sabes algo de alemán, empieza cuando quieras.'}</p>`;
    box.innerHTML = `<div class="hs-s">${head(hero, 'close')}<div class="hs-in"><h2>La historia de Greta</h2><div class="hs-gr">${A.map(s => row(s, nx)).join('')}</div><h2>Historias sueltas</h2><div class="hs-gr">${B.map(s => row(s, nx)).join('')}</div></div></div>`;
  }

  /* ---------- lector ---------- */
  function start(id) {
    const s = data().find(x => x.id === id); if (!s) return list();
    halt(); const at = get(id).at || {}; const done = !!get(id).d;
    S = { s, seen: at.seen || [], q: at.q || 0, ok: at.ok || 0, step: at.step || 'read' }; spent = at.ms || 0; t0 = Date.now(); slow = false; tr = false; hid = false;
    if (!ready(s) && !done && !get(id).at) return ahead(s);
    S.step === 'q' && S.q < s.qs.length ? ask() : read();
  }
  function ahead(s) {
    const u = unitOf(s);
    box.innerHTML = `<div class="hs-s">${head(`<h1>Esta historia va por delante de ti</h1><p>Usa palabras y gramática hasta la estación «${esc(Z.units[u].t)}». Puedes leerla ya: toca lo que no entiendas para ver qué significa.</p>`)}<div class="hs-in"><button class="hs-btn" style="margin-top:0" data-h="anyway">Leerla ahora</button><button class="hs-btn alt" data-h="list">Mejor más tarde</button></div></div>`;
  }
  const keepAt = o => { const p = get(S.s.id); pause(); t0 = Date.now(); if (S.step !== 'end') set(S.s.id, { at: Object.assign({ step: S.step, q: S.q, ok: S.ok, seen: S.seen, y: (p.at || {}).y || 0, ms: spent }, o) }); };
  const headHtml = h => { const m = /^(der|die|das) (.+)/.exec(h); return m ? `<span class="${m[1]}">${m[1]}</span> ${esc(m[2])}` : esc(h); };
  function lineHtml(l, i, s) {
    const de = cut(l.de).map((x, k) => { if (k % 2 === 0) return esc(x); const g = look(s, x); return `<button data-h="word" data-w="${esc(x)}" data-i="${i}" class="${g.extra ? 'x' : ''}">${esc(x)}</button>`; }).join('');
    return `<div class="hs-l" data-n="${i}">${l.w ? `<span class="hs-w">${esc(l.w)}</span>` : ''}<p class="hs-de" lang="de">${de}</p><p class="hs-es" ${tr ? '' : 'hidden'}>${esc(l.es)}</p></div>`;
  }
  function read() {
    S.step = 'read'; const s = S.s, v = voice(), c = chap(s);
    const tg = (h, on, i, t) => `<button data-h="${h}" aria-pressed="${on}" class="${on ? 'on' : ''}">${i}${t}</button>`, es = tg('tr', tr, I.es, 'Español'), q = `<button data-h="quiz">${I.q}Preguntas</button>`;
    box.innerHTML = `<div class="hs-s ${hid ? 'hs-hid' : ''}">${head(`<h1 lang="de">${esc(c ? c[1] : s.t)}</h1><p>${esc(s.intro)}</p>${v ? '' : '<p>No hay voz alemana disponible, así que esta vez es solo para leer.</p>'}`)}<div class="hs-tx">${lines(s).map((l, i) => lineHtml(l, i, s)).join('')}<div style="padding:0 8px"><button class="hs-btn" data-h="quiz">Ir a las preguntas</button></div></div></div>
<div class="hs-bar ${v ? '' : 'two'}">${v ? tg('slow', slow, I.snail, 'Lento') + tg('hide', hid, I.eye, 'Ocultar') + `<button class="hs-go" data-h="all" aria-label="Escuchar la historia">${I.play}</button>` : ''}${es}${q}</div><div class="hs-pop" aria-live="polite"></div>`;
    const sc = box.querySelector('.hs-s'), y = (get(s.id).at || {}).y; if (y) sc.scrollTop = y;
    let tm; sc.addEventListener('scroll', () => { clearTimeout(tm); tm = setTimeout(() => { if (S && S.s === s && S.step === 'read') keepAt({ y: Math.round(sc.scrollTop) }); }, 500); }, { passive: true });
    keepAt({});
  }
  function speak(i, more) {
    const L = lines(S.s); if (i >= L.length) { S.pos = 0; return halt(); }
    const my = ++tok, el = box.querySelector(`.hs-l[data-n="${i}"]`);
    box.querySelectorAll('.hs-l.now').forEach(e => e.classList.remove('now')); el.classList.add('now'); S.pos = more ? i : S.pos;
    if (more) { const sc = box.querySelector('.hs-s'), a = el.offsetTop, h = sc.clientHeight; if (a < sc.scrollTop + 40 || a + el.offsetHeight > sc.scrollTop + h - 60) sc.scrollTo({ top: Math.max(0, a - h / 3), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    const ok = Z.audio.say(L[i].de, slow, on => { if (on || my !== tok) return; if (more) setTimeout(() => { if (my === tok) speak(i + 1, true); }, 450); else halt(); });
    if (!ok) halt();
  }
  function hidePop() { const p = box.querySelector('.hs-pop'); if (p) p.classList.remove('on'); box.querySelectorAll('.hs-de .sel').forEach(e => e.classList.remove('sel')); }

  /* ---------- preguntas: «pregunta | correcta | falsa | falsa | por qué» ---------- */
  function ask() {
    halt(); S.step = 'q'; keepAt({});
    const s = S.s, [q, a, b, c] = s.qs[S.q], o = Z.shuf([a, b, c]);
    box.innerHTML = `<div class="hs-s"><div class="hs-top q"><div class="hs-h">${ic('reread', 'Volver al texto', I.back)}<div class="hs-dots" role="img" aria-label="Pregunta ${S.q + 1} de ${s.qs.length}">${s.qs.map((x, i) => `<i class="${i <= S.q ? 'f' : ''}"></i>`).join('')}</div>${ic('list', 'Salir', I.x)}</div><h1>${esc(q)}</h1></div><div class="hs-in">${o.map(x => `<button class="hs-o" data-h="ans" data-v="${esc(x)}">${esc(x)}</button>`).join('')}<div class="hs-f"></div></div></div>`;
  }
  function end() {
    S.step = 'end'; pause(); const s = S.s, n = s.qs.length, p = get(s.id), first = !p.d, xp = (first ? 8 : 4) + S.ok * 2;
    const secs = Math.max(20, Math.min(900, Math.round(spent / 1000)));
    st.addSession(xp, secs, S.ok, n - S.ok); st.S.begun = 1;
    prog()[s.id] = { d: Z.today(), b: Math.max(p.b || 0, S.ok), n: (p.n || 0) + 1 }; st.save();
    if (S.ok === n) Z.audio.win();
    const W = S.seen.map(w => look(s, w)).filter((x, i, a) => x.es && a.findIndex(y => y.head === x.head) === i), add = W.filter(x => x.id), nx = next();
    const mins = secs < 60 ? secs + ' segundos' : Math.round(secs / 60) === 1 ? '1 minuto' : Math.round(secs / 60) + ' minutos', again = voice() ? 'Escucharla sin mirar el texto' : 'Leerla otra vez';
    box.innerHTML = `<div class="hs-s">${head(`${dog(S.ok > n / 2 ? 'guau' : 'piensa')}<h1>${S.ok === n ? 'Lo has entendido todo' : `${S.ok} de ${n} correctas`}</h1><p>${mins} de alemán y ${xp} XP más.${S.ok <= n / 2 ? ' Léela otra vez dentro de un par de días: a la segunda se entiende mucho más.' : ''}</p>${nx ? `<button class="hs-btn" data-h="open" data-v="${nx.id}">Siguiente: ${esc(nx.t)}</button>` : `<button class="hs-btn" data-h="list">Todas las historias</button>`}`)}
<div class="hs-in">${W.length ? `<h2>Palabras que has consultado</h2><ul class="hs-v">${W.map(x => `<li><b lang="de">${headHtml(x.head)}</b><span>${esc(x.es)}</span></li>`).join('')}</ul>${add.length ? `<button class="hs-btn alt" data-h="add">${add.length === 1 ? 'Repasar «' + esc(add[0].head) + '»' : 'Repasar las ' + add.length + ' del curso'}</button>` : ''}` : ''}<button class="hs-btn alt" data-h="again">${again}</button></div></div>`;
    S.add = add.map(x => x.id); spent = 0;
  }
  const act = {
    close() { halt(); pause(); S = null; box.classList.remove('on'); box.innerHTML = ''; st.save(); if (Z.ui && !Z.playing) Z.ui.render(true); },
    list() { if (S && S.step !== 'end') { if (get(S.s.id).at) keepAt({}); } list(); }, open(e) { start(e.v); }, anyway() { read(); },
    all(e, b) {
      hidePop(); if (b.classList.contains('on')) return halt(); const sc = box.querySelector('.hs-s'), L = [...box.querySelectorAll('.hs-l')], vis = x => x && x.offsetTop + x.offsetHeight > sc.scrollTop + 10 && x.offsetTop < sc.scrollTop + sc.clientHeight - 40;
      const i = vis(L[S.pos]) ? S.pos : L.findIndex(x => x.offsetTop >= sc.scrollTop - 10); halt(); playBtn(b, true); speak(Math.max(0, i), true);
    },
    line(e) { const el = box.querySelector(`.hs-l[data-n="${e.v}"]`), was = el.classList.contains('now'); halt(); hidePop(); if (!voice()) { const x = el.querySelector('.hs-es'); x.hidden = !x.hidden; } else if (!was) speak(+e.v, false); },
    slow(e, b) { slow = !slow; b.classList.toggle('on', slow); b.setAttribute('aria-pressed', slow); },
    hide(e, b) { hid = !hid; hidePop(); b.classList.toggle('on', hid); b.setAttribute('aria-pressed', hid); box.querySelector('.hs-s').classList.toggle('hs-hid', hid); },
    tr(e, b) { tr = !tr; b.classList.toggle('on', tr); b.setAttribute('aria-pressed', tr); box.querySelectorAll('.hs-es').forEach(x => { x.hidden = !tr; }); },
    word(e, b) {
      halt(); hidePop(); b.classList.add('sel'); const g = look(S.s, e.w); if (!S.seen.includes(e.w)) S.seen.push(e.w);
      const p = box.querySelector('.hs-pop'), v = voice(); p.innerHTML = `<div class="r"><div><h2 lang="de">${headHtml(g.head)}</h2><p>${esc(g.es || 'No tengo la traducción de esta palabra.')}</p>${g.inf ? `<p class="inf">${esc(g.inf)}</p>` : ''}</div>${v ? `<button class="hs-spk" data-h="say" data-v="${esc(g.head)}" aria-label="Escuchar la palabra">${I.play}</button>` : ''}</div><div class="d">${v ? `<button class="hs-btn alt" data-h="line" data-v="${e.i}">Oír la frase</button>` : ''}<button class="hs-btn alt" data-h="phrase" data-v="${e.i}">Frase en español</button></div>`;
      p.classList.add('on'); const r = b.getBoundingClientRect(), t = box.clientHeight - p.offsetHeight; if (r.bottom > t - 8) box.querySelector('.hs-s').scrollTop += r.bottom - t + 40;
    },
    pop: hidePop, say(e) { Z.audio.say(e.v, slow); },
    phrase(e) { const x = box.querySelector(`.hs-l[data-n="${e.v}"] .hs-es`); hidePop(); x.hidden = false; },
    quiz() { S.q = 0; S.ok = 0; ask(); }, reread() { const q = S.q; read(); S.q = q; },
    ans(e, b) {
      const [, a, , , why] = S.s.qs[S.q], ok = e.v === a; if (ok) S.ok++;
      box.querySelectorAll('.hs-o').forEach(x => { x.disabled = true; if (x.dataset.v === a) x.classList.add('ok'); }); if (!ok) b.classList.add('ko'); ok ? Z.audio.ok() : Z.audio.ko();
      S.q++; keepAt({ q: S.q, ok: S.ok });
      const f = box.querySelector('.hs-f'); f.innerHTML = `<div class="hs-why" role="status"><b>${ok ? '¡Bien!' : 'No es eso.'}</b><p>${esc(why)}</p></div><button class="hs-btn" data-h="go">${S.q < S.s.qs.length ? 'Siguiente pregunta' : 'Terminar'}</button>`; f.scrollIntoView({ block: 'end' });
    },
    go() { S.q < S.s.qs.length ? ask() : end(); },
    again() { const id = S.s.id; start(id); if (voice()) { hid = true; read(); } },
    add(e, b) { const t = Z.todayN(); for (const id of S.add) { const c = st.S.srs[id]; if (!c) st.S.srs[id] = [0, 2.3, t, 0, 0]; else if (c[2] > t) c[2] = t; } st.save(); b.disabled = true; b.textContent = 'En tu próximo repaso'; }
  };
  Z.stories = { open(id) { mount(); box.classList.add('on'); typeof id === 'string' ? start(id) : list(); }, next, list: data, lines, cut };
})(window);
