import json,sys,re
p='/home/claude/amaterasu.html';s=open(p).read()
J=lambda x:json.dumps(x,ensure_ascii=False)
def rep(a,b):
    global s; assert s.count(a)==1,a[:70]; s=s.replace(a,b)
KC={"開運":["開","開運","運をひらく","#c99a00"],"願いごと":["願","願いごと","願いをかなえる","#c99a00"],"厄除け":["守","厄除け","災いを遠ざける","#5a6a8a"],"勝運":["勝","勝運","勝負に強く","#d23a1c"],"商売繁盛":["商","商売繁盛","豊かさ","#c99a00"],"学業":["学","学業","知恵と学び","#2f6fd6"],"縁結び":["縁","縁結び","よい出会い","#d6489a"],"健康":["健","健康","心と体","#3f9b3a"],"心の安らぎ":["安","心の安らぎ","おだやかに","#3f9b8a"],"未来":["未","未来","先を見通す","#8e3fa8"],"守り本尊":["尊","守り本尊","生まれ年の守り","#a8762a"]}
NOTE={"仏":'"仏さまのご利益は、各寺院や信仰の中で伝えられているものです。"',"神":"JNOTE","悪魔":"DNOTE","妖怪":"YNOTE","天使":'"天使の役割や性格は、聖書・外典・のちの伝承によって説明が異なります。"'}
GT={"仏":"ご利益","神":"ご利益","悪魔":"象徴するもの","妖怪":"伝わる力","天使":"守護・ご加護"}
STY={"仏":"Classical Japanese Buddhist painting with gold leaf and mineral pigments, solemn and respectful","神":"Japanese mythological painting in the style of Meiji-era nihonga with gold leaf, sacred and dignified","悪魔":"Dark romantic 19th-century grimoire engraving style, mysterious rather than gory, no seals or sigils","妖怪":"Edo-period yokai scroll painting style, eerie but not gory","天使":"Renaissance sacred painting style with luminous gold light"}
SRC={"仏":"仏典、各寺院の縁起。","神":"『古事記』（712年）、『日本書紀』（720年）、風土記、各神社の由緒。","悪魔":"『レメゲトン』ゴエティア、ヴァイヤー『悪魔の偽王国』、聖書と外典、各地の伝承。","妖怪":"鳥山石燕『画図百鬼夜行』ほか江戸時代の妖怪画、各地の民間伝承。","天使":"聖書、外典・偽典、ユダヤ教・キリスト教・イスラム教の伝承。"}
L=[];SC=[];ADD={};XX={};SY={}
def N(id,kind,cls,name,yomi,ch,col,short,keys,tags,facts,hook,lead,secs,rel,pr,g,x=None,sym=None,grp=None,sr=None,src=None,cards=None):
    cd=cards or [KC[k] for k in keys if k in KC][:3] or [["知","知る","伝承のふしぎ","#8e3fa8"]]
    o={"id":id,"name":name,"yomi":yomi,"kind":kind,"ch":ch,"col":col,"short":short,"keys":[k for k in keys if k in KC],"tags":tags,"facts":[["分類",cls]]+facts,"gtitle":GT[kind],"hook":hook,"cards":[list(c) for c in cd],"gnote":"@@G","lead":lead}
    js=J(o)[:-1].replace('"@@G"',NOTE[kind])
    R=([grp] if grp else [])+rel
    js+=',"secs":'+J([list(a) for a in secs])+',"rel":['+",".join('['+J(h)+','+(r if isinstance(r,str) else J(r))+']' for h,r in R)+']'
    js+=',"src":'+J(src or SRC[kind])+',"prompt":'+J(STY[kind]+", "+pr+", original design not based on any manga, anime, film or game, no text. --ar 3:4")+'}'
    L.append(js);SC.append(f'{id}:()=>kz("{id}","{g[0]}","{g[1]}","{g[2]}","{ch}"),')
    if grp and isinstance(grp[1],str): ADD.setdefault(grp[1],[]).append([name.split("（")[0],sr or short[:10],id])
    if x: XX[id]=[list(x[0]),list(x[1])]
    if sym: SY[id]=sym
for f in sys.argv[1:]: exec(open(f).read())
ids=re.findall(r'"id": "([a-z0-9_]+)"',"\n".join(L))
import re as _r
_ex=set();[_ex.update([m.group(1)]+_r.findall(r"（(.+?)）",m.group(1))) for m in _r.finditer(r'"?name"?:\s*"([^"]*)"',s)]
_ex={_r.sub(r"（.+?）","",x).strip() for x in _ex}|_ex
for js in L:
    nm=_r.search(r'"name": "([^"]*)"',js).group(1);cand=[_r.sub(r"（.+?）","",nm).strip()]+_r.findall(r"（(.+?)）",nm)
    al=_r.search(r'\["別名", "([^"]*)"\]',js)
    if al: cand+= [x.strip() for x in _r.split(r"[、／]",al.group(1)) if x.strip()]
    yo=_r.search(r'"yomi": "([^"]*)"',js).group(1);cand+=[x.strip().replace('とも','').strip() for x in yo.split('／')[1:]]
    hit=[c for c in cand if c in _ex]
    assert not hit,(nm,hit)
for i in ids: assert f'"id": "{i}"' not in s and f'id:"{i}"' not in s, i
rep('\n];\n;(()=>{const N=new Set(', ',\n'+",\n".join(L)+'\n];\n;(()=>{const N=new Set(')
rep('\nconst SC={','\nconst SC={'+"\n".join(SC)+"\n")
for c,items in ADD.items():
    i=s.index('const '+c+'=');j=s.index('];',i)
    s=s[:j]+("," if s[j-1]!="[" else "")+",".join(J(x) for x in items)+s[j:]
for name,add in (("SYM",SY),("X",XX)):
    m=re.search(r'const '+name+r'=(\{"[a-z])',s);i=m.start(1)
    d,end=json.JSONDecoder().raw_decode(s[i:]);d.update(add)
    s=s[:i]+json.dumps(d,ensure_ascii=False)+s[i+end:]
open(p,'w').write(s);print(len(L),{k:len(v) for k,v in ADD.items()})
