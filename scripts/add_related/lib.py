import json,re,sys,glob
R=sys.argv[1]
L=[];SC={};NO={}
PROMPT={"神":"Japanese mythological painting in the style of Meiji-era nihonga with gold leaf, sacred and dignified, ",
"仏":"Classical Japanese Buddhist painting with gold leaf and mineral pigments, solemn and respectful, ",
"世界の神話":"Classical mythological painting with gold accents, dignified and luminous, ",
"インド":"Traditional Indian devotional painting in the style of Raja Ravi Varma, rich colors and gold, reverent, ",
"数字":"Symbolic decorative illustration, "}
ND=", original design not based on any manga, anime, film or game, no text. --ar 3:4"
GN={"神":"@@JNOTE","仏":"@@HNOTE","世界の神話":"@@MNOTE","インド":"@@HNOTE","数字":"@@NNOTE"}
GT={"神":"ご利益","仏":"ご利益","世界の神話":"司るもの","インド":"ご利益","数字":"意味と縁起"}
SCC={"神":("#0c0a08","#3a2c1c","#f8ecd8"),"仏":("#0c0a06","#3a2a18","#f8ecd0"),"世界の神話":("#0c0a08","#3a2c1c","#f8ecd8"),"インド":("#040e08","#1a4a2a","#c8f0d8"),"数字":("#05050a","#2a2a3a","#e8e0c8")}
KC={"開運":"開|開運|運をひらく|#c99a00","願いごと":"願|願いごと|願いをかなえる|#c99a00","厄除け":"厄|厄除け|災いを遠ざける|#5a6a8a","学業":"学|学業|知恵と学び|#2f6fd6","縁結び":"縁|縁結び|よい出会い|#d6489a","健康":"健|健康|心と体|#3f9b3a","心の安らぎ":"安|心の安らぎ|おだやかに|#3f9b8a","商売繁盛":"商|商売繁盛|豊かさ|#c99a00","勝運":"勝|勝運|勝負に強く|#d23a1c","未来":"未|未来|これからを照らす|#4a6fb5"}
LIGHT={'守護','知恵','勇気','安らぎ','変化・再生','愛・ご縁','豊かさ','直感','遊び心','癒やし','浄化','幸運'}
DARK={'恐れ','迷い','怒り','悲しみ','欲','執着','孤独','おごり','うそ','怠け','嫉妬','試練'}
def card(q): return (KC[q] if q in KC else q).split('|')
def add(style,id,no,name,yomi,ch,col,short,keys,tags,facts,hook,lead,secs,cards,rel,src,prompt,sym,light,dark):
    kind="神" if style=="インド" else style
    assert set(light)<=LIGHT and set(dark)<=DARK,(id,light,dark)
    o={"no":no,"id":id,"name":name,"yomi":yomi,"kind":kind,"ch":ch,"col":col,"short":short,"keys":keys,"tags":tags,"facts":facts,"gtitle":GT[style],"hook":hook,
       "cards":[card(q) for q in dict.fromkeys(cards)],"gnote":GN[style],"lead":lead,"secs":secs,"rel":rel,"src":src,"prompt":PROMPT[style]+prompt+ND,"energy":[light,dark],"sym":sym}
    L.append(o);NO[id]=no;a,b,g=SCC[style];SC[id]=f'kz("{id}","{a}","{b}","{g}","{ch}")'
def dumps(o):
    def v(x): return re.sub(r'"@@([A-Z0-9]+)"',r'{"$ref":"\1"}',json.dumps(x,ensure_ascii=False,separators=(',',':')))
    return '{\n'+',\n'.join(f'{json.dumps(k,ensure_ascii=False)}: {v(x)}' for k,x in o.items())+'\n}\n'
