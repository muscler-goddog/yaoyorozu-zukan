import json,re,sys
R=sys.argv[1]
L=[];SC={};NO={}
PROMPT={"仏":"Classical Japanese Buddhist painting with gold leaf and mineral pigments, solemn and respectful, ",
"天使":"Renaissance oil painting with luminous light, ",
"悪魔":"Dark romantic 19th-century grimoire engraving style, mysterious rather than gory, no seals or sigils, ",
"神獣・霊獣":"traditional East Asian ink and mineral pigment painting style, ",
"世界の神話":"Classical mythological painting with gold accents, dignified and luminous, ",
"星座":"Elegant celestial illustration in the style of an antique star atlas with gold lines on deep blue, ",
"惑星":"Astronomical illustration in the style of an antique star atlas with gold lines on deep blue, ",
"宇宙的存在":"Ethereal cosmic digital painting, deep space, soft glow, mysterious rather than scary, ",
"花":"Delicate botanical watercolor painting with soft light, "}
ND=", original design not based on any manga, anime, film or game, no text. --ar 3:4"
STAR="星の名前や神話は、地域や時代によってさまざまに語られてきました。"
GN={"仏":"@@HNOTE","天使":"@@ANG","悪魔":"@@DNOTE","神獣・霊獣":"@@BNOTE","世界の神話":"@@MNOTE","星座":STAR,"惑星":STAR,"宇宙的存在":"@@COSNOTE",
"花":"花の意味や花言葉は、神話・宗教・民間の言い伝えや、のちの時代に広まった解釈によるもので、地域や資料によって異なります。"}
GT={"仏":"ご利益","天使":"守護・ご加護","悪魔":"象徴するもの","神獣・霊獣":"伝わる力","世界の神話":"司るもの","星座":"象徴するもの","惑星":"象徴するもの","宇宙的存在":"スピリチュアルで言われていること","花":"花の意味"}
SCC={"世界の神話":("#0c0a08","#3a2c1c","#f8ecd8"),"神獣・霊獣":("#0c0a08","#3a2c1c","#f8ecd8"),"宇宙的存在":("#020a0e","#1f3a44","#d8f0ff"),"花":("#0c0a08","#3a2028","#fbe8ee")}
KC={"開運":"開|開運|運をひらく|#c99a00","願いごと":"願|願いごと|願いをかなえる|#c99a00","厄除け":"厄|厄除け|災いを遠ざける|#5a6a8a","学業":"学|学業|知恵と学び|#2f6fd6","縁結び":"縁|縁結び|よい出会い|#d6489a","健康":"健|健康|心と体|#3f9b3a","心の安らぎ":"安|心の安らぎ|おだやかに|#3f9b8a","商売繁盛":"商|商売繁盛|豊かさ|#c99a00","勝運":"勝|勝運|勝負に強く|#d23a1c","未来":"未|未来|これからを照らす|#4a6fb5"}
def card(q): return (KC[q] if q in KC else q).split('|')
_used=set(re.findall(r'"no": "([A-Z]\d{5})"',''.join(open(f,encoding='utf-8').read() for f in __import__('glob').glob(R+'/src/data/entries/*.json'))))
def nxt(p,start):
    n=start
    while f"{p}{n:05d}" in _used or f"{p}{n:05d}" in NO.values(): n+=10
    return f"{p}{n:05d}"
def add(kind,id,no,name,yomi,ch,col,short,keys,tags,facts,hook,lead,secs,cards,rel,src,prompt,sym,x,gnote=None):
    if len(no)<6: no=nxt(no[0],int(no[1:]))
    o={"no":no,"id":id,"name":name,"yomi":yomi,"kind":kind,"ch":ch,"col":col,"short":short,"keys":keys,"tags":tags,"facts":facts,"gtitle":GT[kind],"hook":hook,
       "cards":[card(q) for q in dict.fromkeys(cards)],"gnote":gnote or GN[kind],"lead":lead,"secs":secs,"rel":rel,"src":src,"prompt":PROMPT[kind]+prompt+ND,"energy":x,"sym":sym}
    L.append(o);NO[id]=no
    if kind in ("星座","惑星"): SC[id]=f'zd("{id}","{ch}")'
    else: a,b,g=SCC[kind];SC[id]=f'kz("{id}","{a}","{b}","{g}","{ch}")'
def dumps(o):
    def v(x): return re.sub(r'"@@([A-Z0-9]+)"',r'{"$ref":"\1"}',json.dumps(x,ensure_ascii=False,separators=(',',':')))
    return '{\n'+',\n'.join(f'{json.dumps(k,ensure_ascii=False)}: {v(x)}' for k,x in o.items())+'\n}\n'
