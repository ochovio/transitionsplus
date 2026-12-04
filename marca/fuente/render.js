const {chromium}=require('playwright');
(async()=>{const [,,html,out,w,h,scale]=process.argv;const b=await chromium.launch();
const p=await b.newPage({viewport:{width:+w,height:+h},deviceScaleFactor:+(scale||1)});
await p.goto('file://'+require('path').resolve(html));await p.waitForTimeout(150);
await p.screenshot({path:out,omitBackground:true});await b.close();})();
