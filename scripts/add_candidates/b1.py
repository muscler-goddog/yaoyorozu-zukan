from lib import *
SJ="蓮華王院 三十三間堂公式サイト「二十八部衆像」、『千手観音造次第法儀軌』ほか。"
R28=["二十八部衆","グループ","nijuhachibushu"]
def bu(id,no,name,yomi,ch,col,short,facts,hook,lead,secs,rel2,prompt,sym,x):
    add("仏",id,no,name,yomi,ch,col,short,["厄除け"],["天部","二十八部衆","三十三間堂"],[["分類","仏（天部・二十八部衆）"]]+facts,hook,lead,secs,
        ["守|護法|教えと信者を守る|#5a6a8a","厄除け"],[["ゆかりの存在",[R28,["千手観音","守る仏","senju"]]+rel2]],SJ,prompt,sym,x)
bu("bishaja","B15631","毘舎闍","びしゃじゃ","闍","#6a5a7a","千手観音を信じる人々を守る二十八部衆の一尊。持国天の配下の夜叉とされる。",
 [["別表記","毘舍闍"],["関係","持国天の配下"],["もとの姿","インドの鬼神ピシャーチャ"]],
 "もとは鬼神でしたが、仏教では<strong>信じる人を守る</strong>側にまわった護法神です。",
 "千手観音とその信者を守る二十八部衆の一尊で、持国天の配下の夜叉とされます。もとはインドで人を害する鬼神ピシャーチャでしたが、仏教に取り入れられて守護神となりました。",
 [["三十三間堂の像","三十三間堂の像は、寺の古い呼び名では「乾闥婆王」とされてきましたが、現在は毘舎闍とされています。"]],
 [["持国天","上に立つ天","jikoku"]],
 "Bishaja, a guardian deity of the twenty-eight attendants of Senju Kannon, a fierce yaksha warrior in armor with a determined expression, standing on a rock",
 "鎧と武器",[["守護","勇気"],["恐れ"]])
bu("manzenshahatsu","B15632","満善車鉢","まんぜんしゃはつ","満","#7a6a4a","毘沙門天に従う八大夜叉の一尊とされる、二十八部衆の護法神。",
 [["別名","満賢"],["グループ","二十八部衆、毘沙門天の八大夜叉"],["関係","毘沙門天"]],
 "毘沙門天に従う夜叉の大将として、<strong>教えを守る</strong>護法神です。",
 "千手観音とその信者を守る二十八部衆の一尊です。毘沙門天に従う八大夜叉の一尊、満賢（まんけん）と同じ存在とされます。",
 [["三十三間堂の像","寺の古い呼び名では、この像は「毘楼勒叉」とされてきました。"]],
 [["毘沙門天","仕える天","bishamon"],["摩尼跋陀羅","八大夜叉の仲間","manibadara"]],
 "Manzenshahatsu, a yaksha general of the twenty-eight attendants, standing guard in armor holding a staff, dignified and protective",
 "鎧と杖",[["守護","安らぎ"],["恐れ"]])
bu("manibadara","B15633","摩尼跋陀羅","まにばだら","尼","#5a7a6a","毘沙門天の八大夜叉を率いるとされる、二十八部衆の護法神。",
 [["グループ","二十八部衆、毘沙門天の八大夜叉"],["関係","毘沙門天、満賢"],["名前","宝石（摩尼）をもつ賢者という意味とされる"]],
 "夜叉たちを率いて<strong>人々を守る</strong>善神です。",
 "千手観音とその信者を守る二十八部衆の一尊です。毘沙門天に従う八大夜叉の筆頭として、満賢とともに語られます。",
 [["三十三間堂の像","寺の古い呼び名では、この像は「金大王」とされてきました。"]],
 [["毘沙門天","仕える天","bishamon"],["満善車鉢","八大夜叉の仲間","manzenshahatsu"]],
 "Manibadara, leader of yaksha generals among the twenty-eight attendants, a strong armored guardian holding a jewel and a sword",
 "宝珠と剣",[["守護","勇気"],["恐れ","迷い"]])
