const G = new Chess();
const VAL = {p:100,n:320,b:330,r:500,q:900,k:0};
let mode='ai', myColor='w', sel=null, targets=[], last=null, thinking=false;
let pc=null, ch=null, connected=false;
const $ = id => document.getElementById(id);

function flipped(){ return (mode==='ai'||mode==='online') && myColor==='b'; }
function render(){
  const b=$('board'); b.innerHTML='';
  const f=flipped(), kingSq = G.in_check()? findKing(G.turn()):null;
  for(let i=0;i<64;i++){
    let r=Math.floor(i/8), c=i%8; if(f){r=7-r;c=7-c}
    const sq='abcdefgh'[c]+(8-r), p=G.get(sq);
    const d=document.createElement('div');
    d.className='sq '+((r+c)%2?'d':'l');
    d.tabIndex=0; d.dataset.sq=sq;
    if(last&&(last.from===sq||last.to===sq)) d.classList.add('last');
    if(sel===sq) d.classList.add('sel');
    if(kingSq===sq) d.classList.add('chk');
    const t=targets.find(m=>m.to===sq);
    if(t){d.classList.add('tgt'); if(p) d.classList.add('cap');}
    if(p){const s=document.createElement('span');s.className='pc '+p.color;s.innerHTML='<svg viewBox="0 0 100 100"><use href="#pc-'+p.type+'"/></svg>';d.appendChild(s);}
    const fi=f?7-(i%8):i%8, ri=f?7-Math.floor(i/8):Math.floor(i/8);
    if(i%8===0){const e=document.createElement('span');e.className='co r';e.textContent=8-ri;d.appendChild(e)}
    if(i>=56){const e=document.createElement('span');e.className='co f';e.textContent='abcdefgh'[fi];d.appendChild(e)}
    d.onclick=()=>clickSq(sq);
    d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();clickSq(sq)}};
    b.appendChild(d);
  }
  status();
}
function findKing(col){
  const bd=G.board();
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=bd[r][c];if(p&&p.type==='k'&&p.color===col)return 'abcdefgh'[c]+(8-r)}
}
function status(){
  const t=G.turn()==='w'?'White':'Black';
  let s;
  if(G.in_checkmate()) s='Checkmate — '+(t==='White'?'Black':'White')+' wins';
  else if(G.in_stalemate()) s='Draw — stalemate';
  else if(G.in_draw()) s='Draw';
  else if(mode==='online'&&!connected) s='Not connected yet';
  else if(thinking) s='Computer is thinking…';
  else{
    s=t+' to move'+(G.in_check()?' — check!':'');
    if(mode==='ai'||mode==='online') s=(G.turn()===myColor?'Your turn':'Opponent’s turn')+' ('+t+')'+(G.in_check()?' — check!':'');
  }
  $('status').textContent=s;
}

function myTurn(){
  if(G.game_over()||thinking) return false;
  if(mode==='local') return true;
  if(mode==='online') return connected&&G.turn()===myColor;
  return G.turn()===myColor;
}
function clickSq(sq){
  if(!myTurn()) return;
  const m=targets.find(x=>x.to===sq);
  if(sel&&m){ play(sel,sq); return; }
  const p=G.get(sq);
  if(p&&p.color===G.turn()&&(mode==='local'||p.color===myColor)){
    sel=sq; targets=G.moves({square:sq,verbose:true});
  } else { sel=null; targets=[]; }
  render();
}
function play(from,to,fromRemote){
  const mv=G.move({from,to,promotion:'q'});
  if(!mv) return;
  last=mv; sel=null; targets=[];
  if(mode==='online'&&!fromRemote&&ch&&ch.readyState==='open') ch.send(JSON.stringify({from,to}));
  render();
  if(mode==='ai'&&!G.game_over()&&G.turn()!==myColor) setTimeout(aiMove,60);
}

function evaluate(){
  let s=0; const bd=G.board();
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){
    const p=bd[r][c]; if(!p) continue;
    let v=VAL[p.type];
    const cen=3.5-Math.max(Math.abs(3.5-r),Math.abs(3.5-c));
    if(p.type==='p') v+=(p.color==='w'?6-r:r-1)*6+cen*2;
    else if(p.type==='n'||p.type==='b') v+=cen*8;
    else if(p.type==='q') v+=cen*2;
    s+=p.color==='w'?v:-v;
  }
  return s;
}
function order(ms){ return ms.sort((a,b)=>(b.captured?VAL[b.captured]*10-VAL[b.piece]:0)-(a.captured?VAL[a.captured]*10-VAL[a.piece]:0)); }
function search(d,al,be,max){
  if(G.in_checkmate()) return max?-99999-d:99999+d;
  if(G.in_draw()||G.in_stalemate()) return 0;
  if(d===0) return evaluate();
  const ms=order(G.moves({verbose:true}));
  let best=max?-Infinity:Infinity;
  for(const m of ms){
    G.move(m); const v=search(d-1,al,be,!max); G.undo();
    if(max){ if(v>best)best=v; if(best>al)al=best; } else { if(v<best)best=v; if(best<be)be=best; }
    if(be<=al) break;
  }
  return best;
}
function aiMove(){
  thinking=true; status();
  setTimeout(()=>{
    const depth=+$('lvl').value, white=G.turn()==='w';
    const ms=order(G.moves({verbose:true}));
    let bestM=null, bestV=white?-Infinity:Infinity;
    for(const m of ms){
      G.move(m);
      let v=search(depth-1,-Infinity,Infinity,!white);
      G.undo();
      if(depth===1) v+=(Math.random()-.5)*80;
      if(white?v>bestV:v<bestV){bestV=v;bestM=m}
    }
    thinking=false;
    if(bestM) play(bestM.from,bestM.to); else render();
  },30);
}

