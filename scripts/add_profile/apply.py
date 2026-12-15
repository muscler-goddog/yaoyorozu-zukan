"""プロフィール（詳細情報）の本文（secs）が空の項目に、見出し付き本文を追記する（2026-12-15）。
使い方: python3 -I scripts/add_profile/apply.py <リポジトリのルート>
 b*.py の S（{id:[[見出し,本文],...]}）を読み、src/data/entries/<id>.json の `"secs": [],` の行だけを置き換える。
 すでに本文がある項目・存在しない id は止まる（既存内容は変更しない）。"""
import json,sys,os,glob,re
here=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,here)
R=sys.argv[1] if len(sys.argv)>1 else os.path.abspath(os.path.join(here,'..','..'))
S={}
for f in sorted(glob.glob(os.path.join(here,'b*.py'))):
    ns={}; exec(compile(open(f,encoding='utf-8').read(),f,'exec'),ns)
    for k,v in ns['S'].items(): assert k not in S,('重複',k); S[k]=v
n=0
for id,secs in S.items():
    p=f'{R}/src/data/entries/{id}.json'
    lines=open(p,encoding='utf-8').read().split('\n')
    i=[j for j,l in enumerate(lines) if l.lstrip().startswith('"secs": ')]; assert len(i)==1,id; i=i[0]
    if not re.fullmatch(r'\s*"secs": \[\],?',lines[i]): print('本文あり・スキップ:',id); continue
    assert 1<=len(secs)<=4,id
    for h,t in secs: assert h and t and '<' not in t and len(t)>=40,(id,h)
    ind=lines[i][:len(lines[i])-len(lines[i].lstrip())]
    lines[i]=ind+'"secs": '+json.dumps(secs,ensure_ascii=False,separators=(',',':'))+(',' if lines[i].endswith(',') else '')
    open(p,'w',encoding='utf-8',newline='\n').write('\n'.join(lines)); n+=1
print('更新',n,'件')
