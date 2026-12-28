const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();global.window=global;global.Z={};global.document={};(0,eval)(fs.readFileSync('/home/user/zack/js/fx.js','utf8'));
const svg=Z.fx.perro('feliz',0,'cara').replace(/viewBox="[^"]*"/,'viewBox="9 -68 92 92"');
for(const s of [180,192,512]){const p=await b.newPage({viewport:{width:s,height:s}});await p.setContent(`<style>:root{--pelo:#2b2b2e;--oreja:#111113;--fuego:#b98a66;--nariz:#0b0b0c;--guino:#fff;--acc:#e8623a}</style><body style="margin:0;background:#fff;height:${s}px;overflow:hidden">${svg.replace('<svg',`<svg width="${s}" height="${s}" style="display:block"`)}</body>`);await p.screenshot({path:`/home/user/zack/img/icon-${s}.png`});await p.close();}
await b.close()})()
