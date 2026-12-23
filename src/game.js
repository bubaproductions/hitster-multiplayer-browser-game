'use strict';
/* ---------- text ---------- */
const TXT = {
 en:{title:'Family Hitster',name:'Your name',create:'Create a game',join:'Join',code:'Room code',players:'Players',share:'Share link',copied:'Link copied',
  scan:'Scan with your phone camera to join',start:'Start game',waitHost:'Waiting for the host to start…',mix:'Songs',mixBoth:'Israeli + English',mixHe:'Israeli only',mixEn:'English only',
  goal:'Cards to win',sound:'Music plays from',soundHost:'Host phone (same room)',soundAll:'Every phone (apart)',connecting:'Connecting…',noRoom:'Room not found. Check the code and that the host has the game open.',
  lost:'Lost connection to the host. Reconnecting…',yourTurn:'Your turn! Listen and tap where it belongs.',theirTurn:'{n} is placing the song…',lock:'Lock it in',skip:'Skip song (1 chip)',buy:'Free card (3 chips)',
  challengeQ:'{n} chose a spot. Think it’s wrong? Spend 1 chip and tap the right one.',pass:'No challenge',waiting:'Waiting for the others…',revealNow:'Reveal now',youWait:'Others can now challenge you…',
  right:'{n} got it right! ✅',stolen:'{n} missed. {c} steals the card! 🎯',nobody:'{n} missed. The card is gone ❌',bought:'{n} traded 3 chips for this card',next:'Next turn',
  named:'{n} said the song + artist: give +1 chip',wins:'{n} wins! 🏆',again:'Play again',play:'▶ Play',pause:'⏸ Pause',replay:'↺ From the start',here:'Sound on this phone',
  earlier:'Before {y}',later:'{y} or later',between:'{a} – {b}',timeline:'timeline',yours:'Your timeline',place:'Place here',chosen:'{n}’s choice',chips:'chips',leave:'Leave',
  keepOpen:'Keep this screen open: your phone runs the game.',tapSound:'Tap ▶ to hear the song',noSongs:'No songs left!',resume:'Resume game {c}',removeQ:'Remove {n}?',
  rules:'How to play',rulesBody:'Everyone starts with 1 card and 2 chips (max 5). On your turn a song plays: put it in the right place on your timeline. Others may spend 1 chip to bet on a different spot; if you are wrong and they are right, the card is theirs. Say the song and artist out loud to earn a chip. 1 chip skips a song; 3 chips buy a card that is placed for you. First to reach the goal wins.'},
 he:{title:'היטסטר משפחתי',name:'השם שלך',create:'פתיחת משחק',join:'הצטרפות',code:'קוד חדר',players:'שחקנים',share:'שיתוף קישור',copied:'הקישור הועתק',
  scan:'סרקו עם מצלמת הטלפון כדי להצטרף',start:'התחלת משחק',waitHost:'מחכים שהמארח יתחיל…',mix:'שירים',mixBoth:'ישראלי + לועזי',mixHe:'ישראלי בלבד',mixEn:'לועזי בלבד',
  goal:'קלפים לניצחון',sound:'המוזיקה מתנגנת',soundHost:'בטלפון המארח (באותו חדר)',soundAll:'בכל טלפון (מרחוק)',connecting:'מתחברים…',noRoom:'החדר לא נמצא. בדקו את הקוד ושהמשחק פתוח אצל המארח.',
  lost:'החיבור למארח נותק. מתחברים מחדש…',yourTurn:'התור שלך! הקשיבו ולחצו על המקום הנכון.',theirTurn:'התור של {n}…',lock:'זה המקום',skip:'דילוג (אסימון 1)',buy:'קלף חינם (3 אסימונים)',
  challengeQ:'הבחירה של {n} סומנה. לדעתכם זו טעות? שלמו אסימון ובחרו מקום אחר.',pass:'בלי ערעור',waiting:'מחכים לשאר…',revealNow:'לחשוף עכשיו',youWait:'עכשיו אפשר לערער עליך…',
  right:'{n}: תשובה נכונה! ✅',stolen:'{n}: טעות. הקלף עובר אל {c}! 🎯',nobody:'{n}: טעות. הקלף אבד ❌',bought:'{n}: קלף תמורת 3 אסימונים',next:'התור הבא',
  named:'{n} אמר/ה שיר + זמר: אסימון נוסף',wins:'הניצחון של {n}! 🏆',again:'משחק חדש',play:'▶ נגן',pause:'⏸ עצור',replay:'↺ מההתחלה',here:'צליל בטלפון הזה',
  earlier:'לפני {y}',later:'{y} ואחרי',between:'{a} – {b}',timeline:'ציר הזמן',yours:'ציר הזמן שלך',place:'לשים כאן',chosen:'הבחירה של {n}',chips:'אסימונים',leave:'יציאה',
  keepOpen:'השאירו את המסך פתוח: הטלפון שלכם מריץ את המשחק.',tapSound:'לחצו ▶ כדי לשמוע',noSongs:'נגמרו השירים!',resume:'המשך משחק {c}',removeQ:'להסיר את {n}?',
  rules:'איך משחקים',rulesBody:'כל אחד מתחיל עם קלף אחד ו-2 אסימונים (מקסימום 5). בתורכם מתנגן שיר: שימו אותו במקום הנכון על ציר הזמן. השאר יכולים לשלם אסימון ולהמר על מקום אחר; אם טעיתם והם צדקו, הקלף שלהם. אמרו בקול את שם השיר והזמר כדי לקבל אסימון. באסימון אחד מדלגים על שיר; ב-3 אסימונים קונים קלף שמונח במקומו. הראשון שמגיע ליעד מנצח.'}};
