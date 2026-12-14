/* ---------- entry page ---------- */
const SHOWMORE=false; /* 説明文・豆知識・つながり・出典・真言・お経・曼荼羅を表示する場合は true */
const ASTRO={"sun":"自己表現・生命力・意志","moon":"感情・心の安らぎ・母性","mercury":"知性・コミュニケーション・学び","venus":"愛・美・調和","mars":"行動力・情熱・闘争心","jupiter":"発展・幸運・寛容","saturn":"試練・責任・忍耐","uranus":"変革・独創性・自由","neptune":"夢・直感・霊性","pluto":"死と再生・根本的な変容"};
const MATH={"n1":"自然数のはじまり。どんな数にかけても値を変えない","n2":"最小の素数で、ただ一つの偶数の素数","n3":"素数。多角形をつくる最小の辺の数","n4":"2の2乗（平方数）で、最小の合成数","n5":"素数。正五角形の対角線と辺の比は黄金比","n6":"最小の完全数（1＋2＋3＝6）","n7":"素数","n8":"2の3乗（立方数）。フィボナッチ数の一つ","n9":"3の2乗（平方数）。各位の数の和で9の倍数か判定できる","n13":"素数。フィボナッチ数の一つ","n108":"2²×3³。正五角形の一つの内角は108°","n666":"1から36までの和（三角数）"};
const NUMER={"n1":"始まり・自立・リーダーシップ","n2":"協調・パートナーシップ・感受性","n3":"創造・表現・喜び","n4":"安定・努力・土台","n5":"自由・変化・冒険","n6":"愛・責任・調和","n7":"探求・内省・精神性","n8":"豊かさ・力・達成","n9":"完成・博愛・手放し"};
const culture=e=>{const k=kd(e),c=(e.facts[0]&&e.facts[0][1])||"",t=e.tags,T=TABS.find(x=>x[0]===k),S=T&&T[2].find(x=>x[1](e)),sn=S?S[0]:"";
 if(k==="神"){if(e.tags.includes("人神"))return /中国/.test(c)||e.tags.includes("中国神話")?"中国（人神信仰・民間信仰）":"日本（人神信仰）";if(/神仏習合/.test(c))return "日本（神仏習合）";if(/民間信仰/.test(c))return "日本（民間信仰）";if(sn==="日本神話")return "日本（神道・日本神話）";if(sn==="インド神話")return "インド（ヒンドゥー教）";if(sn==="中国神話")return "中国（道教・民間信仰）";if(t.includes("スラヴ神話"))return "スラヴ神話";if(t.includes("アイヌ神話"))return "アイヌの信仰・伝承";if(t.includes("フィンランド神話"))return "フィンランド神話";if(t.includes("アルメニア神話"))return "古代アルメニア";if(t.includes("ヒッタイト神話"))return "古代アナトリア（ヒッタイト・フルリ）";if(t.includes("フェニキア神話"))return "古代フェニキア";if(t.includes("朝鮮神話"))return "朝鮮の神話・民間信仰";if(t.includes("アボリジニ神話"))return "オーストラリア先住民の伝承";if(t.includes("イヌイット神話"))return "イヌイットの伝承";if(t.includes("東南アジア神話"))return "東南アジアの神話・伝承";if(t.includes("バルト神話"))return "バルト神話";if(t.includes("カナン神話"))return "古代カナン（ウガリット）";if(t.includes("北米先住民"))return "北米先住民の伝承";if(t.includes("ペルシャ神話"))return "古代ペルシャ（ゾロアスター教）";if(t.includes("アフリカ神話"))return "アフリカの神話・伝承";if(t.includes("ポリネシア"))return "ポリネシアの神話";if(t.includes("中南米・太平洋"))return c.replace(/の神.*$/,"")||"中南米・太平洋";return sn&&sn!=="その他"?sn:(t.find(x=>/神話/.test(x))||"")}
 if(k==="仏")return /祖師/.test(c)?"仏教（祖師・高僧への信仰）":/お経/.test(c)?"仏教（経典）":/密教|曼荼羅|明王/.test(c+t.join(""))?"仏教（密教）":"仏教";
 if(k==="天使")return t.some(x=>/イスラム/.test(x))?"ユダヤ教・キリスト教・イスラム教":"ユダヤ教・キリスト教";
 if(k==="悪魔")return {"ソロモン72柱":"西洋魔術（ゴエティア）","キリスト教悪魔":"キリスト教","グリモワール系":"西洋魔術（魔導書）","堕天使":"ユダヤ教・キリスト教","世界の悪魔":"世界の伝承"}[sn]||"";
 if(k==="妖怪")return {"日本妖怪":"日本の民間伝承","中国妖怪":"中国の伝承","欧州妖精":"ヨーロッパの民間伝承","都市伝説":"現代の都市伝説","精霊":"西洋の伝承・錬金術"}[sn]||"";
 if(k==="神獣・霊獣")return sn==="西洋"?"西洋の神話・伝承":"東アジアの神話・伝承";
 if(k==="神使")return "日本の神社信仰";if(k==="花")return t.includes("仏教の花")?"仏教":t.includes("日本の花")?"日本の文化・信仰":"世界の神話・伝承";if(k==="惑星")return "天文学（太陽系）";if(k==="星座")return "西洋占星術";if(k==="パワーストーン")return "鉱物・石の文化";if(k==="宇宙的存在")return "天文学／スピリチュアル思想";if(k==="音・周波数")return t.includes("スピリチュアル")?"スピリチュアル思想（科学的な裏付けなし）":t.includes("宗教")?"物理学（音響）／宗教・文化":"物理学";if(k==="チャクラ")return "インドのヨーガ・タントラ／近代スピリチュアル思想";if(k==="気・オーラ"||k==="図形"){const v=(e.facts.find(f=>/^(伝わる文化|ゆかりの思想)$/.test(f[0]))||[])[1];return v||""}if(k==="神具・法具")return t.includes("法具")?"仏教（密教など）":"日本（神道）";if(k==="縁起物")return t.includes("日本の縁起物")?"日本の民間信仰":"世界の民間信仰";
 return ""};
const relList=e=>{const g=e.rel||[];const use=g.length>1&&Array.isArray(g[0][1])&&g[0][1].length>8?g.slice(1):g;const o=[],seen=new Set([e.id]);
 for(const [,a] of use)for(const it of a||[]){const id=it[2];if(id&&byId[id]&&!seen.has(id)){seen.add(id);o.push(it)}}
 return o.slice(0,6).map(([n,,id])=>`<a class="rl" href="#${id}">${esc(n)}</a>`).join("")};
