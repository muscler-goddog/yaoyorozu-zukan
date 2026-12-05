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
    js+=', "gnote": '+(gnote if gnote in("SNOTE","BNOTE","YNOTE","JNOTE","MNOTE","DNOTE","NNOTE","PNOTE") else J(gnote))+', "lead": '+J(o["lead"])
    js+=',"secs":'+J(o["secs"])+',"rel":['+",".join('['+J(h)+','+(r if isinstance(r,str) else J(r))+']' for h,r in rel)+']'
    js+=',"src":'+J(src)+',"prompt":'+J(prompt+", "+ND)+'}'
    L.append(js);SC.append(f'{o["id"]}:()=>{sc},');SYM[o["id"]]=sym;X[o["id"]]=x;NO[o["id"]]=no
def E(id,name,yomi,kind,ch,col,short,keys,tags,facts,gtitle,hook,lead,secs,cards=None):
    return dict(id=id,name=name,yomi=yomi,kind=kind,ch=ch,col=col,short=short,keys=keys,tags=tags,facts=facts,gtitle=gtitle,hook=hook,lead=lead,secs=secs,cards=cards or [KC[k] for k in keys])
beast=lambda id,ch:f'kz("{id}","#0c0a08","#3a2c1c","#f8ecd8","{ch}")'
flw=lambda id,ch:f'kz("{id}","#0c0a08","#3a2028","#fbe8ee","{ch}")'


def C(s): a=s.split('|'); return [a[0],a[1],a[2],a[3]]
CFG={
 "jp":dict(kind="神",cls="神（神道）",gnote="JNOTE",gt="ご利益",rel=("日本の神々","RJP"),src="『古事記』（712年）、『日本書紀』（720年）、各神社の由緒。",pp="Japanese mythological painting in the style of Meiji-era nihonga with gold leaf, sacred and dignified, ",tags=[],c=("#140408","#5a3a1a","#ffe0b0")),
 "gr":dict(kind="世界の神話",cls="ギリシャ神話の神",gnote="MNOTE",gt="司るもの",rel=("ギリシャ神話の神々","RGREEK"),src="ホメロス、ヘシオドス『神統記』、ギリシャ神話。",pp="Neoclassical oil painting style inspired by ancient Greek art, ",tags=["世界の神話","ギリシャ神話"],c=("#0a0a14","#3a3a5a","#e8e0ff")),
 "cn":dict(kind="世界の神話",cls="中国の神・仙人",gnote="MNOTE",gt="司るもの",rel=("中国の神々","RCHN"),src="中国の古典（『山海経』『淮南子』『史記』など）、各地の廟の由緒。",pp="Traditional Chinese gongbi painting style with fine lines and mineral colors, ",tags=["世界の神話","中国神話"],c=("#041a14","#2a5a4a","#e0f0d0")),
 "az":dict(kind="世界の神話",cls="アステカ（メソアメリカ）の神",gnote="MNOTE",gt="司るもの",rel=("中南米・太平洋の神々","RAME"),src="アステカの写本と伝承。",pp="Mesoamerican codex-inspired illustration with bold colors, ",tags=["世界の神話","中南米・太平洋","アステカ"],c=("#140a04","#5a3a1a","#ffd890")),
 "an":dict(kind="天使",cls="天使",gnote="天使の役割や性格は、聖書・外典・のちの伝承によって説明が異なります。",gt="守護・ご加護",rel=("天使たち","RANG"),src="聖書、外典・偽典、ユダヤ教・キリスト教・イスラム教の伝承。",pp="Renaissance sacred painting style with luminous gold light, ",tags=[],c=("#0c0a10","#3a3458","#f4f0ff")),
 "dm":dict(kind="悪魔",cls="悪魔",gnote="DNOTE",gt="象徴するもの",rel=("悪魔たち","RDEM"),src="『レメゲトン』ゴエティア、ヴァイヤー『悪魔の偽王国』、各地の伝承。",pp="Dark romantic 19th-century grimoire engraving style, mysterious rather than gory, no seals, ",tags=["ソロモン72柱","ゴエティア"],c=("#08060a","#2a1a2a","#e8d8e8")),
 "yk":dict(kind="妖怪",cls="妖怪",gnote="YNOTE",gt="伝わる力",rel=("妖怪","RYO"),src="各地の民間伝承、妖怪画。",pp="Edo-period ukiyo-e woodblock print style inspired by Toriyama Sekien, eerie but not gory, ",tags=["妖怪"],c=("#06080a","#1a2a3a","#d8e4f0")),
}
def A(k,id,name,yomi,ch,col,short,keys,tags,facts,hook,lead,secs,cards,rel,pr,sym,x,no,src=None,cls=None):
    c=CFG[k]
    add(E(id,name,yomi,c["kind"],ch,col,short,keys,c["tags"]+tags,[["分類",cls or c["cls"]]]+facts,c["gt"],hook,lead,secs,[C(q) for q in cards]),
        c["gnote"],[c["rel"]]+([("ゆかりの存在",rel)] if rel else []),src or c["src"],c["pp"]+pr,f'kz("{id}","{c["c"][0]}","{c["c"][1]}","{c["c"][2]}","{ch}")',sym,x,no)

