const G = new Chess();
const VAL = {p:100,n:320,b:330,r:500,q:900,k:0};
let mode='ai', myColor='w', sel=null, targets=[], last=null, thinking=false;
let pc=null, ch=null, connected=false, daabaQDepth=7;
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
function play(from,to,fromRemote,promotion){
  const mv=G.move({from,to,promotion:promotion||'q'});
  if(!mv) return;
  last=mv; sel=null; targets=[];
  if(mode==='online'&&!fromRemote&&ch&&ch.readyState==='open') ch.send(JSON.stringify({from,to,promotion:mv.promotion||'q'}));
  render();
  if(mode==='ai'&&!G.game_over()&&G.turn()!==myColor) setTimeout(aiMove,60);
}

function evaluate(){
  let s=0,material=0;const bd=G.board(),counts={w:{b:0},b:{b:0}},pawns={w:[],b:[]};
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=bd[r][c];if(!p)continue;if(p.type!=='k')material+=VAL[p.type];if(p.type==='b')counts[p.color].b++;if(p.type==='p')pawns[p.color].push({r,c});}
  const endgame=material<2600;
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){
    const p=bd[r][c];if(!p)continue;
    let v=VAL[p.type],advance=p.color==='w'?6-r:r-1;
    const center=3.5-Math.max(Math.abs(3.5-r),Math.abs(3.5-c));
    if(p.type==='p'){
      v+=advance*7+center*2;
      const blocked=pawns[p.color==='w'?'b':'w'].some(x=>Math.abs(x.c-c)<=1&&(p.color==='w'?x.r<r:x.r>r));
      if(!blocked)v+=Math.max(0,advance)*5;
    }else if(p.type==='n')v+=center*11;
    else if(p.type==='b')v+=center*8;
    else if(p.type==='q')v+=center*3;
    else if(p.type==='r'){
      const ownPawn=pawns[p.color].some(x=>x.c===c),enemyPawn=pawns[p.color==='w'?'b':'w'].some(x=>x.c===c);
      if(!ownPawn&&!enemyPawn)v+=18;else if(!ownPawn)v+=9;
    }else if(p.type==='k'){
      if(endgame)v+=center*13;
      else v-=center*8+(p.color==='w'?Math.abs(7-r):Math.abs(r))*3;
    }
    s+=p.color==='w'?v:-v;
  }
  if(counts.w.b>=2)s+=28;if(counts.b.b>=2)s-=28;
  return s;
}
function order(ms){ return ms.sort((a,b)=>(b.captured?VAL[b.captured]*10-VAL[b.piece]:0)-(a.captured?VAL[a.captured]*10-VAL[a.piece]:0)); }
// Capture-only quiescence search reduces horizon blunders at leaf nodes.
function quiescence(alpha,beta,max,ply){
  if(G.in_checkmate()) return max?-100000+ply:100000-ply;
  if(G.in_draw()||G.in_stalemate()) return 0;
  const inCheck=G.in_check(),stand=evaluate();
  if(ply>=daabaQDepth) return stand;
  if(!inCheck){
    if(max){if(stand>=beta)return beta;if(stand>alpha)alpha=stand;}
    else{if(stand<=alpha)return alpha;if(stand<beta)beta=stand;}
  }
  const captures=order(G.moves({verbose:true}).filter(m=>inCheck||m.captured||m.promotion));
  for(const m of captures){
    G.move(m);const v=quiescence(alpha,beta,!max,ply+1);G.undo();
    if(max){if(v>=beta)return beta;if(v>alpha)alpha=v;}
    else{if(v<=alpha)return alpha;if(v<beta)beta=v;}
  }
  return max?alpha:beta;
}
function search(d,al,be,max){
  if(G.in_checkmate()) return max?-100000-d:100000+d;
  if(G.in_draw()||G.in_stalemate()) return 0;
  if(d===0) return quiescence(al,be,max,0);
  const ms=order(G.moves({verbose:true}));let best=max?-Infinity:Infinity;
  for(const m of ms){
    G.move(m);const v=search(d-1,al,be,!max);G.undo();
    if(max){if(v>best)best=v;if(best>al)al=best;}else{if(v<best)best=v;if(best<be)be=best;}
    if(be<=al)break;
  }
  return best;
}
function aiMove(){
  thinking=true;status();
  setTimeout(()=>{
    const level=+$('lvl').value, depth=level===1?1:level===2?2:level===3?3:4, white=G.turn()==='w';
    daabaQDepth=level===5?9:7;
    const ms=order(G.moves({verbose:true}));let bestM=null,bestV=white?-Infinity:Infinity;
    for(const m of ms){
      G.move(m);let v=search(depth-1,-Infinity,Infinity,!white);G.undo();
      if(level===1)v+=(Math.random()-.5)*110;
      else if(level===2)v+=(Math.random()-.5)*24;
      if(white?v>bestV:v<bestV){bestV=v;bestM=m}
    }
    thinking=false;if(bestM)play(bestM.from,bestM.to);else render();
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
    if(d.from) play(d.from,d.to,true,d.promotion);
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
  bg:'#101923',panel:'#192633',panel2:'#202f3d',text:'#edf2f5',mute:'#91a3b1',
  accent:'#e7b65b',l:'#f0e5d2',d:'#78917e',h:'#e7b65b',pieceW:'#f3f3ef',pieceB:'#343b43',
  header:'#192633',button:'#e7b65b'
};
const PRESETS=[
  {n:'Forest',bg:'#101923',panel:'#192633',panel2:'#202f3d',text:'#edf2f5',mute:'#91a3b1',accent:'#81b64c',l:'#eeeed2',d:'#769656',h:'#f6d365',pieceW:'#f7f5e9',pieceB:'#303a32',header:'#192633',button:'#81b64c'},
  {n:'Ocean',bg:'#101a26',panel:'#192a3a',panel2:'#22394d',text:'#edf5fb',mute:'#9eb3c6',accent:'#4b91c8',l:'#e8edf3',d:'#718da8',h:'#f1c75b',pieceW:'#f7f8fa',pieceB:'#303b49',header:'#192a3a',button:'#4b91c8'},
  {n:'Royal Gold',bg:'#171717',panel:'#242424',panel2:'#303030',text:'#f5f0e6',mute:'#b6aa98',accent:'#c9a45c',l:'#f0e8d5',d:'#80694b',h:'#e5bd62',pieceW:'#fff8e8',pieceB:'#332c25',header:'#242424',button:'#c9a45c'},
  {n:'Rosewood',bg:'#21191d',panel:'#302329',panel2:'#3d2c34',text:'#f8edf0',mute:'#c4aab3',accent:'#c16b7b',l:'#f4e3e5',d:'#b97883',h:'#e8c16b',pieceW:'#fff4f4',pieceB:'#392b32',header:'#302329',button:'#c16b7b'},
  {n:'Midnight',bg:'#0d1422',panel:'#182237',panel2:'#23314b',text:'#edf2fa',mute:'#9baac1',accent:'#8da9d5',l:'#c8d2df',d:'#53647c',h:'#e8c35a',pieceW:'#f6f8ff',pieceB:'#242c3b',header:'#182237',button:'#8da9d5'},
  {n:'Classic Wood',bg:'#211b16',panel:'#30261e',panel2:'#403226',text:'#f5eee5',mute:'#c0ad98',accent:'#d9a441',l:'#f0d9b5',d:'#b58863',h:'#e7c45a',pieceW:'#fff2d9',pieceB:'#34261d',header:'#30261e',button:'#d9a441'}
];
let savedTheme={...DEFAULT_THEME}, draftTheme={...DEFAULT_THEME};
try { const saved=localStorage.getItem('daaba-theme-v4'); if(saved) savedTheme={...savedTheme,...JSON.parse(saved)}; } catch(e) {}
draftTheme={...savedTheme};
const themeInputs={bg:'cBg',panel:'cPanel',panel2:'cPanel2',text:'cText',mute:'cMute',accent:'cAccent',l:'cLight',d:'cDark',h:'cHi',pieceW:'cPieceW',pieceB:'cPieceB',header:'cHeader',button:'cButton'};
function applyTheme(values){
  const root=document.documentElement.style;
  Object.entries(values).forEach(([key,value])=>{
    const variable={l:'light',d:'dark',h:'hl'}[key]||key;
    root.setProperty('--'+variable,value);
  });
  root.setProperty('--bg-glow',values.bg);
  root.setProperty('--piece-white',values.pieceW);
  root.setProperty('--piece-black',values.pieceB);
  root.setProperty('--header',values.header);
  root.setProperty('--button',values.button);
  Object.entries(themeInputs).forEach(([key,id])=>{const input=$(id);if(input)input.value=values[key]});
  document.querySelectorAll('.pre').forEach((button,index)=>{
    const preset=PRESETS[index];
    button.classList.toggle('on',Object.keys(DEFAULT_THEME).every(key=>values[key]===preset[key]));
  });
}
PRESETS.forEach(preset=>{
  const button=document.createElement('button');button.type='button';button.className='pre';button.title=preset.n;button.setAttribute('aria-label',preset.n);
  button.style.background=`linear-gradient(135deg,${preset.bg} 0 25%,${preset.accent} 25% 50%,${preset.l} 50% 75%,${preset.d} 75% 100%)`;
  button.addEventListener('click',()=>{draftTheme={...preset};applyTheme(draftTheme)});
  $('presets').appendChild(button);
});
Object.entries(themeInputs).forEach(([key,id])=>{
  const input=$(id);
  if(input) input.addEventListener('input',event=>{draftTheme[key]=event.target.value;applyTheme(draftTheme)});
});
$('tsave').addEventListener('click',()=>{
  savedTheme={...draftTheme};
  try{localStorage.setItem('daaba-theme-v4',JSON.stringify(savedTheme));}catch(e){}
  $('tcancel').textContent='Saved';
});
$('tcancel').addEventListener('click',()=>{
  draftTheme={...savedTheme};applyTheme(draftTheme);$('tcancel').textContent='Cancel';
});
$('treset').addEventListener('click',()=>{
  savedTheme={...DEFAULT_THEME};draftTheme={...DEFAULT_THEME};
  try{localStorage.removeItem('daaba-theme-v4');localStorage.removeItem('daaba-theme-v3');}catch(e){}
  applyTheme(draftTheme);$('tcancel').textContent='Cancel';
});
$('themeToggle').addEventListener('click',()=>{
  $('theme').classList.toggle('hid');
  $('themeToggle').querySelector('span').textContent=$('theme').classList.contains('hid')?'＋':'−';
});
applyTheme(savedTheme);
setMode('ai');
