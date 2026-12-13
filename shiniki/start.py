"""Serve only this folder to the local browser. Python 3.9+, no packages."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Timer
import sys
import webbrowser

class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript',
                      '.glb': 'model/gltf-binary', '.webp': 'image/webp'}

def main():
    root = Path(__file__).resolve().parent
    handler = partial(Handler, directory=str(root))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
        url = f'http://127.0.0.1:{server.server_port}/'
        print('八百万図鑑 ｜ 朝霧の参道', url, '（終了は Ctrl+C）', flush=True)
        if '--no-browser' not in sys.argv:
            Timer(0.2, webbrowser.open, args=(url,)).start()
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass

if __name__ == '__main__':
    main()