let lang = localStorage.getItem('h_lang') || ((navigator.language||'').startsWith('he') ? 'he' : 'en');
const t = (k, v={}) => (TXT[lang][k]||k).replace(/\{(\w)\}/g, (_, x) => v[x] ?? '');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- identity ---------- */
const store = sessionStorage.getItem('h_tab') ? sessionStorage : localStorage;
const myId = localStorage.getItem('h_id') || Math.random().toString(36).slice(2,11);
localStorage.setItem('h_id', myId);
let myName = localStorage.getItem('h_name') || '';
const PREFIX = 'fam-hitster-';
const peerOpts = () => Object.assign({debug:1}, window.PEER_OPTS || {});

let isHost = false, peer = null, hostConn = null, S = null /* public state */, G = null /* host secret state */;
const conns = new Map(); // playerId -> connection
let room = '', picked = null, status = '', soundHere = null;

/* ---------- host: game logic ---------- */
const shuffle = a => { for (let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];} return a; };
const heard = () => new Set(JSON.parse(localStorage.getItem('h_heard')||'[]'));
function buildDeck(mix){
  const old = heard();
  const pool = l => { const all = SONGS.filter(s=>s.l===l); let fresh = all.filter(s=>!old.has(s.i));
    if (fresh.length < 40) fresh = all; return shuffle(fresh.slice()); };
  return { he: mix==='en'?[]:pool('he'), en: mix==='he'?[]:pool('en') };
}
function draw(){
  const d = G.deck;
  let l = Math.random() < .5 ? 'he' : 'en';
  if (!d[l].length) l = l==='he'?'en':'he';
  const s = d[l].pop(); if (!s) return null;
  const h = heard(); h.add(s.i); localStorage.setItem('h_heard', JSON.stringify([...h].slice(-600)));
  return {id:s.i, year:s.y, artist:s.a, title:s.t, url:s.u};
}
const card = c => ({id:c.id, year:c.year, artist:c.artist, title:c.title});
const insert = (tl, c) => { tl.push(card(c)); tl.sort((a,b)=>a.year-b.year); };
const fits = (tl, slot, y) => (slot===0 || tl[slot-1].year<=y) && (slot===tl.length || y<=tl[slot].year);
const P = id => S.players.find(p=>p.id===id);
const active = () => S.players[S.turn];

