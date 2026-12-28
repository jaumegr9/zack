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
    eye: sv('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>')
  };
  const CSS = `
#hs{--hs-b:var(--btn,var(--sun));--hs-on:var(--on-btn,var(--on-sun));--hs-now:var(--stage,var(--warnbg));--hs-ln:var(--strong,var(--hs-b));position:fixed;inset:0;z-index:15;background:var(--bg);color:var(--ink);display:none;flex-direction:column}#hs.on{display:flex}
#hs *{box-sizing:border-box}#hs svg{width:24px;height:24px;display:block}
.hs-h{display:flex;align-items:center;gap:8px;padding:calc(var(--st) + 8px) 12px 8px}.hs-h h1{flex:1;font:800 21px/1.15 var(--disp);margin:0}
.hs-ic{flex:none;width:46px;height:46px;border-radius:15px;display:grid;place-items:center;color:var(--mute)}
.hs-s{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:4px 18px 28px;position:relative}.hs-s::-webkit-scrollbar{display:none}
.hs-p{color:var(--mute);font-size:16px;margin:0 0 14px}
.hs-sec{display:flex;align-items:center;gap:10px;font:800 18px var(--disp);margin:22px 0 10px}.hs-sec span{min-width:46px;padding:4px 9px;border-radius:10px;text-align:center;color:#fff}.hs-sec span.k{color:#221d3d}
.hs-it{display:flex;align-items:center;gap:13px;width:100%;text-align:left;padding:13px 14px;border-radius:18px;background:var(--card);box-shadow:inset 0 0 0 1.5px var(--line);margin-bottom:9px}
.hs-it:active{transform:scale(.985)}.hs-it b{display:block;font:800 18px/1.2 var(--disp)}.hs-it small{display:block;font-size:14.5px;line-height:1.3;color:var(--mute);margin-top:2px}.hs-it>div{flex:1}
.hs-n{flex:none;width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:var(--soft);font:800 17px var(--disp)}.hs-it.done .hs-n{background:var(--ok);color:var(--card)}.hs-it.far{opacity:.62}.hs-it.next{box-shadow:inset 0 0 0 2.5px var(--ink)}
.hs-btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:60px;padding:12px 18px;border-radius:20px;font:800 19px/1.2 var(--disp);background:var(--hs-b);color:var(--hs-on);margin-top:12px}.hs-btn:active{transform:scale(.98)}.hs-btn.alt{background:var(--soft);color:var(--ink)}
.hs-bar{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:8px;padding:10px 14px;background:var(--bg);border-bottom:1.5px solid var(--line)}
.hs-bar button{min-height:50px;border-radius:15px;background:var(--soft);font:700 15px/1.1 var(--disp);display:flex;align-items:center;justify-content:center;gap:6px;padding:4px}.hs-bar button.on{background:var(--ink);color:var(--bg)}.hs-bar button[disabled]{opacity:.4}.hs-bar svg{width:20px!important;height:20px!important}
.hs-l{display:flex;gap:11px;align-items:flex-start;padding:9px 8px;margin:0 -8px;border-radius:16px}.hs-l.now{background:var(--hs-now)}
.hs-l .hs-pl{flex:none;width:44px;height:44px;border-radius:14px;background:var(--soft);color:var(--ink);display:grid;place-items:center}.hs-l .hs-pl svg{width:19px;height:19px}
.hs-l>div{flex:1}.hs-w{font:700 13.5px var(--disp);color:var(--mute);display:block}
.hs-de{font:500 20px/1.5 var(--body);margin:0}.hs-de button{font:inherit;color:inherit;padding:1px 0;border-radius:6px;border-bottom:2px dotted transparent;display:inline}.hs-de button.x{border-bottom-color:var(--mute)}.hs-de button.sel{background:var(--hs-b);color:var(--hs-on)}
.hs-es{font-size:16px;line-height:1.35;color:var(--mute);margin:2px 0 0}.hs-hid .hs-de{filter:blur(7px);opacity:.55;pointer-events:none}
.hs-pop{position:absolute;left:0;right:0;bottom:0;background:var(--card);border-radius:26px 26px 0 0;border-top:2px solid var(--line);box-shadow:0 -10px 30px rgba(20,14,45,.22);padding:16px 18px calc(var(--sb) + 14px);display:none}.hs-pop.on{display:block}
.hs-pop h2{font:800 25px/1.15 var(--disp);margin:0}.hs-pop p{margin:3px 0 0;font-size:18px;line-height:1.35}.hs-pop .r{display:flex;align-items:center;gap:12px}.hs-pop .r>div{flex:1}.hs-pop .inf{font-size:15px;color:var(--mute)}
.hs-pop .d{display:grid;grid-template-columns:1fr 1fr;gap:10px}.hs-spk{flex:none;width:52px;height:52px;border-radius:17px;background:var(--der);color:var(--bg);display:grid;place-items:center}
.hs-q{font:800 24px/1.2 var(--disp);margin:8px 0 18px}.hs-o{display:block;width:100%;min-height:62px;padding:13px 17px;margin-bottom:10px;border-radius:19px;border:2.5px solid var(--line);background:var(--card);text-align:left;font:700 19px/1.25 var(--disp)}
.hs-o.ok{border-color:var(--ok);background:var(--okbg)}.hs-o.ko{border-color:var(--ko);background:var(--kobg)}.hs-o[disabled]{color:var(--ink);opacity:1}
.hs-why{padding:14px 16px;border-radius:18px;background:var(--soft);margin-top:6px}.hs-why b{font-family:var(--disp)}.hs-why p{margin:3px 0 0}
.hs-pr{flex:1;height:13px;border-radius:7px;background:var(--soft);overflow:hidden}.hs-pr i{display:block;height:100%;background:var(--hs-ln);border-radius:7px}
.hs-nu{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:18px 0}.hs-nu div{background:var(--soft);border-radius:18px;padding:12px 6px;text-align:center}.hs-nu b{display:block;font:900 26px var(--disp)}.hs-nu span{font-size:14.5px;color:var(--mute)}
.hs-v{list-style:none;padding:0;margin:0}.hs-v li{padding:9px 0;border-bottom:1.5px solid var(--line)}.hs-v b{font-family:var(--disp)}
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
    box.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-h]'); if (b && !b.disabled) { act[b.dataset.h](b.dataset, b); return; } const p = box.querySelector('.hs-pop'); if (p && !e.target.closest('.hs-pop')) hidePop(); });
    D.addEventListener('visibilitychange', () => { if (!S) return; if (D.hidden) { halt(); pause(); } else t0 = Date.now(); });
  }
  const pause = () => { if (t0) spent += Math.min(6e5, Date.now() - t0); t0 = 0; };
  function halt() { tok++; Z.audio.stop(); if (box) { box.querySelectorAll('.hs-l.now').forEach(e => e.classList.remove('now')); const b = box.querySelector('[data-h=all]'); if (b) { b.classList.remove('on'); b.innerHTML = I.play + 'Escuchar'; } } }
  const top = (t, a) => `<div class="hs-h"><button class="hs-ic" data-h="${a}" aria-label="${a === 'close' ? 'Cerrar' : 'Volver a las historias'}">${a === 'close' ? I.x : I.back}</button><h1>${t}</h1></div>`;

  /* ---------- lista ---------- */
  function sub(s) { const p = get(s.id); return p.d ? `Leída · ${p.b} de ${s.qs.length} preguntas` : p.at ? 'A medias. Sigue donde la dejaste' : s.d; }
  function next() { const s = data().find(x => ready(x) && !get(x.id).d); return s ? { id: s.id, t: s.t, sub: sub(s) } : null; }
  function list() {
    halt(); S = null; const nx = next();
    let h = '', sec = -1, k = 0;
    for (const s of data()) {
      const u = unitOf(s), i = u < 0 ? 0 : Z.units[u].sec, q = Z.sections[i];
      if (i !== sec) { sec = i; h += `<div class="hs-sec"><span class="${q.ink ? 'k' : ''}" style="background:${q.c}">${q.line}</span>${esc(q.t)}</div>`; }
      const p = get(s.id); k++;
      h += `<button class="hs-it ${p.d ? 'done' : ''} ${ready(s) || p.d ? '' : 'far'} ${nx && nx.id === s.id ? 'next' : ''}" data-h="open" data-v="${s.id}"><span class="hs-n">${p.d ? I.ok : k}</span><div><b lang="de">${esc(s.t)}</b><small>${esc(sub(s))}</small></div></button>`;
    }
    box.innerHTML = top('Historias', 'close') + `<div class="hs-s"><p class="hs-p">Textos de 2 a 5 minutos con lo que ya sabes. Toca cualquier palabra para ver qué significa.${voice() ? ' Prueba a escuchar antes de leer.' : ''}</p>${h}</div>`;
    const c = box.querySelector('.next'); if (c && c.offsetTop > 420) box.querySelector('.hs-s').scrollTop = c.offsetTop - 160;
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
    box.innerHTML = top(esc(s.t), 'list') + `<div class="hs-s"><p class="hs-q">Esta historia va un poco por delante de ti</p><p>Usa palabras y gramática hasta la estación «${esc(Z.units[u].t)}». Puedes leerla ya: toca lo que no entiendas y activa la traducción si te pierdes.</p><button class="hs-btn" data-h="anyway">Leerla ahora</button><button class="hs-btn alt" data-h="list">Mejor más tarde</button></div>`;
  }
  const keepAt = o => { const p = get(S.s.id); pause(); t0 = Date.now(); if (S.step !== 'end') set(S.s.id, { at: Object.assign({ step: S.step, q: S.q, ok: S.ok, seen: S.seen, y: (p.at || {}).y || 0, ms: spent }, o) }); };
  function lineHtml(l, i, s) {
    const de = cut(l.de).map((x, k) => { if (k % 2 === 0) return esc(x); const g = look(s, x); return `<button data-h="word" data-w="${esc(x)}" data-i="${i}" class="${g.extra ? 'x' : ''}">${esc(x)}</button>`; }).join('');
    return `<div class="hs-l" data-n="${i}">${voice() ? `<button class="hs-pl" data-h="line" data-v="${i}" aria-label="Escuchar esta frase">${I.play}</button>` : ''}<div>${l.w ? `<span class="hs-w">${esc(l.w)}</span>` : ''}<p class="hs-de" lang="de">${de}</p><p class="hs-es" ${tr ? '' : 'hidden'}>${esc(l.es)}</p></div></div>`;
  }
  function read() {
    S.step = 'read'; const s = S.s, v = voice();
    box.innerHTML = top(esc(s.t), 'list') + `<div class="hs-bar"><button data-h="all" ${v ? '' : 'disabled'}>${I.play}Escuchar</button><button data-h="slow" aria-pressed="${slow}" class="${slow ? 'on' : ''}" ${v ? '' : 'disabled'}>${I.snail}Lento</button><button data-h="hide" aria-pressed="${hid}" class="${hid ? 'on' : ''}" ${v ? '' : 'disabled'}>${I.eye}Ocultar</button><button data-h="tr" aria-pressed="${tr}" class="${tr ? 'on' : ''}">Español</button></div>
