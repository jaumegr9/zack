/* Zack · pantallas: ruta, entrenar, progreso y ajustes */
(function (G) {
  'use strict';
  const Z = G.Z, st = Z.store, D = document, $ = s => D.querySelector(s);
  const app = $('#app'), sheet = $('#sheet');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pl = (n, a, b) => n + ' ' + (n === 1 ? a : b);
  const I = { // iconos
    fire: '<svg viewBox="0 0 24 24"><path fill="var(--fire)" d="M12.500 1.500c.8 4.500 6.500 6.500 6.500 13a7 7 0 0 1-14 0c0-3.200 2-4.600 2.400-7.500 1.800.8 2.800 2 3 3.700 1.500-2.500 2.700-5.400 2.100-9.200z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l5 5L19.5 7"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zm3 0h4V7a2 2 0 0 0-4 0z"/></svg>',
    spk: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.500 8.500 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>',
    snail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M2 19h15c3 0 4-2 4-5V9M21 9l1-3M19 9l-1-3M15 13a5.500 5.500 0 1 0-6 6"/><path d="M12 13.500a2.500 2.500 0 1 0-2.500 2.500"/></svg>',
    go: '<svg width="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4v5l6 6v5"/><circle cx="18" cy="6" r="2.500"/><circle cx="6" cy="4" r="1.500"/><circle cx="12" cy="20" r="1.500"/></svg>',
    gym: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M8 12h8M6 7v10M18 7v10M3 10v4M21 10v4"/></svg>',
    stat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M5 20v-6M12 20V4M19 20v-9"/></svg>',
    cog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.500"/><circle cx="8" cy="17" r="2.500"/></svg>'
  };
  const perro = Z.fx.perro;
  /* tono de cada línea: cuatro colores que se turnan */
  const TONOS = [240, 165, 290, 350], tono = i => TONOS[i % 4];

  /* pone color a la gramática: cada artículo con el género de su palabra, y el verbo marcado */
  const DET = /^(d(er|ie|as|en|em|es)|(k|m|d|s)?ein(e|en|em|er|es)?|ihr(e|en|em|er|es)?|unser(e|en|em|er|es)?|eu(er|re|ren|rem|rer)|(dies|jed|welch)(er|e|es|en|em)|im|am|zum|zur|ins|ans|vom|beim)$/;
  function rol(t) {
    const P = String(t).split(/([A-Za-zÄÖÜäöüß]+)/), W = []; P.forEach((w, i) => { if (i % 2) W.push(i); });
    const cls = {}, nd = i => Z.nDe(P[i]), noun = i => /^[A-ZÄÖÜ]/.test(P[i]) && Z.nouns[nd(i)];
    W.forEach((i, k) => {
      const prev = P[i - 1] || '', first = !k || /[.!?…:–]\s*$/.test(prev);
      if (DET.test(P[i].toLowerCase())) {
        for (let j = k + 1; j < Math.min(W.length, k + 4); j++) { const n = noun(W[j]); if (n) { if (n.isPl) break; for (let q = k; q <= j; q++) cls[W[q]] = n.art; break; } if (/[,.;:!?]/.test(P[W[j] - 1]) || /^[A-ZÄÖÜ]/.test(P[W[j]]) || (!/(e|en|er|es|em|sehr|zu)$/.test(P[W[j]]) || (Z.vforms[nd(W[j])] && !/e[nrms]?$/.test(P[W[j]])))) break; }
      }
      if (cls[i]) return; const n = noun(i); if (n && !(first && Z.vforms[nd(i)])) { if (!n.isPl) cls[i] = n.art; return; }
      if (Z.vforms[nd(i)] && (first || /^[a-zäöü]/.test(P[i])) && !(Z.seps.has(nd(i)))) cls[i] = 'vb';
    });
    return P.map((w, i) => cls[i] ? `<span class="${cls[i]}">${esc(w)}</span>` : esc(w)).join('');
  }
  /* palabras compuestas: «Krankenhaus» = kranken + das Haus. El género lo pone la última */
  function compu(it) {
    if (!it.noun || it.comp !== undefined) return it.comp || ''; it.comp = '';
    const w = it.sg.toLowerCase(); let best = null;
    for (const id of Z.wordIds) { const n = Z.items[id]; if (!n.noun || n.sg === it.sg || n.sg.length < 3) continue; const b = n.sg.toLowerCase(); if (w.endsWith(b) && w.length - b.length >= 3 && n.art === it.art && (!best || b.length > best.sg.length)) best = n; }
    if (best) { const a = it.sg.slice(0, it.sg.length - best.sg.length); it.comp = `<div class="comp"><span>${esc(a)}</span>+<span class="${best.art}">${best.art} ${esc(best.sg)}</span><i style="font-style:normal" class="mute">${esc(best.es.split('/')[0].trim().replace(/\s*\(.*\)/, ''))}</i></div>`; }
    return it.comp;
  }

  /* ---------- hojas y avisos ---------- */
  let onClose = null;
  function open(html, cb) { sheet.innerHTML = '<div class="bg" data-a="close"></div><div class="box" role="dialog" aria-modal="true">' + html + '</div>'; void sheet.offsetWidth; sheet.classList.add('on'); onClose = cb || null; }
  function close() { sheet.classList.remove('on'); const c = onClose; onClose = null; if (c) c(); }
  let tt; function toast(t, ms) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), ms || 2600); }

  /* ---------- armazón ---------- */
  let tab = 'ruta';
  const tabs = [['ruta', 'Ruta', I.map], ['entrenar', 'Entrenar', I.gym], ['progreso', 'Progreso', I.stat], ['ajustes', 'Ajustes', I.cog]];
  const nav = () => `<nav>${tabs.map(([k, n, i]) => `<button data-a="tab" data-v="${k}" class="${tab === k ? 'on' : ''}" ${tab === k ? 'aria-current="page"' : ''}><span>${i}</span>${n}</button>`).join('')}</nav>`;
  function theme() { const t = st.S.set.theme; D.documentElement.dataset.theme = t === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : t; }
  let linea = -1; // línea que se está mirando en la ruta
  const cur = () => st.current(), curSec = () => { const c = cur(); return !c ? Z.sections.length - 1 : c.test !== undefined ? c.test : Z.units[c.u].sec; };
  const hue = h => D.documentElement.style.setProperty('--h', h);
  function tint() { const m = $('meta[name=theme-color]'); if (m) requestAnimationFrame(() => { const e = $('.play,.hero') || D.body; m.content = getComputedStyle(e).backgroundColor; }); }
  function render(keep) {
    const sc = $('.scroll'), y = keep && sc ? sc.scrollTop : 0;
    D.body.classList.remove('kb'); app.className = ''; if (!keep) linea = -1; hue(tono(curSec()));
    app.innerHTML = ({ ruta: home, entrenar: train, progreso: stats, ajustes: sets }[tab])() + nav();
    const n = $('.scroll'); if (y) n.scrollTop = y;
    if (tab === 'ruta') swipe(); tint();
  }

  /* ---------- ruta ---------- */
  const xpHoy = () => (st.S.days[Z.today()] || {}).x || 0;
  function top() {
    const x = xpHoy(), g = st.S.set.goal, p = Math.min(1, x / g), r = st.streakNow();
    return `<div class="top"><span class="${st.doneToday() ? '' : 'off'}" aria-label="Racha: ${pl(r, 'día', 'días')}">${I.fire}${pl(r, 'día', 'días')}</span><span aria-label="${x} de ${g} XP hoy">${p >= 1 ? 'Objetivo hecho' : x + ' de ' + g + ' XP'}<svg viewBox="0 0 24 24" fill="none" stroke-width="4.500" stroke-linecap="round"><circle cx="12" cy="12" r="9" stroke="currentColor" opacity=".18"/>${p ? `<circle cx="12" cy="12" r="9" stroke="currentColor" pathLength="100" stroke-dasharray="${p * 100} 200" transform="rotate(-90 12 12)"/>` : ''}</svg></span></div>`;
  }
  /* lo que dice Zack si lo tocas: expresiones de verdad, de las que se oyen por la calle */
  const DICHOS = [['Na los!', '¡Venga, vamos!'], ['Alles klar!', '¡Todo claro!'], ['Genau!', '¡Exacto!'], ['Kein Problem!', '¡Sin problema!'], ['Weiter so!', '¡Sigue así!'], ['Bis gleich!', '¡Hasta ahora!'], ['Schade!', '¡Qué pena!'], ['Quatsch!', '¡Tonterías!'], ['Echt?', '¿De verdad?'], ['Mach ich!', '¡Eso está hecho!'], ['Keine Ahnung!', '¡Ni idea!'], ['Zack, zack!', '¡Venga, rápido!'], ['Ach so!', '¡Ah, vale!'], ['Stimmt!', '¡Es verdad!'], ['Viel Glück!', '¡Mucha suerte!'], ['Schönen Tag noch!', '¡Que tengas un buen día!']];
  function phrase() { const d = DICHOS[Math.floor(Math.random() * DICHOS.length)]; return d; }
  function home() {
    const s = Z.ses.load(), c = cur();
    if (!st.S.begun && !st.S.xp) return welcome(s);
    const i = curSec(), S = Z.sections[i], due = st.due().length; if (linea < 0) linea = i;
    const U = c && c.u !== undefined ? Z.units[c.u] : null, P = U ? st.P(U.n) : [], nx = P.findIndex(x => x !== 3), hechas = P.filter(x => x === 3).length + P.filter(x => x && x !== 3).length * .5;
    const five = U ? `<div class="five5">${P.map((p, l) => `<button data-a="lesson" data-u="${U.n}" data-l="${l}" aria-label="${Z.lessonNames[l]}" class="${p === 3 ? 'f' : p ? 'h' : l === nx ? 'n' : ''}" ${l <= nx || nx < 0 ? '' : 'disabled'}>${p === 3 ? I.ok : l + 1}</button>`).join('')}</div>` : c ? `<button class="btn" style="margin:18px 0 4px" data-a="test" data-v="${c.test}">Hacer el control</button>` : '';
    return `<div class="scroll"><section class="hero">${top()}<button class="lin" data-a="${U ? 'unit' : 'sec'}" data-v="${U ? U.n : i}"><span class="badge">${S.line}</span>${esc(S.t)}</button>
<h1>${U ? esc(U.t) : c ? 'Control ' + S.line : 'Ruta completa'}</h1><p>${U ? esc(U.goal) : c ? 'Quince preguntas de toda la línea. Cinco minutos como máximo.' : 'Ahora lo que más cuenta es repasar un poco cada día.'}</p>${five}
<div class="can" data-a="zack" role="button" aria-label="Zack">${perro('feliz', U ? 50 + hechas * 38 : 200)}</div></section>
${s ? `<button class="resume" data-a="resume"><span class="grow"><b>Continuar donde lo dejaste</b>${esc(s.title)}, ${s.type === 'level' ? 'a medias' : `ejercicio ${Math.min(s.i + 1, s.q.length)} de ${s.q.length}`}</span>${I.go}</button>` : ''}${Z.stories && Z.stories.next && Z.stories.next() ? cuento(Z.stories.next()) : ''}
<div class="strip">${Z.sections.map((x, k) => `<button data-a="linea" data-v="${k}" class="${k === linea ? 'on' : ''} ${st.secDone(k) ? 'ya' : ''}" aria-label="Línea ${x.line}: ${esc(x.t)}">${x.line}</button>`).join('')}</div><div id="sec">${sec(Z.sections[linea], linea)}</div></div>
<div class="dock"><button class="btn" data-a="quick" data-v="2">2 min<small>${due ? pl(Math.min(due, 8), 'repaso', 'repasos') + (due < 5 ? ' y sigues' : '') : 'Seguir la ruta'}</small></button><button class="btn five" data-a="quick" data-v="5">5 min<small>${due ? 'Repasos y ruta' : 'Seguir la ruta'}</small></button></div>`;
  }
  const cuento = x => `<button class="resume" style="background:var(--card)" data-a="cuento"><span class="grow"><b>${esc(x.t)}</b>${esc(x.sub || 'Una historia corta para tu nivel')}</span>${I.go}</button>`;
  function welcome(s) {
    return `<div class="scroll" style="display:flex;flex-direction:column;padding-bottom:12px"><section class="hero" style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;padding-top:calc(var(--st) + 26px)"><h1 style="font-size:58px">Hallo!<br>Ich bin Zack.</h1><p>Soy un teckel, el perro más largo de Alemania. Conmigo crece todo: tus frases, tus palabras y yo.</p><div class="can" data-a="zack" style="height:190px;margin-top:30px">${perro('feliz', 210).replace('class="perro', 'style="height:180px" class="perro')}</div></section>
<div style="display:grid;gap:10px;padding-top:18px;text-align:center"><p style="padding:0 6px 4px">Una prueba corta encuentra tu punto de partida, para no repetir lo que ya sabes.</p>${s ? '<button class="btn" data-a="resume">Seguir con lo que tenías a medias</button>' : ''}<button class="btn ${s ? 'alt' : ''}" data-a="level">Buscar mi nivel, 5 min</button><button class="btn alt" data-a="choose">Elegir yo dónde empiezo</button><button class="link" data-a="startat" data-v="0">Empezar por el principio</button></div></div>`;
  }
  function pasa(k, dir) { // cambia de línea sin perder el sitio
    if (k < 0 || k >= Z.sections.length || k === linea) return; linea = k; const b = $('#sec'), p = $('.strip'); b.innerHTML = sec(Z.sections[k], k, dir);
    [...p.children].forEach((x, i) => { x.classList.toggle('on', i === k); if (i === k) p.scrollTo({ left: x.offsetLeft - p.clientWidth / 2 + 30, behavior: 'smooth' }); });
  }
  function swipe() {
    const b = $('#sec'), p = $('.strip'); if (!b) return; const o = p.children[linea]; p.scrollLeft = o.offsetLeft - p.clientWidth / 2 + 30;
    let x = 0, y = 0; b.addEventListener('touchstart', e => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
    b.addEventListener('touchend', e => { const t = e.changedTouches[0], dx = t.clientX - x; if (Math.abs(dx) > 70 && Math.abs(t.clientY - y) < 50) { e.preventDefault(); pasa(linea + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); } });
  }
  function chooseSheet() { open(`<h2>¿Dónde empiezas?</h2><p class="mute">Elige la primera estación que no domines. Las anteriores quedan abiertas.</p><div>${Z.units.map(U => `<button class="les" style="--h:${tono(U.sec)}" data-a="startat" data-v="${U.n}"><span class="n" style="background:var(--stage)">${U.n + 1}</span><span class="grow"><b>${esc(U.t)}</b><span class="mute sm">${esc(U.goal)}</span></span></button>`).join('')}</div>`); }
  function sec(s, i, dir) {
    const c = cur(), op = st.secOpen(i), tst = st.testOf(i), n = s.units.filter(st.unitDone).length;
    const unit = u => {
      const U = Z.units[u], dn = st.unitDone(u), un = st.unitOpen(u), cu = c && c.u === u, h = st.P(u).filter(x => x === 3).length;
      return `<button class="stn ${dn ? 'done' : un ? '' : 'lock'} ${cu ? 'cur' : ''}" data-a="unit" data-v="${u}"><span class="dot">${dn ? I.ok : ''}</span><span class="tx"><b>${esc(U.t)}</b><span>${esc(U.goal)}${h && !dn ? `. Llevas ${h} de 5` : ''}</span></span></button>`;
    };
    const td = tst && tst.ok, tc = c && c.test === i, ts = st.secDone(i);
    return `<section class="sec" style="--h:${tono(i)};--dir:${dir || 0}"><button class="sech" data-a="sec" data-v="${i}"><span class="grow"><h2>${esc(s.t)}</h2><p>${esc(s.d)}</p></span><span class="d">${n} de ${s.units.length}</span></button>
<div class="map">${s.units.map(unit).join('')}<button class="stn test ${td ? 'done' : ts || op ? '' : 'lock'} ${tc ? 'cur' : ''}" data-a="test" data-v="${i}"><span class="dot">${td ? I.ok : ''}</span><span class="tx"><b>Control ${s.line}</b><span>${td ? (tst.skip ? 'Superado con una prueba posterior' : 'Superado: ' + tst.p + ' %') : '15 preguntas, 5 minutos como máximo'}</span></span></button></div></section>`;
  }
  function unitSheet(u) {
    const U = Z.units[u], op = st.unitOpen(u), P = st.P(u);
    const nxt = P.findIndex(x => x !== 3);
    open(`<h2>${esc(U.t)}</h2><p class="mute">${esc(U.goal)}</p>${op ? '' : `<p class="pan" style="margin-bottom:0">Esta estación se abre al terminar las anteriores. Si ya sabes lo de antes, puedes saltar directamente hasta aquí.</p><button class="btn" data-a="startat" data-v="${u}">Saltar hasta aquí</button>`}${st.skipped(u) ? `<p class="pan" style="margin-bottom:0">Te la saltaste. Haz las lecciones que quieras o vuelve a poner aquí el inicio de tu ruta.</p><button class="btn alt" data-a="startat" data-v="${u}">Empezar mi ruta aquí</button>` : ''}
<div>${Z.lessonNames.map((n, l) => `<button class="les ${P[l] === 3 ? 'done' : ''} ${op && l === nxt ? 'now' : ''}" data-a="lesson" data-u="${u}" data-l="${l}" ${op && (l <= nxt || nxt < 0) ? '' : 'disabled'}><span class="n">${P[l] === 3 ? I.ok : l + 1}</span><span class="grow"><b>${n}</b><span class="mute sm">${P[l] === 3 ? (st.skipped(u) ? 'Saltada. Tócala para hacerla' : 'Hecha. Tócala para repetirla') : P[l] ? 'A medias: te falta una parte corta' : l === 4 ? 'Mini diálogo y práctica final' : l === 3 ? 'Construye y escribe frases' : 'Unas ' + Math.round(U.words.length / 3) + ' palabras nuevas'}</span></span></button>`).join('')}</div>
<div class="duo"><button class="btn alt" data-a="gram" data-v="${u}">Gramática</button><button class="btn alt" data-a="words" data-v="${u}">Palabras</button></div>`);
  }
  function secSheet(i) {
    const s = Z.sections[i], t = st.testOf(i);
    open(`<div class="row"><span class="badge">${s.line}</span><h2>${esc(s.t)}</h2></div><p>${esc(s.d)}</p>
${t && t.ok ? '<p>Esta línea ya está superada. Puedes repetir sus estaciones o el control cuando quieras.</p>' : `<p>¿Ya dominas esto? Haz la prueba: 15 preguntas, 5 minutos como máximo y un 80 % para aprobar. Si apruebas, te saltas ${i ? 'las líneas hasta la ' + s.line + ' incluida' : 'esta línea entera'}. Sus palabras irán saliendo en los repasos para comprobar que siguen ahí.</p>`}
<button class="btn" data-a="skip" data-v="${i}">${t && t.ok ? 'Repetir el control' : 'Hacer la prueba'}</button><button class="btn alt" data-a="close">Ahora no</button>`);
  }
  function gramSheet(u) { const U = Z.units[u]; open(U.cards.map((_, c) => `<div class="card">${cardHtml(u, c)}</div>`).join('') + '<button class="btn alt" data-a="close">Cerrar</button>'); }
  function gen(it) { return it.noun ? `<span class="${it.art}">${it.art}</span> ${esc(it.sg)}` : esc(it.de); }
  const plural = it => it.plOnly ? 'solo plural' : it.noun ? (it.pl === '-' ? 'sin plural' : 'plural: die ' + esc(it.pl)) : '';
  function wordSheet(u) { open(`<h2>${esc(Z.units[u].t)}</h2><ul class="wl">${Z.units[u].words.map(id => { const it = Z.items[id]; return `<li>${spk(it.de)}<span class="grow"><b>${gen(it)}</b><span class="mute sm">${esc(it.es.split('/')[0])}${plural(it) ? ' · ' + plural(it) : ''}</span></span></li>`; }).join('')}</ul><button class="btn alt" data-a="close">Cerrar</button>`); }
  const spk = (t, slow, cls) => Z.audio.has() && st.S.set.audio ? `<button class="spk ${slow ? 'slow' : ''} ${cls || ''}" data-a="say" data-t="${esc(t)}" ${slow ? 'data-slow="1" aria-label="Escuchar despacio"' : 'aria-label="Escuchar"'}>${slow ? I.snail : I.spk}</button>` : '';
  /* formato de las fichas: "= celda | celda" tabla · "> alemán | español" ejemplo · "! texto" aviso · **negrita** */
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\b(der|die|das)~/g, '<b class="$1">$1</b>').replace(/~(m|f|n)\{([^}]+)\}/g, (m, g, t) => `<b class="${{ m: 'der', f: 'die', n: 'das' }[g]}">${t}</b>`);
  function cardHtml(u, c) {
    const C = Z.units[u].cards[c]; let h = `<h2>${esc(C.t)}</h2>`, tb = [];
    const fl = () => { if (tb.length > 2 && tb[0].length > 1) h += '<button class="tapa" data-a="tapa">Tápala y pruébate</button>'; if (tb.length) h += '<table>' + tb.map((r, i) => '<tr>' + r.map(x => i === 0 ? `<th>${fmt(x)}</th>` : `<td>${fmt(x)}</td>`).join('') + '</tr>').join('') + '</table>'; tb = []; };
    for (const l of Z.lines(C.b)) {
      if (l[0] === '=') { tb.push(l.slice(1).split('|').map(x => x.trim())); continue; } fl();
      if (l[0] === '>') { const [a, b] = l.slice(1).split('|').map(x => x.trim()); h += `<div class="eg">${spk(a.replace(/\*\*|~[mfn]\{|\}|~/g, ''))}<span><b>${fmt(a)}</b><span class="mute">${fmt(b)}</span></span></div>`; }
      else if (l[0] === '!') h += `<p class="oj"><b>Ojo si hablas español.</b> ${fmt(l.slice(1).trim())}</p>`;
      else h += `<p>${fmt(l)}</p>`;
    } fl(); return h;
  }

  /* ---------- elegir duración ---------- */
  let pend = null;
  function askLen(title, sub, go) {
    pend = go; const l = st.S.set.len;
    open(`<h2>${esc(title)}</h2>${sub ? `<p class="mute">${sub}</p>` : ''}<div class="len"><button class="btn ${l === 2 ? 'last' : ''}" data-a="len" data-v="2">2 min<small>8 o 10 ejercicios rápidos</small></button><button class="btn five ${l === 5 ? 'last' : ''}" data-a="len" data-v="5">5 min<small>Sesión completa</small></button></div>`);
  }

  /* ---------- entrenar ---------- */
  function train() {
    const due = st.due().length, er = Object.keys(st.S.err).filter(i => Z.items[i]).length;
    const b = (a, cl, ic, t, s) => `<button class="tr ${cl}" data-a="train" data-v="${a}"><span class="ic">${ic}</span><span><b>${t}</b><p>${s}</p></span></button>`;
    return `<div class="scroll"><h1 class="cab1">Entrenar</h1><div class="bento">
${b('review', 'w st', due || I.ok, 'Repaso', due ? (due === 1 ? 'Te toca un repaso' : 'Te tocan hoy, antes de que se te olviden') : 'Todo al día. Puedes repasar lo más flojo')}
${Z.stories ? `<button class="tr w" data-a="cuentos"><span class="ic" lang="de">„…“</span><span><b>Historias</b><p>Lee y escucha alemán seguido, a tu nivel</p></span></button>` : ''}
${b('art', 'w', '<span class="der">der</span><span class="die">die</span><span class="das">das</span>', 'Género', 'Lanza cada palabra a su artículo')}
${b('orden', '', '<mark>2.º</mark>', 'Orden', 'Pon el verbo en su sitio')}
${b('case', '', 'de<mark>m</mark>', 'Casos', 'Artículos y terminaciones')}
${b('conj', '', 'du geh<mark>st</mark>', 'Conjugación', 'Presente y pasados')}
${b('oido', '', I.spk, 'Oído', 'Entiende sin leer')}
${b('err', 'w', er, 'Mis errores', er ? 'Lo que has fallado, hasta que salga dos veces' : 'Ahora mismo no tienes errores pendientes')}</div></div>`.replace('du geh<mark>st</mark>', '-<mark>st</mark>');
  }
  const MODES = {
    conj: ['Conjugación', [['mix', 'Mezcla según mi nivel'], ['pres', 'Solo presente'], ['perf', 'Participios y Perfekt'], ['past', 'Präteritum: war, hatte, konnte…']]],
    case: ['Casos y terminaciones', [['mix', 'Mezcla según mi nivel'], ['akk', 'Nominativo o acusativo'], ['dat', 'Acusativo o dativo'], ['adj', 'Terminaciones del adjetivo']]]
  };

  /* ---------- progreso ---------- */
  function stats() {
    const S = st.S; let a = 0, b = 0, c = 0; for (const id of Z.wordIds) { const l = st.level(id); if (l < 0) continue; if (l < 2) a++; else if (l < 4) b++; else c++; }
    const seen = a + b + c, tot = Z.wordIds.length, ds = Object.values(S.days), sum = k => ds.reduce((x, d) => x + (d[k] || 0), 0), ok = sum('c'), w = sum('w'), secs = sum('s'), fr = Z.units.reduce((n, u) => n + u.sents.filter(id => st.level(id) >= 0).length, 0);
    const now = new Date(), y = now.getFullYear(), m = now.getMonth(), f = (new Date(y, m, 1).getDay() + 6) % 7, nd = new Date(y, m + 1, 0).getDate(), mes = now.toLocaleDateString('es-ES', { month: 'long' });
    const hechas = Z.units.filter(u => st.unitDone(u.n) && !st.skipped(u.n)).reverse(), salt = Z.units.filter(u => st.skipped(u.n)).length, lista = hechas.slice(0, todo ? 99 : 5);
    const seg = (n, col) => `<span style="width:${n / tot * 100}%;background:${col}"></span>`;
    const dificil = Object.keys(S.srs).filter(i => Z.items[i] && Z.items[i].k === 'w' && S.srs[i][4] > 1).sort((p, q) => S.srs[q][4] - S.srs[p][4]).slice(0, 5);
    return `<div class="scroll"><section class="hero" style="padding-bottom:24px"><div style="height:calc(var(--st) + 22px)"></div><p style="font:700 17px var(--disp)">Ya has trabajado</p><h1 style="font-size:64px;margin:2px 0 4px">${seen}</h1><p style="font-size:19px">${seen === 1 ? 'palabra' : 'palabras'}${fr ? ` y ${pl(fr, 'frase', 'frases')}` : ''}. ${c ? `${c === 1 ? 'Una ya está asentada' : c + ' ya están asentadas'}.` : 'Las primeras se asientan en unas semanas de repasos.'}</p></section>
<div class="pan"><h3>Ahora ya puedes</h3>${lista.length ? `<ul class="wl">${lista.map(u => { const x = Z.items[u.sents[0]]; return `<li style="--h:${tono(u.sec)}">${spk(Z.show(x.de))}<span class="grow"><b>${esc(u.goal)}</b><span class="mute sm" lang="de">${esc(Z.show(x.de))}</span></span></li>`; }).join('')}</ul>${hechas.length > 5 ? `<button class="btn alt" data-a="todo">${todo ? 'Ver menos' : 'Ver las ' + hechas.length}</button>` : ''}` : `<p class="mute">Cuando termines una estación, aquí verás lo que ya sabes hacer en alemán.${salt ? ` De momento te has saltado ${pl(salt, 'estación', 'estaciones')} que ya dominabas.` : ''}</p>`}</div>
<div class="pan"><h3>Tus palabras</h3><div class="meter">${seg(c, 'var(--ok)')}${seg(b, 'var(--strong)')}${seg(a, 'var(--stage)')}</div><div class="leg"><span><i style="background:var(--stage)"></i>${a} nuevas</span><span><i style="background:var(--strong)"></i>${b} en marcha</span><span><i style="background:var(--ok)"></i>${c} asentadas</span></div><p class="mute sm" style="margin-top:8px">El curso tiene ${tot}.</p></div>
${dificil.length ? `<div class="pan"><h3>Las que más se te resisten</h3><ul class="wl">${dificil.map(i => { const x = Z.items[i]; return `<li>${spk(x.de)}<span class="grow"><b>${gen(x)}</b><span class="mute sm">${esc(x.es.split('/')[0])}</span></span></li>`; }).join('')}</ul></div>` : ''}
<div class="pan"><div class="row" style="margin-bottom:12px;justify-content:space-between"><h3 style="margin:0;text-transform:capitalize">${mes}</h3><span class="row d" style="gap:5px;font-size:17px"><span style="width:22px">${I.fire}</span>${pl(st.streakNow(), 'día seguido', 'días seguidos')}</span></div><div class="cal">${[...'LMXJVSD'].map(x => `<span class="h">${x}</span>`).join('')}${'<span></span>'.repeat(f)}${[...Array(nd)].map((_, i) => { const k = Z.dayStr(new Date(y, m, i + 1, 12)); return `<span class="${S.days[k] && S.days[k].n ? 'y' : ''} ${k === Z.today() ? 't' : ''}">${i + 1}</span>`; }).join('')}</div></div>
<div class="pan nums"><div><b>${ok + w ? Math.round(ok / (ok + w) * 100) + ' %' : '–'}</b><span>de aciertos</span></div><div><b>${secs < 3600 ? Math.round(secs / 60) + ' min' : (secs / 3600).toFixed(1).replace('.', ',') + ' h'}</b><span>de estudio</span></div><div><b>${S.best}</b><span>mejor racha</span></div></div></div>`;
  }
  let todo = false;

  /* ---------- ajustes ---------- */
  function sets() {
    const s = st.S.set, vs = Z.audio.voices(), sw = (k, t, d) => `<button class="set" data-a="tog" data-v="${k}" role="switch" aria-checked="${!!s[k]}"><span class="grow">${t}${d ? `<small>${d}</small>` : ''}</span><span class="sw ${s[k] ? 'on' : ''}"></span></button>`;
    const seg = (k, o) => `<div class="seg">${o.map(([v, t]) => `<button data-a="seg" data-k="${k}" data-v="${v}" class="${String(s[k]) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
    const inst = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    return `<div class="scroll"><h1 class="cab1">Ajustes</h1>
${inst ? '' : '<div class="pan" style="background:var(--warnbg)"><h3>Instálala en tu iPhone</h3><p>En Safari, toca <b>Compartir</b> y después <b>Añadir a pantalla de inicio</b>. Hazlo antes de empezar: la app instalada guarda su propio progreso, aparte del de Safari.</p></div>'}
<div class="pan"><h3>Objetivo diario</h3>${seg('goal', [[10, '10'], [20, '20'], [40, '40'], [60, '60 XP']])}<p class="mute sm" style="margin-top:9px">Una sesión de 2 min da unos 12 XP. Una de 5 min, unos 25.</p></div>
<div class="pan"><h3>Voz y sonido</h3>${sw('audio', 'Voz alemana', vs.length ? 'Ejercicios de escuchar y botones de audio' : 'No encuentro ninguna voz alemana. La app funciona igual sin ella.')}
${vs.length ? `<label class="set"><span class="grow">Voz</span><select class="pick" id="voz">${vs.map(v => `<option value="${esc(v.voiceURI)}" ${Z.audio.voice() === v ? 'selected' : ''}>${esc(v.name.replace(/\(.*?(Germany|Deutschland|Alemania).*?\)/, ''))}</option>`).join('')}</select></label>
<div class="set"><span class="grow">Velocidad</span>${seg('rate', [[.8, 'Baja'], [1, 'Normal'], [1.15, 'Alta']])}</div><button class="set" data-a="say" data-t="Hallo! Ich heiße Zack und komme aus Deutschland."><span class="grow">Probar la voz</span>${I.spk.replace('<svg', '<svg width="28"')}</button>` : ''}
<p class="mute sm" style="margin:6px 0 10px">Para una voz mejor: Ajustes del iPhone, Accesibilidad, Lectura y selección, Voces, Alemán.</p>${sw('sound', 'Efectos de sonido')}</div>
<div class="pan"><h3>Aspecto</h3>${seg('theme', [['auto', 'Automático'], ['light', 'Claro'], ['dark', 'Oscuro']])}</div>
<div class="pan"><h3>Copia de seguridad</h3><p class="mute sm" style="margin-bottom:12px">${st.S.bk ? 'Última copia: ' + st.S.bk.split('-').reverse().join('/') + '. ' : ''}Tu progreso vive solo en este iPhone. Guarda una copia de vez en cuando.</p><button class="btn" data-a="export">Guardar copia</button><div style="height:10px"></div><button class="btn alt" data-a="import">Recuperar copia</button><input type="file" id="file" accept=".json,application/json,text/plain" hidden></div>
<div class="pan"><h3>Mi nivel</h3><p class="mute sm" style="margin-bottom:12px">Cambia la estación en la que vas. No se borra nada de lo que has aprendido.</p><button class="btn alt" data-a="level">Repetir la prueba de nivel</button><div style="height:10px"></div><button class="btn alt" data-a="choose">Elegir estación</button></div>
<div class="pan"><h3>Empezar de cero</h3><p class="mute sm" style="margin-bottom:12px">Borra todo el progreso de este dispositivo.</p><button class="btn alt" data-a="reset">Borrar progreso</button></div>
<p class="mute sm center">Zack ${Z.version || ''} · Hecha para Mr. James</p></div>`;
  }
  async function doExport() {
    const txt = st.exportText(), name = 'zack-copia-' + Z.today() + '.json', ok = () => { st.S.bk = Z.today(); st.save(); render(true); };
    try {
      const f = new File([txt], name, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); ok(); toast('Copia guardada'); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    open(`<h2>Tu copia de seguridad</h2><p>Descárgala o cópiala y pégala en Notas.</p><textarea class="inp" id="bktxt" rows="5" readonly style="font-size:16px">${esc(txt)}</textarea><button class="btn" data-a="dl">Descargar archivo</button><button class="btn alt" data-a="copy">Copiar texto</button>`);
    ok(); sheet.dataset.name = name;
  }
  function impSheet() { open(`<h2>Recuperar copia</h2><p>Elige el archivo que guardaste o pega aquí el texto de la copia.</p><button class="btn" data-a="pickfile">Elegir archivo</button><textarea class="inp" id="paste" rows="4" placeholder="Pega aquí el texto" style="font-size:16px"></textarea><button class="btn alt" data-a="imptext">Usar el texto pegado</button>`); }
  let cand = null;
  function confirmImport(txt) {
    cand = st.parseBackup(txt);
    if (!cand) { toast('Esa copia no es válida. Tu progreso sigue como estaba.', 3600); return; }
    open(`<h2>¿Usar esta copia?</h2><p>Tiene ${cand.xp} XP y ${pl(Object.keys(cand.srs).length, 'elemento', 'elementos')} en repaso. Sustituirá tu progreso actual, de ${st.S.xp} XP.</p><button class="btn" data-a="doimport">Sí, usar la copia</button><button class="btn alt" data-a="close">Cancelar</button>`);
  }

  /* ---------- acciones ---------- */
  function start(mk) {
    const go = () => { let s; try { s = mk(); } catch (e) { console.error(e); toast('No he podido preparar la sesión. Prueba otra vez.'); return; } if (!s || !s.q.length) { toast(s && s.type === 'err' ? 'No tienes errores pendientes. ¡Bien!' : 'Todavía no hay nada que practicar aquí.'); return; } close(); Z.play(s); };
    const old = Z.ses.load();
    if (!old) return go();
    pend = go;
    open(`<h2>Tienes una sesión a medias</h2><p>${esc(old.title)}, vas por ${Math.min(old.i + 1, old.q.length)} de ${old.q.length}. Si empiezas otra, lo que ya has contestado se conserva en tus repasos.</p><button class="btn" data-a="resume">Continuarla</button><button class="btn alt" data-a="pend">Empezar otra</button>`);
  }
  const act = {
    close, tab(e) { tab = e.v; render(); },
    linea(e) { pasa(+e.v, +e.v > linea ? 1 : -1); }, todo() { todo = !todo; render(true); },
    cuento() { const x = Z.stories.next(); if (x && Z.stories.open) Z.stories.open(x.id); }, cuentos() { Z.stories.open(); },
    zack(e, b) { const [a, t] = phrase(); b.querySelectorAll('.bub').forEach(x => x.remove()); b.classList.remove('toca'); void b.offsetWidth; b.classList.add('toca'); b.insertAdjacentHTML('beforeend', `<span class="bub"><b lang="de">${a}</b>${t}</span>`); Z.fx.toc(); Z.audio.say(a); const k = b.lastElementChild; setTimeout(() => k.remove(), 3200); },
    tapa(e, b) { const t = b.nextElementSibling, on = !t.classList.contains('tap'); t.classList.toggle('tap', on); t.querySelectorAll('td:last-child').forEach(x => x.classList.toggle('tp', on)); b.textContent = on ? 'Destápala' : 'Tápala y pruébate'; },
    say(e, b) { Z.audio.say(e.t, !!e.slow, on => b.classList.toggle('on', on)); },
    quick(e) { start(() => Z.make.quick(+e.v)); }, pend() { const p = pend; pend = null; close(); if (p) p(); },
    resume() { const s = Z.ses.load(); close(); if (s) Z.play(s, true); else render(); },
    unit(e) { unitSheet(+e.v); }, sec(e) { secSheet(+e.v); }, gram(e) { gramSheet(+e.v); }, words(e) { wordSheet(+e.v); },
    lesson(e) { const u = +e.u, l = +e.l; askLen(Z.lessonNames[l], esc(Z.units[u].t) + (st.P(u)[l] && st.P(u)[l] !== 3 ? '. Ya tienes una parte hecha.' : '. Dos sesiones de 2 min completan la misma lección.'), n => start(() => Z.make.lesson(u, l, n))); },
    test(e) { const i = +e.v; if (!st.secDone(i)) return secSheet(i); open(`<h2>Control ${Z.sections[i].line}</h2><p>15 preguntas de toda la línea, 5 minutos como máximo. Apruebas con un 80 %. Si no llegas, puedes seguir adelante y repetirlo cuando quieras.</p><button class="btn" data-a="dotest" data-v="${i}">Empezar</button><button class="btn alt" data-a="close">Ahora no</button>`); },
    dotest(e) { start(() => Z.make.test(+e.v)); }, skip(e) { const i = +e.v; start(() => Z.make.test(i, !st.secDone(i))); },
    len(e) { const n = +e.v, p = pend; st.S.set.len = n; st.save(); pend = null; close(); if (p) p(n); },
    train(e) {
      const v = e.v, M = Z.make;
      if (v === 'review') { if (!Object.keys(st.S.srs).length) return toast('Haz primero una lección y aquí tendrás tus repasos.'); return askLen('Repaso', 'Lo que falles volverá antes.', n => start(() => M.review(n))); }
      if (v === 'err') { if (!Object.keys(st.S.err).length) return toast('No tienes errores pendientes. ¡Bien!'); return askLen('Mis errores', 'Un error sale de la lista cuando lo aciertas dos veces.', n => start(() => M.mistakes(n))); }
      if (v === 'art') return askLen('Género', 'Azul para der, rosa para die y verde para das. Puedes lanzar la ficha o tocar.', n => start(() => M.trArt(n)));
      if (v === 'orden') return askLen('Orden', 'Coloca las palabras. Si fallas, verás moverse la frase hasta su orden correcto.', n => start(() => M.trOrden(n)));
      if (v === 'oido') { if (!Z.canHear()) return toast('Hace falta la voz alemana. Actívala en Ajustes.'); return askLen('Oído', 'Escucha primero, sin leer. Con el caracol suena despacio.', n => start(() => M.trOido(n))); }
      const [t, o] = MODES[v]; open(`<h2>${t}</h2><div>${o.map(([k, n]) => `<button class="les" data-a="mode" data-k="${v}" data-v="${k}"><b>${n}</b></button>`).join('')}</div>`);
    },
    mode(e) { const f = e.k === 'conj' ? 'trConj' : 'trCase'; askLen(MODES[e.k][0], MODES[e.k][1].find(x => x[0] === e.v)[1], n => start(() => Z.make[f](n, e.v))); },
    tog(e) { const s = st.S.set; s[e.v] = !s[e.v]; if (e.v === 'audio') s.mute = 0; st.save(); render(true); },
    seg(e) { st.S.set[e.k] = e.k === 'theme' ? e.v : +e.v; st.save(); theme(); render(true); },
    export: doExport, import: impSheet, pickfile() { $('#file').click(); }, imptext() { const t = $('#paste').value; if (t.trim()) confirmImport(t); },
    doimport() { if (cand) { st.replace(cand); Z.ses.save(null); cand = null; close(); theme(); render(); toast('Copia recuperada'); } },
    dl() { const a = D.createElement('a'); a.href = URL.createObjectURL(new Blob([$('#bktxt').value], { type: 'application/json' })); a.download = sheet.dataset.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); },
    async copy() { const t = $('#bktxt'); try { await navigator.clipboard.writeText(t.value); } catch (e) { t.select(); D.execCommand('copy'); } toast('Texto copiado'); },
    reset() { open('<h2>¿Borrar todo?</h2><p>Perderás la racha, los XP y todas las palabras aprendidas. Guarda antes una copia si tienes dudas.</p><button class="btn ko" data-a="doreset">Sí, borrar todo</button><button class="btn" data-a="close">No, conservarlo</button>'); },
    doreset() { st.reset(); Z.ses.save(null); close(); theme(); tab = 'ruta'; render(); toast('Empezamos de cero'); },
    level() { start(() => Z.make.level()); }, choose() { chooseSheet(); },
    startat(e) { st.startAt(+e.v); st.save(); close(); tab = 'ruta'; render(); toast('Empiezas en «' + Z.units[+e.v].t + '»'); },
    update() { close(); if (Z.waiting) Z.waiting.postMessage('actualiza'); }
  };
  D.addEventListener('click', e => { const q = e.target.closest('.tp'); if (q) { q.classList.remove('tp'); return; } const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const f = act[b.dataset.a]; if (f) f(b.dataset, b, e); });
  D.addEventListener('change', e => {
    if (e.target.id === 'voz') { st.S.set.voice = e.target.value; st.save(); Z.audio.say('Hallo! Wie geht es dir?'); }
    if (e.target.id === 'file' && e.target.files[0]) { const r = new FileReader(); r.onload = () => confirmImport(r.result); r.readAsText(e.target.files[0]); e.target.value = ''; }
  });
  D.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('on')) close(); });

  /* teclado del iPhone: la pantalla se ajusta al hueco visible */
  const vv = G.visualViewport;
  function fit() { const h = vv ? vv.height : innerHeight, kb = vv && innerHeight - h > 120; D.documentElement.style.setProperty('--vh', kb ? h + 'px' : '100%'); D.body.classList.toggle('kb', !!(kb && D.activeElement && /INPUT|TEXTAREA/.test(D.activeElement.tagName))); if (kb) { scrollTo(0, 0); app.style.top = vv.offsetTop + 'px'; app.style.bottom = 'auto'; } else { app.style.top = ''; app.style.bottom = ''; } }
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }

  Z.version = '1.0';
  Object.assign(Z, { ui: { $, esc, I, perro, rol, compu, tono, tint, hue, open, close, toast, render, theme, spk, cardHtml, gen, plural, pl, act, get tab() { return tab; }, set tab(t) { tab = t; } } });

  async function boot() {
    Z.ready(); await st.load(); Z.S = st.S; theme();
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);
    render(); Z.booted = true;
    let day = Z.today(); // si cambia el día con la app abierta, se refresca
    D.addEventListener('visibilitychange', () => { if (D.hidden) { st.flush(); return; } if (!Z.playing && day !== Z.today()) { day = Z.today(); render(true); } });
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      try {
        const r = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
        const ask = w => { if (!navigator.serviceWorker.controller) return; Z.waiting = w; const t = setInterval(() => { if (Z.playing || sheet.classList.contains('on')) return; clearInterval(t); open('<h2>Hay una versión nueva</h2><p>Se actualiza en un segundo. Tu progreso se queda como está.</p><button class="btn" data-a="update">Actualizar</button><button class="btn alt" data-a="close">Más tarde</button>'); }, 800); };
        if (r.waiting) ask(r.waiting);
        r.addEventListener('updatefound', () => { const w = r.installing; if (w) w.addEventListener('statechange', () => { if (w.state === 'installed') ask(w); }); });
        let once = !navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (once) { once = false; return; } location.reload(); });
        D.addEventListener('visibilitychange', () => { if (!D.hidden) r.update().catch(() => {}); });
      } catch (e) { /* sin service worker la app funciona con conexión */ }
    }
  }
  D.addEventListener('DOMContentLoaded', boot);
})(window);
