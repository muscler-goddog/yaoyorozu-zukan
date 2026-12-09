"""既存データの別名追記と誤分類の修正（2026-12-09 ユーザー指摘分）。
使い方: python3 -I scripts/add_candidates5/fix.py <リポジトリのルート>"""
import json,sys,os,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import dumps
R=sys.argv[1]
def ld(i): return json.load(open(f'{R}/src/data/entries/{i}.json',encoding='utf-8'))
def sv(o): open(f'{R}/src/data/entries/{o["id"]}.json','w',encoding='utf-8',newline='\n').write(dumps(o))
def addfact(i,k,v,pos=1):
    o=ld(i); assert not any(f[0]==k for f in o['facts']),(i,k); o['facts'].insert(pos,[k,v]); sv(o)
def appendfact(i,k,add):
    o=ld(i); f=[f for f in o['facts'] if f[0]==k][0]; assert add not in f[1]; f[1]+=add; sv(o)
# 候補のうち既存と同じ存在だったもの：別名を既存項目に追記
addfact("kichijoten","別名","功徳天、吉祥功徳天")
addfact("myoken","別名","北辰妙見菩薩、妙見さん")
addfact("konpira","別名","金毘羅大権現")
addfact("kongoin","別名","転法輪菩薩（『理趣経』では纔発心転法輪菩薩）")
addfact("daizuiku","別名","大随求明王")
addfact("zennyoryuo","別名","清瀧権現（醍醐寺・神護寺の鎮守としての名）")
addfact("futodama","別名","大麻比古大神（阿波国一宮・大麻比古神社の伝え）")
appendfact("futodama","主な神社","、大麻比古神社（徳島）")
addfact("shinatsuhiko","別名","天御柱命（龍田大社）")
appendfact("okuninushi","主な神社","。気多大社（石川）、都農神社（宮崎）も大己貴命をまつる")
# 誤分類の修正
o=ld("mjolnir"); o['tags']=[t for t in o['tags'] if t!="神具"]; o['facts'].insert(1,["伝わる地域","北欧"]); sv(o)   # 「神道の神具」から外す
o=ld("jerseydevil"); o['tags']=[t for t in o['tags'] if t!="西洋の妖怪"]+["都市伝説"]; o['facts'].insert(1,["伝わる地域","アメリカ（ニュージャージー州）"]); sv(o)
for i in ("rudra","mitra","prithvi"):
    o=ld(i); assert "インド神話" not in o['tags']; o['tags'].append("インド神話"); sv(o)
# 「羅漢とは」→「羅漢（阿羅漢）」（id・図鑑番号は変えない）
for p in glob.glob(f'{R}/src/data/entries/*.json')+[f'{R}/src/data/shared.json']:
    s=open(p,encoding='utf-8').read()
    if '"羅漢とは"' in s: open(p,'w',encoding='utf-8',newline='\n').write(s.replace('"羅漢とは"','"羅漢（阿羅漢）"'))
print("ok")