<div class="hs-s ${hid ? 'hs-hid' : ''}"><p class="hs-p" style="margin-top:8px">${esc(s.intro)}${v ? '' : ' Ahora mismo no hay voz alemana disponible, así que esta historia es solo para leer.'}</p>${lines(s).map((l, i) => lineHtml(l, i, s)).join('')}<button class="hs-btn" data-h="quiz">Ir a las preguntas</button></div><div class="hs-pop" aria-live="polite"></div>`;
    const sc = box.querySelector('.hs-s'), y = (get(s.id).at || {}).y; if (y) sc.scrollTop = y;
    let tm; sc.addEventListener('scroll', () => { clearTimeout(tm); tm = setTimeout(() => { if (S && S.s === s && S.step === 'read') keepAt({ y: Math.round(sc.scrollTop) }); }, 500); }, { passive: true });
    keepAt({});
  }
  function speak(i, more) {
    const L = lines(S.s); if (i >= L.length) return halt();
    const my = ++tok, el = box.querySelector(`.hs-l[data-n="${i}"]`);
    box.querySelectorAll('.hs-l.now').forEach(e => e.classList.remove('now')); el.classList.add('now');
    if (more) { const sc = box.querySelector('.hs-s'), a = el.offsetTop, h = sc.clientHeight; if (a < sc.scrollTop + 40 || a + el.offsetHeight > sc.scrollTop + h - 60) sc.scrollTo({ top: Math.max(0, a - h / 3), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    const ok = Z.audio.say(L[i].de, slow, on => { if (on || my !== tok) return; if (more) setTimeout(() => { if (my === tok) speak(i + 1, true); }, 450); else halt(); });
    if (!ok) halt();
  }
  function hidePop() { const p = box.querySelector('.hs-pop'); if (p) p.classList.remove('on'); box.querySelectorAll('.hs-de .sel').forEach(e => e.classList.remove('sel')); }

  /* ---------- preguntas: «pregunta | correcta | falsa | falsa | por qué» ---------- */
  function ask() {
    halt(); S.step = 'q'; keepAt({});
    const s = S.s, [q, a, b, c] = s.qs[S.q], o = Z.shuf([a, b, c]);
    box.innerHTML = `<div class="hs-h"><button class="hs-ic" data-h="reread" aria-label="Volver al texto">${I.back}</button><div class="hs-pr"><i style="width:${S.q / s.qs.length * 100}%"></i></div><button class="hs-ic" data-h="list" aria-label="Salir">${I.x}</button></div>
