/* ---------- common energy / theme vocabulary ---------- */
const NE=[["愛","愛","#d6489a"],["慈悲","慈","#c87ab0"],["癒やし","癒","#3f9b3a"],["勇気","勇","#d23a1c"],["守護","守","#6a7a9a"],["浄化","浄","#3a9ab0"],["豊かさ","豊","#c99a00"],["調和","和","#3f9b8a"],["智慧","智","#2f6fd6"],["自由","翔","#4aa8d0"],["変容","変","#8e3fa8"],["成長","育","#6aa83a"],["決断力","断","#c0402a"],["生命力","生","#e07a2a"],["直感","感","#6a5ad0"],["幸運","福","#e0a020"]];
const NT=[["恐れ","恐","#4a4a7a"],["不安","憂","#4a5a7a"],["執着","執","#7a3a4a"],["孤独","孤","#4a5a6a"],["自己否定","否","#5a4a6a"],["自己受容","受","#5a7a5a"],["怒り","怒","#a8203a"],["嫉妬","嫉","#7a2a7a"],["欲望","欲","#8a5a1a"],["依存","依","#7a5a3a"],["傲慢","傲","#8a3a2a"],["怠惰","怠","#6a6a4a"],["人間関係","関","#8a4a6a"],["過去","昔","#6a5a3a"],["試練","試","#8a4a1a"],["迷い","迷","#5a5a6a"],["悲しみ","悲","#3a5a7a"]];
const ENP={"愛":"大切な人とのつながりを深めたいとき","慈悲":"自分や誰かにやさしくなりたいとき","癒やし":"心や体を休めて回復したいとき","勇気":"一歩をふみ出す力がほしいとき","守護":"見守られている安心がほしいとき","浄化":"悪い流れを断ち、気持ちを切りかえたいとき","豊かさ":"仕事や暮らしの実りを願うとき","調和":"心や人との関係をおだやかにととのえたいとき","智慧":"物事の本質を見きわめたいとき","自由":"しがらみから離れて身軽になりたいとき","変容":"生まれ変わるような変化を迎えるとき","成長":"学びや技を伸ばしたいとき","決断力":"迷いを断ち切って決めたいとき","生命力":"元気と活力を取り戻したいとき","直感":"内なる声に耳を傾けたいとき","幸運":"新しいことを始め、運を呼びこみたいとき"};
const THP={"恐れ":"恐れで身動きがとれないとき","不安":"先の見えない不安を抱えているとき","執着":"手放せない思いにとらわれているとき","孤独":"ひとりきりだと感じるとき","自己否定":"自分を責めてしまうとき","自己受容":"ありのままの自分を認めたいとき","怒り":"怒りに振りまわされそうなとき","嫉妬":"人と比べて苦しくなるとき","欲望":"欲に流されそうなとき","依存":"何かに頼りすぎていると感じるとき","傲慢":"おごりや慢心に気づきたいとき","怠惰":"怠け心に負けそうなとき","人間関係":"人との関係に悩んでいるとき","過去":"過去の出来事や別れと向き合いたいとき","試練":"大きな試練の中にいるとき","迷い":"どの道を選ぶべきか迷うとき","悲しみ":"悲しみの中にいるとき"};
;(()=>{const OE={"幸運":"幸運","豊かさ":"豊かさ","愛・ご縁":"愛","知恵":"智慧","勇気":"勇気","癒やし":"癒やし","守護":"守護","浄化":"浄化","変化・再生":"変容","直感":"直感","遊び心":"自由","安らぎ":"調和"};
 const OT={"怒り":"怒り","嫉妬":"嫉妬","欲":"欲望","怠け":"怠惰","おごり":"傲慢","恐れ":"恐れ","執着":"執着","孤独":"孤独","悲しみ":"悲しみ","迷い":"迷い","うそ":"人間関係"};
 for(const e of E){const c=(e.facts[0]&&e.facts[0][1])||"",tg=e.tags.join(" "),k=e.keys,str=[e.name,tg,e.short,c,...e.facts.map(f=>f[1])].join(" ");
  const en=e.en.map(x=>OE[x]).filter(Boolean),sh=e.sh.map(x=>OT[x]).filter(Boolean);
  const A=(a,x,ok)=>{if(ok&&!a.includes(x))a.push(x)};
  const hotoke=e.kind==="仏",holy=["神","仏","天使"].includes(e.kind);
  A(en,"慈悲",(hotoke&&/如来|菩薩|観音|地蔵/.test(c+e.name))||/慈悲|観音|地蔵/.test(e.name+tg));
  A(en,"決断力",/明王/.test(c)||k.includes("勝運")||/剣|決断/.test(tg));
  A(en,"生命力",k.includes("健康")||/太陽|生命|長寿|春|再生|火の神/.test(tg));
  A(en,"成長",k.includes("学業")||/学問|芸能|上達|子育て|五穀|豊作|成長/.test(tg));
  A(en,"調和",/調和|夫婦|和合|平和|バランス/.test(tg+e.short));
  A(en,"自由",/風|翼|旅|自由/.test(tg));
  A(sh,"不安",holy&&en.includes("守護"));
  A(sh,"人間関係",en.includes("愛")||k.includes("縁結び"));
  A(sh,"過去",/冥界|冥府|死者|地獄|黄泉|先祖|祖先|供養|閻魔|輪廻|前世/.test(str));
  A(sh,"試練",/明王|羅漢/.test(c)||/修行|試練|苦行|英雄/.test(tg));
  A(sh,"自己受容",en.includes("慈悲")&&hotoke);
  A(sh,"自己否定",/観音|地蔵/.test(e.name+tg));
  A(sh,"依存",sh.includes("欲望")&&sh.includes("執着"));
  e.en=NE.map(a=>a[0]).filter(x=>en.slice(0,5).includes(x));e.sh=NT.map(a=>a[0]).filter(x=>sh.slice(0,4).includes(x))}})();

