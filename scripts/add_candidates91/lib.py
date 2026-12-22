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
"縁起":("縁起物","言われていること","@@ENGNOTE","Sacred fantasy painting in Japanese nihonga and watercolor style, ",("#0c0a08","#3a2c1c","#f8ecd8")),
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

# ===== 2026-12-10 の候補（1210.txt）用 =====
_nm={}
for _f in glob.glob(R+'/src/data/entries/*.json'):
    _d=json.load(open(_f,encoding='utf-8'));_nm.setdefault(_d['name'],_d['id']);_nm.setdefault(re.sub(r'（.*?）','',_d['name']),_d['id'])
MISS=[]
def rl(*items):
    """(名前,説明) → [名前,説明,id]。今回足す項目や名前が一致しないものは「名前|id」と書く"""
    out=[]
    for nm,note in items:
        if '|' in nm: nm,i=nm.split('|')
        else:
            i=_nm.get(nm)
            if not i: MISS.append(nm);continue
        out.append([re.sub(r'（.*?）','',nm),note,i])
    return out
# 神話ごとの タグ・分類・番号の始まり
MY={
"ギリシャ":(["世界の神話","ギリシャ神話"],"ギリシャ神話の神","G05810"),
"ローマ":(["世界の神話","ローマ神話"],"ローマ神話の神","G46010"),
"北欧":(["世界の神話","北欧神話"],"北欧神話の神・存在","G10620"),
"ケルト":(["世界の神話","ケルト神話"],"ケルト神話の神","G35310"),
"エジプト":(["世界の神話","エジプト神話"],"エジプト神話の神","G15570"),
"メソポタミア":(["世界の神話","メソポタミア神話"],"メソポタミア神話の神","G25210"),
"中国":(["世界の神話","中国神話"],"中国の神・仙人","G30510"),
"アステカ":(["世界の神話","中南米・太平洋","アステカ"],"アステカ（メソアメリカ）の神","G70410"),
"マヤ":(["世界の神話","中南米・太平洋","マヤ"],"マヤ（メソアメリカ）の神","G70510"),
"アンデス":(["世界の神話","中南米・太平洋","インカ"],"アンデスの神","G70610"),
"北米":(["世界の神話","北米先住民"],"北米先住民の伝承の存在","G70310"),
"アフリカ":(["世界の神話","アフリカ神話"],"アフリカの神話・伝承の神","G75210"),
"アボリジニ":(["アボリジニ神話"],"アボリジニの伝承の存在","G65080"),
"ハワイ":(["世界の神話","中南米・太平洋","ハワイ","ポリネシア"],"ポリネシアの神","G65210"),
"マオリ":(["世界の神話","中南米・太平洋","マオリ","ポリネシア"],"ポリネシアの神","G65310"),
"ポリネシア":(["世界の神話","中南米・太平洋","ポリネシア"],"ポリネシアの神","G65410"),
"メラネシア":(["世界の神話","中南米・太平洋","メラネシア"],"メラネシアの神話・伝承の存在","G65510"),
"アラビア":(["世界の神話","アラビア神話"],"古代アラビアの神","G40310"),
"ペルシャ":(["世界の神話","ペルシャ神話"],"ペルシャ（ゾロアスター教）の神","G40110"),
"中央アジア":(["世界の神話","中央アジア・シベリア神話"],"中央アジア・シベリアの神","G51010"),
"エトルリア":(["世界の神話","エトルリア神話"],"エトルリアの神","G45710"),
"スラヴ":(["世界の神話","スラヴ神話"],"スラヴ神話の神","G45410"),
"フィンランド":(["世界の神話","フィンランド神話"],"フィンランド神話の神・存在","G45510"),
"バルト":(["世界の神話","バルト神話"],"バルト神話の神","G45610"),
"アイヌ":(["世界の神話","アイヌ神話"],"アイヌの神（カムイ）","G55110"),
"東南アジア":(["世界の神話","東南アジア神話"],"東南アジアの神話・伝承の神","G60110"),
}
def W(my,id,name,lat,ch,col,short,sho,keys,facts,lead,rel,src,prompt,sym,li,dk=[],tags=[],bunrui=None,c1=None,secs=None):
    t,b,no=MY[my]
    E("世界の神話",id,no,name,lat,ch,col,short,sho,keys,t+tags,[["分類",bunrui or b]]+facts,lead,rel,src,prompt,sym,li,dk,c1=c1,secs=secs)
def IN(id,name,lat,ch,col,short,sho,keys,facts,lead,rel,src,prompt,sym,li,dk=[],tags=[],bunrui="神（ヒンドゥー教）",c1=None):
    E("インド",id,"G20910",name,lat,ch,col,short,sho,keys,["ヒンドゥー教","インド神話"]+tags,[["分類",bunrui]]+facts,lead,rel,src,prompt,sym,li,dk,c1=c1)
def J(id,no,name,yomi,ch,col,short,sho,keys,tags,facts,lead,rel,src,prompt,sym,li,dk=[],bunrui="神（神道）",c1=None):
    E("神",id,no,name,yomi,ch,col,short,sho,keys,tags,[["分類",bunrui]]+facts,lead,rel,src,prompt,sym,li,dk,c1=c1)
def BU(id,no,name,yomi,ch,col,short,sho,keys,tags,bunrui,facts,lead,rel,src,prompt,sym,li,dk=[],c1=None):
    E("仏",id,no,name,yomi,ch,col,short,sho,keys,tags,[["分類",bunrui]]+facts,lead,rel,src,prompt,sym,li,dk,c1=c1)
YCAT={"日本":(["妖怪"],"妖怪","Y01960"),
      "欧州":(["西洋の妖精"],"西洋の妖精・怪物","Y10260"),
      "精霊":(["精霊","西洋の精霊"],"妖怪（精霊）","Y20260"),
      "都市":(["都市伝説","UMA"],"妖怪（都市伝説）","Y15160"),
      "世界":(["世界の妖怪"],None,"Y25200")}
def Y(cat,id,name,yomi,ch,col,short,sho,keys,tags,region,facts,lead,rel,src,prompt,sym,li,dk,bunrui=None,c1=None):
    t,b,no=YCAT[cat]
    E("妖怪",id,no,name,yomi,ch,col,short,sho,keys,t+tags,[["分類",bunrui or b or f"妖怪（{tags[0]}の伝承）"],["伝わる地域",region]]+facts,lead,rel,src,prompt,sym,li,dk,c1=c1)
def BE(id,name,lat,ch,col,short,sho,keys,tags,bunrui,facts,lead,rel,src,prompt,sym,li,dk=[],no="M00900",c1=None):
    E("神獣",id,no,name,lat,ch,col,short,sho,keys,tags,[["分類",bunrui]]+facts,lead,rel,src,prompt,sym,li,dk,c1=c1)
def D(id,no,name,lat,ch,col,short,sho,tags,facts,lead,rel,src,prompt,sym,li,dk,bunrui="悪魔"):
    E("悪魔",id,no,name,lat,ch,col,short,sho,[],tags,[["分類",bunrui]]+facts,lead,rel,src,prompt,sym,li,dk)
def EN(id,name,yomi,ch,col,short,sho,keys,facts,lead,rel,src,prompt,sym,li,c1=None):
    E("縁起",id,"E00200",name,yomi,ch,col,short,sho,keys,["日本の縁起物"],[["分類","縁起物（日本）"]]+facts,lead,rel,src,prompt,sym,li,[],c1=c1)
