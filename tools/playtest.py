"""Plays Magpie Lane start to finish in headless Chromium with real mouse clicks and checks the ending.

Usage: python3 tools/playtest.py [--port 8772] [--shot out.png]
Each step clicks the centre of a hotspot found by id in the live game (window.magpie.hotspotsFor),
waits for the walk to finish, then clicks through dialogue. Prints the state after each step.
"""
import argparse, os, subprocess, sys, time
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

STEPS = [
    ('talk', 'npc-odo'), ('choice', 99),
    ('click', 'item-specs'),
    ('click', 'west'),
    ('give', 'specs', 'npc-wren'),
    ('talk', 'npc-wren'), ('choice', 1),
    ('click', 'arch'),
    ('talk', 'npc-pim'), ('choice', 99),
    ('use', 'key', 'case'),
    ('click', 'item-ladle-works'),
    ('click', 'east'),
    ('give', 'key', 'npc-wren'),
    ('click', 'east'),
    ('click', 'door'),
    ('give', 'ladle', 'npc-hessa'), ('choice', 2),
    ('click', 'loftstair'),
    ('talk', 'npc-tamsin'), ('choice', 99),
    ('use', 'button', 'gull'),
    ('click', 'down'),
    ('click', 'door'),
    ('click', 'officedoor'),
    ('give', 'seal', 'npc-bram'), ('choice', 1),
    ('click', 'toquay'),
    ('use', 'oil', 'lantern'),
    ('click', 'plank'),
]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--port', type=int, default=8772)
    ap.add_argument('--shot', default='')
    a = ap.parse_args()
    srv = subprocess.Popen(['node', 'serve.ts', '--port', str(a.port)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    errors = []
    ok = False
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            pg = b.new_page(viewport={'width': 1024, 'height': 640})
            pg.on('pageerror', lambda e: errors.append(str(e)))
            pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
            pg.goto(f'http://localhost:{a.port}/')
            pg.wait_for_function('window.__shotReady === true')
            pg.mouse.click(500, 420)
            clear_dialogue(pg)
            for step in STEPS:
                run(pg, step)
                st = pg.evaluate('(() => { const s = window.magpie.game.state; return [s.mode, s.scene, s.bag.join(","), s.clock.bell, s.clock.actsLeft, window.magpie.openGaps(s).join(",")]; })()')
                print(step, '->', st)
            pg.wait_for_timeout(1800)
            end = pg.evaluate('window.magpie.game.state.end')
            mode = pg.evaluate('window.magpie.game.state.mode')
            print('END', mode, end)
            ok = mode == 'end' and end and end.get('won')
            if a.shot:
                pg.screenshot(path=a.shot)
            b.close()
    finally:
        srv.terminate()
    for e in errors:
        print('ERROR:', e, file=sys.stderr)
    return 0 if ok and not errors else 1


def centre(pg, hid):
    r = pg.evaluate(f'(() => {{ const h = window.magpie.hotspotsFor(window.magpie.game.state).find(h => h.id === "{hid}"); return h ? h.rect : null; }})()')
    if not r:
        raise SystemExit(f'hotspot {hid} not found')
    return r[0] + r[2] / 2, r[1] + r[3] / 2


def settle(pg):
    pg.wait_for_function('!window.magpie.game.state.player.walking', timeout=5000)
    pg.wait_for_timeout(80)


def clear_dialogue(pg):
    for _ in range(8):
        d = pg.evaluate('(() => { const d = window.magpie.game.state.dialogue; return d ? [d.i, d.lines.length, !!d.choices] : null; })()')
        if not d:
            return
        if d[2] and d[0] >= d[1] - 1:
            return
        pg.mouse.click(500, 530)
        pg.wait_for_timeout(40)


def run(pg, step):
    kind = step[0]
    if kind == 'choice':
        clear_dialogue(pg)
        n = step[1]
        has = pg.evaluate('!!window.magpie.game.state.dialogue')
        if not has:
            return
        count = pg.evaluate('(window.magpie.game.state.dialogue.choices || []).length')
        pg.keyboard.press(str(min(n, count)))
        pg.wait_for_timeout(60)
        clear_dialogue(pg)
        if pg.evaluate('!!window.magpie.game.state.dialogue'):
            pg.keyboard.press('Escape')
        return
    if kind in ('click', 'talk'):
        x, y = centre(pg, step[1])
        pg.mouse.click(x, y)
        settle(pg)
        clear_dialogue(pg)
        if kind == 'click' and pg.evaluate('!!window.magpie.game.state.dialogue'):
            pg.keyboard.press('Escape')
        return
    if kind in ('give', 'use'):
        item, target = step[1], step[2]
        idx = pg.evaluate(f'window.magpie.game.state.bag.indexOf("{item}")')
        if idx < 0:
            raise SystemExit(f'{item} not in satchel')
        pg.mouse.click(86 + idx * 68 + 31, 570 + 31)
        x, y = centre(pg, target)
        pg.mouse.click(x, y)
        settle(pg)
        clear_dialogue(pg)


if __name__ == '__main__':
    sys.exit(main())
