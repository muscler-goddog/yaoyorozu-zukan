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
    js+=', "gnote": '+(gnote if gnote in("SNOTE","BNOTE") else J(gnote))+', "lead": '+J(o["lead"])
    js+=',"secs":'+J(o["secs"])+',"rel":['+",".join('['+J(h)+','+(r if isinstance(r,str) else J(r))+']' for h,r in rel)+']'
    js+=',"src":'+J(src)+',"prompt":'+J(prompt+", "+ND)+'}'
    L.append(js);SC.append(f'{o["id"]}:()=>{sc},');SYM[o["id"]]=sym;X[o["id"]]=x;NO[o["id"]]=no
def E(id,name,yomi,kind,ch,col,short,keys,tags,facts,gtitle,hook,lead,secs,cards=None):
    return dict(id=id,name=name,yomi=yomi,kind=kind,ch=ch,col=col,short=short,keys=keys,tags=tags,facts=facts,gtitle=gtitle,hook=hook,lead=lead,secs=secs,cards=cards or [KC[k] for k in keys])
beast=lambda id,ch:f'kz("{id}","#0c0a08","#3a2c1c","#f8ecd8","{ch}")'
flw=lambda id,ch:f'kz("{id}","#0c0a08","#3a2028","#fbe8ee","{ch}")'

# ---- 神獣・霊獣
add(E("reiki","霊亀","れいき","神獣・霊獣","亀","#3a7a6a","麒麟・鳳凰・龍とともに「四霊」に数えられる、長寿の霊獣。",["健康","開運"],["神獣・霊獣","東洋","四霊"],
 [["分類","霊獣"],["起源","古代中国"],["仲間","麒麟・鳳凰・龍とあわせて「四霊」（『礼記』）"],["象徴","長寿"]],"ご利益",
 "長い年月を生きる<strong>めでたい亀</strong>。麒麟・鳳凰・龍と並ぶ「四霊」の一つです。",
 "古代中国の書物『礼記』で、麒麟・鳳凰・龍とともに「四霊」に数えられる霊獣です。亀は長く生きる生き物として長寿の象徴とされ、古代中国では亀の甲羅を焼いてできるひびの形で吉凶を占いました（亀卜）。",
 [["元号「霊亀」","奈良時代の715年、めでたい亀が献上されたことをきっかけに、元号が「霊亀」に改められました。"]],
 [["長","長寿","長く健やかに","#3a7a6a"],["占","占い","亀卜のしるし","#8e3fa8"],["開","開運","めでたいしるし","#c99a00"]]),
 "BNOTE",[("神獣・霊獣","RBEAST"),("四霊のなかま",[["麒麟","仁の霊獣","kirin"],["鳳凰","聖なる鳥","houou"],["龍","東洋のドラゴン","ryu"],["玄武","北を守る亀と蛇","genbu"]])],
 "『礼記』ほか中国の古典、『続日本紀』。",BP+"a sacred ancient turtle with a jade-green shell patterned like a map of the heavens, gentle wise eyes, swimming through clouds and waves",beast("reiki","亀"),"緑の甲羅、雲と波",[["安らぎ","守護"],[]],"M00085")
RB.append(["霊亀","四霊の亀","reiki"])

add(E("hikyu","貔貅","ひきゅう","神獣・霊獣","貅","#b08a3a","金銀を食べてため込むとされ、金運の縁起物として人気の中国の霊獣。",["商売繁盛","厄除け"],["神獣・霊獣","東洋"],
 [["分類","霊獣・幻獣"],["起源","古代中国"],["古い記録","『史記』五帝本紀に、黄帝が戦いに使った猛獣の一つとして名前が出てくる"],["縁起物","風水で金運の置物として広まった"]],"ご利益",
 "金銀を食べて<strong>外に出さない</strong>といわれる霊獣。お金をため込む縁起物として知られます。",
 "中国の伝説上の獣で、古くは『史記』に、黄帝が戦いのために手なずけた猛獣の一つとして名前が見えます。のちの民間信仰では、金銀を食べても外に出さないため財をため込む霊獣とされ、金運を招く置物やお守りとして親しまれています。",
 [["魔除けとして","勇猛な獣であることから、悪いものを寄せつけない魔除けとしても飾られます。"]],
 [["財","金運","財をため込む","#c99a00"],["守","魔除け","悪いものを寄せつけない","#5a6a8a"],["勇","勇猛さ","古代の猛獣","#d23a1c"]]),
 "BNOTE",[("神獣・霊獣","RBEAST"),("霊獣のなかま",[["麒麟","仁の霊獣","kirin"],["饕餮","四凶","toutetsu"]])],
 "『史記』、中国の民間信仰・風水。",BP+"a majestic winged lion-like Chinese guardian beast with a single horn, golden and jade colors, sitting on a pile of ancient coins",beast("hikyu","貅"),"金銀の宝、一本角",[["豊かさ","守護"],["欲"]],"M00285")
