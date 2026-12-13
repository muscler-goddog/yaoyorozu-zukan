const tarotArcana=[
 ["愚者","崖際の旅人と白い犬","自由・出発","未知へ踏み出す","準備不足や無鉄砲さ","何を小さく試せる？"],
 ["魔術師","卓上の四つの道具","意志・創造","手持ちの力を活かす","器用さを持て余す","すでに持っている道具は？"],
 ["女教皇","二本の柱と巻物","直感・内省","静かに観察する","本音を見失う","静かになると何が聞こえる？"],
 ["女帝","麦畑と豊かな自然","育む・豊かさ","世話をして育てる","世話を焼きすぎる","今、何を育てたい？"],
 ["皇帝","雄羊の飾りの玉座","秩序・責任","土台を整える","支配やこだわりが強まる","どんな境界があると安心？"],
 ["教皇","二人の前に座る聖職者","伝統・学び","教えや知恵を受け取る","慣習に縛られる","誰から何を学びたい？"],
 ["恋人","二人を見守る天使","結びつき・選択","価値観に沿って選ぶ","関係や気持ちがかみ合わない","何を大切にして選ぶ？"],
 ["戦車","戦車の前の二体のスフィンクス","前進・意志","方向を決めて進む","焦りで足並みが乱れる","まずどちらへ進む？"],
 ["力","獅子と向き合う女性","忍耐・勇気","穏やかに力を使う","自信が揺らぐ","強く出ずにできることは？"],
 ["隠者","山上の老人と灯火","探求・内省","一人で考えを深める","孤立や考えすぎ","一人の時間を何に使う？"],
 ["運命の輪","空に浮かぶ車輪","転機・循環","流れの変化を受け止める","変化に振り回される","変化の中で選べることは？"],
 ["正義","剣と天秤","公平・判断","事実を見て判断する","偏りや責任回避","判断に足りない情報は？"],
 ["吊るされた男","片足で逆さに吊られた人物","保留・視点の転換","立ち止まって見直す","停滞を長引かせる","視点を変えると何が見える？"],
 ["死神","白馬に乗る骸骨","終わり・移行","区切りを受け入れる","手放しにくさ","何に区切りをつけたい？"],
 ["節制","二つの杯を持つ天使","調和・調整","違うものを無理なく合わせる","配分やペースが崩れる","何を少し減らし、何を増やす？"],
 ["悪魔","鎖でつながれた二人","執着・依存","自分を縛る習慣に気づく","縛りから離れ始める","いつも繰り返す習慣は？"],
 ["塔","雷が落ちる塔","崩壊・気づき","前提が崩れ、見直しが始まる","変化を先送りする","崩れても残る土台は？"],
 ["星","星空の下で水を注ぐ人物","希望・回復","先への希望を取り戻す","見通しが曇る","いま頼れる小さな希望は？"],
 ["月","月明かりの道と二つの塔","不確かさ・想像","不安や曖昧さを見つめる","霧が晴れ始める","事実と想像を分けると？"],
 ["太陽","白馬に乗る子どもとひまわり","喜び・明るさ","素直に喜びを味わう","楽しさが薄れ、期待が先走る","今日は何を喜べる？"],
 ["審判","ラッパを吹く天使","目覚め・再出発","過去を見直して応える","自分への評価が厳しくなる","もう一度取り組みたいことは？"],
 ["世界","花輪の中で踊る人物","完成・統合","一区切りを迎える","仕上げが残っている","何ができたら一区切り？"]
];
const tarotMajorDesign=[
 ["旅","#d8acd9","sarutahiko","旅路の道しるべ"],
 ["杖","#d4b687","monju","知恵を活かす"],
 ["書","#a3b7eb","kokuzo","知恵と内省"],
 ["穂","#a8c88e","ukanomitama","実りと育み"],
 ["冠","#d4b687","bishamon","守りと責任"],
 ["鍵","#d8acd9","shaka","教えを学ぶ"],
 ["結","#e0a0b1","okuninushi","縁を結ぶ"],
 ["車","#e0a185","fudo","揺るぎない意志"],
 ["獅","#d4b687","monju","獅子と知恵"],
 ["灯","#a3b7eb","jizo","道を照らす"],
 ["輪","#d8acd9","miroku","未来へのまなざし"],
 ["衡","#b8cbf0","michael","天秤の象徴"],
 ["逆","#a3b7eb","suigetsu","静かに見つめる"],
 ["骸","#c1a7ca","izanami","死と境界"],
 ["杯","#89c5ac","seoritsu","流れを整える"],
 ["鎖","#bd667a","mara","執着と誘惑"],
 ["雷","#e0a185","raijin","雷の象徴"],
 ["星","#b1a0e7","pleiades","星の輝き"],
 ["月","#a3b7eb","tsukuyomi","月の象徴"],
 ["日","#e6ca8b","amaterasu","太陽の象徴"],
 ["響","#b8cbf0","gabriel","知らせを伝える"],
 ["環","#89c5ac","dainichi","宇宙の象徴"]
];
const tarotMinorReadings={
 wands:[
  ["芽吹く杖","着想を行動に移す","熱意はあるが着手が遅れる"],
  ["地球儀を持つ人物","選択肢を比較し計画する","失敗を恐れ身近な選択に留まる"],
  ["船を見送る人物","試みの先を見渡し展開を待つ","計画の遅れを受けて範囲を見直す"],
  ["花綱のかかった四本の杖","節目を仲間と祝い、足場を固める","祝いが内輪に留まる、居場所が落ち着かない"],
  ["杖を交わす五人","意見の違いを練習や競争に活かす","対立を避けて本音を抱え込む"],
  ["月桂冠をつけた騎手","努力が認められ支持を得る","評価を追うあまり自分の基準を見失う"],
  ["高所から杖を構える人物","大切な立場を守り抜く","守るべき範囲を広げすぎて疲れる"],
  ["空を横切る八本の杖","物事が一気に進み連絡が届く","急ぎすぎや連絡の行き違いで足が止まる"],
  ["頭に包帯を巻いた見張り","経験を活かして最後まで持ちこたえる","警戒を解けず消耗する"],
  ["十本の杖を運ぶ人物","責任を背負い仕事を完遂する","負担を手放すか、一人で抱えて限界に近づく"],
  ["杖を見上げる若者","好奇心のまま新しい経験を試す","興味が散り何から始めるか迷う"],
  ["馬上で杖を掲げる騎士","勢いをつけて挑戦する","衝動が先に立ち途中で方向を変える"],
  ["ひまわりと黒猫のいる玉座","自信と親しみやすさで周囲を励ます","無理に明るく振る舞い自信が揺らぐ"],
  ["杖を持つ王とサラマンダー","構想を掲げ人を動かす","急な要求で周囲のペースを見失う"]
 ],
 cups:[
  ["水があふれる杯","感情や親しみが自然に湧く","感情を抑え込み受け取りにくくなる"],
  ["杯を交わす二人","互いの気持ちを確かめ協力する","関係の釣り合いや期待を見直す"],
  ["杯を掲げる三人","喜びや成果を仲間と分かち合う","付き合いに疲れて自分の時間を求める"],
  ["木の下で杯を見つめる人物","休んで気持ちを確かめる","閉じこもりから抜け、新しい誘いに目を向ける"],
  ["倒れた杯と背後の二つの杯","喪失を悼み、残ったものに気づく","悔いから離れ残った支えを受け入れる"],
  ["花の入った杯を渡す子ども","思い出や素朴な優しさを取り戻す","昔の理想にとらわれ現在を見落とす"],
  ["雲に浮かぶ七つの杯","選択肢や願いを想像する","空想から離れ選択肢を絞る"],
  ["杯を置いて去る旅人","満たされない状況を離れ意味を探す","離れるか留まるか決めかねる"],
  ["九つの杯を背に座る人物","手に入れたものを味わう","満足を外からの評価や物に求めすぎる"],
  ["虹に並ぶ十の杯","続いていく安心や喜びを分かち合う","理想の家族像や関係像を押しつけてしまう"],
  ["杯から顔を出す魚","思いがけない感情や着想を受け取る","繊細さゆえに想像の中へ引きこもる"],
  ["杯を持ち静かに進む騎士","気持ちを言葉や申し出にする","理想化して現実の相手を見失う"],
  ["装飾のある杯を見つめる女王","共感しながら気持ちを受け止める","他人の気持ちを抱え込みすぎる"],
  ["波の上の玉座","揺れる状況で感情を穏やかに扱う","冷静さを装い気持ちを抑え込む"]
 ],
 swords:[
  ["冠を貫く剣","事実を見抜き明確に言葉にする","情報が曖昧で判断や伝達がぶれる"],
  ["目隠しと交差する剣","結論を保留し両方の立場を見渡す","判断材料が多すぎて決められなくなる"],
  ["三本の剣が刺さる心臓","痛みや失望を認める","傷が癒え始める、または痛みが残る"],
  ["横たわる騎士の像","休息を取り考えを整える","十分に休めず再始動を急ぐ"],
  ["剣を拾う人物と去る二人","勝ち負けの代償を確かめる","争いを終わらせる糸口を探す"],
  ["剣を積んだ舟","距離を取り落ち着ける場所へ移る","過去の問題を持ち越し移行が滞る"],
  ["剣を抱えて立ち去る人物","正面突破を避け計画的に動く","隠していたことに向き合う"],
  ["剣に囲まれ目隠しされた人物","思い込みで選択肢が見えにくい","制約を見直し動ける範囲を見つける"],
  ["寝台で顔を覆う人物","心配や後悔が頭から離れない","不安を口に出し支えを求める"],
  ["十本の剣と遠くの夜明け","つらい局面が終わりに達する","終わりを受け入れ回復を始める"],
  ["風の中で剣を構える若者","疑問を持ち情報を確かめる","確かめずに言葉が先走る"],
  ["剣を掲げて疾走する騎士","決断を行動に移し突破する","急ぎすぎて相手や条件を見落とす"],
  ["剣を掲げ片手を差し伸べる女王","境界を示し率直に伝える","率直さがきつい言い方に変わる"],
  ["剣を正面に構える王","原則に沿って公平に判断する","理屈を押し通し事情を聞き落とす"]
 ],
 pentacles:[
  ["庭の上に差し出された金貨","仕事や暮らしに具体的な機会を得る","条件を確かめず機会を逃す、または投資を急ぐ"],
  ["二枚の金貨をつなぐ輪","複数の用事や支出をやりくりする","手を広げすぎ優先順位が崩れる"],
  ["建物を手がける職人たち","技術を持ち寄り協力して仕上げる","役割や品質の認識がそろわない"],
  ["金貨を抱え込む人物","貯めたものを守り安定を図る","守りに固執する、または緩めて循環させる"],
  ["雪の中を歩く二人","不足や孤立を認め使える支援を探す","助けを受け取り状況が回復し始める"],
  ["天秤を持ち金貨を配る人物","資源や助けを適切に分かち合う","与える側と受け取る側の力が偏る"],
  ["金貨が実る茂みを眺める人物","成果を点検し育つ時間を待つ","かけた時間と見返りが釣り合うか問い直す"],
  ["金貨を彫る職人","反復練習で技術を積み上げる","作業をこなすだけになり目的を見失う"],
  ["庭園と手袋にとまる鳥","自分で築いた暮らしの余裕を味わう","余裕に見えても費用や負担が大きい"],
  ["門の下の家族と犬","暮らしの基盤や蓄えを次へつなぐ","所有や家族の期待でもめる"],
  ["金貨を見つめる若者","学びや仕事の計画を具体化する","計画を立てても練習や実行が続かない"],
  ["金貨を持ち馬を止めた騎士","地道な習慣で約束を果たす","手順にこだわり停滞する"],
  ["自然の中で金貨を抱く女王","実際の世話で人や暮らしを支える","人を気遣いすぎ自分の生活が後回しになる"],
  ["葡萄に囲まれた王","得た資源を安定して運用する","利益や所有にこだわり柔軟さを失う"]
 ]
};
const tarotRanks=["エース","2","3","4","5","6","7","8","9","10","ペイジ","ナイト","クイーン","キング"];
const tarotSuits=[
 ["wands","ワンド","杖","行動と創造","#e0a185","神"],
 ["cups","カップ","杯","感情と関係","#91b7e8","惑星"],
 ["swords","ソード","剣","思考と判断","#c4d9ef","天使"],
 ["pentacles","ペンタクル","銭","暮らしと資源","#a8c88e","花"]
];
const tarotDeckGroups=[
 {id:"major",label:"大アルカナ",cards:tarotArcana.map(([name,motif,theme,upright,reversed,prompt],number)=>{
  const [symbol,color,relatedId,relatedTheme]=tarotMajorDesign[number];
  return {id:`major-${number}`,name,number,symbol,color,frame:"占い",motif,theme,upright,reversed,prompt,relatedId,relatedTheme};
 })},
 ...tarotSuits.map(([id,label,symbol,theme,color,frame])=>({
  id,label,cards:tarotMinorReadings[id].map(([motif,upright,reversed],index)=>({
   id:`${id}-${index+1}`,name:`${label}の${tarotRanks[index]}`,rank:tarotRanks[index],symbol,color,frame,motif,theme,upright,reversed
  }))
 }))
];
const tarotCatalog=tarotDeckGroups.flatMap(({id,label,cards})=>cards.map(item=>({...item,arcana:id==="major"?label:`小アルカナ ${label}`})));
const tarotById=new Map(tarotCatalog.map(item=>[item.id,item]));
const tarotReadingDetails=({upright,reversed,prompt,relatedId,relatedTheme})=>{
 const related=byId[relatedId];
 return `<dl><dt>正位置</dt><dd>${upright}</dd><dt>逆位置</dt><dd>${reversed}</dd>${prompt?`<dt>自分への問い</dt><dd>${prompt}</dd>`:""}</dl>
  ${related?`<p class="tarot-related"><a href="#${esc(related.id)}">${esc(related.name.replace(/（.*$/,""))}</a><small>${relatedTheme}</small></p>`:""}`;
};
const tarotArtPaths={
 "major-0":"img/tarot-fool_l.webp",
 "major-2":"img/tarot-high-priestess_l.webp",
 "major-3":"img/tarot-empress_l.webp"
};
// ビルド済みの絵がある札だけを登録し、未収録の札は文字で表示する。
for (const [number,slug] of [[1,"magician"],[4,"emperor"],[5,"hierophant"],[6,"lovers"]]) {
 const path=`img/tarot-${slug}_l.webp`;
 if (typeof IMGS!=="undefined" && IMGS[path]) tarotArtPaths[`major-${number}`]=path;
}
// Older branch previews embed only the images from the local checkout.
const tarotArtFallback={"img/tarot-fool_l.webp":"@embed(img/embedded/tarot-fool.webp)","img/tarot-high-priestess_l.webp":"@embed(img/embedded/tarot-high-priestess.webp)","img/tarot-empress_l.webp":"@embed(img/embedded/tarot-empress.webp)"};
const tarotArtSource=path=>{
 const source=U(path);
 return source===path?tarotArtFallback[path]:source;
};
const tarotArtwork=(item,reversed=false)=>`<img class="tarot-art${reversed?" is-reversed":""}" src="${esc(tarotArtSource(tarotArtPaths[item.id]))}" alt="${esc(item.name)}" width="480" height="720" loading="lazy" decoding="async">`;
const tarotFace=(item,reversed=false)=>{
 if(tarotArtPaths[item.id]){
  return `<div class="tarot-face tarot-face-art">${tarotArtwork(item,reversed)}</div>`;
 }
 return `<div class="tarot-face tarot-face-placeholder${reversed?" is-reversed":""}" style="--tarot-accent:${item.color}">
  <span class="tarot-face-number" aria-hidden="true">${esc(item.rank ?? item.number)}</span>
  <span class="tarot-face-symbol" aria-hidden="true">${esc(item.symbol)}</span>
  <strong class="tarot-face-name">${esc(item.name)}</strong>
 </div>`;
};
const tarotListCard=item=>`<details class="tarot-inline">
 <summary aria-label="${esc(item.name)}">${tarotFace(item)}</summary>
 <div class="tarot-card" style="--tarot-accent:${item.color}">${tarotReadingDetails(item)}</div>
 </details>`;
