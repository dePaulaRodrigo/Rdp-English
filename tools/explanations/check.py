#!/usr/bin/env python3
"""Confere estouro horizontal das explicações a 360 px (PT e EN). Requer playwright.
  python3 tools/explanations/check.py <id> [<id> ...]      (rodar na raiz do repositório)
Opção --shot <id> <pt|en> <light|dark> <saída.png>: captura a explicação inteira a 390 px."""
import sys, os, subprocess
from playwright.sync_api import sync_playwright
def page(lid, lang, theme):
    h = subprocess.run(['node', '-e', f"const L=[];global.addLesson=o=>L.push(o);require('./lessons/{lid}.js');process.stdout.write(L[0].explanation['{lang}'])"], capture_output=True, text=True, check=True).stdout
    open('_prev.html', 'w').write(f'<!doctype html><html data-theme="{theme}"><head><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href="app.css"></head><body><main class="wrap" style="padding:12px"><div class="card"><div class="expl">{h}</div></div></main></body></html>')
    return 'file://' + os.getcwd() + '/_prev.html'
a = sys.argv[1:]
with sync_playwright() as p:
    b = p.chromium.launch()
    if a and a[0] == '--shot':
        pg = b.new_page(viewport={'width': 390, 'height': 900}, device_scale_factor=2); pg.goto(page(a[1], a[2], a[3])); pg.wait_for_timeout(300); pg.screenshot(path=a[4], full_page=True)
    else:
        for lid in a:
            for lang in ('pt', 'en'):
                pg = b.new_page(viewport={'width': 360, 'height': 800}); pg.goto(page(lid, lang, 'light'))
                n = pg.evaluate("[...document.querySelectorAll('.expl, .expl *')].filter(e=>e.scrollWidth>e.clientWidth+1 && getComputedStyle(e).overflowX!='visible').length")
                w = pg.evaluate("document.documentElement.scrollWidth"); words = pg.evaluate("document.querySelector('.expl').innerText.split(/\\s+/).length")
                print(lid, lang, 'estouro:', n, 'largura:', w, 'palavras:', words, 'OK' if n == 0 and w <= 360 else 'PROBLEMA'); pg.close()
    b.close()
os.path.exists('_prev.html') and os.remove('_prev.html')