function newState(){
  return {phase:'lobby', players:[], turn:0, mix:'both', goal:10, sound:'host', placement:null, challenges:[], passed:[], result:null, audio:null, round:0};
}
function addPlayer(id, name){
  name = String(name||'?').trim().slice(0,16) || '?';
  let p = P(id);
  if (p) { p.name = name; p.online = true; return; }
  if (S.players.length >= 12) return;
  p = {id, name, tokens:2, timeline:[], online:true};
  S.players.push(p);
  if (S.phase!=='lobby') { const c = draw(); if (c) insert(p.timeline, c); }
}
function startGame(){
  G.deck = buildDeck(S.mix);
  S.players.forEach(p => { p.tokens = 2; p.timeline = []; const c = draw(); if (c) insert(p.timeline, c); });
  S.turn = Math.random()*S.players.length|0; S.round = 0;
  newTurn();
}
function newSong(){
  G.card = draw();
  if (!G.card) { S.phase='over'; const best=[...S.players].sort((a,b)=>b.timeline.length-a.timeline.length)[0]; S.winner=best.id; S.audio=null; return false; }
  S.audio = {url:G.card.url, n:(S.audio?.n||0)+1};
  return true;
}
function newTurn(){
  Object.assign(S, {phase:'guess', placement:null, challenges:[], passed:[], result:null, winner:null});
  S.round++; newSong();
}
function nextTurn(){
  const win = S.players.filter(p=>p.timeline.length>=S.goal).sort((a,b)=>b.timeline.length-a.timeline.length)[0];
  if (win) { S.phase='over'; S.winner=win.id; S.audio=null; return; }
  S.turn = (S.turn+1) % S.players.length; newTurn();
}
function reveal(){
  const a = active(), c = G.card;
  let winner = null;
  if (fits(a.timeline, S.placement, c.year)) winner = a;
  else { const ch = S.challenges.find(x=>P(x.id) && fits(a.timeline, x.slot, c.year)); if (ch) winner = P(ch.id); }
  if (winner) insert(winner.timeline, c);
  S.phase='reveal'; S.result={card:card(c), winner:winner?.id||null, bought:false, bonus:false};
}
function maybeReveal(){
  const waiting = S.players.filter(p => p.id!==active().id && p.online && p.tokens>0
    && !S.passed.includes(p.id) && !S.challenges.some(c=>c.id===p.id) && S.challenges.length < active().timeline.length);
  if (!waiting.length) reveal();
}
function hostAction(from, m){
  const p = P(from); if (!p) return;
  const a = active(), mine = a && a.id===from, boss = from===myId;
  switch (m.type) {
    case 'set': if (boss && S.phase==='lobby' && ['mix','goal','sound'].includes(m.k)) S[m.k]=m.v; break;
    case 'start': if (boss && (S.phase==='lobby'||S.phase==='over')) startGame(); break;
    case 'kick': if (boss && m.id!==myId) {
        const i = S.players.findIndex(x=>x.id===m.id); if (i<0) break;
        const wasActive = i===S.turn;
        S.players.splice(i,1); conns.get(m.id)?.close(); conns.delete(m.id);
        S.challenges = S.challenges.filter(c=>c.id!==m.id);
        if (i<S.turn) S.turn--; S.turn %= S.players.length;
        if (wasActive && (S.phase==='guess'||S.phase==='challenge')) newTurn();
        else if (S.phase==='challenge') maybeReveal();
      } break;
    case 'skip': if (mine && S.phase==='guess' && p.tokens>=1) { p.tokens--; newSong(); } break;
    case 'buy': if (mine && S.phase==='guess' && p.tokens>=3) { p.tokens-=3; insert(p.timeline, G.card);
        S.phase='reveal'; S.result={card:card(G.card), winner:p.id, bought:true, bonus:false}; } break;
    case 'place': if (mine && S.phase==='guess' && Number.isInteger(m.slot) && m.slot>=0 && m.slot<=p.timeline.length) {
        S.placement=m.slot; S.phase='challenge'; maybeReveal(); } break;
    case 'challenge': if (!mine && S.phase==='challenge' && m.round===S.round && p.tokens>0 && Number.isInteger(m.slot) && m.slot>=0 && m.slot<=a.timeline.length
        && m.slot!==S.placement && !S.challenges.some(c=>c.slot===m.slot||c.id===from)) {
        p.tokens--; S.challenges.push({id:from, slot:m.slot}); maybeReveal(); } break;
    case 'pass': if (!mine && S.phase==='challenge' && !S.passed.includes(from)) { S.passed.push(from); maybeReveal(); } break;
    case 'reveal': if ((mine||boss) && S.phase==='challenge') reveal(); break;
    case 'bonus': if (S.phase==='reveal' && !S.result.bonus && !S.result.bought && (!mine || S.players.length===1)) {
        S.result.bonus=true; a.tokens=Math.min(5,a.tokens+1); } break;
    case 'next': if ((mine||boss) && S.phase==='reveal' && m.round===S.round) nextTurn(); break;
    case 'again': if (boss && S.phase==='over') { S.phase='lobby'; S.audio=null; } break;
    case 'replay': if (S.audio && (mine||boss)) S.audio.n++; break;
    case 'broken': if (G.card && m.url===S.audio?.url && !G.retried?.[G.card.id]) refresh(G.card); break;
  }
  sync();
}
/* preview links can change over time: ask Apple for a fresh one */
function refresh(c){
  (G.retried ||= {})[c.id] = 1;
  const cb = 'it' + Date.now(), s = document.createElement('script');
  const done = () => { delete window[cb]; s.remove(); };
  window[cb] = d => { done(); const u = d.results?.[0]?.previewUrl;
    if (u && u!==c.url) { c.url=u; S.audio={url:u, n:S.audio.n+1}; } else if (G.card===c && S.phase==='guess') newSong(); sync(); };
  s.onerror = () => { done(); if (G.card===c && S.phase==='guess') { newSong(); sync(); } };
  s.src = `https://itunes.apple.com/lookup?id=${c.id}&country=IL&callback=${cb}`;
  document.body.appendChild(s);
}
function sync(){
  localStorage.setItem('h_host', JSON.stringify({room, S, G, at:Date.now()}));
  conns.forEach(c => c.open && c.send({type:'state', S}));
  onState();
}

