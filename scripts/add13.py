import json,re
p='/home/claude/amaterasu.html';s=open(p).read()
J=lambda x:json.dumps(x,ensure_ascii=False)
KC={"開運":["開","開運","運をひらく","#c99a00"],"厄除け":["守","厄除け","災いを遠ざける","#5a6a8a"],"商売繁盛":["商","商売繁盛","豊かさ","#c99a00"],"学業":["学","学業","知恵と学び","#2f6fd6"],"縁結び":["縁","縁結び","よい出会い","#d6489a"],"健康":["健","健康","心と体","#3f9b3a"],"心の安らぎ":["安","心の安らぎ","おだやかに","#3f9b8a"]}
FNOTE="花の意味や花言葉は、神話・宗教・民間の言い伝えや、のちの時代に広まった解釈によるもので、地域や資料によって異なります。"
FSRC="各地の神話・伝承、仏典、民間の言い伝え。"
ND="original design not based on any manga, anime, film or game, no text. --ar 3:4"
FP="symbolic sacred flower, elegant botanical painting with gold leaf, "
BP="Medieval bestiary illumination style with gold leaf, "
L=[];SC=[];SYM={};X={};NO={};RB=[];RS=[]
def add(o,gnote,rel,src,prompt,sc,sym,x,no):
    js=J({k:o[k] for k in ["id","name","yomi","kind","ch","col","short","keys","tags","facts","gtitle","hook","cards"]})[:-1]
    js+=', "gnote": '+(gnote if gnote in("SNOTE","BNOTE","YNOTE","JNOTE") else J(gnote))+', "lead": '+J(o["lead"])
    js+=',"secs":'+J(o["secs"])+',"rel":['+",".join('['+J(h)+','+(r if isinstance(r,str) else J(r))+']' for h,r in rel)+']'
    js+=',"src":'+J(src)+',"prompt":'+J(prompt+", "+ND)+'}'
    L.append(js);SC.append(f'{o["id"]}:()=>{sc},');SYM[o["id"]]=sym;X[o["id"]]=x;NO[o["id"]]=no
def E(id,name,yomi,kind,ch,col,short,keys,tags,facts,gtitle,hook,lead,secs,cards=None):
    return dict(id=id,name=name,yomi=yomi,kind=kind,ch=ch,col=col,short=short,keys=keys,tags=tags,facts=facts,gtitle=gtitle,hook=hook,lead=lead,secs=secs,cards=cards or [KC[k] for k in keys])
beast=lambda id,ch:f'kz("{id}","#0c0a08","#3a2c1c","#f8ecd8","{ch}")'
flw=lambda id,ch:f'kz("{id}","#0c0a08","#3a2028","#fbe8ee","{ch}")'


