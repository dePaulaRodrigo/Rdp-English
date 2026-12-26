# Lições

Cada lição é um arquivo `lessons/<id>.js` com `addLesson({...})`. O nome do arquivo é igual ao `id`.
O site só baixa o arquivo de uma lição quando o aluno a abre.

Depois de criar ou alterar uma lição, rode:

    node tools/build.mjs

O script confere erros (lacuna sem resposta, resposta fora das opções, falta de explicação etc.) e
gera `lessons/catalog.js`, que é o índice usado na tela inicial. Sem esse passo a lição não aparece.

## Campos da lição
- `id`, `title`, `area` (ex.: "Inglês Cotidiano", "Medicina de Família"), `level` (CEFR), `icon`, `color`
- `part`: número da parte do ebook (lista em `lessons/_parts.json`).
- `order`: número do capítulo no ebook. Define a ordem no catálogo e na trilha.
- `tags` (opcional): ex. `["future simple", "planning a trip"]`
  As tags entram na busca da página inicial, junto com o título, os títulos das seções (`<h3>`) da explicação, a parte do ebook, a área e o nível. Títulos de seção que aparecem em 4 lições ou mais ("Cuidado", "Quando usar") ficam de fora da busca.
- `explanation`: HTML da aba Explicação
- `vocab` (opcional): HTML da aba Vocabulário
- `exercises`: lista de exercícios

## Idiomas
- Conteúdo: hoje em português (`pt`) e inglês (`en`), ambos obrigatórios. O site já aceita `es`, `it` e `fr` no mesmo
  objeto (`{pt, en, es}`); o seletor mostra todos os idiomas presentes na explicação da lição.
- Padrão no A1–A2: o idioma nativo do aluno (`prefs.native`, hoje sempre `pt`); do B1 em diante, inglês.
- Interface (botões, avisos): tabela `UI` no `index.html`. Para um idioma novo, copie o bloco `pt`, traduza e acrescente o código em `UI_LANGS`.
- Um idioma novo não é tradução direta: as explicações e alertas precisam ser adaptados aos erros típicos de quem fala aquela língua.

## Textos bilíngues
`explanation`, `vocab`, `instructions`, `scene`, `title` e cada `why` aceitam texto simples ou `{pt:"...", en:"..."}`.
Se a explicação for bilíngue, aparece o botão EN | PT. Idioma padrão: português no A1–A2, inglês do B1 em diante;
a escolha do aluno fica guardada no código dele.

## Padrão "Inglês Cotidiano"
Quatro exercícios, ids fixos: `mc-easy`, `mc-hard`, `dialogue-medium`, `dialogue-hard`.

## Tipos de exercício
- `type:"mc"`, `reveal:"end"` (opcional, usado no `mc-hard`): o aluno responde tudo e só vê a correção no final, com o botão Corrigir respostas.
- `type:"mc"`: `items:[{q:"frase com ___", o:[opções], a:índice certo, why:"explicação", sub:"subponto"}]`
  - `part` (opcional, no primeiro item de cada bloco): título do bloco, bilíngue (ex.: "Have ou has?"). Regra do Rodrigo (23/12/2026):
    itens do mesmo tipo ficam em sequência, nunca misturados. `mc-easy` = só a estrutura central da lição, em dois blocos de cerca de 10;
    `mc-hard` = o resto (advérbios, contrastes, exceções, traduções), também em blocos. Modelo: `present-perfect`.
