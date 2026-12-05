"""八百万図鑑 build: src/amaterasu.html に img/ の画像を埋め込み dist/index.html を出力する。"""
import argparse
import base64
import io
import json
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent  # リポジトリのルート
SRC = ROOT / 'src' / 'amaterasu.html'
IMG_DIR = ROOT / 'img'
DEFAULT_OUT = ROOT / 'dist' / 'index.html'
MARKER = 'const U=p=>'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', type=Path, default=DEFAULT_OUT, help='出力先（既定: dist/index.html）')
    args = ap.parse_args()

    # newline='' で改行をそのまま保持する
    with open(SRC, encoding='utf-8', newline='') as fp:
        s = fp.read()

    n = s.count(MARKER)
    if n != 1:
        sys.exit(f'ERROR: 埋め込み位置 "{MARKER}" が {n} 件（1件である必要があります）')
    if 'const IMGS=' in s:
        sys.exit('ERROR: 入力HTMLに既に const IMGS= があります')

    files = sorted(IMG_DIR.glob('*_l.webp'), key=lambda p: p.name)
    if not files:
        sys.exit(f'ERROR: 画像がありません: {IMG_DIR}')

    m = {}
    for f in files:  # サイズ・品質・処理は従来と同一
        with Image.open(f) as im:
            im.thumbnail((480, 640), Image.LANCZOS)
            b = io.BytesIO()
            im.save(b, 'WEBP', quality=80)
        m['img/' + f.name] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()

    s = s.replace(MARKER, 'const IMGS=' + json.dumps(m) + ';\n' + MARKER, 1)

    out = args.out.resolve()
    out.parent.mkdir(parents=True, exist_ok=True)
    with open(out, 'w', encoding='utf-8', newline='\n') as fp:
        fp.write(s)
    print(len(m), out.stat().st_size // 1024, 'KB', '->', out)


if __name__ == '__main__':
    main()
