const fs=require('fs');const s=fs.readFileSync('/tmp/t.js','utf8');
global.document={getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},body:{},fonts:null};global.window={addEventListener(){}};global.location={hash:""};global.localStorage={getItem:()=>null,setItem(){}};
eval(s.replace(/route\(\);\s*\}\s*$/,'global.__E=E;global.__T=TABS;global.__kd=kd;}'));
const E=__E,T=__T,kd=__kd,base=n=>n.replace(/（.+?）/g,"").trim();
const idx=new Map(E.map((e,i)=>[e.id,i]));
const sub=(k,n)=>{const t=T.find(x=>x[0]===k);const f=t[2].find(x=>x[0]===n);return e=>f[1](e)};
const PFX={"神":"G","仏":"B","天使":"A","悪魔":"D","妖怪":"Y","神獣・霊獣":"M","宇宙的存在":"U","惑星":"P","星座":"C","パワーストーン":"S","数字":"N"};
const TOP={
"神:日本神話":"天之御中主神 高御産巣日神 神産巣日神 宇摩志阿斯訶備比古遅神 天之常立神 国之常立神 豊雲野神 伊邪那岐命 伊邪那美命 天照大御神 月読命 須佐之男命 天忍穂耳命 邇邇芸命 大国主命 大物主神 少名毘古那神 事代主神 建御名方神 建御雷神 経津主神 天宇受売命 天手力男神 思兼神 猿田毘古神 豊受大御神 宇迦之御魂神 大山津見神 木花之佐久夜毘売 瀬織津姫 菊理媛神 八幡神",
"神:ギリシャ神話":"カオス ガイア ウラノス クロノス レア ゼウス ヘラ ポセイドン ハデス デメテル ヘスティア アテナ アポロン アルテミス アレス アフロディテ ヘパイストス ヘルメス ディオニュソス ペルセポネ",
"神:北欧神話":"オーディン フリッグ トール バルドル ロキ テュール ヘイムダル フレイ フレイヤ ニョルズ",
"神:エジプト神話":"ラー アメン アテン オシリス イシス ホルス セト ネフティス アヌビス トート プタハ マアト ハトホル",
"神:インド神話":"ブラフマー ヴィシュヌ シヴァ ラクシュミー サラスヴァティー パールヴァティー ドゥルガー カーリー ガネーシャ インドラ アグニ スーリヤ ヴァルナ ヤマ クリシュナ ラーマ ハヌマーン",
"神:メソポタミア神話":"ナンム アン エンリル エンキ イナンナ マルドゥク ティアマト",
"神:中国神話":"元始天尊 霊宝天尊 太上老君 玉皇大帝 盤古 女媧 伏羲 西王母 東王公",
"神:ケルト神話":"ダヌ ダグザ ルー モリガン ブリギッド",
"神:中東・西アジア":"アフラ・マズダー アシャ ミスラ アナーヒター エル アシェラ バアル アナト",
"神:人神":"菅原道真 平将門 崇徳院 徳川家康 豊臣秀吉 織田信長",
"仏:羅漢":"羅漢とは 十大弟子 十六羅漢 五百羅漢 賓頭盧尊者",
"仏:如来":"大日如来 釈迦如来 阿弥陀如来 薬師如来 阿閦如来 宝生如来 不空成就如来 盧舎那仏 多宝如来",
"仏:菩薩":"聖観音 十一面観音 千手観音 如意輪観音 馬頭観音 准胝観音 不空羂索観音 文殊菩薩 普賢菩薩 地蔵菩薩 弥勒菩薩 虚空蔵菩薩 勢至菩薩 日光菩薩 月光菩薩",
"仏:明王":"不動明王 降三世明王 軍荼利明王 大威徳明王 金剛夜叉明王 愛染明王 孔雀明王 烏枢沙摩明王",
"仏:天部":"梵天 帝釈天 毘沙門天 持国天 増長天 広目天 大黒天 弁財天 吉祥天 韋駄天 歓喜天 摩利支天 荼枳尼天 閻魔大王",
"天使:all":"メタトロン セラフィム ケルビム ソロネ ドミニオン ヴァーチャー パワー プリンシパリティ アークエンジェル エンジェル ミカエル ガブリエル ラファエル ウリエル サンダルフォン ラグエル サリエル レミエル アズラエル",
"悪魔:キリスト教悪魔":"サタン ルシファー ベルゼブブ レヴィアタン マモン アスモデウス ベルフェゴール",
"妖怪:日本妖怪":"酒呑童子 九尾の狐 大嶽丸 八岐大蛇 ぬらりひょん 鬼 天狗 河童",
"神獣・霊獣:all":"黄龍 龍 青龍 朱雀 白虎 玄武 麒麟 鳳凰 応龍 赤龍 ドラゴン フェニックス",
"星座:all":"牡羊座 牡牛座 双子座 蟹座 獅子座 乙女座 天秤座 蠍座 射手座 山羊座 水瓶座 魚座",
};
const BLK={
"神":{order:["日本神話","ギリシャ神話","北欧神話","エジプト神話","インド神話","メソポタミア神話","中国神話","ケルト神話","中東・西アジア","ヨーロッパ各地","朝鮮・チベット","アイヌ","東南アジア","オセアニア","南北アメリカ","アフリカ","人神"],prio:["人神","日本神話","ギリシャ神話","北欧神話","エジプト神話","インド神話","メソポタミア神話","中国神話","ケルト神話","中東・西アジア","ヨーロッパ各地","朝鮮・チベット","アイヌ","東南アジア","オセアニア","南北アメリカ","アフリカ"]},
"仏":{order:["如来","菩薩","明王","天部","羅漢","祖師・高僧","曼荼羅","お経"],prio:["お経","曼荼羅","祖師・高僧","羅漢","明王","如来","菩薩","天部"]},
"悪魔":{order:["キリスト教悪魔","堕天使","ソロモン72柱","グリモワール系","世界の悪魔"],prio:["ソロモン72柱","堕天使","キリスト教悪魔","グリモワール系","世界の悪魔"]},
"妖怪":{order:["日本妖怪","中国妖怪","欧州妖精","都市伝説","精霊"],prio:["精霊","都市伝説","欧州妖精","中国妖怪","日本妖怪"]},
"宇宙的存在":{order:["星の存在","UFO・伝説"],prio:["星の存在","UFO・伝説"]},
};
const out={},rep=[];
for(const [k,P] of Object.entries(PFX)){
 const items=E.filter(e=>kd(e)===k);const B=BLK[k];const blocks={};
 for(const e of items){let b="all";if(B){b=B.prio.find(n=>sub(k,n)(e))||B.order[B.order.length-1]}(blocks[b]=blocks[b]||[]).push(e)}
 const order=B?B.order:["all"];
 order.forEach((bn,bi)=>{let L=blocks[bn]||[];const top=(TOP[k+":"+bn]||"").split(" ").filter(Boolean);
  const byName=new Map(L.map(e=>[base(e.name),e]));
  // group anchors
  const anchor=e=>{const g=(e.facts.find(f=>f[0]==="グループ")||[])[1];if(g){const gn=g.split(/[（、]/)[0];const p=L.find(x=>x!==e&&base(x.name)===gn)||items.find(x=>x!==e&&base(x.name)===gn);if(p&&L.includes(p))return [idx.get(p.id),1]}return [idx.get(e.id),0]};
  const t=top.map(n=>byName.get(n)).filter(Boolean);const tset=new Set(t);
  let rest=L.filter(e=>!tset.has(e));
  if(bn==="ソロモン72柱")rest.sort((a,b)=>(+(a.facts[0][1].match(/第(\d+)位/)||[0,999])[1])-(+(b.facts[0][1].match(/第(\d+)位/)||[0,999])[1]));
  else if(k==="数字")rest.sort((a,b)=>(parseInt(base(a.name))||9999)-(parseInt(base(b.name))||9999));
  else if(k==="パワーストーン")rest.sort((a,b)=>{const m=x=>{const t=x.tags.find(t=>/月の誕生石$/.test(t));return t?parseInt(t):99};return m(a)-m(b)||idx.get(a.id)-idx.get(b.id)});
  else rest.sort((a,b)=>{const A=anchor(a),Bv=anchor(b);return A[0]-Bv[0]||A[1]-Bv[1]||idx.get(a.id)-idx.get(b.id)});
  const seq=[...t,...rest];
  seq.forEach((e,i)=>{out[e.id]=P+String(bi*5000+(i+1)*10).padStart(5,"0")});
  rep.push(`${P} ${bn}(${seq.length}): `+seq.slice(0,12).map(e=>out[e.id]+base(e.name)).join(" "));
  const missTop=top.filter(n=>!byName.has(n));if(missTop.length)rep.push("  missingTop: "+missTop.join(" "));
 });
}
console.log(Object.keys(out).length,E.length);
console.log(rep.join("\n"));
fs.writeFileSync('/tmp/nomap.json',JSON.stringify(out));
const vals=Object.values(out);console.log("dup",vals.length-new Set(vals).size);
