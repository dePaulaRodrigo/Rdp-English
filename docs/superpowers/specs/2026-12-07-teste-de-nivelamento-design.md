# Teste de nivelamento — desenho (07/12/2026)

## Para que serve
Pedido do Rodrigo: um teste **só de gramática**, opcional, que dê ao aluno três coisas:
1. uma noção geral do seu nível;
2. os tópicos em que ele precisa focar;
3. o próximo passo.

Listening, reading, writing e speaking ficam fora (decisão do Rodrigo, 07/12/2026): listening depende de áudio, que ainda não existe; writing depende de correção de texto livre, que o site não faz.

## Objetivos
- O aluno faz o teste quando quiser, sem obrigação: logo depois de gerar o código ou pela tela de Progressão, onde o convite fica em destaque.
- O resultado sugere um nível, lista as lições a revisar e aponta a próxima lição.
- O teste gera dados consistentes para, no futuro, medir a dificuldade real de cada item (plano de evidências: versão fixa até cerca de 50 alunos, depois calibração e versão adaptativa).

## Não objetivos
- Não é certificado nem nível oficial. O texto do resultado diz que é uma estimativa.
- Não é adaptativo item a item (abordagem B). Isso só faz sentido com itens já calibrados em alunos reais.
- Não mede vocabulário, compreensão de texto, escuta, escrita nem fala.

## O que faria o teste fracassar, mesmo funcionando
- Ser longo e desanimador para quem é iniciante.
- Impor um nível ao aluno sem ele concordar.
- Itens com mais de uma resposta defensável (regra do site para múltipla escolha: só uma opção pode servir).
- Pegadinhas. Difícil, sim; armadilha, não (padrão do site).

## Abordagens consideradas
- **A. Por etapas, do A1 ao C1, com parada (escolhida pelo Rodrigo).** Blocos de 8 itens por nível. Quem vai mal num bloco recebe a oferta de parar. Curto para iniciantes; todos veem os mesmos itens na mesma ordem, o que dá dados limpos para calibrar.
- B. Adaptativo item a item. Mais preciso e mais curto, mas exige dificuldade já medida; feito agora, a precisão seria só aparente. Fica para depois dos ~50 alunos.
- C. Fixo, todos os itens para todos. Melhores dados, mas longo e desanimador para quem é A1.

**Acréscimo do Rodrigo à abordagem A:** quando o aluno vai mal num bloco, o teste não para sozinho. Aparece um aviso: "Daqui para a frente, o teste estará além do seu nível atual. Quer continuar mesmo assim ou parar aqui?" O aluno escolhe.

## Como funciona

### Estrutura
- Cinco blocos, nesta ordem: A1, A2, B1, B2, C1. Oito itens por bloco; no máximo 40 itens.
- Cada item é múltipla escolha com quatro opções, uma só correta, e é ligado a **uma lição** do Inglês Cotidiano daquele nível (campo `lesson`). Os oito itens de um bloco testam oito lições diferentes, escolhidas entre as mais centrais do nível. *(Decisão do Claude.)*
- Itens novos, escritos para o teste; não reaproveitam itens das lições, para o aluno não reconhecê-los. *(Decisão do Claude.)*
- Sem correção durante o teste e sem cronômetro. *(Decisão do Claude.)*
- A ordem dos itens dentro do bloco é fixa; a ordem das opções é embaralhada. *(Decisão do Claude: a ordem fixa dos itens mantém os dados comparáveis; embaralhar as opções evita decorar a posição.)*

### Regra de cada bloco *(decisão do Claude)*
- Bloco aprovado: **5 ou mais acertos em 8**. Com quatro opções, chutar dá em média 2 acertos; chegar a 5 no chute tem chance de cerca de 3%.
- Bloco não aprovado: aparece o aviso de continuar ou parar. Se o aluno continuar e for mal em outro bloco, o aviso aparece de novo.

