from lib import *
import glob
_names={json.load(open(f,encoding='utf-8'))['name'] for f in glob.glob(R+'/src/data/entries/*.json')}
PN={"haumea":"ハウメア","mars":"火星","jupiter":"木星","saturn":"土星","uranus":"天王星","pluto":"冥王星","haumea_moon":"ハウメア","eris":"エリス"}
SRCM="NASA「Moons: Facts」、国際天文学連合（IAU）の命名、ギリシャ・ローマ神話ほか。"
def mn(key,name,lat,ch,col,parent,year,who,size,short,hook,lead,secs,card1,rel,prompt,sym,en,th,keys,kind="衛星",src=SRCM):
    id=key+"_moon" if kind=="衛星" else key
    nm=name if name not in _names else f"{name}（{PN[parent]}の衛星）"
    pf=[["分類",f"{PN[parent]}の衛星" if kind=="衛星" else "準惑星"]]
    f=pf+[["発見",f"{year}年、{who}"]]+([["大きさ",size]] if size else [])
    tg=["惑星（太陽系の天体）",kind]+([f"{PN[parent]}の衛星"] if kind=="衛星" else ["太陽系外縁天体"])
    rr=[["太陽系","@@RPL"]]+[["ゆかりの存在",([[PN[parent],"まわりを回る天体",parent]] if kind=="衛星" else [])+rel]]
    add("惑星",id,"P1000",nm,lat,ch,col,short,keys,tg,f,hook,lead,secs,[card1]+keys,rr,src,prompt,sym,[en,th])
mn("phobos","フォボス","Phobos","恐","#8a6a5a","mars",1877,"アサフ・ホール","約22km","火星の二つの衛星のうち、大きく内側を回る衛星。",
 "名前は<strong>「恐怖」</strong>を意味する、火星の衛星です。","火星のまわりを1日に3回ほど回る、じゃがいものような形の小さな衛星です。名前はギリシャ神話の戦の神アレス（ローマのマルス）の息子で、「恐怖」を意味するポボスにちなみます。",
 [["少しずつ近づく衛星","フォボスは少しずつ火星に近づいていて、数千万年後には火星の重力でくだけるか、落ちてしまうと考えられています。"]],
 "変|変化|近づく運命|#8a6a5a",[["ダイモス","兄弟の衛星","deimos_moon"]],"the small potato-shaped moon Phobos with a large crater, orbiting close above the red planet Mars","恐怖の名","勇気","恐れ",["厄除け"])
mn("deimos","ダイモス","Deimos","怯","#a08a7a","mars",1877,"アサフ・ホール","約12km","火星の二つの衛星のうち、小さく外側を回る衛星。",
 "名前は<strong>「おびえ」</strong>を意味する、火星の小さな衛星です。","火星の外側を回る、とても小さな衛星です。名前はギリシャ神話の戦の神アレスの息子で、「おびえ・恐慌」を意味するデイモスにちなみます。兄弟のフォボスとともに、戦の神の戦車を引くともいわれました。",[],
 "静|静けさ|小さな月|#a08a7a",[["フォボス","兄弟の衛星","phobos_moon"]],"the tiny smooth moon Deimos glowing faintly far above Mars","おびえの名","安らぎ","恐れ",["厄除け"])
G="ガリレオ・ガリレイ"
mn("io","イオ","Io","火","#e0c040","jupiter",1610,G,"約3,640km","太陽系でもっとも火山活動がさかんな、木星の衛星。",
 "太陽系でいちばん<strong>火山が活発</strong>な天体です。","ガリレオが見つけた木星の四大衛星（ガリレオ衛星）の一つです。木星の強い引力で内部が熱くなり、400以上の活火山から噴煙が上がっています。名前はゼウスに愛され、女神ヘラの目をのがれるため雌牛の姿に変えられた女性イオにちなみます。",[],
 "熱|情熱|燃える大地|#e0c040",[["ゼウス","名前のもとの神話の神","zeus"],["ヘラ","イオを追った女神","hera"],["エウロパ","ガリレオ衛星","europa_moon"]],"the yellow volcanic moon Io with sulfur plumes erupting into space, Jupiter looming behind","火山","変化・再生","怒り",["勝運"])
mn("europa","エウロパ","Europa","氷","#d0c0a0","jupiter",1610,G,"約3,120km","氷の下に海があると考えられている、木星の衛星。",
 "氷の下に<strong>大きな海</strong>があると考えられる衛星です。","ガリレオ衛星の一つで、表面は氷におおわれ、その下には液体の水の海があると考えられています。生命がいる可能性がある天体として注目されています。名前は白い牡牛に姿を変えたゼウスにさらわれた王女エウロペにちなみ、「ヨーロッパ」の語源とも同じです。",[],
 "浄|浄化|氷の下の海|#d0c0a0",[["ゼウス","名前のもとの神話の神","zeus"],["牡牛座","ゼウスが化けた牡牛","taurus"],["イオ","ガリレオ衛星","io_moon"]],"the icy moon Europa with a cracked white and brown surface, a hidden ocean glowing faintly beneath","氷の海","浄化","迷い",["未来"])
mn("ganymede","ガニメデ","Ganymede","大","#a09a8a","jupiter",1610,G,"約5,270km","太陽系でいちばん大きな衛星。",
 "惑星の水星より大きい、<strong>太陽系最大の衛星</strong>です。","木星のガリレオ衛星の一つで、直径は水星よりも大きく、太陽系の衛星の中でいちばん大きな天体です。衛星としてはめずらしく自分の磁場をもっています。名前はゼウスの鷲に天へ連れていかれ、神々の酒をつぐ役目をした美少年ガニュメデスにちなみます。",[],
 "大|大きな器|ゆたかな力|#a09a8a",[["わし座","ガニュメデスをさらった鷲","aquila_con"],["ゼウス","名前のもとの神話の神","zeus"],["カリスト","ガリレオ衛星","callisto_moon"]],"the giant moon Ganymede with grooved bright and dark terrain, Jupiter in the background","最大の衛星","豊かさ","おごり",["開運"])