RB.append(["貔貅","金運の霊獣","hikyu"])

add(E("karyobinga","迦陵頻伽","かりょうびんが","神獣・霊獣","迦","#d09ab0","極楽浄土にすみ、美しい声で鳴くとされる仏教の霊鳥。",["心の安らぎ"],["神獣・霊獣","東洋","仏教"],
 [["分類","霊鳥（仏教）"],["原語","サンスクリット語「カラヴィンカ」"],["すみか","極楽浄土"],["登場","『阿弥陀経』"],["姿","上半身が人、下半身が鳥の姿で描かれることが多い"]],"ご利益",
 "極楽で<strong>この世のものとは思えない美しい声</strong>で鳴く鳥。仏の教えをさえずるといわれます。",
 "サンスクリット語の「カラヴィンカ」を音で写した名前で、仏典では極楽浄土にすみ、比べるもののない美しい声で鳴く鳥とされます。『阿弥陀経』には、極楽の鳥たちが仏の教えをさえずると説かれ、その一つに迦陵頻伽が挙げられています。日本や中国の仏教美術では、上半身が人、下半身が鳥の姿で描かれます。",
 [["舞楽「迦陵頻」","雅楽には、鳥の翼をつけた子どもたちが舞う「迦陵頻」という舞楽が伝わっています。"],["美しい声のたとえ","美しい声のたとえとして「迦陵頻伽の声」という言い方があります。"]],
 [["声","美しい声","心にひびく","#d09ab0"],["安","心の安らぎ","極楽の調べ","#3f9b8a"],["教","教え","仏の言葉を運ぶ","#c99a00"]]),
 "BNOTE",[("神獣・霊獣","RBEAST"),("ゆかりの存在",[["阿弥陀如来","極楽浄土の仏","amida"],["阿弥陀経","登場する経典","amidakyo"],["鳳凰","聖なる鳥","houou"]])],
 "『阿弥陀経』ほか仏典、雅楽。","Classical Japanese Buddhist painting with gold leaf and mineral pigments, Kalavinka, a celestial bird with a serene human upper body and colorful bird wings and tail, singing among lotus flowers in a pure land",beast("karyobinga","迦"),"極楽の花、鳥の翼",[["安らぎ","癒やし"],[]],"M00320")
RB.append(["迦陵頻伽","極楽の鳥","karyobinga"])

# ---- パワーストーン
add(E("pyrite","パイライト","Pyrite ／ 黄鉄鉱","パワーストーン","鉄","#c8a84a","金のように光る鉄の鉱物。「愚者の金」とも呼ばれる。",["商売繁盛","厄除け"],["パワーストーン"],
 [["分類","パワーストーン"],["鉱物・成り立ち","黄鉄鉱（鉄と硫黄の化合物）"],["硬さ","モース硬度6〜6.5"],["結晶","サイコロのような立方体になることがある"]],"言われている意味",
 "金のように光る<strong>鉄の石</strong>。金運や魔除けの石とされます。",
 "鉄と硫黄でできた鉱物で、金色に光ることから、金とまちがえられて「愚者の金」とも呼ばれました。名前はギリシャ語の「火」に由来し、打ちつけると火花が出ることから、火打ち石として使われたこともあります。パワーストーンの世界では、金運や魔除けの石とされます。",
 [["ラピスラズリの金の粒","ラピスラズリの中に星のように光る金色の粒は、このパイライトです。"]],
 [["財","金運","金色の輝き","#c99a00"],["守","魔除け","身を守る","#5a6a8a"],["火","活力","火花の石","#d23a1c"]]),
 "SNOTE",[("パワーストーン","RST"),("ゆかりの石",[["ラピスラズリ","金色の粒","lapis"],["ヘマタイト","鉄の石","hematite"]])],
 "鉱物学の資料、民間の言い伝え。","Elegant gemstone still life photography, soft studio light, dark velvet background, brilliant golden metallic pyrite cubes in natural cluster",'gm("pyrite","#3a3018","#e0c060","")',"金色の立方体",[["豊かさ","守護"],[]],"S00450")
