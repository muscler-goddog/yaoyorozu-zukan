import re,json,html,sys
from datetime import date
D=(date.today()-date(1899,12,30)).days;DS=date.today().isoformat()
X='x/xl/worksheets/sheet2.xml';s=open(X).read()
e=json.load(open('/home/claude/data.json'))['entries']
esc=lambda v:html.escape(str(v),quote=False)
def cell(col,r,v,dt=False):
    if dt: return f'<x:c r="{col}{r}" s="8" />' if v is None else f'<x:c r="{col}{r}" s="8"><x:v>{v}</x:v></x:c>'
    return f'<x:c r="{col}{r}" t="str" />' if v in (None,'') else f'<x:c r="{col}{r}" t="str"><x:v>{esc(v)}</x:v></x:c>'
rowxml=lambda r,v:f'<x:row r="{r}">'+''.join(cell(c,r,v[k],c in 'HIJ') for k,c in enumerate('ABCDEFGHIJKLM'))+'</x:row>'
T='x/xl/tables/table1.xml';t=open(T).read();last=int(re.search(r'ref="A1:M(\d+)"',t).group(1))
known=set(re.findall(r'<x:c r="B\d+" t="str"><x:v>([^<]*)</x:v>',s))
new=[x for x in e if x['id'] not in known];add=[]
for k,x in enumerate(new):
    cat='神' if x['kind']=='世界の神話' else x['kind']
    add.append(rowxml(last+1+k,[x['no'],x['id'],x['name'],x['yomi'],cat,x['facts'][0][1],'反映済み' if x.get('real') else '未制作',None,None,None,'R'+x['name']+'.png',x.get('real') or '',f'{DS} 新規登録']))
nl=last+len(new)
s=s.replace('</x:sheetData>',''.join(add)+'</x:sheetData>').replace(f'sqref="G2:G{last}"',f'sqref="G2:G{nl}"');assert s.count(f'G2:G{nl}')==2
open(X,'w').write(s);open(T,'w').write(t.replace(f'ref="A1:M{last}"',f'ref="A1:M{nl}"'))
# サマリーのキャッシュ値と基準日
rows=re.findall(r'<x:row r="(\d+)".*?</x:row>',s)
def col(rx,c):
    m=re.search(rf'<x:c r="{c}\d+" t="str"><x:v>([^<]*)</x:v>',rx);return html.unescape(m.group(1)) if m else None
R=[(col(m.group(0),'E'),col(m.group(0),'G')) for m in re.finditer(r'<x:row r="(\d+)".*?</x:row>',s) if m.group(1)!='1']
st=[g for _,g in R];n=len(R)
V={'A5':n,'C5':st.count('未制作'),'D5':st.count('制作中'),'E5':st.count('反映済み')};V['B5']=V['A5']-V['C5']-V['D5'];V['F5']=V['B5']/V['A5']
S1='x/xl/worksheets/sheet1.xml';S=open(S1).read()
for r in range(9,22):
    cat=re.search(rf'<x:c r="A{r}"[^>]*><x:v>([^<]*)</x:v>',S).group(1);sub=[g for c,g in R if c==cat]
    B=len(sub);C=sub.count('未制作');Dd=sub.count('制作中');F=sub.count('反映済み')
    V.update({f'B{r}':B,f'C{r}':C,f'D{r}':Dd,f'E{r}':B-C-Dd,f'F{r}':F,f'G{r}':(B-C-Dd)/B if B else 0,f'H{r}':F/B if B else 0})
S=re.sub(r'<x:c r="([A-H]\d+)"[^>]*><x:f>.*?</x:c>',lambda m:m.group(0) if m.group(1) not in V else re.sub(r'<x:v>[^<]*</x:v>',f'<x:v>{V[m.group(1)]}</x:v>',m.group(0)),S)
S=re.sub(r'基準日：[^<]*',f'基準日：{DS} ／ Claude反映分（リアル画像{V["E5"]}点・登録{n:,}件）まで更新',S,count=1)
open(S1,'w').write(S);print('appended',len(new),'rows',n,'reflected',V['E5'])