B=lambda id,ch:f'kz("{id}","#0c0a08","#3a2c1c","#f8ecd8","{ch}")'
Y=lambda id,ch:f'kz("{id}","#060a0a","#1a2a2a","#e0ece8","{ch}")'
H=lambda id,ch:f'kz("{id}","#140c02","#7a5a0a","#fff0a0","{ch}")'
K=lambda id,ch:f'kz("{id}","#0a0804","#3a3a1a","#fff0c0","{ch}")'
BN="BNOTE";YN="YNOTE";JN="JNOTE";HN="仏さまのご利益は、各寺院や信仰の中で伝えられているものです。"
YSRC="鳥山石燕『画図百鬼夜行』ほか江戸時代の妖怪画、各地の民間伝承。"
YP="Edo-period yokai scroll painting style, eerie but not gory, "
HP="Classical Japanese Buddhist painting with gold leaf and mineral pigments, solemn and respectful, "
JP="Japanese mythological painting in the style of Meiji-era nihonga with gold leaf, sacred and dignified, "
SIKYO=[["饕餮","四凶","toutetsu"],["窮奇","四凶","kyuki"],["檮杌","四凶","togotsu"],["渾沌","四凶","konton"]]
def sk(me): return [x for x in SIKYO if x[2]!=me]
add(E("kyuki","窮奇","きゅうき","神獣・霊獣","窮","#6a4a3a","翼のある虎の姿で語られる、四凶の一つ。",["厄除け"],["神獣・霊獣","東洋","四凶"],
 [["分類","霊獣・幻獣"],["分類補足","四凶（渾沌・窮奇・檮杌・饕餮）の一つ"],["姿","『山海経』では牛に似てハリネズミの毛をもつ、または翼のある虎"],["日本では","鳥山石燕がかまいたちを「窮奇」と書いて描いた"]],"ご利益",
 "翼のある虎の姿で語られる<strong>四凶</strong>の怪物。日本ではかまいたちの字にも当てられました。",
 "中国の古い書物『春秋左氏伝』で、世に害をなした四つの悪い存在「四凶」の一つに数えられます。『山海経』では、牛のような体にハリネズミのような毛をもつ獣、あるいは翼のある虎として描かれ、人を食べるとされます。",
 [["かまいたちの字","江戸時代の鳥山石燕は『画図百鬼夜行』で、つむじ風に乗って人を切る「かまいたち」に「窮奇」の字を当てて描きました。"]],
 [["守","魔除け","悪を退ける","#6a4a3a"],["戒","戒め","道をはずれない","#3a3a3a"],["勇","強い力","翼ある虎","#d23a1c"]]),
 BN,[("神獣・霊獣","RBEAST"),("四凶",sk("kyuki")),("ゆかりの存在",[["鎌鼬","石燕が字を当てた","kamaitachi"]])],
 "『春秋左氏伝』、『山海経』、鳥山石燕『画図百鬼夜行』。","Medieval bestiary illumination style with gold leaf, a fierce winged tiger beast with bristling quills soaring over ancient Chinese mountains in a storm",B("kyuki","窮"),"翼のある虎",[["勇気"],["怒り"]],"M00281")
add(E("togotsu","檮杌","とうこつ","神獣・霊獣","檮","#5a5a3a","人の顔と虎の体をもつとされる、四凶の一つ。",["厄除け"],["神獣・霊獣","東洋","四凶"],
 [["分類","霊獣・幻獣"],["分類補足","四凶（渾沌・窮奇・檮杌・饕餮）の一つ"],["姿","『神異経』では、虎のような体に人の顔、長い毛と猪のような牙"],["別の意味","古代の楚の国の歴史書の名前にもなった"]],"ご利益",
 "人の顔に虎の体をもつ<strong>四凶</strong>の怪物。言うことを聞かない乱暴者とされます。",
 "『春秋左氏伝』で四凶の一つに数えられる存在で、教えを聞き入れない乱暴な者とされます。『神異経』では、虎のような体に人の顔、長い毛と猪のような牙をもち、荒野で暴れる獣として描かれています。",
 [["楚の歴史書","『孟子』には、晋の国の歴史書を『乗』、楚の国の歴史書を『檮杌』、魯の国の歴史書を『春秋』と呼んだと書かれています。悪をいましめる記録という意味が込められているともいわれます。"]],
 [["戒","戒め","悪をいましめる","#5a5a3a"],["守","魔除け","荒ぶる力","#5a6a8a"],["記","記録","楚の歴史書","#2f6fd6"]]),
 BN,[("神獣・霊獣","RBEAST"),("四凶",sk("togotsu"))],
 "『春秋左氏伝』、『神異経』、『孟子』。","Medieval bestiary illumination style with gold leaf, a wild tiger-bodied beast with a stern human-like face, long shaggy hair and boar tusks in a desolate wilderness",B("togotsu","檮"),"長い毛と牙",[["守護"],["怒り","おごり"]],"M00282")