- `type:"gap"`, `layout:"dialogue"` (`lines:[["Fala", "texto com [[1]]"]]`) ou `layout:"list"` (`lines:["texto com [[1]]"]`)
  - No `dialogue`, uma fala com personagem vazio (`["", "Tom turns the corner..."]`) aparece como narração, em itálico e sem áudio.
  - No `text`, uma linha que começa com `"## "` aparece como título de seção (ex.: dois textos no mesmo exercício, com o mesmo banco).
  - `answers:{1:["resposta principal","alternativa aceita"]}`, `why:{1:"..."}`
  - `opts` (opcional): `{1:["Certa","errada",...]}` — opções próprias de cada lacuna, mostradas em ordem embaralhada. O banco geral (`bank`) também aparece embaralhado; a ordem muda a cada "Apagar respostas".
    Regra do Rodrigo (07/12/2026): o banco geral serve aos exercícios de vocabulário e de escolha entre palavras
    (phrasal verbs, preposições, There Be vs. Have). Quando as opções de cada lacuna são variações da mesma forma
    (Capital Letters: China / china; Possessive 's: sister's / sisters' / of my sister), use `opts` por lacuna:
    o banco geral, nesses casos, fica trabalhoso e não ensina mais.
    **Pistas (regra do Rodrigo, 26/12/2026):** um diálogo nunca mistura lacunas com e sem pista. Ou todas têm o verbo entre parênteses
    (e aí o banco geral serve), ou nenhuma tem, e cada lacuna traz suas próprias `opts` (3 opções). Nos tempos verbais: `dialogue-medium` = verbo entre
    parênteses, com o auxiliar já escrito na frase; `dialogue-hard` = `opts` por lacuna, testando também os auxiliares. O build recusa a mistura.
  - `bank` (opcional): lista fixa de opções, permite incluir distratores. Sem ela, o banco são as respostas principais.
  - `families` (opcional, com `bank`): `[["eat","ate"],["see","saw"]]` — formas do mesmo verbo, mostradas lado a lado (regra do Rodrigo, 26/12/2026).
    O site embaralha as famílias, não as formas dentro delas. Use em todo banco geral com vários verbos em mais de uma forma, com os pares completos nos tempos verbais.
  - `sub` (opcional): `{1:"subponto"}`
  - `caseSensitive:true` (opcional): maiúsculas e minúsculas contam na correção (ex.: lição de Capital Letters).

- **Resposta digitada** (`type:"gap"`, `input:"type"`): o aluno digita a resposta, sem banco de opções. Base para os formatos de exame (Cambridge etc.).
  - `answers:{1:["resposta principal","outra forma aceita"]}`: liste todas as formas aceitas (ex.: com e sem contração). Não usa `bank` nem `opts`.
  - A correção ignora maiúsculas (salvo `caseSensitive`), espaços extras, aspas curvas e pontuação final.
  - `hint` (opcional): `{1:"CONSTRUCT"}`, pista mostrada ao lado da lacuna (ex.: palavra-base na formação de palavras).
  - Layouts: `list` (frases numeradas), `dialogue`, `text` (texto corrido, sem numeração; ex.: open cloze) e
    `transform` (reescrita com palavra-chave): `lines:[{src:"frase original", key:"PALAVRA", text:"frase nova com [[1]]"}]`.
  - Segurança: a resposta entra no campo pela propriedade `value` (nunca como HTML) e é sempre exibida com escape;
    corretor ortográfico e sugestões do teclado ficam desligados (entregariam a resposta); máximo de 120 caracteres.
    Nas estatísticas, a resposta digitada vai só com letras sem acento, espaço, apóstrofo e hífen, até 40 caracteres.

`sub` marca o subponto gramatical testado em cada item. Assim a versão ESP do mesmo tópico pode cobrir os mesmos subpontos.

**Não mude o `id` de uma lição ou de um exercício depois de publicado**: o progresso dos alunos fica guardado por esses ids.

## Respostas aceitas (princípio do Rodrigo, 25/11/2026)
O objetivo é o aluno transmitir a mensagem do jeito certo, e na língua quase sempre há mais de um jeito certo.
- Resposta digitada: toda forma que cabe na situação, no registro e na gramática conta como certa. Liste todas em `answers`
  (resposta principal primeiro; ela é a que aparece em "Revelar respostas certas"). É aqui que o princípio é essencial.
- Banco de opções: uma resposta por lacuna basta, desde que o banco não traga outra opção que também sirva.
- Na múltipla escolha, ao contrário, só uma opção pode servir: os distratores precisam estar errados para quem domina a língua.
- O `why` explica a regra; quando houver mais de uma forma, pode citá-las (ex.: "find out, check").

## Só palavras que existem (regra do Rodrigo, 26/12/2026)
Toda palavra das opções, em todo o site, precisa existir: nada de "staied", "goed" ou "fivety". O distrator é uma palavra real no lugar errado
(stays, went, fiftieth). O build compara as opções com `tools/palavras.txt`; uma palavra nova só entra na lista depois de conferida.

**Nas explicações**, a forma errada (✗) só aparece quando o português leva o brasileiro ao erro: "informations", "furnitures", "They are talls",
"He runs fastly". Erros que o aluno não teria por si (grafias como "comming" e "fourty", regularizações como "getted") não se mostram:
o aviso criaria um problema novo.

## Estilo das explicações (why)
Só a regra, curta. Não repetir a resposta certa (ela já aparece na correção) e não comentar as opções erradas.

## Progresso guardado por exercício
`answers`, `checked`, `order`/`optOrder` (estado atual) e `best` (melhor nota em %, com `bestAt`), que não é apagada pelo "Refazer".
A trilha considera a lição concluída quando os quatro exercícios têm `best` ≥ 70.

## Áudio
Os áudios ficam em `audio/<id-da-lição>/<id-do-exercício>-<n>.mp3`, em que `n` é o número da fala (diálogos) ou do item (múltipla escolha), a partir de 1.
Nada precisa mudar na lição: depois de salvar os arquivos, rode `node tools/build.mjs` e os botões ▶ aparecem sozinhos.
- **Diálogos:** um áudio por fala. Os botões e o "Ouvir o diálogo inteiro" só aparecem depois de "Corrigir respostas", porque o áudio entrega as respostas.
- **Múltipla escolha comum:** se houver áudio para um item, o botão aparece depois que o item é corrigido.
- **Exercícios de escuta** (`listen:true`, tipo `mc`): cada item tem `say:"frase falada"`. O exercício fica escondido até existirem os áudios de todos os itens; só então entra na lição.

`node tools/build.mjs` gera `audio/_roteiro.md`: a lista de todos os arquivos a gravar, com a voz (quem fala) e o texto exato de cada um, e marca os que já existem.

## Áreas
- `area:"Inglês Cotidiano"`: aparece na aba Inglês Cotidiano da página inicial.
- Inglês por Tema (antes, Inglês Profissional): `area` é o id de um tema de `lessons/_fields.json` (18 temas desde 15/12/2026) e, se houver, `sub` é o id da especialidade. Lições sem `sub` aparecem em "Geral".
- Para criar uma área ou especialidade, acrescente-a em `_fields.json` e rode o build.

## Troca de falas na múltipla escolha (07/12/2026)
Escreva o enunciado como `"Fala A" — "Fala B"` (aspas retas, travessão entre as falas). O site mostra uma fala por linha,
aberta por travessão e sem aspas, como nos diálogos em português. Texto depois das falas fica na mesma linha da última fala;
se começar com `→`, vai para uma linha própria. Vale também para o teste de nivelamento.

## Leituras do Inglês por Tema (08/12/2026)
Desde 15/12/2026, as leituras novas são geradas a partir de `tools/readings/<set>.mjs` por `node tools/build-readings.mjs` (ver `tools/readings/README.md`).
Um texto em quatro versões (A2, B1, B2, C1), cada versão num arquivo próprio (`<set>-a2.js` etc.). Na página da área, as versões aparecem juntas num cartão; dentro da lição, "Nível do texto" troca de versão.
- `kind:"reading"`, `set` (id do texto, igual nas versões), `setTitle` (igual nas versões), `setSub` (opcional, bilíngue).
- `explanation`: o texto, em inglês (texto simples, não bilíngue). Aparece na aba Texto e em "Reler o texto" acima de cada exercício.
- `vocab`: glossário (aba Glossário). `credit` (bilíngue) e `sources:[{title, url}]` aparecem abaixo do texto.
- `writing:{task:{pt,en}, prompt:"..."}`: aba Escrita, com a tarefa e o prompt para o aluno copiar numa IA.
- O seletor EN | PT segue as instruções do primeiro exercício. A lição abre na aba Texto.
- Quatro exercícios por versão, do mais fácil ao mais difícil. Direitos autorais: texto original só se for de domínio público; senão, texto escrito a partir de fontes, com a lista de fontes.
