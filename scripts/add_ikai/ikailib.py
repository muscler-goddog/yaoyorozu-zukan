"""異界・他界（8分類）の登録用ヘルパー。add_candidates12/lib.py の E() を使う。"""
import os,sys
import importlib.util
_sp=importlib.util.spec_from_file_location('lib12',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','add_candidates12','lib.py'))
_l=importlib.util.module_from_spec(_sp);sys.modules['lib12']=_l;_sp.loader.exec_module(_l)
from lib12 import *
KINDS=["天界・神域","浄土・仏国土","冥界・死後世界","地獄・刑罰世界","理想郷・楽園","魔境・精霊界","狭間・境界領域","宇宙・世界構造"]
START={"天界・神域":"U10100","浄土・仏国土":"U10300","冥界・死後世界":"U10500","地獄・刑罰世界":"U10700","理想郷・楽園":"U10900","魔境・精霊界":"U11100","狭間・境界領域":"U11300","宇宙・世界構造":"U11500"}
SCN={"天界・神域":("#0c0a08","#4a3c1c","#fff0c8"),"浄土・仏国土":("#0c0608","#4a2438","#ffe0ee"),"冥界・死後世界":("#05060c","#1c1c3a","#c8c8f0"),"地獄・刑罰世界":("#0c0404","#4a1410","#ffb8a0"),"理想郷・楽園":("#040c08","#1c4a2c","#d0f8d8"),"魔境・精霊界":("#04100e","#1a3c38","#c8f0e8"),"狭間・境界領域":("#08060e","#2c2444","#e0d8f8"),"宇宙・世界構造":("#03040c","#1a2650","#d0e0ff")}
for k in KINDS:
    _l.ST[k]=(k,"象徴するもの","@@IKNOTE","Sacred fantasy landscape painting in Japanese nihonga and watercolor style, gold leaf accents, soft mystical light, no figures, ",SCN[k])
def I(kind,id,name,yomi,ch,col,short,sho,keys,sub,facts,lead,rel,src,prompt,sym,li,dk=[],secs=None):
    """kind: KINDS の名前。sub: 文化圏（タグ）。facts の先頭に分類を自動で足す。rel は [(名前,説明,id)]"""
    E(kind,id,START[kind],name,yomi,ch,col,short,sho,keys,[kind,sub],[["分類",f"{kind}（{sub}）"]]+facts,lead,
      [[re.sub(r'（.*?）','',n),d,i] for n,d,i in rel],src,prompt,sym,li,dk,secs=secs)
