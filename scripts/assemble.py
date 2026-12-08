"""八百万図鑑 ソースの組み立て。

src/amaterasu.html（入口）の /*@include パス*/ を src/ 配下のファイルの中身で置き換え、
@embed(パス) を data URI（Base64）に置き換えて、従来と同じ1ファイルのHTMLを作る。
build.py と preview.py から使う。単体で実行すると組み立て結果を出力する。

  /*@include css/style.css*/       … src/css/style.css の中身（末尾の改行1つは除く）
  @embed(img/embedded/top.webp)    … リポジトリ直下からのパスの画像を data URI にする
"""
import base64
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENTRY = 'src/amaterasu.html'
INCLUDE = re.compile(r'/\*@include ([\w./-]+)\*/')
EMBED = re.compile(r'@embed\(([\w./-]+)\)')
MIME = {'.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
        '.gif': 'image/gif', '.svg': 'image/svg+xml'}


def disk_text(path):
    with open(ROOT / path, encoding='utf-8', newline='') as fp:  # 改行はそのまま
        return fp.read()


def disk_bytes(path):
    return (ROOT / path).read_bytes()


def assemble(read_text=disk_text, read_bytes=disk_bytes):
    """組み立てたHTMLを返す。分割前の版（/*@include*/ が無い）はそのまま返る。"""
    s = read_text(ENTRY)

    def include(m):
        t = read_text('src/' + m.group(1))
        if INCLUDE.search(t):
            raise ValueError(f'入れ子の @include は使えません: {m.group(1)}')
        return t[:-1] if t.endswith('\n') else t

    s = INCLUDE.sub(include, s)

    def embed(m):
        p = m.group(1)
        mime = MIME.get(Path(p).suffix.lower())
        if not mime:
            raise ValueError(f'@embed できない形式です: {p}')
        return f'data:{mime};base64,' + base64.b64encode(read_bytes(p)).decode()

    return EMBED.sub(embed, s)


def sources():
    """組み立てに使うファイル（変更検知用）"""
    files = [ROOT / ENTRY]
    s = disk_text(ENTRY)
    files += [ROOT / 'src' / p for p in INCLUDE.findall(s)]
    for f in files[1:]:
        files += [ROOT / p for p in EMBED.findall(f.read_text(encoding='utf-8'))]
    files += [ROOT / p for p in EMBED.findall(s)]
    return files


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8', newline='')
    sys.stdout.write(assemble())
