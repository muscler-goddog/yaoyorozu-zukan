"""ユーザーの指示（2026-12-09）による修正。
- 宝相仏（hosobutsu）を消し、宝相如来（hosonyorai）の別名にまとめる。宝相仏へのリンクは宝相如来へつけかえる。
- 西郷隆盛（saigotakamori）は登録しない（項目と、ほかの項目からのリンクを消す）。
使い方: python3 -I scripts/add_candidates5/fix2.py <リポジトリのルート>"""
import json,re,sys,os,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import dumps
R=sys.argv[1]
P=lambda i:f'{R}/src/data/entries/{i}.json'
# dumps は "@@X" を {"$ref":"X"} に戻すので、読み込み時に $ref を "@@X" に直す
def load(i):
    o=json.load(open(P(i),encoding='utf-8'))
    def fx(x):
        if isinstance(x,dict) and set(x)=={'$ref'}: return '@@'+x['$ref']
        if isinstance(x,list): return [fx(y) for y in x]
        return x
    return {k:fx(v) for k,v in o.items()}
def save(o): open(P(o['id']),'w',encoding='utf-8',newline='\n').write(dumps(o))
h=load('hosonyorai')
h['tags']=h['tags']+["阿弥陀経","六方段"]
h['facts']=[f for f in h['facts'] if f[0]!='注意']
h['facts'].insert(1,["別名","宝相仏"])
h['facts'].append(["『阿弥陀経』では","六方段で、西方の世界の仏として「宝相仏」の名があがる"])
h['secs']=[s for s in h['secs'] if s[0]!='宝相仏とのちがい']+[["『阿弥陀経』の宝相仏","『阿弥陀経』の後半（六方段）では、東・南・西・北・下・上の六つの方角それぞれの仏が、阿弥陀仏の功徳をほめたたえるお経を信じるようすすめたと語られ、西方の仏の一人として「宝相仏」の名があげられます。この図鑑では、宝相仏をこの宝相如来の別名としてまとめています。"]]
for g in h['rel']:
    if isinstance(g[1],list): g[1][:]=[it for it in g[1] if it[2]!='hosobutsu']
h['rel'].append(["六方段の諸仏",[["六方段の諸仏","グループ","roppodan"],["阿弥陀経","宝相仏として名があがるお経","amidakyo"],["阿弥陀如来","ほめたたえられる仏","amida"]]])
save(h)
os.remove(P('hosobutsu')); os.remove(P('saigotakamori'))
n=0
for f in glob.glob(f'{R}/src/data/entries/*.json'):
    i=os.path.basename(f)[:-5]; s=open(f,encoding='utf-8').read()
    if 'hosobutsu' not in s and 'saigotakamori' not in s: continue
    o=load(i); new=[]
    for g in o['rel']:
        if isinstance(g[1],list):
            items=[]
            for it in g[1]:
                if it[2]=='saigotakamori': continue
                if it[2]=='hosobutsu':
                    if any(x[2]=='hosonyorai' for x in g[1]): continue
                    it=["宝相如来（宝相仏）",it[1],"hosonyorai"]
                items.append(it)
            if not items: continue
            g=[g[0],items]
        new.append(g)
    o['rel']=new; save(o); n+=1
sc=f'{R}/src/js/scenes.js'; s=open(sc,encoding='utf-8').read()
s2=re.sub(r'^(hosobutsu|saigotakamori):\(\)=>kz\(.*\),?\n','',s,flags=re.M)
open(sc,'w',encoding='utf-8',newline='\n').write(s2)
print('touched',n)
