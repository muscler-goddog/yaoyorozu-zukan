"""八百万図鑑 build：src/ と img/ から公開用ファイル一式を dist/ に書き出す（scripts/site.py）。

  python scripts/build.py              dist/ に書き出す（dist/ の中身は作り直す）
  python scripts/build.py --out DIR    書き出し先を変える
  python scripts/build.py --private    手元用（データベース画面つき）を dist_private/ に書き出す。公開しない

公開（Artifact への反映）は別工程。dist/ の中身をそのまま同じ相対パスで公開する。
"""
import argparse
import os
import shutil
import sys
from pathlib import Path

from site_build import build_site

ROOT = Path(__file__).resolve().parent.parent


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--private', action='store_true', help='手元用：データベース画面（#data）を含める。公開しない。既定の書き出し先は dist_private/')
    ap.add_argument('--out', type=Path, default=None, help='書き出し先（既定: dist/）')
    a = ap.parse_args()
    files = build_site(with_db=a.private, secret_page=None if a.private else (os.environ.get('DB_PAGE_NAME', '').strip() or None))
    out = (a.out or ROOT / ('dist_private' if a.private else 'dist')).resolve()
    if out.exists():
        if out == ROOT or ROOT not in out.parents and not (out / 'index.html').exists():
            sys.exit(f'ERROR: {out} は書き出し先にできません（空のフォルダか以前の書き出し先を指定してください）')
        shutil.rmtree(out)
    for p, b in files.items():
        f = out / p
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_bytes(b)
    total = sum(len(b) for b in files.values())
    print(f'{len(files)} ファイル・合計 {total // 1024:,} KB -> {out}')
    for p in ('index.html', 'style.css', 'app.js', 'data/index.json', 'data/shared.json'):
        print(f'  {p:18s} {len(files[p]) // 1024:,} KB')
    d = [len(b) for p, b in files.items() if p.startswith('data/d/')]
    i = [len(b) for p, b in files.items() if p.startswith('img/')]
    print(f'  data/d/*.json      {len(d)} ファイル・最大 {max(d) // 1024:,} KB')
    print(f'  img/               {len(i)} ファイル・合計 {sum(i) // 1024:,} KB')


if __name__ == '__main__':
    main()
