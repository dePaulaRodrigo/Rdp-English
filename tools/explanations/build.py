#!/usr/bin/env python3
"""Explicações no padrão de 21/12/2026 (ver claude/padrao-explicacoes.md no projeto).

Fontes: tools/explanations/<id>.pt.html e <id>.en.html, com a marcação {1:texto} … {4:texto}
para as cores (1 laranja, 2 verde-azulado, 3 roxo, 4 amarelo escuro).

  python3 tools/explanations/build.py                 # injeta todas as fontes em lessons/<id>.js
  python3 tools/explanations/build.py <id> ...        # só essas lições
  python3 tools/explanations/build.py --notion <id> <capítulo> <saída.md>
        # gera o capítulo do ebook em Markdown do Notion (só PT), com seções numeradas <capítulo>.1, .2 …

Depois de injetar, rode node tools/build.mjs.
"""
import re, sys, os
from html.parser import HTMLParser

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
WJ = "\u2060"

def expand(s):
    s = re.sub(r'\{([1-4]):([^{}]*)\}', r'<span class="r\1">\2</span>', s)
    # impede quebra de linha depois do hífen em -ED, -ING, -S …
    return re.sub(r'(?<=[\s(>"/])-(?=[A-Z])', '-' + WJ, s)

def inject(lid):
    pt = expand(open(f'{HERE}/{lid}.pt.html').read())
    en = expand(open(f'{HERE}/{lid}.en.html').read())
    for t in (pt, en):
        assert '`' not in t and '${' not in t, f'{lid}: crase ou ${{ no texto'
        assert not re.search(r'\{[1-4]:', t), f'{lid}: marcação {{n:}} malformada'
    p = f'{ROOT}/lessons/{lid}.js'
    js = open(p).read()
    a = js.index('  explanation:')
    m = re.search(r'\n  (vocab|exercises):', js[a:])
    b = a + m.start()
    js = js[:a] + '  explanation:{\npt:`\n' + pt + '`,\nen:`\n' + en + '`\n  },' + js[b:]
    open(p, 'w').write(js)

# ---------- Notion ----------
COLORS = {'r1': 'orange', 'r2': 'green', 'r3': 'purple', 'r4': 'yellow'}

class Node:
    def __init__(self, tag, attrs, parent=None):
        self.tag, self.attrs, self.parent, self.kids = tag, dict(attrs), parent, []
    @property
    def cls(self): return (self.attrs.get('class') or '').split()

class P(HTMLParser):
    VOID = {'br'}
    def __init__(self):
        super().__init__(convert_charrefs=True); self.root = Node('root', []); self.cur = self.root
    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur); self.cur.kids.append(n)
        if tag not in self.VOID: self.cur = n
    def handle_endtag(self, tag):
        c = self.cur
        while c is not self.root and c.tag != tag: c = c.parent
        if c is not self.root: self.cur = c.parent
    def handle_data(self, d): self.cur.kids.append(d)

def inline(n):
    if isinstance(n, str): return re.sub(r'\s+', ' ', n)
    inner = ''.join(inline(k) for k in n.kids)
    t, c = n.tag, n.cls
    if t == 'br': return '<br>'
    if t in ('b', 'strong'): return f'<b>{inner}</b>' if inner.strip() else inner
    if t in ('i', 'em'): return f'<i>{inner}</i>' if inner.strip() else inner
    if t in ('s', 'del'): return f'<s>{inner}</s>'
    if t == 'u': return f'<u>{inner}</u>'
    if t == 'span':
        for k, v in COLORS.items():
            if k in c: return f'<span color="{v}"><b>{inner}</b></span>'
        if 'pt' in c or 'no' in c: return f'<span color="gray">{inner}</span>'
        if 'tag' in c: return f'<b>{inner.strip()}</b> —'
        return inner
    return inner

def clean(s, br='\\\n'):
    s = re.sub(r' +', ' ', s).strip()
    s = s.replace(' <br>', '<br>').replace('<br> ', '<br>')
    return s.replace('<br>', br)

def li_parts(li):
    text = [k for k in li.kids if not (isinstance(k, Node) and k.tag in ('ul', 'ol'))]
    subs = [k for k in li.kids if isinstance(k, Node) and k.tag in ('ul', 'ol')]
    return clean(''.join(inline(k) for k in text), br='<br>'), subs