add(E("konton","渾沌","こんとん","神獣・霊獣","渾","#8a6a3a","目も鼻も口もない、中央の帝とされた存在。四凶の一つ。",["心の安らぎ"],["神獣・霊獣","東洋","四凶"],
 [["分類","霊獣・幻獣"],["分類補足","四凶（渾沌・窮奇・檮杌・饕餮）の一つ"],["『荘子』では","目・耳・鼻・口の七つの穴がない中央の帝"],["『山海経』では","天山の神・帝江。黄色い袋のような体に六本の足と四枚の翼、顔がない"]],"ご利益",
 "顔のない<strong>はじまりの混沌</strong>。穴をあけられて死んでしまった、ふしぎな帝の話が残ります。",
 "『荘子』では、中央の帝として登場します。南の海の帝・儵と北の海の帝・忽は、渾沌にもてなされたお礼に、人のように目・耳・鼻・口の七つの穴をあけてあげようと、一日に一つずつ穴をあけたところ、七日目に渾沌は死んでしまいました。『春秋左氏伝』では四凶の一つに数えられています。",
 [["『山海経』の帝江","『山海経』には、天山にすむ帝江という神が、黄色い袋のような体に六本の足と四枚の翼をもち、顔はないが歌と舞を知っていると書かれ、渾沌のことだとされます。"],["物語の教え","『荘子』の話は、自然のままのものに人の考えで手を加えると、かえって本来の姿を損なってしまうというたとえとして読まれています。"]],
 [["自","自然のまま","ありのまま","#8a6a3a"],["安","心の安らぎ","手を加えない","#3f9b8a"],["始","はじまり","天地が分かれる前","#3a3a5a"]]),
 BN,[("神獣・霊獣","RBEAST"),("四凶",sk("konton")),("ゆかりの存在",[["盤古","混沌から生まれた巨人","pangu"]])],
 "『荘子』応帝王篇、『山海経』、『春秋左氏伝』。","Medieval bestiary illumination style with gold leaf, a mysterious faceless round golden being with six legs and four wings dancing in swirling primordial mist",B("konton","渾"),"顔のない姿、六本の足と四枚の翼",[["安らぎ","変化・再生"],["迷い"]],"M00283")
for n,r in (("窮奇","翼のある虎"),("檮杌","人の顔の獣"),("渾沌","顔のない帝")): RB.append([n,r,{"窮奇":"kyuki","檮杌":"togotsu","渾沌":"konton"}[n]])

add(E("mizuchi","蛟（みずち）","みずち","神獣・霊獣","蛟","#3a7a8a","水にすみ、洪水を起こすとされる龍のなかま。",["厄除け"],["神獣・霊獣","東洋","龍"],
 [["分類","神獣（東洋の龍）"],["すみか","川・淵・湖"],["日本の記録","『日本書紀』仁徳天皇の条に、吉備の川にすむ大虬（みずち）を退治した話がある"],["ことわざ","蛟竜雲雨を得（こうりょううんうをう）"]],"ご利益",
 "水の底にひそむ<strong>龍のなかま</strong>。雲と雨を得ると天にのぼるといわれます。",
 "中国では「蛟（こう）」と呼ばれ、水中にすむ龍の一種で、洪水を起こすとされました。日本では「みずち」と読み、水の霊として語られます。『日本書紀』には、吉備の国の川にすんで人を苦しめた大虬（みずち）を、県守（あがたもり）という人物が退治した話が記されています。",
 [["蛟竜雲雨を得","水にひそむ蛟竜も、雲と雨を得れば天にのぼるということから、力のある人が機会を得て大きく活躍することのたとえになりました。"]],
 [["機","チャンス","時を得て昇る","#3a7a8a"],["水","水の力","川や淵の主","#2f6fd6"],["守","水難除け","水を鎮める","#5a6a8a"]]),
 BN,[("神獣・霊獣","RBEAST"),("龍のなかま",[["龍","東洋のドラゴン","ryu"],["応龍","翼のある龍","oryu"]])],
 "中国の古典、『日本書紀』。","traditional East Asian ink and mineral pigment painting style, a sleek scaled water dragon without horns coiling beneath a dark river pool, mist and rain clouds gathering above",B("mizuchi","蛟"),"川の淵、雲と雨",[["勇気","変化・再生"],[]],"M00095")
