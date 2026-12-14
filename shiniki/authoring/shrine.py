"""Blender 4.3.2: blender --background --factory-startup --python authoring/shrine.py
Design in metres, X right, Y up, Z toward the visitor. Blender receives X,-Z,Y.
"""
import bpy, bmesh, base64, json, re, struct, math, random
from pathlib import Path
from math import sin,cos,pi,tau,sqrt
from mathutils import Vector
here=Path(__file__).resolve().parent
random.seed(408)
palette={'sugi':'b13919','nuki':'b04220','sumi':'302824','kuro':'232727','copper':'585543',
 'gilt':'ca9844','kin':'e6bd65','ishi':'a19c90','koke':'636445','ropeA':'c6a16b','ropeB':'d1b47a',
 'ropeC':'b6935a','washi':'f3eedc','akari':'ffcc90','sao':'a39e8e'}
def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version=0
    for k,h in palette.items():
        m=bpy.data.materials.new(k)
        m.diffuse_color=[(c/255)**2.2 for c in bytes.fromhex(h)]+[1]
        m.metallic=.66 if k in ('copper','kin','gilt','kuro') else 0
        m.roughness=.4 if m.metallic else .83
def obj(n,data,mat):
    o=bpy.data.objects.new(n,data)
    bpy.context.collection.objects.link(o)
    data.materials.append(bpy.data.materials[mat])
    return o
def xyz(p):return p[0],-p[2],p[1]
def mesh(n,mat,pts,fs,bev=0,uv='box',smooth=False):
    m=bpy.data.meshes.new(n)
    m.from_pydata(list(map(xyz,pts)),[],fs)
    bm=bmesh.new();bm.from_mesh(m)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:])
    if bev:
        edges=[e for e in bm.edges if e.is_manifold and e.calc_face_angle()>.43]
        bmesh.ops.bevel(bm,geom=edges,offset=bev,segments=2,affect='EDGES',clamp_overlap=True)
    bm.to_mesh(m);bm.free();m.update()
    o=obj(n,m,mat)
    lay=m.uv_layers.new(name='grain')
    for f in m.polygons:
        ax=max(range(3),key=lambda i:abs(f.normal[i]))
        f.use_smooth=smooth and abs(f.normal.z)<.97
        if uv=='pole': center=sum(m.vertices[v].co.x for v in f.vertices)/len(f.vertices)
        uvs=[]
        for k in f.loop_indices:
            x,ny,y=m.vertices[m.loops[k].vertex_index].co;z=-ny
            if uv=='pole' and ax!=2:
                u=math.atan2(z,x-math.copysign(2.73-.043*y,center))/tau
                if uvs and u-uvs[0][0]>.5:u-=1
                if uvs and u-uvs[0][0]<-.5:u+=1
                a,b=u,y/3
            elif uv=='beam':a,b=(z if ax==0 else y if ax==1 else z)/1.5, x/4.35 if ax!=0 else y
            else:a,b=(z if ax==0 else x), (z if ax==2 else y)
            uvs.append((a,b))
            lay.data[k].uv=(a,b)
    return o
def rings(n,mat,rs,bev=0,uv='box',smooth=False,closed=True):
    l=len(rs[0]);m=len(rs)
    fs=[(l*j+i,l*j+(i+1)%l,l*(j+1)+(i+1)%l,l*(j+1)+i) for j in range(m-1) for i in range(l)]
    if closed:fs.extend([tuple(range(l)),tuple(range((m-1)*l,m*l))])
    return mesh(n,mat,[p for row in rs for p in row],fs,bev,uv,smooth)
def lathe(n,mat,profile,N=32,x=0,z=0,lean=0,bev=0,phase=0,uv='box',warp=0):
    rows=[]
    for y,r in profile:
        row=[]
        for i in range(N):
            a=tau*i/N+phase;R=r*(1+warp*(sin(3*a+y*12)+.45*cos(7*a-y*6)))
            row.append((x+lean*y+R*cos(a),y+warp*r*cos(4*a),z+R*sin(a)))
        rows.append(row)
    return rings(n,mat,rows,bev,uv,N>=20)
def block(n,mat,x,y,z,w,h,d,bev=.006,rot=0):
    rings(n,mat,[[(x+u*cos(rot)-v*sin(rot),Y,z+u*sin(rot)+v*cos(rot)) for u,v in [(-w/2,-d/2),(w/2,-d/2),(w/2,d/2),(-w/2,d/2)]] for Y in [y-h/2,y+h/2]],bev,'beam')
def bead(n,mat,x,y,z,w,h,d,ang=0,N=12):
    rows=[]
    for j in range(9):
        t=(j-4)*.389;row=[]
        for i in range(N):
            a=tau*i/N;u=w*cos(a)*cos(t);v=d*sin(a)*cos(t)
            row.append((x+u*cos(ang)-v*sin(ang),y+h*sin(t),z+v*cos(ang)+u*sin(ang)))
        rows.append(row)
    rings(n,mat,rows,smooth=True)