def render_list(n, depth=0, out=None):
    out = [] if out is None else out
    ordered = n.tag == 'ol'
    i = 0
    for li in n.kids:
        if not (isinstance(li, Node) and li.tag == 'li'): continue
        i += 1
        txt, subs = li_parts(li)
        pre = '\t' * depth + (f'{i}. ' if ordered else '- ')
        lines = txt.split('<br>')
        out.append(pre + lines[0])
        for extra in lines[1:]:   # linhas extras viram filhos
            out.append('\t' * (depth + 1) + '- ' + extra)
        for s in subs: render_list(s, depth + 1, out)
    return out

def table(n):
    rows = [r for r in iter_tag(n, 'tr')]
    data = []
    for r in rows:
        cells = [c for c in r.kids if isinstance(c, Node) and c.tag in ('td', 'th')]
        data.append([clean(''.join(inline(k) for k in c.kids), br='<br />').replace('|', '\\|') or ' ' for c in cells])
    if not data: return ''
    w = max(len(r) for r in data)
    data = [r + [' '] * (w - len(r)) for r in data]
    has_th = any(isinstance(c, Node) and c.tag == 'th' for c in rows[0].kids)
    head = data[0] if has_th else [' '] * w
    body = data[1:] if has_th else data
    lines = ['| ' + ' | '.join(head) + ' |', '| ' + ' | '.join(['---'] * w) + ' |']
    lines += ['| ' + ' | '.join(r) + ' |' for r in body]
    return '\n'.join(lines)

def iter_tag(n, tag):
    for k in n.kids:
        if isinstance(k, Node):
            if k.tag == tag: yield k
            else: yield from iter_tag(k, tag)

def blocks(container, chapter, counter):
    out = []
    for n in container.kids:
        if isinstance(n, str):
            if n.strip(): out.append(clean(n))
            continue
        t, c = n.tag, n.cls
        if t == 'div' and 'kit' in c: out += blocks(n, chapter, counter)
        elif t == 'h2': continue
        elif t == 'h3':
            counter[0] += 1
            out.append(f'### {chapter}.{counter[0]} ' + clean(''.join(inline(k) for k in n.kids)))
        elif t == 'p' and 'gist' in c:
            out.append('<callout icon="💡" color="brown_bg">\n' + clean(''.join(inline(k) for k in n.kids)) + '\n</callout>')
        elif t == 'p' and 'cond' in c:
            out.append('<b>' + clean(''.join(inline(k) for k in n.kids)) + '</b>')
        elif t == 'p':
            out.append('<p color="gray_bg">\n' + clean(''.join(inline(k) for k in n.kids)) + '\n</p>')
        elif t == 'div' and 'legend' in c:
            parts = [f'<span color="{COLORS[k]}"><b>■ ' + clean(''.join(inline(x) for x in s.kids)) + '</b></span>'
                     for s in n.kids if isinstance(s, Node) for k in COLORS if k in s.cls]
            out.append('   '.join(parts))
        elif t == 'div' and 'formula' in c:
            parts = []
            for s in n.kids:
                if isinstance(s, str): continue
                txt = clean(''.join(inline(x) for x in s.kids))
                if s.tag == 'i': parts.append(txt); continue
                col = next((COLORS[k] for k in COLORS if k in s.cls), None)
                parts.append(f'<span color="{col}"><b>[ {txt} ]</b></span>' if col else f'<b>[ {txt} ]</b>')
            out.append(' '.join(parts))
        elif t in ('ul', 'ol'): out.append('\n'.join(render_list(n)))
        elif t == 'table': out.append(table(n))
        elif t == 'div' and 'care' in c:
            title = next((clean(''.join(inline(x) for x in h.kids)) for h in n.kids if isinstance(h, Node) and h.tag == 'h3'), 'Cuidado')
            items = next((h for h in n.kids if isinstance(h, Node) and h.tag == 'ul'), None)
            body = '\n'.join(render_list(items)) if items else ''
            out.append(f'<callout icon="⚠️" color="yellow_bg">\n<b>{title}</b>\n\n{body}\n</callout>')
        else:
            out.append(clean(''.join(inline(k) for k in n.kids)))
    return out

def notion(lid, chapter):
    p = P(); p.feed(expand(open(f'{HERE}/{lid}.pt.html').read()).replace(WJ, ''))
    return '\n\n'.join(b for b in blocks(p.root, chapter, [0]) if b.strip()) + '\n'

if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == '--notion':
        open(a[3], 'w').write(notion(a[1], a[2])); print('ok', a[3])
    else:
        ids = a or sorted({f.rsplit('.', 2)[0] for f in os.listdir(HERE) if f.endswith('.pt.html')})
        for lid in ids: inject(lid)
        print('injetadas:', ', '.join(ids))
