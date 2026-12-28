/* Zack · el teckel, los gestos y lo que se mueve */
(function (G) {
  'use strict';
  const Z = G.Z, D = document, quiet = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Zack, el teckel. m = humor, L = largo del cuerpo */
  function perro(m, L, parte) {
    L = L == null ? 70 : L; const X = 34 + L, C = 'var(--pelo)', O = 'var(--oreja)', T = 'var(--fuego)', N = 'var(--nariz)';
    const ojo = m === 'guau' ? `<path d="M${X + 11} -35q5-7 10 0" fill="none" stroke="var(--guino)" stroke-width="3.400" stroke-linecap="round"/>`
      : `<g class="ojo"><ellipse cx="${X + 16}" cy="-36" rx="5.200" ry="6" fill="#fff"/><circle cx="${X + 17.5}" cy="${m === 'piensa' ? -38.5 : m === 'uy' ? -34 : -36}" r="3.200" fill="#0b0b0c"/></g>`;
    const ceja = m === 'uy' ? `<path d="M${X + 9} -46l9-4" stroke="${O}" stroke-width="3" stroke-linecap="round"/>` : `<ellipse cx="${X + 16}" cy="-46" rx="4.500" ry="2.600" fill="${T}"/>`;
    const boca = { uy: `<path d="M${X + 31} -14q7-4 13 1" fill="none" stroke="${N}" stroke-width="2.800" stroke-linecap="round"/>`, piensa: `<path d="M${X + 32} -15h11" stroke="${N}" stroke-width="2.800" stroke-linecap="round"/>` }[m]
      || `<path d="M${X + 33} -13c1 13 13 13 12 0z" fill="var(--acc)"/><path d="M${X + 27} -17q9 7 24 1" fill="none" stroke="${N}" stroke-width="2.800" stroke-linecap="round"/>`;
    const pata = (x, k) => `<path d="M${x} 14v18" stroke="${k % 2 ? C : O}" stroke-width="13" stroke-linecap="round"/><path d="M${x} 35h6" stroke="${T}" stroke-width="10" stroke-linecap="round"/>`;
    const ang = m === 'piensa' ? -9 : m === 'uy' ? 7 : 0;
    const tras = `<path class="cola" d="M18 -2C4 -6 0 -20 4 -34" fill="none" stroke="${C}" stroke-width="8" stroke-linecap="round"/>${pata(33, 2)}`;
    const cabeza = `<path d="M${X - 6} 14q14 0 18-16" fill="none" stroke="${T}" stroke-width="9" stroke-linecap="round"/><g transform="rotate(${ang} ${X} -10)"><path d="M${X} 0L${X + 8} -30" stroke="${C}" stroke-width="27" stroke-linecap="round"/><path d="M${X - 9} -5q12 8 24 -1" fill="none" stroke="var(--acc)" stroke-width="7" stroke-linecap="round"/>
<path d="M${X + 6} -57C${X + 22} -57 ${X + 27} -46 ${X + 34} -40L${X + 52} -33C${X + 62} -29 ${X + 60} -14 ${X + 48} -14H${X + 14}C${X - 14} -14 ${X - 16} -57 ${X + 6} -57Z" fill="${C}"/><path d="M${X + 24} -14C${X + 30} -25 ${X + 46} -27 ${X + 59} -23C${X + 59} -17 ${X + 54} -14 ${X + 48} -14Z" fill="${T}"/>
${boca}<ellipse cx="${X + 56}" cy="-32" rx="6.500" ry="5.200" fill="${N}"/><ellipse cx="${X + 54.5}" cy="-34" rx="1.800" ry="1.100" fill="#fff" opacity=".7"/>${ojo}${ceja}<path class="oreja" d="M${X + 2} -54C${X - 16} -56 ${X - 22} -30 ${X - 18} -14C${X - 15} -2 ${X + 2} -4 ${X + 5} -18C${X + 8} -32 ${X + 12} -50 ${X + 2} -54Z" fill="${O}"/></g>`;
    const box = parte === 'tras' ? [-6, 46] : parte === 'cara' ? [X - 28, 94] : [-6, X + 72];
    const lomo = `<path d="M20 4H${X}" stroke="${C}" stroke-width="34" stroke-linecap="round"/>`;
    return `<svg class="perro ${m}" viewBox="${box[0]} -76 ${box[1]} 118" aria-hidden="true">${parte === 'cara' ? `${pata(X - 8, 4)}<path d="M${X - 28} 4H${X}" stroke="${C}" stroke-width="34"/><circle cx="${X}" cy="4" r="17" fill="${C}"/>${pata(X - 20, 3)}${cabeza}`
      : parte === 'tras' ? `${tras}<path d="M20 4H40" stroke="${C}" stroke-width="34"/><circle cx="20" cy="4" r="17" fill="${C}"/>${pata(22, 1)}` : `${tras}${pata(X - 8, 4)}${lomo}${pata(22, 1)}${pata(X - 20, 3)}${cabeza}`}</svg>`;
  }
  const RAYO = '<svg viewBox="0 0 22 26" fill="var(--acc)"><path d="M13 0L1 15h8l-2 11L21 9h-9z"/></svg>';

  /* mueve elementos desde donde estaban hasta donde están ahora */
  const rects = els => new Map([...els].map(e => [e, e.getBoundingClientRect()]));
  function flip(old, ms) {
    if (quiet()) return;
    old.forEach((r, e) => { if (!e.isConnected || !e.animate) return; const n = e.getBoundingClientRect(), x = r.left - n.left, y = r.top - n.top; if (Math.abs(x) + Math.abs(y) > 1) e.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: 'none' }], { duration: ms || 320, easing: 'cubic-bezier(.2,.9,.25,1.12)' }); });
  }
  let sw = null; // toque háptico en iPhone: Safari solo lo da al cambiar un interruptor nativo
  function toc() {
    try {
      if (navigator.vibrate) return void navigator.vibrate(8);
      if (!sw) { sw = D.createElement('label'); sw.setAttribute('aria-hidden', 'true'); sw.style.cssText = 'position:fixed;left:-99px;opacity:0;pointer-events:none'; sw.innerHTML = '<input type="checkbox" switch tabindex="-1">'; D.body.append(sw); }
      sw.click();
    } catch (e) { /* sin vibración */ }
  }
  function zas(n) { D.querySelectorAll('.zas').forEach(e => e.remove()); const e = D.createElement('div'); e.className = 'zas'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = `<b>${RAYO}¡Zack! ${n} seguidas</b>`; D.body.append(e); setTimeout(() => e.remove(), 1200); }

  /* ---------- fichas de palabras: tocar o arrastrar ---------- */
  function tiles(api) {
    const ans = D.querySelector('#ans'), bank = D.querySelector('.bank'); if (!ans) return;
    let g = null; const root = ans.closest('.ex');
    const idx = (x, y) => { const T = [...ans.children].filter(t => t !== g.gap); for (let i = 0; i < T.length; i++) { const r = T[i].getBoundingClientRect(); if (y < r.bottom + 4 && x < r.left + r.width / 2) return T[i]; if (y < r.top - 4) return T[i]; } return null; };
    root.addEventListener('pointerdown', e => {
      const t = e.target.closest('.tile'); if (!t || api.locked() || g || e.button > 0) return;
      const r = t.getBoundingClientRect(); g = { t, x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, id: e.pointerId, from: t.closest('#ans') ? 'ans' : 'bank', on: false, w: r.width };
    });
    const move = e => {
      if (!g || e.pointerId !== g.id) return;
      if (!g.on) {
        if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < 9) return;
        g.on = true; try { root.setPointerCapture(e.pointerId); } catch (x) { /* nada */ } g.gh = g.t.cloneNode(true); g.gh.className = 'tile lev'; g.gh.style.width = g.w + 'px'; D.body.append(g.gh);
        g.gap = g.from === 'ans' ? g.t : g.t.cloneNode(true); g.gap.classList.add('hueco'); if (g.from === 'bank') g.t.classList.add('used');
      }
      e.preventDefault(); g.gh.style.left = e.clientX - g.dx + 'px'; g.gh.style.top = e.clientY - g.dy + 'px';
      const a = ans.getBoundingClientRect(), inn = e.clientY > a.top - 30 && e.clientY < a.bottom + 26, ref = inn ? idx(e.clientX, e.clientY) : null;
      if (inn) { if (!g.gap.isConnected || g.gap.nextElementSibling !== ref) { const o = rects([...ans.children].filter(t => t !== g.gap)); ans.insertBefore(g.gap, ref); flip(o, 180); } }
      else if (g.gap.isConnected) { const o = rects([...ans.children]); g.gap.remove(); flip(o, 180); }
    };
    const up = e => {
      if (!g || e.pointerId !== g.id) return; const k = g; g = null;
      if (!k.on) { if (e.type !== 'pointerup' || !k.t.isConnected) return; k.t.click(); const no = v => { if (v.isTrusted) { v.stopPropagation(); v.preventDefault(); } }; addEventListener('click', no, true); setTimeout(() => removeEventListener('click', no, true), 40); return; }
      k.gh.remove(); k.gap.classList.remove('hueco');
      const src = bank.querySelector(`[data-v="${k.t.dataset.v}"]`); if (src) src.classList.toggle('used', k.gap.isConnected);
      if (k.gap.isConnected && k.from === 'bank') api.put(+k.t.dataset.v);
      const stop = v => { v.stopPropagation(); v.preventDefault(); }; addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => removeEventListener('click', stop, true), 60);
      toc(); api.sync();
    };
    root.addEventListener('pointermove', move); root.addEventListener('pointerup', up); root.addEventListener('pointercancel', up);
    root.addEventListener('lostpointercapture', e => { if (e.target === root) up(e); });
  }
  /* la respuesta se reordena sola hasta quedar bien: se ve qué palabra tenía que moverse y adónde */
  function reorder(words, norm, isVerb) {
    const ans = D.querySelector('#ans'); if (!ans) return;
    const have = [...ans.children], old = rects(have), was = have.slice(), out = [];
    words.forEach(w => { let k = have.findIndex(t => t && norm(t.textContent) === norm(w)), t; if (k >= 0) { t = have[k]; have[k] = null; } else { t = D.createElement('span'); t.className = 'tile nueva'; t.textContent = w; } out.push(t); });
    have.forEach(t => t && t.remove());
    const kept = was.filter(t => out.includes(t)), nw = out.filter(t => was.includes(t)), fix = lis(kept.map(t => nw.indexOf(t)));
    out.forEach(t => { ans.append(t); if (was.includes(t) && !fix.has(nw.indexOf(t))) t.classList.add('mueve'); }); flip(old, 650);
    setTimeout(() => out.forEach((t, i) => { if (isVerb && isVerb(words[i], i)) t.classList.add('vb'); }), 700);
  }
  function lis(a) { const p = [], L = a.map(() => 1); a.forEach((v, i) => { p[i] = -1; for (let j = 0; j < i; j++) if (a[j] < v && L[j] + 1 > L[i]) { L[i] = L[j] + 1; p[i] = j; } }); let k = L.indexOf(Math.max(...L)); const s = new Set(); while (k >= 0) { s.add(a[k]); k = p[k]; } return s; }

  /* ---------- ficha que se lanza: der a la izquierda, die abajo, das a la derecha; o cualquier lado para seguir ---------- */
  function lanza(card, o) {
    let g = null; const pts = () => [...D.querySelectorAll('.opts.three .opt')];
    const aim = (dx, dy) => o.art ? (Math.abs(dx) < 46 && dy < 46 ? null : Math.abs(dx) > dy * .8 ? (dx < 0 ? 0 : 2) : 1) : (Math.abs(dx) > 80 ? (dx < 0 ? 0 : 2) : null);
    card.addEventListener('pointerdown', e => { if (e.target.closest('button,.gl') || o.locked()) return; g = { x: e.clientX, y: e.clientY, id: e.pointerId }; if (o.art) card.setPointerCapture(e.pointerId); card.style.transition = 'none'; });
    card.addEventListener('pointermove', e => {
      if (!g || e.pointerId !== g.id) return; const dx = e.clientX - g.x, dy = o.art ? Math.max(-20, e.clientY - g.y) : 0; if (!o.art && Math.abs(dx) < 12) return;
      if (!o.art && !card.hasPointerCapture(e.pointerId)) try { card.setPointerCapture(e.pointerId); } catch (x) { /* nada */ }
      card.style.transform = `translate(${dx}px,${dy}px) rotate(${dx / 22}deg)`; const k = aim(dx, dy); if (o.art && k !== g.k) { g.k = k; pts().forEach((b, i) => b.classList.toggle('hot', i === k)); }
    });
    const end = e => {
      if (!g || e.pointerId !== g.id) return; const dx = e.clientX - g.x, dy = e.clientY - g.y, k = e.type === 'pointercancel' ? null : aim(dx, dy); g = null; card.style.transition = 'transform .3s cubic-bezier(.2,.9,.3,1.1),opacity .25s'; pts().forEach(b => b.classList.remove('hot'));
      if (k === null) { card.style.transform = ''; return; }
      toc(); if (o.art) { card.style.transform = ''; o.go(['der', 'die', 'das'][k]); } else { card.style.transform = `translate(${k ? 460 : -460}px,0) rotate(${k ? 16 : -16}deg)`; card.style.opacity = 0; setTimeout(o.go, 130); }
    };
    card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end);
  }
  /* cifra que sube */
  function sube(e, n) { if (quiet() || n < 4) { e.textContent = n; return; } const t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / 700); e.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1 && e.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); }
  Z.fx = { perro, RAYO, rects, flip, toc, zas, tiles, reorder, lanza, sube, quiet };
})(window);
