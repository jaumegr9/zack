const L=require('./lib.js');(async()=>{const s=await L.serve(),b=await L.launch(),c=await L.ctx(b);const p=await c.newPage();const err=[];p.on('pageerror',e=>err.push(e.message));let bad=0;const ok=(v,t)=>{console.log(v?'  ok ':'MAL ',t);if(!v)bad++};
const cdp=await c.newCDPSession(p);const T=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});
const drag=async(a,z,n=10)=>{await T('touchStart',a[0],a[1]);for(let i=1;i<=n;i++){await T('touchMove',a[0]+(z[0]-a[0])*i/n,a[1]+(z[1]-a[1])*i/n);await p.waitForTimeout(12)}await T('touchEnd');await p.waitForTimeout(350)};
const mid=async e=>{const r=await e.boundingBox();return[r.x+r.width/2,r.y+r.height/2]};
await p.goto(s.url);await p.waitForFunction('window.Z&&Z.booted');await p.evaluate(L.solve);await p.evaluate(`Z.store.S.begun=1;Z.store.save();Z.ui.render()`);
const play=async x=>{await p.evaluate(`Z.play({type:'review',len:5,title:'x',q:[${x},{k:'card',u:3,c:0},{k:'card',u:3,c:0}]})`);await p.waitForTimeout(500)};
const words=()=>p.evaluate(`[...document.querySelectorAll('#ans .tile')].map(t=>t.textContent)`);
await play(`{k:'tiles',d:'es-de',id:Z.units[0].sents[0],b:['uno','dos','tres','cuatro']}`);
const t=await p.$$('.bank .tile'),ans=await mid(await p.$('#ans'));
await p.touchscreen.tap(...await mid(t[0]));await p.waitForTimeout(350);ok((await words()).join()==='uno','tocar pone la ficha');
await drag(await mid(t[1]),[380,ans[1]-20]);ok((await words()).join()==='uno,dos','arrastrar al final: '+await words());
const a0=await p.$('#ans .tile');const r0=await a0.boundingBox();await drag(await mid(t[2]),[r0.x+4,r0.y+20]);ok((await words()).join()==='tres,uno,dos','arrastrar al principio: '+await words());
let q=await p.$$('#ans .tile');await drag(await mid(q[0]),[400,(await mid(q[2]))[1]]);ok((await words()).join()==='uno,dos,tres','reordenar dentro: '+await words());
q=await p.$$('#ans .tile');await drag(await mid(q[1]),[200,ans[1]+230]);ok((await words()).join()==='uno,tres','sacar fuera: '+await words());
ok(await p.evaluate(`!document.querySelector('.bank [data-v="1"]').classList.contains('used')&&!document.querySelector('.tile.lev')`),'la ficha vuelve al banco');
{const m=await mid((await p.$$('#ans .tile'))[0]);console.log(m,await p.evaluate(([x,y])=>{addEventListener('click',e=>console.log('c'),true);const e=document.elementFromPoint(x,y);return e.outerHTML.slice(0,90)},m));await T('touchStart',...m);await p.waitForTimeout(40);await T('touchEnd');}await p.waitForTimeout(300);ok((await words()).join()==='tres','tocar quita: '+await words());
await p.click('#chk');await p.waitForTimeout(1500);ok((await words()).length>1,'se ordena sola: '+await words());
for(const [w,to] of [['der',[70,480]],['die',[215,760]],['das',[400,480]]]){await play(`{k:'art',id:Z.wordIds.find(i=>Z.items[i].art==='${w}'&&Z.items[i].noun)}`);const f=await mid(await p.$('.fic'));await drag(f,w==='der'?[f[0]-140,f[1]]:w==='das'?[f[0]+140,f[1]]:[f[0],f[1]+130]);ok(await p.evaluate(`Z.dbg().state===1&&Z.dbg().s.ok===1`),'lanzar a '+w)}
await play(`{k:'new',id:Z.wordIds[5]}`);const f=await mid(await p.$('.fic'));await drag([f[0],f[1]-100],[f[0]-30,f[1]-100]);ok(await p.evaluate('Z.dbg().s.i')===0,'gesto corto no pasa');await drag([f[0],f[1]-100],[f[0]-190,f[1]-100]);await p.waitForTimeout(400);ok(await p.evaluate('Z.dbg().s.i')===1,'pasar la palabra nueva');
await p.click('.tapa');ok(await p.evaluate(`document.querySelectorAll('.tp').length>1`),'tapar tabla');const n=await p.evaluate(`document.querySelectorAll('.tp').length`);await p.click('.tp');ok(await p.evaluate(`document.querySelectorAll('.tp').length`)===n-1,'destapar una');
await p.evaluate(`Z.ui.act.leave();Z.ui.render()`);await p.waitForTimeout(200);await p.evaluate(`document.querySelector('.scroll').scrollTop=400`);await drag([350,560],[150,565]);ok(await p.evaluate(`document.querySelector('.strip .on').textContent`)==='U2','deslizar cambia de linea');
await p.evaluate(`document.querySelector('.scroll').scrollTop=0`);await p.click('.can');ok(await p.$('.bub'),'Zack habla');
console.log(bad||err.length?'FALLOS '+bad+err:'GESTOS BIEN');await b.close();s.close()})()