<div class="hs-s"><p class="hs-q">${esc(q)}</p>${o.map(x => `<button class="hs-o" data-h="ans" data-v="${esc(x)}">${esc(x)}</button>`).join('')}<div class="hs-f"></div></div>`;
  }
  function end() {
    S.step = 'end'; pause(); const s = S.s, n = s.qs.length, p = get(s.id), first = !p.d, xp = (first ? 8 : 4) + S.ok * 2;
    const secs = Math.max(20, Math.min(900, Math.round(spent / 1000)));
    st.addSession(xp, secs, S.ok, n - S.ok); st.S.begun = 1;
    prog()[s.id] = { d: Z.today(), b: Math.max(p.b || 0, S.ok), n: (p.n || 0) + 1 }; st.save();
    if (S.ok === n) Z.audio.win();
    const W = S.seen.map(w => look(s, w)).filter((x, i, a) => x.es && a.findIndex(y => y.head === x.head) === i), add = W.filter(x => x.id), nx = next();
    box.innerHTML = top(S.ok === n ? '¡Lo has entendido todo!' : S.ok > n / 2 ? 'Bien leído' : 'Historia terminada', 'list') + `<div class="hs-s"><div class="hs-nu"><div><b>${S.ok}/${n}</b><span>preguntas</span></div><div><b>+${xp}</b><span>XP</span></div><div><b>${secs < 60 ? secs + ' s' : Math.round(secs / 60) + ' min'}</b><span>de lectura</span></div></div>