/* ---------- networking ---------- */
function hostGame(saved){
  isHost = true;
  room = saved ? saved.room : Array.from({length:4},()=>'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.random()*23|0]).join('');
  status = t('connecting'); render();
  peer = new Peer(PREFIX+room, peerOpts());
  peer.on('open', () => {
    if (S) return;
    if (saved) { S=saved.S; G=saved.G; S.players.forEach(p=>p.online = p.id===myId); }
    else { S=newState(); G={deck:null, card:null}; }
    addPlayer(myId, myName); status=''; history.replaceState(0,'','#host='+room); sync(); keepAwake();
  });
  peer.on('connection', conn => {
    let pid = null;
    conn.on('data', m => {
      if (!m || typeof m!=='object') return;
      if (m.type==='hello') {
        const id = String(m.id); if (id===myId) return;
        pid = id; conns.set(id, conn); addPlayer(id, m.name); sync();
      } else if (pid && conns.get(pid)===conn) hostAction(pid, m);
    });
    conn.on('close', () => { if (pid && conns.get(pid)===conn) { conns.delete(pid); const p=P(pid); if (p) p.online=false;
      if (S.phase==='challenge') maybeReveal(); sync(); } });
  });
  peer.on('disconnected', () => setTimeout(()=>{ if (!peer.destroyed && peer.disconnected) peer.reconnect(); }, 1500));
  peer.on('error', e => {
    if (e.type==='unavailable-id') { // our old session is still registered
      peer.destroy(); setTimeout(()=>hostGame(saved), 3000);
    } else if (!S) { status = e.type; render(); }
  });
}
let retry = null;
function joinGame(code){
  isHost = false; room = code; status = t('connecting'); render();
  peer?.destroy();
  peer = new Peer(peerOpts());
  const me = peer;
  const again = () => { clearTimeout(retry); retry = setTimeout(()=>{ if (me===peer) joinGame(code); }, 3000); };
  peer.on('open', () => {
    hostConn = peer.connect(PREFIX+code, {reliable:true});
    hostConn.on('open', () => { clearTimeout(retry); hostConn.send({type:'hello', id:myId, name:myName}); history.replaceState(0,'','#room='+code); keepAwake(); });
    hostConn.on('data', m => { if (m.type==='state') { S = m.S; status=''; onState(); } });
    hostConn.on('close', () => { if (me!==peer) return; if (S && !S.players.some(p=>p.id===myId)) return leave(); status = t('lost'); render(); again(); });
  });
  peer.on('error', e => { if (me!==peer) return; status = e.type==='peer-unavailable' ? (S?t('lost'):t('noRoom')) : (S?t('lost'):e.type); render(); again(); });
}
const send = m => { m.round ??= S?.round; isHost ? hostAction(myId, m) : hostConn?.open && hostConn.send(m); };
function leave(){
  clearTimeout(retry); peer?.destroy(); peer=null; S=null; G=null; conns.clear(); status=''; audio.pause();
  if (isHost) localStorage.removeItem('h_host');
  isHost=false; history.replaceState(0,'',location.pathname+location.search); render();
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState!=='visible' || !peer) return;
  keepAwake();
  if (isHost) { if (peer.disconnected && !peer.destroyed) peer.reconnect(); }
  else if (!hostConn?.open) joinGame(room);
});
async function keepAwake(){ try { await navigator.wakeLock?.request('screen'); } catch {} }

