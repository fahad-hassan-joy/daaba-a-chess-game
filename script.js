 :root{--bg:#101923;--panel:#192633;--panel2:#202f3d;--text:#edf2f5;--mute:#91a3b1;--accent:#e7b65b;--light:#f0e5d2;--dark:#78917e;--hl:#e7b65b;--sel:color-mix(in srgb,var(--hl) 58%,transparent);--last:color-mix(in srgb,var(--hl) 28%,transparent);--bad:#e0604f;--line:#ffffff16;box-sizing:border-box;color-scheme:dark}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 50% -20%,#26394a 0%,var(--bg) 55%);color:var(--text);font-family:"DM Sans",system-ui,sans-serif;padding:0 22px 28px}
button,select,textarea{font:inherit}button{cursor:pointer}.topbar{height:72px;max-width:1240px;margin:auto;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line)}.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--text);font:800 1.35rem "Bricolage Grotesque",sans-serif;letter-spacing:-.05em}.brand-mark{width:31px;height:31px;display:grid;place-items:center;border-radius:10px;background:var(--accent);color:#17202a;font-size:1.2rem}.brand-dot{color:var(--accent)}.top-actions{display:flex;align-items:center;gap:10px}.local-pill{font-size:.75rem;color:#b8c9c0;background:#1d342e;padding:7px 11px;border-radius:99px}.local-pill i{display:inline-block;width:6px;height:6px;background:#6bd39a;border-radius:50%;margin:0 6px 1px 0}.icon-btn{width:36px;height:36px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--text);font-size:1.1rem}.icon-btn.muted{opacity:.5}
.app-shell{max-width:1120px;margin:0 auto}.intro{display:flex;align-items:flex-end;justify-content:space-between;padding:39px 0 27px;gap:20px}.eyebrow{font-size:.65rem;letter-spacing:.16em;font-weight:700;color:var(--accent);margin:0 0 8px}.intro h1{font:800 clamp(2rem,5vw,3.4rem)/1 "Bricolage Grotesque",sans-serif;letter-spacing:-.055em;margin:0}.intro h1 em{font-style:normal;color:var(--accent)}.sub{color:var(--mute);font-size:.9rem;margin:11px 0 0;max-width:520px;line-height:1.6}.intro-stat{display:flex;align-items:center;gap:11px;color:var(--mute);padding-bottom:4px}.stat-icon{font-size:2.1rem;color:var(--accent)}.intro-stat strong{display:block;color:var(--text);font:700 1.15rem "Bricolage Grotesque"}.intro-stat small{font-size:.7rem}
.tabs{display:flex;gap:5px;background:#0c141c;border:1px solid var(--line);padding:5px;border-radius:13px;width:max-content;max-width:100%;margin-bottom:15px}.tab{border:0;background:transparent;color:var(--mute);padding:10px 17px;border-radius:9px;font-weight:700;font-size:.82rem}.tab span{margin-right:6px;color:var(--accent)}.tab.on{background:var(--accent);color:#1b2024}.tab.on span{color:#1b2024}
.setup-panel{display:flex;flex-wrap:wrap;gap:12px;padding:13px 15px;background:var(--panel);border:1px solid var(--line);border-radius:13px;margin-bottom:16px}.field{display:flex;align-items:center;gap:9px;color:var(--mute);font-size:.78rem}.field select{background:var(--panel2);color:var(--text);border:1px solid var(--line);border-radius:8px;padding:8px 26px 8px 10px;outline:none}.online-panel{display:none;flex-direction:column;gap:12px;background:var(--panel);padding:16px;border:1px solid var(--line);border-radius:13px;margin-bottom:16px;font-size:.85rem}.online-panel p{color:var(--mute);margin:0}.online-actions{display:flex;gap:8px;flex-wrap:wrap}.code-box{display:grid;gap:9px}.code-box textarea{width:100%;min-height:65px;resize:vertical;background:#0e1821;color:var(--text);border:1px solid var(--line);border-radius:8px;padding:10px;font-size:.72rem;word-break:break-all}
.game-layout{display:grid;grid-template-columns:minmax(0, min( min(68vh, 660px), 1fr)) minmax(270px,340px);gap:22px;align-items:start}.board-column{min-width:0}.player-strip{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--panel);border:1px solid var(--line);border-radius:11px}.opponent{margin-bottom:10px}.you{margin-top:10px}.avatar{width:34px;height:34px;border-radius:10px;background:#2b3b48;display:grid;place-items:center;color:#dce7df;font-size:1.3rem}.you-avatar{background:#eee4d1;color:#29352f}.player-meta{display:flex;flex-direction:column;gap:2px;flex:1}.player-meta strong{font-size:.82rem}.player-meta small{font-size:.68rem;color:var(--mute)}.clock{font:700 1rem "DM Sans",sans-serif;letter-spacing:.04em;background:#0e1720;border:1px solid var(--line);padding:7px 10px;border-radius:7px;min-width:67px;text-align:center}.clock.active{color:var(--accent);border-color:#d7a94c66;background:#342b1c}.clock.flagged{color:#ff7566;background:#3a1f20}.board-wrap{width:100%;aspect-ratio:1;max-width:660px;border-radius:7px;padding:0;box-shadow:0 20px 55px #0006}#board{--s:min(100%, 660px);width:100%;height:100%;aspect-ratio:1;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));grid-template-rows:repeat(8,minmax(0,1fr));overflow:hidden;outline:1px solid #ffffff2a;touch-action:manipulation}.sq{position:relative;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center;cursor:pointer;user-select:none;overflow:hidden}.sq.l{background:var(--light)}.sq.d{background:var(--dark)}.sq.last:before,.sq.sel:before{content:"";position:absolute;inset:0;pointer-events:none}.sq.last:before{background:var(--last)}.sq.sel:before{background:var(--sel)}.sq.chk{box-shadow:inset 0 0 0 4px var(--bad)}.sq.tgt:after{content:"";position:absolute;width:25%;height:25%;border-radius:50%;background:#26322e77}.sq.tgt.cap:after{width:88%;height:88%;background:transparent;border:5px solid #26322e77}.pc{position:relative;z-index:1;width:91%;height:91%;display:block}.pc svg{width:100%;height:100%;display:block;overflow:visible;stroke-width:3;stroke-linejoin:round;stroke-linecap:round}.pc.w svg{fill:#fff;stroke:#17212a;color:#17212a;filter:drop-shadow(0 1px 1px #0004)}.pc.b svg{fill:#333b3d;stroke:#12191c;color:#f0e5d2}.co{position:absolute;font-size:clamp(7px,1.1vw,11px);font-weight:700;opacity:.75;z-index:2;pointer-events:none}.sq.l .co{color:#29352e}.sq.d .co{color:#f4eddf}.co.r{top:2px;left:4px}.co.f{bottom:1px;right:4px}.status-line{display:flex;align-items:center;gap:8px;color:var(--mute);font-size:.77rem;padding:12px 2px}.status-dot{width:7px;height:7px;border-radius:50%;background:#6bd39a;box-shadow:0 0 0 4px #6bd39a19}
.side-panel{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:17px;min-width:0}.panel-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}.panel-head h2{font:700 1.35rem "Bricolage Grotesque";margin:0}.live-tag{font-size:.6rem;letter-spacing:.1em;color:#79d8a2;background:#1d392f;padding:5px 8px;border-radius:5px}.move-head{display:flex;justify-content:space-between;color:var(--mute);font-size:.72rem;font-weight:700;padding-bottom:9px;border-bottom:1px solid var(--line)}#moveCount{font-weight:500}.move-list{height:178px;overflow:auto;padding:7px 0;border-bottom:1px solid var(--line)}.empty-moves{color:#718492;font-size:.75rem;text-align:center;padding:48px 5px}.move-row{display:grid;grid-template-columns:35px 1fr 1fr;padding:6px 8px;border-radius:6px;font-size:.78rem}.move-row:nth-child(even){background:#ffffff08}.move-no{color:#718492}.tool-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:14px 0}.tool-btn{display:flex;flex-direction:column;align-items:center;gap:5px;background:var(--panel2);border:1px solid var(--line);color:var(--mute);border-radius:9px;padding:10px 4px;font-size:.65rem}.tool-btn b{font-size:1.2rem;color:var(--accent);font-weight:500}.tool-btn:hover,.icon-btn:hover{border-color:#d9ae5a88;color:var(--text)}.btn{border:1px solid var(--line);background:var(--panel2);color:var(--text);border-radius:9px;padding:9px 13px;font-size:.76rem;font-weight:700}.btn.primary{background:var(--accent);color:#1a2024;border-color:transparent}.btn:hover{filter:brightness(1.08)}.panel-actions{display:flex;gap:8px}.panel-actions .btn:first-child{flex:1}.text-btn{display:flex;justify-content:space-between;width:100%;border:0;border-top:1px solid var(--line);margin-top:15px;padding:14px 0 3px;background:none;color:var(--mute);font-size:.73rem;text-align:left}.text-btn span{color:var(--accent)}.theme-panel{padding-top:12px;display:grid;gap:12px}.presets{display:flex;gap:8px;flex-wrap:wrap}.pre{width:34px;height:34px;padding:0;border-radius:8px;border:2px solid transparent;outline:1px solid #ffffff33}.pre.on{border-color:var(--accent)}.pick{display:flex;gap:14px;flex-wrap:wrap}.pick label,.toggle-label{display:flex;align-items:center;gap:6px;color:var(--mute);font-size:.7rem}input[type=color]{width:30px;height:25px;padding:0;border:1px solid var(--line);border-radius:5px;background:none}.theme-bottom{display:flex;align-items:center;justify-content:space-between}.analysis-box,.feedback{background:#101b24;border:1px solid var(--line);border-radius:9px;padding:12px;margin:10px 0;font-size:.72rem;color:var(--mute)}.analysis-title{font-weight:700;color:var(--text);margin-bottom:9px}.eval-track{height:9px;background:#303c43;border-radius:20px;overflow:hidden}.eval-white{height:100%;width:50%;background:#eee5d4;transition:width .2s}.analysis-box p{margin:8px 0 0}.feedback{color:#e6c98d;line-height:1.5}.note{font-size:.64rem;color:#6f8290;line-height:1.5;margin-top:14px}footer{display:flex;justify-content:space-between;color:#657786;font-size:.62rem;letter-spacing:.12em;padding:30px 2px 0}.hid{display:none!important}
button:focus-visible,select:focus-visible,textarea:focus-visible,.sq:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media(max-width:850px){.game-layout{grid-template-columns:minmax(0,1fr) 285px;gap:14px}.intro-stat{display:none}}
@media(max-width:680px){body{padding:0 12px 22px}.topbar{height:60px}.intro{padding:28px 0 20px}.intro h1{font-size:2.4rem}.tabs{width:100%;justify-content:space-between}.tab{padding:9px 8px;font-size:.72rem}.tab span{margin-right:3px}.setup-panel{gap:9px}.field{flex:1 1 42%;justify-content:space-between}.field select{max-width:58%}.game-layout{grid-template-columns:1fr;gap:12px}.side-panel{order:2}.board-column{order:1}.board-wrap{max-width:none}.move-list{height:130px}.side-panel{padding:14px}.panel-head{margin-bottom:13px}}
@media(max-width:390px){.tab{font-size:.66rem;padding:9px 5px}.clock{font-size:.88rem;min-width:60px}.player-strip{padding:8px}.field{flex-basis:100%}.field select{max-width:65%}}

/* Centered play area */
.game-layout{grid-template-columns:minmax(0,660px);justify-content:center;gap:18px}
.board-column{width:100%;max-width:660px;margin:0 auto}
.board-wrap{margin:0 auto;max-width:660px}
.side-panel{width:100%;max-width:660px;margin:0 auto}
.pc{width:94%;height:94%;filter:drop-shadow(0 2px 1px #0005)}
.pc svg{stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round}
.pc.w svg{fill:#f8f8f5;stroke:#343b43;color:#343b43;filter:drop-shadow(0 2px 1px #0007)}
.pc.b svg{fill:#30343a;stroke:#111820;color:#e6e8e8;filter:drop-shadow(0 2px 1px #0008)}
.pick{gap:12px}
.pick label{min-width:calc(50% - 8px);justify-content:space-between}
@media(max-width:680px){.game-layout{grid-template-columns:minmax(0,1fr)}.board-column,.side-panel{max-width:100%}}

/* Final layout + palette controls */
.game-layout{display:grid;grid-template-columns:minmax(0,660px);justify-content:center;align-items:start;gap:18px}
.board-column{width:100%;max-width:660px;margin-inline:auto}
.board-wrap{width:100%;max-width:660px;margin-inline:auto}
.side-panel{width:100%;max-width:660px;margin:0 auto}
.presets{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.pre{width:42px;height:42px;flex:0 0 42px;border-radius:9px;border:2px solid #ffffff44;box-shadow:0 2px 8px #0003;cursor:pointer}
.pre.on{border:3px solid var(--accent);outline:2px solid #ffffff99;outline-offset:1px}
.pick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 18px}
.pick label{display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0}
input[type=color]{width:42px;height:32px;cursor:pointer}
.sq.l{background:var(--light)!important}
.sq.d{background:var(--dark)!important}
@media(max-width:700px){.game-layout{grid-template-columns:minmax(0,1fr)}.board-column,.side-panel{max-width:100%}.pick{grid-template-columns:1fr 1fr}}

/* Refined Staunton piece rendering */
.pc{width:94%;height:94%;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 2px 1px #0007)}
.pc svg{width:100%;height:100%;display:block;overflow:visible;stroke-linejoin:round;stroke-linecap:round}
.pc.w svg{--pieceFill:url(#ivoryPiece);color:#6f7881;fill:var(--pieceFill);stroke:#66717b;stroke-width:1.35}
.pc.b svg{--pieceFill:url(#ebonyPiece);color:#c2c8ce;fill:var(--pieceFill);stroke:#0c1117;stroke-width:1.5;filter:drop-shadow(0 1px 1px #0009)}
.pc.w svg use,.pc.b svg use{fill:var(--pieceFill)}
.pc.w{filter:drop-shadow(0 2px 1px #0007)}
.pc.b{filter:drop-shadow(0 2px 2px #000a)}

.pc.w svg{fill:url(#ivoryPiece);stroke:#68727c}
.pc.b svg{fill:url(#ebonyPiece);stroke:#0c1117}


/* Full UI theme customization variables */
:root{
  --bg-glow:#26394a;
  --piece-white:#f3f3ef;
  --piece-black:#343b43;
  --piece-white-stroke:#68727c;
  --piece-black-stroke:#0c1117;
}
body{background:radial-gradient(ellipse at 50% -20%,var(--bg-glow) 0%,var(--bg) 55%);color:var(--text)}
.tabs{background:color-mix(in srgb,var(--bg) 78%,#000);}
.tab.on{background:var(--accent);color:var(--bg)}
.tab.on span{color:var(--bg)}
.brand-mark{background:var(--accent);color:var(--bg)}
.btn.primary{background:var(--accent);color:var(--bg)}
.clock.active{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 15%,var(--panel))}
.pc.w svg{fill:var(--piece-white)!important;stroke:var(--piece-white-stroke)!important}
.pc.b svg{fill:var(--piece-black)!important;stroke:var(--piece-black-stroke)!important}
.pc.w svg use,.pc.b svg use{fill:inherit}
.theme-section-title{font-size:.7rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--text);padding-top:3px}
.theme-note{font-size:.65rem;color:var(--mute);margin:0;line-height:1.5}
.theme-panel{border-top:1px solid var(--line);margin-top:8px}
.pick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px 14px}
.pick label{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;color:var(--mute);font-size:.69rem}
.pick input[type=color]{width:39px;height:30px;flex:0 0 39px}
.pre{position:relative}
.pre::after{content:attr(title);position:absolute;left:50%;top:calc(100% + 5px);transform:translateX(-50%);font-size:9px;color:var(--mute);white-space:nowrap;opacity:0;pointer-events:none}
.pre:focus-visible::after{opacity:1}
@media(max-width:420px){.pick{grid-template-columns:1fr}.theme-bottom{gap:10px;flex-wrap:wrap}}


/* User-controlled colour customization */
:root{--header-bg:transparent;--button-text:var(--text)}
.topbar{background:var(--header-bg)}
.btn:not(.primary){background:var(--button-bg,var(--panel2));color:var(--button-text,var(--text))}
.tool-btn{background:var(--button-bg,var(--panel2));color:var(--button-text,var(--mute))}
.btn.primary{background:var(--button-bg,var(--accent));color:var(--button-text,var(--bg));border-color:transparent}
.theme-actions{display:flex;gap:8px}
.theme-bottom{gap:12px;flex-wrap:wrap}