let PSHOWN=new Set(); /* 基本情報に表示した facts の値（詳細情報での重複表示を避ける） */
const profile=e=>{const src=PROF[e.id]||e.facts;const k=kd(e);PSHOWN=new Set();const pick=(re,n=2)=>{const o=[];for(const [a,v] of src)if(re.test(a)&&v&&v!=="@keys"&&!o.includes(v))o.push(v);const r=o.slice(0,n);r.forEach(v=>PSHOWN.add(v));return r.join("／")};
 const T=TABS.find(t=>t[0]!=="すべて"&&t[1](e)),S=T&&T[2].find(x=>x[1](e));const cl=T?(T[0]+(S?"／"+S[0]:"")):e.kind;
 const al=[];for(const [a,v] of src)if(/^(別名|呼び名|別の書き方|ローマでの名|アッカド語名|シュメール名|漢訳名|梵名|正式名|中国語|英語名|略称|和名)$/.test(a)&&v&&!al.includes(v)){al.push(v);PSHOWN.add(v)}const m=e.name.match(/（(.+?)）/);if(m&&!e.scriptType&&!["正義（概念）","ゼノン（ストア派）","空（くう）"].includes(e.name)&&!al.some(a=>a.includes(m[1])))al.unshift(m[1]);
 const symRe=k==="仏"?/^(シンボル|姿|姿・持ち物|武器|印)$/:/^(シンボル|姿|姿・持ち物|持ち物|武器|印)$/;let sym=pick(symRe);if(!sym&&SYM[e.id])sym=SYM[e.id];const ride=pick(/(乗りもの|乗り物|使い|神使|聖獣|お供)/);if(ride)sym=(sym?sym+"／":"")+"使い・乗り物："+ride;
 const chip=(a,cls)=>a.map(x=>`<a class="pk${cls}" href="#" data-go="${esc(x)}">${esc(x)}</a>`).join("");
 const X=[];const add=(l,v)=>{if(v)X.push([l,esc(v)])};
 if(k==="神"){add("神格",pick(/^(神格|司るもの|役割|表すもの|守るもの|正体)$/));if(e.kind==="神"){add("御神徳",e.keys.join("、"));add("主な神社",pick(/^(主な神社|信仰の中心|主な寺社)$/,1))}else add("信仰の中心",pick(/^(信仰の中心)$/,1))}
 else if(k==="仏"){add("尊格",(c=>{const m=c.match(/仏（(.+?)）/);return m?m[1]:""})((e.facts[0]&&e.facts[0][1])||""));add("功徳",e.keys.join("、"));if(e.shingon&&e.shingon[0])add("真言",e.shingon[0][1]);add("持物",pick(/^(持ち物|持物)$/,1))}
 else if(k==="天使"){add("階級",pick(/^(階級|位置づけ)$/,1));add("役割",pick(/^役割$/,1))}
 else if(k==="悪魔"){add("位階",pick(/^(地位|位階|ソロモン72柱)$/,1));add("伝承上の能力",pick(/^(力|能力|教えたとされるもの|もたらすもの|役割)$/))}
 else if(k==="妖怪"){add("出現地域",pick(/^(伝わる地域|すみか|出没|ゆかりの地|すむ場所|出る場所|現れる日|あらわれる時)$/));add("特徴",pick(/^(特徴|ふるまい|好物・弱点|弱点)$/));add("伝承",pick(/^(有名な話|伝承|伝説|言い伝え|昔話)$/,1))}
 else if(k==="神獣・霊獣"){add("特徴",pick(/^(特徴|性格|大きさ)$/));add("伝承上の能力",pick(/^(力|角の力|役割)$/));add("伝わる地域",pick(/^伝わる地域$/,1));add("方角",pick(/^方角$/,1))}
 else if(k==="惑星"){add("天体の特徴",(()=>{const o=[];for(const [l,v] of src)if(/^(特徴|大きさ|地球からの距離|1年（公転）|主な衛星|衛星)$/.test(l)&&o.length<2){o.push(l==="特徴"?v:l+"："+v);PSHOWN.add(v)}return o.join("／")})());add("占星術上の象徴",ASTRO[e.id])}
 else if(k==="星座"){add("期間のめやす",pick(/^誕生日のめやす$/,1));add("エレメント",pick(/^エレメント$/,1));add("守護星（占星術）",pick(/^守護星（占星術）$/,1));add("学名",pick(/^学名$/,1));add("見ごろ",pick(/^見ごろ$/,1));add("主な星",pick(/^主な星$/,1))}
 else if(k==="数字"){add("数学的性質",MATH[e.id]);add("数秘術上の象徴",NUMER[e.id])}
 else if(k==="神使"){add("仕える神",pick(/^仕える神$/,1));add("主な神社",pick(/^主な神社$/,1))}
 else if(k==="花"){add("季節",pick(/^季節$/,1));add("主な花言葉（諸説あり）",pick(/^主な花言葉（諸説あり）$/,1));add("ゆかりの神話・伝承",pick(/^ゆかりの神話・伝承$/,1))}
 else if(k==="パワーストーン"){add("鉱物",pick(/^(鉱物|鉱物名|鉱物・成り立ち|主な鉱物)$/,1));add("硬度",pick(/^(硬さ|硬度)$/,1));add("誕生石",pick(/^誕生石$/,1))}
 else if(k==="音・周波数"){add("科学的な事実",pick(/^科学的な事実$/,1));add("スピリチュアルでの説",pick(/^スピリチュアルでの説$/,1))}
 else if(k==="チャクラ"){add("位置（伝統）",pick(/^位置（伝統）$/,1));add("元素（伝統）",pick(/^元素（伝統）$/,1));add("色（近代の対応）",pick(/^色（近代の対応）$/,1))}
 else if(k==="気・オーラ"){add("考え方",pick(/^考え方$/,1));add("スピリチュアルでの説",pick(/^スピリチュアルでの説$/,1))}
 else if(k==="図形"){add("形",pick(/^形$/,1));add("スピリチュアルでの説",pick(/^スピリチュアルでの説$/,1))}
 else if(k==="神具・法具"){add("ゆかりの神仏",pick(/^ゆかりの神仏$/,1));add("使われる場面",pick(/^使われる場面$/,1))}
 else if(k==="縁起物"){add("ご利益（言い伝え）",pick(/^ご利益（言い伝え）$/,1));add("ゆかりの行事・場所",pick(/^ゆかりの行事・場所$/,1))}
 else if(k==="宇宙的存在"){add("実際の天体",pick(/^(本物の天体|実際の金星)$/,1));add("語られている説",pick(/^(説の内容|スピリチュアル)$/,1))}
 if(!X.length&&k==="悪魔")for(const label of ["名前の意味","由来","役割","特徴","登場","伝承"])add(label,pick(new RegExp("^"+label+"$"),1));
 if(e.scriptType&&e.scriptType!=="kana")add("文字名・転写",pick(/^文字名・転写$/,1));
 if(e.scriptType==="kana")add("カードの表記","読みの仮名");
 const region=entryRegion(e);
 const rows=[["名称",`<span class="nmw">${fitName(e.name,13)}</span>`],["読み方",esc(e.yomi)],["別名・異称",esc(al.join("、"))],["分類",esc(cl)],["系統・文化圏",esc(culture(e))],["国・地域",esc(region)],["属性",e.at.map(a=>`<a class="pk at" href="#" data-goa="${esc(a)}">${esc(a)}</a>`).join("")],["象徴",esc(e.shocho||"")],["概要",esc(e.short)],["シンボル・持ち物",esc(sym)],...X,
  ["テーマ",chip(e.en,"")+chip(e.sh," shd")],["関連項目",relList(e)]];
 return rows.filter(r=>r[1])};

