"""Run after build-site.py. Optionally check the deployed payload anonymously."""
import argparse
import gzip
import hashlib
import json
from pathlib import Path
from urllib.request import urlopen

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--live', action='store_true', help='also verify Netlify')
args = parser.parse_args()
game = (root / 'docs/index.html').read_bytes()
digest = hashlib.sha256(game).hexdigest()
host = 'https://barros-frontier-ground.netlify.app/'


def read(name, live):
    if not live:
        return (root / 'site-dist' / name).read_bytes()
    with urlopen(host + name, timeout=45) as response:
        return response.read()


def check(live):
    html = read('' if live else 'index.html', live).decode()
    config, _ = json.JSONDecoder().raw_decode(html.split('const cfg=', 1)[1])
    if config['sha'] != digest or config['size'] != len(game):
        raise SystemExit('Loader identifies a different HTML release')
    names = config['files']
    if not names or names != [f'{digest[:10]}-{i:02d}.bin' for i in range(len(names))]:
        raise SystemExit('Unexpected game asset filenames')
    payload = b''.join(read(name, live) for name in names)
    if config['gzip']:
        payload = gzip.decompress(payload)
    if payload != game:
        raise SystemExit('Expanded payload differs from docs/index.html')
    print('PASS', host if live else 'site-dist', len(game), digest)


check(False)
if args.live:
    check(True)