RB.append(["蛟","水の龍","mizuchi"])
add(E("ho","鵬（鯤鵬）","ほう","神獣・霊獣","鵬","#4a7ab0","巨大な魚・鯤が姿を変えた、九万里の空を飛ぶ大きな鳥。",["開運","学業"],["神獣・霊獣","東洋"],
 [["分類","霊鳥"],["別名","大鵬、鯤（こん）"],["登場","『荘子』逍遥遊篇"],["大きさ","背の長さは何千里あるかわからないほど"],["ことば","鵬程万里（ほうていばんり）"]],"ご利益",
 "北の海の大魚が<strong>巨大な鳥</strong>に変わり、九万里の空へ舞い上がります。",
 "『荘子』のはじめに登場する存在です。北の果ての海に、何千里もの大きさの魚「鯤」がいて、それが姿を変えて鳥の「鵬」になりました。鵬が羽ばたくと翼は空一面にかかる雲のようで、つむじ風に乗って九万里の高さまで上がり、南の果ての海へ飛んでいくと語られます。",
 [["鵬程万里","鵬が飛ぶ道のりのように、はるかに遠い道のりや、大きな志のたとえとして「鵬程万里」ということばが使われます。"]],
 [["志","大きな志","はるかな道のり","#4a7ab0"],["変","変化","魚から鳥へ","#8e3fa8"],["飛","飛躍","九万里の空へ","#c99a00"]]),
 BN,[("神獣・霊獣","RBEAST"),("ゆかりの存在",[["鳳凰","聖なる鳥","houou"]])],
 "『荘子』逍遥遊篇。","traditional East Asian ink and mineral pigment painting style, a colossal bird with wings like clouds covering the sky rising from a vast northern ocean, a giant fish shadow transforming below",B("ho","鵬"),"空を覆う翼",[["勇気","変化・再生"],[]],"M00330")
RB.append(["鵬","九万里を飛ぶ鳥","ho"])
add(E("shin","蜃","しん","神獣・霊獣","蜃","#7a8ab0","気を吐いて、海の上に楼閣を浮かび上がらせるとされた生き物。",["開運"],["神獣・霊獣","東洋"],
 [["分類","幻獣"],["正体","大きなハマグリ、または龍のなかまとされる"],["ことば","「蜃気楼」の語源"],["日本では","鳥山石燕『今昔百鬼拾遺』に「蜃気楼」として描かれる"]],"ご利益",
 "吐いた気で<strong>海に幻の楼閣</strong>を浮かべる生き物。「蜃気楼」の名のもとです。",
 "中国の伝承で、海にすんで気を吐き、その気で空中に楼閣や城を浮かび上がらせるとされた生き物です。正体は大きなハマグリとも、龍のなかまともいわれます。ここから、遠くの景色が浮かんで見える現象を「蜃気楼」と呼ぶようになりました。",
 [["科学では","蜃気楼は、温度の違う空気の層で光が曲がることで、遠くの景色が浮き上がったり逆さに見えたりする現象です。富山湾の蜃気楼がよく知られています。"]],
 [["夢","夢と幻","見えないものを見る","#7a8ab0"],["想","想像力","心に描く楼閣","#8e3fa8"],["開","開運","めでたいしるし","#c99a00"]]),
 BN,[("神獣・霊獣","RBEAST"),("ゆかりの存在",[["不知火","海に現れるふしぎな光","shiranui"],["乾闥婆","蜃気楼を乾闥婆城とも","kendatsuba"]])],
 "中国の古典、鳥山石燕『今昔百鬼拾遺』。","traditional East Asian ink and mineral pigment painting style, a giant clam on the sea breathing out a shimmering mist in which a phantom palace with towers floats above the waves",B("shin","蜃"),"幻の楼閣",[["直感","遊び心"],["迷い"]],"M00340")
RB.append(["蜃","蜃気楼の主","shin"])

