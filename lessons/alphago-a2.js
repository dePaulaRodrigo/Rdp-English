// Gerado por tools/build-readings.mjs a partir de tools/readings/alphago.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"alphago-a2",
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
  level:"A2",
  part:1,
  order:711,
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
    <h2>A computer beats a champion</h2>
    <p>Go is a very old board game from China. Two players put black and white stones on a board with 19 lines in each direction. The rules are simple, but the game is extremely difficult. There are more possible positions in Go than atoms in the universe.</p>
    <p>Computers beat the best chess players in the 1990s, but Go was different. For many years, computer programs played Go like beginners. Experts said that a computer would need ten more years to beat a top player.</p>
    <p>Then a British company called DeepMind, owned by Google, created AlphaGo. In March 2016, AlphaGo played five games against Lee Sedol, from South Korea, one of the best players in the world. More than 200 million people watched online.</p>
    <p>AlphaGo won 4–1. In the second game, it played a very strange move, "move 37." At first, the experts thought it was a mistake. Later, they understood that it was brilliant. In the fourth game, Lee Sedol played his own brilliant move and won. It was the only game a human won against AlphaGo.</p>`,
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
      <tr><td>board game</td><td>jogo de tabuleiro</td></tr>
      <tr><td>stone</td><td>pedra</td></tr>
      <tr><td>direction</td><td>direção</td></tr>
      <tr><td>rule</td><td>regra</td></tr>
      <tr><td>extremely</td><td>extremamente</td></tr>
      <tr><td>position</td><td>posição</td></tr>
      <tr><td>atom</td><td>átomo</td></tr>
      <tr><td>to beat</td><td>vencer, derrotar</td></tr>
      <tr><td>beginner</td><td>iniciante</td></tr>
      <tr><td>top player</td><td>jogador de elite</td></tr>
      <tr><td>owned by</td><td>de propriedade de</td></tr>
      <tr><td>to watch</td><td>assistir</td></tr>
      <tr><td>move</td><td>lance, jogada</td></tr>
      <tr><td>strange</td><td>estranho</td></tr>
      <tr><td>mistake</td><td>erro</td></tr>
      <tr><td>brilliant</td><td>brilhante, genial</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é o go? Por que era difícil para computadores? O que aconteceu em março de 2016?</p><p>Use o passado: <i>played, won, thought, understood</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: what is Go? Why was it hard for computers? What happened in March 2016?</p><p>Use the past: <i>played, won, thought, understood</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about the match between AlphaGo and Lee Sedol.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake in one short sentence, in Brazilian Portuguese.
3. Tell me my three most frequent types of mistakes.
4. Estimate my CEFR level based on this text.
5. Suggest one more sentence I could add, in simple English.

Do not change my ideas. My text:

`
  },
  exercises:[
    {
      id:"comprehension",
      title:"Understanding the Text",
      type:"mc",
      instructions:{pt:"Escolha a opção certa de acordo com o texto.", en:"Choose the correct option according to the text."},
      items:[
        {
          q:"Go is a board game from ___.",
          o:["China","Japan","Britain"],
          a:0,
          why:{pt:"O go vem da China.", en:"Go comes from China."}
        },
        {
          q:"Computers beat the best chess players in the ___.",
          o:["1990s","2010s","1970s"],
          a:0,
          why:{pt:"Nos anos 1990.", en:"In the 1990s."}
        },
        {
          q:"AlphaGo was created by ___.",
          o:["DeepMind","Lee Sedol","a Chinese university"],
          a:0,
          why:{pt:"Pela DeepMind.", en:"By DeepMind."}
        },
        {
          q:"The final result was ___ for AlphaGo.",
          o:["4–1","5–0","3–2"],
          a:0,
          why:{pt:"4 a 1.", en:"4–1."}
        },
        {
          q:"At first, experts thought move 37 was ___.",
          o:["a mistake","brilliant","illegal"],
          a:0,
          why:{pt:"Acharam que era erro.", en:"They thought it was a mistake."}
        }
      ]
    },
    {
      id:"vocabulary",
      title:"Words from the Text",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Escolha a palavra que completa a frase. A correção aparece no final.",
        en:"Choose the word that completes the sentence. You will see the answers at the end."
      },
      items:[
        {
          q:"A person who is just starting to learn something is a ___.",
          o:["beginner","champion","player"],
          a:0,
          why:{pt:"Beginner — iniciante.", en:"Beginner."}
        },
        {
          q:"To win against someone is to ___ them.",
          o:["beat","watch","own"],
          a:0,
          why:{pt:"Beat — vencer.", en:"Beat."}
        },
        {
          q:"One action in a game, like putting a stone on the board, is a ___.",
          o:["move","rule","atom"],
          a:0,
          why:{pt:"Move — lance.", en:"Move."}
        },
        {
          q:"Something very, very clever is ___.",
          o:["brilliant","strange","simple"],
          a:0,
          why:{pt:"Brilliant — genial.", en:"Brilliant."}
        },
        {
          q:"Something you do wrong is a ___.",
          o:["mistake","position","direction"],
          a:0,
          why:{pt:"Mistake — erro.", en:"Mistake."}
        }
      ]
    },
    {
      id:"summary",
      title:"Summary",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Complete o resumo com as palavras do banco. Algumas palavras não se usam.",
        en:"Complete the summary with the words in the bank. Some words are not used."
      },
      lines:[
        "Go is an old [[1]] game with black and white stones.",
        "The rules are simple, but the game is extremely [[2]].",
        "In 2016, AlphaGo [[3]] Lee Sedol, one of the best players in the world.",
        "In the second game, it played a very [[4]] move.",
        "Experts first thought it was a [[5]], but it was [[6]]."
      ],
      bank:["board","difficult","beat","strange","mistake","brilliant","card","easy","lost"],
      answers:{
        "1":["board"],
        "2":["difficult"],
        "3":["beat"],
        "4":["strange"],
        "5":["mistake"],
        "6":["brilliant"]
      },
      why:{
        "1":{pt:"Board game — jogo de tabuleiro.", en:"Board game."},
        "2":{pt:"Difficult — difícil.", en:"Difficult."},
        "3":{pt:"Beat (passado igual ao presente) — venceu.", en:"Beat (past = present form)."},
        "4":{pt:"Strange — estranho.", en:"Strange."},
        "5":{pt:"Mistake — erro.", en:"Mistake."},
        "6":{pt:"Brilliant — genial.", en:"Brilliant."}
      }
    },
    {
      id:"past-irregular", rev:2,
      title:"Who Won?",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a forma certa do passado simples. Vários verbos são irregulares.",
        en:"Choose the correct past simple form. Several verbs are irregular."
      },
      lines:[
        "Computers [[1]] the best chess players in the 1990s.",
        "AlphaGo [[2]] four of the five games.",
        "More than 200 million people [[3]] the match online.",
        "The experts [[4]] that move 37 was a mistake.",
        "Later, they [[5]] that it was brilliant."
      ],
      opts:{
        "1":["beat","beating","beaten"],
        "2":["won","winning","win"],
        "3":["watched","watch","watches"],
        "4":["thought","thinking","thinks"],
        "5":["understood","understanding","understand"]
      },
      answers:{
        "1":["beat"],
        "2":["won"],
        "3":["watched"],
        "4":["thought"],
        "5":["understood"]
      },
      why:{
        "1":{pt:"Irregular: beat — beat.", en:"Irregular: beat — beat."},
        "2":{pt:"Irregular: win — won.", en:"Irregular: win — won."},
        "3":{pt:"Regular: watch — watched.", en:"Regular: watch — watched."},
        "4":{pt:"Irregular: think — thought.", en:"Irregular: think — thought."},
        "5":{pt:"Irregular: understand — understood.", en:"Irregular: understand — understood."}
      }
    }
  ]
});