function newGame(){
  G.reset(); sel=null; targets=[]; last=null; thinking=false;
  render();
  if(mode==='ai'&&myColor==='b') setTimeout(aiMove,100);
}
function setMode(m){
  mode=m;
  ['ai','local','online'].forEach(k=>$('t-'+k).classList.toggle('on',k===m));
  $('aiopts').style.display=m==='ai'?'flex':'none';
  $('online').style.display=m==='online'?'flex':'none';
  $('undo').style.display=m==='online'?'none':'';
  if(m==='ai') myColor=$('side').value; else if(m==='local') myColor='w';
  else myColor=pc?myColor:'w';
  if(m!=='online') newGame(); else render();
}
$('t-ai').onclick=()=>setMode('ai'); $('t-local').onclick=()=>setMode('local'); $('t-online').onclick=()=>setMode('online');
$('side').onchange=()=>{myColor=$('side').value;newGame()};
$('lvl').onchange=()=>{};
$('new').onclick=()=>{
  if(mode==='online'){ if(!connected) return; newGame(); ch.send(JSON.stringify({reset:true})); }
  else newGame();
};
$('undo').onclick=()=>{
  if(thinking) return;
  if(mode==='ai'){ G.undo(); if(G.turn()!==myColor) G.undo(); }
  else G.undo();
  const h=G.history({verbose:true}); last=h.length?h[h.length-1]:null;
  sel=null;targets=[];render();
};

const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o))));
const dec=s=>JSON.parse(decodeURIComponent(escape(atob(s.trim()))));
function newPeer(){
  pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]});
  pc.onconnectionstatechange=()=>{ if(['failed','disconnected','closed'].includes(pc.connectionState)){connected=false;status()} };
}
function gathered(){
  return new Promise(res=>{
    if(pc.iceGatheringState==='complete') return res();
    const done=()=>{pc.onicegatheringstatechange=null;res()};
    pc.onicegatheringstatechange=()=>{ if(pc.iceGatheringState==='complete') done() };
    setTimeout(done,4000);
  });
}
function wire(c){
  ch=c;
  c.onopen=()=>{connected=true; $('online').style.display='none'; newGame(); status()};
  c.onclose=()=>{connected=false; status()};
  c.onmessage=e=>{
    const d=JSON.parse(e.data);
    if(d.reset){newGame();return}
    if(d.from) play(d.from,d.to,true);
  };
}
$('bcreate').onclick=async()=>{
  newPeer(); myColor='w'; wire(pc.createDataChannel('chess'));
  $('hostbox').classList.remove('hid'); $('guestbox').classList.add('hid');
  $('offer').value='Generating code…';
  await pc.setLocalDescription(await pc.createOffer()); await gathered();
  $('offer').value=enc(pc.localDescription); render();
};
$('bconnect').onclick=async()=>{
  try{ await pc.setRemoteDescription(dec($('ansIn').value)); }
  catch(e){ alert('That reply code is not valid. Copy it again and paste the full text.'); }
};
$('bjoin').onclick=()=>{
  newPeer(); myColor='b'; pc.ondatachannel=e=>wire(e.channel);
  $('guestbox').classList.remove('hid'); $('hostbox').classList.add('hid'); render();
};
$('bmake').onclick=async()=>{
  try{
    await pc.setRemoteDescription(dec($('offerIn').value));
    $('answer').value='Generating code…';
    await pc.setLocalDescription(await pc.createAnswer()); await gathered();
    $('answer').value=enc(pc.localDescription);
  }catch(e){ alert('That code is not valid. Copy it again and paste the full text.'); }
};
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{
  const t=$(b.dataset.copy); t.select();
  try{ await navigator.clipboard.writeText(t.value); b.textContent='Copied'; }catch(e){ document.execCommand('copy'); }
});

