from lib import *
# 72の守護天使の11〜72番目（1〜10番目は登録済み）。書式は既存の vehuiah〜aladiah にそろえる
import csv
LAT="Lauviah Hahaiah Iezalel Mebahel Hariel Hakamiah Lauviah Caliel Leuviah Pahaliah Nelchael Ieiaiel Melahel Haheuiah Nith-Haiah Haaiah Ierathel Seheiah Reiiel Omael Lecabel Vasariah Iehuiah Lehahiah Chavakhiah Menadel Aniel Haamiah Rehael Ieiazel Hahahel Mikael Veuliah Ielahiah Sealiah Ariel Asaliah Mihael Vehuel Daniel Hahasiah Imamiah Nanael Nithael Mebahiah Poyel Nemamiah Ieialel Harahel Mitzrael Umabel Iahhel Anauel Mehiel Damabiah Manakel Eiael Habuhiah Rochel Jabamiah Haiaiel Mumiah".split()
assert len(LAT)==62
IDS=["lauviah","hahaiah","iezalel","mebahel","hariel","hakamiah","lauviah2","caliel","leuviah","pahaliah","nelchael","ieiaiel","melahel","haheuiah","nithhaiah","haaiah","ierathel","seheiah","reiiel","omael","lecabel","vasariah","iehuiah","lehahiah","chavakhiah","menadel","aniel","haamiah","rehael","ieiazel","hahahel","mikael72","veuliah","ielahiah","sealiah","ariel72","asaliah","mihael","vehuel","daniel_angel","hahasiah","imamiah","nanael","nithael","mebahiah","poyel","nemamiah","ieialel","harahel","mitzrael","umabel","iahhel","anauel","mehiel","damabiah","manakel","eiael","habuhiah","rochel","jabamiah","haiaiel","mumiah"]
rows=[x for x in csv.reader(open('/tmp/up2/u.txt',encoding='utf-8')) if len(x)>3 and x[3]=='天使']
assert len(rows)==62
COL=["#c88a3a","#4a6fb5","#9a4ab0","#3f9b8a","#b0603a","#5a7ab0","#c0a040","#7a4fc9","#3a8a5a","#a04a6a"]
KW=[("健康",("癒","医","薬","長寿","回復","治")),("学業",("知","学","叡","啓","真理","真実","記憶","識別")),("縁結び",("愛","友","夫婦","和解","調和","家族")),("商売繁盛",("繁栄","豊","富","商","増殖","宝")),("勝運",("勝","勇","戦略","武器","突破")),("心の安らぎ",("安","慰","穏","平和","瞑想","静")),("厄除け",("守","保護","避難","浄化","看破","災"))]
LW=[("癒やし",("癒","医","薬","長寿","回復","治")),("知恵",("知","学","叡","真理","真実","記憶","識別")),("直感",("直感","啓","霊","夢")),("愛・ご縁",("愛","友","夫婦","和解","調和","家族")),("豊かさ",("繁栄","豊","富","商","増殖","宝","実り")),("勇気",("勝","勇","武器","突破","意志")),("安らぎ",("安","慰","穏","平和","瞑想","静")),("守護",("守","保護","避難","看破","災")),("浄化",("浄化","贖罪","償")),("変化・再生",("再生","変容","解放","昇華","終わり"))]
def pick(t,tbl,n,dflt):
    o=[k for k,ws in tbl if any(w in t for w in ws)][:n]
    return o or [dflt]
prev=("アラディア","aladiah")
for i,(row,lat,id) in enumerate(zip(rows,LAT,IDS)):
    n=i+11; nm=row[1]; base=re.sub(r'（.*?）','',nm); sho=row[7]
    name=base+"（72の守護天使）" if base in ("ミカエル","アリエル","ダニエル") else base
    rel=[[prev[0],f"{n-1}番目の天使",prev[1]]]
    if n<72: rel.append([re.sub(r'（.*?）','',rows[i+1][1]),f"{n+1}番目の天使",IDS[i+1]])
    rel.append(["メタトロン","カバラの天使","metatron"])
    if base=="ミカエル": rel.append(["ミカエル","同じ名の大天使（別の存在とされる）","michael"])
    if base=="アリエル": rel.append(["アリエル","同じ名の天使","ariel"])
    note={"ミカエル":"大天使ミカエルと同じ名ですが、ここでは72の名から導かれた42番目の天使を指します。","アリエル":"同じ名で知られる天使アリエルとは、別に数えられる天使です。","ダニエル":"旧約聖書の預言者ダニエルと同じ名ですが、ここでは72の名から導かれた50番目の天使を指します。"}.get(base,"")
    lead=(f"ユダヤ神秘思想カバラでは、『出エジプト記』の3つの節の文字を組み合わせて72の神の名がつくられ、それぞれに天使の名があてられました。{base}はその{n}番目の天使です。"
          f"17世紀以降の西洋の神秘学で広まり、近代には黄道を5度ずつ分けて受け持つとも、誕生日ごとの守護天使ともされますが、日付の割り当ては本によって異なります。"+note+"司るもの（"+sho+"）は近代の解説書による説明です。")
    keys=pick(sho,KW,2,"開運"); li=pick(sho,LW,2,"守護")
    E("天使",id,"A00840",name,lat,"天",COL[i%len(COL)],f"神の72の名から導かれた、72の守護天使の{n}番目。",sho,keys,["72の守護天使","カバラ"],
      [["分類","天使"],["グループ","72の守護天使（シェム・ハ・メフォラシュ）"],["順番",f"{n}番目"],["もとになったもの","『出エジプト記』14章19〜21節（各72文字の3つの節）"],["受け持ち（近代の説）",f"黄道（12星座の帯）の{(n-1)*5}〜{n*5}度"],["司るもの（近代の説）",sho.replace("・","、")]],
      lead,rel,"カバラの伝承、アタナシウス・キルヒャー『エジプトのオイディプス』（1652〜54年）ほか。",
      f"{lat}, one of the seventy-two angels of the Shem HaMephorash, a serene angel among Hebrew letters of light and a band of zodiac stars","光る文字",li,[])
    prev=(base,id)
