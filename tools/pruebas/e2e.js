// recorre todas las lecciones desde la interfaz. uso: e2e.js [desde] [hasta] [tema]
const L=require('./lib.js');const A=+process.argv[2]||0,B=+process.argv[3]||99,W=+process.argv[4]||4;
(async()=>{const s=await L.serve(),b=await L.launch();const bad=[],stat=[];let sess=0,steps=0;
const p0=await(await L.ctx(b)).newPage();await p0.goto(s.url);await p0.waitForFunction('window.Z&&Z.booted');const N=await p0.evaluate('Z.units.length');await p0.context().close();
const jobs=[];for(let u=A;u<Math.min(N,B);u++)jobs.push(u);
await Promise.all([...Array(W)].map(async(_,w)=>{while(jobs.length){const u=jobs.shift();const c=await L.ctx(b,{voice:u%5!==4,c:{colorScheme:u%2?'dark':'light'}});const p=await c.newPage();p.on('pageerror',e=>bad.push(`u${u+1} JS ${e.message}`));p.on('console',m=>m.type()==='error'&&bad.push(`u${u+1} con ${m.text()}`));
 await p.goto(s.url);await p.waitForFunction('window.Z&&Z.booted');await p.addStyleTag({content:'*,*::before,*::after{animation:none!important;transition:none!important}.confe{display:none}'});await p.evaluate(L.solve);
 const R=await p.evaluate(`(async()=>{const u=${u},out=[],st=Z.store;for(let k=0;k<u;k++)st.S.prog[Z.units[k].id]=[3,3,3,3,3];for(let k=0;k<Z.units[u].sec;k++)st.setTest(k,{ok:1,p:90});st.S.pace=1;
 const W=ms=>new Promise(r=>setTimeout(r,ms));let steps=0,ss=0;const t0=Date.now;let fake=0;Date.now=()=>t0()+fake;
 const layout=(tag)=>{const e=document.querySelector('.ex');if(!e)return;const x=Z.dbg().x;if(e.scrollWidth>e.clientWidth+1)out.push('ancho '+tag);if(e.scrollHeight>e.clientHeight+4&&x.k!=='card'&&!document.querySelector('.fb'))out.push('alto +'+(e.scrollHeight-e.clientHeight)+' '+tag);
  for(const b of document.querySelectorAll('.opt,.tile,.btn')){if(b.scrollWidth>b.clientWidth+1)out.push('boton cortado '+tag+' '+b.textContent)}};
 const run=async(tag,mk)=>{let n=0,x;while((x=Z.dbg()).s){if(++n>160){out.push('bucle '+tag);break}
   if(x.state===1)fake+=2200;if(x.state===0){const e=Z.make.est(x.x);fake+=e*1000;layout(tag+' '+x.x.k+' '+(x.x.id||''));}
   const good=((n*7+u)%13)!==0;try{__solve(good)}catch(e){out.push('FALLO '+tag+' '+e.message);break}
   const y=Z.dbg();if(y.s&&y.state===1&&x.x.k!=='pairs'){const fb=document.querySelector('.fb');if(!fb)out.push('sin correccion '+tag);else{const g=fb.classList.contains('g');if(g!==good)out.push((good?'BIEN DADO POR MAL ':'MAL DADO POR BIEN ')+tag+' '+JSON.stringify(x.x).slice(0,160));if(/undefined|null|NaN|\\{|\\}|\\[|\\]/.test(fb.textContent))out.push('texto raro '+fb.textContent.slice(0,120))}}
   if(y.s&&y.state===0&&/undefined|NaN|\\{|\\}|\\[/.test(document.querySelector('.ex').textContent))out.push('texto raro '+tag+' '+document.querySelector('.ex').textContent.slice(0,120));
   steps++;if(n%25===0)await W(0)}
  if(!Z.lastEnd)out.push('sin final '+tag);else{ss++;out.push(['T',tag,Math.round(Z.lastEnd.secs),Z.lastEnd.n0,Z.lastEnd.timeUp])}Z.lastEnd=null};
 for(let l=0;l<5;l++){for(const len of [2,2,5]){if(len===5){const K=Z.units[u].id;st.S.prog[K]=(st.S.prog[K]||[0,0,0,0,0]).slice();st.S.prog[K][l]=0;for(const i of Z.units[u].words)delete st.S.srs[i]}
   Z.play(Z.make.lesson(u,l,len));await run('u'+(u+1)+' l'+(l+1)+' '+len+'min');if(len===2&&!(st.P(u)[l]))out.push('no avanza');}
   if(!st.lessonDone(u,l))out.push('leccion no completada '+u+' '+l)}
 if(!st.unitDone(u))out.push('unidad no completada');
 if(Z.sections[Z.units[u].sec].units.slice(-1)[0]===u){Z.play(Z.make.test(Z.units[u].sec));await run('control '+(Z.units[u].sec+1))}
 for(const [k,f] of [['quick2',()=>Z.make.quick(2)],['quick5',()=>Z.make.quick(5)],['rev2',()=>Z.make.review(2)],['rev5',()=>Z.make.review(5)],['err',()=>Z.make.mistakes(2)],['art',()=>Z.make.trArt(2)],['conj',()=>Z.make.trConj(5)],['caso',()=>Z.make.trCase(5)],['adj',()=>Z.make.trCase(2,'adj')],['orden',()=>Z.make.trOrden(5)],['oido2',()=>Z.make.trOido(2)],['oido5',()=>Z.make.trOido(5)]]){if(k.startsWith('rev'))for(const i in st.S.srs){st.S.srs[i][2]=0;st.S.srs[i][0]=[0,1,3,7,20][Math.floor(Math.random()*5)]}const q=f();if(q.q.length){Z.play(q);await run('u'+(u+1)+' '+k)}}
 return {out,steps,ss}})()`);
 steps+=R.steps;sess+=R.ss;for(const o of R.out)Array.isArray(o)?stat.push(o):bad.push(o);await c.close()}}));
const by={};for(const[,t,sec,n,up]of stat){const k=t.replace(/^(u\d+|control)/,m=>m[0]==='c'?m:'').replace(/ \d+$/,'').trim();(by[k]=by[k]||[]).push([sec,n,up])}
console.log('sesiones',sess,'pasos',steps);for(const k in by){const v=by[k];console.log(k.padEnd(14),'seg',Math.min(...v.map(x=>x[0]))+'-'+Math.max(...v.map(x=>x[0])),'ejercicios',Math.min(...v.map(x=>x[1]))+'-'+Math.max(...v.map(x=>x[1])),'fin por tiempo',v.filter(x=>x[2]).length+'/'+v.length)}
const g={};bad.forEach(x=>g[x]=(g[x]||0)+1);const e=Object.entries(g);console.log('PROBLEMAS',e.length);e.slice(0,60).forEach(([k,n])=>console.log(' ',n+'x',k));await b.close();s.close()})()
