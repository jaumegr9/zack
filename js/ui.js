/* Zack · pantallas: ruta, entrenar, progreso y ajustes */
(function (G) {
  'use strict';
  const Z = G.Z, st = Z.store, D = document, $ = s => D.querySelector(s);
  const app = $('#app'), sheet = $('#sheet');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pl = (n, a, b) => n + ' ' + (n === 1 ? a : b);
  const I = { // iconos
    fire: '<svg viewBox="0 0 24 24"><path fill="#ff6b1a" d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z"/><path fill="#ffcf1f" d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l5 5L19.5 7"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zm3 0h4V7a2 2 0 0 0-4 0z"/></svg>',
    spk: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.500 8.500 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>',
    snail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M2 19h15c3 0 4-2 4-5V9M21 9l1-3M19 9l-1-3M15 13a5.500 5.500 0 1 0-6 6"/><path d="M12 13.500a2.500 2.500 0 1 0-2.500 2.500"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4v5l6 6v5"/><circle cx="18" cy="6" r="2.500"/><circle cx="6" cy="4" r="1.500"/><circle cx="12" cy="20" r="1.500"/></svg>',
    gym: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M8 12h8M6 7v10M18 7v10M3 10v4M21 10v4"/></svg>',
    stat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M5 20v-6M12 20V4M19 20v-9"/></svg>',
    cog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.500"/><circle cx="8" cy="17" r="2.500"/></svg>'
  };
  /* Brezo, el bretzel */
  function brezo(m) {
    const mouth = { feliz: '<path d="M50 88q10 11 20 0z" fill="#5b1130"/>', guau: '<ellipse cx="60" cy="91" rx="7" ry="8" fill="#5b1130"/>', uy: '<path d="M52 94q8-8 16 0" fill="none" stroke="#5b1130" stroke-width="4" stroke-linecap="round"/>', piensa: '<path d="M53 91h13" stroke="#5b1130" stroke-width="4" stroke-linecap="round"/>' }[m] || '';
    const px = m === 'piensa' ? 3 : 0, py = m === 'piensa' ? -4 : m === 'uy' ? 3 : 0;
    const eye = x => `<g class="eye"><ellipse cx="${x}" cy="49" rx="12.500" ry="14" fill="#fff"/><circle cx="${x + px + (x < 60 ? 2 : -2)}" cy="${51 + py}" r="6.500" fill="#221d3d"/><circle cx="${x + px + (x < 60 ? 4 : 0)}" cy="${48 + py}" r="2.200" fill="#fff"/></g>`;
    const body = 'M60 113C22 113 6 72 12 44C17 16 50 13 60 40C70 13 103 16 108 44C114 72 98 113 60 113Z';
    return `<div class="brezo ${m === 'guau' ? 'hop' : ''}" aria-hidden="true"><svg viewBox="-6 0 132 138"><path d="M46 112v14h-8M74 112v14h8" fill="none" stroke="#7a3b12" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<path class="arm" d="M107 78l14-14" stroke="#7a3b12" stroke-width="6" stroke-linecap="round"/><path d="M13 78L1 90" stroke="#7a3b12" stroke-width="6" stroke-linecap="round"/>
<path d="${body}" fill="#ffe9b8"/><path d="${body}M60 40C58 62 46 74 24 90M60 40C62 62 74 74 96 90" fill="none" stroke="#8f4413" stroke-width="21" stroke-linejoin="round" stroke-linecap="round"/>
<path d="${body}M60 40C58 62 46 74 24 90M60 40C62 62 74 74 96 90" fill="none" stroke="#c96f22" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M17 38C22 24 36 19 46 26M74 26C84 19 98 24 103 38" fill="none" stroke="#f0a14f" stroke-width="5" stroke-linecap="round"/>
<g fill="#fff"><rect x="10" y="62" width="6" height="5" rx="1.500" transform="rotate(20 13 64)"/><rect x="28" y="101" width="6" height="5" rx="1.500" transform="rotate(35 31 103)"/><rect x="86" y="100" width="6" height="5" rx="1.500" transform="rotate(-30 89 102)"/><rect x="104" y="58" width="6" height="5" rx="1.500" transform="rotate(-15 107 60)"/><rect x="57" y="110" width="6" height="5" rx="1.500"/><rect x="57" y="36" width="6" height="5" rx="1.500" transform="rotate(25 60 38)"/></g>${eye(35)}${eye(85)}${mouth}</svg></div>`;
  }

  /* ---------- hojas y avisos ---------- */
  let onClose = null;
  function open(html, cb) { sheet.innerHTML = '<div class="bg" data-a="close"></div><div class="box" role="dialog" aria-modal="true">' + html + '</div>'; void sheet.offsetWidth; sheet.classList.add('on'); onClose = cb || null; }
  function close() { sheet.classList.remove('on'); const c = onClose; onClose = null; if (c) c(); }
  let tt; function toast(t, ms) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), ms || 2600); }

  /* ---------- armazón ---------- */
  let tab = 'ruta';
  const tabs = [['ruta', 'Ruta', I.map], ['entrenar', 'Entrenar', I.gym], ['progreso', 'Progreso', I.stat], ['ajustes', 'Ajustes', I.cog]];
  const nav = () => `<nav>${tabs.map(([k, n, i]) => `<button data-a="tab" data-v="${k}" class="${tab === k ? 'on' : ''}" ${tab === k ? 'aria-current="page"' : ''}>${i}${n}</button>`).join('')}</nav>`;
  function theme() { const t = st.S.set.theme; D.documentElement.dataset.theme = t === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : t; }
  function render(keep) {
    const sc = $('.scroll'), y = keep && sc ? sc.scrollTop : -1;
    D.body.classList.remove('kb');
    app.innerHTML = ({ ruta: home, entrenar: train, progreso: stats, ajustes: sets }[tab])() + nav();
    const n = $('.scroll'); if (y >= 0) n.scrollTop = y;
    if (tab === 'ruta') { tracks(); if (y < 0) { const c = $('.stn.cur'); if (c && c.closest('.sec').offsetTop > 60) n.scrollTop = Math.max(0, c.offsetTop + c.closest('.sec').offsetTop - 260); } }
  }

  /* ---------- ruta ---------- */
  const X = [48, 48, 104, 104, 48, 48];
  function top() {
    const d = st.S.days[Z.today()], x = d ? d.x : 0, g = st.S.set.goal, p = Math.min(100, x / g * 100), r = st.streakNow(), gt = p >= 100 ? '¡Objetivo cumplido! ' + x + ' XP' : x + ' de ' + g + ' XP hoy';
    return `<div class="top"><span class="chip" aria-label="Racha: ${pl(r, 'día', 'días')}" ${st.doneToday() ? '' : 'style="opacity:.6"'}>${I.fire}${r}</span><div class="goal"><i style="width:${p}%"></i><b>${gt}</b><b class="over" aria-hidden="true" style="clip-path:inset(0 ${100 - p}% 0 0)">${gt}</b></div></div>`;
  }
  function phrase() {
    const S = st.S, due = st.due().length, r = st.streakNow(), c = st.current(), h = new Date().getHours();
    const hi = h < 6 ? '¡Hola!' : h < 14 ? '¡Buenos días!' : h < 21 ? '¡Buenas tardes!' : '¡Buenas noches!';
    if (!S.xp && !Object.keys(S.prog).length) return ['feliz', '<b>¡Hola! Soy Brezo.</b> Empezamos de cero, en ratos de 2 a 5 minutos. ¿Ya sabes algo? Toca el nombre de una línea y haz su prueba.'];
    if (!c) return ['guau', '<b>¡Has llegado al final!</b> Ahora toca lo que más cuenta: repasar un poco cada día.'];
    if (r > 0 && !st.doneToday()) return ['piensa', `<b>${hi}</b> Tu racha es de ${pl(r, 'día', 'días')}. Con 2 minutos la mantienes.`];
    if (S.last && !r) return ['feliz', `<b>${hi}</b> Me alegro de verte. Dos minutos y volvemos a coger el ritmo.`];
    if (due > 12) return ['piensa', `<b>${hi}</b> Tienes ${due} repasos listos. Cuanto antes, menos se olvida.`];
    if (c.test !== undefined) return ['guau', '<b>¡Línea casi completa!</b> Solo te queda el control final.'];
    return ['feliz', `<b>${hi}</b> Ahora vas por «${esc(Z.units[c.u].t)}».` + (due ? ` Tienes ${pl(due, 'repaso', 'repasos')}.` : '')];
  }
  function home() {
    const [m, t] = phrase(), s = Z.ses.load();
    if (!st.S.begun && !st.S.xp) return top() + welcome(s);
    return top() + `<div class="scroll"><div class="say"><div style="width:84px;flex:none">${brezo(m)}</div><p class="bub">${t}</p></div>
${s ? `<button class="resume" data-a="resume"><span style="width:34px">${I.map}</span><span class="grow"><b>Continuar donde lo dejaste</b>${esc(s.title)} · ${s.len} min · vas por ${Math.min(s.i + 1, s.q.length)} de ${s.q.length}</span></button>` : ''}
${Z.sections.map(sec).join('')}</div>
<div class="dock"><button class="btn" data-a="quick" data-v="2">2 min<small>Empezar ya</small></button><button class="btn five" data-a="quick" data-v="5">5 min<small>Empezar ya</small></button></div>`;
  }
  function welcome(s) {
    return `<div class="scroll" style="display:flex;flex-direction:column;justify-content:center;gap:15px;text-align:center"><div style="width:150px;margin:0 auto">${brezo('feliz')}</div><h1>¡Hola! Soy Brezo</h1><p>Vamos a buscar tu sitio en la ruta para que no repitas lo que ya sabes. La prueba sube y baja de dificultad según contestes.</p>
${s ? '<button class="btn" data-a="resume">Seguir con lo que tenías a medias</button>' : ''}<button class="btn ${s ? 'alt' : ''}" data-a="level">Buscar mi nivel<small style="font:600 14px var(--body);opacity:.8">máx. 5 min</small></button><button class="btn alt" data-a="choose">Elegir yo dónde empiezo</button><button class="link" data-a="startat" data-v="0">Empezar por el principio</button></div>`;
  }
  function chooseSheet() { open(`<h2>¿Dónde empiezas?</h2><p class="mute">Elige la primera estación que no domines. Las anteriores quedan abiertas.</p><div>${Z.units.map(U => `<button class="les" data-a="startat" data-v="${U.n}"><span class="n" style="background:${Z.sections[U.sec].c};color:${Z.sections[U.sec].ink ? '#221d3d' : '#fff'}">${U.n + 1}</span><span class="grow"><b>${esc(U.t)}</b><span class="mute sm">${esc(U.goal)}</span></span></button>`).join('')}</div>`); }
  function sec(s, i) {
    const c = st.current(), op = st.secOpen(i), tst = st.testOf(i), n = s.units.filter(st.unitDone).length;
    const unit = (u, k) => {
      const U = Z.units[u], dn = st.unitDone(u), un = st.unitOpen(u), cur = c && c.u === u, x = X[k];
      return `<button class="stn ${dn ? 'done' : un ? '' : 'lock'} ${cur ? 'cur' : ''}" style="--x:${x};--c:${s.c}" data-a="unit" data-v="${u}"><span class="dot">${dn ? I.ok : un ? '' : ''}</span><span class="tx"><b>${esc(U.t)}</b><span>${esc(U.goal)}</span>${un && !dn ? `<span class="pips">${st.P(u).map(p => `<i class="${p === 3 ? 'f' : p ? 'h' : ''}"></i>`).join('')}</span>` : ''}</span>${cur ? brezo('feliz') : ''}</button>`;
    };
    const td = tst && tst.ok, tc = c && c.test === i, ts = st.secDone(i);
    return `<section class="sec" style="--c:${s.c}"><button class="sech ${s.ink ? 'ink' : ''}" data-a="sec" data-v="${i}"><span class="badge">${s.line}</span><span class="grow"><h2>${esc(s.t)}</h2><p>${esc(s.d)}</p></span><span class="d">${n}/${s.units.length}</span></button>
<div class="map" data-s="${i}">${s.units.map(unit).join('')}<button class="stn test ${td ? 'done' : ts || op ? '' : 'lock'} ${tc ? 'cur' : ''}" style="--x:62;--c:${s.c}" data-a="test" data-v="${i}"><span class="dot">${td ? I.ok : ''}</span><span class="tx"><b>Control ${s.line}</b><span>${td ? (tst.skip ? 'Superado con una prueba posterior' : 'Superado: ' + tst.p + ' %') : '15 preguntas en 5 minutos como máximo'}</span></span>${tc ? brezo('guau') : ''}</button></div></section>`;
  }
  function tracks() { // dibuja la línea que une las estaciones
    D.querySelectorAll('.map').forEach(m => {
      const s = Z.sections[m.dataset.s], n = s.units.length, H = 88, y0 = 8 + H / 2, xs = [...s.units.map((_, k) => X[k]), 62];
      const seg = (a, b) => { let d = ''; for (let k = a; k < b; k++) { const y = y0 + k * H, dx = Math.abs(xs[k + 1] - xs[k]), mid = (H - dx) / 2; d += (k === a ? `M${xs[k]} ${y}` : '') + `V${y + mid}L${xs[k + 1]} ${y + mid + dx}V${y + H}`; } return d; };
      let done = s.units.filter(st.unitDone).length; if (done < n && st.P(s.units[done]).some(Boolean)) done += 0;
      const h = m.offsetHeight, sv = `<svg class="track" width="100%" height="${h}" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="13"><path d="${seg(0, n)}" stroke="${s.c}" opacity=".26"/>${done ? `<path d="${seg(0, done)}" stroke="${s.c}"/>` : ''}</svg>`;
      m.insertAdjacentHTML('afterbegin', sv);
    });
  }
  function unitSheet(u) {
    const U = Z.units[u], op = st.unitOpen(u), P = st.P(u), c = st.current();
    const nxt = P.findIndex(x => x !== 3);
    open(`<h2>${esc(U.t)}</h2><p class="mute">${esc(U.goal)}</p>${op ? '' : `<p class="pan" style="margin-bottom:0">Esta estación se abre al terminar las anteriores. Si ya sabes lo de antes, puedes saltar directamente hasta aquí.</p><button class="btn" data-a="startat" data-v="${u}">Saltar hasta aquí</button>`}${st.skipped(u) ? `<p class="pan" style="margin-bottom:0">Te la saltaste. Haz las lecciones que quieras o vuelve a poner aquí el inicio de tu ruta.</p><button class="btn alt" data-a="startat" data-v="${u}">Empezar mi ruta aquí</button>` : ''}
<div>${Z.lessonNames.map((n, l) => `<button class="les ${P[l] === 3 ? 'done' : ''} ${op && l === nxt ? 'now' : ''}" data-a="lesson" data-u="${u}" data-l="${l}" ${op && (l <= nxt || nxt < 0) ? '' : 'disabled'}><span class="n">${P[l] === 3 ? I.ok : l + 1}</span><span class="grow"><b>${n}</b><span class="mute sm">${P[l] === 3 ? (st.skipped(u) ? 'Saltada. Tócala para hacerla' : 'Hecha. Tócala para repetirla') : P[l] ? 'A medias: te falta una parte corta' : l === 4 ? 'Mini diálogo y práctica final' : l === 3 ? 'Construye y escribe frases' : 'Unas ' + Math.round(U.words.length / 3) + ' palabras nuevas'}</span></span></button>`).join('')}</div>
<div class="duo"><button class="btn alt" data-a="gram" data-v="${u}">Gramática</button><button class="btn alt" data-a="words" data-v="${u}">Palabras</button></div>`);
    void c;
  }
  function secSheet(i) {
    const s = Z.sections[i], t = st.testOf(i);
    open(`<div class="row"><span class="badge" style="--c:${s.c};background:${s.c};color:${s.ink ? '#221d3d' : '#fff'}">${s.line}</span><h2>${esc(s.t)}</h2></div><p>${esc(s.d)}</p>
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
    const fl = () => { if (tb.length) h += '<table>' + tb.map((r, i) => '<tr>' + r.map(x => i === 0 ? `<th>${fmt(x)}</th>` : `<td>${fmt(x)}</td>`).join('') + '</tr>').join('') + '</table>'; tb = []; };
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
    const b = (a, c, ic, t, s, ink) => `<button class="tr ${ink ? 'ink' : ''}" style="--c:${c}" data-a="train" data-v="${a}"><span class="ic">${ic}</span><span class="grow"><b>${t}</b><span>${s}</span></span></button>`;
    return top() + `<div class="scroll"><h1 style="margin:6px 0 16px">Entrenar</h1>
${b('review', '#ffcf1f', due || I.ok, 'Repaso', due ? 'Te tocan ' + pl(due, 'repaso', 'repasos') + ' hoy' : 'Todo al día. Puedes repasar lo más flojo', 1)}
${b('err', '#e2383f', er, 'Mis errores', er ? 'Vuelve a lo que has fallado' : 'Ahora mismo no tienes errores pendientes')}
${b('art', '#2464e8', 'der', 'der, die, das', 'Género de los sustantivos, a toda velocidad')}
${b('case', '#7b4fd6', 'dem', 'Casos y terminaciones', 'den, dem, einen, einer y adjetivos')}
${b('conj', '#00857b', '-st', 'Conjugación', 'Presente, Perfekt y Präteritum')}
<p class="mute sm center">Lo que falles aquí saldrá más a menudo.</p></div>`;
  }
  const MODES = {
    conj: ['Conjugación', [['mix', 'Mezcla según mi nivel'], ['pres', 'Solo presente'], ['perf', 'Participios y Perfekt'], ['past', 'Präteritum: war, hatte, konnte…']]],
    case: ['Casos y terminaciones', [['mix', 'Mezcla según mi nivel'], ['akk', 'Nominativo o acusativo'], ['dat', 'Acusativo o dativo'], ['adj', 'Terminaciones del adjetivo']]]
  };

  /* ---------- progreso ---------- */
  function stats() {
    const S = st.S, t = Z.todayN(), wk = [...Array(7)].map((_, i) => { const n = t - 6 + i, k = Z.numToStr(n); return { d: 'DLMXJVS'[(n + 4) % 7], x: (S.days[k] || {}).x || 0 }; }), mx = Math.max(S.set.goal, ...wk.map(w => w.x));
    let a = 0, b = 0, c = 0; for (const id of Z.wordIds) { const l = st.level(id); if (l < 0) continue; if (l < 2) a++; else if (l < 4) b++; else c++; }
    const seen = a + b + c, tot = Z.wordIds.length, ok = Object.values(S.days).reduce((x, d) => x + d.c, 0), w = Object.values(S.days).reduce((x, d) => x + d.w, 0), secs = Object.values(S.days).reduce((x, d) => x + d.s, 0);
    const now = new Date(), y = now.getFullYear(), m = now.getMonth(), f = (new Date(y, m, 1).getDay() + 6) % 7, nd = new Date(y, m + 1, 0).getDate(), mes = now.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
    const un = Z.units.filter(u => st.unitDone(u.n)).length;
    const seg = (n, col) => `<span style="width:${n / tot * 100}%;background:${col}"></span>`;
    return `<div class="scroll" style="padding-top:calc(var(--st) + 16px)"><h1 style="margin-bottom:16px">Progreso</h1>
<div class="nums" style="margin-bottom:14px"><div><b>${st.streakNow()}</b><span>días de racha</span></div><div><b>${S.best}</b><span>mejor racha</span></div><div><b>${S.xp}</b><span>XP en total</span></div></div>
<div class="pan"><h3>Últimos 7 días</h3><div class="bars">${wk.map(w => `<div><b>${w.x || ''}</b><i class="${w.x ? 'v' : ''}" style="height:${Math.max(4, w.x / mx * 76)}%"></i>${w.d}</div>`).join('')}</div><p class="mute sm" style="margin-top:9px">XP por día. Tu objetivo es ${S.set.goal}.</p></div>
<div class="pan"><h3>${seen} de ${tot} palabras vistas</h3><div class="meter">${seg(c, 'var(--ok)')}${seg(b, '#2f8fe8')}${seg(a, 'var(--sun)')}</div><div class="leg"><span><i style="background:var(--sun)"></i>${a} nuevas</span><span><i style="background:#2f8fe8"></i>${b} en marcha</span><span><i style="background:var(--ok)"></i>${c} asentadas</span></div></div>
<div class="pan"><h3 style="text-transform:capitalize">${mes.replace(' de ', ' ')}</h3><div class="cal">${[...'LMXJVSD'].map(x => `<span class="h">${x}</span>`).join('')}${'<span></span>'.repeat(f)}${[...Array(nd)].map((_, i) => { const k = Z.dayStr(new Date(y, m, i + 1, 12)); return `<span class="${S.days[k] && S.days[k].n ? 'y' : ''} ${k === Z.today() ? 't' : ''}">${i + 1}</span>`; }).join('')}</div></div>
<div class="nums"><div><b>${un}/${Z.units.length}</b><span>estaciones</span></div><div><b>${ok + w ? Math.round(ok / (ok + w) * 100) + ' %' : '–'}</b><span>de aciertos</span></div><div><b>${secs < 3600 ? Math.round(secs / 60) + ' min' : (secs / 3600).toFixed(1).replace('.', ',') + ' h'}</b><span>de estudio</span></div></div></div>`;
  }

  /* ---------- ajustes ---------- */
  function sets() {
    const s = st.S.set, vs = Z.audio.voices(), sw = (k, t, d) => `<button class="set" data-a="tog" data-v="${k}" role="switch" aria-checked="${!!s[k]}"><span class="grow">${t}${d ? `<small>${d}</small>` : ''}</span><span class="sw ${s[k] ? 'on' : ''}"></span></button>`;
    const seg = (k, o) => `<div class="seg">${o.map(([v, t]) => `<button data-a="seg" data-k="${k}" data-v="${v}" class="${String(s[k]) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
    const inst = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    return `<div class="scroll" style="padding-top:calc(var(--st) + 16px)"><h1 style="margin-bottom:16px">Ajustes</h1>
${inst ? '' : '<div class="pan" style="background:var(--warnbg);border-color:transparent"><h3>Instálala en tu iPhone</h3><p>En Safari, toca <b>Compartir</b> y después <b>Añadir a pantalla de inicio</b>. Hazlo antes de empezar: la app instalada guarda su propio progreso, aparte del de Safari.</p></div>'}
<div class="pan"><h3>Objetivo diario</h3>${seg('goal', [[10, '10'], [20, '20'], [40, '40'], [60, '60 XP']])}<p class="mute sm" style="margin-top:9px">Una sesión de 2 min da unos 12 XP. Una de 5 min, unos 25.</p></div>
<div class="pan"><h3>Voz y sonido</h3>${sw('audio', 'Voz alemana', vs.length ? 'Ejercicios de escuchar y botones de audio' : 'No encuentro ninguna voz alemana. La app funciona igual sin ella.')}
${vs.length ? `<label class="set"><span class="grow">Voz</span><select class="pick" id="voz">${vs.map(v => `<option value="${esc(v.voiceURI)}" ${Z.audio.voice() === v ? 'selected' : ''}>${esc(v.name.replace(/\(.*?(Germany|Deutschland|Alemania).*?\)/, ''))}</option>`).join('')}</select></label>
<div class="set"><span class="grow">Velocidad</span>${seg('rate', [[.8, 'Baja'], [1, 'Normal'], [1.15, 'Alta']])}</div><button class="set" data-a="say" data-t="Hallo! Ich heiße Brezo und komme aus Deutschland."><span class="grow">Probar la voz</span>${I.spk.replace('<svg', '<svg width="28"')}</button>` : ''}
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
      if (v === 'art') return askLen('der, die, das', 'Azul para der, rosa para die y verde para das.', n => start(() => M.trArt(n)));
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
  D.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const f = act[b.dataset.a]; if (f) f(b.dataset, b, e); });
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
  Object.assign(Z, { ui: { $, esc, I, brezo, open, close, toast, render, theme, spk, cardHtml, gen, plural, pl, act, get tab() { return tab; }, set tab(t) { tab = t; } } });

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