bu("ihatsura","B15634","伊鉢羅","いはつら","鉢","#4a7a8a","千手観音の経典で、娑伽羅龍王とともに説かれる二十八部衆の護法神。",
 [["グループ","二十八部衆"],["関係","娑伽羅龍王"],["像の特徴","ひれのような髪と眉"]],
 "龍王の仲間とされ、<strong>水の力</strong>で教えを守る護法神です。",
 "千手観音とその信者を守る二十八部衆の一尊です。経典では娑伽羅龍王とともに名が挙がり、龍王の一つとする見方もあります。三十三間堂の像は、ひれのような髪と眉をもつ独特の姿です。",
 [["三十三間堂の像","寺の古い呼び名では、この像は「満善車王」とされてきました。"],["わかっていること","経典での記述は短く、もとの名前や由来ははっきりしていません。"]],
 [],
 "Ihatsura, a guardian of the twenty-eight attendants with fin-like hair and eyebrows, standing among swirling water, calm and fierce",
 "ひれのような髪",[["守護"],["恐れ"]])
add("仏","datsueba","B15141","奪衣婆","だつえば","衣","#7a5a4a","三途の川のほとりで、亡者の衣服をはぎ取るとされる老婆。",["厄除け","健康"],["地獄","十王","三途の川"],
 [["分類","仏（冥界の存在）"],["いる場所","三途の川のほとり（衣領樹の下）"],["相方","懸衣翁（けんえおう）"],["初出","『地蔵菩薩発心因縁十王経』"]],
 "三途の川で<strong>亡者の衣をはぐ</strong>、こわい老婆です。",
 "死者が冥途の旅で三途の川にたどり着くと、川辺の木の下にいる奪衣婆が衣服をはぎ取り、相方の懸衣翁が木の枝に掛けて、そのしなり方で生前の罪の重さをはかると説かれます。平安時代末ごろに日本で作られた『地蔵菩薩発心因縁十王経』に登場するのが最初とされます。",
 [["お参りされる奪衣婆","江戸時代には奪衣婆の像を祀る寺も増え、東京・新宿の正受院のように、せきや病気の平癒を願う信仰も生まれました。"]],
 ["衣|罪のはかり|生前の行いを映す|#7a5a4a","厄除け","健康"],
 [["ゆかりの存在",[["閻魔大王","十王の一人","enma"],["地蔵菩薩","冥途の救い手","jizo"]]]],
 "『地蔵菩薩発心因縁十王経』、各地の寺院の縁起。",
 "Datsueba, the old hag at the bank of the Sanzu River in the Buddhist underworld, sitting under a tree with a stern wrinkled face, stripping robes from the dead, eerie but not grotesque",
 "はぎ取った衣",[["浄化"],["恐れ","執着"]])
# ---- 神使 ----
SUB={"umihebi_shinshi": "水辺・その他", "shirasagi_shinshi": "鳥", "inu_shinshi": "獣", "kuma_shinshi": "獣", "taka_shinshi": "鳥", "kawasemi_shinshi": "鳥", "koi_shinshi": "水辺・その他", "tanuki_shinshi": "獣", "kiji_shinshi": "鳥", "fukuro_shinshi": "鳥", "namazu_shinshi": "水辺・その他"}
def sh(id,no,name,yomi,ch,col,short,god,shrine,lead,secs,rel,prompt,sym,x,keys=["開運","厄除け"],sub=None,src="杉原神社「神使について」、玄松子「神使－神のつかわしめ－」、各神社の由緒。"):
    f=[["分類","神使"],["主な神社",shrine]]+([["仕える神",god]] if god else [])
    add("神使",id,no,name,yomi,ch,col,short,keys,["神使",sub or SUB[id]],f,f"<strong>{name.split('（')[0]}</strong>は、{short}",lead,secs,keys,rel,src,prompt,sym,x)