RS.append(["パイライト","愚者の金","pyrite"])

# ---- 花
def F(id,name,yomi,ch,col,short,keys,tag,facts,hook,lead,secs,rel,prompt,sym,x,no):
    add(E(id,name,yomi,"花",ch,col,short,keys,["花",tag],[["分類",f"花（{tag}）"]]+facts,"花の意味",hook,lead,secs),FNOTE,rel,FSRC,FP+prompt,flw(id,ch),sym,x,no)

F("sakaki","榊","さかき","榊","#3a7a3a","神前に供えられる常緑の木。神と人の境をあらわすともいわれる。",["厄除け","開運"],"日本の花",
 [["季節","常緑（花は初夏）"],["使われ方","神棚や神前に供える、玉串にする"],["漢字","「榊」は日本で作られた漢字（国字）"]],
 "一年中みどりの葉をつける<strong>神さまの木</strong>。神棚や神社のお供えに使われます。",
 "一年中葉が落ちない常緑樹で、神棚や神前に供えられ、神事では枝に紙垂をつけた玉串として捧げられます。名前は、神の領域と人の世界の「境の木」から、あるいは「栄える木」からなど、諸説があります。「榊」という漢字は、木へんに神と書く日本で作られた字です。",
 [["天岩戸の真賢木","天照大御神が天岩戸に隠れたとき、神々は天香山の真賢木（まさかき）を根ごと掘り取り、枝に勾玉や鏡をかけて祭りを行ったと『古事記』に記されています。"]],
 [("ゆかりの存在",[["布刀玉命（フトダマ）","真賢木を捧げ持った神","futodama"],["天照大御神","天岩戸の神話","amaterasu"]])],
 "evergreen sakaki branch with glossy green leaves and white paper shide streamers, offered at a Shinto altar","常緑の葉、紙垂",[["浄化","守護"],[]],"F00045")

F("rindo","竜胆","りんどう","竜","#4a5ab0","秋の野に咲く青紫の花。根は苦い薬として使われてきた。",["健康"],"日本の花",
 [["季節","秋"],["主な花言葉（諸説あり）","正義、誠実、悲しんでいるあなたを愛する"],["名前の由来","根がとても苦く、竜の胆（きも）にたとえた"]],
 "秋の野に咲く<strong>青紫の花</strong>。根は苦い薬になります。",
 "秋の山野に咲く青紫の花です。根はとても苦く、薬として使われ、その苦さを想像上の竜の胆（きも）にたとえて「竜胆」と名づけられたといわれます。清少納言の『枕草子』にも、ほかの花が枯れた霜の季節に色あざやかに咲く花として書かれています。",
 [["笹竜胆","竜胆の花と葉をかたどった「笹竜胆」は、源氏ゆかりの家紋として知られ、鎌倉市の市章にも使われています。"]],
 [("秋の花",[["桔梗","秋の七草","kikyo"],["菊","秋の花","kiku"]])],
 "deep blue-violet Japanese gentian flowers blooming in an autumn meadow with frost","青紫の花、秋の野",[["癒やし","勇気"],["悲しみ"]],"F00102")

F("kinmokusei","金木犀","きんもくせい","犀","#f08a2a","秋に甘い香りを放つオレンジ色の小さな花。",["心の安らぎ"],"日本の花",
 [["季節","秋"],["原産","中国"],["主な花言葉（諸説あり）","謙虚、気高い人、真実"],["日本の木","雄の木がほとんどで、実がならない"]],
 "秋の訪れを告げる<strong>甘い香り</strong>の花。小さなオレンジ色の花が枝いっぱいに咲きます。",
 "中国原産の木で、秋になるとオレンジ色の小さな花をたくさん咲かせ、遠くまで甘い香りを届けます。日本には江戸時代に伝わったといわれ、日本にあるのはほとんどが雄の木のため、実はなりません。",
 [["月の桂","中国では、月に桂の木が生えているという伝説があり、ここでの「桂」はモクセイのなかまを指すといわれます。月で桂の木を切り続ける男・呉剛の話も知られています。"]],
 [("ゆかりの存在",[["嫦娥","月の女神","joga"]])],
 "small bright orange osmanthus flowers clustered on dark green branches under an autumn moon","オレンジの小花、秋の月",[["安らぎ","幸運"],[]],"F00104")