### Nível sugerido *(decisão do Claude)*
- O nível sugerido é **o primeiro bloco não aprovado**: é o nível em que o aluno tem o que estudar. Exemplo: aprovou A1 e A2, não aprovou B1 → nível sugerido B1.
- Se aprovar todos os cinco blocos, o nível sugerido é C1, com a mensagem de que ele domina a gramática do teste. *(O site tem uma única lição C2; sugerir C2 levaria o aluno a quase nada.)*
- Blocos aprovados **depois** de um bloco não aprovado não sobem o nível sugerido, mas aparecem no resultado ("No B2, você acertou 6 de 8"). Assim, um acerto alto num nível acima não esconde uma lacuna embaixo.

### Resultado
Rascunho da tela:

```
Seu resultado
Nível sugerido: B1
Estimativa feita a partir de 24 questões de gramática.

A1 ███████░ 7 de 8      A2 ██████░░ 6 de 8
B1 ███░░░░░ 3 de 8      (parou aqui)

Para focar
  Past Perfect (B1)            → abrir a lição
  Passive Voice (B1)           → abrir a lição
  Present Perfect (A2)         → abrir a lição

[ Começar no B1 ]   Ver progressão
```

- **Para focar:** as lições dos itens errados, do A1 até o nível sugerido, das mais básicas para as mais avançadas. Erros acima do nível sugerido não entram; são esperados. *(Decisão do Claude.)*
- **Próximo passo:** o botão "Começar no B1" chama `setLevel("B1", "test")`. Só esse botão muda o nível do aluno; o teste sugere, nunca impõe (aprovado pelo Rodrigo). Depois do clique, o aluno vai para a Progressão, onde já aparece a próxima lição recomendada daquele nível.
- O resultado **não mostra as respostas certas** de cada item, para que o teste continue útil se o aluno o refizer e para não contaminar a calibração futura. *(Decisão do Claude.)*

### Onde o teste aparece
- **Depois de gerar o código:** na tela que mostra as quatro palavras, abaixo de "Já anotei", um convite secundário: "Opcional: faça o teste de nível (cerca de 15 minutos)".
- **Tela de Progressão:** um cartão em destaque no topo enquanto o aluno não tiver feito o teste; depois, um link discreto "Refazer o teste de nível" e o último resultado.
- Endereço próprio: `#nivelamento`.

### Dados
- Novo campo nos dados do código: `placement`, com o teste em andamento (respostas até agora) e o último resultado (data, acertos por bloco, nível sugerido, lições para focar, se o aluno aceitou o nível).
- Teste em andamento é salvo a cada resposta: o aluno pode sair e continuar depois, em qualquer aparelho. *(Decisão do Claude.)*
- Refazer o teste é permitido. O nível inicial (`levels.start`) continua sendo definido só pelo **primeiro** resultado aceito, como já estava previsto. *(Decisão do Claude; segue a regra já documentada.)*
- Saneamento ao carregar e junção entre aparelhos como no resto dos dados (vale o registro mais recente).
- Estatísticas anônimas: início, cada resposta (item, certa ou errada, opção), parada ou continuação após o aviso, conclusão com nível sugerido e se foi aceito. Mesmo padrão dos exercícios; o código de professor não envia nada.

### Arquivos
- `placement.js`: os 40 itens, carregado só quando o aluno abre o teste.
- `tools/build.mjs` passa a conferir o arquivo: oito itens por bloco, quatro opções, resposta válida, `lesson` existente e do mesmo nível do bloco, oito lições diferentes por bloco.
- Textos da interface na tabela `UI` (português).

## Restrições
- Mesmas regras do site: inglês americano; nenhum item depende de diferença entre americano e britânico; registro culto; sem estereótipos; exemplos gerais mas não genéricos.
- Não mudar ids de lições ou exercícios publicados.
- Testar no navegador local com a cópia do aparelho e os pedidos ao Supabase cortados (método aprovado pelo Rodrigo em 07/12/2026).

## Deixado para quem constrói
- Escolha das oito lições de cada bloco (as mais centrais do nível) e a redação dos itens, seguindo as regras acima.
- Visual das telas, no padrão atual do site (identidade visual, modo escuro, celular primeiro).
