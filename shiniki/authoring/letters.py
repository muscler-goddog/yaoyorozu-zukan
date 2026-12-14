"""Extract flattened artwork contours, not font files. Run using Python with fontTools."""
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
import json,pathlib,sys
font=TTFont(sys.argv[1] if len(sys.argv)>1 else '/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc',fontNumber=0)
class Outline(BasePen):
    def _moveTo(self,pt): contours.append([pt])
    def _lineTo(self,pt): contours[-1].append(pt)
    def _curveToOne(self,b,c,d):
        a=contours[-1][-1]
        for t in [.25,.5,.75,1.]:
            contours[-1].append([round((1-t)**3*x+3*t*(1-t)**2*y+3*t*t*(1-t)*z+t**3*w,2) for x,y,z,w in zip(a,b,c,d)])
data=[]
for ch in '神域':
    contours=[]
    font.getGlyphSet()[font.getBestCmap()[ord(ch)]].draw(Outline(font.getGlyphSet()))
    data.append(contours)
pathlib.Path(__file__).with_name('relief.json').write_text(json.dumps(data,separators=(',',':')))
