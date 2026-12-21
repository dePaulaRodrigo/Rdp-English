# Explicações no padrão de 21/12/2026

Aprovado pelo Rodrigo em 21/12/2026. Lições-modelo: `present-simple` (A1), `ed-ing-adjectives` (B1),
`mixed-conditionals` e `subjunctive` (C1). Leia as fontes delas (`*.pt.html`, `*.en.html`) antes de escrever uma nova.
Andamento: `STATUS.md` (mesma tabela do documento `claude/reescrita-explicacoes.md` do projeto no claude.ai).

## Conteúdo
- Cobrir **tudo** o que o tópico abrange, inclusive casos raros e exceções. Nas palavras do Rodrigo: "o caso raro que
  não ensinamos é o que o aluno encontra no Instagram no dia seguinte". Modelo de profundidade: a lição Numbers.
- Seção "Fora da norma padrão" / "Na fala do dia a dia" quando houver formas reais de música, filme e redes sociais
  (ex.: *he don't*, *would of*, *If I was you*), sempre com a forma padrão ao lado.
- Partir do português: decalques e erros típicos de brasileiros vão no card "Cuidado" (✓ e ✗).
- Ler a explicação atual da lição **e** o capítulo do ebook no Notion: incorporar todo caso que um tenha e o outro não.
- PT e EN com o mesmo conteúdo. PT na norma culta (imperativo de "você": "corte", "use"). Inglês americano; diferenças
  britânicas sempre explícitas.
- Exemplos gerais, mas não genéricos; fatos conferidos. Sem estereótipos negativos. Política só estrutural, sem
  políticos. Guerras e eventos históricos só até o fim do século XIX (tecnologia: qualquer época e pessoa).
- Nunca citar capítulo do ebook no site: citar a lição pelo nome e nível, ex.: "lição Inversion for Emphasis (C1)".
- Exemplos começam com maiúscula.

## Componentes (dentro de `<div class="kit">`; CSS em `app.css`)
- `<h2>` título; `<p class="gist">` resumo em uma linha (pode ter `<br>`).
- `<div class="legend">` com `<span class="rN">` — legenda das cores, sempre antes da fórmula.
- `<div class="formula">` — caixas `<span class="rN">…</span>` (ou `<span>` sem cor) separadas por `<i>+</i>`.
- `<h3>` seções, sem números.
- `<p class="cond">` linha de condição em negrito, seguida de `<ul class="ex">` com exemplos, um por `<li>`;
  listas aninhadas para respostas, transformações e exemplos de um fato.
- `<p>` comum = texto explicativo (fica com fundo cinza). Curto.
- `<ol class="exc">` com `<span class="tag">Exceção</span>` (EN: Exception).
- `<table>`: no máximo 3 colunas curtas ou 2 largas (celular de 360 px). Tradução embaixo, na mesma célula:
  `palavra<br><span class="pt">tradução</span>`.
- `<span class="pt">` glosa cinza; `<span class="ar">→</span>` seta; `<s>` forma errada ou letra que sai.
- `<div class="care"><h3>Cuidado</h3><ul>` (EN: Watch out): cada `<li>` = `<b>regra.</b><br>✓ certo<br><span class="no">✗ <s>errado</s></span>`.

## Cores (`{1:texto}` … `{4:texto}` nas fontes)
- Uma cor = uma peça gramatical, a mesma na lição inteira, com legenda no topo. Nunca usar a mesma cor para coisas
  diferentes (ex.: substantivo e adjetivo). Na dúvida, colorir menos: só a peça que a lição ensina.
- 1 laranja (em geral sujeito ou condição), 2 verde-azulado (em geral verbo ou consequência), 3 roxo (terceira peça),
  4 amarelo escuro (auxiliar).

## Sinais
- `→` só para transformação (do not → don't; stud~~y~~ → studies).
- `=` equivalência ou tradução. `—` ideia, definição ou comentário. `≃` sentido aproximado. Nunca `·`.

## Fluxo por lição
1. `python3 tools/explanations/build.py <id>` (injeta) e `node tools/build.mjs` (confere e gera o catálogo).
2. `python3 tools/explanations/check.py <id>` — precisa dar OK em PT e EN (sem estouro a 360 px).
   Opcional: `--shot <id> pt dark /caminho.png` para ver.
3. Commit e push no `main` (uma lição por commit: "Explicação no padrão novo: <título>").
4. Ebook no Notion — página única "Ebook de Gramática (rascunho)", id 40a29c626442813a8830f988b80c6c1d:
   - Salve o fetch da página inteira num arquivo (é grande, cerca de 330 mil caracteres) e rode
     `python3 tools/explanations/notion_prep.py <arquivo> <id> <capítulo> <pasta>`.
   - `insert_content` com `content` = `sha256:<hash>:<caminho do .ins.md>`, posição `after_content` com âncora
     `## <capítulo>. <título exato>`.
   - `update_content` apagando o corpo antigo (`old_str` escrito por extenso, exatamente como impresso; `new_str` vazio).
     Começar o `old_str` pela linha `<i>Nível …</i>` ou pela marca roxa antiga, o que vier primeiro, para não
     coincidir com o conteúdo novo. Manter "🔁 Revisão" e "Todas as pessoas" (renumere esta para o último número + 1
     e deixe-a depois do Cuidado).
   - As lições da parte 16 (collocations, register, near-synonyms, false-friends, discourse-markers) não estão no
     ebook de gramática: ficam no "Ebook C1–C2: precisão e naturalidade (rascunho)" no Notion. A lição `will`
     corresponde aos capítulos 28 e 29 (reescrever os dois a partir da mesma fonte, cada um com a sua parte).
5. Marcar a linha em `STATUS.md` (commit) e, se o projeto do claude.ai estiver acessível, em `claude/reescrita-explicacoes.md`.

Não mexer nos exercícios: cobri-los é uma tarefa separada, depois da reescrita.