const profileMarkup=e=>{
 const common=["分類","国・地域","系統・文化圏","別名・異称","属性","象徴","概要","シンボル・持ち物"];
 const other=["テーマ","関連項目"];
 const rows=profile(e);
 const commonRows=common.map(label=>rows.find(([key])=>key===label)).filter(Boolean);
 const otherRows=rows.filter(([key])=>other.includes(key));
 const specificRows=rows.filter(([key])=>!common.includes(key)&&!other.includes(key)&&key!=="名称"&&key!=="読み方");
 const group=(title,items,extraClass="")=>`<section class="prof-group${extraClass}"><h3>${esc(title)}</h3>${items.length?`<dl>${items.map(([key,value])=>`<dt>${esc(key)}</dt><dd>${value}</dd>`).join("")}</dl>`:"<p>表示できる固有情報はありません。</p>"}</section>`;
 return `<section class="facts prof"><h2 class="ptitle">基本情報</h2><div class="prof-groups">${group("共通プロフィール",commonRows)}${specificRows.length?group(kd(e)+"の固有プロフィール",specificRows):""}${otherRows.length?group("その他の情報",otherRows," prof-group--other"):""}</div><p class="pnote">※属性・象徴・テーマは、伝承や象徴をもとにした図鑑独自の解釈です。</p></section>`;
};

/* 詳細情報：既存データを DETAIL_SETS の項目へ振り分けて、開いた状態で表示（データのない項目は出さない） */
const detailsMarkup=e=>{const k=kd(e);const set=DETAIL_SETS[k]||DETAIL_SETS["神"];if(k==="タロットカード")return "";
 const used=new Set(set.flatMap(x=>x.slice(2)));const B={};const to=b=>used.has(b)?b:"trivia";
 const put=(b,x)=>{(B[to(b)]=B[to(b)]||[]).push(x)};
 if(e.lead)put("lead",["p",e.lead]);
 const fm=[...(DETAIL_FACT_CAT[k]||[]),...DETAIL_FACT];
 for(const [a,v] of e.facts||[]){if(a==="分類"||!v||v==="@keys"||PSHOWN.has(v))continue;const m=fm.find(([,re])=>re.test(a));put(m?m[0]:"trivia",["f",a,v])}
 for(const [h,b] of e.secs||[]){const m=DETAIL_SEC.find(([,re])=>re.test(h));put(m?m[0]:"trivia",["s",h,b])}
 if(k==="仏"&&e.shingon&&e.shingon.length)put("mantra",["h",`${e.shtitle?`<h4>${e.shtitle}</h4>`:""}<div class="mantras">${e.shingon.map(([l,t,m])=>`<div class="mantra" style="--c:${e.col}"><small>${l}</small><p class="mt">${t}</p><p class="mm">${m}</p></div>`).join("")}</div>${e.shnote?`<p class="note">${e.shnote}</p>`:""}`]);
 if(e.kyo&&e.kyo.length)put("mantra",["h",`<h4>${e.ktitle||"お経"}</h4><div class="kyo">${e.kyo.map(([a,b])=>`<div class="ky"><p class="ka">${a}</p><p class="kb">${b}</p></div>`).join("")}</div>`]);
 for(const [h,a] of e.rel||[])if(a&&a.length)put("related",["h",`<h4>${h}</h4><div class="rel">${a.map(relItem).join("")}</div>`]);
 if(e.src)put("source",["p",e.src]);
 const ex=DETAILS[e.id]||{};for(const b in ex)for(const [h,body] of ex[b])put(b,["s",h,body]);
 const body=xs=>{let o="",dl=[];const flush=()=>{if(dl.length)o+=`<dl>${dl.join("")}</dl>`;dl=[]};
  for(const x of xs){if(x[0]==="f"){dl.push(`<dt>${esc(x[1])}</dt><dd>${esc(x[2])}</dd>`);continue}flush();
   o+=x[0]==="p"?`<p>${x[1]}</p>`:x[0]==="s"?`<h4>${x[1]}</h4><div>${x[2]}</div>`:x[1]}
  flush();return o};
 /* 文字だけの短い項目（facts の行と出典）は1つの枠にまとめ、文章や関連リンクのある項目だけ個別の枠で出す */
 const box=(label,tag,inner,i)=>{const hd=`<span class="dtl-l">${esc(label)}</span>${tag?`<span class="dtl-tag">${esc(tag)}</span>`:""}`;
  /* スマートフォン版は長い項目を折りたたむ（最初の項目だけ開いておく） */
  return isSP()?`<details class="dtl-item dtl-fold"${i?"":" open"}><summary class="dtl-head">${hd}</summary><div class="dtl-body">${inner}</div></details>`:`<div class="dtl-item"><h3 class="dtl-head">${hd}</h3><div class="dtl-body">${inner}</div></div>`};
 const big=[],small=[];
 for(const [label,tag,...bs] of set){const xs=bs.flatMap(b=>B[b]||[]);if(!xs.length)continue;
  const short=bs.includes("source")||xs.every(x=>x[0]==="f");(short?small:big).push([label,tag,xs])}
 const items=big.map(([label,tag,xs],i)=>box(label,tag,body(xs),i)).join("")+(small.length?`<div class="dtl-item dtl-sum">${small.map(([label,tag,xs])=>`<div class="dtl-sub"><h4 class="dtl-subh"><span>${esc(label)}</span>${tag?`<span class="dtl-tag">${esc(tag)}</span>`:""}</h4>${body(xs)}</div>`).join("")}</div>`:"");
 return items?`<section class="dtl"><h2 class="ptitle">詳細情報</h2><div class="dtl-list">${items}</div><p class="pnote">※区分のタグは、宗教・神話・伝承・科学・占い・スピリチュアルなど情報の性質を示します。</p></section>`:""};

const realPrompt=e=>{const strip=x=>String(x).replace(/<[^>]+>/g,"");
 const subj=String(e.prompt||"").replace(/--ar\s*\S+/g,"").replace(/original design not based on[^.]*?game/gi,"").split("\n").filter(l=>!/^\s*(background|deep|palette|style|composition)/i.test(l)).join(", ").split(/[,.]\s*/).map(x=>x.trim()).filter(x=>x&&!/painting|style|illustration|engraving|carving|photograph|woodblock|gold leaf|pigment|sacred and dignified|solemn|respectful|reverent|rich colors|eerie|gory|luminous|no text|no seals|chiaroscuro|nihonga|ukiyo|gongbi|ink wash|ink and|relief|tomb|knotwork|storybook|atlas|velvet|studio light|aged washi|^text$|^sacred and serene$|no modern elements/i.test(x)).join(", ");
 const k=e.kind,buddha=k==="仏",scary=k==="悪魔"||k==="妖怪";
 return ["添付画像と同じ画風で描いてください。",`【描くもの】${e.name}　読み：${e.yomi}`,`【説明】${strip(e.short)}`,subj?`【特徴の参考】${subj}`:"",subj?"・【特徴の参考】の背景・乗りもの・まわりの物は描かず、この存在だけを描く":"",
 "・写実的で繊細なイラスト調、金箔のような光、やわらかな水彩の質感",
 "・ポーズは【特徴の参考】どおり（座った姿・立ち姿などはそのまま）、キャラクター1体のみ",
 "・構図は頭から足あたりまで",
 buddha?"・仏さまらしく半眼（目を半分閉じた）おだやかな表情、伝統的な仏像の装い・持ち物":"・その存在に合った年齢・性別・装いの見た目、落ち着いた表情",
 scary?"・神秘的で迫力はあるが、こわすぎない（血やグロテスクな表現なし）":"",
 "・背景なし（透過PNG）、縦長3:4、文字なし",
 "・特定の作品やキャラクターに似せない、実在の人物に似せない"].filter(Boolean).join("\n")};

