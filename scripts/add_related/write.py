"""関連する存在（rel）で未登録・リンク切れだったものの登録とリンク付け（2026-12-08）。
使い方: python3 -I scripts/add_related/write.py <リポジトリのルート>（再実行すると重複チェックで止まる）"""
import json,re,sys,os,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import L,SC,NO,R,dumps
import d1,d2
def rd(p): return open(f'{R}/{p}',encoding='utf-8').read()
def wr(p,s): open(f'{R}/{p}','w',encoding='utf-8',newline='\n').write(s)
E={json.load(open(f,encoding='utf-8'))['id']:f for f in glob.glob(f'{R}/src/data/entries/*.json')}
EE=[json.load(open(f,encoding='utf-8')) for f in E.values()]
names={e['name'] for e in EE};nos={e['no'] for e in EE}
seen=set()
for o in L:
    assert o['id'] not in E and o['id'] not in seen,o['id']; seen.add(o['id'])
    assert o['name'] not in names,o['name']; assert o['no'] not in nos,o['no']
assert len(set(NO.values()))==len(NO)
allids=set(E)|seen
for o in L:
    for g in o['rel']:
        if isinstance(g[1],list):
            for it in g[1]: assert len(it)==3 and it[2] in allids,(o['id'],it)
for o in L: wr(f"src/data/entries/{o['id']}.json",dumps(o))
s=rd('src/js/scenes.js'); i=s.index('\nconst SC={'); j=s.index('\n};',i)
for id in SC: assert re.search(r'[{,\n]'+id+r':\(\)=>',s) is None,id
s=s[:j]+',\n'+',\n'.join(f'{id}:()=>{v}' for id,v in SC.items())+s[j:]; wr('src/js/scenes.js',s)
# 既存の項目の「関連する存在」で、登録済みなのにリンクがなかったもの・今回登録したものにリンクを付ける
LINK={"准胝観音":"juntei","シヴァ":"shiva","浅間大神":"sengen","空海":"kukai","タウエレト":"taweret","ガンガー":"ganga","サティー":"sati","ドゥルガー":"durga","カーリー":"kali",
"善財童子":"zenzai","伊邪那岐命":"izanagi","月読命":"tsukuyomi","須佐之男命":"susanoo","天忍穂耳命":"oshihomimi","瓊瓊杵尊":"ninigi","天宇受売命":"amenouzume","天手力男神":"tajikarao",
"ラー":"ra","ヘリオス":"helios","スーリヤ":"surya","ソール":"sol_norse","インティ":"inti","60":"n60","歓喜天（聖天）":"kangiten","矜羯羅童子":"kongara","制吒迦童子":"seitaka","ゲブ":"geb",
"市杵島姫命":"ichikishima","宇賀神":"ugajin","十二神将":"juunishinsho","アトゥム":"atum","大国主命":"okuninushi","アトラス":"atlas","オリオン":"orion",
"速開都比売":"hayaakitsu","気吹戸主":"ibukidonushi","速佐須良比売":"hayasasura"}
for k,v in LINK.items(): assert v in allids,(k,v)
# 新しく登録した存在への逆向きのリンク（相手の項目の関連欄に足す）
BACK=[("konohana","浅間大神","同じ神とされる富士山の神","sengen"),
("baldr","ナンナ","妻","nanna_norse"),("forseti","ナンナ","母","nanna_norse"),
("apollo","レト","母","leto"),("artemis","レト","母","leto"),("coeus","レト","娘","leto"),("phoebe","レト","娘","leto"),
("coeus","アステリア","娘","asteria"),("phoebe","アステリア","娘","asteria"),("hecate","アステリア","母","asteria"),
("oceanus","テテュス","妻","tethys"),("amphitrite","ネーレウス","父","nereus"),("galatea","ネーレウス","父","nereus"),("thetis","ネーレウス","父","nereus"),
("amphitrite","ドリス","母","doris"),("galatea","ドリス","母","doris"),("charis","エウリュノメ","母","eurynome"),
("chaos","エレボス","カオスから生まれた闇","erebus"),("nyx","エレボス","きょうだい・夫","erebus"),("iapetus","メノイティオス","子","menoetius"),
("asclepius","ケイロン","医術の師","chiron"),("amun","ムト","妻","mut"),("khonsu","ムト","母","mut"),
("rama","シーター","妻","sita"),("rama","ラクシュマナ","弟","lakshmana"),("diti","ダイティヤ","子孫","daitya"),
("ahti","ヴェッラモ","妻","vellamo"),("mictlantecuhtli","ミクテカシワトル","妻","mictecacihuatl"),
("yuhwa","河伯","父","habaek"),("yuhwa","朱蒙","子","jumong"),("houji","姜嫄","母","jiangyuan"),
("handoku","摩訶槃特","兄","mahapanthaka"),("yuimakyo","維摩詰","主人公","yuima")]
ch={}
def load(id):
    if id not in ch: ch[id]=json.loads(rd(f'src/data/entries/{id}.json'))
    return ch[id]
n=0
for e in EE:
    hit=False
    for g in e['rel']:
        if isinstance(g[1],list):
            for it in g[1]:
                if (len(it)<3 or not it[2]) and it[0] in LINK: hit=True
    if hit:
        o=load(e['id'])
        for g in o['rel']:
            if isinstance(g[1],list):
                for k,it in enumerate(g[1]):
                    if (len(it)<3 or not it[2]) and it[0] in LINK: g[1][k]=[it[0],it[1],LINK[it[0]]]; n+=1
for id,nm,note,to in BACK:
    o=load(id); gs=[g for g in o['rel'] if isinstance(g[1],list)]
    if any(it[2:3]==[to] for g in gs for it in g[1]): continue
    if gs: gs[-1][1].append([nm,note,to])
    else: o['rel'].append(["ゆかりの存在",[[nm,note,to]]])
def dumpkeep(o):
    from lib import dumps as d
    s=d(o); return re.sub(r'\{"\$ref":"([A-Z0-9]+)"\}',r'{"$ref":"\1"}',s)
for id,o in ch.items(): wr(f'src/data/entries/{id}.json',dumpkeep(o))
print('added',len(L),'linked',n,'touched',len(ch))