/* ---------- attributes ---------- */
const ATTR=[["火","火","#d8401c"],["水","水","#2f7ad0"],["風","風","#5ab0a0"],["土","土","#9a6a2a"],["雷","雷","#c8a800"],["氷","氷","#7ac0e0"],["光","光","#e0b84a"],["闇","闇","#4a3a6a"],["木","木","#3f9b3a"],["金","金","#b8902a"],["月","月","#9aa0d0"],["星","星","#6a5ad0"]];
const ATR={"火":/火|炎|焔|竈|かまど|火山|烈火|燃/,"水":/水|海|川|湖|雨|泉|滝|井戸|河|潮|波|人魚|龍|竜|蛇神|洪水|沼/,"風":/風|嵐|大気|空気|つむじ/,"土":/大地|土地の|土の|土台|山の神|山神|岩|石神|地母|農|豊穣|穀物|稲|五穀|田の神|鉱物|地蔵|^山|大山/,"雷":/雷|稲妻|稲光/,"氷":/氷|雪|冬|霜|吹雪/,"光":/光|太陽|日輪|日の神|陽|暁|夜明け|輝|後光/,"闇":/闇|夜の|冥界|冥府|黄泉|地獄|死者|死の|死神|影|悪霊|怨霊|堕天|呪|魔王|墓/,"木":/木|森|樹|植物|花|草|桑|葉|蓮|林|果実|りんご/,"金":/黄金|金属|鉄|鍛冶|財宝|金運|富|銀|銅|宝物|金の|金色/,"月":/月(?:の|神|光|読|夜|女神|が|を|に)|満月|三日月|新月/,"星":/星|天体|宇宙|銀河|彗星|北斗|天文|惑星|星座/};
function attrs(e,kd){const c=(e.facts[0]&&e.facts[0][1])||"";
 const hi=[e.name,e.tags.join(" "),c].join(" ").replace(/日本|金剛|月曜/g,"");
 const lo=[e.short,...e.facts.slice(1).map(f=>f[1])].join(" ").replace(/日本|金剛|[0-9０-９一二三四五六七八九十]+月|正月|月曜/g,"");
 const sc={};for(const [a,re] of Object.entries(ATR)){const g=new RegExp(re.source,"g");const n=(hi.match(g)||[]).length*3+(lo.match(g)||[]).length;if(n)sc[a]=n}
 const k=kd(e);
 if(k==="悪魔")sc["闇"]=(sc["闇"]||0)+3; if(k==="天使")sc["光"]=(sc["光"]||0)+3;
 if(/如来/.test(c))sc["光"]=(sc["光"]||0)+3; if(/明王/.test(c))sc["火"]=(sc["火"]||0)+3;
 if(["惑星","星座","宇宙的存在"].includes(k))sc["星"]=(sc["星"]||0)+5; if(k==="パワーストーン")sc["土"]=(sc["土"]||0)+2;
 const r=Object.entries(sc).sort((a,b)=>b[1]-a[1]);if(!r.length)return [];
 const out=[r[0][0]];if(r[1]&&r[1][1]>=Math.max(2,r[0][1]*0.5))out.push(r[1][0]);return out}
