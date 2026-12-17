// Gerado por tools/build-readings.mjs a partir de tools/readings/alphago.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"alphago-b1",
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
  level:"B1",
  part:1,
  order:712,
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
    <h2>Why Go was the last great challenge</h2>
    <p>When IBM's Deep Blue defeated the world chess champion Garry Kasparov in 1997, many people assumed that Go would soon follow. It did not. Go is played on a 19×19 board, and at each turn a player has around 250 possible moves, compared with about 35 in chess. The number of possible board positions is greater than the number of atoms in the observable universe, so a computer cannot simply calculate every possibility. Strong human players rely heavily on intuition — a sense of which moves "feel" right.</p>
    <p>DeepMind, a London company bought by Google in 2014, approached the problem with machine learning. Its program, AlphaGo, used two deep neural networks: one suggested promising moves, and the other estimated who was winning from any position. The networks first learned from about 30 million moves played by human experts. Then AlphaGo improved by playing millions of games against versions of itself, learning from its wins and losses. A search algorithm combined both networks to choose each move.</p>
    <p>In October 2015, AlphaGo beat the European champion, Fan Hui, 5–0. In March 2016, it faced Lee Sedol in Seoul in a five-game match with a prize of one million dollars. In game two, AlphaGo's 37th move surprised everyone: the system itself estimated that a human would play it with a probability of only one in ten thousand. Commentators called it "beautiful." Lee won game four with an equally unexpected move, but AlphaGo took the match 4–1.</p>
    <p>A year later, a new version, AlphaGo Zero, learned the game entirely by playing against itself, with no human examples, and beat the earlier version 100–0. In 2019, Lee Sedol retired from professional Go, saying that AI was an entity that could not be defeated.</p>`,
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
      <tr><td>to defeat</td><td>derrotar</td></tr>
      <tr><td>to assume</td><td>supor</td></tr>
      <tr><td>turn</td><td>vez, rodada</td></tr>
      <tr><td>observable universe</td><td>universo observável</td></tr>
      <tr><td>to rely on</td><td>depender de, confiar em</td></tr>
      <tr><td>intuition</td><td>intuição</td></tr>
      <tr><td>to approach a problem</td><td>abordar um problema</td></tr>
      <tr><td>machine learning</td><td>aprendizado de máquina</td></tr>
      <tr><td>deep neural network</td><td>rede neural profunda</td></tr>
      <tr><td>promising</td><td>promissor</td></tr>
      <tr><td>to estimate</td><td>estimar</td></tr>
      <tr><td>search algorithm</td><td>algoritmo de busca</td></tr>
      <tr><td>to face</td><td>enfrentar</td></tr>
      <tr><td>prize</td><td>prêmio</td></tr>
      <tr><td>probability</td><td>probabilidade</td></tr>
      <tr><td>commentator</td><td>comentarista</td></tr>
      <tr><td>to retire</td><td>aposentar-se</td></tr>
      <tr><td>entity</td><td>entidade</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que o go era mais difícil para computadores do que o xadrez e como o AlphaGo aprendeu a jogar. Termine com a sua opinião: um lance de máquina pode ser chamado de "criativo"?</p><p>Dica: use conectores como <i>because, compared with, then, in my opinion</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Go was harder for computers than chess and how AlphaGo learned to play. End with your opinion: can a machine's move be called "creative"?</p><p>Tip: use linking words such as <i>because, compared with, then, in my opinion</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level B1 (CEFR). Below is a paragraph I wrote in English about the match between AlphaGo and Lee Sedol.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake in one short sentence, in Brazilian Portuguese.
3. Point out one or two places where a more natural word or linking word would help, and explain why.
4. Tell me my three most frequent types of mistakes.
5. Estimate my CEFR level based on this text.

Do not change my ideas or my opinion, and do not add arguments of your own. My text:

`
  },
  exercises:[
    {
      id:"comprehension", rev:1,
      title:"Understanding the Text",
      type:"mc",
      instructions:{pt:"Escolha a opção certa de acordo com o texto.", en:"Choose the correct option according to the text."},
      items:[
        {
          q:"In Go, a player has around ___ possible moves per turn.",
          o:["250","35","about 1,000"],
          a:0,
          why:{pt:"Cerca de 250, contra 35 no xadrez.", en:"About 250, against 35 in chess."}
        },
        {
          q:"A computer cannot calculate every possibility in Go because ___.",
          o:["there are too many positions","the rules of Go are kept secret by experts","the board is too small"],
          a:0,
          why:{pt:"Há posições demais.", en:"There are too many positions."}
        },
        {
          q:"One of AlphaGo's networks ___.",
          o:["estimated who was winning","spoke to the players during the game","moved the stones"],
          a:0,
          why:{pt:"Estimava quem estava ganhando.", en:"It estimated who was winning."}
        },
        {
          q:"AlphaGo first learned from ___.",
          o:["human experts' moves","chess games played by Deep Blue","random moves only"],
          a:0,
          why:{pt:"De lances de especialistas humanos.", en:"From human experts' moves."}
        },
        {
          q:"AlphaGo Zero learned ___.",
          o:["only by playing against itself","from Lee Sedol","from books written by Go masters"],
          a:0,
          why:{pt:"Só jogando contra si mesmo.", en:"Only by playing against itself."}
        }
      ]
    },
    {
      id:"vocabulary",
      title:"IT Vocabulary in Context",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Complete o texto com as palavras do banco. Algumas palavras não se usam.",
        en:"Complete the text with the words in the bank. Some words are not used."
      },
      lines:[
        "Strong Go players rely heavily on [[1]].",
        "DeepMind approached the problem with machine [[2]].",
        "AlphaGo used two deep neural [[3]].",
        "One network suggested [[4]] moves.",
        "A search [[5]] combined both networks.",
        "Move 37 had a [[6]] of one in ten thousand."
      ],
      bank:["intuition","learning","networks","promising","algorithm","probability","luck","cables","boring"],
      answers:{
        "1":["intuition"],
        "2":["learning"],
        "3":["networks"],
        "4":["promising"],
        "5":["algorithm"],
        "6":["probability"]
      },
      why:{
        "1":{pt:"Intuition — intuição.", en:"Intuition."},
        "2":{pt:"Machine learning — aprendizado de máquina.", en:"Machine learning."},
        "3":{pt:"Neural networks — redes neurais.", en:"Neural networks."},
        "4":{pt:"Promising — promissor.", en:"Promising."},
        "5":{pt:"Search algorithm — algoritmo de busca.", en:"Search algorithm."},
        "6":{pt:"Probability — probabilidade.", en:"Probability."}
      }
    },
    {
      id:"word-forms",
      title:"Word Formation",
      type:"gap",
      layout:"list",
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
        "Go was considered the last great [[1]] for computers.",
        "The number of positions is [[2]] large.",
        "AlphaGo improved through [[3]] games against itself.",
        "Move 37 was completely [[4]].",
        "Commentators described the move as [[5]].",
        "Lee believed AI could not be [[6]]."
      ],
      hint:{"1":"CHALLENGING", "2":"ENORMOUS", "3":"COUNT", "4":"EXPECT", "5":"BEAUTY", "6":"DEFEAT"},
      answers:{
        "1":["challenge"],
        "2":["enormously"],
        "3":["countless"],
        "4":["unexpected"],
        "5":["beautiful"],
        "6":["defeated"]
      },
      why:{
        "1":{pt:"Substantivo — challenge.", en:"Noun — challenge."},
        "2":{pt:"Advérbio de enormous — enormously.", en:"Adverb from enormous — enormously."},
        "3":{pt:"Count + -less — countless (incontáveis).", en:"Count + -less — countless."},
        "4":{pt:"Un- + expected — unexpected.", en:"Un- + expected — unexpected."},
        "5":{pt:"Beauty + -ful — beautiful.", en:"Beauty + -ful — beautiful."},
        "6":{pt:"Particípio na passiva — defeated.", en:"Participle in the passive — defeated."}
      }
    },
    {
      id:"inference", rev:1,
      title:"Reading Between the Lines",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Estas perguntas pedem conclusões a partir do texto. A correção aparece no final.",
        en:"These questions ask you to draw conclusions from the text. You will see the answers at the end."
      },
      items:[
        {
          q:"The text mentions Deep Blue to show that ___.",
          o:["Go turned out much harder than chess","IBM's methods worked well for Go too","chess was more popular than Go then"],
          a:0,
          why:{pt:"O go se mostrou bem mais difícil.", en:"Go proved much harder."}
        },
        {
          q:"Self-play allowed AlphaGo to ___.",
          o:["go beyond what it learned from humans","copy the style of Lee Sedol exactly","play without making a single mistake"],
          a:0,
          why:{pt:"Superar o que aprendeu com humanos.", en:"Go beyond what it learned from humans."}
        },
        {
          q:"AlphaGo's estimate for move 37 suggests that the move was ___.",
          o:["very unlike human play","very common","a programming error"],
          a:0,
          why:{pt:"Muito diferente do jogo humano.", en:"Very unlike human play."}
        },
        {
          q:"Lee Sedol's retirement statement suggests that he felt ___.",
          o:["humans could no longer compete with AI at Go","AlphaGo had won the match by breaking the rules","he wanted to start playing chess professionally"],
          a:0,
          why:{pt:"Que humanos não competem mais com a IA.", en:"That humans could no longer compete."}
        }
      ]
    }
  ]
});
