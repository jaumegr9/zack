// node tools/valida.js [sección…]  comprueba el formato del contenido
global.localStorage={getItem(){return null},setItem(){},removeItem(){}};
const fs=require('fs'),R=require('path').join(__dirname,'..')+'/';
const Z=global.Z={};global.window=global;
for(const f of ['js/core.js','D','js/store.js','js/lesson.js']){ if(f==='D'){Z.dupes=[];for(const g of [...Array(12).keys()].map(i=>'s'+(i+1)).filter(g=>fs.existsSync(R+'data/'+g+'.js')).concat('verbs'))(0,eval)(fs.readFileSync(R+'data/'+g+'.js','utf8'));}else (0,eval)(fs.readFileSync(R+f,'utf8'));}
Z.ready();module.exports=Z;
if(require.main===module){
 const E=(...a)=>console.log(...a); let n=0;
 if(Z.dupes.length)E('DUP',Z.dupes.join(' ; '));
 const only=process.argv.slice(2).map(Number);
 for(const U of Z.units){if(only.length&&!only.includes(U.sec+1))continue;const t='u'+(U.n+1);
  const c=[U.words.length,U.sents.length,U.drills.length,U.dlg?U.dlg.lines.length:0,U.cards.length]; n+=U.words.length; E(t,U.t,c.join(' '));
  if(U.cards.length!==2||!U.dlg||U.dlg.qs.length<2||U.drills.length<10||U.sents.length<12||U.words.length<24)E('  !! faltan cosas');
  for(const id of U.words){const w=Z.items[id];if(!w.xes||!w.es||w.pl===undefined)E('  campo',id);if(/^(der|die|das) [A-ZÄÖÜ]/.test(w.de)&&!w.pl)E('  sin plural',id);
   const u=Z.nDe(w.sg||w.de).split(' ').pop().slice(0,3), sent=Z.nDe(w.xde); if(!sent.includes(u))E('  ejemplo sin la palabra',id,'->',w.xde);}
  for(const id of U.drills){const d=Z.items[id];if(!d.de.includes('___')||!d.why)E('  drill',id);if(d.w.some(x=>d.a.includes(x)))E('  drill resp repetida',id);if(d.w.length<2)E('  drill pocas',id)}
  for(const l of U.dlg?U.dlg.lines:[])if(!l.es)E('  dlg',l.de);
  for(const q of U.dlg?U.dlg.qs:[])if(!q.a||q.w.length<2)E('  q',q.q);
  if(U.dlg&&U.dlg.lines.filter(l=>l.gap).length<4)E('  pocos huecos dlg');
  for(const l of U.dlg?U.dlg.lines:[])if(l.gap&&l.de.split(l.gap).length>2)E('  hueco repetido',l.de);
  for(const id of [...U.words,...U.sents]){const x=Z.items[id],d=x.k==='w'?x.xde:x.de,e=x.k==='w'?x.xes:x.es; const v=Z.expand(e); if(v.length>300)E('  muchas variantes',v.length,id); if(!Z.check(e,Z.show(e),'es',{de:Z.show(d)}).ok||!Z.check(d,Z.show(d),'de').ok)E('  no se acepta a si misma',id);}
 }
 E('palabras',n,'frases',Object.values(Z.items).filter(i=>i.k==='s').length,'huecos',Object.values(Z.items).filter(i=>i.k==='d').length);
}
