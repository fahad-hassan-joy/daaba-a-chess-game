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

const PRESETS=[
  {n:'Chess.com Green',l:'#eeeed2',d:'#769656',h:'#f6d365',a:'#81b64c'},
  {n:'Classic Wood',l:'#f0d9b5',d:'#b58863',h:'#e7c45a',a:'#d9a441'},
  {n:'Tournament Blue',l:'#e8edf3',d:'#718da8',h:'#f1c75b',a:'#4b83b8'},
  {n:'Walnut',l:'#f1dfc2',d:'#986b4b',h:'#e9b94f',a:'#c58b4b'},
  {n:'Midnight',l:'#c8d2df',d:'#53647c',h:'#e8c35a',a:'#8da9d5'},
  {n:'Rosewood',l:'#f4e3e5',d:'#b97883',h:'#e8c16b',a:'#c16b7b'}
]
let theme={...PRESETS[0]};
try{const saved=localStorage.getItem('daaba-theme-v2');if(saved)theme=Object.assign(theme,JSON.parse(saved))}catch(e){}
function lum(hex){
  const c=[1,3,5].map(i=>{const v=parseInt(hex.substr(i,2),16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});
  return .2126*c[0]+.7152*c[1]+.0722*c[2];
}
function applyTheme(save){
  const st=document.documentElement.style;
  st.setProperty('--light',theme.l);
  st.setProperty('--dark',theme.d);
  st.setProperty('--hl',theme.h);
  st.setProperty('--accent',theme.a||'#81b64c');
  st.setProperty('--coL',lum(theme.l)>.4?'#000':'#fff');
  st.setProperty('--coD',lum(theme.d)>.4?'#000':'#fff');
  $('cLight').value=theme.l;$('cDark').value=theme.d;$('cHi').value=theme.h;$('cAccent').value=theme.a||'#81b64c';
  document.querySelectorAll('.pre').forEach((b,i)=>{
    const p=PRESETS[i];
    b.classList.toggle('on',p.l===theme.l&&p.d===theme.d&&p.h===theme.h&&(p.a||'#d9a441')===(theme.a||'#81b64c'));
  });
  if(save){try{localStorage.setItem('daaba-theme-v2',JSON.stringify(theme))}catch(e){}}
}
PRESETS.forEach(p=>{
  const b=document.createElement('button');
  b.className='pre';b.title=p.n;b.setAttribute('aria-label',p.n);
  b.style.background='linear-gradient(135deg,'+p.l+' 0 33%, '+p.d+' 33% 66%, '+p.a+' 66% 100%)';
  b.onclick=()=>{theme={...p};applyTheme(true)};
  $('presets').appendChild(b);
});
$('cLight').oninput=e=>{theme.l=e.target.value;applyTheme(true)};
$('cDark').oninput=e=>{theme.d=e.target.value;applyTheme(true)};
$('cHi').oninput=e=>{theme.h=e.target.value;applyTheme(true)};
$('cAccent').oninput=e=>{theme.a=e.target.value;applyTheme(true)};
$('treset').onclick=()=>{theme={...PRESETS[0]};applyTheme(true)};
$('themeToggle').onclick=()=>$('theme').classList.toggle('hid');
applyTheme(false);

setMode('ai');