def beam(n,mat,L,y,h,depth,bevel):
    rows=[]
    for i in range(65):
        t=i/32-1;dy=.54*abs(t*L/4.82)**3.35
        rows.append([((L+v*.44)*t,y+v+dy,z) for v,z in [(0,-depth),(0,depth),(h,depth),(h,-depth)]])
    rings(n,mat,rows,bevel,'beam')
def export(name):
    bpy.ops.object.select_all(action='SELECT')
    bpy.context.view_layer.objects.active=bpy.context.selected_objects[0]
    bpy.ops.object.convert(target='MESH')
    bpy.ops.object.select_all(action='DESELECT')
    # Combine like materials, retaining independent named objects in the blend.
    bpy.ops.wm.save_as_mainfile(filepath=str(here/(name+'.blend')),compress=True)
    for mat in palette:
        group=[o for o in bpy.context.scene.objects if o.type=='MESH' and o.data.materials[0].name==mat]
        if not group:continue
        for o in group:o.select_set(True)
        bpy.context.view_layer.objects.active=group[0]
        if len(group)>1:bpy.ops.object.join()
        group[0].name=mat
        bpy.ops.object.select_all(action='DESELECT')
    bpy.ops.export_scene.gltf(filepath=str(here.parent/'assets'/(name+'.glb')),export_format='GLB',export_yup=True,export_tangents=False,export_materials='EXPORT',export_cameras=False,export_lights=False)
def braid():
    # Isolate the original braided shimenawa and tassels from Visit, never load the shrine or its textures.
    ref=here/'braid.json'
    if not ref.exists():
        visit=(here.parents[1]/'img/embedded/Visit.html').read_text()
        b=base64.b64decode(re.search(r"atob\('(Z2xU[^']+)'",visit)[1])
        length=struct.unpack_from('<I',b,12)[0]
        j=json.loads(b[20:20+length])
        def read(i):
            a=j['accessors'][i];bv=j['bufferViews'][a['bufferView']]
            fmt={5126:'fff',5123:'H',5125:'I'}[a['componentType']]
            return [row if len(row)>1 else row[0] for row in struct.iter_unpack('<'+fmt,b[28+length+bv.get('byteOffset',0):][:bv['byteLength']])]
        parts=[]
        for m in j['meshes']:
            if m['name'] not in ['Sacred','Sacred.001','Sacred.002']:continue
            p=m['primitives'][0]
            parts.append([[[round(v,5) for v in q] for q in read(p['attributes']['POSITION'])],read(p['indices'])])
        ref.write_text(json.dumps(parts,separators=(',',':')))
    for mat,(pos,idx) in zip(['ropeA','ropeB','ropeC'],json.loads(ref.read_text())):
        pts=[(1.55*x,3.56+(y-3.47)*1.30,(z-5.25)*1.22+.275) for x,y,z in pos]
        mesh('注連縄',mat,pts,[idx[i:i+3] for i in range(0,len(idx),3)],smooth=True)
