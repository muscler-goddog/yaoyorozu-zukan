# ---- 重複チェック
ex=set()
for m in re.finditer(r'"name": "([^"]*)"',s): ex.add(re.sub(r"（.+?）","",m.group(1)).strip())
for js in L:
    nm=re.search(r'"name": "([^"]*)"',js).group(1);i=re.search(r'"id": "([a-z0-9_]+)"',js).group(1)
    assert nm not in ex,nm; assert f'"id": "{i}"' not in s and f'"{i}":' not in s.split('const NOMAP=')[1][:200000],i
# ---- 挿入
def rep(a,b):
    global s; assert s.count(a)==1,a[:60]; s=s.replace(a,b)
rep('\n];\n;(()=>{const N=new Set(', ',\n'+",\n".join(L)+'\n];\n;(()=>{const N=new Set(')
rep('\nconst SC={','\nconst SC={'+"\n".join(SC)+"\n")
for name,addd in (("SYM",SYM),("X",X),("NOMAP",NO)):
    m=re.search(r'const '+name+r'=(\{")',s);i=m.start(1)
    d,end=json.JSONDecoder().raw_decode(s[i:])
    assert not set(addd)&set(d);
    if name=="NOMAP": assert not set(addd.values())&set(d.values())
    d.update(addd);sep=',' if name=="NOMAP" else ', '
    s=s[:i]+json.dumps(d,ensure_ascii=False,separators=(sep,':' if name=="NOMAP" else ': '))+s[i+end:]
for c,items in ():
    i=s.index('const '+c+'=');j=s.index('];',i)
    s=s[:j]+","+",".join(J(x) for x in items)+s[j:]
open(p,'w').write(s);print('added',len(L))
