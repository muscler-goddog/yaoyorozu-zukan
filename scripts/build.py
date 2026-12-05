import base64,io,glob,os,json
from PIL import Image
s=open('/home/claude/amaterasu.html').read()
m={}
for f in sorted(glob.glob('/home/claude/img/*_l.webp')):
    im=Image.open(f); im.thumbnail((480,640),Image.LANCZOS)
    b=io.BytesIO(); im.save(b,'WEBP',quality=80)
    m['img/'+os.path.basename(f)]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
s=s.replace('const U=p=>','const IMGS='+json.dumps(m)+';\nconst U=p=>',1)
open('/home/claude/dist.html','w').write(s)
print(len(m),os.path.getsize('/home/claude/dist.html')//1024,'KB')
