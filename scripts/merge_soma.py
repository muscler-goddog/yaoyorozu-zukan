# チャンドラ（chandra, G20220）にソーマ（soma, G20270）を統合する。2026-12-03 ユーザー指示。
# ソーマの項目を削除し、記述はチャンドラに移す。G20270 は欠番とし、再利用しない。
p = '/home/claude/amaterasu.html'
s = open(p).read()

def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)

# 1. ソーマの本体（1行）を削除
i = s.index('\n{"id": "soma", ')
j = s.index('\n', i + 1)
line = s[i:j]
assert line.endswith('},') and line.count('"id": ') == 1
s = s[:i] + s[j:]

# 2. 付随データを削除
rep('"soma": "神酒の杯", ', '')
rep('"soma": [["癒やし", "変化・再生"], []], ', '')
rep('"soma":"G20270",', '')
rep('soma:()=>kz("soma","#0c0a08","#3a2c1c","#f8ecd8","酒"),\n', '')

# 3. チャンドラに、ソーマの項目にあった記述を移す
i = s.index('{"id": "chandra", ')
j = s.index('\n', i)
c = s[i:j]
a = '["別名", "ソーマ"]'
assert c.count(a) == 1
c = c.replace(a, a + ', ["ヴェーダでは", "神酒ソーマを神格化した神。のちの時代に月と同じものとされた"]')
b = '["月のうさぎ", "インドにも、月にはうさぎがいるという話があり、チャンドラはうさぎを抱いた姿で描かれることもあります。"]'
assert c.count(b) == 1
c = c.replace(b, b + ', ["神酒ソーマ", "古代インドの聖典『リグ・ヴェーダ』では、神々や祭司が儀式で飲む神酒ソーマと、それを神格化した神がたたえられ、第9巻はソーマにささげられた讃歌です。ソーマを飲んだインドラは大きな力を得たと語られます。ソーマの原料となった植物が何だったのかは、今もわかっていません。"]')
s = s[:i] + c + s[j:]

assert 'soma' not in s.replace('chandra', '')
open(p, 'w').write(s)
print('merged soma -> chandra')