const relItem=([n,s,id])=>id&&byId[id]?`<a href="#${id}">${esc(n)} →<small>${esc(s)}</small></a>`:`<span>${esc(n)}<small>${esc(s)}</small></span>`;
/* 詳細ページ上部のタイトル：カテゴリ名の行、印（図形はシンボル）。図鑑番号は表示しない */
const heroKicker=e=>{const k=kd(e),g=(typeof GROUPS!=="undefined"&&GROUPS.find(x=>x[1].includes(kindOf(e))))||null;
 return `<p class="kicker"><span class="kc">${esc(g?g[0]:k)}</span><span class="ks">${esc(k===e.kind?k:e.kind)}</span></p>`};
const heroStamp=e=>letterArt(e)|| (Object.hasOwn(symArt,e.id)?`<svg viewBox="30 24 160 160" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symArt[e.id]()}</svg>`:esc(e.ch));
const motifMask=k=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 28 28" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${cardDesign.glyph(k)}"/></svg>`)}")`;
const hexMix=(c1,c2,t)=>{const h=c=>{c=String(c||"#c9a24a").replace("#","");if(c.length===3)c=[...c].map(x=>x+x).join("");return [0,2,4].map(i=>parseInt(c.slice(i,i+2),16)||0)};const A=h(c1),B=h(c2);return "#"+A.map((v,i)=>Math.round(v*(1-t)+B[i]*t).toString(16).padStart(2,"0")).join("")};
const heroScene=e=>e.scriptType&&Object.hasOwn(letterOutlines,e.ch)?letterScene(e):typeof SC[e.id]==="function"?SC[e.id]():kz(e.id,"#100e12","#302533","#e7cb91",esc(e.ch||e.name[0]));
/* 詳細ページでは登録画像（ちび・リアル）を表示せず、仮イラストを出す（大日如来は専用の絵のまま） */
/* 参考画像（API で見つけた写真・美術品。手作りの画像ではないので、出典とライセンスを必ず添える） */
const refImgMarkup=e=>{const r=e.refimg;if(!r||!r.file)return"";const src=(typeof IMGS!=="undefined"&&IMGS[r.file])||r.file;const lic=r.license_url?`<a href="${esc(r.license_url)}" target="_blank" rel="noopener">${esc(r.license)}</a>`:esc(r.license||"");
 return`<section class="refimg"><h2>参考画像</h2><figure><img src="${src}" alt="${esc(e.name)}の参考画像" loading="lazy" decoding="async"><figcaption>${r.author?`${esc(r.author)} / `:""}${lic} / <a href="${esc(r.page_url)}" target="_blank" rel="noopener">${esc(r.source||"出典")}</a>${/BY/.test(r.license||"")?"（縮小して掲載）":""}</figcaption></figure></section>`};
const HERO_IMAGE_IDS=new Set(["dainichi"]);
/* 存在からのメッセージ（エネルギーの上）。データの msg（段落の配列）がある項目だけ表示。msgnote は元にした伝承（「元にした伝承：…」の形で書く） */
const msgMarkup=e=>Array.isArray(e.msg)&&e.msg.length?`<section class="emsg"><h2>${esc(e.name.replace(/（.*$/,""))}からのメッセージ</h2><blockquote>${e.msg.map((t,i)=>`<p${i>1?' class="more"':""}>${esc(t)}</p>`).join("")}</blockquote>${e.msg.length>2?`<button type="button" class="emsg-more" aria-expanded="false">続きを読む</button>`:""}${e.msgnote?`<details class="emsg-src"><summary>${esc((e.msgnote.match(/^元にした(伝承|教え)/)||["元にした伝承"])[0])}</summary><p class="note">${esc(e.msgnote.replace(/^元にした(伝承|教え)：/,""))}</p></details>`:""}</section>`:"";
const page=e=>{if(!HERO_IMAGE_IDS.has(e.id)&&(e.img||e.real||e.realbg))e={...e,img:null,real:null,realbg:null};
 /* カード絵（img/<id>_card_l.webp）がある項目は、上部にその絵を出す（PCは右、スマートフォンは名前の上） */
 const art=e.id==="dainichi"?null:cardArt(e);seed=11;document.body&&document.body.dataset&&(document.body.dataset.cat=CAT[kd(e)]||"all");
 const dainichiArt=e.id==="dainichi";
 const hk=kd(e),hth=cardDesign.theme(hk);document.body.dataset.motif=hth[2];document.body.style.setProperty("--motif",motifMask(hk));
 $("app").innerHTML=`<header data-motif="${hth[2]}" style="--acc:${hth[0]};--acc2:${(TICON[hk]||["","#c9a24a"])[1]}" class="hero${dainichiArt?" dainichi-hero":`${e.img?" has-img":""}${REALONLY&&e.real?" real":""}${art?" has-art":""}`}">${art?`<img class="hero-artbg" src="${art.l}" alt="" aria-hidden="true" decoding="async"><img class="simg hero-art" data-ar=".75" src="${art.l}" alt="${esc(e.name)}の絵" width="720" height="960" decoding="async" fetchpriority="high">`:""}${dainichiArt?`<img class="dainichi-art" src="@embed(img/embedded/dainichi-hero.webp)" width="1536" height="576" alt="金色の光背を背に蓮華座に座る大日如来">`:`<svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${e.real?`<defs><filter id="paint" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="10" result="d"/><feGaussianBlur in="d" stdDeviation="2.2" result="b"/><feColorMatrix in="b" type="saturate" values=".7" result="c"/><feComponentTransfer in="c"><feFuncR type="linear" slope=".82"/><feFuncG type="linear" slope=".8"/><feFuncB type="linear" slope=".78"/></feComponentTransfer></filter><radialGradient id="vig" cx="62%" cy="50%" r="75%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="9"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .45  0 0 0 0 .3  0 0 0 .22 0"/></filter></defs>`:""}<g transform="translate(820 278) scale(${e.zoom||(e.img?1.25:1)}) translate(-820 -278)"><g class="scn">${heroScene(e)}</g>${e.realbg?`<image class="rbg" href="${U(e.realbg)}" x="0" y="0" width="1200" height="560" preserveAspectRatio="xMidYMid slice"/>`:""}${e.real?`<rect class="rfx" width="1200" height="560" fill="url(#vig)"/><rect class="rfx" width="1200" height="560" filter="url(#grain)"/>`:""}${e.img?`<image class="simg" data-ar="${e.ar||.75}" data-chibi="${U(e.img.replace(".webp","_l.webp"))}" data-car="${e.ar||.75}" href="${U(e.img.replace(".webp","_l.webp"))}" x="630" y="88" width="380" height="380" preserveAspectRatio="xMidYMid meet"/>`:""}</g></svg>`}
${e.real&&!REALONLY&&!dainichiArt?`<div class="vtog" role="group" aria-label="絵のタイプ"><button data-v="chibi" aria-pressed="true">ちび</button><button data-v="real" aria-pressed="false">リアル</button></div>`:""}${vdFavButton(e)}<div class="title"><span class="stamp" style="--c:${e.col};--k:${(TICON[kd(e)]||["","#c9a24a"])[1]}">${heroStamp(e)}</span><div>${heroKicker(e)}<h1>${esc(e.name)}</h1><p class="yomi">${esc(e.yomi)}</p><div class="tags">${e.tags.map(t=>`<span>${esc(t)}</span>`).join("")}</div></div></div></header>
<main class="band"><div class="wrap">
<div>
${refImgMarkup(e)}
${SHOWMORE?mzHTML(e):""}
${msgMarkup(e)}
<section><h2>エネルギー</h2><p class="hook">${e.hook}</p>
<div class="gcards">${e.cards.map(([i,t,s,c])=>`<div style="--c:${c}"><i>${i}</i><b>${t}</b><span>${s}</span></div>`).join("")}</div>
<p class="note">${e.gnote}</p></section>
${profileMarkup(e)}
${detailsMarkup(e)}
${SHOWMORE&&e.shingon?`<section><h2>${e.shtitle||"真言"}</h2><p class="hook">${e.shhook||"真言は「仏さまの真実の言葉」。<strong>「オン」</strong>で呼びかけ、<strong>「ソワカ」</strong>（成就しますように）で結ぶものが多いので、覚えやすいですよ。"}</p><div class="mantras">${e.shingon.map(([l,t,m])=>`<div class="mantra" style="--c:${e.col}"><small>${l}</small><p class="mt">${t}</p><p class="mm">${m}</p></div>`).join("")}</div>${e.shnote?`<p class="note">${e.shnote}</p>`:""}</section>`:""}
${SHOWMORE?`<p class="lead">${e.lead}</p>`:""}
${SHOWMORE&&e.kyo?`<section class="kyo"><h2>${e.ktitle}</h2>${e.kyo.map(([a,b])=>`<div class="ky"><p class="ka">${a}</p><p class="kb">${b}</p></div>`).join("")}</section>`:""}
${SHOWMORE?e.secs.map(([h,b])=>`<section><h2>${h}</h2><div>${b}</div></section>`).join(""):""}
${SHOWMORE?`<section><h2>つながり</h2>${e.rel.map(([h,a])=>`<h3 class="sub2">${h}</h3><div class="rel">${a.map(relItem).join("")}</div>`).join("")}</section>
<section><h2>出典</h2><p style="font-size:15px">${e.src}</p></section>`:""}
</div></div></main>
<section class="dev band" style="margin:0"><div class="wrap"><div class="box"><h3><span>画像生成プロンプト</span><button id="copy">コピー</button></h3><pre id="prompt"></pre></div></div></section>`;
 document.querySelector(".facts.prof").addEventListener("click",ev=>{const aa=ev.target.closest("a[data-goa]");if(aa){ev.preventDefault();setA([aa.dataset.goa]);setG([]);grp="すべて";tab="すべて";sub="";q="";save();location.hash="";setTimeout(()=>{const t=document.querySelector(".tabbar");t&&t.scrollIntoView()},60);return}
 const a=ev.target.closest("a[data-go]");if(!a)return;ev.preventDefault();setA([]);setG([a.dataset.go]);grp="すべて";tab="すべて";sub="";q="";save();location.hash="";setTimeout(()=>{const t=document.querySelector(".tabbar");t&&t.scrollIntoView()},60)});
 {const mb=document.querySelector(".emsg-more");mb&&mb.addEventListener("click",()=>{const o=mb.closest(".emsg").classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.textContent=o?"閉じる":"続きを読む"})}
 $("prompt").textContent=e.prompt;
 if(SHOWMORE)try{mzBind(e)}catch(_){}
 if(e.real&&!REALONLY&&!dainichiArt){const tg=document.querySelector(".vtog"),im=document.querySelector(".simg");const set=v=>{let st=null;try{localStorage.setItem("kz-v",v)}catch(_){}
  tg.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v));
  im.setAttribute("href",v==="real"?U(e.real):im.dataset.chibi);document.querySelector(".hero").classList.toggle("real",v==="real");im.dataset.ar=v==="real"?(e.rar||.75):im.dataset.car;typeof placeTitle==="function"&&placeTitle()};
  tg.addEventListener("click",ev=>{const b=ev.target.closest("button");if(b)set(b.dataset.v)});
  let v="chibi";try{v=localStorage.getItem("kz-v")||"chibi"}catch(_){}if(v==="real")set("real")}
 $("copy").addEventListener("click",()=>{const b=$("copy");navigator.clipboard.writeText(e.prompt).then(()=>{b.textContent="コピーしました";setTimeout(()=>b.textContent="コピー",1500)}).catch(()=>{b.textContent="コピーできません"})});};

