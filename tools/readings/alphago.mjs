export default {
  set: "alphago", area: "ti", icon: "⚫", order: 711, year: 2016,
  title: "Move 37",
  sub: { pt: "AlphaGo contra Lee Sedol, Seul, março de 2016", en: "AlphaGo vs. Lee Sedol, Seoul, March 2016" },
  sum: { pt: "Em março de 2016, o programa AlphaGo, da DeepMind, venceu o sul-coreano Lee Sedol, um dos maiores jogadores de go do mundo, por 4 a 1. Especialistas achavam que isso levaria mais uma década. O texto explica por que o go era um desafio tão difícil para computadores, como o AlphaGo aprendeu a jogar e o que o famoso \"lance 37\" revelou sobre criatividade humana e de máquina.", en: "In March 2016, DeepMind's AlphaGo program beat South Korea's Lee Sedol, one of the greatest Go players in the world, 4–1. Experts had thought this would take another decade. The text explains why Go was such a hard challenge for computers, how AlphaGo learned to play and what the famous \"move 37\" revealed about human and machine creativity." },
  tags: ["IT", "TI", "AlphaGo", "DeepMind", "Go", "artificial intelligence", "inteligência artificial", "machine learning", "aprendizado de máquina", "neural network", "rede neural", "reinforcement learning", "Lee Sedol"],
  pro: "IT professional",
  about: "about the match between AlphaGo and Lee Sedol",
  vocabCheck: "Check my IT vocabulary: tell me if any term would sound wrong or unusual to an English-speaking machine learning engineer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a technology essay would phrase them.",
  sources: [
    ["Google DeepMind — AlphaGo", "https://deepmind.google/research/breakthroughs/alphago/"],
    ["Silver et al. — Mastering the game of Go with deep neural networks and tree search, Nature (2016)", "https://doi.org/10.1038/nature16961"],
    ["Silver et al. — Mastering the game of Go without human knowledge, Nature (2017)", "https://doi.org/10.1038/nature24270"],
    ["Wired — In Two Moves, AlphaGo and Lee Sedol Redefined the Future (2016)", "https://www.wired.com/2016/03/two-moves-alphago-lee-sedol-redefined-future/"],
  ],
  levels: {
    A2: {
      text: `
<h2>A computer beats a champion</h2>
<p>Go is a very old board game from China. Two players put black and white stones on a board with 19 lines in each direction. The rules are simple, but the game is extremely difficult. There are more possible positions in Go than atoms in the universe.</p>
<p>Computers beat the best chess players in the 1990s, but Go was different. For many years, computer programs played Go like beginners. Experts said that a computer would need ten more years to beat a top player.</p>
<p>Then a British company called DeepMind, owned by Google, created AlphaGo. In March 2016, AlphaGo played five games against Lee Sedol, from South Korea, one of the best players in the world. More than 200 million people watched online.</p>
<p>AlphaGo won 4–1. In the second game, it played a very strange move, "move 37." At first, the experts thought it was a mistake. Later, they understood that it was brilliant. In the fourth game, Lee Sedol played his own brilliant move and won. It was the only game a human won against AlphaGo.</p>`,
      vocab: [["board game", "jogo de tabuleiro"], ["stone", "pedra"], ["direction", "direção"], ["rule", "regra"], ["extremely", "extremamente"], ["position", "posição"], ["atom", "átomo"], ["to beat", "vencer, derrotar"], ["beginner", "iniciante"], ["top player", "jogador de elite"], ["owned by", "de propriedade de"], ["to watch", "assistir"], ["move", "lance, jogada"], ["strange", "estranho"], ["mistake", "erro"], ["brilliant", "brilhante, genial"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é o go? Por que era difícil para computadores? O que aconteceu em março de 2016?</p><p>Use o passado: <i>played, won, thought, understood</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what is Go? Why was it hard for computers? What happened in March 2016?</p><p>Use the past: <i>played, won, thought, understood</i>.</p>` },
      ex: [
        [
          ["Go is a board game from ___.", ["China", "Japan", "Britain"], "O go vem da China.", "Go comes from China."],
          ["Computers beat the best chess players in the ___.", ["1990s", "2010s", "1970s"], "Nos anos 1990.", "In the 1990s."],
          ["AlphaGo was created by ___.", ["DeepMind", "Lee Sedol", "a Chinese university"], "Pela DeepMind.", "By DeepMind."],
          ["The final result was ___ for AlphaGo.", ["4–1", "5–0", "3–2"], "4 a 1.", "4–1."],
          ["At first, experts thought move 37 was ___.", ["a mistake", "brilliant", "illegal"], "Acharam que era erro.", "They thought it was a mistake."]
        ],
        [
          ["A person who is just starting to learn something is a ___.", ["beginner", "champion", "player"], "Beginner — iniciante.", "Beginner."],
          ["To win against someone is to ___ them.", ["beat", "watch", "own"], "Beat — vencer.", "Beat."],
          ["One action in a game, like putting a stone on the board, is a ___.", ["move", "rule", "atom"], "Move — lance.", "Move."],
          ["Something very, very clever is ___.", ["brilliant", "strange", "simple"], "Brilliant — genial.", "Brilliant."],
          ["Something you do wrong is a ___.", ["mistake", "position", "direction"], "Mistake — erro.", "Mistake."]
        ],
        { lines: [
            "Go is an old [[1]] game with black and white stones.",
            "The rules are simple, but the game is extremely [[2]].",
            "In 2016, AlphaGo [[3]] Lee Sedol, one of the best players in the world.",
            "In the second game, it played a very [[4]] move.",
            "Experts first thought it was a [[5]], but it was [[6]]."
          ],
          bank: ["board", "difficult", "beat", "strange", "mistake", "brilliant", "card", "easy", "lost"],
          answers: { 1: "board", 2: "difficult", 3: "beat", 4: "strange", 5: "mistake", 6: "brilliant" },
          why: {
            1: ["Board game — jogo de tabuleiro.", "Board game."],
            2: ["Difficult — difícil.", "Difficult."],
            3: ["Beat (passado igual ao presente) — venceu.", "Beat (past = present form)."],
            4: ["Strange — estranho.", "Strange."],
            5: ["Mistake — erro.", "Mistake."],
            6: ["Brilliant — genial.", "Brilliant."]
          } },
        { id: "past-irregular", title: "Who Won?",
          ipt: "Escolha a forma certa do passado simples. Vários verbos são irregulares.",
          ien: "Choose the correct past simple form. Several verbs are irregular.",
          lines: [
            "Computers [[1]] the best chess players in the 1990s.",
            "AlphaGo [[2]] four of the five games.",
            "More than 200 million people [[3]] the match online.",
            "The experts [[4]] that move 37 was a mistake.",
            "Later, they [[5]] that it was brilliant."
          ],
          opts: { 1: ["beat", "beated", "beaten"], 2: ["won", "winned", "win"], 3: ["watched", "watch", "watcht"], 4: ["thought", "thinked", "thinks"], 5: ["understood", "understanded", "understand"] },
          answers: { 1: "beat", 2: "won", 3: "watched", 4: "thought", 5: "understood" },
          why: {
            1: ["Irregular: beat — beat.", "Irregular: beat — beat."],
            2: ["Irregular: win — won.", "Irregular: win — won."],
            3: ["Regular: watch — watched.", "Regular: watch — watched."],
            4: ["Irregular: think — thought.", "Irregular: think — thought."],
            5: ["Irregular: understand — understood.", "Irregular: understand — understood."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Why Go was the last great challenge</h2>
<p>When IBM's Deep Blue defeated the world chess champion Garry Kasparov in 1997, many people assumed that Go would soon follow. It did not. Go is played on a 19×19 board, and at each turn a player has around 250 possible moves, compared with about 35 in chess. The number of possible board positions is greater than the number of atoms in the observable universe, so a computer cannot simply calculate every possibility. Strong human players rely heavily on intuition — a sense of which moves "feel" right.</p>
<p>DeepMind, a London company bought by Google in 2014, approached the problem with machine learning. Its program, AlphaGo, used two deep neural networks: one suggested promising moves, and the other estimated who was winning from any position. The networks first learned from about 30 million moves played by human experts. Then AlphaGo improved by playing millions of games against versions of itself, learning from its wins and losses. A search algorithm combined both networks to choose each move.</p>
<p>In October 2015, AlphaGo beat the European champion, Fan Hui, 5–0. In March 2016, it faced Lee Sedol in Seoul in a five-game match with a prize of one million dollars. In game two, AlphaGo's 37th move surprised everyone: the system itself estimated that a human would play it with a probability of only one in ten thousand. Commentators called it "beautiful." Lee won game four with an equally unexpected move, but AlphaGo took the match 4–1.</p>
<p>A year later, a new version, AlphaGo Zero, learned the game entirely by playing against itself, with no human examples, and beat the earlier version 100–0. In 2019, Lee Sedol retired from professional Go, saying that AI was an entity that could not be defeated.</p>`,
      vocab: [["to defeat", "derrotar"], ["to assume", "supor"], ["turn", "vez, rodada"], ["observable universe", "universo observável"], ["to rely on", "depender de, confiar em"], ["intuition", "intuição"], ["to approach a problem", "abordar um problema"], ["machine learning", "aprendizado de máquina"], ["deep neural network", "rede neural profunda"], ["promising", "promissor"], ["to estimate", "estimar"], ["search algorithm", "algoritmo de busca"], ["to face", "enfrentar"], ["prize", "prêmio"], ["probability", "probabilidade"], ["commentator", "comentarista"], ["to retire", "aposentar-se"], ["entity", "entidade"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que o go era mais difícil para computadores do que o xadrez e como o AlphaGo aprendeu a jogar. Termine com a sua opinião: um lance de máquina pode ser chamado de "criativo"?</p><p>Dica: use conectores como <i>because, compared with, then, in my opinion</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Go was harder for computers than chess and how AlphaGo learned to play. End with your opinion: can a machine's move be called "creative"?</p><p>Tip: use linking words such as <i>because, compared with, then, in my opinion</i>.</p>` },
      ex: [
        [
          ["In Go, a player has around ___ possible moves per turn.", ["250", "35", "19"], "Cerca de 250, contra 35 no xadrez.", "About 250, against 35 in chess."],
          ["A computer cannot calculate every possibility in Go because ___.", ["there are too many positions", "the rules are secret", "the board is too small"], "Há posições demais.", "There are too many positions."],
          ["One of AlphaGo's networks ___.", ["estimated who was winning", "spoke to the players", "moved the stones"], "Estimava quem estava ganhando.", "It estimated who was winning."],
          ["AlphaGo first learned from ___.", ["human experts' moves", "chess games", "random moves only"], "De lances de especialistas humanos.", "From human experts' moves."],
          ["AlphaGo Zero learned ___.", ["only by playing against itself", "from Lee Sedol", "from books"], "Só jogando contra si mesmo.", "Only by playing against itself."]
        ],
        { title: "IT Vocabulary in Context",
          lines: [
            "Strong Go players rely heavily on [[1]].",
            "DeepMind approached the problem with machine [[2]].",
            "AlphaGo used two deep neural [[3]].",
            "One network suggested [[4]] moves.",
            "A search [[5]] combined both networks.",
            "Move 37 had a [[6]] of one in ten thousand."
          ],
          bank: ["intuition", "learning", "networks", "promising", "algorithm", "probability", "luck", "cables", "boring"],
          answers: { 1: "intuition", 2: "learning", 3: "networks", 4: "promising", 5: "algorithm", 6: "probability" },
          why: {
            1: ["Intuition — intuição.", "Intuition."],
            2: ["Machine learning — aprendizado de máquina.", "Machine learning."],
            3: ["Neural networks — redes neurais.", "Neural networks."],
            4: ["Promising — promissor.", "Promising."],
            5: ["Search algorithm — algoritmo de busca.", "Search algorithm."],
            6: ["Probability — probabilidade.", "Probability."]
          } },
        { lines: [
            "Go was considered the last great [[1]] for computers.",
            "The number of positions is [[2]] large.",
            "AlphaGo improved through [[3]] games against itself.",
            "Move 37 was completely [[4]].",
            "Commentators described the move as [[5]].",
            "Lee believed AI could not be [[6]]."
          ],
          hint: { 1: "CHALLENGING", 2: "ENORMOUS", 3: "COUNT", 4: "EXPECT", 5: "BEAUTY", 6: "DEFEAT" },
          answers: { 1: "challenge", 2: "enormously", 3: "countless", 4: "unexpected", 5: "beautiful", 6: "defeated" },
          why: {
            1: ["Substantivo — challenge.", "Noun — challenge."],
            2: ["Advérbio de enormous — enormously.", "Adverb from enormous — enormously."],
            3: ["Count + -less — countless (incontáveis).", "Count + -less — countless."],
            4: ["Un- + expected — unexpected.", "Un- + expected — unexpected."],
            5: ["Beauty + -ful — beautiful.", "Beauty + -ful — beautiful."],
            6: ["Particípio na passiva — defeated.", "Participle in the passive — defeated."]
          } },
        [
          ["The text mentions Deep Blue to show that ___.", ["Go turned out much harder than chess", "chess is a better game", "IBM created AlphaGo"], "O go se mostrou bem mais difícil.", "Go proved much harder."],
          ["Self-play allowed AlphaGo to ___.", ["go beyond what it learned from humans", "copy Lee Sedol", "avoid mistakes completely"], "Superar o que aprendeu com humanos.", "Go beyond what it learned from humans."],
          ["AlphaGo's estimate for move 37 suggests that the move was ___.", ["very unlike human play", "very common", "a programming error"], "Muito diferente do jogo humano.", "Very unlike human play."],
          ["Lee Sedol's retirement statement suggests that he felt ___.", ["humans could no longer compete with AI at Go", "AlphaGo had cheated", "Go was boring"], "Que humanos não competem mais com a IA.", "That humans could no longer compete."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Intuition, computed</h2>
<p>For decades, Go served as a benchmark that artificial intelligence could not meet. After IBM's Deep Blue defeated Garry Kasparov at chess in 1997, the techniques behind it — brute-force search guided by hand-crafted evaluation rules — proved hopeless for Go. The branching factor is roughly 250 moves per turn against chess's 35, games last longer, and, crucially, no one could write down a reliable formula for judging a position. Top professionals explain their choices in terms of shape, balance and feeling. As late as 2014, many researchers expected a decade or more to pass before a machine beat a top player.</p>
<p>DeepMind's AlphaGo, described in Nature in January 2016, replaced explicit rules with learned judgment. A "policy network," initially trained by supervised learning on some 30 million positions from expert games, proposed candidate moves; a "value network," trained on positions generated through self-play, estimated the probability of winning. Monte Carlo tree search then explored the most promising lines, consulting both networks. Reinforcement learning — millions of games against earlier versions of itself — refined the policy beyond its human origins.</p>
<p>The match against Lee Sedol in Seoul in March 2016, followed by an audience DeepMind put at over 200 million, provided a public test. AlphaGo won the first three games. Its 37th move in game two, a "shoulder hit" on the fifth line that professional convention would discourage, initially baffled commentators; the program's own policy network had rated it a one-in-ten-thousand human choice, yet it proved decisive. In game four, Lee answered with a wedge at move 78 that AlphaGo had misjudged, and the program's play collapsed. The final score was 4–1.</p>
<p>The aftermath was arguably more significant than the match. AlphaGo Zero, published in 2017, dispensed with human data altogether and surpassed its predecessor within days of training. Professional players, meanwhile, began studying AI moves and revising centuries-old opening theory. The episode suggested that machines might not merely imitate human expertise but extend it — and raised the question of what remains distinctively human in domains once defined by intuition.</p>`,
      vocab: [["benchmark", "referência, marco de comparação"], ["brute-force search", "busca por força bruta"], ["hand-crafted", "feito à mão, criado manualmente"], ["evaluation rule", "regra de avaliação"], ["hopeless", "inútil, sem esperança"], ["branching factor", "fator de ramificação"], ["shape", "forma (no go)"], ["supervised learning", "aprendizado supervisionado"], ["candidate move", "lance candidato"], ["self-play", "partidas contra si mesmo"], ["Monte Carlo tree search", "busca em árvore Monte Carlo"], ["to refine", "aperfeiçoar"], ["convention", "convenção"], ["to baffle", "deixar perplexo"], ["decisive", "decisivo"], ["to misjudge", "avaliar mal"], ["to collapse", "desmoronar"], ["aftermath", "desdobramentos"], ["to dispense with", "dispensar"], ["to surpass", "superar"], ["opening theory", "teoria de aberturas"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como para colegas de TI, a diferença entre a abordagem do Deep Blue e a do AlphaGo.</li><li>Dê a sua opinião: o fato de jogadores profissionais estudarem os lances da IA é um ganho ou uma perda para o jogo e para a criatividade humana?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as if to IT colleagues, the difference between Deep Blue's approach and AlphaGo's.</li><li>Give your opinion: is the fact that professional players now study AI moves a gain or a loss for the game and for human creativity?</li></ol>` },
      ex: [
        [
          ["Deep Blue's techniques failed at Go mainly because ___.", ["nobody could write a reliable formula to judge positions", "computers were too slow", "Go has secret rules"], "Ninguém conseguia formular a avaliação de posições.", "No one could formalize position evaluation."],
          ["AlphaGo's value network was used to ___.", ["estimate the probability of winning", "propose candidate moves", "talk to commentators"], "Estimar a probabilidade de vitória.", "Estimate the probability of winning."],
          ["Move 37 baffled commentators because it ___.", ["went against professional convention", "was illegal", "ended the game"], "Contrariava a convenção profissional.", "It went against professional convention."],
          ["In game four, AlphaGo lost because ___.", ["it misjudged Lee's move", "its hardware failed", "Lee changed the rules"], "Avaliou mal o lance de Lee.", "It misjudged Lee's move."],
          ["According to the last paragraph, the episode suggested that machines can ___.", ["extend human expertise", "only copy humans", "never be creative"], "Podem ampliar a expertise humana.", "They can extend human expertise."]
        ],
        { lines: [
            "Go served as a benchmark that AI could not [[1]].",
            "The branching factor is roughly 250 moves per turn [[2]] chess's 35.",
            "As late [[3]] 2014, many expected a decade to pass.",
            "AlphaGo replaced explicit rules [[4]] learned judgment.",
            "The policy network was trained [[5]] some 30 million positions.",
            "The match was followed by an audience DeepMind put [[6]] over 200 million.",
            "AlphaGo Zero dispensed [[7]] human data altogether.",
            "Machines might not merely imitate human expertise [[8]] extend it."
          ],
          answers: { 1: ["meet", "beat", "pass"], 2: ["against", "versus"], 3: "as", 4: "with", 5: "on", 6: "at", 7: "with", 8: "but" },
          why: {
            1: ["Meet a benchmark — atingir uma referência.", "Meet a benchmark."],
            2: ["Against — em comparação com.", "Against — compared with."],
            3: ["As late as — ainda em.", "As late as."],
            4: ["Replace X with Y.", "Replace X with Y."],
            5: ["Train on — treinar com.", "Train on."],
            6: ["Put an audience at — estimar em.", "Put a number at."],
            7: ["Dispense with — dispensar.", "Dispense with."],
            8: ["Not merely X but Y.", "Not merely X but Y."]
          } },
        { lines: [
            "Brute-force search proved [[1]] for Go.",
            "Position evaluation was not [[2]] in Go.",
            "AlphaGo's policy went beyond its human [[3]].",
            "The program's play [[4]] after Lee's wedge.",
            "AlphaGo Zero quickly [[5]] its predecessor.",
            "What remains [[6]] human in such domains?"
          ],
          hint: { 1: "HOPE", 2: "RELY", 3: "ORIGINATE", 4: "COLLAPSE", 5: "PASS", 6: "DISTINCT" },
          answers: { 1: "hopeless", 2: "reliable", 3: "origins", 4: "collapsed", 5: "surpassed", 6: "distinctively" },
          why: {
            1: ["Hope + -less — hopeless.", "Hope + -less — hopeless."],
            2: ["Rely + -able — reliable.", "Rely + -able — reliable."],
            3: ["Substantivo plural — origins.", "Plural noun — origins."],
            4: ["Passado — collapsed.", "Past — collapsed."],
            5: ["Sur- + pass, no passado — surpassed.", "Sur- + pass, past — surpassed."],
            6: ["Distinct → distinctive → distinctively.", "Distinct → distinctive → distinctively."]
          } },
        { lines: [
            ["AI had not been able to reach the standard Go represented.", "MEET", "Go served as a benchmark that AI [[1]]."],
            ["Even in 2014, many researchers expected a decade to pass.", "LATE", "[[2]] 2014, many researchers expected a decade to pass."],
            ["AlphaGo used learned judgment instead of explicit rules.", "REPLACED", "AlphaGo [[3]] learned judgment."],
            ["AlphaGo Zero did not use human data at all.", "DISPENSED", "AlphaGo Zero [[4]] data altogether."],
            ["Machines may extend human expertise, not just imitate it.", "MERELY", "Machines may [[5]] human expertise but extend it."]
          ],
          answers: {
            1: ["could not meet", "couldn't meet"],
            2: ["As late as"],
            3: ["replaced explicit rules with"],
            4: ["dispensed with human"],
            5: ["not merely imitate"]
          },
          why: {
            1: ["Could not + verbo.", "Could not + verb."],
            2: ["As late as — ainda em.", "As late as."],
            3: ["Replace X with Y.", "Replace X with Y."],
            4: ["Dispense with — dispensar.", "Dispense with."],
            5: ["Not merely X but Y.", "Not merely X but Y."]
          } }
      ]
    },
    C1: {
      text: `
<h2>What move 37 did and did not show</h2>
<p>Milestones in artificial intelligence tend to be celebrated as victories over human intelligence and then quietly reclassified as mere computation. Chess followed that path after 1997. AlphaGo's 4–1 victory over Lee Sedol in March 2016 resists the same deflation, not because Go is a nobler game, but because of how the victory was achieved. Deep Blue had won by searching deeper than any human could; AlphaGo won, in part, by acquiring something that looked uncomfortably like judgment.</p>
<p>The technical contribution, set out in Nature in January 2016, lay in combining deep neural networks with Monte Carlo tree search. Go had resisted conventional methods because its branching factor and game length make exhaustive search infeasible and because positional evaluation had never been reduced to explicit heuristics. AlphaGo's policy network, bootstrapped by supervised learning on expert games and improved through reinforcement learning from self-play, narrowed the search to plausible moves; its value network, trained on self-generated positions, replaced the hand-coded evaluation functions on which earlier programs had depended. The architecture effectively distilled the pattern recognition of strong players and then refined it beyond them.</p>
<p>Move 37 of the second game became the emblem of that refinement. A fifth-line shoulder hit, it violated principles that generations of professionals had internalized, and the system's own policy network had assigned it a probability of roughly one in ten thousand of being played by a human. Its value lay in whole-board considerations whose payoff became apparent only many moves later. Yet the match also exposed the system's brittleness: in game four, Lee's wedge at move 78 — a move AlphaGo had judged improbable — precipitated a sequence of errors so poor that commentators compared them to a beginner's.</p>
<p>The subsequent trajectory complicates any simple narrative of machine triumph. AlphaGo Zero, trained without human games, surpassed the version that beat Lee, suggesting that human data had been a scaffold rather than a necessity. At the same time, professional Go did not die; it was transformed, as players adopted AI-inspired openings and used engines as tutors. Lee's retirement in 2019, explained by the observation that AI "cannot be defeated," captures one response. The game's renewed vitality captures another: that superhuman performance in a domain need not extinguish human practice within it, though it inevitably changes what that practice is for.</p>`,
      vocab: [["milestone", "marco"], ["to reclassify", "reclassificar"], ["deflation", "esvaziamento, desvalorização"], ["noble", "nobre"], ["exhaustive search", "busca exaustiva"], ["infeasible", "inviável"], ["heuristic", "heurística"], ["to bootstrap", "inicializar, dar partida"], ["to narrow", "estreitar, reduzir"], ["hand-coded", "codificado à mão"], ["to distill", "destilar, condensar"], ["emblem", "emblema"], ["to internalize", "internalizar"], ["payoff", "retorno, recompensa"], ["brittleness", "fragilidade"], ["to precipitate", "precipitar, desencadear"], ["scaffold", "andaime, apoio provisório"], ["engine", "motor (programa de análise)"], ["vitality", "vitalidade"], ["to extinguish", "extinguir"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: quando uma máquina supera os humanos numa atividade intelectual, essa atividade perde valor para as pessoas? Use o go e o xadrez como exemplos.</p><p>Apresente os dois lados, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: when a machine surpasses humans at an intellectual activity, does that activity lose its value for people? Use Go and chess as examples.</p><p>Present both sides, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether intellectual activities lose value when machines surpass humans at them",
      ex: [
        [
          ["The first paragraph claims that AI milestones are often ___.", ["later dismissed as mere computation", "forgotten immediately", "considered dangerous"], "Depois reclassificados como mera computação.", "Later reclassified as mere computation."],
          ["AlphaGo's victory resists \"deflation\" because ___.", ["it involved something resembling judgment", "Go is more popular than chess", "it was the first AI victory"], "Envolveu algo parecido com julgamento.", "It involved something like judgment."],
          ["The value network replaced ___.", ["hand-coded evaluation functions", "the policy network", "human players"], "Substituiu funções de avaliação codificadas à mão.", "It replaced hand-coded evaluation functions."],
          ["The value of move 37 became clear ___.", ["only many moves later", "immediately", "never"], "Só muitos lances depois.", "Only many moves later."],
          ["Game four is cited as evidence of AlphaGo's ___.", ["brittleness", "creativity", "speed"], "Fragilidade.", "Brittleness."],
          ["The final paragraph argues that superhuman AI in a domain ___.", ["changes human practice without ending it", "always ends human practice", "has no effect on humans"], "Transforma a prática humana sem extingui-la.", "It transforms human practice without extinguishing it."]
        ],
        { lines: [
            "Milestones tend to be celebrated and then quietly reclassified [[1]] mere computation.",
            "The victory resists deflation, not because Go is nobler, [[2]] because of how it was achieved.",
            "The technical contribution lay [[3]] combining neural networks with tree search.",
            "Evaluation had never been reduced [[4]] explicit heuristics.",
            "The architecture refined the pattern recognition of strong players [[5]] them.",
            "Its value lay in considerations [[6]] payoff became apparent much later.",
            "The errors were [[7]] poor that commentators compared them to a beginner's.",
            "Human data had been a scaffold rather [[8]] a necessity."
          ],
          answers: { 1: "as", 2: "but", 3: "in", 4: "to", 5: "beyond", 6: "whose", 7: "so", 8: "than" },
          why: {
            1: ["Reclassify as — reclassificar como.", "Reclassify as."],
            2: ["Not because X but because Y.", "Not because X but because Y."],
            3: ["Lie in — residir em.", "Lie in."],
            4: ["Reduce to — reduzir a.", "Reduce to."],
            5: ["Beyond them — além deles.", "Beyond them."],
            6: ["Whose — cujo.", "Whose."],
            7: ["So + adjetivo + that.", "So + adjective + that."],
            8: ["Rather than.", "Rather than."]
          } },
        { lines: [
            "Exhaustive search is [[1]] in Go.",
            "The policy network was [[2]] by supervised learning.",
            "Move 37 [[3]] long-established principles.",
            "The match exposed the system's [[4]].",
            "Lee's wedge was a move AlphaGo had judged [[5]].",
            "Professional Go showed renewed [[6]] after the match."
          ],
          hint: { 1: "FEASIBLE", 2: "BOOT", 3: "VIOLATION", 4: "BRITTLE", 5: "PROBABLE", 6: "VITAL" },
          answers: { 1: "infeasible", 2: "bootstrapped", 3: "violated", 4: "brittleness", 5: "improbable", 6: "vitality" },
          why: {
            1: ["In- + feasible — infeasible.", "In- + feasible — infeasible."],
            2: ["Bootstrap, no particípio — bootstrapped.", "Bootstrap, participle — bootstrapped."],
            3: ["Verbo de violation, no passado — violated.", "Verb from violation, past — violated."],
            4: ["Brittle + -ness — brittleness.", "Brittle + -ness — brittleness."],
            5: ["Im- + probable — improbable.", "Im- + probable — improbable."],
            6: ["Substantivo de vital: -ITY — vitality.", "Noun from vital: -ITY — vitality."]
          } },
        { lines: [
            ["Deep Blue won because it could search deeper than any human.", "SEARCHING", "Deep Blue won [[1]] than any human could."],
            ["The contribution consisted in combining neural networks with tree search.", "LAY", "The contribution [[2]] neural networks with tree search."],
            ["Nobody had ever managed to express evaluation as explicit heuristics.", "REDUCED", "Evaluation had [[3]] explicit heuristics."],
            ["Human data had been a temporary support, not something essential.", "SCAFFOLD", "Human data had been [[4]] a necessity."],
            ["Superhuman performance does not have to end human practice.", "NEED", "Superhuman performance [[5]] human practice."]
          ],
          answers: {
            1: ["by searching deeper"],
            2: ["lay in combining"],
            3: ["never been reduced to"],
            4: ["a scaffold rather than"],
            5: ["need not extinguish", "need not end"]
          },
          why: {
            1: ["By + -ing.", "By + -ing."],
            2: ["Lie in + -ing — consistir em.", "Lie in + -ing."],
            3: ["Reduce to — reduzir a.", "Reduce to."],
            4: ["X rather than Y.", "X rather than Y."],
            5: ["Need not — não precisa.", "Need not."]
          } }
      ]
    }
  }
};
