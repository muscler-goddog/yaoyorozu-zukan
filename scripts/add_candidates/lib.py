import json,re,sys
R=sys.argv[1]
L=[];SC={};SYM={};X={};NO={}
PROMPT={"仏":"Classical Japanese Buddhist painting with gold leaf and mineral pigments, solemn and respectful, ",
"神使":"sacred messenger animal of a Japanese shrine, gold leaf nihonga painting, ",
"天使":"Renaissance oil painting with luminous light, ",
"悪魔":"Dark romantic 19th-century grimoire engraving style, mysterious rather than gory, ",
"妖怪":"Edo-period ukiyo-e woodblock print style inspired by Toriyama Sekien, eerie but not gory, ",
"神獣・霊獣":"traditional East Asian ink and mineral pigment painting style, ",
"世界の神話":"Classical mythological painting with gold accents, dignified and luminous, "}
ND=", original design not based on any manga, anime, film or game, no text. --ar 3:4"
GN={"仏":"@@HNOTE","神使":'神使は、神さまの使いとして大切にされてきた動物です。どの動物がどの神の使いかは、神社ごとの由緒や言い伝えによります。',
"天使":"@@ANG","悪魔":"@@DNOTE","妖怪":"@@YNOTE","神獣・霊獣":"@@BNOTE","世界の神話":"@@MNOTE"}
GT={"仏":"ご利益","神使":"ご利益","天使":"守護・ご加護","悪魔":"象徴するもの","妖怪":"伝わる力","神獣・霊獣":"伝わる力","世界の神話":"司るもの"}
SCC={"仏":("#0c0a08","#3a2c1c","#f8ecd8"),"神使":("#0a0c08","#2c3a1c","#f0f4d8"),"天使":("#0a0a14","#2a2a4a","#f0f0ff"),"悪魔":("#060406","#2a1a2a","#e8d0e8"),
"妖怪":("#060a0a","#1a2a2a","#e0ece8"),"神獣・霊獣":("#0c0a08","#3a2c1c","#f8ecd8"),"世界の神話":("#0c0a08","#3a2c1c","#f8ecd8")}
KC={"開運":"開|開運|運をひらく|#c99a00","願いごと":"願|願いごと|願いをかなえる|#c99a00","厄除け":"厄|厄除け|災いを遠ざける|#5a6a8a","学業":"学|学業|知恵と学び|#2f6fd6","縁結び":"縁|縁結び|よい出会い|#d6489a","健康":"健|健康|心と体|#3f9b3a","心の安らぎ":"安|心の安らぎ|おだやかに|#3f9b8a","商売繁盛":"商|商売繁盛|豊かさ|#c99a00","勝運":"勝|勝運|勝負に強く|#d23a1c","未来":"未|未来|これからを照らす|#4a6fb5"}
def card(q): return (KC[q] if q in KC else q).split('|')
def add(kind,id,no,name,yomi,ch,col,short,keys,tags,facts,hook,lead,secs,cards,rel,src,prompt,sym,x,gnote=None):
    o={"id":id,"name":name,"yomi":yomi,"kind":kind,"ch":ch,"col":col,"short":short,"keys":keys,"tags":tags,"facts":facts,"gtitle":GT[kind],"hook":hook,
       "cards":[card(q) for q in cards],"gnote":gnote or GN[kind],"lead":lead,"secs":secs,"rel":rel,"src":src,"prompt":PROMPT[kind]+prompt+ND}
    L.append(o);a,b,g=SCC[kind];SC[id]=f'kz("{id}","{a}","{b}","{g}","{ch}")';SYM[id]=sym;X[id]=x;NO[id]=no
