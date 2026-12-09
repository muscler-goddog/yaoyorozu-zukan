"""登録候補（天使・悪魔・世界の妖怪、2026-12-09）の登録。
使い方: python3 -I scripts/add_candidates6/write.py <リポジトリのルート>（再実行すると重複チェックで止まる）"""
import json,re,sys,os,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import L,SC,NO,R,dumps
import d1, d2
from lib import MISS
assert not MISS,MISS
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
# 逆向きのリンク：新しい項目が指している既存の項目の関連欄に、新しい項目を足す
REV={"父":"子","母":"子","親":"子","子":"親","娘":"親","子とされる":"親とされる","妻":"夫","夫":"妻","兄弟":"兄弟","姉妹":"姉妹","きょうだい":"きょうだい","相棒の狼":"相棒の狼","相棒の山羊":"相棒の山羊"}
def kindnote(o):
    f=dict(o['facts']).get('分類','')
    if '人神' in f: return '人神'
    if '祖師' in f: return '祖師・高僧'
    if '神仏習合' in f: return '神仏習合の神'
    inner=re.findall(r'（(.*?)）',f)
    if f.startswith('神'): return '日本の神'
    return inner[0].split('・')[0] if inner else o['kind']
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
            rn=REV.get(note) or ("本地仏とされる王" if note=="本地仏" else kindnote(o))
            item=[re.sub(r'（.*?）','',o['name']) if o['kind']!='数字' else o['name'],rn,o['id']]
            gg=[x for x in gs if x[0] in GEN]
            if gg: gg[0][1].append(item)
            else: t['rel'].append(["ゆかりの存在",[item]])
            added+=1
for id,o in ch.items(): wr(f'src/data/entries/{id}.json',dumps(o))
print('added',len(L),'backlinks',added,'touched',len(ch))
# 妖怪の一覧（shared.json）に新しい項目を足し、「世界の妖怪」の一覧 RSEKAI をつくる
GRP={"RCYO":"中国妖怪","RFAI":"西洋の妖精","RSEIREI":"西洋の精霊","RURBAN":"UMA","RSEKAI":"世界の妖怪"}
add={k:[[re.sub(r'（.*?）','',o['name']),o['sym'],o['id']] for o in L if o['kind']=='妖怪' and v in o['tags']] for k,v in GRP.items()}
lines=rd('src/data/shared.json').split('\n'); out=[]
for ln in lines:
    m=re.match(r'^"(R[A-Z]+)": (.*?)(,?)$',ln)
    if m and m.group(1) in add and m.group(1)!="RSEKAI":
        v=json.loads(m.group(2))+add[m.group(1)]
        ln=f'"{m.group(1)}": {json.dumps(v,ensure_ascii=False,separators=(",",":"))}{m.group(3)}'
        if m.group(1)=="RSEIREI":
            assert m.group(3); out.append(ln); ln=f'"RSEKAI": {json.dumps(add["RSEKAI"],ensure_ascii=False,separators=(",",":"))},'
    out.append(ln)
wr('src/data/shared.json','\n'.join(out)); json.loads(rd('src/data/shared.json'))
print({k:len(v) for k,v in add.items()})
