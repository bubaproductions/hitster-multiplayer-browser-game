const {chromium,devices}=require('playwright'),http=require('http'),fs=require('fs');
const {PeerServer}=require('peer');
(async()=>{
 PeerServer({port:9000,path:'/p',host:'127.0.0.1'});
 const srv=http.createServer((q,r)=>{r.setHeader('content-type','text/html;charset=utf-8');r.end(fs.readFileSync(__dirname+'/../index.html'))}).listen(8123);
 const br=await chromium.launch({args:['--disable-features=WebRtcHideLocalIpsWithMdns']});
 const wav=Buffer.alloc(44+8000);wav.write('RIFF',0);wav.writeUInt32LE(36+8000,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(8000,24);wav.writeUInt32LE(8000,28);wav.writeUInt16LE(1,32);wav.writeUInt16LE(8,34);wav.write('data',36);wav.writeUInt32LE(8000,40);
 const errs=[];
 const phone=async(name,lang)=>{const c=await br.newContext({...devices['iPhone 13'],defaultBrowserType:undefined});
   await c.addInitScript(l=>{window.PEER_OPTS={host:'127.0.0.1',port:9000,path:'/p',secure:false,config:{iceServers:[]}};localStorage.setItem('h_lang',l)},lang);
   await c.route('https://audio-ssl.itunes.apple.com/**',r=>r.fulfill({body:wav,contentType:'audio/wav'}));
   const p=await c.newPage();p.on('pageerror',e=>errs.push(name+': '+e.message));p.on('dialog',d=>d.accept());return p};
 const H=await phone('Dad','en'),A=await phone('Noa','he'),B=await phone('Ben','en');
 await H.goto('http://localhost:8123/');await H.fill('#name','Dad');await H.click('[data-act=create]');
 await H.waitForSelector('.code');const code=await H.textContent('.code');
 for(const[p,n]of[[A,'Noa'],[B,'Ben']]){await p.goto('http://localhost:8123/#room='+code);await p.fill('#name',n);await p.click('[data-act=join]');await p.waitForSelector('.lobby')}
 await H.waitForFunction(()=>document.querySelectorAll('li').length===3);
 await H.screenshot({path:__dirname+'/lobby.png'});
 await H.selectOption('select[data-k=goal]','5');await H.click('[data-act=start]');
 const all=[['Dad',H],['Noa',A],['Ben',B]];
 const st=()=>H.evaluate(()=>JSON.parse(localStorage.getItem('h_host')));
 let turns=0,shot=0,skipped=0,bought=0,stolen=0;
 while(turns<80){
  let s=await st();if(s.S.phase==='over')break;
  const act=s.S.players[s.S.turn],P=Object.fromEntries(s.S.players.map(p=>[p.name,p]));
  const [an,ap]=all.find(x=>x[0]===act.name);
  await ap.waitForSelector('[data-act=lock]');
  if(!shot)await ap.screenshot({path:__dirname+'/turn.png'});
  if(!skipped&&act.tokens>=1){await ap.click('[data-act=skip]');await ap.waitForTimeout(300);skipped=1;continue}
  if(act.tokens>=3){await ap.click('[data-act=buy]');bought++;}
  else{
   const y=s.G.card.year,tl=act.timeline;let good=0;while(good<tl.length&&tl[good].year<=y)good++;
   const wrong=turns%3===1;const slot=wrong?(good===0?tl.length:0):good;
   await ap.click(`[data-act=pick][data-i="${slot}"]`);await ap.click('[data-act=lock]');
   for(const[n,p]of all){if(n===an)continue;await p.waitForTimeout(150);
     const sn=await st();if(sn.S.phase!=='challenge')break;
     if(await p.locator('[data-act=challenge]').count()){
       const g=p.locator(`[data-act=pick][data-i="${good}"]`);
       if(wrong&&await g.count()){await g.click();if(!shot){await p.screenshot({path:__dirname+'/challenge.png'});shot=1}await p.click('[data-act=challenge]')}else await p.click('[data-act=pass]');}}
  }
  await ap.waitForSelector('[data-act=next]');s=await st();
  if(s.S.result.winner&&s.S.result.winner!==act.id)stolen++;
  if(turns===1){await A.screenshot({path:__dirname+'/reveal.png'});
    // refresh a guest and the host mid-game
    await B.reload();await B.waitForSelector('.scores');await H.reload();await H.click('[data-act=resume]');await H.waitForSelector('.scores');
    await B.waitForSelector('.scores');await A.waitForTimeout(8000);}
  const bonus=all.find(x=>x[0]!==an)[1];if(turns===0&&await bonus.locator('[data-act=bonus]').count())await bonus.click('[data-act=bonus]');
  for(const p of s.S.players)if(p.tokens>5||p.tokens<0)errs.push('token range');
  for(const p of s.S.players)if(p.timeline.some((c,i)=>i&&c.year<p.timeline[i-1].year))errs.push('unsorted');
  await ap.waitForSelector('[data-act=next]');await ap.click('[data-act=next]');await ap.waitForTimeout(250);turns++;
 }
 const s=await st();await A.waitForTimeout(500);await A.screenshot({path:__dirname+'/over.png'});
 console.log({turns,skipped,bought,stolen,phase:s.S.phase,players:s.S.players.map(p=>[p.name,p.timeline.length,p.tokens,p.online]),errs});
 await br.close();process.exit(0);
})().catch(e=>{console.error(e.message);process.exit(1)});
