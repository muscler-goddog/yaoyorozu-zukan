import urllib.parse
p='/home/claude/amaterasu.html';s=open(p).read()
def rep(a,b):
    global s; assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
def svg(body,col,fillcol=None):
    x=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="{fillcol or "none"}" stroke="{col}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">{body}</svg>'
    return "url(\"data:image/svg+xml,"+urllib.parse.quote(x.replace('"',"'"),safe=" ='/:")+"\")"
petals=''.join(f'<ellipse cx="20" cy="11" rx="4.6" ry="8" transform="rotate({a} 20 20)"/>' for a in range(0,360,72))+'<circle cx="20" cy="20" r="2.4"/>'
M={ # カテゴリ: (主色, 文様)
"すべて":("#c9a24a",'<path d="M20 5l15 15-15 15L5 20z"/><path d="M20 12l8 8-8 8-8-8z"/>'),
"神":("#ece4cc",'<circle cx="20" cy="20" r="15"/><circle cx="20" cy="20" r="9"/><path d="M20 3v6M20 31v6M3 20h6M31 20h6M8 8l4.3 4.3M27.7 27.7L32 32M8 32l4.3-4.3M27.7 12.3L32 8"/>'),
"仏":("#c7a0e6",'<path d="M20 33C14 27 14 16 20 7c6 9 6 20 0 26z"/><path d="M20 33C12 31 7 24 5 15c8 1 13 8 15 18zM20 33c8-2 13-9 15-18-8 1-13 8-15 18z"/><path d="M7 35h26"/>'),
"神獣・霊獣":("#52c49c",'<path d="M5 27c0-4 4-6 7-4 0-6 7-8 10-3 2-4 10-3 10 2 4 0 5 7 0 7H8c-2 0-3-1-3-2z"/><path d="M13 23c2-2 5-1 5 1M25 20c2-1 4 0 4 2"/>'),
"神使":("#f6efdc",'<path d="M20 4l16 16-16 16L4 20z"/><path d="M20 11l9 9-9 9-9-9z"/><circle cx="20" cy="20" r="2.4"/>'),
"天使":("#d3dcee",'<path d="M35 8C24 9 12 15 5 31c7-4 13-6 19-6-4 2-7 5-9 8 7-3 14-5 20-5-3-6-2-13 0-20z"/><path d="M14 24c5-4 11-7 17-8"/>'),
"悪魔":("#d23048",'<path d="M8 36V18C8 10 14 5 20 3c6 2 12 7 12 15v18"/><path d="M14 36V21c0-5 3-8 6-10 3 2 6 5 6 10v15"/><circle cx="20" cy="18" r="2.4"/>'),
"妖怪":("#aec2e6",'<path d="M25 5a12 12 0 1 0 9 19A10 10 0 1 1 25 5z"/><path d="M3 29h15M9 33h24M6 37h12"/>'),
"宇宙的存在":("#a98af2",'<circle cx="20" cy="20" r="3"/><path d="M7 21c0-8 8-13 15-11M33 19c0 8-8 13-15 11"/><path d="M9 7l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1zM31 27l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z"/>'),
"惑星":("#62a4f2",'<ellipse cx="20" cy="20" rx="17" ry="6.5" transform="rotate(-20 20 20)"/><circle cx="20" cy="20" r="6"/><circle cx="35" cy="13" r="1.8"/>'),
"花":("#f2b8cf",petals),
"パワーストーン":("#a6e2ea",'<path d="M20 3l9 9-3 23H14l-3-23z"/><path d="M11 12h18M20 3v32M14 35l6-23 6 23"/>'),
"星座":("#6f7ff0",'<path d="M5 31l9-12 8 4 8-15 5 9"/><circle cx="5" cy="31" r="1.8"/><circle cx="14" cy="19" r="1.8"/><circle cx="22" cy="23" r="1.8"/><circle cx="30" cy="8" r="1.8"/><circle cx="35" cy="17" r="1.8"/>'),
"数字":("#d2a8de",'<circle cx="20" cy="20" r="16"/><path d="M20 4L33.9 28H6.1z"/><path d="M20 36L6.1 12h27.8z"/><circle cx="20" cy="20" r="5"/>'),
}
cat=[]
for k,(c,b) in M.items():
    cat.append(f'#subtabs .crow button[data-c="{k}"],.sbody .scat button[data-c="{k}"]{{--mc:{c};--mot:{svg(b,c)}}}')