mn("callisto","カリスト","Callisto","傷","#6a6a6a","jupiter",1610,G,"約4,820km","表面がクレーターでおおわれた、木星の衛星。",
 "太陽系で最も<strong>クレーターの多い</strong>天体の一つです。","ガリレオ衛星のうちいちばん外側を回る衛星で、表面はびっしりとクレーターでおおわれています。数十億年ほとんど変わらない、古い表面をもつと考えられています。名前はゼウスに愛され、熊に変えられたニンフのカリストにちなみます。",[],
 "耐|ねばり強さ|古い傷をかかえて|#6a6a6a",[["おおぐま座","熊にされたカリストの星座","ursamajor_con"],["ゼウス","名前のもとの神話の神","zeus"],["ガニメデ","ガリレオ衛星","ganymede_moon"]],"the dark heavily cratered moon Callisto, ancient and silent, Jupiter beyond","クレーター","安らぎ","悲しみ",["心の安らぎ"])
mn("amalthea","アマルテア","Amalthea","赤","#c0603a","jupiter",1892,"エドワード・エマーソン・バーナード","約170km（長いところ）","木星のすぐ近くを回る、赤い色の衛星。",
 "太陽系で<strong>いちばん赤い</strong>天体の一つです。","木星のすぐ内側を回る小さな衛星で、ガリレオ衛星のあとに初めて見つかった木星の衛星です。表面は赤みがかっています。名前は、幼いゼウスに乳を与えて育てたヤギ（またはニンフ）のアマルテイアにちなみます。",[],
 "育|はぐくみ|育ての親|#c0603a",[["ゼウス","育てた神","zeus"],["ぎょしゃ座","ヤギの星カペラ","auriga_con"]],"the small reddish elongated moon Amalthea racing close to Jupiter's cloud tops","赤い衛星","愛・ご縁","孤独",["健康"])
mn("himalia","ヒマリア","Himalia","粉","#9a8a7a","jupiter",1904,"チャールズ・パーライン","約140km","木星の外側を回る衛星群でいちばん大きな衛星。",
 "木星の外側の<strong>衛星の群れ</strong>をまとめる衛星です。","木星から遠くはなれた軌道を回る衛星の中でいちばん大きく、同じような軌道を回る衛星の仲間（ヒマリア群）の代表です。名前はロドス島のニンフで、ゼウスとの間に三人の息子を生んだヒマリアにちなみます。",[],
 "群|仲間|群れをまとめる|#9a8a7a",[["エララ","同じヒマリア群の衛星","elara_moon"],["リシテア","同じヒマリア群の衛星","lysithea_moon"]],"the irregular gray moon Himalia far from Jupiter, small companion moons around","粉ひき","豊かさ","孤独",["商売繁盛"])
mn("elara","エララ","Elara","群","#8a8a7a","jupiter",1905,"チャールズ・パーライン","約80km","ヒマリア群に属する、木星の衛星。",
 "ヒマリアの仲間として回る<strong>木星の衛星</strong>です。","ヒマリアと似た軌道を回る、ヒマリア群の衛星です。名前はゼウスとの間に巨人ティテュオスを生んだ女性エララにちなみます。",[],
 "群|仲間|ともに回る|#8a8a7a",[["ヒマリア","同じ群の衛星","himalia_moon"]],"a small irregular moon Elara drifting in the dark far from Jupiter","群れ","愛・ご縁","孤独",["縁結び"])
mn("pasiphae","パシファエ","Pasiphae","逆","#7a6a8a","jupiter",1908,"フィリベール・ジャック・メロッテ","約60km","木星の自転と逆向きに回る衛星群の代表。",
 "木星の自転と<strong>逆向き</strong>に回る衛星です。","木星から遠い軌道を、惑星の自転と逆向き（逆行）に回る衛星の仲間（パシファエ群）の代表です。名前はクレタ王ミノスの妻で、ミノタウロスの母パシパエにちなみます。",[],
 "変|変化|流れに逆らう|#7a6a8a",[["ミノス","夫","minos"],["ミノタウロス","子","minotaur"],["シノーペ","逆行する衛星","sinope_moon"]],"a dark small moon Pasiphae orbiting backwards far from Jupiter","逆行","変化・再生","執着",["厄除け"])
mn("sinope","シノーペ","Sinope","拒","#6a7a8a","jupiter",1914,"セス・ニコルソン","約35km","木星のまわりを逆向きに回る遠い衛星。",
 "神の求愛をかわした<strong>知恵</strong>の名をもつ衛星です。","木星から遠い軌道を逆向きに回る衛星です。名前はギリシャ神話のニンフのシノペにちなみ、ゼウスに「望みを何でもかなえる」と約束させ、永遠に乙女のままでいることを望んで求愛をかわしたと語られます。",[],
 "知|知恵|しなやかにかわす|#6a7a8a",[["ゼウス","求愛した神","zeus"],["パシファエ","逆行する衛星","pasiphae_moon"]],"a tiny dark moon Sinope tracing a distant backward orbit around Jupiter","乙女の誓い","知恵","執着",["学業"])
