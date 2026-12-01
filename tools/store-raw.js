// node store-raw.js -> captures 6 raw game scenes at 1080x1920 into store-assets/raw (then run: py -3.13 store-assets.py)
// Scenes: 1-tap, 2-match, 3-jam, 4-daily, 5-win (Level Complete, 3 stars), 6-endless. No ads anywhere (ADS_ENABLED=false build).
const {spawn}=require('child_process'), fs=require('fs'), os=require('os'), path=require('path');
const OUT=path.join(__dirname,'..','store-assets'), RAW=path.join(OUT,'raw');
fs.mkdirSync(RAW,{recursive:true});
const port=9300+Math.floor(Math.random()*500), dir=fs.mkdtempSync(path.join(os.tmpdir(),'cdp-'));
const chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-first-run','--remote-debugging-port='+port,'--user-data-dir='+dir,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  let targets; for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();if(targets.find(t=>t.type==='page'))break;}catch(e){}await sleep(300);}
  const ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
  let id=0; const pend=new Map();
  ws.onmessage=m=>{const d=JSON.parse(m.data); if(d.id&&pend.has(d.id)){pend.get(d.id)(d.result||d.error);pend.delete(d.id);}};
  const send=(method,params={})=>new Promise(r=>{const i=++id;pend.set(i,r);ws.send(JSON.stringify({id:i,method,params}));});
  const ev=e=>send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true}).then(r=>r.result&&r.result.value);
  const shot=async n=>{const s=await send('Page.captureScreenshot',{format:'png'}); fs.writeFileSync(path.join(RAW,n+'.png'),Buffer.from(s.data,'base64')); console.log('saved',n);};
  await send('Runtime.enable'); await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride',{width:540,height:960,deviceScaleFactor:2,mobile:true});
  await send('Page.navigate',{url:'file:///F:/CLAUDE%20AI/screw-jam-3d/index.html?debug=1&start=2&day=2026-12-01'}); await sleep(3500);
  const hideToast='document.getElementById("toast").classList.remove("show")';
  // 1) TAP & UNSCREW: level 3, hint ring around the bolt to unscrew
  await ev(hideToast); await ev('__sj.showHint()'); await sleep(250); await ev(hideToast); await shot('1-tap');
  // 2) MATCH COLORS: level 4, a bolt flying into its box
  await ev('__sj.loadLevel(3)'); await sleep(900);
  await ev(`(function(){const p=__sj.solvePath(__sj.state.L,3,0,0,__sj.state.model); __sj.pullScrew(__sj.screws[p[0]]);})()`); await sleep(330); await ev(hideToast); await shot('2-match');
  // 3) DON'T GET JAMMED: level 8, waiting slots filling up
  await ev('__sj.loadLevel(7)'); await sleep(900);
  await ev(`(function(){for(let n=0;n<2;n++){const b=__sj.boxes[__sj.state.boxIdx]; const s=__sj.screws.find(s=>!s.removed&&s.color!==b.color&&!__sj.blockerOf(s)); if(s) __sj.pullScrew(s);}})()`); await sleep(1400); await ev(hideToast); await shot('3-jam');
  // 4) DAILY CHALLENGE: today's board
  await ev('__sj.startDaily()'); await sleep(1200); await ev(hideToast); await shot('4-daily');
  // 5) WIN: Level Complete with 3 stars (auto-solved with the real solver)
  await ev('document.getElementById("screen").classList.remove("show")'); await ev('__sj.loadLevel(2)'); await sleep(900);
  await ev(`(async function(){ const sj=window.__sj; const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const path=sj.solvePath(sj.state.L,3,0,0,sj.state.model); for(const idx of path){ const s=sj.screws[idx]; let w=0; while(sj.blockerOf(s)&&w<60){await sleep(100);w++;} sj.clickScrew(s); await sleep(330);} let w=0; while(sj.state.mode==='play'&&w<80){await sleep(100);w++;} return sj.state.mode; })()`); await sleep(1800); await ev(hideToast); await shot('5-win');
  // 6) ENDLESS: a late level with many plates
  await ev('document.getElementById("screen").classList.remove("show")'); await ev('__sj.loadLevel(23)'); await sleep(1200); await ev(hideToast); await shot('6-endless');
  ws.close(); chrome.kill(); process.exit(0);
})().catch(e=>{console.error(e);chrome.kill();process.exit(1);});
