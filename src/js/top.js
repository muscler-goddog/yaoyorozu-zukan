/* ---------- top page ---------- */
/* 悩みは一覧と検索ダイアログで同じ開閉部品を使用する。 */
const needPicker=(prefix,selected)=>{
 if(prefix==="top")return moodPicker(selected);
 const groups=[["光（陽）","エネルギーを求める",NAYAMI.slice(0,12)],["影（陰）","感情と向き合う",NAYAMI.slice(12)]];
 return '<div class="need-picker"><div class="need-switch">'+groups.map(([title,desc,items],i)=>
  `<button type="button" aria-expanded="${items.some(t=>t.name===selected)}" aria-controls="${prefix}-needs-${i}" data-need="${i}"><strong>${title}</strong><span>${desc}</span></button>`).join("")+'</div>'+
 groups.map(([title,,items],i)=>`<div id="${prefix}-needs-${i}" class="${prefix==="top"?"nyb":"snyg"}" role="group" aria-label="${title}" ${items.some(t=>t.name===selected)?"":"hidden"}>${items.map(t=>`<button type="button" data-ny="${esc(t.name)}" aria-pressed="${t.name===selected}" style="--nc:${t.col}">${esc(t.name)}</button>`).join("")}</div>`).join("")+'</div>';
};
const toggleNeed=ev=>{
 const b=ev.target.closest("button[data-need]");
 if(!b)return false;
 const expand=b.getAttribute("aria-expanded")!=="true";
 for(const item of b.closest(".need-switch").children){
  const open=item===b&&expand;
  item.setAttribute("aria-expanded",String(open));
  $(item.getAttribute("aria-controls")).hidden=!open;
 }
 return true;
};
const kd=e=>e.kind==="世界の神話"?"神":e.kind;
const has=(e,t)=>e.tags.some(x=>x.includes(t));
const cls=(e,t)=>!!e.facts[0]&&e.facts[0][1].includes(t);
const shinto=e=>e.facts[0]&&e.facts[0][1].includes("神道");
const splitOther=(eligible,groups)=>{
 const byName=new Map(Object.entries(groups).flatMap(([group,names])=>names.map(name=>[name,group])));
 return [...Object.keys(groups),"そのほか"].map(group=>[group,e=>eligible(e)&&(byName.get(e.name)||"そのほか")===group]);
};
const extraKinds={"感情":["感情"],"時間・運命":["存在の流れ"],"心・意識":["意識の働き"],"人生・価値":["価値・原理"],"思想・智慧":["東洋哲学","西洋哲学","深層心理・象徴"],"哲学者":["古代ギリシャ・西洋","近代・現代西洋","東洋思想","神秘思想・錬金術"],"文字":["梵字（種子）","神代文字","ヘブライ文字","オガム文字"],"ルーン文字":["フレイのアエッティル","ヘイムダルのアエッティル","テュールのアエッティル"]};
const MSUB=e=>{const t=e.tags;return ["ryokaimandara","kongokai","taizokai","taizokyusonmandara","nihonmikkyomandara"].includes(e.id)?"両界曼荼羅":t.includes("四種曼荼羅")||e.id==="rittaimandara"?"四種曼荼羅":t.includes("別尊曼荼羅")||["hoshimandara","shakamandara","kokuzomandara"].includes(e.id)?"別尊曼荼羅":t.includes("浄土曼荼羅")||e.id==="amidamandara"?"浄土曼荼羅":t.includes("垂迹曼荼羅")?"垂迹曼荼羅":t.includes("チベット仏教")?"チベット仏教":"そのほか"};
const TABS=[
 ["すべて",e=>true,[]],
 ["神",e=>e.kind==="神"||e.kind==="世界の神話",[["日本神話",e=>e.kind==="神"&&(shinto(e)||cls(e,"神仏習合")||e.id==="ebisu")],["ギリシャ神話",e=>e.tags.includes("ギリシャ神話")],["北欧神話",e=>e.tags.includes("北欧神話")],["エジプト神話",e=>e.tags.includes("エジプト神話")],["ケルト神話",e=>e.tags.includes("ケルト神話")],["インド神話",e=>cls(e,"ヒンドゥー")||e.tags.includes("インド神話")],["メソポタミア神話",e=>e.tags.includes("メソポタミア神話")],["中国神話",e=>e.tags.includes("中国神話")||["fukurokuju","jurojin"].includes(e.id)],["朝鮮・チベット",e=>e.tags.includes("朝鮮神話")||e.tags.includes("チベット")],["中央アジア・シベリア",e=>e.tags.includes("中央アジア・シベリア神話")],["アイヌ",e=>e.tags.includes("アイヌ神話")],["東南アジア",e=>e.tags.includes("東南アジア神話")],["オセアニア",e=>e.tags.some(t=>/ハワイ|ポリネシア|マオリ|アボリジニ|メラネシア/.test(t))],["南北アメリカ",e=>(e.tags.includes("中南米・太平洋")&&!e.tags.some(t=>/ハワイ|ポリネシア|マオリ|アボリジニ|メラネシア/.test(t)))||e.tags.includes("北米先住民")||e.tags.includes("イヌイット神話")],["アフリカ",e=>e.tags.includes("アフリカ神話")],["中東・西アジア",e=>["ペルシャ神話","カナン神話","ヒッタイト神話","フェニキア神話","アルメニア神話","アラビア神話"].some(t=>e.tags.includes(t))],["ヨーロッパ各地",e=>["スラヴ神話","バルト神話","フィンランド神話","ローマ神話","エトルリア神話"].some(t=>e.tags.includes(t))],["人神",e=>e.tags.includes("人神")]]],
 ["仏",e=>e.kind==="仏"&&!isMandala(e),[["如来",e=>cls(e,"如来")],["菩薩",e=>cls(e,"菩薩")],["明王",e=>cls(e,"明王")],["天部",e=>cls(e,"天部")],["羅漢",e=>cls(e,"羅漢")||cls(e,"仏弟子")],["祖師・高僧",e=>cls(e,"祖師")],["お経",e=>cls(e,"お経")]]],
 ["天使",e=>kd(e)==="天使",[["聖書の三大天使",e=>["michael","gabriel","raphael"].includes(e.id)],["エノク書",e=>has(e,"エノク書")],["天使の九階級",e=>has(e,"天使の九階級")],...splitOther(e=>!["michael","gabriel","raphael"].includes(e.id)&&!has(e,"エノク書")&&!has(e,"天使の九階級"),{"大天使・七大天使":["メタトロン","サンダルフォン","ジョフィエル","チャミュエル","ザドキエル","ハニエル","ラジエル","アリエル","バラキエル","イェフディエル","ザフキエル（ツァフキエル）"],"イスラムの天使":["アズラエル","イスラーフィール","マーリク","ハールートとマールート","ムンカルとナキール"],"カバラの72天使":["ヴェフヤー","イェリエル","シタエル","エレミヤー","マハシア","レラエル","アカイヤー","カヘテル","ハジエル","アラディア","ラウヴィヤー","ハハイヤー","イェザレル","メバヘル","ハリエル","ハカミヤー","ラヴィヤー","カリエル","レウヴィヤー","パハリヤー","ネラカエル","イェイアイエル","メラヘル","ハフイヤー","ニターイヤー","ハーイヤー","イェラテル","セエヒヤー","レイイエル","オマエル","レカベル","ヴァサリアー","イェフヤー","レハヒヤー","カヴァキヤー","メナデル","アニエル","ハアミヤー","レハエル","イェイアゼル","ハハヘル","ミカエル（72の守護天使）","ヴェウリアー","イェラヒヤー","セアリヤー","アリエル（72の守護天使）","アサリアー","ミハエル","ヴェフエル","ダニエル（72の守護天使）","ハハシヤー","イマミヤー","ナナエル","ニタエル","メバヒヤー","ポイエル","ネマミヤー","イェイアレル","ハラヘル","ミツラエル","ウマベル","イアハヘル","アナウエル","メヒエル","ダマビヤー","マナケル","エイアエル","ハブイヤー","ロシェル","ジャバミヤー","ハイアイエル","ムミヤー"]})]],
 ["悪魔",e=>kd(e)==="悪魔",[["ソロモン72柱",e=>has(e,"ソロモン72柱")],["キリスト教悪魔",e=>e.tags.includes("キリスト教")],["グリモワール系",e=>e.tags.includes("グリモワール")],["堕天使",e=>e.tags.includes("堕天使")],["世界の悪魔",e=>e.tags.includes("世界の悪魔")]]],
 ["宇宙的存在",e=>kd(e)==="宇宙的存在",[["星の存在",e=>has(e,"宇宙的存在（スピリチュアル）")],["UFO・伝説",e=>!has(e,"宇宙的存在（スピリチュアル）")]]],
 ["妖怪",e=>e.kind==="妖怪",[["日本妖怪",e=>!["西洋の妖精","中国妖怪","世界の妖怪","都市伝説","精霊"].some(t=>e.tags.includes(t))],["中国妖怪",e=>e.tags.includes("中国妖怪")],["世界の妖怪",e=>e.tags.includes("世界の妖怪")],["欧州妖精",e=>e.tags.includes("西洋の妖精")&&!e.tags.includes("精霊")],["都市伝説",e=>e.tags.includes("都市伝説")],["精霊",e=>e.tags.includes("精霊")]]],
 ["神獣・霊獣",e=>e.kind==="神獣・霊獣",[["四神",e=>e.tags.includes("四神")],["東洋",e=>e.tags.includes("東洋")&&!e.tags.includes("四神")],["西洋",e=>e.tags.includes("西洋")]]],
 ["神使",e=>e.kind==="神使",[["獣",e=>e.tags.includes("獣")],["鳥",e=>e.tags.includes("鳥")],["水辺・その他",e=>e.tags.includes("水辺・その他")]]],
 ["花",e=>e.kind==="花",[["日本の花",e=>e.tags.includes("日本の花")],["仏教の花",e=>e.tags.includes("仏教の花")],["世界の花",e=>e.tags.includes("世界の花")]]],
 ["パワーストーン",e=>e.kind==="パワーストーン",[["誕生石",e=>e.tags.some(t=>t.endsWith("月の誕生石"))],...splitOther(e=>!e.tags.some(t=>t.endsWith("月の誕生石")),{"水晶・クォーツ・瑪瑙系":["水晶","ローズクォーツ","タイガーアイ","カーネリアン","オニキス","ルチルクォーツ","アベンチュリン","ブラッドストーン","天眼石","ブルーレースアゲート","モスアゲート","ジャスパー","スモーキークォーツ","アメトリン","モリオン","スーパーセブン"],"隕石・天然ガラス系":["黒曜石","モルダバイト","ギベオン","リビアングラス"],"鉱物・宝石系":["ラブラドライト","マラカイト","インカローズ","フローライト","アイオライト","セレナイト","アズライト","クリソコラ","ラリマー","スギライト","チャロアイト","ヘマタイト","パイライト","アマゾナイト","アパタイト","カイヤナイト","プレナイト","ソーダライト","タンザナイト","スピネル","ジルコン","ロードナイト","レピドライト","アポフィライト","シュンガイト","ユナカイト","ルビーインゾイサイト","アレキサンドライト","クンツァイト","モルガナイト","サンストーン","アラゴナイト","サーペンティン","エンジェライト","セレスタイト","ハウライト","ネフライト（軟玉）","パパラチアサファイア"],"有機・化石系":["琥珀","アンモライト","マザーオブパール","ジェット（黒玉）"],"伝説の宝石・護符石":["コ・イ・ヌール","ホープダイヤモンド","黒太子のルビー","トードストーン（蟇石）","鷲石（アエティテス）"]})]],
 ["惑星",e=>e.kind==="惑星",[["太陽系",e=>!e.tags.includes("恒星")],["星",e=>e.tags.includes("恒星")]]],
 ["星座",e=>e.kind==="星座",[["火",e=>e.tags.includes("火のサイン")],["地",e=>e.tags.includes("地のサイン")],["風",e=>e.tags.includes("風のサイン")],["水",e=>e.tags.includes("水のサイン")],["88星座",e=>e.tags.includes("88星座")]]],
 ["数字",e=>e.kind==="数字",[["一けたの数",e=>/^n[0-9]$/.test(e.id)],["縁起の良い数",e=>["n1","n3","n5","n7","n8"].includes(e.id)],["忌み数",e=>["n4","n9","n13","n666"].includes(e.id)],["宗教・スピリチュアル",e=>["n108","n666","angelnum","n11","n12","n22","n33"].includes(e.id)]]],
 ["音・周波数",e=>e.kind==="音・周波数",[["音",e=>e.tags.includes("音")],["周波数",e=>e.tags.includes("周波数")]]],
 ["チャクラ",e=>e.kind==="チャクラ",[]],
 ["気・オーラ",e=>e.kind==="気・オーラ",[]],
 ["図形",e=>e.kind==="図形",[["神聖幾何学",e=>e.tags.includes("神聖幾何学")],["聖なるしるし",e=>e.tags.includes("聖なるしるし")]]],
 ["神具・法具",e=>e.kind==="神具・法具",[["神道の神具",e=>e.tags.includes("神具")],["仏教の法具",e=>e.tags.includes("法具")]]],
 ...IKAI.map(k=>[k,e=>e.kind===k,["日本・アイヌ","仏教・インド","北欧","ギリシャ・ローマ","中国","ケルト","一神教","エジプト・メソポタミア","中南米"].filter(n=>E.some(x=>x.kind===k&&x.tags.includes(n))).map(n=>[n,e=>e.tags.includes(n)])]),
 ["曼荼羅",isMandala,[["両界曼荼羅",e=>MSUB(e)==="両界曼荼羅"],["四種曼荼羅",e=>MSUB(e)==="四種曼荼羅"],["別尊曼荼羅",e=>MSUB(e)==="別尊曼荼羅"],["浄土曼荼羅",e=>MSUB(e)==="浄土曼荼羅"],["垂迹曼荼羅",e=>MSUB(e)==="垂迹曼荼羅"],["チベット仏教",e=>MSUB(e)==="チベット仏教"],["そのほか",e=>MSUB(e)==="そのほか"]]],
 ["縁起物",e=>e.kind==="縁起物",[["日本の縁起物",e=>e.tags.includes("日本の縁起物")],["世界のお守り",e=>e.tags.includes("世界のお守り")]]],
 ...Object.entries(extraKinds).map(([k,subs])=>[k,e=>kd(e)===k,subs.map(n=>[n,e=>e.tags.includes(n)||e.sub===n])]),
 ...FORTUNE_SOURCES.map(src=>[src.cat,e=>!!e.fortune&&e.fortune.src===src,src.subs.map(n=>[n,e=>!!e.fortune&&e.fortune.src===src&&e.fsub===n])])
];
const ENI={"開運":["開","#e0a020"],"願いごと":["願","#c98a1a"],"守り本尊":["尊","#a8762a"],"厄除け":["守","#5a5a6a"],"勝運":["勝","#d23a1c"],"商売繁盛":["商","#c99a00"],"学業":["学","#2f6fd6"],"縁結び":["縁","#d6489a"],"健康":["健","#3f9b3a"],"心の安らぎ":["安","#3f9b8a"],"未来":["未","#8e3fa8"]};
const GOOD=["開運","願いごと","守り本尊","厄除け","勝運","商売繁盛","学業","縁結び","健康","心の安らぎ","未来"];
let tab="すべて",sub="",good="",q="",gs=[],gn="";
let ga=[];const gmatch=e=>(!gs.length||gs.every(g=>e.en.includes(g)||e.sh.includes(g)))&&(!ga.length||ga.some(a=>e.at.includes(a)))&&(!gn||nyOf(e).includes(gn));
/* 今の状態・お悩みを選んでいるときは、分類ごとの件数もそのタグに当てはまるものだけで数える */
const nyPool=()=>gn?allEntries().filter(e=>nyOf(e).includes(gn)):allEntries();const setA=a=>{ga=a;good=[...ga,...gs].join("・")};const setG=a=>{gs=a;good=[...ga,...gs].join("・")};
let grp="すべて";
try{const v=JSON.parse(localStorage.getItem("kz-tab")||"null");if(v)v.t=displayKind(v.t);if(v&&TABS.some(t=>t[0]===v.t)){tab=v.t;sub=v.s||"";grp=v.g&&GROUPS.some(g=>g[0]===v.g)?v.g:"すべて"}}catch(_){}
const save=()=>{try{localStorage.setItem("kz-tab",JSON.stringify({t:tab,s:sub,g:grp}))}catch(_){}};
const CBG=new Set([]);
const cbg=e=>{if(!CBG.has(e.id)||!SC[e.id])return"";const sv=seed;seed=11;const g=SC[e.id]();seed=sv;return `<svg class="cbg" viewBox="560 40 520 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`};
const vlen=t=>[...t].reduce((a,c)=>a+(/[ -~｡-ﾟ]/.test(c)?.55:1),0);
const fitName=(t,max=9)=>{t=t.replace(/（.+?）/,"");const n=vlen(t);if(n<=max)return `<span class="fit" style="--n:${Math.max(n,4).toFixed(2)}">${esc(t)}</span>`;
 const ch=[...t];let best=-1,bd=1e9;const kind=c=>/[ァ-ヿ]/.test(c)?"k":/[ぁ-ゟ]/.test(c)?"h":/[一-龯々]/.test(c)?"j":"o";
 for(let i=1;i<ch.length;i++){const a=ch[i-1],b=ch[i];let ok=/[・／ 　＝=]/.test(a)||b==="（";let w=ok?0:(kind(a)!==kind(b)&&kind(a)!=="o"&&kind(b)!=="o"?3:99);if(w>=99)continue;const d=Math.abs(vlen(ch.slice(0,i).join(""))-n/2)+w;if(d<bd){bd=d;best=i}}
 if(best<0)best=Math.ceil(ch.length/2);
 const l1=ch.slice(0,best).join("").replace(/[ 　]$/,""),l2=ch.slice(best).join("").replace(/^[ 　]/,"");
 return `<span class="fit two" style="--n:${Math.max(vlen(l1),vlen(l2),4).toFixed(2)}">${esc(l1)}<br>${esc(l2)}</span>`};