mn("lysithea","リシテア","Lysithea","糸","#8a9a8a","jupiter",1938,"セス・ニコルソン","約40km","ヒマリア群に属する木星の小さな衛星。",
 "ヒマリア群の<strong>小さな衛星</strong>です。","ヒマリアと似た軌道を回る、ヒマリア群の小さな衛星です。名前はギリシャ神話でゼウスに愛された女性の一人の名からとられています。",[],
 "群|仲間|ともに回る|#8a9a8a",[["ヒマリア","同じ群の衛星","himalia_moon"]],"a small gray moon Lysithea in the darkness beyond Jupiter","小さな光","安らぎ","孤独",["心の安らぎ"])
mn("carme","カルメ","Carme","群","#7a7a9a","jupiter",1938,"セス・ニコルソン","約46km","木星を逆向きに回る衛星群（カルメ群）の代表。",
 "逆向きに回る<strong>カルメ群</strong>の代表の衛星です。","木星を逆向きに回る衛星の仲間（カルメ群）の中でいちばん大きな衛星です。名前はゼウスとの間に、クレタの女神ブリトマルティスを生んだニンフのカルメにちなみます。",[],
 "群|仲間|群れをまとめる|#7a7a9a",[["パシファエ","逆行する衛星","pasiphae_moon"],["アナンケ","逆行する衛星","ananke_moon"]],"a dim small moon Carme circling Jupiter in a retrograde orbit with its family","衛星の群れ","愛・ご縁","孤独",["縁結び"])
mn("ananke","アナンケ","Ananke","必","#5a5a7a","jupiter",1951,"セス・ニコルソン","約28km","木星を逆向きに回る衛星群（アナンケ群）の代表。",
 "名前は<strong>「必然」</strong>を意味する木星の衛星です。","木星を逆向きに回る衛星の仲間（アナンケ群）の代表です。名前はギリシャ神話で、どうしても避けられない「必然」をあらわす女神アナンケにちなみ、運命の三女神モイライの母ともされます。",[],
 "未来",[["モイライ（運命の三女神）","娘とされる女神たち","moirai"],["カルメ","逆行する衛星","carme_moon"]],"a small dark moon Ananke on a distant backward path, threads of fate faintly glowing","必然の糸","変化・再生","執着",["未来"])
mn("leda","レダ","Leda","白","#d0d0e0","jupiter",1974,"チャールズ・コワル","約20km","ヒマリア群に属する、木星のとても小さな衛星。",
 "白鳥の神話の名をもつ<strong>小さな衛星</strong>です。","ヒマリア群に属する、とても小さな木星の衛星です。名前は白鳥に姿を変えたゼウスに愛されたスパルタの王妃レダにちなみ、ふたご座のカストルとポルックスの母とされます。",[],
 "縁結び",[["はくちょう座","ゼウスが化けた白鳥","cygnus_con"],["カストル","子","castor"],["ポルックス","子","pollux"]],"a tiny pale moon Leda with a faint swan-shaped glow far from Jupiter","白鳥","愛・ご縁","孤独",["縁結び"])
mn("thebe","テーベ","Thebe","輪","#b07a5a","jupiter",1979,"ボイジャー1号の画像（スティーブン・シノット）","約100km（長いところ）","木星の薄い環の中を回る、内側の衛星。",
 "木星の<strong>うすい環</strong>のもとになっている衛星です。","木星のすぐ近くを回る小さな衛星で、探査機ボイジャー1号の画像から見つかりました。表面からまき上がったちりが、木星のうすい環の一部をつくっています。名前はゼウスに愛されたニンフのテーベにちなみます。",[],
 "繋|つながり|環をつくる|#b07a5a",[["アマルテア","となりの内側の衛星","amalthea_moon"]],"a small reddish moon Thebe shedding fine dust into Jupiter's faint gossamer ring","ちりの環","愛・ご縁","孤独",["縁結び"])
mn("adrastea","アドラステア","Adrastea","速","#9a8a7a","jupiter",1979,"ボイジャー2号の画像（デビッド・ジューイット）","約16km","木星のいちばん内側近くを回る、とても小さな衛星。",
 "木星の<strong>環のすぐそば</strong>を回る衛星です。","木星のメインリングのふちを回る、とても小さな衛星です。1日もかからず木星を一周します。名前は幼いゼウスを育てたニンフのアドラステイアにちなみます。",[],
 "育|はぐくみ|幼い神を守る|#9a8a7a",[["アドラステイア","名前のもとの女神","adrasteia"],["メティス","となりの内側の衛星","metis_moon"]],"a tiny moon Adrastea skimming the edge of Jupiter's main ring","環のふち","守護","迷い",["厄除け"])
mn("metis","メティス","Metis","知","#8a7a9a","jupiter",1979,"ボイジャー1号の画像（スティーブン・シノット）","約43km（長いところ）","木星のいちばん内側を回る衛星。",
 "木星の<strong>いちばん内側</strong>を回る衛星です。","木星のメインリングの中を回る、いちばん内側の衛星で、約7時間で木星を一周します。名前はゼウスの最初の妻で、知恵の女神メティスにちなみます。",[],
 "学業",[["メティス","名前のもとの女神","metis"],["アドラステア","となりの内側の衛星","adrastea_moon"]],"the small moon Metis racing inside Jupiter's main ring, glimmering","知恵","知恵","迷い",["学業"])
