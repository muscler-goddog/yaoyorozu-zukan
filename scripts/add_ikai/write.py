"""異界・他界（8分類）の登録（2026-12-15）。
使い方: python3 -I scripts/add_candidates11/write.py <リポジトリのルート>（再実行すると重複チェックで止まる）"""
import json,re,sys,os,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ikailib import L,SC,NO,R,dumps
import d1,d2,d3,d4
from ikailib import MISS
assert not MISS,MISS
def rd(p): return open(f'{R}/{p}',encoding='utf-8').read()
def wr(p,s): open(f'{R}/{p}','w',encoding='utf-8',newline='\n').write(s)
EE=[json.load(open(f,encoding='utf-8')) for f in glob.glob(f'{R}/src/data/entries/*.json')]
ids={e['id'] for e in EE};names={re.sub(r'（.*?）','',e['name']) for e in EE}|{e['name'] for e in EE};nos={e['no'] for e in EE}
seen=set()
for o in L:
    assert o['id'] not in ids and o['id'] not in seen,o['id']; seen.add(o['id'])
    assert o['name'] not in names,o['name']; assert o['no'] not in nos,o['no']
    if re.sub(r'（.*?）','',o['name']) in names: print('同じ呼び名の既存項目あり（区別を確認）:',o['name'])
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
# 逆向きのリンク：新しい項目が指している既存の項目の関連欄に、新しい項目を足す
GEN=("ゆかりの存在","ゆかりの神","ゆかりの仏","ゆかりの神々","ゆかりの神仏")
ch={}
def load(id):
    if id not in ch: ch[id]=json.loads(rd(f'src/data/entries/{id}.json'))
    return ch[id]
newids={o['id'] for o in L}; added=0
for o in L:
    for g in o['rel']:
        if not isinstance(g[1],list): continue
        for nm,note,to in g[1]:
            if to in newids: continue
            t=load(to); gs=[x for x in t['rel'] if isinstance(x[1],list)]
            if any(len(it)>2 and it[2]==o['id'] for x in gs for it in x[1]): continue
            item=[re.sub(r'（.*?）','',o['name']),o['kind'],o['id']]
            gg=[x for x in gs if x[0] in GEN]
            if gg: gg[0][1].append(item)
            else: t['rel'].append(["ゆかりの存在",[item]])
            added+=1
def v(x): return re.sub(r'"@@([A-Z0-9]+)"',r'{"$ref":"\\1"}',json.dumps(x,ensure_ascii=False,separators=(',',':')))
for id,o in ch.items():
    p=f'src/data/entries/{id}.json'; lines=rd(p).split('\n')
    i=[n for n,l in enumerate(lines) if l.startswith('"rel": ')]; assert len(i)==1,id; i=i[0]
    lines[i]='"rel": '+v(o['rel'])+(',' if lines[i].endswith(',') else '')
    wr(p,'\n'.join(lines))
print('added',len(L),'backlinks',added,'touched',len(ch))
# 注記
s=rd('src/data/shared.json')
if '"IKNOTE"' not in s:
    s=s.rstrip()
    assert s.endswith('}')
    s=s[:-1].rstrip()+',\n"IKNOTE": "異界・他界の姿は、神話・宗教・民間伝承の中で語られてきたもので、実在を示すものではありません。文化・宗派・資料によって説明が異なります。"\n}\n'
    wr('src/data/shared.json',s); json.loads(s)
# 既存項目の別名
ALIAS=[("treeoflife","別名","セフィロトの樹、セフィロト（カバラの十のセフィラ）")]
for id,k,val in ALIAS:
    p=f'src/data/entries/{id}.json'; lines=rd(p).split('\n')
    i=[n for n,l in enumerate(lines) if l.startswith('"facts": ')]; assert len(i)==1,id; i=i[0]
    f=json.loads(lines[i][9:].rstrip(','))
    rows=[r for r in f if r[0]==k]
    if rows:
        if val in rows[0][1]: continue
        rows[0][1]+='、'+val
    else: f.insert(1,[k,val])
    lines[i]='"facts": '+json.dumps(f,ensure_ascii=False,separators=(',',':'))+(',' if lines[i].endswith(',') else '')
    wr(p,'\n'.join(lines))
print('aliases',len(ALIAS))