/* ---------- audio ---------- */
const audio = new Audio(); audio.preload='auto';
let loadedKey = '', unlocked = false;
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
function unlock(){ if (unlocked) return; unlocked = true; audio.src = SILENT; audio.play().catch(()=>{}); }
const autoSound = () => soundHere ?? (S && (S.sound==='all' || isHost));
function syncAudio(){
  if (!S?.audio) { if (loadedKey) { audio.pause(); loadedKey=''; } return; }
  const key = S.audio.n+'|'+S.audio.url;
  if (key===loadedKey) return;
  loadedKey = key; audio.src = S.audio.url; audio.load();
  if (autoSound()) audio.play().catch(()=>{});
}
audio.onplay = audio.onpause = audio.onended = () => { updatePlayer();
  if ('mediaSession' in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({title:'🎵 ???', artist:'Hitster'}); };
audio.ontimeupdate = () => { const b=document.getElementById('bar'); if (b && audio.duration) b.style.width = (audio.currentTime/audio.duration*100)+'%'; };
audio.onerror = () => { if (S?.audio && audio.src===S.audio.url) send({type:'broken', url:S.audio.url}); };
function updatePlayer(){ const b=document.getElementById('playbtn'); if (b) b.textContent = audio.paused ? t('play') : t('pause');
  document.querySelector('.disc')?.classList.toggle('spin', !audio.paused); }

/* ---------- UI ---------- */
let lastRound = '';
function onState(){
  const k = S.round+'|'+S.phase; if (k!==lastRound) { picked=null; lastRound=k; }
  syncAudio(); render();
}
const $app = () => document.getElementById('app');
const btn = (act, label, cls='', extra='') => `<button class="${cls}" data-act="${act}" ${extra}>${label}</button>`;
const chips = n => `<span class="chips" title="${t('chips')}">${'●'.repeat(n)}<i>${'●'.repeat(5-n)}</i></span>`;
const cardHtml = (c, cls='') => `<div class="card d${Math.floor(c.year/10)%10} ${cls}"><b>${c.year}</b><div><strong dir="auto">${esc(c.title)}</strong><span dir="auto">${esc(c.artist)}</span></div></div>`;
function slotLabel(tl,i){ if (!tl.length) return ''; if (i===0) return t('earlier',{y:tl[0].year}); if (i===tl.length) return t('later',{y:tl[i-1].year}); return t('between',{a:tl[i-1].year,b:tl[i].year}); }
function timeline(tl, mode, owner){
  let h = '<div class="timeline">';
  for (let i=0;i<=tl.length;i++){
    const taken = S.phase==='challenge' || S.phase==='reveal' ? S.challenges.find(c=>c.slot===i) : null;
    const chosen = S.phase==='challenge' && S.placement===i;
    if (mode && chosen) h += `<div class="slot chosen">📍 ${esc(t('chosen',{n:owner}))} · ${slotLabel(tl,i)}</div>`;
    else if (mode && taken) h += `<div class="slot taken">🎯 ${esc(P(taken.id)?.name||'')} · ${slotLabel(tl,i)}</div>`;
    else if (mode==='pick') h += btn('pick', `${picked===i?'✔ ':'＋ '}${slotLabel(tl,i)||t('place')}`, 'slot'+(picked===i?' sel':''), `data-i="${i}"`);
    if (i<tl.length) h += cardHtml(tl[i]);
  }
  return h+'</div>';
}
function header(){
  return `<header><h1>${t('title')}</h1><div>${btn('lang', lang==='he'?'EN':'עב', 'small')}${S?btn('leave','✕','small'):''}</div></header>`;
}
function playerBox(mine){
  return `<div class="player"><div class="disc">♪</div><div class="grow"><div class="track"><div id="bar"></div></div>
   <div class="row">${btn('play', audio.paused?t('play'):t('pause'), 'primary', 'id="playbtn"')}${btn('replay', t('replay'))}</div>
   <label class="check"><input type="checkbox" data-act="soundhere" ${autoSound()?'checked':''}> ${t('here')}</label></div></div>`;
}
const scores = () => `<div class="scores">${S.players.map((p,i)=>`<button class="score ${i===S.turn&&S.phase!=='lobby'?'on':''} ${p.online?'':'off'}" data-act="peek" data-id="${p.id}"><span dir="auto">${esc(p.name)}</span><b>${p.timeline.length}/${S.goal}</b>${chips(p.tokens)}</button>`).join('')}</div>`;
let peek = null;

function view(){
  if (!S) {
    const hash = new URLSearchParams(location.hash.slice(1)), code = hash.get('room')||'';
    let saved = null; try { saved = JSON.parse(localStorage.getItem('h_host')); } catch {}
    if (saved && Date.now()-saved.at > 6*3600e3) saved = null;
    return `<main class="home"><input id="name" maxlength="16" placeholder="${t('name')}" value="${esc(myName)}" dir="auto">
      <div class="row">${`<input id="code" maxlength="4" placeholder="${t('code')}" value="${esc(code)}" autocapitalize="characters" autocomplete="off">`}${btn('join',t('join'),code?'primary':'')}</div>
      ${code?'':btn('create',t('create'),'primary')}
      ${saved?btn('resume',t('resume',{c:saved.room})):''}
      <p class="status">${esc(status)}</p>
      <details><summary>${t('rules')}</summary><p>${t('rulesBody')}</p></details></main>`;
  }
  const me = P(myId); if (!me) return `<main><p>${t('connecting')}</p></main>`;
  const banner = (status?`<p class="status">${esc(status)}</p>`:'');
  if (S.phase==='lobby') {
    const url = location.href.split('#')[0] + '#room=' + room;
    let qr = ''; try { const q = qrcode(0,'M'); q.addData(url); q.make(); qr = q.createSvgTag({cellSize:4, margin:2, scalable:true}); } catch {}
    const sel = (k, opts) => `<select data-act="set" data-k="${k}">${opts.map(([v,l])=>`<option value="${v}" ${S[k]==v?'selected':''}>${l}</option>`).join('')}</select>`;
    return `${banner}<main class="lobby"><div class="code">${room}</div><div class="qr">${qr}</div><p>${t('scan')}</p>${btn('share',t('share'))}
      <h2>${t('players')} (${S.players.length})</h2><ul>${S.players.map(p=>`<li><span dir="auto">${esc(p.name)}</span>${isHost&&p.id!==myId?btn('kick','✕','small',`data-id="${p.id}"`):''}</li>`).join('')}</ul>
      ${isHost?`<label>${t('mix')}${sel('mix',[['both',t('mixBoth')],['he',t('mixHe')],['en',t('mixEn')]])}</label>
        <label>${t('goal')}${sel('goal',[[5,5],[7,7],[10,10],[15,15]])}</label>
        <label>${t('sound')}${sel('sound',[['host',t('soundHost')],['all',t('soundAll')]])}</label>
        ${btn('start',t('start'),'primary big')}<p class="hint">${t('keepOpen')}</p>`:`<p class="hint">${t('waitHost')}</p>`}</main>`;
  }
  if (S.phase==='over') {
    const w = P(S.winner);
    return `${banner}<main><h2 class="win">${esc(t('wins',{n:w?.name||''}))}</h2>${scores()}${timeline(w?.timeline||[])}
      ${isHost?btn('again',t('again'),'primary big'):''}</main>`;
  }
  const a = active(), mine = a.id===myId, boss = isHost;
  let top = '', body = '', foot = '';
  if (S.phase==='guess') {
    top = `<p class="msg">${esc(mine?t('yourTurn'):t('theirTurn',{n:a.name}))}</p>${playerBox(mine)}`;
    body = `<h3 dir="auto">${mine?t('yours'):esc(a.name)+' · '+t('timeline')}</h3>${timeline(a.timeline, mine?'pick':'', a.name)}`;
    if (mine) foot = `${btn('lock',t('lock'),'primary big',picked===null?'disabled':'')}<div class="row">${btn('skip',t('skip'),'',me.tokens<1?'disabled':'')}${btn('buy',t('buy'),'',me.tokens<3?'disabled':'')}</div>`;
  } else if (S.phase==='challenge') {
    const answered = S.passed.includes(myId) || S.challenges.some(c=>c.id===myId);
    const can = !mine && !answered && me.tokens>0;
    top = `<p class="msg">${esc(mine?t('youWait'):can?t('challengeQ',{n:a.name}):t('waiting'))}</p>${playerBox(mine)}`;
    body = timeline(a.timeline, can?'pick':'show', a.name);
    if (can) foot = `${btn('challenge','🎯 HITSTER! (−1)','primary big',picked===null?'disabled':'')}${btn('pass',t('pass'))}`;
    if (mine||boss) foot += btn('reveal',t('revealNow'),'ghost');
  } else {
    const r = S.result, w = r.winner && P(r.winner);
    const msg = r.bought ? t('bought',{n:a.name}) : r.winner===a.id ? t('right',{n:a.name}) : w ? t('stolen',{n:a.name,c:w.name}) : t('nobody',{n:a.name});
    top = `<p class="msg">${esc(msg)}</p>${cardHtml(r.card,'flip')}${playerBox(mine)}`;
    const who = w || a;
    body = `<h3 dir="auto">${esc(who.name)} · ${t('timeline')}</h3>${timeline(who.timeline)}`;
    if (!r.bought && !r.bonus && (!mine || S.players.length===1)) foot += btn('bonus', esc(t('named',{n:a.name})));
    if (mine||boss) foot += btn('next',t('next'),'primary big');
  }
  const other = peek && P(peek);
  const mineTl = !(S.phase==='guess'&&mine) && !other ? `<details ${S.phase==='guess'?'open':''}><summary>${t('yours')} (${me.timeline.length})</summary>${timeline(me.timeline)}</details>` : '';
  const peeked = other ? `<div class="peek"><h3 dir="auto">${esc(other.name)} · ${t('timeline')} ${btn('unpeek','✕','small')}</h3>${timeline(other.timeline)}</div>` : '';
  return `${banner}<main>${scores()}${peeked}${top}${body}${mineTl}</main><footer>${foot}</footer>`;
}
function render(){
  const f = document.activeElement;
  if (!S && f && f.tagName==='INPUT') { const s=document.querySelector('.status'); if (s) s.textContent=status; return; }
  if (S?.phase==='lobby' && f && f.tagName==='SELECT') f.blur();
  document.documentElement.lang = lang; document.documentElement.dir = lang==='he'?'rtl':'ltr';
  const open = [...document.querySelectorAll('details')].map(d=>d.open);
  $app().innerHTML = header() + view();
  document.querySelectorAll('details').forEach((d,i)=>{ if (open[i]) d.open=true; });
  updatePlayer(); audio.ontimeupdate();
}
function saveName(){
  const v = document.getElementById('name').value.trim();
  if (!v) { document.getElementById('name').focus(); return false; }
  myName = v; localStorage.setItem('h_name', v); return true;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.tagName==='SELECT') return;
  const act = b.dataset.act; unlock();
  if (act==='lang') { lang = lang==='he'?'en':'he'; localStorage.setItem('h_lang', lang); document.activeElement.blur(); render(); }
  else if (act==='create') { if (saveName()) { b.blur(); document.activeElement.blur(); localStorage.removeItem('h_host'); hostGame(); } }
  else if (act==='join') { const c = document.getElementById('code').value.trim().toUpperCase(); if (saveName() && c.length===4) { document.activeElement.blur(); joinGame(c); } }
  else if (act==='resume') { if (saveName()) { document.activeElement.blur(); hostGame(JSON.parse(localStorage.getItem('h_host'))); } }
  else if (act==='leave') { if (confirm(t('leave')+'?')) leave(); }
  else if (act==='share') { const url = location.href.split('#')[0]+'#room='+room;
    if (navigator.share) navigator.share({title:t('title'), url}).catch(()=>{}); else navigator.clipboard?.writeText(url).then(()=>{ b.textContent=t('copied'); }); }
  else if (act==='play') { if (!S?.audio) return; if (audio.paused) { if (audio.ended) audio.currentTime=0; audio.play().catch(()=>{}); } else audio.pause(); }
  else if (act==='replay') { if (S.sound==='host' && !isHost && soundHere!==true && active().id===myId) send({type:'replay'}); else { audio.currentTime=0; audio.play().catch(()=>{}); } }
  else if (act==='soundhere') { soundHere = b.checked; if (b.checked) audio.play().catch(()=>{}); else audio.pause(); }
  else if (act==='pick') { picked = +b.dataset.i; render(); }
  else if (act==='lock') send({type:'place', slot:picked});
  else if (act==='challenge') send({type:'challenge', slot:picked});
  else if (act==='peek') { if (S.phase!=='lobby') { peek = peek===b.dataset.id||b.dataset.id===myId ? null : b.dataset.id; render(); } }
  else if (act==='unpeek') { peek=null; render(); }
  else if (act==='kick') { if (confirm(t('removeQ',{n:P(b.dataset.id)?.name}))) send({type:'kick', id:b.dataset.id}); }
  else send({type:act}); // start, skip, buy, pass, reveal, bonus, next, again
});
document.addEventListener('change', e => {
  const s = e.target.closest('select[data-act="set"]'); if (!s) return;
  send({type:'set', k:s.dataset.k, v: s.dataset.k==='goal' ? +s.value : s.value});
});
window.addEventListener('hashchange', () => { if (!S) render(); });
render();
(() => { // rejoin automatically after a refresh
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get('room') && myName) joinGame(h.get('room').toUpperCase());
})();