mn("callirrhoe","カリロエ","Callirrhoe","流","#7a9ab0","jupiter","1999（2000年に衛星と確認）","スペースウォッチ計画","約9km","木星の遠くを逆向きに回る、小さな衛星。",
 "<strong>美しい流れ</strong>の名をもつ木星の衛星です。","はじめは小惑星として見つかり、のちに木星の衛星だとわかった小さな天体です。名前はギリシャ神話の川の神アケロオスの娘で、「美しく流れるもの」という意味のカリロエにちなみます。",[],
 "流|流れ|しなやかに進む|#7a9ab0",[["パシファエ","同じ群の衛星","pasiphae_moon"]],"a tiny distant moon Callirrhoe gleaming faintly in a backward orbit around Jupiter","美しい流れ","安らぎ","迷い",["心の安らぎ"])
mn("themisto","テミスト","Themisto","失","#8a8aa0","jupiter","1975（2000年に再発見）","チャールズ・コワル（再発見はスコット・シェパードら）","約8km","一度見失われ、25年後に再発見された木星の衛星。",
 "一度見失われ、<strong>再び見つかった</strong>衛星です。","1975年に見つかったものの、その後見失われ、2000年に再発見された木星の小さな衛星です。名前はギリシャ神話でゼウスに愛されたニンフのテミストにちなみます。",[],
 "再|再会|もう一度見つかる|#8a8aa0",[["ヒマリア","木星の衛星","himalia_moon"]],"a tiny moon Themisto rediscovered as a faint dot near Jupiter, telescope lines","再発見","変化・再生","迷い",["願いごと"])
H="ウィリアム・ハーシェル";C="ジョヴァンニ・ドメニコ・カッシーニ"
mn("mimas","ミマス","Mimas","眼","#c0c0c0","saturn",1789,H,"約400km","大きなクレーターが目立つ、土星の衛星。",
 "大きな<strong>クレーター</strong>が目のように見える衛星です。","土星の大きな衛星のうち、いちばん内側を回る衛星です。直径の3分の1ほどもある巨大なクレーター「ハーシェル」があり、大きな目のように見えます。名前はギリシャ神話の巨人族ギガースの一人ミマスにちなみます。",[],
 "眼|見る力|大きな目|#c0c0c0",[["エンケラドゥス","となりの衛星","enceladus_moon"]],"the small icy moon Mimas with an enormous crater like a single eye, Saturn's rings behind","大きな目","直感","おごり",["未来"])
mn("enceladus","エンケラドゥス","Enceladus","泉","#f0f8ff","saturn",1789,H,"約500km","氷の噴水をふき上げる、真っ白な土星の衛星。",
 "南極から<strong>氷の噴水</strong>をふき上げる衛星です。","太陽系でいちばん白く光を反射する天体の一つで、南極付近の割れ目から水蒸気や氷のつぶを宇宙へふき上げています。氷の下には海があると考えられ、生命の可能性が注目されています。名前はギリシャ神話の巨人ギガースの一人エンケラドスにちなみます。",[],
 "浄|浄化|わき出る泉|#f0f8ff",[["ミマス","となりの衛星","mimas_moon"],["タイタン","土星最大の衛星","titan_moon"]],"the brilliant white icy moon Enceladus spraying geysers of ice from its south pole into space, Saturn behind","氷の噴水","浄化","迷い",["健康","心の安らぎ"])
mn("tethys","テティス","Tethys","海","#d0d8e0","saturn",1684,C,"約1,060km","大きな谷とクレーターをもつ、氷の土星の衛星。",
 "海の女神の名をもつ<strong>氷の衛星</strong>です。","ほとんどが氷でできた土星の衛星で、巨大なクレーター「オデュッセウス」と、長さ2,000kmにもなる大峡谷「イタカ谷」があります。名前はティタン族の海の女神テテュスにちなみます。海の娘のテティスとは別の存在です。",[],
 "海|ひろい心|海の女神|#d0d8e0",[["テレスト","同じ軌道の衛星","telesto_moon"],["カリプソ","同じ軌道の衛星","calypso_moon"]],"the icy moon Tethys with a huge crater and a long canyon, Saturn's rings glowing","大峡谷","安らぎ","迷い",["心の安らぎ"])
mn("dione","ディオネ","Dione","氷","#c0c8d0","saturn",1684,C,"約1,120km","氷の断崖の筋が走る、土星の衛星。",
 "表面に<strong>氷の断崖</strong>の筋が走る衛星です。","土星の中くらいの大きさの衛星で、表面には明るい筋のような氷の断崖が走っています。名前は、ホメロスの詩で女神アフロディテの母とされたディオネにちなみます。",[],
 "愛|愛情|母のやさしさ|#c0c8d0",[["アフロディテ","娘とされる女神","aphrodite"],["ヘレネ","同じ軌道の衛星","helene_moon"]],"the icy moon Dione with bright wispy ice cliffs across its surface, Saturn behind","氷の筋","愛・ご縁","悲しみ",["縁結び"])
mn("rhea","レア","Rhea","母","#b0b0b0","saturn",1672,C,"約1,530km","土星で2番目に大きな衛星。",
 "神々の母の名をもつ、<strong>土星第2の衛星</strong>です。","土星の衛星の中でタイタンの次に大きな衛星で、ほとんどが氷でできています。名前はクロノス（ローマのサトゥルヌス＝土星）の妻で、ゼウスら神々の母であるレアにちなみます。",[],
 "育|はぐくみ|神々の母|#b0b0b0",[["レア","名前のもとの女神","rhea"],["クロノス","夫","cronus"],["タイタン","土星最大の衛星","titan_moon"]],"the large icy moon Rhea with ancient craters, Saturn's rings in the background","母の衛星","守護","悲しみ",["健康","縁結び"])