F("nanten","南天","なんてん","南","#c0303a","冬に赤い実をつける木。「難を転ずる」縁起木。",["厄除け","開運"],"日本の花",
 [["季節","冬（赤い実）、花は初夏"],["縁起","「難転（なんてん）」＝難を転ずる"],["使われ方","正月飾り、玄関や鬼門に植える"]],
 "冬に赤い実をつける<strong>難を転ずる木</strong>。お正月の縁起物にもなります。",
 "冬に赤い実をたくさんつける常緑の木で、名前が「難を転ずる」に通じることから、縁起のよい木とされてきました。家の玄関や鬼門の方角に植えたり、正月飾りに使ったりします。お赤飯やお祝いの料理に葉を添える習わしもあります。",
 [["赤い実と白い実","赤い実のほか、白い実をつける白南天もあり、どちらも縁起物とされます。"]],
 [("冬の縁起の花",[["椿","冬の花","tsubaki"],["梅","早春の花","ume"]])],
 "bright red nandina berries and fine green leaves dusted with snow, New Year decoration","赤い実、雪",[["守護","幸運"],[]],"F00106")

F("hiiragi","柊","ひいらぎ","柊","#3a6a4a","とげのある葉で、節分の鬼除けに使われる木。",["厄除け"],"日本の花",
 [["季節","花は初冬（白く香る小花）"],["使われ方","節分の「柊鰯」"],["名前の由来","とげに触れると「疼ぐ（ひいらぐ）」＝ずきずき痛むことから"],["西洋のヒイラギ","クリスマスに飾るセイヨウヒイラギは別のなかま"]],
 "とげのある葉で<strong>鬼を追いはらう</strong>木。節分の魔除けに使われます。",
 "ふちにとげのある葉をもつ常緑の木で、触れるとずきずき痛むことを表す「疼ぐ（ひいらぐ）」が名前の由来といわれます。節分には、柊の枝に焼いたイワシの頭を刺した「柊鰯」を戸口に飾り、とげとにおいで鬼を追いはらう風習があります。",
 [["初冬の花","初冬に白い小さな花を咲かせ、金木犀に似たよい香りがします。同じモクセイのなかまです。"]],
 [("ゆかりの存在",[["鬼","節分で追いはらう","oni"],["金木犀","同じモクセイのなかま","kinmokusei"]])],
 "spiky dark green holly-like hiiragi leaves with tiny white fragrant flowers, Setsubun charm","とげのある葉、白い小花",[["守護","勇気"],["恐れ"]],"F00108")

F("lavender","ラベンダー","Lavender","香","#9a7ad0","すがすがしい香りの紫の花。ハーブとして古くから使われてきた。",["心の安らぎ","健康"],"世界の花",
 [["季節","夏"],["原産","地中海沿岸"],["主な花言葉（諸説あり）","沈黙、清潔、あなたを待っています"],["名前の由来","ラテン語の「洗う」から、という説がある"]],
 "すがすがしい<strong>紫の香り</strong>の花。ハーブとして親しまれてきました。",
 "地中海沿岸原産のハーブで、紫色の花とすがすがしい香りで知られます。古代ローマの人々が入浴や洗濯に使ったことから、名前はラテン語の「洗う」に由来するという説があります。香りは香水やポプリ、精油に使われます。",
 [["日本のラベンダー畑","日本では北海道の富良野が、ラベンダー畑の名所として知られています。"]],
 [],
 "fields of purple lavender spikes swaying under a summer sky","紫の花穂",[["安らぎ","浄化"],[]],"F00250")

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
for c,items in (("RBEAST",RB),("RST",RS)):
    i=s.index('const '+c+'=');j=s.index('];',i)
    s=s[:j]+","+",".join(J(x) for x in items)+s[j:]
open(p,'w').write(s);print('added',len(L))
