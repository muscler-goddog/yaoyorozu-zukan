"""調査台帳の未登録候補の残り（星座76・衛星と準惑星51・ほか6件）の登録と、ター・アロアの別名追加（2026-12-08）。
使い方: python3 -I scripts/add_candidates2/write.py <リポジトリのルート>（再実行すると重複チェックで止まる）"""
import json,re,sys,os,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import L,SC,NO,R,dumps
import b7,c1,c2,m1
def rd(p): return open(f'{R}/{p}',encoding='utf-8').read()
def wr(p,s): open(f'{R}/{p}','w',encoding='utf-8',newline='\n').write(s)
def ed(p,a,b):
    s=rd(p); assert s.count(a)==1,(p,a); wr(p,s.replace(a,b))
E=[json.load(open(f,encoding='utf-8')) for f in glob.glob(f'{R}/src/data/entries/*.json')]
ids={e['id'] for e in E};names={e['name'] for e in E};nos={e['no'] for e in E}
seen=set()
for o in L:
    assert o['id'] not in ids and o['id'] not in seen,o['id']; seen.add(o['id'])
    assert o['name'] not in names,o['name']; assert o['no'] not in nos,o['no']
assert len(set(NO.values()))==len(NO)
for o in L: wr(f"src/data/entries/{o['id']}.json",dumps(o))
s=rd('src/js/scenes.js'); i=s.index('\nconst SC={'); j=s.index('\n};',i)
for id in SC: assert re.search(r'[{,\n]'+id+r':\(\)=>',s) is None,id
s=s[:j]+',\n'+',\n'.join(f'{id}:()=>{v}' for id,v in SC.items())+s[j:]; wr('src/js/scenes.js',s)
# 既存のタンガロアに、タヒチでの名前ター・アロアを別名として追加
ed('src/data/entries/tangaroa.json','["ハワイでは","カナロア"],','["ハワイでは","カナロア"],["タヒチでは","ター・アロア（タアロア）"],')
# 星座の一覧に「88星座」の小分類、詳細に学名・見ごろ・主な星
ed('src/js/top.js','["水",e=>e.tags.includes("水のサイン")]]]','["水",e=>e.tags.includes("水のサイン")],["88星座",e=>e.tags.includes("88星座")]]]')
ed('src/js/entry.js','add("守護星（占星術）",pick(/^守護星（占星術）$/,1))}','add("守護星（占星術）",pick(/^守護星（占星術）$/,1));add("学名",pick(/^学名$/,1));add("見ごろ",pick(/^見ごろ$/,1));add("主な星",pick(/^主な星$/,1))}')
ed('src/js/entry.js','"牡羊座から魚座まで十二星座。<br>星座の神話と、占星術での意味。"','"十二星座と、そのほかの88星座。<br>星座の神話と、占星術での意味。"')
print('added',len(L))