sh("umihebi_shinshi","K00180","海蛇（出雲大社の使い）","うみへび","蛇","#3a6a8a","出雲大社の神使とされる海蛇。龍蛇神（りゅうじゃじん）とも呼ばれる。","大国主大神","出雲大社（島根）",
 "出雲では、旧暦十月の神在月のころ、海が荒れると浜に海蛇が寄りつくといわれ、八百万の神々を出雲へ先導する龍蛇神として大切にされてきました。",
 [["神在月","全国の神々が出雲に集まるとされる旧暦十月を、出雲では「神在月」と呼びます。"]],
 [["ゆかりの存在",[["大国主命","仕える神","okuninushi"],["白蛇","蛇の神使","hebi_shinshi"]]]],
 "a sea serpent with dark back and golden belly coiled on a sacred wave-washed shore before Izumo Taisha, guiding the gods",
 "海辺の蛇",[["守護"],[]])
sh("shirasagi_shinshi","K00190","白鷺（氣比神宮の使い）","しらさぎ","鷺","#e0e8f0","氣比神宮の神使とされる白鷺。","","氣比神宮（福井）",
 "福井県敦賀市の氣比神宮で、神の使いとされる白い鷺です。白い羽は清らかさの象徴とされます。",[],
 [["ゆかりの存在",[["鳩","鳥の神使","hato_shinshi"],["鶏","鳥の神使","tori_shinshi"]]]],
 "a pure white egret standing gracefully before a large vermilion torii gate, elegant and serene",
 "白い羽",[["浄化"],[]])
sh("inu_shinshi","K00200","犬（丹生都比売神社の使い）","いぬ","犬","#8a6a4a","丹生都比売神社の神使とされる犬。空海を高野山へ導いた白と黒の犬の話で知られる。","丹生都比売大神、高野御子大神","丹生都比売神社（和歌山）",
 "伝えによると、高野御子大神は狩人の姿で白と黒の二匹の犬を連れて現れ、修行の地を探していた空海（弘法大師）を高野山へ導いたといわれます。",
 [["狩場明神","犬を連れた狩人の姿の神は「狩場明神」とも呼ばれます。"]],
 [["ゆかりの存在",[["丹生都比売大神","まつられる神","niutsuhime"],["狼","犬に近い神使","ookami_shinshi"]]]],
 "a loyal white dog and a black dog guiding a traveling monk along a misty mountain path toward Mount Koya",
 "白と黒の犬",[["守護","勇気"],[]],keys=["厄除け","開運"])
sh("kuma_shinshi","K00210","熊（雄山神社の使い）","くま","熊","#4a3a2a","雄山神社の神使とされる熊。立山開山の伝説に登場する。","","雄山神社（富山）",
 "立山を開いたと伝わる佐伯有頼は、白い鷹を追って山に入り、矢で射た熊を追って岩屋に入ると、熊が阿弥陀如来の姿になっていたといいます。この話から熊が神の使いとされています。",
 [["立山信仰","立山は古くから山岳信仰の霊場で、雄山の山頂に雄山神社の本社があります。"]],
 [["ゆかりの存在",[["阿弥陀如来","熊が姿を変えた仏","amida"],["鷹","立山伝説の鳥","taka_shinshi"]]]],
 "a powerful black bear standing at the mouth of a sacred mountain cave on Mount Tateyama, golden light from within",
 "山の熊",[["勇気","守護"],[]],keys=["厄除け","勝運"])
sh("taka_shinshi","K00220","鷹（新川神社の使い）","たか","鷹","#8a7a5a","新川神社の神使とされる鷹。","","新川神社（富山）",
 "富山県の新川神社で、神の使いとされる鷹です。富山の立山開山伝説には、白い鷹が開山者を山へ導いた話も伝わります。",[],
 [["ゆかりの存在",[["熊","立山伝説の獣","kuma_shinshi"],["八咫烏","導きの鳥","yatagarasu"]]]],
 "a noble hawk with spread wings soaring over snowy peaks of the Tateyama range",
 "鷹の翼",[["直感"],[]])
sh("kawasemi_shinshi","K00230","翡翠（有礒正八幡宮の使い）","かわせみ","翠","#2a8ab0","有礒正八幡宮の神使とされるカワセミ（翡翠）。","","有礒正八幡宮（富山）",
 "富山県の有礒正八幡宮で、神の使いとされるカワセミです。「翡翠」と書いてカワセミと読み、青く輝く羽から「空飛ぶ宝石」とも呼ばれます。",
 [["パワーストーンの翡翠とのちがい","宝石のヒスイの名前は、この鳥の羽の色にちなむといわれます。"]],
 [["ゆかりの存在",[["鳩","八幡神の使い","hato_shinshi"],["ヒスイ","名前の由来が同じ石","jade"]]]],
 "a brilliant turquoise kingfisher perched on a branch above clear water near a shrine",
 "青い羽",[["直感"],[]])