mn("titan","タイタン","Titan","霧","#d0a050","saturn",1655,"クリスティアーン・ホイヘンス","約5,150km","厚い大気とメタンの湖をもつ、土星最大の衛星。",
 "厚い大気と<strong>メタンの湖</strong>をもつ衛星です。","土星最大の衛星で、太陽系の衛星ではガニメデに次ぐ大きさです。衛星としてはめずらしく厚い大気をもち、地表には液体のメタンやエタンの湖や川があります。2005年には探査機ホイヘンスが着陸しました。名前は神々の前の世代の巨神族ティタンにちなみます。",[],
 "神|神秘|霧のベール|#d0a050",[["クロノス","ティタン族","cronus"],["レア","ティタン族","rhea"],["土星","まわりを回る惑星","saturn"]],"the hazy orange moon Titan with methane lakes glimpsed through thick clouds, Saturn beyond","オレンジの霧","変化・再生","迷い",["未来"])
mn("hyperion","ヒペリオン","Hyperion","海","#b0906a","saturn",1848,"ウィリアム・ボンドとジョージ・ボンド、ウィリアム・ラッセル","約270km（長いところ）","スポンジのような姿の、ふぞろいな形の土星の衛星。",
 "<strong>スポンジ</strong>のような姿の衛星です。","土星の衛星で、深いくぼみがたくさんあるスポンジのような見た目をしています。ふぞろいな形のため、自転がふらふらと不規則に変わります。名前はティタン族の光の神ヒュペリオンにちなみます。",[],
 "遊|遊び心|ふしぎな形|#b0906a",[["ヒュペリオン","名前のもとの神","hyperion"],["タイタン","となりの大きな衛星","titan_moon"]],"the sponge-like irregular moon Hyperion tumbling chaotically near Saturn","スポンジ","遊び心","迷い",["開運"])
mn("iapetus","イアペトゥス","Iapetus","陰","#7a6a5a","saturn",1671,C,"約1,470km","半分が白く半分が黒い、ふしぎな土星の衛星。",
 "<strong>白と黒のツートン</strong>の衛星です。","土星の大きな衛星で、公転の進む側の半球はまっ黒、反対側は白く明るいという、二つの色をもつふしぎな衛星です。赤道にそって高い山脈がのびています。名前はティタン族の神イアペトスにちなみます。",[],
 "和|調和|光と影|#7a6a5a",[["イアペトス","名前のもとの神","iapetus"],["フェーベ","黒いちりのもととされる衛星","phoebe_moon"]],"the two-toned moon Iapetus, one hemisphere dark as coal and the other bright white, with an equatorial ridge","光と影","安らぎ","迷い",["心の安らぎ"])
mn("phoebe","フェーベ","Phoebe","逆","#4a4a4a","saturn",1899,"ウィリアム・ヘンリー・ピッカリング","約210km","土星を逆向きに回る、黒い遠い衛星。",
 "写真で見つかった<strong>初めての衛星</strong>です。","土星から遠くはなれて、逆向きに回る黒っぽい衛星です。写真乾板の観測で見つかった最初の衛星です。太陽系の外側から来て、土星にとらえられた天体と考えられています。名前はティタン族の女神ポイベにちなみます。",[],
 "変|変化|遠くから来た|#4a4a4a",[["ポイベー","名前のもとの女神","phoebe"],["イアペトゥス","黒いちりを受ける衛星","iapetus_moon"]],"the dark cratered moon Phoebe orbiting Saturn backwards far away, faint dusty ring","黒い衛星","変化・再生","孤独",["厄除け"])
mn("janus","ヤヌス","Janus","双","#a0a0b0","saturn",1966,"オードワン・ドルフュス","約180km（長いところ）","エピメテウスと軌道を入れかえる、土星の衛星。",
 "となりの衛星と<strong>軌道を入れかえる</strong>衛星です。","土星の衛星で、ほとんど同じ軌道を回るエピメテウスと、約4年ごとに近づいて内側と外側を入れかえるふしぎな動きをします。名前は二つの顔をもつローマの門の神ヤヌスにちなみます。",[],
 "変|変化|入れかわる|#a0a0b0",[["ヤヌス","名前のもとの神","janus"],["エピメテウス","軌道を入れかえる衛星","epimetheus_moon"]],"two small moons Janus and Epimetheus swapping orbits beside Saturn's rings","二つの顔","変化・再生","迷い",["縁結び"])
mn("epimetheus","エピメテウス","Epimetheus","後","#9a9aa0","saturn","1966（1978年に別の衛星と確認）","リチャード・ウォーカーほか","約130km（長いところ）","ヤヌスと軌道を入れかえる、土星の衛星。",
 "ヤヌスと<strong>軌道をゆずりあう</strong>衛星です。","ヤヌスとほとんど同じ軌道を回る土星の衛星で、約4年ごとに軌道を入れかえます。はじめはヤヌスと同じ衛星だと思われていました。名前はプロメテウスの弟で、「あとで考える者」という意味のエピメテウスにちなみます。",[],
 "縁結び",[["ヤヌス","軌道を入れかえる衛星","janus_moon"],["プロメテウス","兄","prometheus"]],"the small moon Epimetheus near its twin-like companion Janus beside Saturn's rings","あとで考える","愛・ご縁","怠け",["縁結び"])
mn("helene","ヘレネ","Helene","美","#e0d0e0","saturn",1980,"ピエール・ラク、ジャン・ルカシュー","約36km（長いところ）","ディオネと同じ軌道を回る、小さな土星の衛星。",
 "ディオネと<strong>同じ軌道</strong>をめぐる小さな衛星です。","ディオネと同じ軌道上を、ディオネの前方60度の位置を保って回る小さな衛星（トロヤ衛星）です。名前はトロイア戦争のきっかけとなった絶世の美女ヘレネにちなみ、ディオネの孫にあたるともいわれます。",[],
 "美|美しさ|伝説の美女|#e0d0e0",[["ディオネ","同じ軌道の衛星","dione_moon"],["ゼウス","父とされる神","zeus"]],"a tiny moon Helene leading the icy moon Dione along the same orbit around Saturn","美の名","愛・ご縁","嫉妬",["縁結び"])
