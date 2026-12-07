# Teste de nivelamento — plano de implementação

> Executado diretamente pelo Claude na mesma sessão (o Rodrigo aprovou o desenho e pediu a publicação).

**Objetivo:** teste de gramática opcional, em cinco blocos (A1–C1), que sugere o nível, lista as lições para focar e leva ao próximo passo.

**Arquitetura:** itens em `lessons/_placement.js` (carregado sob demanda, como as lições); validação em `tools/build.mjs`, que também grava a versão do arquivo no catálogo; tela `#nivelamento` e dados `placement` no `index.html`.

**Desenho:** `docs/superpowers/specs/2026-12-07-teste-de-nivelamento-design.md`

## Restrições globais
- Oito itens por bloco, quatro opções, uma só correta; cada item ligado a uma lição do mesmo nível; oito lições diferentes por bloco.
- Bloco aprovado com 5 ou mais acertos em 8. Itens em branco contam como erro.
- Nível sugerido = primeiro bloco não aprovado; todos aprovados → C1.
- Só o botão "Começar no X" chama `setLevel(X, "test")`.
- O resultado não mostra as respostas certas.
- Estatísticas com os tipos já aceitos pelo banco (`ex`, `answer`, `done`, `home`), lição `placement`; nenhuma mudança no banco.

## Pontos de atenção na revisão
1. Teste interrompido no meio e retomado (outro aparelho ou depois de recarregar): continua do bloco certo, com as respostas salvas.
2. Dados de `placement` corrompidos ou de formato antigo: descartados no saneamento, sem quebrar a Progressão.
3. Refazer o teste depois de um resultado aceito: o nível inicial (`levels.start`) não muda.
4. Aluno que vai mal no A1 e para: nível sugerido A1, lista de foco só com lições A1.
5. Código de professor: nada vai para as estatísticas.

## Tarefas
1. **Itens e validação.** `lessons/_placement.js` com `addPlacement({blocks:[{l, items:[{q, o, a, lesson}]}]})`; `tools/build.mjs` confere as regras acima e grava `const PLACEMENT_V` no `catalog.js`. Verificação: `node tools/build.mjs` → OK; um item quebrado de propósito → erro.
2. **Dados.** `sanitize`/`merge` aceitam `placement = {t, run:{a:[...], ord:[...], blk, stop}, last:{at, sc:[...], sug, miss:[...], acc}}`; junção pela maior `t`.
3. **Tela `#nivelamento`.** Introdução → blocos (8 itens por tela) → aviso de continuar/parar → resultado (nível, barras por bloco, lições para focar, "Começar no X", "Ver progressão", "Refazer o teste").
4. **Pontos de entrada.** Tela do código novo (convite secundário) e cartão na Progressão (destaque sem teste; resumo e "Refazer" depois).
5. **Teste no navegador local** (celular e computador, claro e escuro): fluxo completo com parada, com continuação, retomada após recarregar, aceite do nível; sem erros no console.
6. **Publicação e registro** nos documentos do projeto.
