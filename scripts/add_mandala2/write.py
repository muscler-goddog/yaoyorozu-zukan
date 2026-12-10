"""曼荼羅17件と、曼荼羅に描かれる未登録の存在4件の登録（2026-12-10 ユーザー依頼）。
星曼荼羅は登録済み（hoshimandara）のため対象外。
使い方: python3 -I scripts/add_mandala2/write.py <リポジトリのルート>（再実行すると重複チェックで止まる）"""
import json,re,sys,os,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import L,SC,NO,R,dumps
import d
def rd(p): return open(f'{R}/{p}',encoding='utf-8').read()
def wr(p,s): open(f'{R}/{p}','w',encoding='utf-8',newline='\n').write(s)
EE=[json.load(open(f,encoding='utf-8')) for f in glob.glob(f'{R}/src/data/entries/*.json')]
ids={e['id'] for e in EE};names={re.sub(r'（.*?）','',e['name']) for e in EE}|{e['name'] for e in EE};nos={e['no'] for e in EE}
seen=set()
for o in L:
    assert o['id'] not in ids and o['id'] not in seen,o['id']; seen.add(o['id'])
    assert o['name'] not in names and re.sub(r'（.*?）','',o['name']) not in names,o['name']; assert o['no'] not in nos,o['no']
assert len(set(NO.values()))==len(NO)
allids=ids|seen; bad=[]
for o in L:
    for g in o['rel']:
        if isinstance(g[1],list):
            for it in g[1]:
                if it[2] not in allids: bad.append((o['id'],it))
assert not bad,bad
for o in L: wr(f"src/data/entries/{o['id']}.json",dumps(o))
s=rd('src/js/scenes.js'); i=s.index('\nconst SC={'); j=s.index('\n};',i)
for id in SC: assert re.search(r'[{,\n]'+id+r':\(\)=>',s) is None,id
s=s[:j]+',\n'+',\n'.join(f'{id}:()=>{v}' for id,v in SC.items())+s[j:]; wr('src/js/scenes.js',s)
# 逆向きのリンク：曼荼羅からのリンクは相手の「ゆかりの曼荼羅」へ、存在からのリンクは「ゆかりの存在」へ足す
ch={}
def load(id):
    if id not in ch: ch[id]=json.loads(rd(f'src/data/entries/{id}.json'))
    return ch[id]
REV={"父":"子","子":"父","祖母":"孫"}
newids={o['id'] for o in L}; added=0
for o in L:
    mand='曼荼羅' in o['tags']
    grp='ゆかりの曼荼羅' if mand else 'ゆかりの存在'
    for g in o['rel']:
        if not isinstance(g[1],list): continue
        for nm,note,to in g[1]:
            if to in newids: continue
            t=load(to); gs=[x for x in t['rel'] if isinstance(x[1],list)]
            if any(len(it)>2 and it[2]==o['id'] for x in gs for it in x[1]): continue
            rn=next((v for k,v in REV.items() if note.startswith(k)),None) or (o['tags'][1] if mand else o['facts'][0][1].replace('仏（','').replace('神（','').rstrip('）'))
            item=[re.sub(r'（.*?）','',o['name']),rn,o['id']]
            tg=[x for x in gs if x[0]==grp]
            if tg: tg[0][1].append(item)
            else: t['rel'].append([grp,[item]])
            added+=1
# 既存の項目は "rel" の行だけを書きかえる（ほかの行の書式は変えない）
for id,o in ch.items():
    t=rd(f'src/data/entries/{id}.json'); new='"rel": '+re.sub(r'"@@([A-Z0-9]+)"',r'{"$ref":"\1"}',json.dumps(o['rel'],ensure_ascii=False,separators=(',',':')))
    ls=t.split('\n'); k=[n for n,l in enumerate(ls) if l.startswith('"rel": ')]; assert len(k)==1,id
    assert json.loads('{'+ls[k[0]].rstrip(',')+'}')['rel']!=o['rel']
    ls[k[0]]=new+(',' if ls[k[0]].endswith(',') else ''); wr(f'src/data/entries/{id}.json','\n'.join(ls))
print('added',len(L),'backlinks',added,'touched',len(ch))
