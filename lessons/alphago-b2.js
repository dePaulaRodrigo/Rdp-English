// Gerado por tools/build-readings.mjs a partir de tools/readings/alphago.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"alphago-b2",
  title:"Move 37",
  kind:"reading",
  set:"alphago",
  setTitle:"Move 37",
  setSub:{pt:"AlphaGo contra Lee Sedol, Seul, março de 2016", en:"AlphaGo vs. Lee Sedol, Seoul, March 2016"},
  setSum:{
    pt:"Em março de 2016, o programa AlphaGo, da DeepMind, venceu o sul-coreano Lee Sedol, um dos maiores jogadores de go do mundo, por 4 a 1. Especialistas achavam que isso levaria mais uma década. O texto explica por que o go era um desafio tão difícil para computadores, como o AlphaGo aprendeu a jogar e o que o famoso \"lance 37\" revelou sobre criatividade humana e de máquina.",
    en:"In March 2016, DeepMind's AlphaGo program beat South Korea's Lee Sedol, one of the greatest Go players in the world, 4–1. Experts had thought this would take another decade. The text explains why Go was such a hard challenge for computers, how AlphaGo learned to play and what the famous \"move 37\" revealed about human and machine creativity."
  },
  year:2016,
  area:"ti",
  icon:"⚫",
  color:"#e3edf9",
  level:"B2",
  part:1,
  order:713,
  tags:[
    "IT",
    "TI",
    "AlphaGo",
    "DeepMind",
    "Go",
    "artificial intelligence",
    "inteligência artificial",
    "machine learning",
    "aprendizado de máquina",
    "neural network",
    "rede neural",
    "reinforcement learning",
    "Lee Sedol"
  ],
  explanation:`
    <h2>Intuition, computed</h2>
    <p>For decades, Go served as a benchmark that artificial intelligence could not meet. After IBM's Deep Blue defeated Garry Kasparov at chess in 1997, the techniques behind it — brute-force search guided by hand-crafted evaluation rules — proved hopeless for Go. The branching factor is roughly 250 moves per turn against chess's 35, games last longer, and, crucially, no one could write down a reliable formula for judging a position. Top professionals explain their choices in terms of shape, balance and feeling. As late as 2014, many researchers expected a decade or more to pass before a machine beat a top player.</p>
    <p>DeepMind's AlphaGo, described in Nature in January 2016, replaced explicit rules with learned judgment. A "policy network," initially trained by supervised learning on some 30 million positions from expert games, proposed candidate moves; a "value network," trained on positions generated through self-play, estimated the probability of winning. Monte Carlo tree search then explored the most promising lines, consulting both networks. Reinforcement learning — millions of games against earlier versions of itself — refined the policy beyond its human origins.</p>
    <p>The match against Lee Sedol in Seoul in March 2016, followed by an audience DeepMind put at over 200 million, provided a public test. AlphaGo won the first three games. Its 37th move in game two, a "shoulder hit" on the fifth line that professional convention would discourage, initially baffled commentators; the program's own policy network had rated it a one-in-ten-thousand human choice, yet it proved decisive. In game four, Lee answered with a wedge at move 78 that AlphaGo had misjudged, and the program's play collapsed. The final score was 4–1.</p>
    <p>The aftermath was arguably more significant than the match. AlphaGo Zero, published in 2017, dispensed with human data altogether and surpassed its predecessor within days of training. Professional players, meanwhile, began studying AI moves and revising centuries-old opening theory. The episode suggested that machines might not merely imitate human expertise but extend it — and raised the question of what remains distinctively human in domains once defined by intuition.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {title:"Google DeepMind — AlphaGo", url:"https://deepmind.google/research/breakthroughs/alphago/"},
    {
      title:"Silver et al. — Mastering the game of Go with deep neural networks and tree search, Nature (2016)",
      url:"https://doi.org/10.1038/nature16961"
    },
    {title:"Silver et al. — Mastering the game of Go without human knowledge, Nature (2017)", url:"https://doi.org/10.1038/nature24270"},
    {
      title:"Wired — In Two Moves, AlphaGo and Lee Sedol Redefined the Future (2016)",
      url:"https://www.wired.com/2016/03/two-moves-alphago-lee-sedol-redefined-future/"
    }
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>benchmark</td><td>referência, marco de comparação</td></tr>
      <tr><td>brute-force search</td><td>busca por força bruta</td></tr>
      <tr><td>hand-crafted</td><td>feito à mão, criado manualmente</td></tr>
      <tr><td>evaluation rule</td><td>regra de avaliação</td></tr>
      <tr><td>hopeless</td><td>inútil, sem esperança</td></tr>
      <tr><td>branching factor</td><td>fator de ramificação</td></tr>
      <tr><td>shape</td><td>forma (no go)</td></tr>
      <tr><td>supervised learning</td><td>aprendizado supervisionado</td></tr>
      <tr><td>candidate move</td><td>lance candidato</td></tr>
      <tr><td>self-play</td><td>partidas contra si mesmo</td></tr>
      <tr><td>Monte Carlo tree search</td><td>busca em árvore Monte Carlo</td></tr>
      <tr><td>to refine</td><td>aperfeiçoar</td></tr>
      <tr><td>convention</td><td>convenção</td></tr>
      <tr><td>to baffle</td><td>deixar perplexo</td></tr>
      <tr><td>decisive</td><td>decisivo</td></tr>
      <tr><td>to misjudge</td><td>avaliar mal</td></tr>
      <tr><td>to collapse</td><td>desmoronar</td></tr>
      <tr><td>aftermath</td><td>desdobramentos</td></tr>
      <tr><td>to dispense with</td><td>dispensar</td></tr>
      <tr><td>to surpass</td><td>superar</td></tr>
      <tr><td>opening theory</td><td>teoria de aberturas</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como para colegas de TI, a diferença entre a abordagem do Deep Blue e a do AlphaGo.</li><li>Dê a sua opinião: o fato de jogadores profissionais estudarem os lances da IA é um ganho ou uma perda para o jogo e para a criatividade humana?</li></ol>`,
      en:`<h3>Your turn</h3><p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as if to IT colleagues, the difference between Deep Blue's approach and AlphaGo's.</li><li>Give your opinion: is the fact that professional players now study AI moves a gain or a loss for the game and for human creativity?</li></ol>`
    },
    prompt:`I am a Brazilian IT professional learning English, at level B2 (CEFR). Below is a short text I wrote in English about the match between AlphaGo and Lee Sedol.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Check my IT vocabulary: tell me if any term would sound wrong or unusual to an English-speaking machine learning engineer, and suggest the standard term.
4. Tell me my three most frequent types of mistakes.
5. Estimate my CEFR level based on this text.

Do not change my ideas or my opinion, and do not add arguments of your own. My text:

`
  },
  exercises:[
    {
      id:"comprehension", rev:1,
      title:"Close Reading",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Escolha a opção certa de acordo com o texto. A correção aparece no final.",
        en:"Choose the correct option according to the text. You will see the answers at the end."
      },
      items:[
        {
          q:"Deep Blue's techniques failed at Go mainly because ___.",
          o:["nobody could write a reliable formula to judge positions","computers in the 1990s were too slow to search at all","the rules of Go are too complicated to program"],
          a:0,
          why:{pt:"Ninguém conseguia formular a avaliação de posições.", en:"No one could formalize position evaluation."}
        },
        {
          q:"AlphaGo's value network was used to ___.",
          o:["estimate the probability of winning","propose the candidate moves to search","learn from 30 million human positions"],
          a:0,
          why:{pt:"Estimar a probabilidade de vitória.", en:"Estimate the probability of winning."}
        },
        {
          q:"Move 37 baffled commentators because it ___.",
          o:["went against professional convention","broke one of the official rules of Go","was played far too early in the game"],
          a:0,
          why:{pt:"Contrariava a convenção profissional.", en:"It went against professional convention."}
        },
        {
          q:"In game four, AlphaGo lost because ___.",
          o:["it misjudged Lee's move","its hardware failed","Lee changed the rules"],
          a:0,
          why:{pt:"Avaliou mal o lance de Lee.", en:"It misjudged Lee's move."}
        },
        {
          q:"According to the last paragraph, the episode suggested that machines can ___.",
          o:["extend human expertise","do no more than copy humans","never be truly creative in Go"],
          a:0,
          why:{pt:"Podem ampliar a expertise humana.", en:"They can extend human expertise."}
        }
      ]
    },
    {
      id:"open-cloze",
      title:"Open Cloze",
      type:"gap",
      layout:"text",
      input:"type",
      instructions:{
        pt:`Leia o texto e pense na palavra que melhor completa cada lacuna. Digite uma só palavra em cada lacuna; não há opções para escolher.
As palavras que faltam costumam ser palavras gramaticais curtas (preposições, artigos, pronomes, verbos auxiliares, conectivos) ou parte de uma expressão fixa. Leia a frase inteira antes de responder: as palavras depois da lacuna muitas vezes decidem a resposta.

Exemplo: The court ruled ___ favor of the company.
Resposta: in`,
        en:`Read the text and think of the word that best fits each gap. Type one word only in each gap; there are no options to choose from.
The missing words are usually short grammar words (prepositions, articles, pronouns, auxiliary verbs, linking words) or part of a fixed expression. Read the whole sentence before you answer: the words after the gap often decide the answer.

Example: The court ruled ___ favor of the company.
Answer: in`
      },
      lines:[
        "Go served as a benchmark that AI could not [[1]].",
        "The branching factor is roughly 250 moves per turn [[2]] chess's 35.",
        "As late [[3]] 2014, many expected a decade to pass.",
        "AlphaGo replaced explicit rules [[4]] learned judgment.",
        "The policy network was trained [[5]] some 30 million positions.",
        "The match was followed by an audience DeepMind put [[6]] over 200 million.",
        "AlphaGo Zero dispensed [[7]] human data altogether.",
        "Machines might not merely imitate human expertise [[8]] extend it."
      ],
      answers:{
        "1":["meet","beat","pass"],
        "2":["against","versus"],
        "3":["as"],
        "4":["with"],
        "5":["on"],
        "6":["at"],
        "7":["with"],
        "8":["but"]
      },
      why:{
        "1":{pt:"Meet a benchmark — atingir uma referência.", en:"Meet a benchmark."},
        "2":{pt:"Against — em comparação com.", en:"Against — compared with."},
        "3":{pt:"As late as — ainda em.", en:"As late as."},
        "4":{pt:"Replace X with Y.", en:"Replace X with Y."},
        "5":{pt:"Train on — treinar com.", en:"Train on."},
        "6":{pt:"Put an audience at — estimar em.", en:"Put a number at."},
        "7":{pt:"Dispense with — dispensar.", en:"Dispense with."},
        "8":{pt:"Not merely X but Y.", en:"Not merely X but Y."}
      }
    },
    {
      id:"word-formation",
      title:"Word Formation",
      type:"gap",
      layout:"text",
      input:"type",
      instructions:{
        pt:`Leia o texto. Ao lado de cada lacuna há uma palavra em maiúsculas. Transforme essa palavra para que ela caiba na lacuna e digite a forma nova.
Pode ser preciso mudar a classe da palavra (substantivo, verbo, adjetivo ou advérbio), acrescentar um prefixo (un-, in-, dis-, mis-), acrescentar um sufixo (-tion, -ment, -ful, -ly) ou passá-la para o plural. Confira se a frase pede um sentido positivo ou negativo. Digite uma só palavra.

Exemplo: Many lawyers thought the new rule was ___. (FAIR)
Resposta: unfair`,
        en:`Read the text. Next to each gap there is a word in capitals. Change that word so that it fits the gap, and type the new form.
You may need to change the word class (noun, verb, adjective or adverb), add a prefix (un-, in-, dis-, mis-), add a suffix (-tion, -ment, -ful, -ly) or make it plural. Check whether the sentence needs a positive or a negative meaning. Type one word only.

Example: Many lawyers thought the new rule was ___. (FAIR)
Answer: unfair`
      },
      lines:[
        "Brute-force search proved [[1]] for Go.",
        "Position evaluation was not [[2]] in Go.",
        "AlphaGo's policy went beyond its human [[3]].",
        "The program's play [[4]] after Lee's wedge.",
        "AlphaGo Zero quickly [[5]] its predecessor.",
        "What remains [[6]] human in such domains?"
      ],
      hint:{"1":"HOPE", "2":"RELY", "3":"ORIGINATE", "4":"COLLAPSE", "5":"PASS", "6":"DISTINCT"},
      answers:{
        "1":["hopeless"],
        "2":["reliable"],
        "3":["origins"],
        "4":["collapsed"],
        "5":["surpassed"],
        "6":["distinctively"]
      },
      why:{
        "1":{pt:"Hope + -less — hopeless.", en:"Hope + -less — hopeless."},
        "2":{pt:"Rely + -able — reliable.", en:"Rely + -able — reliable."},
        "3":{pt:"Substantivo plural — origins.", en:"Plural noun — origins."},
        "4":{pt:"Passado — collapsed.", en:"Past — collapsed."},
        "5":{pt:"Sur- + pass, no passado — surpassed.", en:"Sur- + pass, past — surpassed."},
        "6":{pt:"Distinct → distinctive → distinctively.", en:"Distinct → distinctive → distinctively."}
      }
    },
    {
      id:"transformation",
      title:"Key Word Transformation",
      type:"gap",
      layout:"transform",
      input:"type",
      instructions:{
        pt:`Complete a segunda frase para que ela tenha sentido semelhante ao da primeira, usando a palavra dada em maiúsculas.
Não altere a palavra dada. Digite de duas a cinco palavras, contando a palavra dada. Formas contraídas contam como duas palavras (don't = do not).

Exemplo: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Resposta: was rejected by`,
        en:`Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in capitals.
Do not change the word given. Type between two and five words, including the word given. Contractions count as two words (don't = do not).

Example: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Answer: was rejected by`
      },
      lines:[
        {src:"AI had not been able to reach the standard Go represented.", key:"MEET", text:"Go served as a benchmark that AI [[1]]."},
        {
          src:"Even in 2014, many researchers expected a decade to pass.",
          key:"LATE",
          text:"[[2]] 2014, many researchers expected a decade to pass."
        },
        {src:"AlphaGo used learned judgment instead of explicit rules.", key:"REPLACED", text:"AlphaGo [[3]] learned judgment."},
        {src:"AlphaGo Zero did not use human data at all.", key:"DISPENSED", text:"AlphaGo Zero [[4]] data altogether."},
        {
          src:"Machines may extend human expertise, not just imitate it.",
          key:"MERELY",
          text:"Machines may [[5]] human expertise but extend it."
        }
      ],
      answers:{
        "1":["could not meet","couldn't meet"],
        "2":["As late as"],
        "3":["replaced explicit rules with"],
        "4":["dispensed with human"],
        "5":["not merely imitate"]
      },
      why:{
        "1":{pt:"Could not + verbo.", en:"Could not + verb."},
        "2":{pt:"As late as — ainda em.", en:"As late as."},
        "3":{pt:"Replace X with Y.", en:"Replace X with Y."},
        "4":{pt:"Dispense with — dispensar.", en:"Dispense with."},
        "5":{pt:"Not merely X but Y.", en:"Not merely X but Y."}
      }
    }
  ]
});