CSS='''
/* ===== 2026-12 分類タブ・検索画面の改修（このブロックより下に追記） ===== */
/* 大分類：明朝・細い装飾線 */
.tabbar{background:linear-gradient(180deg,rgba(12,9,6,.94),rgba(8,6,4,.9));border-bottom:0;box-shadow:0 1px 0 rgba(201,162,74,.32),0 4px 0 -3px rgba(201,162,74,.12)}
.tabbar .tabs{display:flex;flex-wrap:wrap;gap:0;position:relative}
.tabbar .tabs button{flex:none;position:relative;background:none;border:0;border-radius:0;box-shadow:none;min-height:54px;padding:0 20px;gap:9px;font:600 16px "Shippori Mincho B1",serif;letter-spacing:.18em;color:var(--mut);transition:color .4s}
.tabbar .tabs button+button::before{content:"";position:absolute;left:0;top:32%;bottom:32%;width:1px;background:linear-gradient(transparent,rgba(201,162,74,.4),transparent)}
.tabbar .tabs button i{width:28px;height:28px;font:600 14px/1 "Shippori Mincho B1",serif;background:transparent;color:color-mix(in srgb,var(--c) 70%,#efe6d2);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 70%,transparent),inset 0 0 0 3px #0b0907,inset 0 0 0 3.6px color-mix(in srgb,var(--c) 30%,transparent);transform:none}
.tabbar .tabs button small{background:none;padding:0;font:500 11px "Noto Sans JP",sans-serif;letter-spacing:.04em;color:color-mix(in srgb,var(--mut) 80%,transparent)}
.tabbar .tabs button:hover{color:var(--ink);transform:none;background:none}
.tabbar .tabs button:hover i{transform:none}
.tabbar .tabs button[aria-selected=true]{background:none;color:var(--gold2);box-shadow:none}
.tabbar .tabs button[aria-selected=true]::after{content:"";position:absolute;left:14px;right:14px;bottom:7px;height:1px;background:linear-gradient(90deg,transparent,var(--gold2) 30%,var(--gold2) 70%,transparent)}
.tabbar .tabs button[aria-selected=true] i{background:radial-gradient(circle,color-mix(in srgb,var(--c) 55%,#0b0907),#0b0907 80%);color:#fff8e4;box-shadow:inset 0 0 0 1px var(--gold2),inset 0 0 0 3px #0b0907,inset 0 0 0 3.6px color-mix(in srgb,var(--c) 70%,transparent),0 0 12px color-mix(in srgb,var(--c) 45%,transparent)}
.tabbar .tabs button[aria-selected=true] small{background:none;color:var(--gold)}
/* 中分類：カテゴリ固有の配色・文様 */
#subtabs .crow,#subtabs .srow{position:relative}
#subtabs .crow{gap:8px}
#subtabs .crow button{--mc:#c9a24a;--mot:none;position:relative;display:inline-flex;align-items:center;min-height:44px;padding:0 16px 0 40px;border:1px solid color-mix(in srgb,var(--mc) 32%,transparent);border-radius:2px;background:linear-gradient(180deg,color-mix(in srgb,var(--mc) 9%,#0d0a07),#0b0907);color:color-mix(in srgb,var(--mc) 45%,#d9cfbb);font:600 14.5px "Shippori Mincho B1",serif;letter-spacing:.12em;box-shadow:inset 0 0 0 3px #0b0907,inset 0 0 0 3.6px color-mix(in srgb,var(--mc) 12%,transparent);transition:border-color .35s,background .35s,color .35s,box-shadow .35s}
#subtabs .crow button::before{content:"";position:absolute;left:12px;top:50%;width:20px;height:20px;margin-top:-10px;background:var(--mot) center/contain no-repeat;opacity:.5;transition:opacity .35s}
#subtabs .crow button small{margin-left:8px;font:500 11px "Noto Sans JP",sans-serif;letter-spacing:.02em;color:inherit;opacity:.6}
#subtabs .crow button:hover{border-color:color-mix(in srgb,var(--mc) 60%,transparent);color:color-mix(in srgb,var(--mc) 30%,#f3ece2)}
#subtabs .crow button:hover::before{opacity:.8}
#subtabs .crow button[aria-pressed=true]{border-color:var(--mc);color:#fff8ea;background:linear-gradient(180deg,color-mix(in srgb,var(--mc) 26%,#0b0907),color-mix(in srgb,var(--mc) 7%,#0b0907));box-shadow:inset 0 0 0 3px #0b0907,inset 0 0 0 3.6px color-mix(in srgb,var(--mc) 50%,transparent),0 0 18px color-mix(in srgb,var(--mc) 28%,transparent)}
#subtabs .crow button[aria-pressed=true]::before{opacity:1}
#subtabs .crow button[aria-pressed=true] small{opacity:.85}
/* 小分類：上品な文字と細い下線 */
#subtabs .srow{margin-top:14px;padding-top:12px;border-top:0;gap:2px 24px;background:linear-gradient(90deg,rgba(201,162,74,.35),rgba(201,162,74,.08) 70%,transparent) top/100% 1px no-repeat}
#subtabs .srow button{min-height:40px;padding:0 2px;border:0;border-bottom:1px solid transparent;border-radius:0;background:none;box-shadow:none;color:var(--mut);font:500 14px "Shippori Mincho B1",serif;letter-spacing:.08em;transition:color .3s,border-color .3s}
#subtabs .srow button small{margin-left:5px;font:400 10.5px "Noto Sans JP",sans-serif;opacity:.65;color:inherit}
#subtabs .srow button:hover{color:var(--ink);border-bottom-color:rgba(201,162,74,.35)}
#subtabs .srow button[aria-pressed=true]{color:var(--gold2);border-bottom-color:var(--gold2);box-shadow:none;background:none}
/* 検索画面 */
.sbox{background:radial-gradient(120% 50% at 50% 0%,rgba(201,162,74,.07),transparent 60%),#0e0b08;border:1px solid rgba(201,162,74,.45);border-radius:2px;box-shadow:inset 0 0 0 5px #0e0b08,inset 0 0 0 6px rgba(201,162,74,.2),0 30px 80px rgba(0,0,0,.75)}
.sbox header{background:none;border-bottom:0;padding:20px 22px 12px;position:relative}
.sbox header::after{content:"";position:absolute;left:22px;right:22px;bottom:0;height:1px;background:linear-gradient(90deg,transparent,rgba(201,162,74,.55),transparent)}
.sbox header h2{font:600 20px "Shippori Mincho B1",serif;letter-spacing:.2em;color:var(--gold2)}
.sbox header .sic{width:22px;height:22px;stroke-width:1.6;color:var(--gold)}
.sbox .sx{color:var(--mut);font-weight:300}
.sbox .sx:hover{color:var(--gold2)}
.sbody{padding:2px 26px 22px}
.sbody h3{font:600 15px "Shippori Mincho B1",serif;letter-spacing:.24em;color:var(--gold2);margin:26px 0 12px}
.sbody h3::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(201,162,74,.4),transparent)}
.sbody .dia{width:7px;height:7px}
.sbody #sq{width:100%;min-height:50px;padding:0 16px 0 44px;border:1px solid rgba(201,162,74,.38);border-radius:2px;background:#0b0907 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23c9a24a' stroke-width='1.6' stroke-linecap='round'%3E%3Ccircle cx='10.5' cy='10.5' r='6.5'/%3E%3Cpath d='M15.5 15.5L21 21'/%3E%3C/svg%3E") 15px 50%/18px no-repeat;box-shadow:inset 0 0 0 3px #0b0907,inset 0 0 0 4px rgba(201,162,74,.12);color:var(--ink);font:500 16px "Shippori Mincho B1",serif;letter-spacing:.06em;-webkit-appearance:none;appearance:none}
.sbody #sq::placeholder{color:rgba(168,154,128,.7)}
.sbody #sq:focus{outline:none;border-color:var(--gold2);box-shadow:inset 0 0 0 3px #0b0907,inset 0 0 0 4px rgba(241,213,142,.25),0 0 14px rgba(201,162,74,.18)}
.sbody .scat{gap:8px}
.sbody .scat button{--mc:#c9a24a;--mot:none;position:relative;min-height:40px;padding:0 13px 0 31px;border:1px solid color-mix(in srgb,var(--mc) 32%,transparent);border-radius:2px;background:color-mix(in srgb,var(--mc) 7%,#0e0b08);color:color-mix(in srgb,var(--mc) 45%,#d9cfbb);font:600 13.5px "Shippori Mincho B1",serif;letter-spacing:.08em}
.sbody .scat button::before{content:"";position:absolute;left:9px;top:50%;width:16px;height:16px;margin-top:-8px;background:var(--mot) center/contain no-repeat;opacity:.55}
.sbody .scat button:hover{border-color:color-mix(in srgb,var(--mc) 60%,transparent)}
.sbody .scat button[aria-pressed=true]{border-color:var(--mc);background:linear-gradient(180deg,color-mix(in srgb,var(--mc) 28%,#0e0b08),color-mix(in srgb,var(--mc) 9%,#0e0b08));color:#fff8ea;font-weight:700;box-shadow:0 0 14px color-mix(in srgb,var(--mc) 32%,transparent)}
.sbody .scat button[aria-pressed=true]::before{opacity:1}
/* 属性：円形の紋章 */
.sbody .sgrid.attr{gap:18px 10px;padding:6px 0 2px}
.sbody .sgrid.attr .st i{max-width:58px;border-radius:50%;position:relative;background:radial-gradient(circle at 50% 42%,color-mix(in srgb,var(--ec) 26%,#0e0b08),#0b0907 72%);color:color-mix(in srgb,var(--ec) 55%,#fff);font:600 21px "Shippori Mincho B1",serif;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ec) 75%,transparent),inset 0 0 0 4px #0b0907,inset 0 0 0 5px color-mix(in srgb,var(--ec) 40%,transparent);text-shadow:0 0 10px color-mix(in srgb,var(--ec) 60%,transparent);transition:box-shadow .35s,background .35s}
.sbody .sgrid.attr .st i::before{content:"";position:absolute;inset:-5px;border-radius:50%;border:1px dashed color-mix(in srgb,var(--ec) 38%,transparent)}
.sbody .sgrid.attr .st:hover i{box-shadow:inset 0 0 0 1px var(--ec),inset 0 0 0 4px #0b0907,inset 0 0 0 5px color-mix(in srgb,var(--ec) 60%,transparent),0 0 14px color-mix(in srgb,var(--ec) 30%,transparent)}
.sbody .sgrid.attr .st.on i{background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--ec) 70%,#fff 12%),color-mix(in srgb,var(--ec) 40%,#0b0907) 78%);color:#fff;box-shadow:inset 0 0 0 1px rgba(255,248,234,.7),inset 0 0 0 4px rgba(0,0,0,.25),0 0 0 2px #0e0b08,0 0 0 3px var(--gold2),0 0 22px color-mix(in srgb,var(--ec) 55%,transparent);transform:none}
.sbody .sgrid.attr .st.on i::before{border-style:solid;border-color:color-mix(in srgb,var(--gold2) 50%,transparent);inset:-7px}
/* テーマ：細枠と落ち着いた配色 */
.sbody .sgrid:not(.attr){gap:16px 8px}
.sbody .sgrid:not(.attr) .st i{max-width:54px;border-radius:2px;background:color-mix(in srgb,var(--ec) 11%,#0e0b08);border:1px solid color-mix(in srgb,var(--ec) 42%,transparent);color:color-mix(in srgb,var(--ec) 40%,#f3ece2);font:600 21px "Shippori Mincho B1",serif;box-shadow:inset 0 0 0 3px #0e0b08,inset 0 0 0 4px color-mix(in srgb,var(--ec) 16%,transparent);transition:background .3s,border-color .3s,box-shadow .3s}
.sbody .sgrid:not(.attr) .st:hover i{border-color:color-mix(in srgb,var(--ec) 70%,transparent)}
.sbody .sgrid:not(.attr) .st.on i{background:color-mix(in srgb,var(--ec) 30%,#0e0b08);border-color:var(--gold2);color:#fff8ea;box-shadow:inset 0 0 0 3px #0e0b08,inset 0 0 0 4px color-mix(in srgb,var(--ec) 60%,transparent),0 0 14px color-mix(in srgb,var(--ec) 32%,transparent);transform:none}
.sbody .st span{color:var(--mut);font:500 11.5px "Noto Sans JP",sans-serif}
.sbody .st.on span{color:var(--gold2)}
.sbody .st.on::after{top:-6px;right:calc(50% - 33px);width:16px;height:16px;border:1px solid var(--gold2);background:#0e0b08;color:var(--gold2);font:700 10px/14px sans-serif}
.sbody .sgrid.attr .st.on::after{top:-8px;right:calc(50% - 36px)}
.sbody .shint{color:var(--mut);font-size:12px;line-height:1.7;margin-top:20px;padding-top:12px;border-top:1px solid rgba(201,162,74,.14)}
/* 検索ボタン：金の細枠 */
.sbox footer{background:linear-gradient(180deg,#0e0b08,#120e09);border-top:0;position:relative;padding-top:18px}
.sbox footer::before{content:"";position:absolute;left:22px;right:22px;top:0;height:1px;background:linear-gradient(90deg,transparent,rgba(201,162,74,.5),transparent)}
.sbox .sgo{min-height:54px;border:1px solid rgba(241,213,142,.8);border-radius:2px;background:linear-gradient(180deg,rgba(201,162,74,.1),rgba(201,162,74,.02));color:var(--gold2);font:600 17px "Shippori Mincho B1",serif;letter-spacing:.32em;box-shadow:inset 0 0 0 3px #0e0b08,inset 0 0 0 4px rgba(201,162,74,.35),0 0 18px rgba(201,162,74,.1);text-shadow:0 0 12px rgba(241,213,142,.25);transition:background .3s,box-shadow .3s}
.sbox .sgo:hover{background:linear-gradient(180deg,rgba(201,162,74,.2),rgba(201,162,74,.05));box-shadow:inset 0 0 0 3px #0e0b08,inset 0 0 0 4px rgba(241,213,142,.55),0 0 24px rgba(201,162,74,.22)}
.sbox .sgo:active{transform:translateY(1px);box-shadow:inset 0 0 0 3px #0e0b08,inset 0 0 0 4px rgba(241,213,142,.55)}
.sbox .sgo svg{width:20px;height:20px;stroke-width:1.6}
.sbox .sreset{min-height:44px;border:0;border-radius:0;color:var(--mut);font:500 13px "Shippori Mincho B1",serif;letter-spacing:.16em;text-decoration:underline;text-decoration-color:rgba(201,162,74,.35);text-underline-offset:5px}
.sbox .sreset:hover{color:var(--ink)}
/* スマートフォン：はみ出し防止と横スクロール */
@media(max-width:600px){
 .tabbar{padding:0}
 .tabbar .wrap{padding:0}
 .tabbar .tabs{display:flex;flex-wrap:nowrap;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;padding:0 6px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 14px,#000 calc(100% - 22px),transparent);mask-image:linear-gradient(90deg,transparent,#000 14px,#000 calc(100% - 22px),transparent)}
 .tabbar .tabs button{flex:none;flex-direction:row;gap:7px;min-height:50px;padding:0 13px;font-size:14px;letter-spacing:.1em;border-radius:0;scroll-snap-align:start}
 .tabbar .tabs button i{width:26px;height:26px;font-size:13px}
 .tabbar .tabs button small{font-size:10px;padding:0}
 .tabbar .tabs .ln{display:inline}.tabbar .tabs .sn{display:none}
 #subtabs .crow,#subtabs .srow{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x proximity;margin-inline:-20px;padding-inline:20px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 16px,#000 calc(100% - 24px),transparent);mask-image:linear-gradient(90deg,transparent,#000 16px,#000 calc(100% - 24px),transparent)}
 #subtabs .crow::-webkit-scrollbar,#subtabs .srow::-webkit-scrollbar,.tabbar .tabs::-webkit-scrollbar{display:none}
 #subtabs .crow button,#subtabs .srow button{flex:none;scroll-snap-align:start;white-space:nowrap}
 #subtabs .crow{padding-block:2px 6px}
 #subtabs .crow button{min-height:44px;padding:0 14px 0 36px;font-size:14px;letter-spacing:.08em}
 #subtabs .crow button::before{left:11px;width:18px;height:18px;margin-top:-9px}
 #subtabs .srow{gap:0 20px;background-position:20px 0;background-size:calc(100% - 40px) 1px}
 #subtabs .srow button{min-height:44px;font-size:14px}
 .sbox header{padding:16px 16px 10px}
 .sbox header h2{font-size:17px;letter-spacing:.14em}
 .sbody{padding:2px 16px 18px}
 .sbody h3{font-size:14px;margin:22px 0 10px}
 .sbody .scat button{min-height:42px}
 .sbody .sgrid.attr{grid-template-columns:repeat(6,minmax(0,1fr));gap:16px 6px}
 .sbody .sgrid.attr .st i{font-size:18px}
 .sbody .sgrid:not(.attr) .st i{font-size:19px}
 .sbody .st.on::after{right:calc(50% - 28px)}
}
'''+"\n".join(cat)+'\n'
i=s.rfind('</style>');s=s[:i]+CSS+s[i:]
# 横スクロール時、選択中のタブを見える位置へ
rep('$("subtabs").hidden=false;typeof paintTop==="function"&&paintTop();};',
    '$("subtabs").hidden=false;typeof paintTop==="function"&&paintTop();keepSel();};\nconst keepSel=()=>{for(const r of document.querySelectorAll("#tabs,#subtabs .crow,#subtabs .srow")){const b=r.querySelector("[aria-selected=true],[aria-pressed=true]");if(b&&r.scrollWidth>r.clientWidth+2){const x=b.getBoundingClientRect(),y=r.getBoundingClientRect();r.scrollLeft+=x.left-y.left-(y.width-x.width)/2}}};')
open(p,'w').write(s);print('ok')