def torii():
    clear()
    for side in [-1,1]:
        x=side*2.73;k=-side*.043
        lathe('亀腹','ishi',[(-.33,.69),(.085,.69),(.14,.64),(.22,.60),(.28,.515),(.295,.48)],48,x,bev=.009,warp=.012)
        lathe('礎石','ishi',[(-.4,1.02),(.01,1.02),(.075,.95)],4,x,bev=.018,phase=pi/4)
        lathe('柱','sugi',[(.235,.42),(.84,.422),(1.55,.414),(3.8,.395),(5.846,.365)],80,x,lean=k,bev=.01,uv='pole')
        lathe('根巻','kuro',[(.255,.45),(.3,.456),(.35,.438),(.99,.431),(1.03,.439),(1.065,.438)],64,x,lean=k,bev=.005,uv='pole')
        for h,r in [(.35,.443),(.99,.441),(1.055,.442),(5.593,.41),(5.77,.505)]:
            lathe('飾輪','copper',[(h-.014,r),(h+.014,r)],64,x,lean=k,bev=.004)
        for i in range(14):
            a=tau*i/14
            for Y in [.427,.92]:
                bead('鋲','copper',x+Y*k+.435*cos(a),Y,.435*sin(a),.019,.019,.019,N=7)
        lathe('台輪','sumi',[(5.6,.384),(5.64,.412),(5.69,.45),(5.744,.507),(5.855,.508)],64,x,lean=k,bev=.011,uv='pole')
        for d in [-1,1]:
            block('楔','sugi',side*2.51+d*.46,4.804,0,.4,.118,.286,.008)
        block('貫木口','kuro',side*3.877,4.545,0,.115,.453,.364,.009)
        block('木口金具','gilt',side*3.81,4.545,0,.021,.453,.365,.004)
        for i in range(3):lathe('縄の結び','ropeB',[(4.045+i*.069,.428),(4.08+i*.069,.442),(4.12+i*.069,.427)],48,x,lean=k)
    block('貫','nuki',0,4.545,0,7.73,.44,.35,.014)
    block('額束','sugi',0,5.25,0,.48,1.06,.37,.012)
    beam('島木','sugi',4.46,5.72,.305,.328,.016)
    beam('覆輪','copper',4.607,6.02,.048,.405,.007)
    beam('笠木','sumi',4.60,6.057,.334,.419,.018)
    beam('銅板葺','kuro',4.825,6.38,.096,.504,.012)
    beam('雨仕舞','copper',4.857,6.405,.028,.512,.005)
    for side in [-1,1]:
        for mat,z,w,h in [('kuro',.304,.875,1.374),('gilt',.381,.807,1.309),('copper',.404,.753,1.25),('kin',.422,.702,1.20),('sumi',.435,.67,1.171)]:
            block('扁額',mat,0,5.218,side*z,w,h,.165 if z==.304 else .035,.007)
        for x in [-.377,.377]:
            for y in [4.631,5.806]:bead('飾釘','kin',x,y,side*.409,.025,.025,.02)
        for i,contours in enumerate(json.loads((here/'relief.json').read_text())):
            c=bpy.data.curves.new('彫字','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=.007
            for cont in contours:
                s=c.splines.new('POLY');s.points.add(len(cont)-1);s.use_cyclic_u=True
                for p,(a,b) in zip(s.points,cont):p.co=(side*(a-500)*.00049,(b-390)*.00049,0,1)
            o=obj('神域'[i],c,'kin');o.location=(0,-side*.46,5.49-i*.526);o.rotation_euler.x=pi/2
    braid()
    for i,x in enumerate([-1.97,-1.055,-.4,.4,1.055,1.97]):
        y=3.56+.56*(x/2.46)**2
        # Folded gohei, stepped strips visible from both sides.
        lean=.4*sin(4*x)
        for j in range(4):
            u=x+j*(.029+lean*.04);v=y-.118*j
            corners=[(u-.09,v+.037),(u+.043,v+.037),(u+.145,v-.145),(u+.009,v-.145)]
            mesh('紙垂','washi',[(a,b,.336+z+(0 if j==0 else .012*j)+(p%2)*.012) for z in [-.002,.002] for p,(a,b) in enumerate(corners)],[(0,1,2,3),(4,5,6,7)]+[(p,(p+1)%4,4+(p+1)%4,4+p) for p in range(4)])
    export('torii')
def toro():
    clear()
    for n,prof,k,mat in [
      ('基壇',[(-.32,.574),(.102,.574),(.147,.52),(.172,.51)],4,'ishi'),
      ('基礎',[(.145,.46),(.207,.46),(.228,.43),(.238,.42),(.267,.37),(.296,.344),(.32,.298),(.345,.246),(.39,.232)],6,'koke'),
      ('竿',[(.36,.205),(.426,.2),(.466,.165),(.502,.154),(.53,.177),(.56,.177),(.58,.145),(.752,.135),(.78,.155),(.812,.155),(.831,.136),(.86,.155),(.89,.155),(.906,.134),(1.058,.142),(1.09,.178),(1.122,.18),(1.17,.214)],24,'sao'),
      ('中台',[(1.118,.187),(1.17,.263),(1.226,.348),(1.24,.396),(1.26,.397),(1.282,.38),(1.318,.38),(1.33,.39),(1.354,.39),(1.38,.343)],6,'ishi'),
      ('火袋',[(1.37,.275),(1.41,.262),(1.44,.236),(1.77,.236),(1.815,.273)],6,'sao'),
      ('灯芯',[(1.418,.239),(1.76,.239)],6,'akari'),
      ('笠',[(1.785,.284),(1.818,.35),(1.843,.48),(1.856,.515),(1.89,.52),(1.917,.433),(1.965,.321),(2.021,.215),(2.069,.161),(2.102,.15)],6,'koke'),
      ('請花',[(2.078,.138),(2.112,.167),(2.15,.175),(2.18,.124),(2.19,.118)],12,'ishi'),
      ('宝珠',[(2.168,.078),(2.208,.095),(2.23,.118),(2.272,.12),(2.308,.095),(2.342,.061),(2.378,.029),(2.426,.008)],24,'sao')]:
        lathe(n,mat,prof,k,bev=.005 if mat!='akari' else 0,phase=pi/4 if k==4 else 0,warp=.008 if mat!='akari' else 0)
    for i in range(6):
        a=i*pi/3
        block('隅柱','ishi',cos(a)*.232,1.593,sin(a)*.232,.097,.42,.069,.006,a)
        for delta in [-.041,0,.041]:
            u=a+pi/6
            block('連子','kuro',.211*cos(u)+delta*sin(u),1.593,.211*sin(u)-delta*cos(u),.018,.355,.012,.002,u)
        bead('蕨手','koke',.49*cos(a),1.918,.49*sin(a),.06,.062,.037,a,8)
        for j in range(3):
            t=a+j*pi/9
            for y,r in [(.286,.337),(1.195,.274),(2.126,.149)]:bead('蓮弁','ishi',cos(t)*r,y,sin(t)*r,.053,.047,.028,t,7)
    export('toro')
torii()
toro()