# ---- 仏
add(E("zennyoryuo","善女龍王","ぜんにょりゅうおう","仏","雨","#2a8a8a","空海の雨乞いに応えて現れたと伝わる龍王。",["願いごと","開運"],["龍王","雨乞い","空海"],
 [["分類","仏（天部）"],["伝説","824年、空海が神泉苑で雨乞いをしたとき、無熱池から招かれて雨を降らせた"],["まつる場所","神泉苑（京都）"]],"ご利益",
 "空海の祈りに応えて<strong>恵みの雨</strong>を降らせたと伝わる龍王です。",
 "平安時代の824年、日照りが続いたとき、空海が京都の神泉苑で雨乞いの修法を行うと、北インドの無熱池から善女龍王が招かれて現れ、雨を降らせたと伝わります。この話は『今昔物語集』などに見え、神泉苑では今も善女龍王がまつられています。",
 [["龍王の姿","善女龍王は、小さな金色の龍が大きな蛇の頭の上に乗った姿で現れたとも、龍王の冠をつけた人の姿で描かれることもあります。"]],
 [["雨","恵みの雨","日照りを救う","#2a8a8a"],["願","願いごと","祈りに応える","#c99a00"],["守","守護","水と国を守る","#5a6a8a"]]),
 HN,[("龍のつながり",[["八大龍王","仏教を守る龍王たち","hachidairyuo"],["空海（弘法大師）","雨乞いをした僧","kukai"],["龍神","日本の龍神","ryujin"]])],
 "『今昔物語集』、神泉苑の縁起。",HP+"Zennyo Ryuo, a benevolent dragon king appearing above a temple pond in Kyoto as a small golden dragon, rain clouds and gentle rain falling, an esoteric monk praying",H("zennyoryuo","雨"),"金色の小さな龍、雨雲",[["浄化","幸運"],[]],"B15315")
for id,nm,yo,ch,col,short,role,extra,sec,no,sym,pr in [
 ("sonsho","尊勝仏頂","そんしょうぶっちょう","尊","#e0c060","仏の頭頂の功徳をあらわす仏頂尊の一つ。尊勝陀羅尼の本尊。","罪をのぞき、寿命をのばす",[["経典","『仏頂尊勝陀羅尼経』"],["本尊となる修法","尊勝法（尊勝曼荼羅）"]],
  [["尊勝陀羅尼","尊勝仏頂の陀羅尼（長い呪文）は、平安時代に広く唱えられ、身につけていた尊勝陀羅尼の力で鬼の群れから逃れたという話も『今昔物語集』に伝わります。"]],"B00152","頭頂の光、尊勝陀羅尼","Butchō Sonshō, a serene golden Buddha seated on a lotus within a radiant halo, sacred dharani script glowing as abstract light, protective radiance"),
 ("byakusangai","白傘蓋仏頂","びゃくさんがいぶっちょう","傘","#e8e4d8","白い傘蓋（日傘）で人々をおおい守る仏頂尊の一つ。","白い傘のように、すべてをおおって災いから守る",[["曼荼羅","胎蔵界曼荼羅の釈迦院（五仏頂の一尊）"],["チベット仏教では","女尊ドゥカル（シタータパトラー）として信仰される"]],
  [["傘蓋の意味","傘蓋は、インドで高貴な人にさしかけた日傘で、仏の功徳がすべてのものをおおい守ることを表します。"]],"B00154","白い傘蓋","Byakusangai Butcho, a serene Buddha deity holding a white parasol canopy that radiates protective light over the world, lotus throne"),
]:
    add(E(id,nm,yo,"仏",ch,col,short,["厄除け","健康"] if id=="sonsho" else ["厄除け","心の安らぎ"],["仏頂尊","密教"],
     [["分類","仏（如来・仏頂尊）"],["仏頂尊とは","釈迦の頭頂（仏頂）にそなわる功徳を仏としてあらわしたもの"],["はたらき",role]]+extra,"ご利益",
     f"仏の頭頂にそなわる<strong>すぐれた功徳</strong>をあらわした仏。{role}とされます。",
     f"仏の頭のてっぺん（仏頂）にそなわる、ほかにすぐれた功徳を仏の姿であらわした「仏頂尊」の一つです。{role}はたらきがあるとされ、密教の修法の本尊としてまつられます。",sec),
     HN,[("ゆかりの仏",[["一字金輪仏頂","仏頂尊の最高位","ichijikinrin"],["釈迦如来","仏頂のもと","shaka"],["大日如来","密教の中心の仏","dainichi"]])],
     "仏典、各寺院の縁起。",HP+pr,H(id,ch),sym,[["守護","癒やし"],[]],no)

