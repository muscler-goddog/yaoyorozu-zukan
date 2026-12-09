/* 一覧カード用：存在ごとの線画シンボル（24×24・stroke）。名前・タグ・説明の言葉から絵柄を選び、なければ分類の絵柄 */
const ES_ICON={
 fox:'<path d="M5 4l3 6M19 4l-3 6"/><path d="M5 4c-1 5 0 9 3 12l4 4 4-4c3-3 4-7 3-12l-5 5h-4Z"/><path d="M9.5 13h.01M14.5 13h.01" stroke-width="2.4"/>',
 dragon:'<path d="M3.5 19c1.5 1.5 4 1.5 5.5 0s1-4-1.5-4.5S4 12 6 10s5-1 6 1 4 2 5.5 0 .5-4.5-2-4.5"/><path d="M15.5 6.5 14 3.5M17.5 7l2-3M18.5 9.5c1.5.5 2.5 0 3-1"/><circle cx="16.3" cy="8.3" r=".7" fill="currentColor"/>',
 snake:'<path d="M16 5c2 0 3 1 3 2.5S17.5 10 15 10H9c-2.5 0-4 1.5-4 3.5S6.5 17 9 17h6c2 0 3 1 3 2"/><path d="M16 5h-2"/><circle cx="17" cy="6.5" r=".5" fill="currentColor"/>',
 cat:'<path d="M6 20V9L5 4l4 3h6l4-3-1 5v11"/><path d="M9.5 12.5h.01M14.5 12.5h.01" stroke-width="2.4"/><path d="M11 15.5l1 1 1-1M3 14h4M3 17h4M17 14h4M17 17h4"/>',
 bird:'<path d="M3 11c4-1 7 0 9 3 2-5 5-8 9-8-1 4-3 7-6 9-2 1.5-5 2-8 1"/><path d="M7 16l-3 4M10 17l-1 4"/>',
 fish:'<path d="M3 12c3-5 10-6 15 0-5 6-12 5-15 0Z"/><path d="M18 12l3-3v6Z"/><circle cx="7.5" cy="11" r=".6" fill="currentColor"/>',
 dog:'<path d="M6 8l-2-4 5 2h6l5-2-2 4v6c0 4-3 7-6 7s-6-3-6-7Z"/><path d="M9.5 12h.01M14.5 12h.01" stroke-width="2.4"/><path d="M11 16h2l-1 1.5Z"/>',
 horse:'<path d="M8 21v-6l-3-2 2-6 5-3 4 2 3 5-3 2-2-2v10"/><path d="M12 4l-1-2"/>',
 ox:'<path d="M4 5c0 3 2 5 4 5M20 5c0 3-2 5-4 5"/><path d="M8 9h8l1 6c0 3-2 5-5 5s-5-2-5-5Z"/><path d="M10 17h4"/>',
 deer:'<path d="M9 9L6 3M6 6H4M9 6l2-3M15 9l3-6M18 6h2M15 6l-2-3"/><path d="M8 10h8l-1 5-3 5-3-5Z"/>',
 rabbit:'<path d="M9 10C7 6 7 3 9 3s2 4 1 7M15 10c2-4 2-7 0-7s-2 4-1 7"/><ellipse cx="12" cy="15" rx="5.5" ry="5"/><path d="M10 14h.01M14 14h.01" stroke-width="2.4"/>',
 turtle:'<ellipse cx="12" cy="13" rx="7" ry="5"/><path d="M12 8v10M5.5 13h13M19 12l3-1M7 17l-2 2M17 17l2 2M7 9.5 5 7M17 9.5 19 7"/>',
 spider:'<circle cx="12" cy="13" r="3.5"/><circle cx="12" cy="8" r="2"/><path d="M9 11 4 7M9 13H3M9 15l-5 4M15 11l5-4M15 13h6M15 15l5 4"/>',
 tiger:'<circle cx="12" cy="13" r="7"/><path d="M6 8 5 4l4 2M18 8l1-4-4 2M12 6v3M9 7l1 2M15 7l-1 2M9.5 13h.01M14.5 13h.01" stroke-width="1.6"/><path d="M11 16h2"/>',
 monkey:'<circle cx="12" cy="12" r="6"/><circle cx="5" cy="11" r="2"/><circle cx="19" cy="11" r="2"/><path d="M9 15c2 2 4 2 6 0M10 11h.01M14 11h.01" stroke-width="1.8"/>',
 fire:'<path d="M12 21c-4 0-6-3-6-6 0-4 4-6 4-11 3 2 5 5 5 8 1-1 1.5-2 1.5-3 1.5 1.5 1.5 3.5 1.5 6 0 3-2 6-6 6Z"/><path d="M12 21c-1.5 0-2.5-1-2.5-2.5S12 15 12 15s2.5 2 2.5 3.5S13.5 21 12 21Z"/>',
 thunder:'<path d="M13 2 5 13h6l-2 9 9-12h-6l2-8Z"/>',
 water:'<path d="M12 3C9 8 6 11 6 14.5a6 6 0 0 0 12 0C18 11 15 8 12 3Z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>',
 wave:'<path d="M2 15c3 0 3-3 6-3s3 3 6 3 3-3 6-3M2 19c3 0 3-3 6-3s3 3 6 3 3-3 6-3"/><path d="M4 10c2-4 7-6 10-3-3 0-4 2-3 4"/>',
 wind:'<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7"/>',
 snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5"/>',
 mountain:'<path d="M2 20 9 7l4 6 2-3 7 10Z"/><path d="M7.5 10l1.5 2 1.5-2"/>',
 tree:'<path d="M12 21v-6"/><path d="M12 3 6 11h3l-4 5h14l-4-5h3Z"/>',
 moon:'<path d="M15 3.5a8.5 8.5 0 1 0 5.5 14A7 7 0 0 1 15 3.5Z"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
 star:'<path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7Z"/>',
 constellation:'<circle cx="5" cy="17" r="1.2" fill="currentColor"/><circle cx="10" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="13" r="1.2" fill="currentColor"/><circle cx="19" cy="5" r="1.2" fill="currentColor"/><path d="M5 17l5-8 5 4 4-8" stroke-width="1"/>',
 planet:'<circle cx="12" cy="12" r="5.5"/><path d="M3 15c-2 3 4 3 10 0s10-7 8-9c-1-1-3-.5-5 .5"/>',
 galaxy:'<path d="M12 12c0-2 2-3 3.5-2S17 14 13 15s-7-2-6-6 6-5 9-4M12 12c0 2-2 3-3.5 2"/><path d="M16 5c4 2 5 8 1 12M8 19c-4-2-5-8-1-12"/>',
 cloud:'<path d="M7 18a4 4 0 1 1 .8-7.9A5.5 5.5 0 0 1 18.5 11 3.5 3.5 0 0 1 18 18Z"/>',
 sword:'<path d="M12 2.5 14 5v11h-4V5Z"/><path d="M7 16h10M12 16v5M10.5 21h3"/>',
 bow:'<path d="M6 3c8 3 8 15 0 18"/><path d="M6 3v18M4 12h16M17 9l3 3-3 3"/>',
 mirror:'<circle cx="12" cy="10" r="7"/><circle cx="12" cy="10" r="4.5"/><path d="M12 17v4M9 21h6"/>',
 magatama:'<path d="M14 4a6 6 0 0 1 2 11.6c-2 .8-3.5 2.4-4 4.4-3-1-5-4-5-7.5A8.5 8.5 0 0 1 14 4Z"/><circle cx="14" cy="9.5" r="1.6"/>',
 bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4Z"/><path d="M10 21h4M12 3V2"/>',
 lantern:'<path d="M12 2v2M9 4h6M9 20h6M12 20v2"/><path d="M9 4c-3 2-3 14 0 16h6c3-2 3-14 0-16Z"/><path d="M7 9h10M7 15h10"/>',
 umbrella:'<path d="M3 12a9 9 0 0 1 18 0Z"/><path d="M12 12v7a2 2 0 0 1-4 0M12 3V2"/>',
 book:'<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1Z"/><path d="M12 6v14"/>',
 scales:'<path d="M12 3v18M7 21h10M5 6h14"/><path d="M5 6 2.5 12h5Zm14 0-2.5 6h5Z"/>',
 coin:'<circle cx="12" cy="12" r="8.5"/><rect x="9.5" y="9.5" width="5" height="5"/>',
 rice:'<path d="M12 21V8"/><path d="M12 8c-2-1-3-3-2-5 2 1 3 3 2 5Zm0 0c2-1 3-3 2-5-2 1-3 3-2 5Z"/><path d="M12 13c-3 0-4.5-2-4.5-4 2.5 0 4 1.5 4.5 4Zm0 0c3 0 4.5-2 4.5-4-2.5 0-4 1.5-4.5 4Zm0 4c-3 0-4.5-2-4.5-4 2.5 0 4 1.5 4.5 4Zm0 0c3 0 4.5-2 4.5-4-2.5 0-4 1.5-4.5 4Z"/>',
 boat:'<path d="M3 15h18l-3 5H6Z"/><path d="M12 3v12M12 4l6 9h-6"/>',
 crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5Z"/><path d="M5 19h14"/>',
 staff:'<path d="M12 9v13"/><circle cx="12" cy="6" r="3.5"/><path d="M8.5 6h-2M15.5 6h2M9 9.5 8 11M15 9.5l1 1.5"/>',
 vajra:'<path d="M12 9.5v5"/><circle cx="12" cy="12" r="1.6"/><path d="M12 9.5c-3-1-4-4-2-7 1 2 2 3 2 3s1-1 2-3c2 3 1 6-2 7ZM12 14.5c-3 1-4 4-2 7 1-2 2-3 2-3s1 1 2 3c2-3 1-6-2-7Z"/>',
 lotus:'<path d="M12 19C8 16 7 12 12 5c5 7 4 11 0 14Z"/><path d="M12 19C6 19 3 15 3 11c4 0 7 3 9 8Zm0 0c6 0 9-4 9-8-4 0-7 3-9 8Z"/>',
 wing:'<path d="M20 4C12 4 5 9 4 19c3-1 5-3 6-5 1 1 3 1 4 0-1-1-1-2 0-3 2 0 4-1 5-3-1 0-2 0-3-1 2-1 3-2 4-3Z"/>',
 halo:'<ellipse cx="12" cy="5" rx="6" ry="2"/><path d="M12 9c-3 0-5 2-5 5v7h10v-7c0-3-2-5-5-5Z"/>',
 horns:'<path d="M5 3c0 4 2 6 4 7M19 3c0 4-2 6-4 7"/><path d="M7 10h10v4c0 4-2 7-5 7s-5-3-5-7Z"/><path d="M9.5 14l2 1M14.5 14l-2 1M10 18h4"/>',
 trident:'<path d="M12 6v16M6 3v4c0 3 3 5 6 5s6-2 6-5V3M12 2v4"/><path d="M5 5l1-2 1 2M17 5l1-2 1 2M11 4l1-2 1 2"/>',
 skull:'<path d="M5 11a7 7 0 0 1 14 0c0 3-1 4-2 5v3H7v-3c-1-1-2-2-2-5Z"/><circle cx="9" cy="11.5" r="1.6"/><circle cx="15" cy="11.5" r="1.6"/><path d="M10 19v-2M14 19v-2M12 14l-1 1.5h2Z"/>',
 ghost:'<path d="M6 21V10a6 6 0 0 1 12 0v11l-2-2-2 2-2-2-2 2-2-2Z"/><path d="M9.5 11h.01M14.5 11h.01" stroke-width="2.4"/>',
 wisp:'<path d="M12 21c-3 0-5-2-5-5 0-4 5-6 5-10 3 3 5 6 5 10 0 3-2 5-5 5Z"/><path d="M5 5c1 1 1 2 0 3M19 4c-1 1-1 2 0 3"/>',
 mask:'<path d="M5 6c3-2 11-2 14 0v6c0 5-3 9-7 9s-7-4-7-9Z"/><path d="M12 11c0 3 1 6 4 8" stroke-width="2"/><path d="M8 10l2 1M16 10l-2 1"/>',
 eye:'<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="3"/>',
 heart:'<path d="M12 20C5 15 3 11.5 4.5 8.5 6 5.5 10 5.5 12 9c2-3.5 6-3.5 7.5-.5C21 11.5 19 15 12 20Z"/>',
 flower:'<circle cx="12" cy="12" r="2"/><path d="M12 10c-2-3-1-6 0-7 1 1 2 4 0 7ZM14 11.4c3-1.6 5.8-.6 6.4.7-1.2.9-4.4 1-6.4-.7ZM13.2 13.8c1.4 3.2.4 5.8-.8 6.4-.8-1.3-.9-4.4.8-6.4ZM10.8 13.8c-1.7 2-1.6 5.2-.8 6.4-1.2-.6-2.2-3.2-.8-6.4ZM10 11.4c-2 1.7-5.2 1.6-6.4.7.6-1.3 3.4-2.3 6.4-.7Z"/>',
 gem:'<path d="M6 4h12l3 5-9 12L3 9Z"/><path d="M3 9h18M9 4l3 5 3-5M12 9v12"/>',
 note:'<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
 chakra:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/><path d="M12 3.5v5M12 15.5v5M3.5 12h5M15.5 12h5M6 6l3.9 3.9M14.1 14.1 18 18M6 18l3.9-3.9M14.1 9.9 18 6"/>',
 aura:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6" stroke-dasharray="2 2.5"/><circle cx="12" cy="12" r="9.2" stroke-dasharray="1.5 3"/>',
 torii:'<path d="M3 5c6 1 12 1 18 0M4 9h16M7 5v16M17 5v16M12 6v3"/>',
 pagoda:'<path d="M12 2v3M7 8l5-3 5 3M5 13l7-3 7 3M7 13v3h10v-3M4 20l8-4 8 4M8 20v1h8v-1"/>',
 number:'<path d="M9 4 7 20M17 4l-2 16M4 9h17M3 15h17"/>',
 shape:'<path d="M12 3 21 18H3Z"/><circle cx="12" cy="13" r="3.6"/>',
 tool:'<path d="M12 3v18M8 6h8M6 3h12"/><circle cx="12" cy="11" r="2.5"/>',
 lucky:'<path d="M12 12C9 12 6 10 7 7s5-2 5 5Zm0 0c0-3 2-6 5-5s2 5-5 5Zm0 0c3 0 6 2 5 5s-5 2-5-5Zm0 0c0 3-2 6-5 5s-2-5 5-5Z"/><path d="M12 12c1 3 2 6 5 9"/>'
};
/* 先に書いたものほど優先。名前に含まれる語を最優先し、次にタグ・説明 */
const ES_RULES=[
 ["fox",/狐|稲荷|きつね/],["dragon",/龍|竜|ドラゴン|ナーガ|ワイバーン|ヨルムンガンド/],["snake",/蛇|大蛇|おろち|ミズチ|サーペント/],["cat",/猫|ねこ|バステト/],
 ["tiger",/虎|白虎|寅/],["monkey",/猿|申|ハヌマーン|孫悟空/],["turtle",/亀|玄武|かめ/],["spider",/蜘蛛|アラクネ/],["rabbit",/兎|うさぎ|卯/],["deer",/鹿/],
 ["horse",/馬|ペガサス|スレイプニル|午/],["ox",/牛|丑|ミノタウロス/],["dog",/狼|犬|狛|戌|ケルベロス|フェンリル|アヌビス|ジャッカル/],
 ["bird",/鳥|鳳凰|朱雀|烏|鴉|雀|鷲|鷹|ガルーダ|フェニックス|酉|鶴|梟|ハルピュイア|迦楼羅|天狗/],["fish",/魚|人魚|鯉|鯨|海坊主/],["wave",/クラーケン|蛸|タコ|烏賊|イカ/],
 ["mask",/面|仮面/],["horns",/鬼|オニ|夜叉|羅刹/],["skull",/骸骨|髑髏|死神|冥界|冥府|黄泉|死者|閻魔|十王|がしゃどくろ/],["wisp",/怪火|狐火|鬼火|人魂|火の玉/],
 ["umbrella",/傘/],["lantern",/提灯|灯籠|行灯|灯明|燈/],["mirror",/鏡/],["magatama",/勾玉/],["bell",/鈴|鐘/],["sword",/剣|刀|戦|軍神|武神|兵/],["bow",/弓|矢|狩/],
 ["boat",/船|舟/],["scales",/裁き|審判|正義|天秤/],["book",/経典|書物|学問|知恵の|文殊|弁才|詩|文字/],["rice",/稲|穀物|豊穣|五穀|農耕|田の/],["coin",/財|金運|商売|富|宝/],
 ["thunder",/雷|稲妻|トール|ゼウス|インドラ/],["fire",/火|炎|焔|カグツチ|アグニ/],["snow",/雪|氷|霜|冬/],["wind",/風|嵐/],["wave",/海|波|潮|わたつみ|ポセイドン/],["water",/水|川|河|泉|雨|湖|滝|井戸/],
 ["mountain",/山|岳|峰/],["tree",/木|森|樹|林|ドリアード/],["moon",/月|ルナ|セレネ|嫦娥/],["sun",/太陽|日神|天照|ラー|アポロン|ヘリオス|スーリヤ|日輪/],
 ["galaxy",/銀河|宇宙|星雲/],["planet",/惑星|衛星|天体/],["constellation",/星座/],["star",/星|北斗|妙見|すばる|シリウス/],["cloud",/雲|天空|空の/],
 ["heart",/愛|恋|縁結び|ご縁|アフロディーテ|ヴィーナス|エロス/],["eye",/目|眼|千里/],["ghost",/幽霊|怨霊|亡霊|悪霊|死霊|怨|お化け|化け/],["wing",/天使|翼|羽/],["trident",/悪魔|魔王|ソロモン|ゴエティア|地獄|堕天/]
];
const ES_KIND={"仏":"lotus","神":"torii","世界の神話":"crown","妖怪":"ghost","悪魔":"trident","花":"flower","神獣・霊獣":"dragon","星座":"constellation","惑星":"planet","パワーストーン":"gem","天使":"halo","神使":"dog","数字":"number","宇宙的存在":"galaxy","図形":"shape","神具・法具":"tool","縁起物":"lucky","チャクラ":"chakra","音・周波数":"note","気・オーラ":"aura"};
const ES_BUDDHA=[["vajra",/明王|金剛|密教|不動|愛染/],["staff",/地蔵|錫杖/],["pagoda",/塔|舎利/]];
const esCache=new Map();
const entSymKey=e=>{if(esCache.has(e.id))return esCache.get(e.id);const k=e.kind;let v=null;
 const own=ES_KIND[k];
 if(k==="花"||k==="パワーストーン"||k==="星座"||k==="惑星"||k==="数字"||k==="図形"||k==="チャクラ"||k==="音・周波数"||k==="気・オーラ")v=own;
 if(!v){for(const[i,re]of ES_RULES)if(re.test(e.name)){v=i;break}}
 if(!v&&k==="仏"){for(const[i,re]of ES_BUDDHA)if(re.test(e.name+e.tags.join(" "))){v=i;break}}
 if(!v){const t=[...e.tags,e.short||""].join(" ");for(const[i,re]of ES_RULES)if(re.test(t)){v=i;break}}
 v=v||own||"star";esCache.set(e.id,v);return v};
const entSym=e=>{const seal=Object.hasOwn(sevenBuddhaSeals,e.id)?sevenBuddhaSeals[e.id]:null;
 if(seal)return `<span class="esym seal" aria-hidden="true" style="--ec:${seal.ink}"><svg viewBox="22 16 176 176" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><g stroke-width="5">${seal.art}</g></svg></span>`;
 return `<span class="esym" aria-hidden="true" style="--ec:${e.col||"#c9a24a"}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ES_ICON[entSymKey(e)]}</svg></span>`};