const placeTitle=()=>{const h=document.querySelector(".hero");if(!h)return;const t=h.querySelector(".title"),n=t.querySelector("h1");
 h.classList.remove("below");h.style.removeProperty("--ah");
 const W=h.clientWidth,H=h.clientHeight,k=Math.max(W/1200,H/560),offX=(W-1200*k)/2,L=Math.max(W*.05,16);
 const im=h.querySelector(".simg"),hr=h.getBoundingClientRect();let charLeft=offX+(820-(h.querySelector(".ha")?212:142.5))*k;
 if(im){const r=im.getBoundingClientRect();charLeft=r.left-hr.left+r.width/2-Math.min(r.width,r.height*(+im.dataset.ar||.75))/2}
 const avail=charLeft-L-20;
 let tw;
 if(h.classList.contains("dainichi-hero")){tw=Math.min(440,W<=700?W-32:W*.42)}
 else if(avail>=250){tw=Math.min(440,avail)}else{h.classList.add("below");h.style.setProperty("--ah",(h.classList.contains("has-art")?Math.round(Math.min(W*1.2,560)):h.classList.contains("has-img")?Math.round(Math.min(W*.95,440)):Math.round(Math.min(W*.7,320)))+"px");tw=Math.min(440,W-32)}
 const sc=tw/440;t.style.setProperty("--s",sc.toFixed(3));
 let fs=46*sc;n.style.fontSize=fs+"px";while(n.scrollWidth>n.clientWidth+1&&fs>12){fs-=1;n.style.fontSize=fs+"px"}};