# ==== 八大童子 6体（2026-12-03 ユーザー承認）。出典：『聖無動尊一字出生八大童子秘要法品』（大正蔵 T1204）
HN="仏さまのご利益は、各寺院や信仰の中で伝えられているものです。"
HP="Classical Japanese Buddhist painting with gold leaf and mineral pigments, solemn and respectful, "
SRC="『聖無動尊一字出生八大童子秘要法品』（大正蔵 T1204）、各寺院の縁起。"
TAGS=["不動明王","八大童子"]
HACHI=[["矜羯羅童子","八大童子","kongara"],["制吒迦童子","八大童子","seitaka"],["慧光童子","八大童子","ekodoji"],["慧喜童子","八大童子","ekidoji"],["阿耨達童子","八大童子","anokutatsudoji"],["指徳童子","八大童子","shitokudoji"],["烏倶婆誐童子","八大童子","ugubagadoji"],["清浄比丘","八大童子","shojobiku"]]
SEC=["八大童子","八大童子は、不動明王に仕える八人の童子です。経典では、八人が仏の四つの智慧（四智）と四つの波羅蜜（四波羅蜜）に当てはめられています。"]
def rel(me,extra=()):
    return [("不動明王の八大童子",[["不動明王","仕える主","fudo"]]+[x for x in HACHI if x[2]!=me])]+list(extra)
SCC=lambda id,ch:f'kz("{id}","#100c08","#4a3a2a","#fff4e0","{ch}")'
F=lambda alias,form,hold,mean:[["分類","仏（天部・童子）"],["別名",alias],["グループ","八大童子（不動明王に仕える）"],["姿",form],["持ち物",hold],["経典での位置づけ",mean]]

add(E("ekodoji","慧光童子","えこうどうじ","仏","慧","#e8dca0","月輪をのせた蓮を持つ、悟りを求める心をあらわす童子。",["学業"],TAGS,
 F("慧光菩薩","少し怒った顔で天冠をかぶり、白黄色の体","右手に五智杵、左手に月輪をのせた蓮","菩提心の門（悟りを求める心）"),"ご利益",
 "月の輪をかかげ、<strong>悟りを求める心</strong>をあらわす童子です。",
 "不動明王に仕える八大童子の一人です。経典では、少し怒った顔で天冠をかぶり、白黄色の体で、右手に五智杵（ごちしょ）、左手に月輪をのせた蓮を持つ姿で説かれます。悟りを求める心「菩提心」の門にあたるとされます。",
 [SEC],[["慧","智慧","本質を見る","#2f6fd6"],["月","月輪","澄んだ心","#e8dca0"],["芽","成長","道を求める","#5a9a4a"]]),
 HN,rel("ekodoji"),SRC,HP+"Eko Doji, a boy attendant of Fudo Myoo with a slightly wrathful face wearing a heavenly crown, pale yellow-white skin, holding a five-pronged vajra in the right hand and a lotus bearing a moon disc in the left",SCC("ekodoji","慧"),"月輪",[["知恵"],[]],"B15691")

