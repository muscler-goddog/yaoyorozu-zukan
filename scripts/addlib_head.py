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
