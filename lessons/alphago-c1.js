// Gerado por tools/build-readings.mjs a partir de tools/readings/alphago.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"alphago-c1",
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
  level:"C1",
  part:1,
  order:714,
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
    <h2>What move 37 did and did not show</h2>
    <p>Milestones in artificial intelligence tend to be celebrated as victories over human intelligence and then quietly reclassified as mere computation. Chess followed that path after 1997. AlphaGo's 4–1 victory over Lee Sedol in March 2016 resists the same deflation, not because Go is a nobler game, but because of how the victory was achieved. Deep Blue had won by searching deeper than any human could; AlphaGo won, in part, by acquiring something that looked uncomfortably like judgment.</p>
    <p>The technical contribution, set out in Nature in January 2016, lay in combining deep neural networks with Monte Carlo tree search. Go had resisted conventional methods because its branching factor and game length make exhaustive search infeasible and because positional evaluation had never been reduced to explicit heuristics. AlphaGo's policy network, bootstrapped by supervised learning on expert games and improved through reinforcement learning from self-play, narrowed the search to plausible moves; its value network, trained on self-generated positions, replaced the hand-coded evaluation functions on which earlier programs had depended. The architecture effectively distilled the pattern recognition of strong players and then refined it beyond them.</p>
    <p>Move 37 of the second game became the emblem of that refinement. A fifth-line shoulder hit, it violated principles that generations of professionals had internalized, and the system's own policy network had assigned it a probability of roughly one in ten thousand of being played by a human. Its value lay in whole-board considerations whose payoff became apparent only many moves later. Yet the match also exposed the system's brittleness: in game four, Lee's wedge at move 78 — a move AlphaGo had judged improbable — precipitated a sequence of errors so poor that commentators compared them to a beginner's.</p>
    <p>The subsequent trajectory complicates any simple narrative of machine triumph. AlphaGo Zero, trained without human games, surpassed the version that beat Lee, suggesting that human data had been a scaffold rather than a necessity. At the same time, professional Go did not die; it was transformed, as players adopted AI-inspired openings and used engines as tutors. Lee's retirement in 2019, explained by the observation that AI "cannot be defeated," captures one response. The game's renewed vitality captures another: that superhuman performance in a domain need not extinguish human practice within it, though it inevitably changes what that practice is for.</p>`,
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
      <tr><td>milestone</td><td>marco</td></tr>
      <tr><td>to reclassify</td><td>reclassificar</td></tr>
      <tr><td>deflation</td><td>esvaziamento, desvalorização</td></tr>
      <tr><td>noble</td><td>nobre</td></tr>
      <tr><td>exhaustive search</td><td>busca exaustiva</td></tr>
      <tr><td>infeasible</td><td>inviável</td></tr>
      <tr><td>heuristic</td><td>heurística</td></tr>
      <tr><td>to bootstrap</td><td>inicializar, dar partida</td></tr>
      <tr><td>to narrow</td><td>estreitar, reduzir</td></tr>
      <tr><td>hand-coded</td><td>codificado à mão</td></tr>
      <tr><td>to distill</td><td>destilar, condensar</td></tr>
      <tr><td>emblem</td><td>emblema</td></tr>
      <tr><td>to internalize</td><td>internalizar</td></tr>
      <tr><td>payoff</td><td>retorno, recompensa</td></tr>
      <tr><td>brittleness</td><td>fragilidade</td></tr>
      <tr><td>to precipitate</td><td>precipitar, desencadear</td></tr>
      <tr><td>scaffold</td><td>andaime, apoio provisório</td></tr>
      <tr><td>engine</td><td>motor (programa de análise)</td></tr>
      <tr><td>vitality</td><td>vitalidade</td></tr>
      <tr><td>to extinguish</td><td>extinguir</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: quando uma máquina supera os humanos numa atividade intelectual, essa atividade perde valor para as pessoas? Use o go e o xadrez como exemplos.</p><p>Apresente os dois lados, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
      en:`<h3>Your turn</h3><p>Write a short essay of 250 to 300 words in English. Question: when a machine surpasses humans at an intellectual activity, does that activity lose its value for people? Use Go and chess as examples.</p><p>Present both sides, address at least one counterargument and end with a clear position. Use a formal register.</p>`
    },
    prompt:`I am a Brazilian IT professional learning English, at level C1 (CEFR). Below is a short essay I wrote in English on whether intellectual activities lose value when machines surpass humans at them.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a technology essay would phrase them.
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
          q:"The first paragraph claims that AI milestones are often ___.",
          o:["later dismissed as mere computation","forgotten as soon as they are announced","seen mainly as threats to human jobs"],
          a:0,
          why:{pt:"Depois reclassificados como mera computação.", en:"Later reclassified as mere computation."}
        },
        {
          q:"AlphaGo's victory resists \"deflation\" because ___.",
          o:["it involved something resembling judgment","Go is a nobler game than chess","it came from searching deeper than humans"],
          a:0,
          why:{pt:"Envolveu algo parecido com julgamento.", en:"It involved something like judgment."}
        },
        {
          q:"The value network replaced ___.",
          o:["hand-coded evaluation functions","the supervised policy network","the Monte Carlo tree search"],
          a:0,
          why:{pt:"Substituiu funções de avaliação codificadas à mão.", en:"It replaced hand-coded evaluation functions."}
        },
        {
          q:"The value of move 37 became clear ___.",
          o:["only many moves later","immediately, to every commentator","after the whole match had ended"],
          a:0,
          why:{pt:"Só muitos lances depois.", en:"Only many moves later."}
        },
        {
          q:"Game four is cited as evidence of AlphaGo's ___.",
          o:["brittleness","creativity","speed"],
          a:0,
          why:{pt:"Fragilidade.", en:"Brittleness."}
        },
        {
          q:"The final paragraph argues that superhuman AI in a domain ___.",
          o:["changes human practice without ending it","always brings that human practice to an end","has little real effect on human players"],
          a:0,
          why:{pt:"Transforma a prática humana sem extingui-la.", en:"It transforms human practice without extinguishing it."}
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
        "Milestones tend to be celebrated and then quietly reclassified [[1]] mere computation.",
        "The victory resists deflation, not because Go is nobler, [[2]] because of how it was achieved.",
        "The technical contribution lay [[3]] combining neural networks with tree search.",
        "Evaluation had never been reduced [[4]] explicit heuristics.",
        "The architecture refined the pattern recognition of strong players [[5]] them.",
        "Its value lay in considerations [[6]] payoff became apparent much later.",
        "The errors were [[7]] poor that commentators compared them to a beginner's.",
        "Human data had been a scaffold rather [[8]] a necessity."
      ],
      answers:{
        "1":["as"],
        "2":["but"],
        "3":["in"],
        "4":["to"],
        "5":["beyond"],
        "6":["whose"],
        "7":["so"],
        "8":["than"]
      },
      why:{
        "1":{pt:"Reclassify as — reclassificar como.", en:"Reclassify as."},
        "2":{pt:"Not because X but because Y.", en:"Not because X but because Y."},
        "3":{pt:"Lie in — residir em.", en:"Lie in."},
        "4":{pt:"Reduce to — reduzir a.", en:"Reduce to."},
        "5":{pt:"Beyond them — além deles.", en:"Beyond them."},
        "6":{pt:"Whose — cujo.", en:"Whose."},
        "7":{pt:"So + adjetivo + that.", en:"So + adjective + that."},
        "8":{pt:"Rather than.", en:"Rather than."}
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
        "Exhaustive search is [[1]] in Go.",
        "The policy network was [[2]] by supervised learning.",
        "Move 37 [[3]] long-established principles.",
        "The match exposed the system's [[4]].",
        "Lee's wedge was a move AlphaGo had judged [[5]].",
        "Professional Go showed renewed [[6]] after the match."
      ],
      hint:{"1":"FEASIBLE", "2":"BOOT", "3":"VIOLATION", "4":"BRITTLE", "5":"PROBABLE", "6":"VITAL"},
      answers:{
        "1":["infeasible"],
        "2":["bootstrapped"],
        "3":["violated"],
        "4":["brittleness"],
        "5":["improbable"],
        "6":["vitality"]
      },
      why:{
        "1":{pt:"In- + feasible — infeasible.", en:"In- + feasible — infeasible."},
        "2":{pt:"Bootstrap, no particípio — bootstrapped.", en:"Bootstrap, participle — bootstrapped."},
        "3":{pt:"Verbo de violation, no passado — violated.", en:"Verb from violation, past — violated."},
        "4":{pt:"Brittle + -ness — brittleness.", en:"Brittle + -ness — brittleness."},
        "5":{pt:"Im- + probable — improbable.", en:"Im- + probable — improbable."},
        "6":{pt:"Substantivo de vital: -ITY — vitality.", en:"Noun from vital: -ITY — vitality."}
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
Não altere a palavra dada. Digite de três a seis palavras, contando a palavra dada. Formas contraídas contam como duas palavras (don't = do not).

Exemplo: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Resposta: was rejected by`,
        en:`Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in capitals.
Do not change the word given. Type between three and six words, including the word given. Contractions count as two words (don't = do not).

Example: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Answer: was rejected by`
      },
      lines:[
        {src:"Deep Blue won because it could search deeper than any human.", key:"SEARCHING", text:"Deep Blue won [[1]] than any human could."},
        {
          src:"The contribution consisted in combining neural networks with tree search.",
          key:"LAY",
          text:"The contribution [[2]] neural networks with tree search."
        },
        {
          src:"Nobody had ever managed to express evaluation as explicit heuristics.",
          key:"REDUCED",
          text:"Evaluation had [[3]] explicit heuristics."
        },
        {
          src:"Human data had been a temporary support, not something essential.",
          key:"SCAFFOLD",
          text:"Human data had been [[4]] a necessity."
        },
        {src:"Superhuman performance does not have to end human practice.", key:"NEED", text:"Superhuman performance [[5]] human practice."}
      ],
      answers:{
        "1":["by searching deeper"],
        "2":["lay in combining"],
        "3":["never been reduced to"],
        "4":["a scaffold rather than"],
        "5":["need not extinguish","need not end"]
      },
      why:{
        "1":{pt:"By + -ing.", en:"By + -ing."},
        "2":{pt:"Lie in + -ing — consistir em.", en:"Lie in + -ing."},
        "3":{pt:"Reduce to — reduzir a.", en:"Reduce to."},
        "4":{pt:"X rather than Y.", en:"X rather than Y."},
        "5":{pt:"Need not — não precisa.", en:"Need not."}
      }
    }
  ]
});
