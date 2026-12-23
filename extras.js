/* Daaba Chess — backend-free local tools. Uses the existing chess.js engine. */
(()=>{
'use strict';
const $=id=>document.getElementById(id), STORE='daaba-local-platform-v1';
const safe=(fn)=>{try{fn()}catch(e){console.warn('Daaba local feature:',e)}};
function read(){try{return JSON.parse(localStorage.getItem(STORE))||{games:[],stats:{games:0,wins:0,draws:0,losses:0}}}catch(e){return {games:[],stats:{games:0,wins:0,draws:0,losses:0}}}}
function write(x){try{localStorage.setItem(STORE,JSON.stringify(x))}catch(e){alert('Device storage is full. Export a backup and remove older saved games.')}}
function stats(){const s=read().stats||{};[['statGames','games'],['statWins','wins'],['statDraws','draws']].forEach(([id,k])=>{if($(id))$(id).textContent=s[k]||0})}
function snapshot(){return {pgn:G.pgn(),fen:G.fen(),mode,level:$('lvl').value,side:$('side').value,time:+$('timeControl').value,savedAt:new Date().toISOString()}}
function download(name,data,type){const blob=new Blob([data],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('saveGameBtn')?.addEventListener('click',()=>{const d=read(),g=snapshot();g.id=Date.now();d.games.unshift(g);d.games=d.games.slice(0,40);write(d);alert('Game saved on this device.');});
$('restoreGameBtn')?.addEventListener('click',()=>{const d=read(),g=d.games[0];if(!g){alert('No saved game found yet.');return}if(!G.load_pgn(g.pgn||'')){alert('The saved game could not be restored.');return}mode=g.mode||'ai';$('lvl').value=g.level||'2';$('side').value=g.side||'w';$('timeControl').value=String(g.time||0);myColor=g.side||'w';['ai','local','online'].forEach(k=>{const tab=$('t-'+k);if(tab){tab.classList.toggle('on',k===mode);tab.setAttribute('aria-selected',k===mode?'true':'false')}});$('aiopts').style.display=mode==='ai'?'flex':'none';$('online').style.display=mode==='online'?'flex':'none';last=G.history({verbose:true}).slice(-1)[0]||null;sel=null;targets=[];render();$('hintText').textContent='Last saved game restored.';$('hintText').classList.remove('hid');});
$('importPgnBtn')?.addEventListener('click',()=>$('pgnFileInput').click());
$('pgnFileInput')?.addEventListener('change',async e=>{const f=e.target.files?.[0];if(!f)return;try{const t=await f.text();G.reset();if(!G.load_pgn(t))throw Error('Invalid PGN');last=G.history({verbose:true}).slice(-1)[0]||null;sel=null;targets=[];render();$('hintText').textContent='PGN imported successfully.';$('hintText').classList.remove('hid')}catch(err){alert('Could not import this PGN file.')}e.target.value=''});
$('fenBtn')?.addEventListener('click',()=>{const fen=prompt('Paste a valid FEN position:');if(!fen)return;try{if(!G.load(fen))throw Error();last=null;sel=null;targets=[];render();$('hintText').textContent='FEN position loaded. This starts from the imported position.';$('hintText').classList.remove('hid')}catch(e){alert('Invalid FEN position. Please check the six FEN fields.')}});
$('backupBtn')?.addEventListener('click',()=>{const data={format:'Daaba Chess local backup',version:1,platform:read(),theme:localStorage.getItem('daaba-theme-v4'),lastGame:localStorage.getItem('daaba-last-game')};download('daaba-backup.json',JSON.stringify(data,null,2),'application/json')});
$('restoreBackupBtn')?.addEventListener('click',()=>$('backupFileInput').click());
$('backupFileInput')?.addEventListener('change',async e=>{const f=e.target.files?.[0];if(!f)return;try{const d=JSON.parse(await f.text());if(d.format!=='Daaba Chess local backup'||!d.platform)throw Error('Invalid backup');write(d.platform);if(d.theme)localStorage.setItem('daaba-theme-v4',d.theme);if(d.lastGame)localStorage.setItem('daaba-last-game',d.lastGame);stats();alert('Backup restored on this device. Reload the page to apply all saved preferences.')}catch(err){alert('This is not a valid Daaba backup file.')}e.target.value=''});
// Record a finished game once, without requiring an account or server.
let recordedFen='';const baseRender=window.render;
window.render=function(){baseRender();if(G.game_over()&&!window.daabaPuzzleMode){const fen=G.fen();if(recordedFen!==fen){recordedFen=fen;const d=read();d.stats=d.stats||{games:0,wins:0,draws:0,losses:0};d.stats.games++;if(G.in_draw())d.stats.draws++;else{const winner=G.turn()==='w'?'b':'w';if(mode==='local')d.stats[winner==='w'?'wins':'losses']++;else d.stats[winner===myColor?'wins':'losses']++}write(d);stats()}}};
// Keep the depth toggle independent of game rules.
const depthBtn=document.createElement('button');depthBtn.type='button';depthBtn.className='text-btn';depthBtn.id='depthToggle';depthBtn.textContent='Board depth effect  +';$('theme')?.after(depthBtn);depthBtn.addEventListener('click',()=>{const on=$('.board-wrap').classList.toggle('depth-mode');depthBtn.textContent='Board depth effect  '+(on?'−':'+')});
// Ask the player to choose a promotion piece and pass it through the normal game wrapper.
const daabaWrappedPlay=window.play;window.play=function(from,to,remote,promotion){const p=G.get(from);let promote=promotion||'q';if(!remote&&!(mode==='ai'&&G.turn()!==myColor)&&p&&p.type==='p'&&((p.color==='w'&&to.endsWith('8'))||(p.color==='b'&&to.endsWith('1')))){const choice=(prompt('Promote pawn to: Q = Queen, R = Rook, B = Bishop, N = Knight','Q')||'Q').toLowerCase();promote=({q:'q',r:'r',b:'b',n:'n'})[choice]||'q';}return daabaWrappedPlay(from,to,remote,promote)};
stats();
})();

// ── Training, opening library and game review ─────────────────────────────
(()=>{
  const panel=document.createElement('section');panel.className='learning-hub';panel.id='learningHub';
  panel.innerHTML=`
    <div class="hub-head"><div><p class="eyebrow">IMPROVE YOUR CHESS</p><h3>Training & analysis</h3></div><span class="hub-local">ON THIS DEVICE</span></div>
    <div class="hub-tabs" role="tablist"><button class="hub-tab active" data-hub="puzzles">Puzzle Training</button><button class="hub-tab" data-hub="openings">Opening Explorer</button><button class="hub-tab" data-hub="review">Game Analysis</button></div>
    <div class="hub-view" id="hub-puzzles">
      <div class="hub-card"><div class="hub-card-top"><strong>Mate in one</strong><span class="hub-level">Beginner</span></div><p>Find the forced checkmate. Select a piece, then its destination on the main board.</p><div class="hub-feedback" id="puzzleFeedback">Load the puzzle to begin.</div><div class="hub-actions"><button class="btn primary" id="startPuzzleBtn">Start puzzle</button><button class="btn" id="puzzleHintBtn">Show hint</button><button class="btn" id="puzzleSolutionBtn">Show solution</button><button class="btn" id="nextPuzzleBtn">Next puzzle</button></div><small class="hub-note" id="puzzleProgress">Puzzle set · 2 verified positions</small></div>
    </div>
    <div class="hub-view hid" id="hub-openings">
      <p class="hub-intro">Choose a classic opening to load its main line onto the board. You can continue playing from the final position.</p><div class="opening-list" id="openingList"></div><div class="hub-feedback" id="openingFeedback">Select an opening to explore its moves.</div>
    </div>
    <div class="hub-view hid" id="hub-review">
      <p class="hub-intro">Review the current game using Daaba's local search and positional evaluation. This is an engine-assisted heuristic review, not a Stockfish-grade cloud analysis.</p><div class="hub-actions"><button class="btn primary" id="runReviewBtn">Analyze current game</button><button class="btn" id="clearReviewBtn">Clear</button></div><div id="reviewSummary" class="hub-feedback">Play a few moves, then run analysis.</div><div id="reviewMoves" class="review-moves"></div>
    </div>`;
  $('localStats')?.after(panel);
  const style=document.createElement('style');style.textContent=`
  .learning-hub{margin:16px 0;padding:15px;background:var(--panel);border:1px solid var(--line);border-radius:15px;color:var(--text)}
  .hub-head{display:flex;align-items:center;justify-content:space-between;gap:10px}.hub-head h3{margin:2px 0 0;font-size:1.08rem}.hub-local,.hub-level{font-size:9px;letter-spacing:.08em;color:var(--accent);font-weight:800;background:var(--panel2);padding:6px 8px;border-radius:20px}
  .hub-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin:14px 0 12px;background:var(--bg);padding:4px;border-radius:9px}.hub-tab{border:0;background:transparent;color:var(--mute);border-radius:7px;padding:9px 5px;font-size:11px;font-weight:700}.hub-tab.active{background:var(--accent);color:var(--bg)}
  .hub-card{padding:12px;background:var(--panel2);border:1px solid var(--line);border-radius:11px}.hub-card-top{display:flex;justify-content:space-between;align-items:center}.hub-card p,.hub-intro{font-size:12px;line-height:1.55;color:var(--mute)}.hub-feedback{font-size:12px;line-height:1.5;padding:10px;margin:10px 0;background:var(--bg);border:1px solid var(--line);border-radius:8px;color:var(--text)}.hub-actions{display:flex;gap:7px;flex-wrap:wrap}.hub-actions .btn{flex:1 1 100px}.hub-note{display:block;margin-top:10px;color:var(--mute);font-size:10px}
  .opening-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.opening-item{text-align:left;padding:10px;background:var(--panel2);border:1px solid var(--line);border-radius:9px;color:var(--text);font-size:11px}.opening-item strong{display:block;font-size:12px;margin-bottom:3px}.opening-item small{color:var(--mute)}.review-moves{display:grid;gap:6px;margin-top:10px}.review-row{display:grid;grid-template-columns:36px 1fr auto;gap:8px;align-items:center;padding:8px;background:var(--panel2);border-radius:7px;font-size:11px}.review-tag{font-weight:800;color:var(--accent)}
  @media(max-width:420px){.hub-tabs{gap:2px}.hub-tab{font-size:10px;padding:8px 2px}.opening-list{grid-template-columns:1fr}}
  `;document.head.appendChild(style);

  const openings=[
    ['Italian Game','1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5','Giuoco Piano · Open game'],
    ['Ruy Lopez','1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6','Spanish Game · Classical'],
    ['Sicilian Defense','1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6','Asymmetrical · Counterattack'],
    ['French Defense','1.e4 e6 2.d4 d5 3.Nc3 Nf6','Closed center · Strategic'],
    ['Caro-Kann','1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4','Solid · Reliable'],
    ['Queen’s Gambit','1.d4 d5 2.c4 e6 3.Nc3 Nf6','Classical · Positional'],
    ['King’s Indian Defense','1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6','Hypermodern · Dynamic'],
    ['English Opening','1.c4 e5 2.Nc3 Nf6 3.g3 d5','Flank opening · Flexible'],
    ['Scotch Game','1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4','Open lines · Tactical'],
    ['London System','1.d4 d5 2.Nf3 Nf6 3.Bf4 e6 4.e3','System · Solid']
  ];
  const list=$('openingList');
  openings.forEach((o,i)=>{const b=document.createElement('button');b.className='opening-item';b.innerHTML='<strong>'+o[0]+'</strong><small>'+o[2]+'</small>';b.addEventListener('click',()=>loadOpening(i));list.appendChild(b)});
  function loadOpening(i){
    const o=openings[i],test=new Chess();
    if(!test.load_pgn(o[1])){$('openingFeedback').textContent='This opening line could not be loaded.';return}
    window.setMode('local');G.reset();if(!G.load_pgn(o[1])){$('openingFeedback').textContent='Opening import failed.';return}
    last=G.history({verbose:true}).slice(-1)[0]||null;sel=null;targets=[];render();
    $('openingFeedback').textContent=o[0]+' loaded. '+G.history().length+' half-moves played. Continue from this position or use Undo.';
  }

  // A compact, legal mate-in-one exercise. The solution is checked against chess.js before use.
  const puzzles=[{fen:'7k/6pp/5KQ1/8/8/8/8/8 w - - 0 1',move:'g6g7',title:'Mate in one',hint:'Look for a queen capture next to the enemy king.'},{fen:'k7/pp6/1QK5/8/8/8/8/8 w - - 0 1',move:'b6b7',title:'Mate in one',hint:'Remove the pawn checking your king, with check.'}];
  let puzzleIndex=0,puzzleActive=false,puzzleSolved=false;
  function puzzleLoad(){
    const p=puzzles[puzzleIndex],test=new Chess(p.fen),m=p.move;
    const valid=test.moves({verbose:true}).some(x=>x.from+x.to+(x.promotion||'')===m);
    if(!valid){$('puzzleFeedback').textContent='Puzzle data validation failed. This exercise is disabled.';return false}
    test.move({from:m.slice(0,2),to:m.slice(2,4),promotion:m[4]||'q'});
    if(!test.in_checkmate()){$('puzzleFeedback').textContent='Puzzle solution validation failed. This exercise is disabled.';return false}
    window.setMode('local');window.daabaPuzzleMode=true;G.load(p.fen);last=null;sel=null;targets=[];render();puzzleActive=true;puzzleSolved=false;
    $('puzzleFeedback').textContent='White to move. Find checkmate in one.';$('puzzleProgress').textContent='Puzzle '+(puzzleIndex+1)+' of '+puzzles.length+' · verified legal solution';return true;
  }
  $('startPuzzleBtn').addEventListener('click',puzzleLoad);
  $('new').addEventListener('click',()=>{window.daabaPuzzleMode=false;puzzleActive=false});
  $('puzzleHintBtn').addEventListener('click',()=>{$('puzzleFeedback').textContent=puzzles[puzzleIndex].hint});
  $('nextPuzzleBtn').addEventListener('click',()=>{puzzleIndex=(puzzleIndex+1)%puzzles.length;puzzleLoad()});
  $('puzzleSolutionBtn').addEventListener('click',()=>{$('puzzleFeedback').textContent='Solution: '+(puzzleIndex===0?'Qxg7#':'Qxb7#')+'.';if(puzzleActive&&!puzzleSolved){const m=puzzles[puzzleIndex].move;const old=puzzleActive;puzzleActive=false;window.play(m.slice(0,2),m.slice(2,4),false,m[4]||'q');puzzleActive=old;puzzleSolved=true;}});
  const puzzleBasePlay=window.play;
  window.play=function(from,to,remote,promotion){
    if(puzzleActive&&!remote&&!puzzleSolved){const expected=puzzles[puzzleIndex].move;if(from+to+(promotion&&promotion!=='q'?promotion:'')!==expected){$('puzzleFeedback').textContent='Not the solution. Try another move, or ask for a hint.';return;}
      const result=puzzleBasePlay(from,to,remote,promotion);puzzleSolved=true;puzzleActive=false;$('puzzleFeedback').textContent=G.in_checkmate()?'Correct! Checkmate. Puzzle solved.':'Correct move!';return result;
    }
    return puzzleBasePlay(from,to,remote,promotion);
  };

  $('runReviewBtn').addEventListener('click',()=>{
    const pgn=G.pgn({max_width:1000,newline_char:'\n'}), replay=new Chess();
    if(!replay.load_pgn(pgn)||!replay.history({verbose:true}).length){$('reviewSummary').textContent='Play at least one move before analysis.';return}
    const moves=replay.history({verbose:true}),results=[];let whiteScore=0;
    // Evaluate each played move against a shortlist of legal alternatives with the local search.
    G.reset();let processed=0;
    for(const played of moves){
      const mover=G.turn(), candidates=order(G.moves({verbose:true})).slice(0,18);let best=-Infinity;
      for(const candidate of candidates){G.move(candidate);const score=(mover==='w'?1:-1)*search(1,-Infinity,Infinity,G.turn()==='w');G.undo();if(score>best)best=score;}
      G.move({from:played.from,to:played.to,promotion:played.promotion||'q'});
      const actual=(mover==='w'?1:-1)*search(1,-Infinity,Infinity,G.turn()==='w');
      const loss=Math.max(0,best-actual);let tag=loss<25?'Strong':loss<75?'Inaccuracy':loss<160?'Mistake':'Blunder';
      if(G.in_checkmate())tag='Forced mate';results.push({n:Math.floor(processed/2)+1,side:mover,move:played.san,tag,loss});processed++;
    }
    // Restore the live game exactly from its PGN after reviewing the replay.
    G.reset();G.load_pgn(pgn);last=G.history({verbose:true}).slice(-1)[0]||null;sel=null;targets=[];render();
    const counts={Strong:0,Inaccuracy:0,Mistake:0,Blunder:0};results.forEach(r=>{if(counts[r.tag]!==undefined)counts[r.tag]++});
    $('reviewSummary').textContent='Reviewed '+results.length+' half-moves · Strong '+counts.Strong+' · Inaccuracies '+counts.Inaccuracy+' · Mistakes '+counts.Mistake+' · Blunders '+counts.Blunder+'. Scores use local depth-limited search.';
    const out=$('reviewMoves');out.innerHTML='';results.forEach(r=>{const row=document.createElement('div');row.className='review-row';const no=document.createElement('span');no.textContent=r.n+(r.side==='w'?'.':'…');const mv=document.createElement('strong');mv.textContent=(r.side==='w'?'White ':'Black ')+r.move;const tag=document.createElement('span');tag.className='review-tag';tag.textContent=r.tag;row.append(no,mv,tag);out.appendChild(row)});
  });
  $('clearReviewBtn').addEventListener('click',()=>{$('reviewSummary').textContent='Play a few moves, then run analysis.';$('reviewMoves').innerHTML=''});
  const hubSetMode=window.setMode;window.setMode=function(m){window.daabaPuzzleMode=false;puzzleActive=false;return hubSetMode(m)};
  document.querySelectorAll('.hub-tab').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('.hub-tab').forEach(x=>x.classList.toggle('active',x===btn));
    document.querySelectorAll('.hub-view').forEach(x=>x.classList.toggle('hid',x.id!=='hub-'+btn.dataset.hub));
  }));
})();
