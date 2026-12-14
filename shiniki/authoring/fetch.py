"""Download only missing 1K CC0 texture maps and check their pinned SHA-256."""
import hashlib
import json
import sys
import urllib.request
from pathlib import Path

directory = Path(sys.argv[1])
directory.mkdir(exist_ok=True, parents=True)
sources = json.loads(Path(__file__).with_name('maps.json').read_text())
for name, record in sources.items():
    file = directory / name
    if file.exists():
        data = file.read_bytes()
    else:
        request = urllib.request.Request(record['url'], headers={'User-Agent': 'Yaoyorozu-Shiniki/1.0 offline authoring'})
        with urllib.request.urlopen(request, timeout=45) as response:
            data = response.read()
    if hashlib.sha256(data).hexdigest() != record['sha256']:
        raise ValueError(f'{name} の内容が制作時と異なります。再取得元を確認してください。')
    if not file.exists():
        file.write_bytes(data)
    print(name)
