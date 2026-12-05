import re,json,html
X='x/xl/worksheets/sheet2.xml';s=open(X).read()
e=json.load(open('/home/claude/data.json'))['entries'];E={x['id']:x for x in e}
D=46358  # 2026-12-02
today='kamimusubi umashiashikabi amenotokotachi kuninotokotachi taho izanagi hodo kaifuke izanami tenkurai issaichiin konohana iwanaga toyotamahime tamayori kichijoten sekhmet beelzebub leviathan ryujin watatsumi'.split()
note={'kamimusubi':'2026-12-02 新版に差し替え済み。その後届いた差し替え画像は保留中（送付元が要修正と記載）',
'umashiashikabi':'旧版の全身画像','hodo':'2026-12-02 差し替え済み','kaifuke':'2026-12-02 如来形の新版に差し替え済み',
'tamayori':'下端がわずかに画像の端に接する','toyotamahime':'下端がわずかに画像の端に接する','ryujin':'下端がわずかに画像の端に接する','kichijoten':'光背の上端がわずかに画像の端に接する',
'dainichi':'img/ と公開版で画像を確認済み。差し替え画像（R大日如来.png）を受領・保留中（対応表に記載なし）',
'takamimusubi':'img/ と公開版で画像を確認済み。差し替え画像を受領・保留中（送付元が要修正と記載）'}
esc=lambda v:html.escape(str(v),quote=False)
def cell(col,r,v,date=False):
    if date: return f'<x:c r="{col}{r}" s="8" />' if v is None else f'<x:c r="{col}{r}" s="8"><x:v>{v}</x:v></x:c>'
    return f'<x:c r="{col}{r}" t="str" />' if v in (None,'') else f'<x:c r="{col}{r}" t="str"><x:v>{esc(v)}</x:v></x:c>'
def rowxml(r,vals):
    return f'<x:row r="{r}">'+''.join(cell(c,r,vals[k],c in 'HIJ') for k,c in enumerate('ABCDEFGHIJKLM'))+'</x:row>'
def getv(rx,col):
    m=re.search(rf'<x:c r="{col}\d+"[^>]*?(?:/>|>(?:<x:v>(.*?)</x:v>)?</x:c>)',rx);return html.unescape(m.group(1)) if m and m.group(1) is not None else None
chg=[]
def upd(m):
    rx=m.group(0);r=int(m.group(1))
    if r==1: return rx
    vals=[getv(rx,c) for c in 'ABCDEFGHIJKLM'];i=vals[1];x=E[i];old=list(vals)
    if x.get('real'):
        vals[6]='反映済み';vals[11]=x['real']
        if i in today: vals[7]=vals[8]=vals[9]=D;vals[12]=note.get(i,'2026-12-02 反映・公開確認済み')
        else: vals[9]=D;vals[12]=note.get(i,'img/ と公開版で画像を確認済み')
    elif i in note: vals[12]=note[i]
    if [None if a in (None,'') else str(a) for a in vals]!=[None if a in (None,'') else str(a) for a in old]: chg.append(i)
    return rowxml(r,vals)
s=re.sub(r'<x:row r="(\d+)".*?</x:row>',upd,s)
known=set(re.findall(r'<x:c r="B\d+" t="str"><x:v>([^<]*)</x:v>',s))
new=[x for x in e if x['id'] not in known];n0=1350;add=[]
for k,x in enumerate(new):
    cat='神' if x['kind']=='世界の神話' else x['kind']
    add.append(rowxml(n0+1+k,[x['no'],x['id'],x['name'],x['yomi'],cat,x['facts'][0][1],'反映済み' if x.get('real') else '未制作',None,None,None,'R'+x['name']+'.png',x.get('real') or '','2026-12-02 新規登録']))
last=n0+len(new)
s=s.replace('</x:sheetData>',''.join(add)+'</x:sheetData>')
s=s.replace('sqref="G2:G1350"',f'sqref="G2:G{last}"');assert s.count(f'G2:G{last}')==2
open(X,'w').write(s)
T='x/xl/tables/table1.xml';t=open(T).read();assert 'ref="A1:M1350"' in t;open(T,'w').write(t.replace('ref="A1:M1350"',f'ref="A1:M{last}"'))
S1='x/xl/worksheets/sheet1.xml';a=open(S1).read();o='基準日：2026-12-02 ／ data.json・引き継ぎ資料に基づく初期値'
assert o in a;open(S1,'w').write(a.replace(o,'基準日：2026-12-02 ／ Claude反映分（リアル画像64点・登録1,372件）まで更新'))
print('changed rows',len(chg),'new rows',len(new),'last',last)