mn("telesto","テレスト","Telesto","極","#d0e0e0","saturn",1980,"ブラッドフォード・スミスら","約25km（長いところ）","テティスと同じ軌道を前を行く、小さな衛星。",
 "テティスの<strong>前を進む</strong>小さな衛星です。","テティスと同じ軌道上で、テティスの前方を回る小さなトロヤ衛星です。うしろを回るカリプソと対になっています。名前は海の神オケアノスの娘たちの一人テレストにちなみます。",[],
 "導|導き|先を行く|#d0e0e0",[["テティス","同じ軌道の衛星","tethys_moon"],["カリプソ","対になる衛星","calypso_moon"]],"a tiny smooth moon Telesto leading the icy moon Tethys around Saturn","先導","直感","迷い",["開運"])
mn("calypso","カリプソ","Calypso","隠","#d0d8f0","saturn",1980,"ダン・パスクら","約30km（長いところ）","テティスと同じ軌道をうしろからついていく、小さな衛星。",
 "テティスの<strong>うしろをついていく</strong>小さな衛星です。","テティスと同じ軌道上で、テティスの後方を回る小さなトロヤ衛星です。名前はホメロスの『オデュッセイア』で、英雄オデュッセウスを7年間島に引きとめたニンフのカリュプソにちなみます。",[],
 "縁結び",[["テティス","同じ軌道の衛星","tethys_moon"],["テレスト","対になる衛星","telesto_moon"]],"a small bright moon Calypso trailing the icy moon Tethys along its orbit around Saturn","かくす者","愛・ご縁","執着",["縁結び"])
mn("atlas","アトラス","Atlas","皿","#c0b0a0","saturn",1980,"ボイジャー1号の画像（リチャード・テリル）","約40km（長いところ）","空飛ぶ円盤のような形をした、土星の小さな衛星。",
 "<strong>空飛ぶ円盤</strong>のような形の衛星です。","土星のA環のすぐ外側を回る小さな衛星で、赤道のまわりにちりが積もった、空飛ぶ円盤やラビオリのような形をしています。名前は天をささえる巨神アトラスにちなみます。",[],
 "支|支える力|天をささえる|#c0b0a0",[["アトラス","名前のもとの巨神","atlas"],["プロメテウス","環のそばの衛星","prometheus_moon"]],"a tiny flying-saucer-shaped moon Atlas skimming the outer edge of Saturn's A ring","円盤","守護","試練",["厄除け"])
mn("prometheus","プロメテウス","Prometheus","羊","#c0a080","saturn",1980,"ボイジャー1号の画像（スチュワート・コリンズら）","約140km（長いところ）","土星のF環を形づくる、羊飼い衛星。",
 "土星の環を見守る<strong>羊飼い衛星</strong>です。","土星のF環の内側を回り、外側のパンドラとともに環のちりを細くまとめる「羊飼い衛星」です。その重力で環にすじやねじれをつくっています。名前は人間に火を与えたティタンのプロメテウスにちなみます。",[],
 "守|守護|環を見守る|#c0a080",[["プロメテウス","名前のもとの神","prometheus"],["エピメテウス","弟の名の衛星","epimetheus_moon"]],"the elongated moon Prometheus shepherding the thin braided F ring of Saturn","羊飼い","守護","おごり",["厄除け"])
K="ジェラルド・カイパー";LA="ウィリアム・ラッセル"
mn("miranda","ミランダ","Miranda","崖","#a0b0c0","uranus",1948,K,"約470km","巨大な崖とつぎはぎのような地形をもつ、天王星の衛星。",
 "太陽系有数の<strong>巨大な崖</strong>をもつ衛星です。","天王星の五大衛星の中でいちばん内側を回る小さな衛星で、表面はつぎはぎのようなふしぎな地形です。ヴェローナ断崖は、太陽系で最も高い崖の一つとされます。名前はシェイクスピアの『テンペスト』の少女ミランダにちなみます。",[],
 "変|変化|つぎはぎの大地|#a0b0c0",[["アリエル","天王星の五大衛星","ariel_moon"],["天王星","まわりを回る惑星","uranus"]],"the patchwork moon Miranda with a towering cliff, Uranus glowing pale blue behind","大断崖","変化・再生","試練",["勝運"])
mn("ariel","アリエル","Ariel","光","#c0d0e0","uranus",1851,LA,"約1,160km","天王星の衛星の中でいちばん明るい衛星。",
 "天王星の衛星で<strong>いちばん明るい</strong>衛星です。","天王星の五大衛星の一つで、表面が新しく、光をよく反射します。たくさんの谷や断層が走っています。名前はシェイクスピアの『テンペスト』の空気の精エアリエル（アレキサンダー・ポープの詩にも登場）にちなみます。",[],
 "軽|軽やかさ|空気の精|#c0d0e0",[["ウンブリエル","同時に見つかった衛星","umbriel_moon"],["ミランダ","天王星の衛星","miranda_moon"]],"the bright moon Ariel with canyons and smooth valleys, an airy sprite-like glow, Uranus behind","空気の精","遊び心","怠け",["開運"])