const ATOV={"天照大御神":["光"],"月読命（ツクヨミ）":["月","闇"],"ハデス":["闇","土"],"オーディン":["風"],"酒呑童子":["闇"],"鬼":["闇"],"九尾の狐":["火","闇"],"天狗":["風"],"一反木綿":["風"],"座敷童子":[],"麒麟":["光","土"],"白虎":["金","風"],"青龍":["木","水"],"玄武":["水"],"朱雀":["火"],"月":["月"],"太陽":["光","火"],"鵺":["闇","雷"],"橋姫":["水","闇"],"八咫烏":["光"],"ユニコーン":["光"],"獏":["月"],"バハムート":["水"],"メドゥーサ":["闇","土"],"ケンタウロス":["風"],"毘沙門天":["光","金"],"大黒天":["金","土"],"白龍神（はくりゅうじん）":["水","光"],"黒龍神（こくりゅうじん）":["水","雷"],"金龍神（きんりゅうじん）":["金","水"],"龍":["水","雷"],"黄龍":["土","光"],"ダイヤモンド":["光"],"ろくろ首":["闇"],"布袋":["金"],"上行菩薩":["火"],"無辺行菩薩":["風"],"浄行菩薩":["水"],"安立行菩薩":["土"],"楊貴妃観音":["光"],"善財童子":["光"],"五字文殊菩薩":["光"],"六字文殊菩薩":["光"],"提婆菩薩":["光"]};
const attrsOf=e=>{if(ATOV[e.name])return ATOV[e.name];const k=e.kind==="世界の神話"?"神":e.kind;const c=(e.facts[0]&&e.facts[0][1])||"";
 const hi=[e.name,e.tags.join(" "),c].join(" ").replace(/日本|金剛|月曜|木綿/g,"");
 const lo=[e.short,...e.facts.slice(1).map(f=>f[1])].join(" ").replace(/日本|金剛|[0-9０-９一二三四五六七八九十]+月|正月|月曜|木綿/g,"");
 const sc={};for(const [a,re] of Object.entries(ATR)){const g=new RegExp(re.source,"g");const n=(hi.match(g)||[]).length*3+(lo.match(g)||[]).length;if(n)sc[a]=n}
 const add=(a,n)=>sc[a]=(sc[a]||0)+n;
 if(k==="悪魔")add("闇",3);if(k==="天使")add("光",3);if(/如来/.test(c))add("光",3);if(/明王/.test(c))add("火",3);
 if(["惑星","星座","宇宙的存在"].includes(k))add("星",5);if(k==="パワーストーン")add("土",2);
 let r=Object.entries(sc).sort((a,b)=>b[1]-a[1]);
 if(!r.length){if(k==="仏")return ["光"];if(k==="妖怪"||k==="悪魔")return ["闇"];return []}
 const out=[r[0][0]];if(r[1]&&r[1][1]>=Math.max(2,r[0][1]*0.5))out.push(r[1][0]);return ATTR.map(a=>a[0]).filter(a=>out.includes(a))};
for(const e of E)e.at=attrsOf(e);

/* ---------- 今の状態・お悩み（辞書は data/shared.json の NAYAMI・NAYAMI_RULE） ----------
 各項目にすでにある御利益（keys）・光のエネルギー（en）・説明文の語句から、タグに当てはまるかを決める（データは書きかえない）。
 ・御利益が当てはまる／エネルギーと語句が両方当てはまる／語句が2つ以上当てはまる、のどれかでヒット
 ・exclude のカテゴリ（悪魔：ご利益の考えがない）は対象外。block の語が説明にある存在（怪物など）も対象外
 ・awe のカテゴリ（神獣・霊獣）は、ng の語や「戒め」の象徴（ngCards）をもつもの（凶兆・怪物の伝承）を対象外
 ・strict のカテゴリ（妖怪）は、畏怖・凶兆の語（ng）や影のテーマ（strictShadow）がなく、名前・説明・タグ・象徴の見出しに語句があるものだけ
 ・占い（fortune：タロットカード）は正位置の意味の語句で判定 */
const NAYAMI=DATA_SHARED.NAYAMI||[],NYR=DATA_SHARED.NAYAMI_RULE||{};
const NY_FACTS=new Set(NYR.facts||[]);
const nyOf=e=>{if(e.ny)return e.ny;const out=[],L=k=>NYR[k]||[];
 if(e.fortune){if(L("fortune").includes(e.kind)){const x=e.fortune.item,t=[x.theme,x.upright].filter(Boolean).join(" ");for(const T of NAYAMI)if(T.words.some(w=>t.includes(w)))out.push(T.name)}return e.ny=out}
 const sh=e.short||"";
 if(L("exclude").includes(e.kind)||L("block").some(w=>sh.includes(w)))return e.ny=out;
 const strict=L("strict").includes(e.kind),ng=L("ng").some(w=>(e.name+" "+sh).includes(w));
 if(strict&&(ng||L("strictShadow").some(s=>e.sh.includes(s))))return e.ny=out;
 const t=strict?[sh,...e.tags,...e.cards.map(c=>c[1])].join(" "):[sh,...e.tags,...e.cards.map(c=>c[1]+" "+(c[2]||"")),...(e.facts||[]).filter(f=>NY_FACTS.has(f[0])).map(f=>f[1])].join(" ");
 if(L("awe").includes(e.kind)&&(ng||e.cards.some(c=>L("ngCards").some(w=>c[1].includes(w)))))return e.ny=out;
 for(const T of NAYAMI){const W=T.words.filter(w=>t.includes(w)&&!(strict&&L("strictSkip").includes(w)));
  const kh=T.keys.some(x=>e.keys.includes(x)),eh=T.en.some(x=>e.en.includes(x));
  const ok=strict?(kh||eh)&&W.length>0:kh||(eh&&W.length>0)||W.length>=2;
  if(ok&&(strict||kh||!ng))out.push(T.name)}
 return e.ny=out};