const cardDesign=(()=>{
const T={"文字":["#c9a66f","#221810","geometry"],"ルーン文字":["#91b7c5","#10202b","diamond"],"哲学者":["#93b8ad","#12211f","cloud"],"思想・智慧":["#95b9cb","#112331","geometry"],"感情":["#d89b9e","#321920","lotus"],"時間・運命":["#cba16c","#241d11","sun"],"人生・運命":["#b29ccf","#211832","diamond"],"人生・価値":["#d5b776","#231d10","sun"],"心・意識":["#af9ace","#1d1732","lotus"],"すべて":["#d4b77e","#211910","diamond"],"神":["#dabc7d","#211910","sun"],"仏":["#d7b36a","#41212c","lotus"],"神獣・霊獣":["#89c1a7","#10251f","cloud"],"神使":["#e0d3b3","#222222","gate"],"天使":["#c4d9ef","#192332","wing"],"悪魔":["#bd667a","#260c17","gothic"],"妖怪":["#aaa7c7","#171a28","moon"],"宇宙的存在":["#b1a0e7","#1b1731","galaxy"],"惑星":["#8baedb","#111d30","orbit"],"花":["#d5a9b7","#271922","flower"],"パワーストーン":["#b4a1d5","#22192c","gem"],"星座":["#a3b7eb","#151d32","star"],"数字":["#d4b687","#251e18","kazu"],"音・周波数":["#9fd2d4","#0f2224","orbit"],"チャクラ":["#d6a2c4","#2a1626","lotus"],"気・オーラ":["#a8d8c0","#0f2420","cloud"],"図形":["#c8b0ec","#1c1530","geometry"],"神具・法具":["#e0cc98","#221a10","gate"],"縁起物":["#eab0a0","#2a1414","flower"],"曼荼羅":["#d8b070","#241a0e","lotus"],"天界・神域":["#e8d28a","#262010","sun"],"浄土・仏国土":["#f0b8d0","#2a1420","lotus"],"冥界・死後世界":["#9a9ad0","#141428","moon"],"地獄・刑罰世界":["#e07a68","#2a1210","gothic"],"理想郷・楽園":["#98d8a8","#12261a","flower"],"魔境・精霊界":["#88c0b8","#102422","cloud"],"狭間・境界領域":["#c0b0e0","#1c1630","gate"],"宇宙・世界構造":["#90b0f0","#10183a","orbit"],"異界":["#b8a8e8","#1c1830","gate"],"神秘":["#c8b0ec","#1c1530","geometry"],"元素":["#a8c4ec","#101a2c","geometry"],"神・仏":["#e6ca8b","#211910","lotus"],"神獣・神使":["#89c5ac","#10251f","cloud"],"霊":["#bea2d8","#21172a","moon"],"宇宙":["#91b7e8","#111d30","orbit"],"自然":["#a8c88e","#1c2817","flower"],"エネルギー":["#9fd2d4","#0f2224","orbit"],"科学":["#a8c4ec","#101a2c","geometry"],"占い":["#d8acd9","#2b192d","geometry"]};const theme=k=>T[k]||T['すべて'];const style=k=>`--c:${theme(k)[0]};--b:${theme(k)[1]}`;
const cpaths={"sun": "M0 24V0H24 M3 10A7 7 0 0 0 10 3 M11.9 4.3L21.8 5.6 M11.3 6.4L16.0 8.2 M10.3 8.3L18.4 14.2 M8.8 9.9L12.0 13.7 M6.9 11.1L11.3 20.1 M4.9 11.8L5.9 16.7", "lotus": "M0 25V0H25 M3 3Q17 4 16 16Q4 17 3 3Z M3 3L12 12 M8 3Q20 2 22 10 M3 8Q2 20 10 22", "cloud": "M0 24V0H24 M4 11Q4 4 11 4Q16 4 16 9Q16 13 12 13Q9 13 9 10.5Q9 8.5 11 8.5 M16 9Q21 9 22 4 M4 11Q4 17 9 21", "gate": "M0 24V0H24 M4 4H21 M7 4V19 M4 9H17 M12 9V21", "wing": "M0 26V0H26 M3 3Q9 15 23 8 M3 3Q15 9 8 23 M6 6Q13 11 18 10 M6 6Q11 13 10 18", "gothic": "M0 25V0H25 M4 22V12Q4 4 12 4H22 M9 22V14Q9 9 14 9H22 M14.5 14.5L18.5 18.5 M18.5 14.5L14.5 18.5", "moon": "M0 24V0H24 M10.78 5.11A7 7 0 1 0 18.89 13.22A5.6 5.6 0 0 1 10.78 5.11Z M20 17.6L20.6 19.4L22.4 20L20.6 20.6L20 22.4L19.4 20.6L17.6 20L19.4 19.4Z", "galaxy": "M0 22V0H22 M3 13A10 10 0 0 0 13 3 M3 19A16 16 0 0 0 19 3 M9 5.6L9.85 8.15L12.4 9L9.85 9.85L9 12.4L8.15 9.85L5.6 9L8.15 8.15Z", "orbit": "M0 24V0H24 M3 13A10 10 0 0 0 13 3 M3 20A17 17 0 0 0 20 3 M13 11a2 2 0 1 0 0.01 0 M7.5 17.5a1.5 1.5 0 1 0 0.01 0", "flower": "M0 25V0H25 M11 11Q12.63 6.27 15.57 4.93L15.53 6.47L17.07 6.43Q15.73 9.37 11 11M11 11Q16.0 11.09 18.19 13.47L16.7 13.91L17.23 15.36Q14.01 14.99 11 11M11 11Q12.46 15.78 10.87 18.6L10.0 17.32L8.78 18.27Q8.13 15.1 11 11M11 11Q6.9 13.87 3.73 13.22L4.68 12.0L3.4 11.13Q6.22 9.54 11 11M11 11Q7.01 7.99 6.64 4.77L8.09 5.3L8.53 3.81Q10.91 6.0 11 11", "gem": "M0 25V0H25 M3 3L13 7L17 17L7 13Z M3 3L17 17 M13 7L7 13", "star": "M0 25V0H25 M11 5L12.5 9.5L17 11L12.5 12.5L11 17L9.5 12.5L5 11L9.5 9.5Z M20 2L20.5 3.5L22 4L20.5 4.5L20 6L19.5 4.5L18 4L19.5 3.5Z M4 18L4.5 19.5L6 20L4.5 20.5L4 22L3.5 20.5L2 20L3.5 19.5Z", "geometry": "M0 25V0H25 M3 18A15 15 0 0 0 18 3 M3 11A8 8 0 0 0 11 3 M13 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "diamond": "M0 24V0H24 M3 3L15 7L15 15L7 15Z M3 3L15 15", "kazu": "M0 24V0H24 M4 4H20 M4 8.5H15 M4 13H10 M4 4V20 M8.5 4V15 M13 4V10"};
function frame(k,plate=false){const motif=theme(k)[2], w=plate?400:120,h=plate?185:190,scale=plate?1.5:1;return `<svg class="frame" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true"><path d="M12 4H${w-12}L${w-4} 12V${h-12}L${w-12} ${h-4}H12L4 ${h-12}V12Z" stroke-width="${plate?1.5:.8}" vector-effect="non-scaling-stroke"/><path d="M15 8H${w-15}L${w-8} 15V${h-15}L${w-15} ${h-8}H15L8 ${h-15}V15Z" stroke-width=".5" opacity=".65" vector-effect="non-scaling-stroke"/>${[[9,9,0],[w-9,9,90],[w-9,h-9,180],[9,h-9,270]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${scale})" stroke-width=".8" opacity=".8"><path d="${cpaths[motif]||cpaths.diamond}"/></g>`).join('')}<path d="M${w/2-5} ${h-7}L${w/2} ${h-12}L${w/2+5} ${h-7}L${w/2} ${h-2}Z" fill="currentColor" opacity=".85"/></svg>`}
/* 一覧カードの紋章用：カテゴリ紋様（角飾りから外側のL字を除いたもの） */
const glyph=k=>(cpaths[theme(k)[2]]||cpaths.diamond).replace(/^M0 \d+V0H\d+ ?/,"");
return {theme,frame,glyph};
})();
const sevenBuddhaSeals={
  bibashi:{ink:"#ecc28c",wash:"#9a594e66",art:'<path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(64 128) rotate(31.51)"/><path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(86 113) rotate(31.51)"/><path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(108 98) rotate(31.51)"/><path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(130 83) rotate(31.51)"/><path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(152 68) rotate(31.51)"/><path d="M59 157 Q88 142 151 64" fill="none"/>'},
  shiki:{ink:"#ebe2ef",wash:"#75729a66",art:'<path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(0.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(45.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(90.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(135.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(180.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(225.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(270.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(315.00)"/><circle cx="110" cy="104" r="7" fill="currentColor" fill-opacity=".15"/>'},
  bishafu:{ink:"#d5df9c",wash:"#6d813f66",art:'<path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(-63.03)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(-63.03)"/><path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(-31.51)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(-31.51)"/><path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(0.00)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(0.00)"/><path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(31.51)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(31.51)"/><path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(63.03)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(63.03)"/><path d="M107 136 Q111 149 101 155" fill="none"/>'},
  kuruson:{ink:"#bbe1cb",wash:"#47796566",art:'<path d="M60 145 Q102 147 156 75" fill="none"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(72 140) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(72 140) rotate(78.50)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(87 128) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(87 128) rotate(78.50)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(102 116) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(102 116) rotate(78.50)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(117 104) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(117 104) rotate(78.50)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(132 92) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(132 92) rotate(78.50)"/>'},
  kunagon:{ink:"#f0b0a0",wash:"#a7465366",art:'<path d="M67 138 Q106 127 143 69 M111 111 Q129 113 153 107 M97 120 Q89 95 77 82" fill="none"/><circle cx="83" cy="106" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="83" cy="106" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="116" cy="131" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="116" cy="131" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="147" cy="117" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="147" cy="117" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="145" cy="85" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="145" cy="85" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="94" cy="83" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="94" cy="83" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="111" cy="97" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="111" cy="97" r="2" fill="currentColor" fill-opacity=".15"/>'},
  kashobutsu:{ink:"#dcc39f",wash:"#8d694b66",art:'<path d="M108 151 Q117 121 109 97 M61 99 Q109 78 160 99 M85 96 Q102 73 109 71 Q135 78 143 96 M72 102 V132 M91 94 V123 M139 94 V135 M152 98 V121 M109 146 Q89 148 80 155 M110 145 Q130 149 140 157" fill="none"/><circle cx="61" cy="94" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="80" cy="85" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="97" cy="78" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="121" cy="78" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="146" cy="86" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="160" cy="93" r="4" fill="currentColor" fill-opacity=".15"/>'},
  shaka:{ink:"#f7dda0",wash:"#92783c70",art:'<path d="M110 167 Q113 141 110 121 M110 143 C97 125 61 115 66 86 C70 66 95 64 110 86 C125 64 150 66 154 86 C159 115 123 125 110 143Z" fill="currentColor" fill-opacity=".15"/><path d="M110 82 V142 M110 112 L83 93 M110 123 L137 101" fill="none"/>'}
};
/* 如来のシンボル（既存データの持物・印・名の意味にもとづく）。大日如来は金剛界の種子 vaṃ（Noto Sans Siddham, SIL OFL 1.1 の字形） */
Object.assign(sevenBuddhaSeals,{
  amida:{ink:"#f2d79a",wash:"#9a7a3a66",art:"<circle cx=\"110\" cy=\"104\" r=\"24\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"14\"/><path d=\"M110 70L110 44M118.8 71.2L122.9 55.7M127 74.6L140 52M134 80L145.4 68.6M139.4 87L162 74M142.8 95.2L158.3 91.1M144 104L170 104M142.8 112.8L158.3 116.9M139.4 121L162 134M134 128L145.4 139.4M127 133.4L140 156M118.8 136.8L122.9 152.3M110 138L110 164M101.2 136.8L97.1 152.3M93 133.4L80 156M86 128L74.6 139.4M80.6 121L58 134M77.2 112.8L61.7 116.9M76 104L50 104M77.2 95.2L61.7 91.1M80.6 87L58 74M86 80L74.6 68.6M93 74.6L80 52M101.2 71.2L97.1 55.7\"/>"},
  yakushi:{ink:"#b9d4ef",wash:"#3f5f8a66",art:"<path d=\"M94 92Q76 104 82 126Q88 142 110 142Q132 142 138 126Q144 104 126 92Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M96 92H124V82H96Z\"/><path d=\"M93 82Q110 64 127 82\"/><circle cx=\"110\" cy=\"68\" r=\"4\"/><path d=\"M88 112Q110 120 132 112M86 124Q110 132 134 124\"/>"},
  ashuku:{ink:"#c6d8f0",wash:"#46608f66",art:"<circle cx=\"110\" cy=\"108\" r=\"40\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"108\" r=\"33\"/><path d=\"M90 96Q96 86 108 82M88 106Q90 100 93 96\"/><path d=\"M110 68V60\"/><circle cx=\"110\" cy=\"55\" r=\"5\"/><path d=\"M106 59Q98 66 96 76M114 59Q122 66 124 76\"/>"},
  hosho:{ink:"#f3d38a",wash:"#a07a2a66",art:"<path d=\"M110 56C104 72 80 84 80 108C80 128 95 138 110 138C125 138 140 128 140 108C140 84 116 72 110 56Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 70C106 84 94 94 94 110C94 120 101 126 110 126\"/><path d=\"M76.3 79.7Q62.9 79.7 62.5 68.1Q73.9 66.5 76.3 79.7Z\"/><path d=\"M91.4 68.1Q79.2 62.4 83.8 51.8Q94.8 55.1 91.4 68.1Z\"/><path d=\"M128.6 68.1Q125.2 55.1 136.2 51.8Q140.8 62.4 128.6 68.1Z\"/><path d=\"M143.7 79.7Q146.1 66.5 157.5 68.1Q157.1 79.7 143.7 79.7Z\"/><path d=\"M86 146H134M94 152H126\"/>"},
  fukujoju:{ink:"#bfe3c8",wash:"#3f7a5566",art:"<path d=\"M118.5 95.5L138.3 75.7M138.3 75.7Q135.8 61.1 151 63M138.3 75.7L155.3 58.7M138.3 75.7Q152.9 78.2 151 63\"/><path d=\"M118.5 112.5L138.3 132.3M138.3 132.3Q152.9 129.8 151 145M138.3 132.3L155.3 149.3M138.3 132.3Q135.8 146.9 151 145\"/><path d=\"M101.5 112.5L81.7 132.3M81.7 132.3Q84.2 146.9 69 145M81.7 132.3L64.7 149.3M81.7 132.3Q67.1 129.8 69 145\"/><path d=\"M101.5 95.5L81.7 75.7M81.7 75.7Q67.1 78.2 69 63M81.7 75.7L64.7 58.7M81.7 75.7Q84.2 61.1 69 63\"/><circle cx=\"110\" cy=\"104\" r=\"12\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"6\"/><circle cx=\"138.2842712474619\" cy=\"75.7157287525381\" r=\"3.5\"/><circle cx=\"138.2842712474619\" cy=\"132.2842712474619\" r=\"3.5\"/><circle cx=\"81.7157287525381\" cy=\"132.2842712474619\" r=\"3.5\"/><circle cx=\"81.7157287525381\" cy=\"75.7157287525381\" r=\"3.5\"/>"},
  rushana:{ink:"#f5dfa6",wash:"#9a7a3c66",art:"<path d=\"M110 76Q105 56.3 110 40Q115 56.3 110 76Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M119.6 77.7Q121.6 57.4 131.9 43.9Q131 60.9 119.6 77.7Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M128 82.6Q136.8 64.2 151.1 55Q144.5 70.7 128 82.6Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M134.2 90Q148.8 75.8 165.4 72Q153.9 84.5 134.2 90Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M137.6 99.1Q156.1 90.8 173 92.9Q157.9 100.7 137.6 99.1Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M137.6 108.9Q157.9 107.3 173 115.1Q156.1 117.2 137.6 108.9Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M134.2 118Q153.9 123.5 165.4 136Q148.8 132.2 134.2 118Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M128 125.4Q144.5 137.3 151.1 153Q136.8 143.8 128 125.4Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M119.6 130.3Q131 147.1 131.9 164.1Q121.6 150.6 119.6 130.3Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 132Q115 151.7 110 168Q105 151.7 110 132Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M100.4 130.3Q98.4 150.6 88.1 164.1Q89 147.1 100.4 130.3Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M92 125.4Q83.2 143.8 68.9 153Q75.5 137.3 92 125.4Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M85.8 118Q71.2 132.2 54.6 136Q66.1 123.5 85.8 118Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M82.4 108.9Q63.9 117.2 47 115.1Q62.1 107.3 82.4 108.9Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M82.4 99.1Q62.1 100.7 47 92.9Q63.9 90.8 82.4 99.1Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M85.8 90Q66.1 84.5 54.6 72Q71.2 75.8 85.8 90Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M92 82.6Q75.5 70.7 68.9 55Q83.2 64.2 92 82.6Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M100.4 77.7Q89 60.9 88.1 43.9Q98.4 57.4 100.4 77.7Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M112.8 88.2Q110.5 73 117.3 62.6Q120.1 74.7 112.8 88.2Z\"/><path d=\"M122.3 93.7Q130.3 80.6 142.2 77Q136.6 88 122.3 93.7Z\"/><path d=\"M126 104Q140.6 99.2 152 104Q140.6 108.8 126 104Z\"/><path d=\"M122.3 114.3Q136.6 120 142.2 131Q130.3 127.4 122.3 114.3Z\"/><path d=\"M112.8 119.8Q120.1 133.3 117.3 145.4Q110.5 135 112.8 119.8Z\"/><path d=\"M102 117.9Q98.9 132.9 89 140.4Q90.5 128.1 102 117.9Z\"/><path d=\"M95 109.5Q82.9 119 70.5 118.4Q79.6 109.9 95 109.5Z\"/><path d=\"M95 98.5Q79.6 98.1 70.5 89.6Q82.9 89 95 98.5Z\"/><path d=\"M102 90.1Q90.5 79.9 89 67.6Q98.9 75.1 102 90.1Z\"/><circle cx=\"110\" cy=\"104\" r=\"12\" fill=\"currentColor\" fill-opacity=\".15\"/>"},
  taho:{ink:"#ecc89a",wash:"#8a5e3a66",art:"<path d=\"M80 150H140M86 150V142H134V150\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M90 142V120H130V142\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M78 120Q110 104 142 120Z\"/><path d=\"M96 112Q96 92 110 92Q124 92 124 112\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M84 92Q110 80 136 92Z\"/><path d=\"M110 80V48M104 74H116M104 68H116M104 62H116M104 56H116\"/><circle cx=\"110\" cy=\"46\" r=\"3\"/>"},
  hodo:{ink:"#f0c4a8",wash:"#9a4e3a66",art:"<path d=\"M110 54V156\"/><circle cx=\"110\" cy=\"48\" r=\"5\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M88 66Q110 58 132 66L128 74Q110 68 92 74Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M94 74V128L100 122L106 130V72M114 72V130L120 122L126 128V74\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M88 66L84 84M132 66L136 84\"/>"},
  kaifuke:{ink:"#f2c2cc",wash:"#9a4a5e66",art:"<path d=\"M110 130C94 112 96 86 110 70C124 86 126 112 110 130Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 130C88 128 76 106 80 86C96 92 108 110 110 130Z\"/><path d=\"M110 130C132 128 144 106 140 86C124 92 112 110 110 130Z\"/><path d=\"M110 132C82 138 62 122 58 106C78 102 100 114 110 132Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 132C138 138 158 122 162 106C142 102 120 114 110 132Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M78 142Q110 154 142 142\"/>"},
  tenkurai:{ink:"#c8c6f0",wash:"#4e4a8a66",art:"<path d=\"M70 80V128Q110 148 150 128V80\" fill=\"currentColor\" fill-opacity=\".15\"/><ellipse cx=\"110\" cy=\"80\" rx=\"40\" ry=\"12\"/><ellipse cx=\"110\" cy=\"80\" rx=\"34\" ry=\"9\"/><path d=\"M70 128Q110 148 150 128\"/><path d=\"M82 92Q110 104 138 92M82 116Q110 128 138 116\"/><path d=\"M94 64L84 48M126 64L136 48\"/>"},
  issaichiin:{ink:"#f4ead2",wash:"#9a6a3a66",art:"<path d=\"M110 70L144 130H76Z\" fill=\"currentColor\" fill-opacity=\".38\"/><path d=\"M110 84L132 122H88Z\"/><path d=\"M87 149.8Q88.1 161.5 79 163.7Q76.3 154.7 87 149.8Z\"/><path d=\"M70.2 133Q65.3 143.7 56.3 141Q58.5 131.9 70.2 133Z\"/><path d=\"M64 110Q54.4 116.8 48 110Q54.4 103.2 64 110Z\"/><path d=\"M70.2 87Q58.5 88.1 56.3 79Q65.3 76.3 70.2 87Z\"/><path d=\"M87 70.2Q76.3 65.3 79 56.3Q88.1 58.5 87 70.2Z\"/><path d=\"M110 64Q103.2 54.4 110 48Q116.8 54.4 110 64Z\"/><path d=\"M133 70.2Q131.9 58.5 141 56.3Q143.7 65.3 133 70.2Z\"/><path d=\"M149.8 87Q154.7 76.3 163.7 79Q161.5 88.1 149.8 87Z\"/><path d=\"M156 110Q165.6 103.2 172 110Q165.6 116.8 156 110Z\"/><path d=\"M149.8 133Q161.5 131.9 163.7 141Q154.7 143.7 149.8 133Z\"/><path d=\"M133 149.8Q143.7 154.7 141 163.7Q131.9 161.5 133 149.8Z\"/>"},
  shijoko:{ink:"#f6c88a",wash:"#a0562a66",art:"<circle cx=\"110\" cy=\"104\" r=\"26\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 66L122.4 57.6L129 71.1L143.9 70.1L142.9 85L156.4 91.6L148 104L156.4 116.4L142.9 123L143.9 137.9L129 136.9L122.4 150.4L110 142L97.6 150.4L91 136.9L76.1 137.9L77.1 123L63.6 116.4L72 104L63.6 91.6L77.1 85L76.1 70.1L91 71.1L97.6 57.6L110 66Z\"/><circle cx=\"110\" cy=\"42\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"158.2\" cy=\"65\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"170.6\" cy=\"116.9\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"138.1\" cy=\"159.2\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"84.8\" cy=\"160.6\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"50.1\" cy=\"120\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"59.8\" cy=\"67.6\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"106.8\" cy=\"42.1\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/>"},
  tanjobutsu:{ink:"#f2d8a8",wash:"#8a6a3a66",art:"<circle cx=\"110\" cy=\"62\" r=\"9\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 72V112M110 112L102 134M110 112L118 134M110 80L94 64L92 46M110 80L126 96L130 112\"/><path d=\"M80 146Q110 132 140 146Q110 158 80 146Z\" fill=\"currentColor\" fill-opacity=\".15\"/>"},
  seiryojishaka:{ink:"#e6d2b0",wash:"#7a604466",art:"<circle cx=\"110\" cy=\"104\" r=\"26\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"30\"/><circle cx=\"110\" cy=\"104\" r=\"54\"/><path d=\"M110 74Q115.6 64.4 122.6 53.5\"/><path d=\"M120.3 75.8Q128.8 68.7 139.1 60.9\"/><path d=\"M129.3 81Q139.7 77.2 152.1 73.4\"/><path d=\"M136 89Q147.1 89 160 89.7\"/><path d=\"M139.5 98.8Q150 102.6 161.9 107.6\"/><path d=\"M139.5 109.2Q148 116.4 157.5 125.2\"/><path d=\"M136 119Q141.5 128.6 147.4 140.1\"/><path d=\"M129.3 127Q131.2 137.9 132.8 150.7\"/><path d=\"M120.3 132.2Q118.3 143.1 115.4 155.7\"/><path d=\"M110 134Q104.4 143.6 97.4 154.5\"/><path d=\"M99.7 132.2Q91.2 139.3 80.9 147.1\"/><path d=\"M90.7 127Q80.3 130.8 67.9 134.6\"/><path d=\"M84 119Q72.9 119 60 118.3\"/><path d=\"M80.5 109.2Q70 105.4 58.1 100.4\"/><path d=\"M80.5 98.8Q72 91.6 62.5 82.8\"/><path d=\"M84 89Q78.5 79.4 72.6 67.9\"/><path d=\"M90.7 81Q88.8 70.1 87.2 57.3\"/><path d=\"M99.7 75.8Q101.7 64.9 104.6 52.3\"/>"},
  kakoshichibutsu:{ink:"#f0dca8",wash:"#7a6a4466",art:"<circle cx=\"70\" cy=\"118\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"70\" cy=\"118\" r=\"3.5\"/><circle cx=\"75.4\" cy=\"98\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"75.4\" cy=\"98\" r=\"3.5\"/><circle cx=\"90\" cy=\"83.4\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"90\" cy=\"83.4\" r=\"3.5\"/><circle cx=\"110\" cy=\"78\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"78\" r=\"3.5\"/><circle cx=\"130\" cy=\"83.4\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"130\" cy=\"83.4\" r=\"3.5\"/><circle cx=\"144.6\" cy=\"98\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"144.6\" cy=\"98\" r=\"3.5\"/><circle cx=\"150\" cy=\"118\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"150\" cy=\"118\" r=\"3.5\"/><path d=\"M66 136Q110 160 154 136\"/>"},
  ichijikinrin:{ink:"#f6d47e",wash:"#9a7a2a66",art:"<circle cx=\"110\" cy=\"104\" r=\"44\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"36\"/><circle cx=\"110\" cy=\"104\" r=\"9\"/><path d=\"M110 95L110 68M116.4 97.6L135.5 78.5M119 104L146 104M116.4 110.4L135.5 129.5M110 113L110 140M103.6 110.4L84.5 129.5M101 104L74 104M103.6 97.6L84.5 78.5\"/><path d=\"M104.6 60.3L110 46L115.4 60.3\"/><path d=\"M137.1 69.3L151 63L144.7 76.9\"/><path d=\"M153.7 98.6L168 104L153.7 109.4\"/><path d=\"M144.7 131.1L151 145L137.1 138.7\"/><path d=\"M115.4 147.7L110 162L104.6 147.7\"/><path d=\"M82.9 138.7L69 145L75.3 131.1\"/><path d=\"M66.3 109.4L52 104L66.3 98.6\"/><path d=\"M75.3 76.9L69 63L82.9 69.3\"/>"},
  sonsho:{ink:"#efe2c0",wash:"#7a6a5066",art:"<path d=\"M74 140Q74 100 110 100Q146 100 146 140Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M94 102Q94 80 110 80Q126 80 126 102\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M80.6 71L66.7 63M88.1 62L77.9 49.7M98.4 56.1L92.9 41M110 54L110 38M121.6 56.1L127.1 41M131.9 62L142.1 49.7M139.4 71L153.3 63\"/><path d=\"M70 140H150\"/>"},
  byakusangai:{ink:"#f4f0e6",wash:"#6a6a7a66",art:"<path d=\"M62 98Q110 50 158 98Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M62 98Q70 106 78 98Q86 106 94 98Q102 106 110 98Q118 106 126 98Q134 106 142 98Q150 106 158 98\"/><path d=\"M110 62V152M110 152Q110 158 104 158\"/><circle cx=\"110\" cy=\"58\" r=\"3.5\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M86 70L110 98L134 70\"/>"},
  gokoshiyui:{ink:"#e8c890",wash:"#7a5a3a66",art:"<circle cx=\"110\" cy=\"104\" r=\"54\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"5.2\"/><path d=\"M107.8 104a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"110\" cy=\"88\" r=\"5.2\"/><path d=\"M107.8 88a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"123.9\" cy=\"96\" r=\"5.2\"/><path d=\"M121.7 96a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"123.9\" cy=\"112\" r=\"5.2\"/><path d=\"M121.7 112a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"110\" cy=\"120\" r=\"5.2\"/><path d=\"M107.8 120a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"96.1\" cy=\"112\" r=\"5.2\"/><path d=\"M93.9 112a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"96.1\" cy=\"96\" r=\"5.2\"/><path d=\"M93.9 96a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"118\" cy=\"74.1\" r=\"5.2\"/><path d=\"M115.8 74.1a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"131.9\" cy=\"82.1\" r=\"5.2\"/><path d=\"M129.7 82.1a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"139.9\" cy=\"96\" r=\"5.2\"/><path d=\"M137.7 96a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"139.9\" cy=\"112\" r=\"5.2\"/><path d=\"M137.7 112a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"131.9\" cy=\"125.9\" r=\"5.2\"/><path d=\"M129.7 125.9a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"118\" cy=\"133.9\" r=\"5.2\"/><path d=\"M115.8 133.9a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"102\" cy=\"133.9\" r=\"5.2\"/><path d=\"M99.8 133.9a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"88.1\" cy=\"125.9\" r=\"5.2\"/><path d=\"M85.9 125.9a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"80.1\" cy=\"112\" r=\"5.2\"/><path d=\"M77.9 112a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"80.1\" cy=\"96\" r=\"5.2\"/><path d=\"M77.9 96a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"88.1\" cy=\"82.1\" r=\"5.2\"/><path d=\"M85.9 82.1a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"102\" cy=\"74.1\" r=\"5.2\"/><path d=\"M99.8 74.1a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"110\" cy=\"58\" r=\"5.2\"/><path d=\"M107.8 58a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"125.7\" cy=\"60.8\" r=\"5.2\"/><path d=\"M123.5 60.8a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"139.6\" cy=\"68.8\" r=\"5.2\"/><path d=\"M137.4 68.8a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"149.8\" cy=\"81\" r=\"5.2\"/><path d=\"M147.6 81a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"155.3\" cy=\"96\" r=\"5.2\"/><path d=\"M153.1 96a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"155.3\" cy=\"112\" r=\"5.2\"/><path d=\"M153.1 112a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"149.8\" cy=\"127\" r=\"5.2\"/><path d=\"M147.6 127a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"139.6\" cy=\"139.2\" r=\"5.2\"/><path d=\"M137.4 139.2a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"125.7\" cy=\"147.2\" r=\"5.2\"/><path d=\"M123.5 147.2a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"110\" cy=\"150\" r=\"5.2\"/><path d=\"M107.8 150a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"94.3\" cy=\"147.2\" r=\"5.2\"/><path d=\"M92.1 147.2a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"80.4\" cy=\"139.2\" r=\"5.2\"/><path d=\"M78.2 139.2a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"70.2\" cy=\"127\" r=\"5.2\"/><path d=\"M68 127a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"64.7\" cy=\"112\" r=\"5.2\"/><path d=\"M62.5 112a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"64.7\" cy=\"96\" r=\"5.2\"/><path d=\"M62.5 96a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"70.2\" cy=\"81\" r=\"5.2\"/><path d=\"M68 81a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"80.4\" cy=\"68.8\" r=\"5.2\"/><path d=\"M78.2 68.8a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"94.3\" cy=\"60.8\" r=\"5.2\"/><path d=\"M92.1 60.8a2.2 2.2 0 1 1 2.2 2.2\"/>"},
  shakasanzon:{ink:"#f2dca2",wash:"#8a6a3a66",art:"<circle cx=\"110\" cy=\"98\" r=\"24\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"98\" r=\"15\"/><circle cx=\"70\" cy=\"116\" r=\"15\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"70\" cy=\"116\" r=\"9\"/><circle cx=\"150\" cy=\"116\" r=\"15\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"150\" cy=\"116\" r=\"9\"/><path d=\"M58 146H162M78 146V136H142V146\"/>"},
  mikaeri:{ink:"#f2a888",wash:"#a0402a66",art:"<path d=\"M101.9 123.9L93.1 129.4L76.5 123.9L90.2 113.1L100.4 115.2M100.2 115.9L83.2 111.3L73.8 89.7L97 93.6L105.6 109M105.6 109L96.3 87.3L110 62L123.7 87.3L114.4 109M114.4 109L123 93.6L146.2 89.7L136.8 111.3L119.8 115.9M119.6 115.2L129.8 113.1L143.5 123.9L126.9 129.4L118.1 123.9Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 118L83.2 122.7M110 118L81 95.3M110 118L110 73.2M110 118L139 95.3M110 118L136.8 122.7\"/><path d=\"M110 118Q112 136 106 150\"/>"},
  shichibutsuyakushi:{ink:"#bcd6f0",wash:"#3f5a8a66",art:"<path d=\"M70.4 149.6Q64.4 141.6 70.4 133.6Q76.4 141.6 70.4 149.6Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M54 110Q48 102 54 94Q60 102 54 110Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M70.4 70.4Q64.4 62.4 70.4 54.4Q76.4 62.4 70.4 70.4Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 54Q104 46 110 38Q116 46 110 54Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M149.6 70.4Q143.6 62.4 149.6 54.4Q155.6 62.4 149.6 70.4Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M166 110Q160 102 166 94Q172 102 166 110Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M149.6 149.6Q143.6 141.6 149.6 133.6Q155.6 141.6 149.6 149.6Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M98 100Q88 108 92 122Q96 132 110 132Q124 132 128 122Q132 108 122 100Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M100 100H120V92H100Z\"/>"},
  nentobutsu:{ink:"#f6cf88",wash:"#9a5a2a66",art:"<path d=\"M110 96Q96 80 110 56Q124 80 110 96Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 92Q104 84 110 72Q116 84 110 92Z\"/><path d=\"M84 100Q110 112 136 100Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 106V140M96 140H124M90 148H130\"/>"},
  jusanbutsu:{ink:"#e6d6b2",wash:"#6a5a4a66",art:"<circle cx=\"110\" cy=\"54\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"133.2\" cy=\"59.7\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"151.1\" cy=\"75.6\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"159.6\" cy=\"98\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"156.8\" cy=\"121.7\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"143.2\" cy=\"141.4\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"122\" cy=\"152.5\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"98\" cy=\"152.5\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"76.8\" cy=\"141.4\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"63.2\" cy=\"121.7\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"60.4\" cy=\"98\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"68.9\" cy=\"75.6\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"86.8\" cy=\"59.7\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"20\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"12\"/>"},
  dainichi:{ink:"#f7dda0",wash:"#8a2a2a70",art:"<g transform=\"translate(110 104) scale(.112) translate(-310 392.5)\" stroke=\"none\" fill=\"currentColor\"><path d=\"M424 110Q350 59 322.5 19.5Q295 -20 295 -58Q230 -92 171.5 -131.0Q113 -170 76.5 -216.0Q40 -262 40 -318Q40 -356 73.5 -387.0Q107 -418 160.5 -448.0Q214 -478 274 -514Q220 -550 192.5 -573.0Q165 -596 155.0 -611.0Q145 -626 145 -638Q145 -652 157 -659Q178 -646 202 -637Q220 -666 255 -666Q284 -666 308.5 -655.5Q333 -645 367 -645Q400 -645 432.5 -654.5Q465 -664 490 -683L580 -620Q539 -573 488.0 -535.5Q437 -498 385 -465V-50Q385 -3 399.0 26.5Q413 56 447 84ZM130 -257Q130 -219 168.5 -185.0Q207 -151 295 -100V-412Q249 -385 211.5 -360.0Q174 -335 152.0 -309.5Q130 -284 130 -257ZM333 -759 242 -821 336 -895 426 -832Z\"/></g>"}
});
/* 一覧カード：キャラクター画像は使わず、印の漢字・紋章・カテゴリ紋様で表す（詳細画面の画像は別） */
const cardHash=t=>[...t].reduce((h,c)=>(h*31+c.codePointAt(0))>>>0,7);
const cardRing=e=>{
 const g=cardDesign.glyph(kd(e)),h=cardHash(e.id),n=8,a0=h%45;
 let o="";for(let i=0;i<n;i++){const a=a0+i*360/n;
  o+=`<g transform="rotate(${a}) translate(0 -81) rotate(-135) scale(.44) translate(-12 -12)"><path d="${g}"/></g><circle r="1.6" transform="rotate(${a+180/n}) translate(0 -88)" fill="currentColor" stroke="none"/>`}
 return `<svg class="emb-ring" viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle r="95" stroke-width=".9" opacity=".6"/><circle r="91" stroke-width=".5" opacity=".35"/><g stroke-width="1.6" opacity=".8">${o}</g><circle r="71" style="stroke:var(--c)" stroke-width="1.2" opacity=".75"/><circle r="75" style="stroke:var(--c)" stroke-width=".5" opacity=".5"/></svg>`};
/* テーマのシンボル（24×24・線画）。色は vocab.js の NE の色を使う */
const THEME_ICON={
 "感謝":'<path d="M12 19 4 11a4.5 4.5 0 0 1 8-5 4.5 4.5 0 0 1 8 5Z"/>',
 "希望":'<path d="m12 2 2.5 7L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-3Z"/>',
 "安らぎ":'<path d="M3 11q4-5 9 0t9 0M3 16q4-5 9 0t9 0"/>',
 "愛":'<path d="M12 20C5 15 3 11.5 4.5 8.5 6 5.5 10 5.5 12 9c2-3.5 6-3.5 7.5-.5C21 11.5 19 15 12 20Z"/>',
 "慈悲":'<path d="M12 19C8 16 7 12 12 5c5 7 4 11 0 14Z"/><path d="M12 19C6 19 3 15 3 11c4 0 7 3 9 8Zm0 0c6 0 9-4 9-8-4 0-7 3-9 8Z"/>',
 "癒やし":'<path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14Z"/><path d="M5 19 14 10"/>',
 "勇気":'<path d="M12 21c-4 0-6-3-6-6 0-4 4-6 4-11 3 2 5 5 5 8 1-1 1.5-2 1.5-3 1.5 1.5 1.5 3.5 1.5 6 0 3-2 6-6 6Z"/>',
 "守護":'<path d="M12 3 19 6v5c0 5-3 8-7 10-4-2-7-5-7-10V6Z"/><path d="M12 8v8M9 11h6"/>',
 "浄化":'<path d="M12 3C9 8 6 11 6 14.5a6 6 0 0 0 12 0C18 11 15 8 12 3Z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>',
 "豊かさ":'<path d="M12 21V8"/><path d="M12 8c-2-1-3-3-2-5 2 1 3 3 2 5Zm0 0c2-1 3-3 2-5-2 1-3 3-2 5Z"/><path d="M12 13c-3 0-4.5-2-4.5-4 2.5 0 4 1.5 4.5 4Zm0 0c3 0 4.5-2 4.5-4-2.5 0-4 1.5-4.5 4Zm0 4c-3 0-4.5-2-4.5-4 2.5 0 4 1.5 4.5 4Zm0 0c3 0 4.5-2 4.5-4-2.5 0-4 1.5-4.5 4Z"/>',
 "調和":'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a4.25 4.25 0 0 1 0 8.5 4.25 4.25 0 0 0 0 8.5"/><circle cx="12" cy="7.75" r="1" fill="currentColor"/><circle cx="12" cy="16.25" r="1"/>',
 "智慧":'<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="3"/>',
 "自由":'<path d="M2.5 8.5c3.5-.5 7 1.5 9.5 5.5 2.5-4 6-6 9.5-5.5-4 1.5-7 4.5-9.5 9.5C9.5 13 6.5 10 2.5 8.5Z"/><path d="M12 14v-3.5"/><circle cx="12" cy="9" r="1.2"/>',
 "変容":'<path d="M12 7v12"/><path d="M12 11C9 5 4 5 4 8s3 4 8 3Zm0 0c3-6 8-6 8-3s-3 4-8 3Zm0 1c-4 0-7 2-6 5s4 1 6-5Zm0 0c4 0 7 2 6 5s-4 1-6-5Z"/>',
 "成長":'<path d="M12 21v-9"/><path d="M12 12C12 8 9 6 5 6c0 4 3 6 7 6Zm0-2c0-4 3-6 7-6 0 4-3 6-7 6Z"/><path d="M8 21h8"/>',
 "決断力":'<path d="M12 2.5 14 5v11h-4V5Z"/><path d="M7 16h10M12 16v5M10.5 21h3"/>',
 "生命力":'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
 "直感":'<path d="M15 3.5a8.5 8.5 0 1 0 5.5 14A7 7 0 0 1 15 3.5Z"/><path d="M18 6.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6Z" fill="currentColor"/>',
 "恐れ":'<circle cx="12" cy="12" r="8.5"/><path d="M9 10h.01M15 10h.01" stroke-width="2.6"/><path d="M8.5 16c1-1 2-1 2.5 0s1.5 1 2.5 0 2-1 2.5 0"/>',
 "不安":'<path d="M7 14a4 4 0 1 1 .8-7.9A5.5 5.5 0 0 1 18.5 7 3.5 3.5 0 0 1 18 14Z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>',
 "執着":'<rect x="2.5" y="9" width="10" height="6" rx="3"/><rect x="11.5" y="9" width="10" height="6" rx="3"/>',
 "孤独":'<circle cx="12" cy="7" r="3"/><path d="M6.5 21c0-4 2.5-7 5.5-7s5.5 3 5.5 7"/><path d="M2 21h20"/>',
 "自己否定":'<circle cx="12" cy="8" r="3"/><path d="M6.5 20c0-3.5 2.5-6 5.5-6s5.5 2.5 5.5 6"/><path d="M4 4l16 16"/>',
 "自己受容":'<path d="M12 20C5 15 3 11.5 4.5 8.5 6 5.5 10 5.5 12 9c2-3.5 6-3.5 7.5-.5C21 11.5 19 15 12 20Z"/><circle cx="12" cy="12" r="10"/>',
 "怒り":'<path d="M9 3v4c0 1-1 2-2 2H3M15 3v4c0 1 1 2 2 2h4M9 21v-4c0-1-1-2-2-2H3M15 21v-4c0-1 1-2 2-2h4"/>',
 "嫉妬":'<path d="M2.5 13S6 8 12 8s9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z"/><circle cx="12" cy="13" r="2.6"/><path d="M5 7l3 2M19 7l-3 2"/>',
 "欲望":'<path d="M9 4h6l-1.5 3c4 1.5 6 5 6 8.5 0 3-2 4.5-7.5 4.5S4.5 18.5 4.5 15.5c0-3.5 2-7 6-8.5Z"/><path d="M10 13.5c0-1 1-1.5 2-1.5s2 .5 2 1.5-4 1-4 2.5 1 1.5 2 1.5 2-.5 2-1.5M12 10.5v1.5M12 17v1"/>',
 "依存":'<path d="M8 3v5M12 3v5M6 8h8v3a4 4 0 0 1-8 0Z"/><path d="M10 15v3c0 2 1.5 3 3.5 3H20"/>',
 "傲慢":'<path d="M3 9l4 3 5-7 5 7 4-3-2 10H5Z"/><path d="M5 19h14"/>',
 "怠惰":'<path d="M4 6h6l-6 7h6M13 11h4l-4 5h4M18 4h3l-3 3.5h3"/>',
 "人間関係":'<circle cx="8" cy="8" r="2.8"/><circle cx="16" cy="8" r="2.8"/><path d="M3 20c0-4 2.2-7 5-7 1.6 0 3 1 4 2.5 1-1.5 2.4-2.5 4-2.5 2.8 0 5 3 5 7"/>',
 "過去":'<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/><path d="M9 19h6"/>',
 "試練":'<path d="M3 20h4v-4h4v-4h4V8h4V4"/><path d="M19 4v-.5M19 4l2-1"/>',
 "迷い":'<path d="M12 22V3"/><path d="M12 5h7l2 2-2 2h-7M12 11H5l-2 2 2 2h7"/>',
 "悲しみ":'<path d="M4 9c2 2 6 2 8 0M12 9c2 2 6 2 8 0"/><path d="M8 13c-1.5 2.5-2.5 4-2.5 5.2a2.5 2.5 0 0 0 5 0c0-1.2-1-2.7-2.5-5.2Z"/>',
 "幸運":'<path d="M12 12C9 12 6 10 7 7s5-2 5 5Zm0 0c0-3 2-6 5-5s2 5-5 5Zm0 0c3 0 6 2 5 5s-5 2-5-5Zm0 0c0 3-2 6-5 5s-2-5 5-5Z"/><path d="M12 12c1 3 2 6 5 9"/>'
};
const THEME_COL=Object.fromEntries([...NE,...NT].map(([n,,c])=>[n,c]));
const themeSvg=(n,cls="")=>`<svg${cls?` class="${cls}"`:""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="--tc:${THEME_COL[n]}" aria-hidden="true">${THEME_ICON[n]}</svg>`;
const themeIcons=e=>{const t=(e.en||[]).filter(n=>THEME_ICON[n]).slice(0,4);return t.length?`<span class="thm" aria-label="テーマ：${t.join("・")}">${t.map(n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="--tc:${THEME_COL[n]}"><title>${n}</title>${THEME_ICON[n]}</svg>`).join("")}</span>`:`<span class="thm" aria-hidden="true"></span>`};
const card=e=>{
 const seal=Object.hasOwn(sevenBuddhaSeals,e.id)?sevenBuddhaSeals[e.id]:null;
 const stamp=letterArt(e)|| (seal?`<svg viewBox="22 16 176 176" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g stroke-width="1.65">${seal.art}</g></svg>`:e.id==="satan"?`<span class="stamp-satan-glyph">${e.ch}</span>`:esc(e.ch));
 const yomi=String(e.yomi||"").split("／")[0].trim(),art=cardArt(e);
 return `<a class="card vc em${e.scriptType?" letter-card":""}${seal?" seven-buddha-card":""}${art?" has-art":""}" data-kind="${esc(kd(e))}" data-script="${esc(e.scriptType||"")}" href="#${e.id}" title="${esc(e.name)}${yomi?`（${esc(yomi)}）`:""}${(e.en||[]).length?`\nテーマ：${esc(e.en.join("・"))}`:""}" style="--c:${seal?seal.wash.slice(0,7):e.col};--k:${(TICON[kd(e)]||["","#c9a24a"])[1]};--frame-color:${cardDesign.theme(kd(e))[0]}${seal?`;--seal-ink:${seal.ink};--seal-wash:${seal.wash}`:""}">${cardDesign.frame(kd(e))}${art?`<img class="cart" src="${art.s}" alt="" width="240" height="320" loading="lazy" decoding="async">`:""}<span class="thumb emb" aria-hidden="true">${cardRing(e)}<span class="stamp" style="--c:${seal?seal.wash.slice(0,7):e.col}">${stamp}</span>${yomi?`<span class="emb-yomi${[...yomi].length>11?" long":""}">${esc(yomi)}</span>`:""}</span><small class="no">${e.no}</small>${bonji(e)}${entSym(e)}<b>${fitName(e.name)}</b>${searchMatchNote(e)}</a>`;
};
/* スマートフォン版の一覧行：シンボル・読み・名前・分類／中分類・矢印（カード絵がある項目だけ小さな画像を遅延読み込み） */
const rowCls=new Map();
const rowClass=e=>{if(rowCls.has(e.id))return rowCls.get(e.id);let v;
 if(e.fortune)v=e.kind+(e.fsub?"／"+e.fsub:"");
 else{const T=TABS.find(t=>t[0]!=="すべて"&&t[1](e)),S=T&&T[2].find(x=>x[1](e));v=T?T[0]+(S?"／"+S[0]:""):kd(e)}
 rowCls.set(e.id,v);return v};
const ROW_ARROW='<svg class="ri-arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const row=e=>{
 if(e.fortune){const x=e.fortune.item,c=x.color||"#d8acd9";
  return `<a class="ri" href="#${esc(e.id)}" data-kind="${esc(e.kind)}" style="--rc:${c};--sc:${c}"><span class="ri-sym" aria-hidden="true">${esc(x.symbol||"札")}</span><span class="ri-txt"><b class="ri-name">${esc(e.name)}</b><small class="ri-cat">${esc(rowClass(e))}</small></span>${ROW_ARROW}</a>`}
 const k=kd(e),seal=Object.hasOwn(sevenBuddhaSeals,e.id)?sevenBuddhaSeals[e.id]:null;
 const sym=letterArt(e)||(seal?`<svg viewBox="22 16 176 176" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><g stroke-width="2.4">${seal.art}</g></svg>`:esc(e.ch||""));
 const yomi=String(e.yomi||"").split("／")[0].trim(),art=cardArt(e);
 return `<a class="ri" href="#${esc(e.id)}" data-kind="${esc(k)}" style="--rc:${cardDesign.theme(k)[0]};--sc:${seal?seal.wash.slice(0,7):e.col}${seal?`;--si:${seal.ink}`:""}"><span class="ri-sym${seal?" seal":""}${art?" has-art":""}" aria-hidden="true">${art?`<img src="${art.s}" alt="" width="240" height="320" loading="lazy" decoding="async">`:sym}</span><span class="ri-txt">${yomi?`<small class="ri-yomi">${esc(yomi)}</small>`:""}<b class="ri-name">${esc(e.name)}</b><small class="ri-cat">${esc(rowClass(e))}</small>${searchMatchNote(e)}</span>${ROW_ARROW}</a>`;
};
const curTab=()=>TABS.find(t=>t[0]===tab)||TABS[0];
const TICON={"すべて":["全","#c9361b"],"神":["神","#c98a1a"],"仏":["仏","#b8862a"],"天使":["翼","#6a8ad0"],"悪魔":["魔","#a8203a"],"宇宙的存在":["星","#6a5ad0","宇宙"],"妖怪":["妖","#d0602a"],"神獣・霊獣":["獣","#2f9a6a","神獣"],"パワーストーン":["石","#9a5ad0","石"],"惑星":["惑","#3a6ad8"],"星座":["座","#4a5ab0"],"数字":["数","#d07a1a"],"タロットカード":["札","#b99ad9"],"神使":["使","#c87a3a"],"花":["花","#d06a9a"],"音・周波数":["音","#2a9aa0"],"チャクラ":["輪","#b0508a"],"気・オーラ":["気","#3fa88a"],"図形":["図","#8a6ad0"],"神具・法具":["具","#b8902a"],"縁起物":["福","#d0503a"],"曼荼羅":["曼","#b8862a"],"天界・神域":["天","#e8d28a"],"浄土・仏国土":["浄","#f0b8d0"],"冥界・死後世界":["冥","#9a9ad0"],"地獄・刑罰世界":["獄","#e07a68"],"理想郷・楽園":["楽","#98d8a8"],"魔境・精霊界":["境","#88c0b8"],"狭間・境界領域":["狭","#c0b0e0"],"宇宙・世界構造":["宇","#90b0f0"],"元素":["元","#4a8ad8"]};
const CAT={"すべて":"all","神":"kami","天使":"kami","仏":"hotoke","悪魔":"akuma","妖怪":"yokai","神獣・霊獣":"shinju","惑星":"cosmos","星座":"cosmos","宇宙的存在":"cosmos","数字":"kazu","タロットカード":"kazu","パワーストーン":"all","神使":"kami","花":"all","音・周波数":"cosmos","チャクラ":"cosmos","気・オーラ":"cosmos","図形":"kazu","神具・法具":"kami","縁起物":"kami","曼荼羅":"hotoke","天界・神域":"kami","浄土・仏国土":"hotoke","冥界・死後世界":"yokai","地獄・刑罰世界":"akuma","理想郷・楽園":"all","魔境・精霊界":"yokai","狭間・境界領域":"yokai","宇宙・世界構造":"cosmos","元素":"cosmos"};
const GCAT={"神・仏":"kami","神獣・神使":"shinju","霊":"yokai","宇宙":"cosmos","自然":"all","占い":"kazu","エネルギー":"cosmos","神秘":"kazu","異界":"yokai","科学":"cosmos"};
let sub2="";
const inGroup=(e,g)=>g==="すべて"||GROUPS.find(x=>x[0]===g)[1].includes(kindOf(e));
const foldKana=s=>s.normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const textOf=e=>e.fortune?e.text:[e.name,e.yomi,e.ch,e.short,...e.tags,...e.keys,...e.en,...e.sh,...e.cardText.map(([title])=>title)].join(" ");
const compactSearch=s=>foldKana(s).replace(/\s+/g,"").replace(/賣/g,"売");
const kanaRomanValues="a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa o n ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po vu".split(" ");
const kanaRoman=Object.fromEntries([...("あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽゔ")].map((kana,i)=>[kana,
 kanaRomanValues[i]]));
const latinSearch=s=>s.normalize("NFD").replace(/\p{M}/gu,"").replace(/[^a-z0-9]/gi,"").toLowerCase();
const readingRoman=s=>{
 const kana=compactSearch(s);
 if(!/^[ぁ-ゖー]+$/.test(kana))return "";
 let geminate=false,result="";
 for(const token of kana.match(/[ぁ-ゖ][ゃゅょぁぃぅぇぉ]?|ー/g)||[]){
  if(token==="っ"){geminate=true;continue}
  if(token==="ー"){result+=result.match(/[aiueo]$/)?.[0]||"";continue}
  const base=kanaRoman[token[0]];
  if(!base)return "";
  let part=base;
  if(token.length===2){
   const vowel="ゃぁゅぅょぉぇぃ".includes(token[1])?["a","a","u","u","o","o","e","i"]["ゃぁゅぅょぉぇぃ".indexOf(token[1])]:"";
   const stem=base.slice(0,-1);
   part=stem+(/[ゃゅょ]/.test(token[1])&&!/^(sh|ch|j)$/.test(stem)?"y":"")+vowel;
  }
  result+=(geminate?(part.startsWith("ch")?"t":part[0]):"")+part;
  geminate=false;
 }
 return result;
};
const romanLongVowels=s=>s.replace(/ou|oo/g,"o").replace(/uu/g,"u");
const searchAliasLabel=/^(別名|異名|異称|呼び名|別の呼び名|別の書き方|別表記|表記|原表記|日本書紀での表記|古事記での名|ローマでの名|アッカド語名|シュメール名|漢訳名|梵名|サンスクリット名|正式名|中国語|英語名|略称|和名)$/;
const searchNameCache=new WeakMap();
const searchNames=e=>{
 let fields=searchNameCache.get(e);
 if(fields)return fields;
 const readings=String(e.yomi||"").split(/[／/、]/);
 const facts=e.facts||[];
 const english=facts.filter(([label,value])=>/^(英語|英語名|原語)$/.test(label)&&typeof value==="string")
  .flatMap(([label,value])=>value.split(/[、／\n()（）]/).map(name=>name.trim())
   .filter(name=>/^[\p{Script=Latin}\d]/u.test(name)).map(name=>[name,label==="原語"?"原語":"英語名"]));
 if(e.fortune?.item.en)english.push([e.fortune.item.en,"英語名"]);
 const aliases=facts.filter(([label,value])=>searchAliasLabel.test(label)&&typeof value==="string")
  .flatMap(([,value])=>value.replace(/<[^>]*>/g,"").split(/[、／\n]/));
 const field=(value,label)=>({value:value.trim(),label,key:compactSearch(value)});
 fields=[field(e.name,""),...readings.map(value=>field(value,"読み")),...aliases.map(value=>field(value,"別名"))];
 for(const [name,label] of english)fields.push({...field(name,label),latin:latinSearch(name)});
 for(const reading of readings){
  const roman=readingRoman(reading);
  if(roman)fields.push({...field(roman,"ローマ字"),latin:roman,roman:true});
 }
 searchNameCache.set(e,fields);
 return fields;
};
const searchMatch=(e,keyword,compact)=>{
 const fields=searchNames(e);
 const latin=/^[\p{Script=Latin}\p{M}0-9\s'’.-]+$/u.test(keyword)?latinSearch(keyword):"";
 const keyFor=field=>field.roman?romanLongVowels(latin):latin;
 const fieldKey=field=>field.roman?romanLongVowels(field.latin):field.latin;
 if(foldKana(e.name)===keyword)return {rank:-1,field:fields[0]};
 const exact=fields.findIndex(field=>field.key===compact||(latin&&field.latin&&fieldKey(field)===keyFor(field)));
 if(exact>=0)return {rank:exact===0?0:1,field:fields[exact]};
 const partial=fields.findIndex(field=>field.key.includes(compact)||(latin&&field.latin&&fieldKey(field).includes(keyFor(field))));
 if(partial>=0)return {rank:partial===0?2:3,field:fields[partial]};
 return foldKana(textOf(e)).includes(keyword)?{rank:4}:null;
};
const searchMatchNote=e=>{
 if(!q.trim()||vdFavMode)return "";
 const field=searchMatch(e,foldKana(q.trim()),compactSearch(q))?.field;
 if(field&&!field.label&&/[売賣]/.test(q)&&!foldKana(field.value).replace(/\s+/g,"").includes(foldKana(q).replace(/\s+/g,"")))return '<small class="search-match-note">表記ゆれで一致</small>';
 return field?.label?`<small class="search-match-note">${field.label}で一致 · ${esc(field.value)}</small>`: "";
};
/* 現在の条件（大分類・中分類・下位分類・内訳・テーマ/属性・フリーワード）に当てはまる項目 */
const selected=({query=q,group=grp,category=tab,subcategory=sub,detail=sub2,
 themes=gs,attributes=ga,need=gn}={})=>{
 const keyword=foldKana(query.trim()),compact=compactSearch(keyword);
 const [,matchesCategory,children]=TABS.find(([name])=>name===category)||TABS[0];
 const child=children.find(([name])=>name===subcategory);
 const inner=child&&fortuneSub2(category,subcategory).find(([name])=>name===detail);
 const entries=allEntries().filter(e=>(category==="タロットカード"||!e.id.startsWith("tarot/"))&&inGroup(e,group)&&matchesCategory(e)&&(!child||child[1](e))&&(!inner||inner[1](e))&&
  themes.every(g=>e.en.includes(g)||e.sh.includes(g))&&
  (!attributes.length||attributes.some(a=>e.at.includes(a)))&&
  (!need||nyOf(e).includes(need)));
 if(!compact)return entries;
 const matches=[];
 for(const e of entries){
  const match=searchMatch(e,keyword,compact);
  if(match)matches.push({e,rank:match.rank});
 }
 return matches.sort((a,b)=>a.rank-b.rank).map(({e})=>e);
};
// 候補は名前・読み・別名だけを比較し、短い入力や複数の誤字は補正しない。
const oneSearchEdit=(a,b)=>{
 if(a===b||Math.abs(a.length-b.length)>1)return false;
 if(a.length>b.length)[a,b]=[b,a];
 let i=0;
 while(i<a.length&&a[i]===b[i])i++;
 if(a.length!==b.length)return a.slice(i)===b.slice(i+1);
 return a.slice(i+1)===b.slice(i+1)||
  (a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
};
const searchSuggestions=(query,entries)=>{
 const compact=compactSearch(query);
 const kana=/^[ぁ-ゖー]{5,}$/.test(compact);
 const latin=/^[\p{Script=Latin}\p{M}'’.-]+$/u.test(compact)?latinSearch(compact):"";
 if(!kana&&latin.length<6)return [];
 const matches=[];
 for(const e of entries){
  for(const field of searchNames(e)){
   const candidate=kana?field.key:field.latin||field.key;
   if(!(kana?/^[ぁ-ゖー]+$/:/^[a-z]+$/).test(candidate))continue;
   if(!oneSearchEdit(kana?compact:latin,candidate))continue;
   matches.push(e);
   break;
  }
  if(matches.length===3)break;
 }
 return matches;
};
const emptySearchMarkup=()=>{
 const hasQuery=!!q.trim(),filtered=grp!=="すべて"||tab!=="すべて"||gs.length||ga.length||gn;
 const canRelax=hasQuery&&filtered&&selected({group:"すべて",category:"すべて",subcategory:"",detail:"",themes:[],attributes:[],need:""}).length>0;
 const nearby=hasQuery&&!canRelax?searchSuggestions(q,selected({query:""})):[];
 const links=nearby.map(e=>`<li><a href="#${esc(e.id)}">${esc(e.name)}</a></li>`).join("");
 return `<div class="empty"><p>見つかりませんでした。</p>${links?`<p>もしかして</p><ul>${links}</ul>`:""}${canRelax?'<button type="button" class="empty-reset" data-empty-relax>絞り込みを外して検索</button>':""}${hasQuery||filtered?'<button type="button" class="empty-reset" data-empty-reset>条件をすべてクリア</button>':""}</div>`;
};
const selLabel=()=>[grp,tab,sub,sub2].filter(v=>v&&v!=="すべて").join("　›　")||"すべて";
const categoryMarks={
 "すべて":'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
 "神・仏":THEME_ICON["慈悲"],
 "神獣・神使":'<ellipse cx="9" cy="5" rx="1.7" ry="2.6"/><ellipse cx="15" cy="5" rx="1.7" ry="2.6"/><ellipse cx="4" cy="10" rx="1.7" ry="2.5"/><ellipse cx="20" cy="10" rx="1.7" ry="2.5"/><path d="M5 18c0-3 4-8 7-8s7 5 7 8c0 5-5 2-7 2s-7 3-7-2Z"/>',
 "霊":THEME_ICON["直感"],
 "宇宙":'<circle cx="12" cy="12" r="7.5"/><ellipse cx="12" cy="12" rx="11.5" ry="3.2" transform="rotate(-32 12 12)"/>',
 "自然":THEME_ICON["癒やし"],
 "神秘":THEME_ICON["智慧"],
 "異界":'<path d="M3 20h18M5 20c0-6 3-9 7-9s7 3 7 9M12 3v5M7.5 6l1.8 2.6M16.5 6l-1.8 2.6"/>',
 "概念":'<circle cx="8.5" cy="12" r="6.5"/><circle cx="15.5" cy="12" r="6.5"/>',
 "哲学":'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 "エネルギー":'<path d="M2 12h4l3-9 5 18 3-9h5"/>',
 "科学":'<path d="M8 3h8M10 3v7L4 20h16l-6-10V3M8 14h8"/>',
 "占い":THEME_ICON["希望"],
 "家系図":'<path d="M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4"/>'
};
const categoryMark=n=>`<svg class="category-mark" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">${categoryMarks[n]||categoryMarks["すべて"]}</svg>`;
const categoryArt=n=>catArt(n);
const renderTabs=()=>{document.body&&document.body.dataset&&(document.body.dataset.cat=(tab!=="すべて"&&CAT[tab])||GCAT[grp]||"all");
 $("tabs").innerHTML=[["すべて",null,"全","#c9361b"],...GROUPS].map(([n,cats,ic,col])=>{const c=nyPool().filter(e=>inGroup(e,n)).length;return `<button role="tab" data-g="${n}" aria-selected="${!isKinshipRoute()&&n===grp}" style="--c:${col}">${categoryArt(n)}<span class="ln">${n}</span><span class="sn" aria-hidden="true">${n}</span><small>${c}</small></button>`}).join("")+(KINSHIP_ENABLED?`<button type="button" role="tab" data-kinship aria-selected="${isKinshipRoute()}" style="--c:#c5a675">${categoryMark("家系図")}<span class="ln">家系図</span><span class="sn" aria-hidden="true">家系図</span></button>`:"");
 // 大分類を選ぶまで下位の選択肢を出さない。
 const group=GROUPS.find(g=>g[0]===grp);
 const filters=$("subtabs");
 filters.hidden=!group;
 filters.replaceChildren();
 if(group){
  const row=(title,names,attr,value)=>{
   const line=document.createElement("div");
   line.setAttribute("role","group");
   line.setAttribute("aria-label",title);
   line.className=attr==="c"?"crow":"srow";
   line.innerHTML=`<span${attr==="c"?' class="category-type-label"':""}>${attr==="c"?"中分類":"小分類"}</span><div>`+names.map(name=>
    `<button type="button" data-${attr}="${esc(name)}" aria-pressed="${name===value}">${esc(name||"すべて")}</button>`
   ).join("")+"</div>";
   if(names.length>6){
    const options=line.lastElementChild;
    const items=[...options.children].slice(5).filter(b=>b.getAttribute("aria-pressed")!=="true");
    const more=document.createElement("button");
    more.type="button";
    more.className="more-types";
    more.setAttribute("aria-controls",options.id="types-"+attr);
    const expand=open=>{
     for(const b of items)b.hidden=!open;
     more.setAttribute("aria-expanded",String(open));
     more.textContent=open?"閉じる −":"もっと見る ＋"+items.length;
    };
    more.onclick=()=>expand(more.getAttribute("aria-expanded")!=="true");
    options.append(more);
    expand(false);
   }
   filters.append(line);
  };
  row(grp,group[1],"c",tab);
  const children=curTab()[2];
  if(tab!=="すべて"&&children.length)row(tab+"の分類",children.map(x=>x[0]),"s",sub);
 }
 renderSide();typeof paintTop==="function"&&paintTop();keepSel();};
/* PC：左サイドバーのカテゴリ（大分類 › 中分類 › 小分類 のツリー。▸で開閉、選択中の枝は自動で開く） */
const SIDE_SYM={"神・仏":"神","神獣・神使":"神獣・霊獣","霊":"妖怪","宇宙":"宇宙的存在","自然":"花","占い":"星座","エネルギー":"気・オーラ","神秘":"図形","異界":"天界・神域","科学":"元素"};
const sideOpen=new Set();let sideLast="";
const renderSide=()=>{const el=$("side");if(!el)return;const P=nyPool(),n=f=>P.filter(f).length;
 /* 選んだ分類が変わったときだけ、その枝を自動で開く（閉じた状態は再描画で戻さない） */
 const pk=grp+"|"+tab;if(pk!==sideLast){sideLast=pk;if(grp!=="すべて")sideOpen.add("g:"+grp);if(tab!=="すべて")sideOpen.add("c:"+tab)}
 const CHEV='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5"/></svg>';
 const tog=(key,label,has)=>has?`<button type="button" class="stg" data-tg="${esc(key)}" aria-expanded="${sideOpen.has(key)}" aria-label="${esc(label)}の内訳を開閉">${CHEV}</button>`:`<span class="stg-sp" aria-hidden="true"></span>`;
 const item=(attr,on,ic,col,label,c,cls)=>`<button type="button" class="${cls}" ${attr} aria-current="${on}" style="--c:${col}">${ic?`<i class="sym" data-m="${ic}" aria-hidden="true"></i>`:""}<span>${label}</span><small>${c}</small></button>`;
 el.innerHTML=`<p class="side-h">カテゴリ</p>`+`<div class="srw">${tog("","",false)}${item('data-sg="すべて"',grp==="すべて"&&tab==="すべて","すべて","#c9361b","すべて",P.length,"sg")}</div>`+GROUPS.map(([g,cats,ic,col])=>{const gk="g:"+g;
  return `<div class="sgp${sideOpen.has(gk)?" open":""}"><div class="srw">${tog(gk,g,true)}${item(`data-sg="${g}"`,grp===g&&tab==="すべて",SIDE_SYM[g]||cats[0]||"すべて",col,g,n(e=>inGroup(e,g)),"sg")}</div><div class="scs">${cats.map(c=>{const T=TABS.find(t=>t[0]===c);if(!T)return"";const ck="c:"+c,subs=T[2]||[];
   return `<div class="scp${sideOpen.has(ck)?" open":""}"><div class="srw">${tog(ck,c,subs.length>0)}${item(`data-sc="${c}"`,tab===c&&!sub,c,(TICON[c]||["","#c9a24a"])[1],c,n(e=>T[1](e)),"sc")}</div>${subs.length?`<div class="sss">${subs.map(([s,f])=>item(`data-sc="${c}" data-ss="${esc(s)}"`,tab===c&&sub===s,"","",s,n(e=>T[1](e)&&f(e)),"ss")).join("")}</div>`:""}</div>`}).join("")}</div></div>`}).join("")};
const keepSel=()=>{for(const r of document.querySelectorAll("#tabs,#nyrow .nyb")){const b=r.querySelector("[aria-selected=true],[aria-pressed=true]");if(b&&r.scrollWidth>r.clientWidth+2){const x=b.getBoundingClientRect(),y=r.getBoundingClientRect();r.scrollLeft+=x.left-y.left-(y.width-x.width)/2}}};
const VD_FAV_KEY="yaoyorozu-favorites-v1",VD_BOOKMARK='<svg viewBox="0 0 24 28" aria-hidden="true"><path d="M5 2H19V25L12 19L5 25Z"/></svg>';
let vdFavorites=new Set(),vdFavMode=false,vdStorageOK=true;
try{const a=JSON.parse(localStorage.getItem(VD_FAV_KEY)||"[]");if(Array.isArray(a))vdFavorites=new Set(a.filter(x=>typeof x==="string"))}catch(_){vdStorageOK=false}
const vdFavButton=e=>`<button type="button" class="vd-bookmark vd-detail-fav" data-vd-fav="${esc(e.id)}" aria-pressed="${vdFavorites.has(e.id)}" aria-label="${vdFavorites.has(e.id)?"お気に入り解除":"お気に入り登録"}" title="${vdFavorites.has(e.id)?"お気に入り解除":"お気に入り登録"}">${VD_BOOKMARK}</button><span class="vd-storage" role="status" ${vdStorageOK?"hidden":""}>端末に保存できません</span>`;
/* スマートフォン版の画面下メニュー：いま見ている場所を示す */
const spNavSync=()=>{const n=$("spnav");if(!n)return;const fav=vdFavMode&&!location.hash.slice(1);document.body.classList.toggle("vd-fav",fav);
 n.querySelector("[data-spnav=zukan]").toggleAttribute("aria-current",!fav);if(!fav)n.querySelector("[data-spnav=zukan]").setAttribute("aria-current","page");
 n.querySelector("[data-spnav=fav]").setAttribute("aria-pressed",String(fav))};
const vdSyncFav=()=>{$("fav-open").setAttribute("aria-pressed",String(vdFavMode));spNavSync();document.querySelectorAll("[data-vd-fav]").forEach(b=>{const yes=vdFavorites.has(b.dataset.vdFav),label=yes?"お気に入り解除":"お気に入り登録";b.setAttribute("aria-pressed",String(yes));b.setAttribute("aria-label",label);b.title=label});document.querySelectorAll(".vd-storage").forEach(b=>b.hidden=vdStorageOK)};
const vdLeaveFav=()=>{vdFavMode=false;vdSyncFav()};
const vdScrollFav=()=>window.scrollTo(0,0);
const CARD_BATCH_SIZE=36;
let cardObserver=null;
const stopCardObserver=()=>{cardObserver?.disconnect();cardObserver=null};
let cardsShown=0; /* 表示済みの件数（一覧に戻ったときの位置の復元に使う） */
const renderCardBatches=(entries,min=0)=>{
 stopCardObserver();
 const cards=$("cards"),more=$("cards-more"),sp=isSP(),size=sp?60:CARD_BATCH_SIZE;
 cards.classList.toggle("rows",sp);
 let shown=0;
 const append=()=>{
  const next=entries.slice(shown,Math.max(shown+size,min));min=0;
  cards.insertAdjacentHTML("beforeend",next.map(e=>catalogCard(e)).join(""));
  shown+=next.length;cardsShown=shown;
  more.hidden=shown>=entries.length;
  if(more.hidden){
   if(document.activeElement===more)cards.lastElementChild?.focus({preventScroll:true});
   stopCardObserver();
  }
 };
 cards.innerHTML="";
 more.classList.remove("auto-load");
 more.onclick=append;
 append();
 if(!more.hidden&&typeof IntersectionObserver==="function"){
  const observer=new IntersectionObserver(([entry])=>{
   if(cardObserver!==observer||!entry.isIntersecting)return;
   observer.unobserve(more);
   append();
   if(!more.hidden)observer.observe(more);
  },{rootMargin:sp?"0px 0px 1200px":"0px 240px 480px"});
  cardObserver=observer;
  more.classList.add("auto-load");
  observer.observe(more);
 }
};
/* 詳細画面から一覧に戻ったとき、同じ条件なら表示件数とスクロール位置を戻す（router.js） */
let listPos=null,listMinNext=0;
const listSig=()=>JSON.stringify([grp,tab,sub,sub2,q,gs,ga,gn,vdFavMode]);
const list=()=>{const min=listMinNext;listMinNext=0;
 {const sq=$("spq");if(sq&&document.activeElement!==sq&&sq.value!==q)sq.value=q;const nq=$("nq");if(nq&&document.activeElement!==nq&&nq.value!==q)nq.value=q;const n=gs.length+ga.length+(gn?1:0);[$("spcond"),$("ncond")].forEach(sc=>{if(sc){sc.querySelector("small").textContent=n?String(n):"";sc.classList.toggle("on",!!n)}})}
 $("mood-story").innerHTML=moodStory();
 const r=vdFavMode?favoriteEntries():selected();
 listEntries=r;
 renderCollection();
 $("active").innerHTML=!vdFavMode&&(q.trim()||gs.length||ga.length||gn)?`<div class="actb">${gn?`<button data-rmn>${esc(gn)}<b>×</b></button>`:""}${q.trim()?`<button data-rm="q">「${esc(q.trim())}」<b>×</b></button>`:""}${ga.map(g=>`<button data-rma="${esc(g)}">属性：${esc(g)}<b>×</b></button>`).join("")}${gs.map(g=>`<button data-rm="${esc(g)}">${esc(g)}<b>×</b></button>`).join("")}<button class="actm" data-open-s>条件を変える</button></div>`:"";
 $("count").textContent=vdFavMode?`お気に入り（${r.length}）`:`${gn?gn+"／":""}${good?good+"／":""}${selLabel()}（${r.length}）`;
 document.querySelectorAll(".egrid button").forEach(x=>x.classList.toggle("on",x.dataset.eg===good));
 {const sh=$("show");if(typeof paintTop==="function"&&sh&&sh.dataset&&sh.dataset.g!==good){sh.dataset.g=good;paintTop()}}
 $("mzban").innerHTML=!vdFavMode&&SHOWMORE&&(tab==="すべて"||tab==="曼荼羅")&&!q.trim()?`<div class="mzban"><b>両界曼荼羅の地図</b><span>タップでほとけを探せる</span><div><a href="#kongokai">金剛界 →</a><a href="#taizokai">胎蔵界 →</a></div></div>`:"";
 const tarotVisible=!vdFavMode&&tab==="タロットカード";
 $("tarot-draw").hidden=!tarotVisible;
 if(tarotVisible&&!$("tarot-draw").innerHTML)$("tarot-draw").innerHTML=tarotDrawMarkup();
 const s2=!vdFavMode?fortuneSub2(tab,sub):[];
 $("tarot-list-filters").innerHTML=s2.length?`<div class="tarot-filters" role="group" aria-label="${esc(sub)}の内訳">${[["すべて",()=>true],...s2].map(([n,f])=>{const v=n==="すべて"?"":n;const c=nyPool().filter(e=>curTab()[1](e)&&curTab()[2].find(x=>x[0]===sub)[1](e)&&f(e)).length;return `<button type="button" data-sub2="${esc(v)}" aria-pressed="${v===sub2}">${n}<small>${c}</small></button>`}).join("")}</div>`:"";
 const ptab=!vdFavMode&&tab==="元素"&&r.length>0;$("cards").classList.toggle("ptab-on",ptab);
 if(ptab){stopCardObserver();$("cards").classList.remove("rows");$("cards-more").hidden=true;$("cards").innerHTML=periodicTable(new Set(r.filter(e=>e.fortune).map(e=>e.fortune.item.z)));fitPtab()}else renderCardBatches(r,min);
 if(!r.length&&!vdFavMode)$("cards").innerHTML=emptySearchMarkup();
 if(vdFavMode&&!r.length)$("cards").innerHTML='<p class="empty">お気に入りはまだありません。</p>';
 for(const b of $("goods").children)b.setAttribute("aria-pressed",b.dataset.g===good);
 {const ny=$("nyrow");if(ny){ny.hidden=false;
  for(const b of ny.querySelectorAll("button[data-ny]"))b.setAttribute("aria-pressed",b.dataset.ny===gn);keepSel()}}};
const heroBg=()=>{let st="";const R=(a,b)=>a+Math.random()*(b-a);for(let i=0;i<90;i++)st+=`<circle cx="${R(0,1200).toFixed(0)}" cy="${R(0,600).toFixed(0)}" r="${R(.6,2.2).toFixed(1)}" fill="#fff" opacity="${R(.35,1).toFixed(2)}"${i%6?"":` class="tw" style="animation-delay:${R(0,4).toFixed(1)}s"`}/>`;
 let rays="";for(let i=0;i<28;i++){const a=i*Math.PI*2/28,w=.05;rays+=`<path d="M0 0L${(Math.cos(a-w)*1400).toFixed(0)} ${(Math.sin(a-w)*1400).toFixed(0)}L${(Math.cos(a+w)*1400).toFixed(0)} ${(Math.sin(a+w)*1400).toFixed(0)}Z"/>`}
 const cl=(x,y,k,o)=>`<g opacity="${o}" transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="120" ry="34"/><ellipse cx="-60" cy="-18" rx="60" ry="34"/><ellipse cx="40" cy="-26" rx="70" ry="42"/><ellipse cx="100" cy="-6" rx="50" ry="26"/></g>`;
 return `<svg class="hbg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="hsun" cx="50%" cy="20%" r="75%"><stop offset="0" stop-color="#5a3e10"/><stop offset=".35" stop-color="#2a1c08"/><stop offset="1" stop-color="#0b0907"/></radialGradient><radialGradient id="hsg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4d0" stop-opacity=".85"/><stop offset=".3" stop-color="#e8b850" stop-opacity=".45"/><stop offset="1" stop-color="#c99a30" stop-opacity="0"/></radialGradient><linearGradient id="hnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07061a"/><stop offset=".6" stop-color="#1a1236"/><stop offset="1" stop-color="#2e1a3e"/></linearGradient><radialGradient id="hmist" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9a6ad0" stop-opacity=".35"/><stop offset="1" stop-color="#9a6ad0" stop-opacity="0"/></radialGradient></defs>
 <g class="li"><rect width="1200" height="600" fill="url(#hsun)"/><g class="rays" transform="translate(600 110)" fill="#e8c060" opacity=".1">${rays}</g><circle cx="600" cy="110" r="190" fill="url(#hsg)"/><g fill="#c9a24a" opacity=".12">${cl(170,540,1.3,.9)}${cl(1030,560,1.5,.9)}${cl(620,610,1.8,.95)}${cl(380,470,.8,.6)}${cl(860,480,.9,.6)}</g></g>
 <g class="sh"><rect width="1200" height="600" fill="url(#hnight)"/>${st}<g transform="translate(1120 70)"><circle r="46" fill="#f6eecf"/><circle cx="20" cy="-10" r="43" fill="#0c0a20"/></g><ellipse cx="250" cy="560" rx="420" ry="120" fill="url(#hmist)"/><ellipse cx="950" cy="580" rx="460" ry="110" fill="url(#hmist)"/></g></svg>`};
const KINSHIP_ENABLED=false;
const KINSHIP_HASH="#kinship-chart";
const isKinshipRoute=()=>KINSHIP_ENABLED&&location.hash===KINSHIP_HASH;
const kinshipBirth={
 kagutsuchi:"伊邪那美命から",
 amaterasu:"伊邪那岐命の左目から",
 tsukuyomi:"伊邪那岐命の右目から",
 susanoo:"伊邪那岐命の鼻から"
};
const kinshipCard=(id,label="")=>{
 const entry=id?byId[id]:null;
 const portrait=entry&&(entry.real||(entry.img&&entry.img.replace(".webp","_l.webp")));
 const name=entry?entry.name.replace(/（.*$/,""):label;
 const birth=kinshipBirth[id];
 const contents=`<span class="kin-portrait" aria-hidden="true">${portrait?`<img src="${esc(U(portrait))}" alt="" loading="lazy" decoding="async">`:`<span class="kin-mark">${esc(entry?.ch||name[0])}</span>`}</span>
  <strong>${esc(name)}</strong>${birth?`<span class="kin-birth">${esc(birth)}</span>`:""}`;
 return entry?`<a class="kin-node" data-kind="${esc(kd(entry))}" href="#${esc(entry.id)}">${contents}</a>`:`<div class="kin-node" data-kind="神">${contents}</div>`;
};
const kinshipOrigins=[
 "amenominakanushi","takamimusubi","kamimusubi","umashiashikabi","amenotokotachi"
];
const kinshipGenerations=[
 [["kuninotokotachi"]],
 [[null,"豊雲野神"]],
 [[null,"宇比地邇神"],[null,"須比智邇神"]],
 [[null,"角杙神"],[null,"活杙神"]],
 [[null,"意富斗能地神"],[null,"大斗乃弁神"]],
 [[null,"淤母陀琉神"],[null,"阿夜訶志古泥神"]]
];
const kinshipDescendantRow=(classes,cards)=>`<div class="kin-descendant-row ${classes}">${cards.map(([id,label])=>`<div>${kinshipCard(id,label)}</div>`).join("")}</div>`;
const kinshipDescendants=()=>`
 <div class="kin-descent-stem kin-descent-first"></div>
 ${kinshipDescendantRow("kin-couple kin-couple-first",[["ninigi"],["konohana"]])}
 <div class="kin-descent-stem kin-descent-couple-first"></div>
 ${kinshipDescendantRow("kin-sibling-row kin-four-children kin-hoori-family",[["hoderi"],[null,"火須勢理命"],["hoori"],["toyotamahime"]])}
 <div class="kin-descent-stem kin-descent-hoori"></div>
 ${kinshipDescendantRow("kin-couple kin-couple-last",[["tamayori"],["ugaya"]])}
 <div class="kin-descent-stem kin-descent-couple-last"></div>
 ${kinshipDescendantRow("kin-sibling-row kin-four-children",[[null,"五瀬命"],[null,"稲氷命"],[null,"御毛沼命"],["jimmu"]])}`;
const kinshipMarkup=()=>`<section class="band kinship" aria-labelledby="kinship-heading"><div class="wrap">
 <h2 id="kinship-heading">家系図</h2>
 <div class="kin-zoom" role="group" aria-label="家系図の表示倍率">
  <button type="button" data-kin-zoom="-10" aria-label="縮小">−</button>
  <button type="button" data-kin-zoom="100" aria-label="表示倍率を100%に戻す"><output id="kin-zoom-level" aria-live="polite">100%</output></button>
  <button type="button" data-kin-zoom="10" aria-label="拡大">＋</button>
 </div>
 <div class="kin-viewport" id="kin-viewport" tabindex="0" role="region" aria-label="家系図。枠内をスクロールできます">
 <div class="kin-sheet" id="kin-sheet">
  <section class="kin-era"><h3>天地のはじまり · 別天神</h3>
  <ol class="kin-origins">${kinshipOrigins.map(id=>`<li>${kinshipCard(id)}</li>`).join("")}</ol></section>
  <section class="kin-era"><h3>神世七代</h3>
  <ol class="kin-generations">${kinshipGenerations.map((group,i)=>`<li><span>第${i+1}代</span><div>${group.map(([id,name])=>kinshipCard(id,name)).join("")}</div></li>`).join("")}</ol>
  <p>第7代</p>
  <div class="kin-family">
  <div class="kin-pair">
   <div>${kinshipCard("izanagi")}</div>
   <div>${kinshipCard("izanami")}</div>
  </div>
  <div class="kin-shared-child" aria-label="伊邪那岐命と伊邪那美命の子">
   <div>${kinshipCard("kagutsuchi")}</div>
  </div>
  <ul class="kin-children" aria-label="伊邪那岐命の禊で生まれた三貴子">
   <li>${kinshipCard("amaterasu")}
    <ul class="kin-line" aria-label="天照大御神の系譜">
     <li>${kinshipCard("oshihomimi")}</li>
    </ul>
   </li>
   <li>${kinshipCard("tsukuyomi")}</li>
   <li>${kinshipCard("susanoo")}</li>
  </ul>${kinshipDescendants()}</div></section>
  <p class="kin-source">國學院大學『古事記』解説 ／ <a href="https://kojiki.kokugakuin.ac.jp/wp-content/uploads/2025/03/01-Studies-on-the-Kojiki-Chapter-1-Heaven-and-Earth-First-Become-Active.pdf">天地のはじまり</a> ／ <a href="https://kojiki.kokugakuin.ac.jp/wp-content/uploads/2025/03/02-Studies-on-the-Kojiki-Chapter-2-The-Seven-Generations-of-the-Age-of-Deities.pdf">神世七代</a> ／ <a href="https://kojiki.kokugakuin.ac.jp/shinmei/izanakinokami/">禊</a> ／ <a href="https://kojiki.kokugakuin.ac.jp/shinmei/masakatsuakatsukachihayahiamenooshihomiminomikoto/">誓約・天孫降臨</a> ／ <a href="https://kojiki.kokugakuin.ac.jp/about-kojiki/outline/">神武天皇まで</a></p>
 </div></div></div></section>`;
const bindKinshipZoom=()=>{
 const viewport=$("kin-viewport"),sheet=$("kin-sheet"),level=$("kin-zoom-level");
 const controls=viewport.previousElementSibling;
 let zoom=100;
 const setZoom=value=>{
  const next=Math.max(60,Math.min(160,value));
  const ratio=next/zoom;
  const left=(viewport.scrollLeft+viewport.clientWidth/2)*ratio-viewport.clientWidth/2;
  const top=(viewport.scrollTop+viewport.clientHeight/2)*ratio-viewport.clientHeight/2;
  zoom=next;
  sheet.style.zoom=zoom/100;
  level.value=zoom+"%";
  viewport.scrollLeft=left;viewport.scrollTop=top;
  controls.querySelector('[data-kin-zoom="-10"]').disabled=zoom===60;
  controls.querySelector('[data-kin-zoom="10"]').disabled=zoom===160;
 };
 controls.addEventListener("click",event=>{
  const button=event.target.closest("[data-kin-zoom]");
  if(!button)return;
  const step=Number(button.dataset.kinZoom);
  setZoom(step===100?100:zoom+step);
 });
};
/* Ko-fi の公式ウィジェット（Widget_2.js）。ページは書き換えて表示するので、公式の書き方（draw＝その場に書き出す）ではなく、読み込んだあとに getHTML() で返る HTML を枠に入れる。スクリプトは一度だけ、トップを開いたときに読み込む */
let kofiLoading=false;
const kofiDraw=()=>{const slot=$("kofi-slot");if(!slot||typeof kofiwidget2==="undefined")return;try{kofiwidget2.init("Donate","#000000","S0K72CLDUK");slot.innerHTML=kofiwidget2.getHTML()}catch(err){}};
const kofiMount=()=>{if(typeof kofiwidget2!=="undefined"){kofiDraw();return}
 if(kofiLoading)return;kofiLoading=true;const sc=document.createElement("script");sc.src="https://storage.ko-fi.com/cdn/widget/Widget_2.js";sc.async=true;sc.onload=kofiDraw;sc.onerror=()=>{kofiLoading=false};document.head.appendChild(sc)};
const top=(showKinship=false)=>{
 const d=new Date(),td=E[(d.getFullYear()*372+d.getMonth()*31+d.getDate())%E.length];
 $("app").innerHTML=`<div class="morning">
<canvas id="mountains" aria-hidden="true"></canvas>
<div class="kofi-slot" id="kofi-slot"></div>
<p class="zukan-total" id="zukan-total" aria-label="登録数 ${E.length.toLocaleString()} 件"><span class="zt-label">登録数</span><b class="zt-num">${E.length.toLocaleString()}</b><span class="zt-unit">件</span></p>
<button type="button" id="mood-random" class="goen-btn"><span class="goen-glow" aria-hidden="true"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg><span>今日のご縁</span></button>
<div class="morning-copy">
<small>YAOYOROZU　/　ENCYCLOPEDIA</small>
<h1>${SITE_NAME}</h1>
<p>For your wonder</p>
<form class="spsearch" id="spsearch" role="search" action="#"><div class="wrap"><label class="spq"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><input id="spq" type="search" enterkeyhint="search" autocomplete="off" placeholder="名前・よみ・キーワード" aria-label="名前・よみ・キーワードで探す" value="${esc(q)}"></label><button type="submit" class="spgo" id="spgo">検索</button><button type="button" class="spcond" id="spcond" data-open-s aria-label="カテゴリ・属性・テーマで絞り込む"><span class="spc-sp">絞り込み</span><span class="spc-pc">詳細検索</span><small></small></button></div></form>
</div></div>
<div id="nyrow" aria-label="気持ちや願いから探す" role="group">${needPicker("top",gn)}<div id="mood-story" aria-live="polite"></div></div>
<section id="collection" hidden aria-label="お気に入り">
 <div class="art-heading"><h2>お気に入り</h2><button type="button" data-spnav="zukan">図鑑に戻る →</button></div>
 <div class="art-row"></div>
</section>
<div class="catalog-title" aria-hidden="true"></div>

<div class="tabbar"><div class="wrap"><div class="tabs" id="tabs" role="tablist" aria-label="種類"></div></div></div>
<div class="band listtop" style="padding-top:0" ${showKinship?"hidden":""}><div class="wrap fl lgrid">
<aside class="side" id="side" aria-label="カテゴリ"></aside><div class="lmain">
<div id="subtabs"></div>
<details class="gfilter" open hidden><summary>ご利益でしぼりこむ</summary><div class="chips" id="goods" style="margin-top:10px">${GOOD.map(g=>`<button data-g="${g}">${g}</button>`).join("")}</div></details>
<div id="mzban"></div><div id="active"></div><section id="tarot-draw" aria-labelledby="tarot-draw-heading" hidden></section><h2 id="count" style="margin-top:8px"></h2>
<div id="tarot-list-filters"></div>
<div class="cards" id="cards"></div>
<button type="button" id="cards-more" aria-controls="cards" hidden>さらに表示</button>
</div></div></div>${showKinship?kinshipMarkup():""}`;
 kofiMount();
 renderTabs();
 paintLandscape();
 $("side").addEventListener("click",e=>{let b=e.target.closest("button");if(!b)return;
  /* 選択中の分類をもう一度押したら、その枝を開閉する */
  let tg=b.dataset.tg!==undefined?b:null;
  if(!tg&&b.getAttribute("aria-current")==="true"&&b.dataset.ss===undefined)tg=b.parentNode.querySelector(".stg");
  if(tg){b=tg;const k=b.dataset.tg,o=!sideOpen.has(k);o?sideOpen.add(k):sideOpen.delete(k);const p=b.closest(".sgp,.scp");p&&p.classList.toggle("open",o);b.setAttribute("aria-expanded",o);return}
  vdLeaveFav();if(b.dataset.sc!==undefined){const on=b.getAttribute("aria-current")==="true";if(on){tab=b.dataset.ss?b.dataset.sc:"すべて";sub=""}else{tab=b.dataset.sc;grp=grpOf(tab);sub=b.dataset.ss||""}}else{const on=b.getAttribute("aria-current")==="true";grp=on?"すべて":b.dataset.sg;tab="すべて";sub=""}sub2="";save();if(showKinship){location.hash="";return}renderTabs();list();const c=$("count");c&&c.getBoundingClientRect().top<0&&c.scrollIntoView({block:"start"})});
 $("tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;if(KINSHIP_ENABLED&&b.hasAttribute("data-kinship")){location.hash=KINSHIP_HASH;return}vdLeaveFav();grp=b.dataset.g===grp&&tab==="すべて"&&grp!=="すべて"?"すべて":b.dataset.g;tab="すべて";sub="";sub2="";save();if(showKinship){location.hash="";return}renderTabs();list()});
 {let t=0;const sq=$("spq");const run=()=>{clearTimeout(t);if(q===sq.value)return;vdLeaveFav();q=sq.value;list()};
  sq.addEventListener("input",()=>{clearTimeout(t);t=setTimeout(run,250)});
  $("spsearch").addEventListener("submit",ev=>{ev.preventDefault();
   if($("mountains")){
    vdLeaveFav();q=sq.value;grp="すべて";tab="すべて";sub="";sub2="";gn="";setA([]);setG([]);save();renderTabs();list();sq.blur();const c=$("count");c&&c.scrollIntoView({behavior:"smooth",block:"start"});return}
   run();sq.blur()})}
 $("subtabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.classList.contains("more-types"))return;vdLeaveFav();if(b.dataset.c!==undefined){tab=b.dataset.c!==tab?b.dataset.c:"すべて";sub=""}else sub=b.dataset.s&&b.dataset.s!==sub?b.dataset.s:"";sub2="";save();renderTabs();list();
  const attr=b.hasAttribute("data-c")?"data-c":"data-s";
  $("subtabs").querySelector("["+attr+"][aria-pressed=true]")?.focus({preventScroll:true});
 });
 $("tarot-draw").addEventListener("click",event=>{
  const reset=event.target.closest("[data-tarot-reset]");
  const slot=event.target.closest("[data-tarot-draw-slot]");
  if(!reset&&!slot)return;
  const index=reset?0:Number(slot.dataset.tarotDrawSlot);
  if(reset)tarotSpread.fill(null);else drawTarotSlot(index);
  $("tarot-draw").innerHTML=tarotDrawMarkup();
  $("tarot-draw").querySelector(reset?'[data-tarot-draw-slot="0"]':`[data-tarot-result-slot="${index}"]`)?.focus({preventScroll:true});
 });
 $("tarot-list-filters").addEventListener("click",event=>{
  const button=event.target.closest("[data-sub2]");
  if(!button)return;
  sub2=button.dataset.sub2;
  paintTop();list();
  $("tarot-list-filters").querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
 });
 $("mood-random").addEventListener("click",ev=>{const btn=ev.currentTarget;if(Date.now()-(+btn.dataset.busy||0)<2500)return;btn.dataset.busy=Date.now();btn.classList.remove("go");const ids=[...MSG_IDS].filter(id=>dataById.has(id));if(!ids.length)return;const id=ids[Math.floor(Math.random()*ids.length)];prefetchDetail(id);
  const go=()=>{vdLeaveFav();pendingChapter="心に寄せて";location.hash="#"+id};
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){go();return}
  /* 演出：ボタンから光が広がり、画面が淡く光ってから遷移する */
  btn.classList.add("go");const r=btn.getBoundingClientRect(),fx=document.createElement("div");fx.className="goen-flash";fx.style.setProperty("--x",(r.left+r.width/2)+"px");fx.style.setProperty("--y",(r.top+r.height/2)+"px");document.body.append(fx);
  setTimeout(()=>{go();setTimeout(()=>fx.remove(),700)},650)});
 $("nyrow").addEventListener("click",e=>{if(toggleNeed(e))return;const b=e.target.closest("button[data-ny]");if(!b)return;gn=gn===b.dataset.ny?"":b.dataset.ny;renderTabs();list();if(gn)($("mood-story").firstElementChild||$(vdFavMode?"collection":"count")).scrollIntoView({block:"center"})});
 $("cards").addEventListener("click",e=>{const relax=e.target.closest("[data-empty-relax]");if(!relax&&!e.target.closest("[data-empty-reset]"))return;if(!relax)q="";sub=sub2="";gn="";setG([]);setA([]);grp=tab="すべて";save();renderTabs();list()});
 $("goods").addEventListener("click",e=>{const b=e.target.closest("button");if(b){good=good===b.dataset.g?"":b.dataset.g;list()}});
 if(good)$("goods").parentElement.open=true;
 if(showKinship)bindKinshipZoom();else list();};