mn("umbriel","ウンブリエル","Umbriel","陰","#4a4a5a","uranus",1851,LA,"約1,170km","天王星の大きな衛星でいちばん暗い衛星。",
 "天王星の衛星で<strong>いちばん暗い</strong>衛星です。","天王星の五大衛星の一つで、表面が暗く、古いクレーターにおおわれています。北極近くには、明るいリング状の地形「ワンダ」があります。名前はアレキサンダー・ポープの詩『髪盗人』に出てくる憂うつの精ウンブリエルにちなみます。",[],
 "静|静けさ|かげの中で|#4a4a5a",[["アリエル","同時に見つかった衛星","ariel_moon"]],"the dark ancient moon Umbriel with a bright ring-shaped feature, Uranus faintly glowing","かげ","安らぎ","悲しみ",["心の安らぎ"])
mn("titania","チタニア","Titania","妃","#b0b0c0","uranus",1787,H,"約1,580km","天王星最大の衛星。",
 "妖精の女王の名をもつ<strong>天王星最大</strong>の衛星です。","天王星の衛星の中でいちばん大きな衛星で、表面には大きな谷や断層があります。名前はシェイクスピアの『夏の夜の夢』に登場する妖精の女王ティターニアにちなみます。",[],
 "王|気品|妖精の女王|#b0b0c0",[["オベロン","妖精の王の名の衛星","oberon_moon"],["天王星","まわりを回る惑星","uranus"]],"the large gray moon Titania with long canyons, a fairy-queen glow, Uranus in the background","妖精の女王","愛・ご縁","おごり",["縁結び"])
mn("oberon","オベロン","Oberon","王","#9a8a8a","uranus",1787,H,"約1,520km","天王星の大きな衛星のうち、いちばん外側を回る衛星。",
 "妖精の王の名をもつ<strong>天王星の衛星</strong>です。","天王星の五大衛星のうち、いちばん外側を回る衛星です。古いクレーターが多く、高い山もあります。名前はシェイクスピアの『夏の夜の夢』に登場する妖精の王オーベロンにちなみます。",[],
 "王|気品|妖精の王|#9a8a8a",[["チタニア","妖精の女王の名の衛星","titania_moon"],["天王星","まわりを回る惑星","uranus"]],"the cratered moon Oberon with dark-floored craters, a regal fairy-king aura, Uranus beyond","妖精の王","守護","おごり",["開運"])
mn("charon","カロン","Charon","渡","#9a8a8a","pluto",1978,"ジェームズ・クリスティー","約1,210km","冥王星の半分ほどの大きさをもつ、冥王星最大の衛星。",
 "冥王星と<strong>向かい合って回る</strong>大きな衛星です。","冥王星の直径の半分ほどもある大きな衛星で、冥王星とカロンはいつも同じ面を向け合ったまま回っています。北極付近には赤茶色の「モルドール斑」があります。名前は冥界の川で死者を船で渡す渡し守カロンにちなみます。",[],
 "渡|橋渡し|向こう岸へ|#9a8a8a",[["冥王星","向かい合って回る準惑星","pluto"],["ハデス","冥界の王","hades"],["ステュクス","冥界の川の名の衛星","styx_moon"]],"the moon Charon with a reddish polar cap, facing Pluto across dark space, a ferryman's lantern-like glow","渡し舟","変化・再生","恐れ",["心の安らぎ"])
P5="ハッブル宇宙望遠鏡の観測チーム"
mn("nix","ニクス","Nix","夜","#5a5a7a","pluto",2005,P5,"約50km（長いところ）","冥王星の小さな衛星の一つ。",
 "夜の女神の名をもつ<strong>冥王星の衛星</strong>です。","冥王星のまわりを回る小さな衛星の一つで、ヒドラとともに見つかりました。名前は夜の女神ニュクスにちなみ、渡し守カロンの母とされます。冥王星を調べた探査機ニュー・ホライズンズにちなみ、頭文字を「N」にしたともいわれます。",[],
 "安|心の安らぎ|夜のしずけさ|#5a5a7a",[["ニュクス","名前のもとの女神","nyx"],["カロン","子とされる渡し守の衛星","charon_moon"],["ヒドラ","同時に見つかった衛星","hydra_moon"]],"the tiny moon Nix glimmering in the deep night around distant Pluto","夜","安らぎ","恐れ",["心の安らぎ"])
mn("hydra","ヒドラ","Hydra","蛇","#6a8a7a","pluto",2005,P5,"約50km（長いところ）","冥王星のいちばん外側を回る衛星の一つ。",
 "九つの頭の大蛇の名をもつ<strong>冥王星の衛星</strong>です。","冥王星の小さな衛星の一つで、ニクスとともに見つかりました。名前は冥界の入り口を守ったともいわれる九つの頭の大蛇ヒュドラにちなみます。探査機ニュー・ホライズンズにちなみ、頭文字を「H」にしたともいわれます。",[],
 "守|守護|入り口を守る|#6a8a7a",[["ヒュドラ","名前のもとの大蛇","hydra"],["ニクス","同時に見つかった衛星","nix_moon"]],"the small elongated moon Hydra in the outer dark around Pluto","大蛇","守護","恐れ",["厄除け"])
mn("kerberos","ケルベロス","Kerberos","犬","#5a4a4a","pluto",2011,P5,"約19km（長いところ）","冥王星の小さな衛星の一つ。",
 "冥界の番犬の名をもつ<strong>冥王星の衛星</strong>です。","2011年に見つかった冥王星の小さな衛星です。名前は冥界の入り口を守る三つの頭の番犬ケルベロスにちなみます。",[],
 "守|守護|冥界の番犬|#5a4a4a",[["ケルベロス","名前のもとの番犬","cerberus"],["ステュクス","冥王星の衛星","styx_moon"]],"a tiny double-lobed moon Kerberos guarding the dark near Pluto","番犬","守護","恐れ",["厄除け"])
