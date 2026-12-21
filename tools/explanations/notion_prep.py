#!/usr/bin/env python3
"""Prepara a atualização de um capítulo do ebook no Notion.

  python3 tools/explanations/notion_prep.py <ebook.md> <id> <capítulo> <pasta-de-saída>

<ebook.md>: texto da página inteira do ebook (fetch do Notion salvo em arquivo; se for JSON, o campo "text").
Gera <pasta>/<id>.ins.md (linha de nível original + marca roxa + capítulo novo) e imprime o SHA-256 dele
e o corpo antigo do capítulo (do fim do título até "### 🔁 Revisão" ou o próximo #/##), que vai inteiro
no old_str do update_content. Se o corpo antigo tiver "Todas as pessoas", mantenha essa seção (renumere).
"""
import sys, re, json, hashlib, subprocess, os
src, lid, chap, out = sys.argv[1:5]
raw = open(src).read()
try: t = json.loads(raw)['text']
except Exception: t = raw
a = t.index('\n## ' + chap + '. ') + 1; e = t.index('\n', a)
b = e + re.search(r'\n#{1,2} ', t[e:]).start()
s = t[a:b]; r = s.find('### 🔁')
body = s[s.index('\n') + 1:(r if r >= 0 else len(s))]
lv = re.search(r'<i>Nível ([^<]*)</i>', s).group(1)
here = os.path.dirname(os.path.abspath(__file__))
md = os.path.join(out, lid + '.md')
subprocess.run(['python3', os.path.join(here, 'build.py'), '--notion', lid, chap, md], check=True, capture_output=True)
ins = (f'<i>Nível {lv}</i>\n\n<p color="purple">\n✍️ Reescrito pelo Claude (21/12/2026) no padrão novo das explicações — revisar\n</p>\n\n'
       + open(md).read().strip() + '\n')
p = os.path.join(out, lid + '.ins.md'); open(p, 'w').write(ins)
print('TÍTULO:', s[:s.index('\n')]); print('ARQUIVO:', p)
print('SHA256:', hashlib.sha256(ins.encode()).hexdigest())
print('TODAS AS PESSOAS:', 'Todas as pessoas' in body, '| REVISÃO:', r >= 0)
print('>>> CORPO ANTIGO'); print(body.strip()); print('<<< FIM')