add(E("ekidoji","慧喜童子","えきどうじ","仏","喜","#e07a7a","やさしくほほえみ、摩尼宝珠を持つ、福徳をあらわす童子。",["開運","商売繁盛"],TAGS,
 F("慧喜菩薩","慈しみの顔に笑みを浮かべ、紅蓮のような色の体","左手に摩尼宝珠、右手に三股鉤","福徳の門"),"ご利益",
 "ほほえみながら宝珠を持ち、<strong>福徳</strong>をあらわす童子です。",
 "不動明王に仕える八大童子の一人です。経典では、慈しみの顔に笑みを浮かべ、紅蓮のような色の体で、左手に摩尼宝珠、右手に三股鉤（さんここう）を持つ姿で説かれます。福徳の門にあたり、福と智慧の二つのかざりを喜ぶ童子とされます。",
 [SEC],[["福","福徳","めぐみを受ける","#c99a00"],["喜","よろこび","ほほえみの顔","#e07a7a"],["宝","豊かさ","摩尼宝珠","#d6489a"]]),
 HN,rel("ekidoji"),SRC,HP+"Eki Doji, a boy attendant of Fudo Myoo with a gentle smiling compassionate face, red lotus colored skin, holding a wish-fulfilling jewel in the left hand and a three-pronged hook in the right",SCC("ekidoji","喜"),"摩尼宝珠",[["豊かさ","幸運"],[]],"B15692")

add(E("anokutatsudoji","阿耨達童子","あのくたどうじ","仏","耨","#d8b040","龍王に乗り、智慧をあらわす童子。名前は「熱のない」という意味。",[],TAGS,
 F("阿耨達菩薩","梵天のような姿で、真金色の体、頭に金翅鳥をいただく","左手に蓮華、右手に独股杵。龍王に乗る","智慧の門"),"ご利益",
 "龍王に乗って進む、<strong>智慧</strong>をあらわす童子です。",
 "不動明王に仕える八大童子の一人です。経典では、梵天のような姿で、真金色の体に金翅鳥（こんじちょう）をいただき、左手に蓮華、右手に独股杵（とっこしょ）を持って龍王に乗る姿で説かれます。智慧の門にあたるとされます。",
 [SEC,["名前の意味","「阿耨達」はサンスクリット語のアナヴァタプタで、経典でも「無熱（熱のない）」と訳されています。ヒマラヤの聖なる湖・阿耨達池に住む阿那婆達多龍王と同じ語源の名前ですが、八大童子の阿耨達童子とは別の存在です。"]],
 [["慧","智慧","澄んだ心で見る","#2f6fd6"],["龍","龍王","龍に乗って進む","#3a8a7a"],["涼","無熱","熱をしずめる","#5a8fc0"]]),
 HN,rel("anokutatsudoji",[("名前のゆかり",[["阿那婆達多龍王","同じ語源の龍王","anabadatta"]])]),SRC,HP+"Anokutatsu Doji, a boy attendant of Fudo Myoo in the form of a Brahma-like youth, pure gold skin, a golden garuda on his head, holding a lotus in the left hand and a single-pronged vajra in the right, riding a dragon king",SCC("anokutatsudoji","耨"),"龍王",[["知恵"],[]],"B15693")

add(E("shitokudoji","指徳童子","しとくどうじ","仏","指","#7a9ad0","甲冑を着て三叉の鉾を持つ、精進をあらわす童子。",["学業"],TAGS,
 F("指徳菩薩 ／ 持徳童子","夜叉のような姿で、虚空の色の体に三つの目、甲冑を着る","左手に輪、右手に三叉の鉾","精進の門"),"ご利益",
 "甲冑に身をつつみ、<strong>たゆまぬ努力（精進）</strong>をあらわす童子です。",
 "不動明王に仕える八大童子の一人です。経典では、夜叉のような姿で、虚空の色の体に三つの目をもち、甲冑を着て、左手に輪、右手に三叉の鉾を持つ姿で説かれます。精進によって実りを得ることから、精進の門にあたるとされます。",
 [SEC],[["進","精進","努力をつづける","#7a9ad0"],["芽","成長","実りを得る","#5a9a4a"],["勇","勇気","甲冑の姿","#d23a1c"]]),
 HN,rel("shitokudoji"),SRC,HP+"Shitoku Doji, a boy attendant of Fudo Myoo with a yaksha-like fierce appearance, sky-colored skin, three eyes, wearing armor, holding a wheel in the left hand and a trident halberd in the right",SCC("shitokudoji","指"),"三叉の鉾",[["勇気"],[]],"B15694")

