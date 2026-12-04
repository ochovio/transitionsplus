const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for (const loc of ['en-US','es-CL']){
const ctx=await b.newContext({locale:loc,viewport:{width:320,height:1200},deviceScaleFactor:2});
const p=await ctx.newPage(); p.on('console',m=>console.log(loc,m.text())); p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1500);
// select Iris-like tile (8th) to show selection
const tiles=await p.$$('.tile'); if(tiles[7]) await tiles[7].click(); await p.mouse.move(0,1190); await p.evaluate(()=>document.activeElement.blur()); await p.waitForTimeout(300);
await p.screenshot({path:`panel-${loc}.png`,fullPage:true}); console.log(loc, await p.title(), tiles.length);}
await b.close();})();