${S.ok <= n / 2 ? '<p>Léela otra vez dentro de un par de días. A la segunda se entiende mucho más.</p>' : ''}
${W.length ? `<h2 style="margin:20px 0 6px">Palabras que has consultado</h2><ul class="hs-v">${W.map(x => `<li><b lang="de">${esc(x.head)}</b> ${esc(x.es)}</li>`).join('')}</ul>${add.length ? `<button class="hs-btn alt" data-h="add">Añadir ${add.length === 1 ? 'esta palabra' : 'las del curso'} a mis repasos</button>` : ''}` : ''}
${voice() ? '<button class="hs-btn alt" data-h="again">Escucharla sin mirar el texto</button>' : '<button class="hs-btn alt" data-h="again">Leerla otra vez</button>'}
${nx ? `<button class="hs-btn" data-h="open" data-v="${nx.id}">Siguiente: ${esc(nx.t)}</button>` : ''}<button class="hs-btn ${nx ? 'alt' : ''}" data-h="list">Todas las historias</button></div>`;
    S.add = add.map(x => x.id); spent = 0;
  }
  const act = {
    close() { halt(); pause(); S = null; box.classList.remove('on'); box.innerHTML = ''; st.save(); if (Z.ui && !Z.playing) Z.ui.render(true); },
    list() { if (S && S.step !== 'end') { if (get(S.s.id).at) keepAt({}); } list(); }, open(e) { start(e.v); }, anyway() { read(); },
    all(e, b) { hidePop(); if (b.classList.contains('on')) return halt(); let i = 0; const sc = box.querySelector('.hs-s'); if (sc.scrollTop > 60) i = [...box.querySelectorAll('.hs-l')].findIndex(x => x.offsetTop >= sc.scrollTop - 10); halt(); b.classList.add('on'); b.innerHTML = I.stop + 'Parar'; speak(Math.max(0, i), true); },
    line(e, b) { const was = b.closest('.hs-l').classList.contains('now'); halt(); hidePop(); if (!was) speak(+e.v, false); },
    slow(e, b) { slow = !slow; b.classList.toggle('on', slow); b.setAttribute('aria-pressed', slow); },
    hide(e, b) { hid = !hid; hidePop(); b.classList.toggle('on', hid); b.setAttribute('aria-pressed', hid); box.querySelector('.hs-s').classList.toggle('hs-hid', hid); },
    tr(e, b) { tr = !tr; b.classList.toggle('on', tr); b.setAttribute('aria-pressed', tr); box.querySelectorAll('.hs-es').forEach(x => { x.hidden = !tr; }); },
    word(e, b) {
      halt(); hidePop(); b.classList.add('sel'); const g = look(S.s, e.w), l = lines(S.s)[+e.i]; if (!S.seen.includes(e.w)) S.seen.push(e.w);
      const p = box.querySelector('.hs-pop'); p.innerHTML = `<div class="r">${voice() ? `<button class="hs-spk" data-h="say" data-v="${esc(e.w)}" aria-label="Escuchar la palabra">${I.play}</button>` : ''}<div><h2 lang="de">${esc(g.head)}</h2><p>${esc(g.es || 'No tengo la traducción de esta palabra.')}</p>${g.inf ? `<p class="inf">${esc(g.inf)}</p>` : ''}</div><button class="hs-ic" data-h="pop" aria-label="Cerrar">${I.x}</button></div><button class="hs-btn alt" data-h="phrase" data-v="${e.i}">Ver la frase en español</button>`;
      p.classList.add('on'); const r = b.getBoundingClientRect(), pr = p.getBoundingClientRect(); if (r.bottom > pr.top - 8) box.querySelector('.hs-s').scrollTop += r.bottom - pr.top + 40; void l;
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
    add(e, b) { const t = Z.todayN(); for (const id of S.add) { const c = st.S.srs[id]; if (!c) st.S.srs[id] = [0, 2.3, t, 0, 0]; else if (c[2] > t) c[2] = t; } st.save(); b.disabled = true; b.textContent = 'Añadidas. Te saldrán en el próximo repaso'; }
  };
  Z.stories = { open(id) { mount(); box.classList.add('on'); typeof id === 'string' ? start(id) : list(); }, next, list: data, lines, cut };
})(window);
