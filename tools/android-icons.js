// node android-icons.js -> transparent adaptive-icon foregrounds for every density + background colour + adaptive xml.
// The legacy ic_launcher.png / ic_launcher_round.png generated earlier are kept as they are.
const {spawn}=require('child_process'), fs=require('fs'), os=require('os'), path=require('path');
const RES=path.join(__dirname,'..','android','app','src','main','res');
const port=9300+Math.floor(Math.random()*500), dir=fs.mkdtempSync(path.join(os.tmpdir(),'cdp-'));
const chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--no-first-run','--remote-debugging-port='+port,'--user-data-dir='+dir,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const SIZES={ldpi:81,mdpi:108,hdpi:162,xhdpi:216,xxhdpi:324,xxxhdpi:432};
const art=`<defs><linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E2B466"/><stop offset="1" stop-color="#C58F3F"/></linearGradient>
<radialGradient id="gold" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFD25E"/><stop offset="1" stop-color="#F59A00"/></radialGradient>
<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#2d3a36" flood-opacity=".3"/></filter></defs>
<g stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity=".85"><line x1="146" y1="150" x2="146" y2="96"/><line x1="146" y1="150" x2="98" y2="124"/><line x1="146" y1="150" x2="190" y2="108"/></g>
<g transform="translate(262 292) rotate(32)" filter="url(#sh)"><rect x="-205" y="-82" width="410" height="164" rx="52" fill="url(#wood)"/>
<g stroke="#B07E2E" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M-110 -40 H150"/><path d="M-60 6 H170"/><path d="M-120 46 H90"/></g>
<circle cx="-135" cy="0" r="52" fill="#9A6B22"/><circle cx="-135" cy="0" r="46" fill="url(#gold)" stroke="#E08E00" stroke-width="5"/>
<g stroke="#2d2a36" stroke-width="13" stroke-linecap="round"><line x1="-160" y1="0" x2="-110" y2="0"/><line x1="-135" y1="-25" x2="-135" y2="25"/></g></g>`;
(async()=>{
  let targets; for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();if(targets.find(t=>t.type==='page'))break;}catch(e){}await sleep(300);}
  const ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
  let id=0; const pend=new Map(); ws.onmessage=m=>{const d=JSON.parse(m.data); if(d.id&&pend.has(d.id)){pend.get(d.id)(d.result||d.error);pend.delete(d.id);}};
  const send=(method,params={})=>new Promise(r=>{const i=++id;pend.set(i,r);ws.send(JSON.stringify({id:i,method,params}));});
  await send('Page.enable');
  for(const [d,px] of Object.entries(SIZES)){
    const html=`<html><body style="margin:0;background:transparent"><svg width="${px}" height="${px}" viewBox="40 40 432 432" xmlns="http://www.w3.org/2000/svg">${art}</svg></body></html>`;
    await send('Emulation.setDeviceMetricsOverride',{width:px,height:px,deviceScaleFactor:1,mobile:false});
    await send('Emulation.setDefaultBackgroundColorOverride',{color:{r:0,g:0,b:0,a:0}});
    await send('Page.navigate',{url:'data:text/html;charset=utf-8,'+encodeURIComponent(html)}); await sleep(500);
    const s=await send('Page.captureScreenshot',{format:'png',clip:{x:0,y:0,width:px,height:px,scale:1}});
    fs.writeFileSync(path.join(RES,'mipmap-'+d,'ic_launcher_foreground.png'),Buffer.from(s.data,'base64')); console.log('foreground',d,px);
  }
  ws.close(); chrome.kill();
  fs.writeFileSync(path.join(RES,'values','ic_launcher_background.xml'),'<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#8BDDBB</color>\n</resources>\n');
  for(const n of ['ic_launcher.xml','ic_launcher_round.xml']){
    fs.writeFileSync(path.join(RES,'mipmap-anydpi-v26',n),'<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n    <background android:drawable="@color/ic_launcher_background"/>\n    <foreground>\n        <inset android:drawable="@mipmap/ic_launcher_foreground" android:inset="16%" />\n    </foreground>\n</adaptive-icon>\n');
  }
  console.log('done'); process.exit(0);
})().catch(e=>{console.error(e);chrome.kill();process.exit(1);});