sh("koi_shinshi","K00240","鯉（大前神社の使い）","こい","鯉","#c0603a","大前神社の神使とされる鯉。","","大前神社（栃木）",
 "栃木県真岡市の大前神社で、神の使いとされる鯉です。鯉は滝を登って龍になるという「登竜門」の話から、出世の象徴としても親しまれています。",[],
 [["ゆかりの存在",[["龍","鯉が姿を変えるもの","ryu"],["鰻","水の神使","unagi_shinshi"]]]],
 "a vigorous red and gold carp leaping in a shrine pond, ripples of light",
 "鯉",[["変化・再生"],[]],keys=["開運","勝運"])
sh("tanuki_shinshi","K00250","狸（柳森神社の使い）","たぬき","狸","#8a6a3a","柳森神社の神使とされる狸。境内に「おたぬきさん」がまつられる。","福寿神（おたぬきさん）","柳森神社（東京）",
 "東京・秋葉原近くの柳森神社には、狸の像がたくさん並ぶ福寿社があり、「おたぬきさん」と呼ばれています。狸が「他を抜く」に通じることから、出世や勝負運の縁起物として親しまれています。",[],
 [["ゆかりの存在",[["化け狸","狸の妖怪","bakedanuki"],["狐","稲荷の使い","kitsune_shinshi"]]]],
 "a cheerful raccoon dog statue-like figure among many small tanuki at a Tokyo shrine, warm lanterns",
 "狸",[["幸運"],[]],keys=["勝運","商売繁盛"])
sh("kiji_shinshi","K00260","雉（杉原神社の使い）","きじ","雉","#2a6a4a","杉原神社の神使とされる雉。","","杉原神社",
 "杉原神社で神の使いと伝わる雉です。雉は日本の国鳥で、古事記には天から使いとして遣わされた雉の話（鳴女）もあります。",[],
 [["ゆかりの存在",[["天若日子","雉が遣わされた神","amenowakahiko"],["鶏","鳥の神使","tori_shinshi"]]]],
 "a green pheasant with iridescent feathers standing proudly in a shrine forest",
 "雉",[["守護"],[]],src="杉原神社「神使について」。")
sh("fukuro_shinshi","K00270","梟（鷲子山上神社の使い）","ふくろう","梟","#7a5a3a","鷲子山上神社の神使とされる梟。「不苦労」に通じる縁起物。","","鷲子山上神社（栃木・茨城）",
 "栃木と茨城の県境にある鷲子山上神社では、梟が神の使いとされ、境内には大きな金色の梟の像があります。梟は「不苦労（ふくろう）」に通じるとして縁起物にもされています。",[],
 [["ゆかりの存在",[["鳩","鳥の神使","hato_shinshi"],["八咫烏","導きの鳥","yatagarasu"]]]],
 "a wise owl with golden eyes perched on a sacred cedar at night, moonlight",
 "梟",[["知恵","幸運"],[]],keys=["開運","学業"],src="玄松子「神使－神のつかわしめ－」、鷲子山上神社の由緒。")
sh("namazu_shinshi","K00280","鯰（與止日女神社の使い）","なまず","鯰","#5a6a5a","與止日女神社の神使とされる鯰。","與止日女命","與止日女神社（佐賀）",
 "佐賀県の與止日女神社（河上神社）では鯰が神の使いとされ、地元では鯰を食べない習わしが伝わります。",[],
 [["ゆかりの存在",[["鰻","水の神使","unagi_shinshi"],["亀","水の神使","kame_shinshi"]]]],
 "a dignified catfish with long whiskers swimming in a clear river near a shrine",
 "鯰",[["守護"],[]],keys=["厄除け","健康"],src="玄松子「神使－神のつかわしめ－」、與止日女神社の由緒。")
