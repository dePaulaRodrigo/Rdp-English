# Fontes das leituras do Inglês por Tema

Cada arquivo `<set>.mjs` é um texto em quatro versões (A2, B1, B2, C1). `node tools/build-readings.mjs [set]`
gera `lessons/<set>-a2.js` … `lessons/<set>-c1.js`; depois, `node tools/build.mjs` confere tudo e gera o catálogo.
Não edite os arquivos gerados em `lessons/`: edite a fonte e gere de novo. (As leituras `patentes-stf` e
`ftc-microsoft` são anteriores ao gerador e ficam editadas à mão em `lessons/`.)

Instruções, títulos dos exercícios, crédito e prompt de escrita saem do gerador, iguais em todas as leituras.

## Campos
- `set`, `area` (id de `lessons/_fields.json`), `icon`, `order` (base; as versões usam order, +1, +2, +3), `title`
- `year`: ano do fato central (inteiro; antes de Cristo, negativo). O site mostra a etiqueta "Recente" se o fato for dos últimos 15 anos e "Histórico" se for mais antigo (calculado na hora, então os textos envelhecem sozinhos).
- `sub` e `sum` `{pt, en}`: subtítulo e resumo do cartão na página da área
- `tags`, `sources: [[título, url], ...]`, `credit` (opcional; padrão: texto escrito pelo Claude a partir das fontes)
- Prompt de escrita: `about` ("about ..."), `pro` (profissão, para B2/C1; opcional), `vocabCheck` (passo 3 do B2) e
  `styleCheck` (passo 3 do C1), opcionais
- `levels.A2 … levels.C1`: `text` (HTML), `vocab: [[en, pt], ...]`, `task: {pt, en}` (HTML, sem o título),
  `writeKind` e `about` (opcionais, sobrepõem os do texto), `ex: [e1, e2, e3, e4]`

## Exercícios por nível (sempre nesta ordem)
- Múltipla escolha: lista de `[frase com ___, [certa, errada, errada], porquê pt, porquê en]` (as opções são embaralhadas no site).
- A2: compreensão (mc) · vocabulário (mc, correção no final) · resumo com banco `{lines, bank, answers, why}` ·
  gramática com opções por lacuna `{id, title, ipt, ien, lines, opts, answers, why}`
- B1: compreensão (mc) · vocabulário com banco `{title?, lines, bank, answers, why}` · formação de palavras digitada
  `{lines, hint, answers, why}` · inferência (mc, correção no final)
- B2 e C1: compreensão (mc, correção no final) · open cloze `{lines, answers, why}` · word formation
  `{lines, hint, answers, why}` · key word transformation `{lines: [[frase, PALAVRA, frase com [[n]]]], answers, why}`
  (B2: duas a cinco palavras; C1: três a seis)
- `answers`: `{1: "resposta"}` ou `{1: ["principal", "outra aceita"]}`; `why`: `{1: [pt, en]}`.