# ---- 神
add(E("sanjubanjin","三十番神","さんじゅうばんじん","神","番","#c06a3a","一か月30日を交代で守る、30柱の神々。",["厄除け","開運"],[],
 [["分類","神（神道・神仏習合）"],["役割","1日から30日まで、毎日交代で国と人々を守る"],["信仰","法華経を守る神々として、日蓮宗で広く信仰された"],["まつる場所","日蓮宗寺院の番神堂など"]],"ご利益",
 "一か月の<strong>毎日を交代で守る</strong>30柱の神々です。",
 "熱田大明神や八幡大菩薩など日本各地の神々30柱が、一か月の30日を一日ずつ交代で受けもち、国と人々を守るという神仏習合の信仰です。天台宗で始まったといわれ、のちに法華経を守る神々として日蓮宗で広く信仰され、寺院の番神堂にまつられました。",
 [["日替わりの守り","どの日にどの神が当たるかは、資料や宗派によって違いがあります。"]],
 [["守","毎日の守り","30日を交代で","#c06a3a"],["守","厄除け","国と人を守る","#5a6a8a"],["開","開運","神々の加護","#c99a00"]]),
 "JNOTE",[("日本の神々","RJP"),("ゆかりの存在",[["八幡神（八幡さま）","三十番神の一柱","hachiman"],["法華経","守る経典","hokekyo"]])],
 "『古事記』（712年）、『日本書紀』（720年）、風土記、各神社の由緒。",JP+"thirty Japanese deities in ceremonial robes standing in a gentle arc around a glowing sutra scroll, a calendar of thirty days suggested by small lanterns",K("sanjubanjin","番"),"30の灯り",[["守護","幸運"],[]],"G01665")
add(E("nakagami","天一神（なかがみ）","なかがみ","神","天","#6a5a9a","陰陽道で、天と地をめぐるとされた方位の神。方違えのもとになった。",["厄除け"],[],
 [["分類","神（神道・陰陽道）"],["別名","天一神（てんいちじん）、中神"],["めぐり方","己酉の日に天から降りて44日間地上の八方をめぐり、癸巳の日から16日間は天上にいる"],["習わし","方違え"]],"ご利益",
 "天と地をめぐる<strong>方位の神</strong>。平安貴族はこの神のいる方角を避けて出かけました。",
 "陰陽道の方位の神で、天から地上に降りて八方を順にめぐり、また天に戻るとされます。この神のいる方角へ向かうことは不吉とされたため、平安時代の貴族は、いったん別の方角の家に泊まってから目的地へ向かう「方違え（かたたがえ）」を行いました。",
 [["天一天上","天一神が天上にいる16日間は「天一天上」と呼ばれ、どの方角へ出かけてもさしつかえない日とされました。"]],
 [["方","方位","よい方角を選ぶ","#6a5a9a"],["守","厄除け","災いを避ける","#5a6a8a"],["慎","慎み","立ち止まる知恵","#3a3a3a"]]),
 "JNOTE",[("日本の神々","RJP"),("方位の神",[["金神","方位の神","konjin"],["大将軍","方位の神","daishogun"],["歳徳神","恵方の神","toshitoku"]])],
 "陰陽道の暦注、平安時代の日記・物語。",JP+"a dignified celestial deity descending from the stars along a path through eight directions marked on an ancient compass, Heian-period court atmosphere",K("nakagami","天"),"八方位、天からの道",[["直感","守護"],["迷い"]],"G01185")

# ---- 妖怪
add(E("osaki","オサキ（尾先狐）","おさき","妖怪","尾","#b08a5a","関東地方に伝わる、家に憑くとされた小さな獣の霊。",[],["妖怪"],
 [["分類","妖怪（憑き物）"],["地域","群馬県・埼玉県など関東地方"],["姿","イタチやネズミほどの小さな獣"],["由来の伝説","殺生石となって砕けた九尾の狐の、尾の先から生まれたという"]],"伝わる力",
 "家に憑いて<strong>富をもたらしたり、人を悩ませたり</strong>するといわれた小さな獣の霊です。",
 "関東地方の山あいに伝わる憑き物で、イタチやネズミほどの小さな獣の姿をしているといわれます。オサキが憑いた家は、よその家から物を運んできて栄える一方で、人に憑いて病気にさせることもあると恐れられました。名前は、九尾の狐が殺生石となって砕けたとき、その尾の先から生まれたことに由来するという言い伝えがあります。",
 [["憑き物の信仰","オサキのような憑き物の言い伝えは、特定の家への差別につながった歴史もあり、今では伝承として語られています。"]],
 [["富","豊かさ","家を栄えさせる","#c99a00"],["戒","戒め","欲ばりすぎない","#3a3a3a"],["知","伝承を知る","土地の物語","#8e3fa8"]]),
 YN,[("日本の妖怪","RYO"),("ゆかりの妖怪",[["管狐","狐の霊","kudagitsune"],["九尾の狐","尾の先から生まれた","kyubi"],["犬神","憑き物","inugami"]])],
 YSRC,YP+"a tiny weasel-like fox spirit with a split tail peeking from the rafters of an old mountain farmhouse at dusk",Y("osaki","尾"),"裂けた尾",[["豊かさ"],["欲","執着"]],"Y00555")