mn("styx","ステュクス","Styx","川","#3a3a5a","pluto",2012,P5,"約16km（長いところ）","冥王星のいちばん小さな衛星の一つ。",
 "冥界の川の名をもつ<strong>冥王星の衛星</strong>です。","2012年に見つかった、冥王星の衛星の中でいちばん小さな衛星の一つです。名前は冥界を流れる川ステュクスと、その川の女神にちなみます。神々はこの川にかけて誓いを立てたといわれます。",[],
 "誓|誓い|破れない約束|#3a3a5a",[["カロン","冥界の渡し守の衛星","charon_moon"],["ハデス","冥界の王","hades"]],"a tiny dim moon Styx drifting like a dark river of light near Pluto","冥界の川","守護","うそ",["願いごと"])
SRCD="国際天文学連合（IAU）の命名、NASAの資料、ハワイ・ラパヌイ・ギリシャの神話。"
mn("haumea","ハウメア","Haumea","卵","#e0e0f0","eris","2004〜2005","マイケル・ブラウンらのチーム、ホセ・ルイス・オルティスらのチーム","長いところ約2,000km","ラグビーボールのような形で高速で自転する準惑星。",
 "ラグビーボールのような形の<strong>準惑星</strong>です。","海王星より遠くを回る準惑星で、約4時間という非常に速い自転のため、細長い卵のような形をしています。2017年には環があることもわかりました。名前はハワイの出産と豊かさの女神ハウメアにちなみ、二つの衛星はその娘たちの名前です。",[],
 "健康",[["ヒイアカ","名前のもとの女神の娘","hiiaka"],["ヒイアカ","ハウメアの衛星","hiiaka_moon"],["ナマカ","ハウメアの衛星","namaka_moon"],["冥王星","同じ準惑星","pluto"]],"the elongated egg-shaped dwarf planet Haumea spinning rapidly with a thin ring and two small moons","卵形","変化・再生","迷い",["健康","縁結び"],kind="準惑星",src=SRCD)
mn("makemake","マケマケ","Makemake","鳥","#d08a6a","eris",2005,"マイケル・ブラウンらのチーム","約1,430km","イースター島の創造神の名をもつ、太陽系外縁の準惑星。",
 "イースター島の<strong>創造神</strong>の名をもつ準惑星です。","海王星より遠くを回る赤みがかった準惑星です。イースター（復活祭）のすぐあとに見つかったことから、イースター島（ラパヌイ）の人々の創造神で、鳥人信仰とも結びつくマケマケの名がつけられました。",[],
 "変|はじまり|命をつくる|#d08a6a",[["冥王星","同じ準惑星","pluto"],["エリス","同じ準惑星","eris"],["ハウメア","同じ準惑星","haumea"]],"the reddish dwarf planet Makemake in the cold distant Kuiper belt, a faint bird-man motif in the stars","鳥人","変化・再生","孤独",["未来"],kind="準惑星",src=SRCD)
mn("dysnomia","ディスノミア","Dysnomia","乱","#5a4a6a","eris",2005,"マイケル・ブラウンらのチーム","約700km","準惑星エリスのただ一つの衛星。",
 "争いの女神エリスの<strong>娘</strong>の名をもつ衛星です。","準惑星エリスのまわりを回るただ一つの衛星です。名前は争いの女神エリスの娘で、「無法」をあらわす女神デュスノミアにちなみます。この衛星の動きから、エリスの重さがはかられました。",[],
 "正|秩序|乱れをととのえる|#5a4a6a",[["エリス","母星の準惑星","eris"]],"the dark moon Dysnomia circling the bright distant dwarf planet Eris","無法","守護","怒り",["厄除け"],src=SRCD)
mn("hiiaka","ヒイアカ","Hiʻiaka","踊","#e0a0b0","haumea",2005,"マイケル・ブラウンらのチーム","約300km（推定）","準惑星ハウメアの大きいほうの衛星。",
 "ハワイの女神の名をもつ<strong>ハウメアの衛星</strong>です。","準惑星ハウメアを回る二つの衛星のうち、大きく外側を回る衛星です。名前はハウメアの娘で、フラの踊りの守り神とされるヒイアカにちなみます。",[],
 "楽|喜び|フラの踊り|#e0a0b0",[["ヒイアカ","名前のもとの女神","hiiaka"],["ナマカ","姉妹の衛星","namaka_moon"]],"a small icy moon Hiiaka circling the egg-shaped dwarf planet Haumea, hula-like swirling light","フラ","遊び心","孤独",["縁結び"],src=SRCD)
mn("namaka","ナマカ","Nāmaka","波","#4a8ab0","haumea",2005,"マイケル・ブラウンらのチーム","約170km（推定）","準惑星ハウメアの小さいほうの衛星。",
 "海の精の名をもつ<strong>ハウメアの衛星</strong>です。","準惑星ハウメアを回る二つの衛星のうち、小さく内側を回る衛星です。名前はハウメアの娘で、海の精とされるナマカにちなみます。ナマカは火山の女神ペレと争った姉ともいわれます。",[],
 "海|海の力|寄せる波|#4a8ab0",[["ペレ","争ったとされる妹","pele"],["ヒイアカ","姉妹の衛星","hiiaka_moon"]],"a small moon Namaka near the dwarf planet Haumea, wave-like patterns of light","波","変化・再生","怒り",["厄除け"],src=SRCD)
