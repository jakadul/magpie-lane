"""Renders Magpie Lane's screenshot states in headless Chromium at 1024x640 and saves them to screenshots/.

Usage: python3 tools/take_shots.py [--seed N] [--out DIR] [--only cover,end]
Reads the shot list from shots.json, starts `node serve.ts` itself, prints any console error the page raised.
"""
import argparse, json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default=os.path.join(ROOT, 'screenshots'))
    ap.add_argument('--only', default='')
    ap.add_argument('--port', type=int, default=8771)
    ap.add_argument('--quality', type=int, default=88)
    ap.add_argument('--list', default='shots.json', help='shot list file (shots-extra.json holds the other scenes)')
    a = ap.parse_args()
    shots = json.load(open(os.path.join(ROOT, a.list)))
    os.makedirs(a.out, exist_ok=True)
    srv = subprocess.Popen(['node', 'serve.ts', '--port', str(a.port)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    errors = []
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            pg = b.new_page(viewport={'width': 1024, 'height': 640})
            pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
            pg.on('pageerror', lambda e: errors.append(str(e)))
            for shot in shots:
                name = shot['name']
                if a.only and not any(k in name for k in a.only.split(',')):
                    continue
                pg.goto(f"http://localhost:{a.port}/{shot['query']}")
                pg.wait_for_function('window.__shotReady === true', timeout=20000)
                pg.wait_for_timeout(250)
                path = os.path.join(a.out, name)
                q = a.quality
                while True:
                    pg.screenshot(path=path, type='jpeg', quality=q)
                    if os.path.getsize(path) <= 250 * 1024 or q <= 60:
                        break
                    q -= 4
                print(name, os.path.getsize(path), 'bytes', 'q', q)
            b.close()
    finally:
        srv.terminate()
    for e in errors:
        print('CONSOLE ERROR:', e, file=sys.stderr)
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