add(E("tsurara","つらら女","つららおんな","妖怪","氷","#a0c8e0","軒のつららのような美しい女。春の湯で消えてしまう雪国の昔話。",[],["妖怪","雪の夜"],
 [["分類","妖怪（雪の精）"],["別名","氷柱女"],["地域","東北地方や新潟県など雪国"],["結末","湯に入ると姿が消え、櫛やつららだけが残る"]],"伝わる力",
 "軒のつららのように<strong>透きとおった女</strong>。湯に入るとはかなく消えてしまいます。",
 "雪国の昔話に登場する女の妖怪です。男が軒にさがる美しいつららを見て「こんな嫁がほしい」とつぶやくと、その夜、美しい女が訪ねてきて妻になります。ところが、風呂に入るようすすめられて湯に入ると、女の姿は消え、湯の中に櫛やつららの残りだけが浮かんでいた、と語られます。",
 [["雪国の物語","雪女と同じく、冬の厳しさと美しさ、春になれば消えてしまうはかなさを伝える物語です。"]],
 [["清","清らかさ","透きとおる心","#a0c8e0"],["縁","ご縁","願いがかなう","#d6489a"],["儚","はかなさ","今を大切に","#6a7a9a"]]),
 YN,[("日本の妖怪","RYO"),("雪の妖怪",[["雪女","雪の精","yukionna"]])],
 YSRC,YP+"a pale translucent beautiful woman made of icicles standing at the snowy eaves of an old farmhouse in the moonlight",Y("tsurara","氷"),"軒のつらら、月夜",[["浄化","愛・ご縁"],["悲しみ","孤独"]],"Y00095")
# ---- 重複チェック
ex=set()
for m in re.finditer(r'"name": "([^"]*)"',s): ex.add(re.sub(r"（.+?）","",m.group(1)).strip())
for js in L:
    nm=re.search(r'"name": "([^"]*)"',js).group(1);i=re.search(r'"id": "([a-z0-9_]+)"',js).group(1)
    assert nm not in ex,nm; assert f'"id": "{i}"' not in s and f'"{i}":' not in s.split('const NOMAP=')[1][:200000],i
# ---- 挿入
def rep(a,b):
    global s; assert s.count(a)==1,a[:60]; s=s.replace(a,b)
rep('\n];\n;(()=>{const N=new Set(', ',\n'+",\n".join(L)+'\n];\n;(()=>{const N=new Set(')
rep('\nconst SC={','\nconst SC={'+"\n".join(SC)+"\n")
for name,addd in (("SYM",SYM),("X",X),("NOMAP",NO)):
    m=re.search(r'const '+name+r'=(\{")',s);i=m.start(1)
    d,end=json.JSONDecoder().raw_decode(s[i:])
    assert not set(addd)&set(d);
    if name=="NOMAP": assert not set(addd.values())&set(d.values())
    d.update(addd);sep=',' if name=="NOMAP" else ', '
    s=s[:i]+json.dumps(d,ensure_ascii=False,separators=(sep,':' if name=="NOMAP" else ': '))+s[i+end:]
for c,items in (("RBEAST",RB),):
    i=s.index('const '+c+'=');j=s.index('];',i)
    s=s[:j]+","+",".join(J(x) for x in items)+s[j:]
open(p,'w').write(s);print('added',len(L))