const tarotCardMarkup=item=>`<details class="tarot-card" data-tarot-card="${item.id}" style="--tarot-accent:${item.color}">
 <summary aria-label="${esc(item.name)}">${tarotFace(item)}</summary>
 ${tarotReadingDetails(item)}
 </details>`;
const tarotPositions=["過去","現在","未来"];
const tarotSpread=Array(3).fill(null);
const drawTarotSlot=index=>{
 if(tarotSpread[index])return;
 const dealt=new Set(tarotSpread.filter(Boolean).map(({card})=>card.id));
 const available=tarotCatalog.filter(card=>!dealt.has(card.id));
 tarotSpread[index]={card:available[Math.floor(Math.random()*available.length)],reversed:Math.random()<.5};
};
const tarotOrientation=draw=>draw.reversed?"逆位置":"正位置";
const tarotMeaning=draw=>draw.reversed?draw.card.reversed:draw.card.upright;
const tarotQuestions=[
 "最初の一歩に何を用意する？","二つの選択肢を何で比べる？","誰と何を分かち合いたい？","今の自分が落ち着ける場所は？",
 "困ったときに頼れる人は？","受け取ったものをどう返したい？","今、力を注ぐものを一つ選ぶなら？","何を続け、何を手放す？",
 "ここまでの自分をどう労いたい？","どこまでできたら一区切り？","初めてのつもりで何を学びたい？","動く前に何を確かめる？",
 "自分をいたわる時間をどう作る？","引き受ける責任の範囲は？"
];
const tarotQuestion=card=>card.prompt||tarotQuestions[Number(card.id.split("-")[1])-1];
function tarotPreview(card){
 const art=tarotArtPaths[card.id]?tarotArtwork(card):`<span class="deck-mark">${esc(card.symbol)}</span>`;
 return `<article class="leaf-card deck-preview" tabindex="0" style="--tone:${card.color}">
  <div class="deck-front">${art}<b>${card.name}</b><small>${card.arcana}</small></div>
  <dl><dt>正位置</dt><dd>${card.upright}</dd><dt>逆位置</dt><dd>${card.reversed}</dd><dt>自分への問い</dt><dd>${tarotQuestion(card)}</dd></dl>
 </article>`;
}
// 各札を正位置・逆位置の順に、行動・内省・関係・基盤・転換の視点に割り当てる。
// 逆位置で解放や回復を表す札もあるため、向きだけで吉凶を判定しない。
const tarotLenses={
 major:"行基 行省 省省 縁縁 基基 基転 縁縁 行基 縁省 省縁 転基 省省 省行 転省 基基 省転 転基 行省 省転 縁省 転縁 基行",
 wands:"行省 省行 行基 縁縁 行縁 縁省 基基 行縁 基省 基転 行省 行基 縁省 行縁",
 cups:"縁省 縁基 縁省 省行 転縁 縁省 省行 転省 省縁 縁縁 省省 縁省 縁基 省縁",
 swords:"省省 省基 省転 省基 省縁 転省 行省 省行 省縁 転転 省省 行基 縁縁 基縁",
 pentacles:"行基 基基 縁縁 基転 縁転 縁基 省省 行省 基基 基縁 行基 基転 縁基 基省"
};
function tarotLens({card,reversed}){
 const [suit,num]=card.id.split("-");
 return tarotLenses[suit].split(" ")[Number(num)-(suit==="major"?0:1)][Number(reversed)];
}
const tarotBridges={
 行行:"一度試したことで、次に試したいことが見えてきます。前回と一つだけ条件を変えると、何が効いたのかを確かめられます。",
 行省:"動いてみて初めてわかったことに目を向けましょう。予想と違った点に、迷いを解く手がかりがあります。",
 行縁:"自分から起こした動きが、誰かの気持ちに触れる場面です。相手がどう受け取ったか、短い言葉で尋ねてみましょう。",
 行基:"勢いで始めたことを続けるには、時間の確保が鍵です。忙しい日にもできる最小の手順を決めておきましょう。",
 行転:"試したからこそ、当初の目的と今の望みの差が見えます。次にも持っていきたい経験を一つ選んでください。",
 省行:"考え続けてきた問いを、小さな実験に変える流れです。やり直しの利く範囲で一度だけ試すと、次の判断材料が得られます。",
 省省:"同じ問いに何度も戻るときは、紙を二つに分け、実際に起きたことと想像したことを書き分けてみましょう。",
 省縁:"一人で考えていたことに、誰かの視点を迎える余地があります。まだ答えが出ていない部分から話してみてください。",
 省基:"考えを形にするには、使える時間や費用が判断の軸になります。無理なく守れる上限を先に決めましょう。",
 省転:"見つめ直すうちに、以前の答えが今の自分に合わなくなることもあります。もう守らなくてよい前提はありますか。",
 縁行:"やり取りの中で芽生えた望みを、自分で実行できる形にしてみましょう。相手に頼む部分と自分で始める部分を分けると動きやすくなります。",
 縁省:"相手の期待に耳を傾けたあと、自分の声も聞く時間です。返事をする前に、本当に望んでいることを一行書いてみてください。",
 縁縁:"二人の間で同じ言葉が違う意味を持っているかもしれません。最近の具体的な場面を一つ挙げて、受け止め方を確かめてみましょう。",
 縁基:"気遣いを続けるには、役割の偏りに気づくことが大切です。誰が何をいつまで引き受けるか、言葉にしておきましょう。",
 縁転:"関わり方を変える余地があります。大切にしたい部分を残しつつ、会う頻度や連絡の仕方を一つ調整してみましょう。",
 基行:"これまで整えてきたものの中に、すぐ使える道具がありそうです。手元にあるものだけで、どこまで試せるでしょうか。",
 基省:"慣れた手順ほど目的を忘れやすいものです。いつもの作業のうち、今も役に立っている部分を確かめてみてください。",
 基縁:"暮らしや仕事の土台を支えている人に目を向ける流れです。助かったことを具体的に伝えると、次の相談もしやすくなります。",
 基基:"日々の積み重ねが焦点です。一週間の予定に余白を一つ作り、負担がどう変わるか観察してみましょう。",
 基転:"守ってきたものと変えたいものを分ける時期です。変化の最中にも続けられる習慣を一つ残しておきましょう。",
 転行:"区切りが生んだ余白を、新しい経験に使う機会です。前と同じ予定で埋める前に、気になることを少し試してみてください。",
 転省:"変化を受け止める速さは人それぞれです。変わってほっとしたことと、まだ惜しいことの両方に名前をつけてみましょう。",
 転縁:"変化のあとには周囲との距離も変わります。今の自分に必要な支えを、信頼できる人に一つ伝えてみましょう。",
 転基:"状況が動いたあと、安心して戻れる日課が助けになります。明日の朝に無理なくできることから整えてみましょう。",
 転転:"変化が重なると、一度に結論を出したくなります。今日決める必要があることと、様子を見られることを分けましょう。"
};
function spreadReading(draws){
 const [past,now,future]=draws;
 const lens=draws.map(tarotLens);
 const focus={行:"まず試すこと",省:"自分の考え",縁:"人との関わり",基:"生活の土台",転:"変化の受け止め方"};
 const repeated=lens.find((v,i)=>lens.indexOf(v)!==i);
 const thread=lens.every(v=>v===lens[0])?`三枚を通して「${focus[lens[0]]}」がテーマです。過去と未来を比べて、今どこで流れを変えられるか考えてみましょう。`:repeated?`二枚に共通するのは「${focus[repeated]}」です。${lens[0]===lens[2]&&lens[1]!==lens[0]?`以前の課題に、今度は「${focus[lens[1]]}」を意識して向き合えそうです。`:""}`:`「${focus[lens[0]]}」から「${focus[lens[1]]}」へ。これからは「${focus[lens[2]]}」にも目を向けてみましょう。`;
 const suits=draws.map(d=>d.card.id.split("-")[0]);
 const suit=suits.find((s,i)=>suits.indexOf(s)!==i);
 const echoes={
  major:"大アルカナが重なりました。いま考えている選択が、半年後にどんな自分でいたいかと結びつくか、少し長い目で眺めてみましょう。",
  wands:"ワンドが重なり、熱意の使いどころが問われています。始めたいことを一つ選んだら、代わりに休むことも一つ決めてみましょう。",
  cups:"カップが重なりました。自分が感じたことと、相手もそう感じていると思ったことを分けてみると、次に聞きたいことが見えてきます。",
  swords:"ソードが重なり、言葉の選び方が鍵になります。心に残る一言を、自分にも相手にも伝わる表現に書き換えてみてください。",
  pentacles:"ペンタクルが重なりました。一週間の時間やお金の使い道を振り返ると、大切にしたいことと実際の配分の差が見えてきます。"
 };
 return `<div class="tarot-spread-reading" role="status"><h3>3枚から読む流れ</h3><p>${thread}</p>
 <h4>過去から現在へ　${past.card.name} → ${now.card.name}</h4>
 <p>「${tarotMeaning(past)}」という過去の経験を、今の「${tarotMeaning(now)}」に重ねてみましょう。${tarotBridges[lens[0]+lens[1]]}</p>
 <h4>現在から未来へ　${now.card.name} → ${future.card.name}</h4>
 <p>未来の${future.card.name}が示す可能性は「${tarotMeaning(future)}」。${tarotBridges[lens[1]+lens[2]]===tarotBridges[lens[0]+lens[1]]?`今の「${now.card.motif}」から、未来の「${future.card.motif}」へ。二つの絵を思い浮かべたとき、どんな変化を望みますか。`:tarotBridges[lens[1]+lens[2]]}</p>
 ${suit?`<p>${echoes[suit]}</p>`:""}<h4>今日の問い</h4><p>${tarotQuestion(now.card)}</p></div>`;
}
const tarotDrawMarkup=()=>{
 const ready=tarotSpread.every(Boolean);
 return `<h2 id="tarot-draw-heading">3枚引き</h2>
 <div class="cards tarot-spread">${tarotPositions.map((label,index)=>{
  const draw=tarotSpread[index];
  if(!draw)return `<div class="tarot-drawn"><button type="button" class="tarot-draw-back" data-tarot-draw-slot="${index}" aria-label="${label}のカードを引く"><span aria-hidden="true">✧</span>引く</button><small>${label}</small></div>`;
  const {card,reversed}=draw,related=byId[card.relatedId];
  return `<article class="tarot-drawn" tabindex="-1" aria-label="${label}、${card.name}、${tarotOrientation(draw)}" data-tarot-result-slot="${index}" style="--tarot-accent:${card.color}">
   ${tarotFace(card,reversed)}${tarotArtPaths[card.id]?`<b class="${reversed?"is-reversed":""}">${card.name}</b>`:""}
   <strong>${label}</strong>
   <p>${tarotMeaning(draw)}</p>
   ${related?`<a href="#${esc(related.id)}">${esc(related.name.replace(/（.*$/,""))}</a>`:""}
  </article>`;
 }).join("")}</div>
 ${ready?spreadReading(tarotSpread):""}
 ${tarotSpread.some(Boolean)?'<button type="button" data-tarot-reset>引き直す</button>':""}`;
};
const tarotMarkup=()=>`<section class="band tarot-page"><div class="wrap">
 <a href="#uranai">← 占い</a>
 <h1>タロットカード</h1>
 <p>ウェイト＝スミス版を基にした78枚。正位置は絵柄が上下そのまま、逆位置は上下が逆の向きです。ここでは向きごとの読み方の例を紹介します。</p>
 <div class="tarot-filters" role="group" aria-label="カードの分類">
  ${tarotDeckGroups.map(({id,label},index)=>`<button type="button" data-tarot-group="${id}" aria-controls="tarot-${id}" aria-pressed="${index===0}">${label}</button>`).join("")}
 </div>
 ${tarotDeckGroups.map(({id,label,cards},index)=>`<section id="tarot-${id}" aria-labelledby="tarot-heading-${id}" ${index?"hidden":""}>
  <h2 id="tarot-heading-${id}">${index?"小アルカナ · ":""}${label}（${cards.length}枚）</h2>
  <div class="tarot-grid">${cards.map(tarotPreview).join("")}</div>
 </section>`).join("")}
 <p>図鑑へのリンクは、八百万図鑑が絵柄やテーマから選んだ関連項目です。</p>
 <p>絵柄とカード構成の参考文献 <a href="https://www.willemwitteveen.com/wp-content/uploads/2018/12/The-Pictorial-Key-to-the-Tarot.pdf">A. E. ウェイト『タロット図解』</a></p>
 </div></section>`;
const bindTarotGroups=()=>{
 const filters=document.querySelector(".tarot-filters");
 filters.addEventListener("click",event=>{
  const selected=event.target.closest("[data-tarot-group]");
  if(!selected)return;
  for(const button of filters.querySelectorAll("[data-tarot-group]")){
   const active=button===selected;
   button.setAttribute("aria-pressed",String(active));
   $(button.getAttribute("aria-controls")).hidden=!active;
  }
 });
};
const tarotDetailMarkup=item=>`<section class="band tarot-page"><div class="wrap">
 <a href="#uranai-tarot">← タロットカード一覧</a>
 <h1>${item.name}</h1>
 <p>${item.arcana}</p>
 <div class="tarot-grid">${tarotCardMarkup(item).replace("<details ","<details open ")}</div>
 <p>関連する図鑑項目は、絵柄やテーマに沿って選んでいます。</p>
 </div></section>`;