const DEFAULT_THEME={
  bg:'#101923',header:null,panel:'#192633',button:null,text:'#edf2f5',
  l:'#f0e5d2',d:'#78917e',pieceW:'#f3f3ef',pieceB:'#343b43'
};
const PRESETS=[
  {n:'Forest',bg:'#101923',header:null,panel:'#192633',button:null,text:'#edf2f5',l:'#eeeed2',d:'#769656',pieceW:'#f7f5e9',pieceB:'#303a32'},
  {n:'Ocean',bg:'#101a26',header:'#101a26',panel:'#192a3a',button:'#22394d',text:'#edf5fb',l:'#e8edf3',d:'#718da8',pieceW:'#f7f8fa',pieceB:'#303b49'},
  {n:'Royal Gold',bg:'#171717',header:'#171717',panel:'#242424',button:'#303030',text:'#f5f0e6',l:'#f0e8d5',d:'#80694b',pieceW:'#fff8e8',pieceB:'#332c25'},
  {n:'Rosewood',bg:'#21191d',header:'#21191d',panel:'#302329',button:'#3d2c34',text:'#f8edf0',l:'#f4e3e5',d:'#b97883',pieceW:'#fff4f4',pieceB:'#392b32'},
  {n:'Midnight',bg:'#0d1422',header:'#0d1422',panel:'#182237',button:'#23314b',text:'#edf2fa',l:'#c8d2df',d:'#53647c',pieceW:'#f6f8ff',pieceB:'#242c3b'},
  {n:'Classic Wood',bg:'#211b16',header:'#211b16',panel:'#30261e',button:'#403226',text:'#f5eee5',l:'#f0d9b5',d:'#b58863',pieceW:'#fff2d9',pieceB:'#34261d'}
];
const THEME_KEY='daaba-theme-v4';
let savedTheme={...DEFAULT_THEME},draftTheme={...DEFAULT_THEME};
try{const saved=localStorage.getItem(THEME_KEY);if(saved)savedTheme={...DEFAULT_THEME,...JSON.parse(saved)}}catch(e){}
draftTheme={...savedTheme};
const themeInputs={bg:'cBg',header:'cHeader',panel:'cPanel',button:'cButton',text:'cText',l:'cLight',d:'cDark',pieceW:'cPieceW',pieceB:'cPieceB'};
function renderThemePreview(){
  const root=document.documentElement.style;
  Object.entries(draftTheme).forEach(([key,value])=>{
    const variable={l:'light',d:'dark',header:'header-bg',button:'button-bg'}[key]||key;
    if((key==='header'||key==='button')&&value===null){root.removeProperty('--'+variable);return;}
    root.setProperty('--'+variable,value);
  });
  root.setProperty('--bg-glow',draftTheme.bg);
  root.setProperty('--piece-white',draftTheme.pieceW);
  root.setProperty('--piece-black',draftTheme.pieceB);
  document.querySelectorAll('.pre').forEach((button,index)=>{
    const preset=PRESETS[index];
    button.classList.toggle('on',Object.keys(DEFAULT_THEME).every(key=>draftTheme[key]===preset[key]));
  });
}
function syncThemeInputs(){Object.entries(themeInputs).forEach(([key,id])=>{const input=$(id);if(input)input.value=draftTheme[key]||({header:'#101923',button:'#202f3d'}[key]||'#000000')})}
function setDraft(next){draftTheme={...next};syncThemeInputs();renderThemePreview();$('themeNote').textContent='Live preview only — click Save colours to keep these choices.'}
function saveTheme(){
  savedTheme={...draftTheme};
  try{localStorage.setItem(THEME_KEY,JSON.stringify(savedTheme));$('themeNote').textContent='Saved. Your colours will stay after reloading this page.'}
  catch(e){$('themeNote').textContent='Could not save in this browser. Your preview is still active.'}
}
function cancelTheme(){draftTheme={...savedTheme};syncThemeInputs();renderThemePreview();$('themeNote').textContent='Unsaved changes cancelled.'}
PRESETS.forEach(preset=>{
  const button=document.createElement('button');button.type='button';button.className='pre';button.title=preset.n;button.setAttribute('aria-label','Preview '+preset.n+' preset');
  button.style.background=`linear-gradient(135deg,${preset.bg} 0 25%,${preset.panel} 25% 50%,${preset.l} 50% 75%,${preset.d} 75% 100%)`;
  button.addEventListener('click',()=>setDraft(preset));
  $('presets').appendChild(button);
});
Object.entries(themeInputs).forEach(([key,id])=>$(id).addEventListener('input',event=>{draftTheme[key]=event.target.value;renderThemePreview();$('themeNote').textContent='Live preview only — click Save colours to keep these choices.'}));
$('themeSave').addEventListener('click',saveTheme);
$('themeCancel').addEventListener('click',cancelTheme);
$('treset').addEventListener('click',()=>{
  draftTheme={...DEFAULT_THEME};savedTheme={...DEFAULT_THEME};
  try{localStorage.removeItem(THEME_KEY)}catch(e){}
  syncThemeInputs();renderThemePreview();$('themeNote').textContent='Original game colours restored. No preset is selected.';
});
$('themeToggle').addEventListener('click',()=>{
  $('theme').classList.toggle('hid');
  $('themeToggle').querySelector('span').textContent=$('theme').classList.contains('hid')?'＋':'−';
});
syncThemeInputs();
renderThemePreview();
setMode('ai');

