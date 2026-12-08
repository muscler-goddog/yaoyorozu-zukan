"""台帳の未登録候補 120件の登録（2026-12-08 ユーザー承認：全件登録）。
使い方: python3 -I scripts/add_candidates/write.py <リポジトリのルート>
（実行済み。再実行すると重複チェックで止まる）"""
import json,re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import L,SC,SYM,X,NO,R
import b1,b2,b3,b4,b5,b6
def rd(p): return open(f'{R}/{p}',encoding='utf-8').read()
def wr(p,s): open(f'{R}/{p}','w',encoding='utf-8',newline='\n').write(s)
def J(o): return re.sub(r'"@@([A-Z]+)"',r'\1',json.dumps(o,ensure_ascii=False))
s=rd('src/data/entries.js')
names=set(re.sub(r"（.+?）","",m).strip() for m in re.findall(r'"name": "([^"]*)"|name:"([^"]*)"',s) for m in m if m)
ids=set()
for o in L:
    assert o["name"] not in names and re.sub(r"（.+?）","",o["name"]).strip() not in names,o["name"]
    assert f'"id": "{o["id"]}"' not in s and f'id:"{o["id"]}"' not in s,o["id"]
    assert o["id"] not in ids; ids.add(o["id"])
assert len(set(NO.values()))==len(NO)
end='\n];'; assert s.rstrip().endswith('];'); k=s.rindex(end)
s=s[:k]+',\n'+',\n'.join(J(o) for o in L)+s[k:]
wr('src/data/entries.js',s)
s=rd('src/js/scenes.js'); a='\nconst SC={'; assert s.count(a)==1
for id in SC: assert re.search(r'[{,\n]'+id+r':\(\)=>',s) is None,id
s=s.replace(a,a+''.join(f'{id}:()=>{v},\n' for id,v in SC.items()),1); wr('src/js/scenes.js',s)
def merge(path,name,addd,sep,kv):
    s=rd(path); m=re.search(r'const '+name+r'=(\{")',s); i=m.start(1)
    d,end=json.JSONDecoder().raw_decode(s[i:]); assert not set(addd)&set(d),name
    if name=="NOMAP": assert not set(addd.values())&set(d.values())
    d.update(addd); s=s[:i]+json.dumps(d,ensure_ascii=False,separators=(sep,kv))+s[i+end:]; wr(path,s)
merge('src/data/entries-extra.js','SYM',SYM,', ',': ')
merge('src/data/entries-extra.js','X',X,', ',': ')
merge('src/data/numbers.js','NOMAP',NO,',',':')
print('added',len(L))