add(E("ugubagadoji","烏倶婆誐童子","うぐばがどうじ","仏","烏","#d0a030","荒々しい顔で金剛杵を持つ、迷いを超える力をあらわす童子。",["厄除け"],TAGS,
 F("烏倶婆迦童子","五股の冠をいただき、荒々しい顔つき、金色の体","右手に金剛杵（縛日囉）、左手は拳","金剛波羅蜜（菩提心の行）"),"ご利益",
 "荒々しい顔で金剛杵をにぎる、<strong>迷いを超えていく力</strong>の童子です。",
 "不動明王に仕える八大童子の一人です。経典では、五股の冠をいただき、荒々しい顔つきで金色の体をもち、右手に金剛杵、左手は拳にした姿で説かれます。金剛波羅蜜にあたり、悟りを求める心を行いにうつす「菩提心の行」とされます。名前は経典で「超越住世（世をこえて住む）」と訳されています。",
 [SEC],[["剛","金剛","くじけない心","#d0a030"],["守","守護","悪を退ける","#5a6a8a"],["勇","勇気","荒々しい力","#d23a1c"]]),
 HN,rel("ugubagadoji"),SRC,HP+"Ugubaga Doji, a boy attendant of Fudo Myoo with a fierce wild expression, golden skin, wearing a five-pointed crown, holding a vajra in the right hand and making a fist with the left",SCC("ugubagadoji","烏"),"金剛杵",[["勇気","守護"],[]],"B15695")

add(E("shojobiku","清浄比丘","しょうじょうびく","仏","浄","#a08a70","経典を手にした僧の姿で、法宝を守る童子。",["厄除け"],TAGS,
 F("清浄童子","頭をそり、袈裟をまとった僧（比丘）の姿","左手に経典（梵夾）、右手に五股杵を胸の前に持つ","宝波羅蜜（福徳の心の行）"),"ご利益",
 "経典を手にした僧の姿で、<strong>仏の教え（法宝）を守る</strong>比丘です。",
 "不動明王に仕える八大童子の一人ですが、ほかの童子と違って、頭をそって袈裟をまとった僧（比丘）の姿をしています。経典では、左手に経典（梵夾）、右手に五股杵を胸の前に持つ姿で説かれ、宝波羅蜜にあたる「福徳の心の行」として、法宝を守る比丘をあらわすとされます。",
 [SEC],[["経","教え","法宝を守る","#a08a70"],["浄","浄化","清らかな心","#5a8fc0"],["守","守護","教えを護る","#5a6a8a"]]),
 HN,rel("shojobiku"),SRC,HP+"Shojo Biku, a shaven-headed Buddhist monk attendant of Fudo Myoo wearing a kasaya robe, holding a palm-leaf sutra in the left hand and a five-pronged vajra before the chest in the right",SCC("shojobiku","浄"),"梵夾（経典）",[["守護","浄化"],[]],"B15696")

# ==== 既存項目の関連に、新しい6体を足す（ほかの項目は変更しない）
NEW=[x for x in HACHI if x[2] not in("kongara","seitaka")]
def addrel(id,old,new):
    global s
    i=s.index('{"id": "'+id+'", ');j=s.index('\n',i);c=s[i:j]
    assert c.count(old)==1,(id,old); s=s[:i]+c.replace(old,new)+s[j:]
J2=lambda L:", ".join(J(x) for x in L)
addrel("kongara",'["制吒迦童子", "相棒", "seitaka"]]]','["制吒迦童子", "相棒", "seitaka"], '+J2(NEW)+']]')
addrel("seitaka",'["矜羯羅童子", "相棒", "kongara"]]]','["矜羯羅童子", "相棒", "kongara"], '+J2(NEW)+']]')
i=s.index('{"id": "anabadatta", ');j=s.index('\n',i);c=s[i:j]
k=c.index(',"src":'); assert c[k-1]==']'
c=c[:k-1]+',["名前のゆかり",[["阿耨達童子", "同じ語源の童子", "anokutatsudoji"]]]'+c[k-1:]
s=s[:i]+c+s[j:]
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
for c,items in ():
    i=s.index('const '+c+'=');j=s.index('];',i)
    s=s[:j]+","+",".join(J(x) for x in items)+s[j:]
open(p,'w').write(s);print('added',len(L))
