import json,re,sys,glob
R=sys.argv[1]
L=[];SC={};NO={}
ND=", original design not based on any manga, anime, film or game, no text. --ar 3:4"
ST={ # kind, gtitle, gnote, prompt prefix, scene colors
"神":("神","ご利益","@@JNOTE","Japanese mythological painting in the style of Meiji-era nihonga with gold leaf, sacred and dignified, ",("#0c0a08","#3a2c1c","#f8ecd8")),
"仏":("仏","ご利益","仏さまのご利益は、各寺院や信仰の中で伝えられているものです。","Classical Japanese Buddhist painting with gold leaf and mineral pigments, solemn and respectful, ",("#0c0a06","#3a2a18","#f8ecd0")),
"インド":("神","ご利益","@@HNOTE","Traditional Indian devotional painting in the style of Raja Ravi Varma, rich colors and gold, reverent, ",("#040e08","#1a4a2a","#c8f0d8")),
"世界の神話":("世界の神話","司るもの","@@MNOTE","Classical mythological painting with gold accents, dignified and luminous, ",("#0c0a08","#3a2c1c","#f8ecd8")),
"神獣":("神獣・霊獣","伝わる力","@@BNOTE","traditional mythological bestiary painting with ink and mineral pigments, ",("#0c0a08","#3a2c1c","#f8ecd8")),
"神使":("神使","ご利益","神使は、神さまの使いとして大切にされてきた動物です。どの動物がどの神の使いかは、神社や神話ごとの言い伝えによります。","sacred messenger animal, gold leaf mythological painting, ",("#0a0c08","#2c3a1c","#f0f4d8")),
"悪魔":("悪魔","象徴するもの","@@DNOTE","Dark romantic 19th-century grimoire engraving style, mysterious rather than gory, no seals or sigils, ",("#060406","#2a1a2a","#e8d0e8")),
"妖怪":("妖怪","伝わる力","@@YNOTE","Victorian storybook illustration style, eerie but not gory, ",("#060a0a","#1a2a2a","#e0ece8")),
"神具":("神具・法具","こめられた意味","@@HGNOTE","Sacred fantasy painting in Japanese nihonga and watercolor style, gold leaf accents, soft light, ",("#0c0a08","#3a2c1c","#f8ecd8")),
"数字":("数字","意味と縁起","@@NNOTE","Symbolic decorative illustration, ",("#05050a","#2a2a3a","#e8e0c8")),
"石":("パワーストーン","言われている意味","@@SNOTE","Elegant gemstone still life photography style, soft studio light, dark velvet background, ",("#0a0a0e","#2a2a3a","#f0f0ff")),
"天使":("天使","守護・ご加護","@@ANG","Renaissance oil painting with luminous light, reverent and serene, ",("#0a0c14","#2a3450","#eef2ff")),
"花":("花","花の意味","花の意味や花言葉は、神話・宗教・民間の言い伝えや、のちの時代に広まった解釈によるもので、地域や資料によって異なります。","Delicate botanical watercolor painting with soft light, ",("#0c0a08","#3a2028","#fbe8ee")),
}
KC={"開運":"開|開運|運をひらく|#c99a00","願いごと":"願|願いごと|願いをかなえる|#c99a00","厄除け":"厄|厄除け|災いを遠ざける|#5a6a8a","学業":"学|学業|知恵と学び|#2f6fd6","縁結び":"縁|縁結び|よい出会い|#d6489a","健康":"健|健康|心と体|#3f9b3a","心の安らぎ":"安|心の安らぎ|おだやかに|#3f9b8a","商売繁盛":"商|商売繁盛|豊かさ|#c99a00","勝運":"勝|勝運|勝負に強く|#d23a1c","未来":"未|未来|これからを照らす|#4a6fb5"}
LIGHT={'守護','知恵','勇気','安らぎ','変化・再生','愛・ご縁','豊かさ','直感','遊び心','癒やし','浄化','幸運'}
DARK={'恐れ','迷い','怒り','悲しみ','欲','執着','孤独','おごり','うそ','怠け','嫉妬','試練'}
_used=set(json.load(open(f,encoding='utf-8'))['no'] for f in glob.glob(R+'/src/data/entries/*.json'))
_ids=set(f.split('/')[-1][:-5] for f in glob.glob(R+'/src/data/entries/*.json'))
def nxt(no,step=10):
    p,n=no[0],int(no[1:])
    while f"{p}{n:05d}" in _used or f"{p}{n:05d}" in NO.values(): n+=step
    return f"{p}{n:05d}"
def card(q): return (KC[q] if q in KC else q).split('|')
def E(style,id,no,name,yomi,ch,col,short,shocho,keys,tags,facts,lead,rel,src,prompt,sym,light,dark,c1=None,secs=None,ref=None,hook=None,relh="ゆかりの存在"):
    kind,gt,gn,pp,(a,b,g)=ST[style]
    assert set(light)<=LIGHT and set(dark)<=DARK,(id,light,dark)
    assert set(keys)<=set(KC),(id,keys)
    no=nxt(no)
    base=re.sub(r'（.*?）','',name)
    rr=([[ref[0],"@@"+ref[1]]] if ref else [])+([[relh,rel]] if rel else [])
    o={"no":no,"id":id,"name":name,"yomi":yomi,"kind":kind,"ch":ch,"col":col,"short":short,"shocho":shocho,"keys":keys,"tags":tags,"facts":facts,"gtitle":gt,
       "hook":hook or f"<strong>{base}</strong>は、{short}","cards":[card(q) for q in dict.fromkeys(([c1] if c1 else [])+keys)],"gnote":gn,"lead":lead,"secs":secs or [],
       "rel":rr,"src":src,"prompt":pp+prompt+ND,"energy":[light,dark],"sym":sym}
    L.append(o);NO[id]=no;SC[id]=f'kz("{id}","{a}","{b}","{g}","{ch}")'
def dumps(o):
    def v(x): return re.sub(r'"@@([A-Z0-9]+)"',r'{"$ref":"\1"}',json.dumps(x,ensure_ascii=False,separators=(',',':')))
    return '{\n'+',\n'.join(f'{json.dumps(k,ensure_ascii=False)}: {v(x)}' for k,x in o.items())+'\n}\n'

_nm={}
for _f in glob.glob(R+'/src/data/entries/*.json'):
    _d=json.load(open(_f,encoding='utf-8'));_nm.setdefault(_d['name'],_d['id']);_nm.setdefault(re.sub(r'（.*?）','',_d['name']),_d['id'])
MISS=[]
def rl(*items):
    """[(名前,説明)] → [[名前,説明,id]]。新しく足す項目は id を直接書く（名前|id）"""
    out=[]
    for nm,note in items:
        if '|' in nm: nm,i=nm.split('|')
        else:
            i=_nm.get(nm)
            if not i: MISS.append(nm);continue
        out.append([re.sub(r'（.*?）','',nm),note,i])
    return out
