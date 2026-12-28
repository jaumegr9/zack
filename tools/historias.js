// node tools/historias.js  comprueba data/stories.js y stories2.js: cada palabra tiene significado y las que aún no se han enseñado llevan glosa propia
const Y = require('./valida.js'), fs = require('fs'), path = require('path');
for (const f of ['stories', 'stories2']) (0, eval)(fs.readFileSync(path.join(__dirname, '../data/' + f + '.js'), 'utf8'));
global.document = {}; (0, eval)(fs.readFileSync(path.join(__dirname, '../js/stories.js'), 'utf8'));
const unit = {}; // forma -> primera estación en la que se enseña
const put = (w, u) => { const k = Y.nDe(w); if (k && !(unit[k] <= u)) unit[k] = u; };
for (const U of Y.units) for (const id of U.words) { const w = Y.items[id]; Y.nDe(w.de).split(' ').forEach(x => put(x, U.n)); if (w.sg) put(w.sg, U.n); if (w.pl && w.pl.length > 2) { put(w.pl, U.n); put(w.pl + 'n', U.n); } }
for (const v of Object.values(Y.verbs)) { v.pres.forEach(f => f.split(' ').forEach(x => put(x, v.u))); put(v.inf, v.u); if (v.part) put(v.part, Math.max(v.u, 25)); (v.past || []).forEach(x => put(x, v.pu)); }
const small = new Set('der die das den dem des ein eine einen einem einer kein keine keinen keinem keiner mein meine meinen meinem meiner dein deine deinen deinem deiner sein seine seinen seinem seiner ihr ihre ihren ihrem ihrer unser unsere unseren es am im uhr null mich mir dich dir ihn ihm sie uns euch ihnen und oder zum zur vom ins mal da'.split(' '));
let bad = 0; const ids = new Set();
for (const s of Y.storyList) {
  const U = Y.units.find(u => u.id === s.u), L = Y.stories.lines(s), own = new Set(Y.lines(s.gloss).map(l => Y.nDe(l.split('=')[0]))), used = new Set(), no = new Set(), far = new Set(); let n = 0;
  if (ids.has(s.id)) console.log('id repetido', s.id); ids.add(s.id); if (!U) console.log(s.id, 'estación desconocida', s.u);
  for (const l of L) { if (!l.de || !l.es || l.de.includes('=')) console.log(s.id, 'línea', JSON.stringify(l)); Y.stories.cut(l.de).forEach((x, k) => { if (k % 2 === 0) return; n++; const key = Y.nDe(x), g = Y.storyLook(s, x); used.add(key); if (!g.es) no.add(x);
    if (!own.has(key) && !small.has(key) && !Y.proper.has(x) && !(unit[key] <= (U ? U.n : 0))) far.add(x + '(' + (g.es || '?') + (unit[key] === undefined ? '' : ' u' + (unit[key] + 1)) + ')'); }); }
  const extra = [...own].filter(k => !used.has(k) && !s.gloss.includes('«' + k));
  for (const q of s.qs) if (q.length !== 5 || new Set(q.slice(1, 4)).size !== 3) console.log(s.id, 'pregunta', q[0]);
  if (no.size || far.size) bad++;
  console.log(s.id, s.u, 'palabras', n, 'glosas', own.size, no.size ? '\n   SIN SIGNIFICADO ' + [...no].join(', ') : '', far.size ? '\n   ANTES DE TIEMPO ' + [...far].join(', ') : '', extra.length ? '\n   glosas sin usar ' + extra.join(', ') : '');
}
console.log(bad ? bad + ' historias con avisos' : 'Todo bien');