window.addEventListener("resize",placeTitle);
window.addEventListener("resize",()=>{clearTimeout(window._rz);window._rz=setTimeout(()=>{if(!location.hash.slice(1)&&tab==="すべて")paintTop()},200)});
const TH={"すべて":["#f0b43c",""],
"神":["#f0b43c","日本神話から、ギリシャ・北欧・エジプト・ケルト・<br>インド・メソポタミアまで。世界の神々。"],
"仏":["#e8a84a","如来・菩薩・明王・天部の仏さまと、両界曼荼羅。<br>七福神の仏さまもここにいます。"],
"天使":["#cfe0ff","大天使から天使の九階級まで。<br>光の翼をもつ神の使いたち。"],
"悪魔":["#c0304a","七つの大罪、ソロモン72柱、堕天使。<br>悪魔が象徴するものを知る図鑑です。"],
"宇宙的存在":["#8a7aff","シリウス、プレアデス、オリオン…。<br>星から来たと語られる存在たち。"],
"妖怪":["#e07a3a","河童、天狗、九尾の狐から一反木綿まで。<br>日本各地に伝わる妖怪たち。"],
"神獣・霊獣":["#3fbe8a","龍、鳳凰、四神、ユニコーン。<br>東西の聖なる獣たち。"],
"パワーストーン":["#c88aff","水晶、アメジスト、ヒスイ…。<br>石に込められてきた意味を知る。"],
"惑星":["#5a8aff","太陽から冥王星まで。<br>星の科学と、神話の名前の由来。"],
"星座":["#8a9aff","十二星座と、そのほかの88星座。<br>星座の神話と、占星術での意味。"],
"数字":["#ff8a3a","1から9、13、108、666。<br>数字にまつわる縁起と意味。"],
"音・周波数":["#5ac8cc","音叉、倍音、鐘、シューマン共振。<br>音と周波数の科学と、語られている説。"],
"元素":["#7ab0f0","水素からオガネソンまで118の元素。<br>名前の由来と、神話・錬金術とのつながり。"],
"気・オーラ":["#5ac8a0","気、プラーナ、マナ、オーラ。<br>世界の文化で語られてきた、見えない力。"],
"図形":["#b090f0","フラワーオブライフ、五芒星、生命の樹。<br>形にこめられてきた意味と、形のしくみ。"],
"神具・法具":["#e0b860","八咫鏡、勾玉、金剛杵、錫杖。<br>神と仏の祭りに使われてきた道具。"],
"縁起物":["#f08a6a","招き猫、だるま、熊手、四つ葉のクローバー。<br>福を招くと言い伝えられてきたもの。"],
"チャクラ":["#e07ab8","ムーラダーラからサハスラーラまで。<br>ヨーガの伝統と、近代に加わった考え。"]};
const paintTop=()=>{const sh=$("show");const T=TABS.find(t=>t[0]===tab)||TABS[0],S=T[2].find(x=>x[0]===sub);
 const list=E.filter(e=>T[1](e)&&(!S||S[1](e))&&gmatch(e));const th=TH[tab]||TH["すべて"];
 const hero=document.querySelector(".thero");hero.hidden=!(grp==="すべて"&&tab==="すべて");hero.style.setProperty("--tc",th[0]);const tb=document.querySelector(".tabbar");tb&&tb.style.setProperty("--tc",th[0]);
 $("kick").innerHTML=tab==="すべて"?"":`<span style="--c:${th[0]}">${esc(tab)}${S?" ／ "+esc(sub):""}${S&&sub2?" ／ "+esc(sub2):""}</span><b>${selected().length}</b> 項目`;
 $("tsub").innerHTML=th[1];
 document.querySelectorAll(".tchips button").forEach(b=>b.classList.toggle("on",b.dataset.jt===tab));
 if(!sh)return;
 /* スマートフォン版はTOPの大きな絵を出さないので、絵も読み込まない */
 if(isSP()){clearInterval(window._rot);window._il=[];sh.innerHTML="";return}
 let il=list.filter(e=>e.img);if(tab==="すべて"&&!good&&byId.amaterasu&&byId.amaterasu.img)il=[byId.amaterasu,...il.filter(e=>e.id!=="amaterasu")];
 const n=new Date().getDate(),pick=a=>a.map((e,i)=>[e,(i*7+n)%97]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
 const others=pick(list.filter(e=>!e.img));
 const rays=`<svg class="rays" viewBox="-100 -100 200 200" aria-hidden="true">${Array.from({length:24},(_,i)=>`<path d="M0 0 L${(Math.cos(i*Math.PI/12-.06)*140).toFixed(1)} ${(Math.sin(i*Math.PI/12-.06)*140).toFixed(1)} L${(Math.cos(i*Math.PI/12+.06)*140).toFixed(1)} ${(Math.sin(i*Math.PI/12+.06)*140).toFixed(1)}Z" fill="currentColor" opacity=".35"/>`).join("")}</svg>`;
 if((tab==="すべて"||good)&&il.length>3){const W=sh.clientWidth||560,H=sh.clientHeight||400,N=il.length;let best=null;
  for(let R=1;R<=4;R++){const per=Math.ceil(N/R);let hp=Math.min(H/(1+(R-1)*.6),(W/per)*1.55/.75);if(hp>H*1.0)hp=H;const sc=hp*(per>1?1:1);if(!best||sc>best.hp)best={R,per,hp}}
  const {R,per,hp}=best;let h=rays,k=0;const rows=[];for(let r=0;r<R;r++)rows.push(il.slice(r*per,(r+1)*per));
  rows.reverse().forEach((row,ri)=>{const back=R-1-ri;row.forEach((e,i)=>{const n=row.length,x=back%2?(i+1)/(n+1)*100:(i+.5)/n*100,b=back*hp*.6;
   h+=`<a class="ch grp" href="#${e.id}" style="--x:${x.toFixed(2)}%;--b:${b.toFixed(0)}px;--h:${hp.toFixed(0)}px;--z:${10-back}" aria-label="${esc(e.name)}" title="${esc(e.name)}"><img src="${U(e.img.replace(".webp","_l.webp"))}" alt="${esc(e.name)}のイラスト" loading="lazy" decoding="async" fetchpriority="low"></a>`})});
  sh.classList.add("swap");setTimeout(()=>{sh.innerHTML=h;sh.classList.remove("swap")},sh.innerHTML?180:0);window._il=[];rot();return}
 const P=[[50,0,92,5],[20,6,70,4],[80,6,70,4]];const ch=il.slice(0,3);let h=rays;
 if(ch.length===1)P[0]=[50,0,92,5];
 const ord=ch.length===2?[[34,2,86,5],[70,4,80,4]]:P;
 h+=ch.map((e,i)=>`<a class="ch" href="#${e.id}" style="--x:${ord[i][0]}%;--b:${ord[i][1]}%;--h:${ord[i][2]}%;--z:${ord[i][3]}" aria-label="${esc(e.name)}"><img src="${U(e.img.replace(".webp","_l.webp"))}" alt="${esc(e.name)}のイラスト" loading="lazy" decoding="async" fetchpriority="low"></a>`).join("");
 if(ch.length<3){const B=ch.length===0?[[50,46,150,-4],[22,26,104,-8],[78,24,110,6],[26,72,92,5],[74,74,96,-6]]:ch.length===1?[[14,30,96,-8],[86,30,100,6]]:[[88,22,90,6]];
  h+=others.slice(0,B.length).map((e,i)=>`<a class="stamp big" href="#${e.id}" style="--c:${e.col};--x:${B[i][0]}%;--y:${B[i][1]}%;--s:${B[i][2]}px;--r:${B[i][3]}deg" aria-label="${esc(e.name)}"><span>${e.ch}</span><small>${esc(e.name.replace(/（.*/,""))}</small></a>`).join("")}
 else{const st=others.slice(0,2),SP=[[2,2,-8],[90,0,6]];h+=st.map((e,i)=>`<a class="stamp" href="#${e.id}" style="--c:${e.col};--x:${SP[i][0]}%;--y:${SP[i][1]}%;--r:${SP[i][2]}deg" aria-label="${esc(e.name)}">${e.ch}</a>`).join("")}
 sh.classList.add("swap");setTimeout(()=>{sh.innerHTML=h;sh.classList.remove("swap")},sh.innerHTML?180:0);
 window._il=il;rot()};
const rot=()=>{clearInterval(window._rot);const L=window._il||[];if(L.length<=3)return;let i=0;
 window._rot=setInterval(()=>{const a=[...document.querySelectorAll(".show a.ch")];if(!a.length){clearInterval(window._rot);return}i=(i+1)%L.length;
  a.forEach(x=>x.classList.add("fade"));setTimeout(()=>{a.forEach((x,j)=>{const e=L[(i+j)%L.length];x.href="#"+e.id;x.setAttribute("aria-label",e.name);const im=x.querySelector("img");im.src=U(e.img.replace(".webp","_l.webp"));im.alt=e.name+"のイラスト"});requestAnimationFrame(()=>a.forEach(x=>x.classList.remove("fade")))},650)},5000)};
/* ---------- router ---------- */
/* ---------- データベース（#data）：全登録データの一覧・検索・絞り込み・並べ替え・CSV出力 ----------
 一覧の項目は起動時のデータ（E・占い専用データ）から作り、出典と登録日は data/db.json を開いたときに読む。
 No. は一覧の既定の並び（トップの「すべて」と同じ順）で振る1からの連番。id・図鑑番号は表示しない。
 分からない項目は「未確認」と表示する（推測で埋めない）。 */
const DB_NA="未確認";
const DB_COLS=[["no","No."],["name","名前"],["grp","カテゴリ"],["kind","中分類"],["sub","小分類"],["region","国・地域"],["src","出典・根拠"],["sho","象徴"],["sym","シンボル"],["date","登録日"]];
/* 象徴は shocho、シンボルは詳細ページの「シンボル・持ち物」と同じ選び方（基本情報のシンボル・姿・持ち物など → sym、使い・乗り物を添える）。
 タロットは絵柄（motif）をシンボル、大アルカナのテーマ（theme）を象徴とする */
const dbSym=(e,s)=>{const re=kd(e)==="仏"?/^(シンボル|姿|姿・持ち物|武器|印)$/:/^(シンボル|姿|姿・持ち物|持ち物|武器|印)$/;
 const pick=r=>{const o=[];for(const [a,v] of e.facts||[])if(r.test(a)&&v&&v!=="@keys"&&!o.includes(v))o.push(v);return o.slice(0,2).join("／")};
 let y=pick(re)||s;const ride=pick(/(乗りもの|乗り物|使い|神使|聖獣|お供)/);if(ride)y=(y?y+"／":"")+"使い・乗り物："+ride;return y};
/* 国・地域：基本情報の「地域」「伝わる地域」「原産」「主な産地」→ 地域名そのものの小分類（日本神話・中国妖怪など）の順に使う */
const formatRegion=value=>{
 const v=String(value||"").trim().replace(/^日本[／/]\s*/,"日本/");
 if(/^日本\//.test(v))return v;
 const local=v.replace(/^日本[・、：: ]*/,"");
 return /^(北海道|東京都|大阪府|京都府|[一-龥々ヶ]{2,3}県)/.test(local)?"日本/"+local:v;
};
const DB_REGION_FACTS=["所在地","出現地域","地域","伝わる地域","原産","主な産地","ゆかりの地"];
const entryRegion=e=>{
 const F=new Map(e.facts||[]);
 const values=DB_REGION_FACTS.map(k=>F.get(k)).filter(Boolean).map(formatRegion);
 return values.find(v=>v.startsWith("日本/"))||values[0]||"";
};
const DB_REGION_SUB={"神":{"日本神話":"日本","ギリシャ神話":"ギリシャ","北欧神話":"北欧","エジプト神話":"エジプト","ケルト神話":"ケルト","インド神話":"インド","メソポタミア神話":"メソポタミア","中国神話":"中国","朝鮮・チベット":"朝鮮・チベット","アイヌ":"日本（アイヌ）","東南アジア":"東南アジア","オセアニア":"オセアニア","南北アメリカ":"南北アメリカ","アフリカ":"アフリカ","中東・西アジア":"中東・西アジア","ヨーロッパ各地":"ヨーロッパ"},
 "妖怪":{"日本妖怪":"日本","中国妖怪":"中国","欧州妖精":"ヨーロッパ"},"神獣・霊獣":{"東洋":"東洋","西洋":"西洋"},"花":{"日本の花":"日本"},"神具・法具":{"神道の神具":"日本"},"縁起物":{"日本の縁起物":"日本"}};
let DB_META=null,DB_ROWS=null;
const dbState={q:"",grp:"",kind:"",sub:"",region:"",date:"",k:"no",dir:1,y:0};
const dbLoad=()=>DB_META?Promise.resolve(DB_META):dataFetch("data/db.json").then(d=>DB_META=d);
const dbRowsBuild=()=>{const M=DB_META||{s:{},r:{},f:{}};
 return allEntries().map((e,i)=>{let grp,kind,sub,region="",src="",date="",sho="",sym="";
  if(e.fortune){grp=e.fortune.src.group;kind=e.fortune.src.cat;sub=e.fsub||"";date=(M.f||{})[e.fsub]||"";sho=e.fortune.item.theme||"";sym=e.fortune.item.motif||""}
  else{kind=kd(e);grp=grpOf(kind);const T=TABS.find(t=>t[0]===kind),S=T&&T[2].find(x=>x[1](e));sub=S?S[0]:"";
   region=entryRegion(e)||((DB_REGION_SUB[kind]||{})[sub])||"";
   src=M.s[e.id]||"";date=M.r[e.id]||"";sho=(M.y||{})[e.id]||"";sym=dbSym(e,(M.m||{})[e.id]||"")}
  const alias=e.fortune?"":((e.facts.find(f=>f[0]==="別名")||[])[1]||"");
  const r={e,no:i+1,name:e.name,yomi:e.yomi||"",grp:grp||DB_NA,kind:kind||DB_NA,sub:sub||DB_NA,region:region||DB_NA,src:src.replace(/<[^>]*>/g,"").trim()||DB_NA,sho:sho||DB_NA,sym:sym||DB_NA,date:date||DB_NA};
  r.text=[r.name,r.yomi,alias,r.grp,r.kind,r.sub,r.region,r.src,r.sho,r.sym,r.date].join(" ").toLowerCase();return r})};
/* 並べ替え：「未確認」は昇順・降順とも末尾。同じ値どうしは No. 順 */
const dbCmp=(k,a,b,d)=>{if(k==="no")return (a.no-b.no)*d;const x=a[k],y=b[k];if(x===y)return a.no-b.no;if(x===DB_NA)return 1;if(y===DB_NA)return -1;
 const c=k==="name"?(a.yomi||a.name).localeCompare(b.yomi||b.name,"ja"):k==="date"?(x<y?-1:1):x.localeCompare(y,"ja");return (c||a.no-b.no)*d};
const dbView=()=>{const S=dbState,W=S.q.trim().toLowerCase().split(/[\s　]+/).filter(Boolean);
 return DB_ROWS.filter(r=>(!S.grp||r.grp===S.grp)&&(!S.kind||r.kind===S.kind)&&(!S.sub||r.sub===S.sub)&&(!S.region||r.region===S.region)&&(!S.date||r.date===S.date)&&W.every(w=>r.text.includes(w)))
  .sort((a,b)=>dbCmp(S.k,a,b,S.dir))};
const dbOpts=(vals,cur,all)=>`<option value="">${all}</option>`+vals.map(v=>`<option value="${esc(v)}"${v===cur?" selected":""}>${esc(v)}</option>`).join("");
const dbUniq=(L,k)=>[...new Set(L.map(r=>r[k]))];
const naLast=f=>(a,b)=>(a===DB_NA)-(b===DB_NA)||f(a,b);
const dbFilters=()=>{const S=dbState,R=DB_ROWS,inG=R.filter(r=>!S.grp||r.grp===S.grp),inK=inG.filter(r=>!S.kind||r.kind===S.kind);
 $("dbg").innerHTML=dbOpts(dbUniq(R,"grp"),S.grp,"カテゴリ：すべて");
 $("dbk").innerHTML=dbOpts(dbUniq(inG,"kind"),S.kind,"中分類：すべて");
 $("dbs").innerHTML=dbOpts(dbUniq(inK,"sub").sort(naLast(()=>0)),S.sub,"小分類：すべて");
 const cnt=new Map();for(const r of inK)cnt.set(r.region,(cnt.get(r.region)||0)+1);
 $("dbr").innerHTML=dbOpts([...cnt.keys()].sort(naLast((a,b)=>cnt.get(b)-cnt.get(a)||a.localeCompare(b,"ja"))),S.region,"国・地域：すべて");
 $("dbd").innerHTML=dbOpts(dbUniq(R,"date").sort(naLast((a,b)=>a<b?1:-1)),S.date,"登録日：すべて");
 $("dbo").value=S.k+":"+S.dir};
const dbRender=()=>{const L=dbView(),S=dbState,na=v=>v===DB_NA?" na":"";window._dbList=L;
 $("dbcount").textContent=`${L.length.toLocaleString()}件${L.length<DB_ROWS.length?`（全${DB_ROWS.length.toLocaleString()}件中）`:""}`;
 document.querySelectorAll(".db-table th").forEach(th=>th.setAttribute("aria-sort",th.dataset.k===S.k?(S.dir>0?"ascending":"descending"):"none"));
 $("dbbody").innerHTML=L.length?L.map(r=>`<tr><td class="db-no">${r.no}</td><td class="db-name"><a href="#${esc(r.e.id)}">${esc(r.name)}</a></td><td class="db-c db-grp">${esc(r.grp)}</td><td class="db-c db-kind">${esc(r.kind)}</td><td class="db-c db-sub${na(r.sub)}">${esc(r.sub)}</td><td class="db-region${na(r.region)}">${esc(r.region)}</td><td class="db-src${na(r.src)}">${esc(r.src)}</td><td class="db-sho${na(r.sho)}">${esc(r.sho)}</td><td class="db-sym${na(r.sym)}">${esc(r.sym)}</td><td class="db-date${na(r.date)}">${esc(r.date)}</td></tr>`).join(""):`<tr class="db-empty"><td colspan="${DB_COLS.length}">条件に合うデータがありません。</td></tr>`};
const dbTable=sep=>{const q=v=>sep===","?`"${String(v).replace(/"/g,'""')}"`:String(v).replace(/[\t\r\n]+/g," ");
 return [DB_COLS.map(c=>q(c[1])),...(window._dbList||[]).map(r=>DB_COLS.map(c=>q(r[c[0]])))].map(l=>l.join(sep)).join("\r\n")};
const dataPage=()=>{const S=dbState;
 $("app").innerHTML=`<main class="wrap dpage db"><h1>データベース</h1><p class="db-lead" id="dblead">読み込み中…</p>
 <div class="db-tools"><input id="dbq" type="search" placeholder="名前・読み・別名・分類・地域・出典・象徴・シンボルで検索" aria-label="データベースを検索" value="${esc(S.q)}" autocomplete="off">
 <div class="db-sel"><select id="dbg" aria-label="カテゴリ"></select><select id="dbk" aria-label="中分類"></select><select id="dbs" aria-label="小分類"></select><select id="dbr" aria-label="国・地域"></select><select id="dbd" aria-label="登録日"></select>
 <select id="dbo" aria-label="並べ替え">${DB_COLS.map(([k,n])=>`<option value="${k}:1">並べ替え：${n}${k==="no"?"順":k==="date"?"（古い順）":"（昇順）"}</option><option value="${k}:-1">並べ替え：${n}${k==="no"?"（逆順）":k==="date"?"（新しい順）":"（降順）"}</option>`).join("")}</select></div>
 <div class="db-act"><span id="dbcount" aria-live="polite"></span><button type="button" id="dbclear">条件をクリア</button><button type="button" id="dbcopy">コピー</button><button type="button" id="dbcsv">CSV出力</button><span id="dmsg" aria-live="polite"></span></div></div>
 <table class="db-table"><thead><tr>${DB_COLS.map(([k,n])=>`<th data-k="${k}" class="db-h-${k}" scope="col"><button type="button">${n}</button></th>`).join("")}</tr></thead><tbody id="dbbody"></tbody></table></main>`;
 {const nv=document.querySelector("nav");nv&&document.querySelector(".db").style.setProperty("--db-top",(getComputedStyle(nv).position==="sticky"?nv.offsetHeight:0)+"px")}
 const fe=fortuneEntries(),fb=FORTUNE_SOURCES.map(src=>`${src.cat}${fe.filter(e=>e.fortune.src===src).length}件`).join("・");
 const start=failed=>{if(!$("dbbody"))return;DB_ROWS=DB_ROWS||dbRowsBuild();
  $("dblead").textContent=`登録データ全${DB_ROWS.length.toLocaleString()}件（図鑑${E.length.toLocaleString()}件${fb?"＋"+fb:""}）の一覧です。名前を押すと詳細プロフィールを開きます。`+(failed?"出典・登録日を読み込めなかったため「未確認」と表示しています。":"");
  dbFilters();dbRender()};
 let tm=0;
 $("dbq").addEventListener("input",ev=>{S.q=ev.target.value;clearTimeout(tm);tm=setTimeout(dbRender,150)});
 const sel={dbg:"grp",dbk:"kind",dbs:"sub",dbr:"region",dbd:"date"};
 document.querySelector(".db-sel").addEventListener("change",ev=>{const id=ev.target.id;
  if(id==="dbo"){const [k,d]=ev.target.value.split(":");S.k=k;S.dir=+d}
  else if(sel[id]){S[sel[id]]=ev.target.value;if(id==="dbg"){S.kind="";S.sub="";S.region=""}if(id==="dbk"){S.sub="";S.region=""}if(id==="dbs")S.region=""}
  dbFilters();dbRender()});
 document.querySelector(".db-table thead").addEventListener("click",ev=>{const th=ev.target.closest("th");if(!th)return;const k=th.dataset.k;
  if(S.k===k)S.dir=-S.dir;else{S.k=k;S.dir=k==="date"?-1:1}$("dbo").value=S.k+":"+S.dir;dbRender()});
 $("dbbody").addEventListener("click",ev=>{if(ev.target.closest("a"))S.y=window.scrollY});
 $("dbclear").addEventListener("click",()=>{Object.assign(S,{q:"",grp:"",kind:"",sub:"",region:"",date:"",k:"no",dir:1});$("dbq").value="";dbFilters();dbRender()});
 const msg=t=>{$("dmsg").textContent=t;clearTimeout(window._dbm);window._dbm=setTimeout(()=>{const m=$("dmsg");m&&(m.textContent="")},5000)};
 $("dbcsv").addEventListener("click",()=>{const n=(window._dbList||[]).length,d=new Date(),p=x=>String(x).padStart(2,"0");
  const url=URL.createObjectURL(new Blob(["﻿"+dbTable(",")+"\r\n"],{type:"text/csv;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download=`八百万図鑑_データベース_${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}.csv`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
  msg(`表示中の${n.toLocaleString()}件をCSVに書き出しました（保存されない場合は「コピー」で表計算ソフトに貼り付けられます）`)});
 $("dbcopy").addEventListener("click",async()=>{const t=dbTable("\t"),n=(window._dbList||[]).length;
  try{await navigator.clipboard.writeText(t);msg(`表示中の${n.toLocaleString()}件をコピーしました（表計算ソフトに貼り付けられます）`)}
  catch(_){const ta=document.createElement("textarea");ta.value=t;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;left:-9999px;top:0";document.body.append(ta);ta.select();let ok=false;try{ok=document.execCommand("copy")}catch(_){}ta.remove();msg(ok?`表示中の${n.toLocaleString()}件をコピーしました`:"コピーできませんでした。CSV出力をお使いください")}});
 if(DB_META){start();return S.y}
 dbLoad().then(()=>{DB_ROWS=null;start();if(S.y)window.scrollTo(0,S.y)},err=>{console.warn("data/db.json",err);start(true)});
 return 0};
