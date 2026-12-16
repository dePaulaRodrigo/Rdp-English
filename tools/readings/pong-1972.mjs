export default {
  set: "pong-1972", area: "entretenimento", icon: "🕹️", order: 561, year: 1972,
  title: "The Machine Is Broken",
  sub: { pt: "Pong (1972) e o nascimento da indústria de videogames", en: "Pong (1972) and the birth of the video game industry" },
  sum: { pt: "Em 1972, a pequena empresa Atari colocou uma máquina de teste num bar da Califórnia: um jogo simples de tênis de mesa em preto e branco chamado Pong. Pouco depois, o dono do bar ligou dizendo que a máquina tinha quebrado. O problema? A caixa de moedas estava tão cheia que travou. O texto conta como um projeto de treinamento virou o primeiro grande sucesso comercial dos videogames.", en: "In 1972, the small company Atari placed a test machine in a California bar: a simple black-and-white table tennis game called Pong. Soon after, the bar manager called to say the machine was broken. The problem? The coin box was so full that it had jammed. The text tells how a training project became video games' first big commercial hit." },
  tags: ["entertainment", "entretenimento", "video games", "videogames", "games", "jogos", "Pong", "Atari", "arcade", "fliperama", "Nolan Bushnell", "Allan Alcorn", "Magnavox Odyssey", "game design", "design de jogos"],
  pro: "game designer or developer",
  about: "about Pong and the birth of the video game industry",
  vocabCheck: "Check my gaming vocabulary: tell me if any term would sound wrong or unusual to an English-speaking game developer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a gaming publication would phrase them.",
  sources: [
    ["Pong prototype (Computer History Museum, Revolution)", "https://www.computerhistory.org/revolution/computer-games/16/183"],
    ["50 Years of Fun With Pong (Computer History Museum)", "https://computerhistory.org/blog/50-years-of-fun-with-pong/"],
    ["November marks the 50th anniversary of Pong. Why should we care? (IEEE Spectrum)", "https://spectrum.ieee.org/pong-video-game"],
    ["Pong anniversary: interview with Al Alcorn (The Register)", "https://www.theregister.com/2012/03/05/pong_anniversary_al_alcorn/"],
  ],
  levels: {
    A2: {
      text: `
<h2>A ball, two paddles and a lot of coins</h2>
<p>In 1972, Nolan Bushnell and Ted Dabney started a small company in California. They called it Atari. Their first employee was a young engineer, Allan Alcorn. He had never made a video game before.</p>
<p>As a training exercise, Bushnell asked Alcorn to make a very simple game: a kind of table tennis on a TV screen. There were two lines — the paddles — and a small square — the ball. Two players turned knobs to move the paddles up and down and hit the ball. Alcorn added sounds and made the ball go faster during the game. The result was so much fun that Atari decided to sell it. They called it Pong.</p>
<p>To test the game, they put a machine with a coin box in a bar called Andy Capp's Tavern. People loved it. A short time later, the bar manager called Alcorn: "The machine is broken!" When Alcorn opened it, he saw the problem. The coin box was so full of quarters that the machine had stopped working.</p>
<p>Pong became a huge success. Atari sold thousands of arcade machines, and later a version for the home TV. Many people think of Pong as the start of the video game industry.</p>`,
      vocab: [["company", "empresa"], ["employee", "funcionário"], ["engineer", "engenheiro"], ["training exercise", "exercício de treinamento"], ["table tennis", "tênis de mesa"], ["screen", "tela"], ["paddle", "raquete (no jogo)"], ["knob", "botão giratório"], ["to hit", "bater, acertar"], ["coin box", "caixa de moedas"], ["bar", "bar"], ["manager", "gerente"], ["broken", "quebrado"], ["quarter", "moeda de 25 centavos"], ["arcade machine", "máquina de fliperama"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: como era o jogo Pong? Por que a máquina \"quebrou\"? Qual foi o primeiro videogame que você jogou? Do que você mais gostava nele?</p><p>Use o passado simples e <i>so ... that</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what was Pong like? Why did the machine "break"? What was the first video game you played? What did you like most about it?</p><p>Use the past simple and <i>so ... that</i>.</p>` },
      ex: [
        [
          ["Atari's first employee was ___.", ["Allan Alcorn", "Nolan Bushnell", "Ted Dabney"], "Allan Alcorn.", "Allan Alcorn."],
          ["Pong started as ___.", ["a training exercise", "a school project", "a TV show"], "Um exercício de treinamento.", "A training exercise."],
          ["Players moved the paddles with ___.", ["knobs", "keyboards", "joysticks with buttons"], "Botões giratórios.", "Knobs."],
          ["The first Pong machine was tested in ___.", ["a bar", "a school", "a shopping mall"], "Num bar.", "In a bar."],
          ["The machine stopped working because ___.", ["the coin box was too full", "the screen broke", "nobody played"], "A caixa de moedas estava cheia.", "The coin box was too full."]
        ],
        [
          ["A person who works for a company is an ___.", ["employee", "engineer", "manager"], "Employee — funcionário.", "Employee."],
          ["A round control you turn is a ___.", ["knob", "paddle", "quarter"], "Knob — botão giratório.", "Knob."],
          ["A 25-cent coin in the US is a ___.", ["quarter", "dollar", "dime"], "Quarter — moeda de 25 centavos.", "Quarter."],
          ["Not working means ___.", ["broken", "full", "simple"], "Broken — quebrado.", "Broken."],
          ["The person in charge of a bar or shop is the ___.", ["manager", "player", "engineer"], "Manager — gerente.", "Manager."]
        ],
        { lines: [
            "Pong was a simple game of table [[1]] on a TV screen.",
            "Players turned [[2]] to move the paddles.",
            "Atari tested the game in a [[3]].",
            "The [[4]] said the machine was broken. In fact, the coin box was full of [[5]]. Pong became a huge [[6]]."
          ],
          bank: ["tennis", "knobs", "bar", "manager", "quarters", "success", "soccer", "bank", "failure"],
          answers: { 1: "tennis", 2: "knobs", 3: "bar", 4: "manager", 5: "quarters", 6: "success" },
          why: {
            1: ["Table tennis — tênis de mesa.", "Table tennis."],
            2: ["Knobs — botões giratórios.", "Knobs."],
            3: ["Bar — bar.", "Bar."],
            4: ["Manager — gerente.", "Manager."],
            5: ["Quarters — moedas de 25 centavos.", "Quarters."],
            6: ["Success — sucesso.", "Success."]
          } },
        { id: "so-that", title: "Result: so ... that",
          ipt: "Escolha a forma correta. So + adjetivo/advérbio + that mostra um resultado: The box was so full that it jammed. Such + (a) + substantivo + that também é possível.",
          ien: "Choose the correct form. So + adjective/adverb + that shows a result: The box was so full that it jammed. Such + (a) + noun + that is also possible.",
          lines: [
            "The game was [[1]] fun that Atari decided to sell it.",
            "The coin box was so full [[2]] the machine stopped.",
            "It was [[3]] a simple game that anyone could play.",
            "People played [[4]] much that the bar was always busy.",
            "The game was so popular that Atari [[5]] thousands of machines."
          ],
          opts: { 1: ["so much", "such", "too"], 2: ["that", "than", "then"], 3: ["such", "so", "very"], 4: ["so", "such", "too"], 5: ["sold", "sells", "selling"] },
          answers: { 1: "so much", 2: "that", 3: "such", 4: "so", 5: "sold" },
          why: {
            1: ["Fun é substantivo: so much fun.", "Fun is a noun: so much fun."],
            2: ["So ... that.", "So ... that."],
            3: ["Such a + substantivo.", "Such a + noun."],
            4: ["So much that.", "So much that."],
            5: ["Passado: sold.", "Past: sold."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Pong: the game that started an industry</h2>
<p>Video games existed before Pong. Scientists had created simple games on university computers in the 1950s and 1960s, and in 1971 Nolan Bushnell and Ted Dabney released <i>Computer Space</i>, an arcade game inspired by one of those early programs. It looked futuristic but was hard to understand, and it sold only modestly. In 1972, the two founded a new company, Atari, determined to try again.</p>
<p>Their first employee, the engineer Allan Alcorn, had no experience with games. Bushnell gave him a training project: build a simple electronic table tennis game. Bushnell had recently tried a tennis game on the Magnavox Odyssey, the first home video game console, designed by Ralph Baer. Alcorn went further than expected. He divided each paddle into segments so the ball would bounce at different angles, made the ball speed up during long rallies, and added the simple "pong" sound effects that gave the game its name. The instructions on the cabinet were famously short: "Avoid missing ball for high score."</p>
<p>In 1972, Atari placed a prototype — a black-and-white TV in a wooden cabinet with a coin mechanism — in Andy Capp's Tavern, a bar in Sunnyvale, California. After a short time, the manager called to say the machine had stopped working. Alcorn found that the coin container was overflowing with quarters, which had jammed the mechanism. It was the best possible proof that the game would sell.</p>
<p>Atari began manufacturing Pong cabinets and quickly sold thousands. Competitors produced many copies, and Magnavox sued Atari, claiming the idea had been taken from the Odyssey; the companies eventually reached a settlement. In 1975, a home version of Pong sold through the Sears department store chain became a huge holiday hit. Pong's lessons — simple rules, instant fun and competition between friends — still influence game design today.</p>`,
      vocab: [["to release", "lançar"], ["futuristic", "futurista"], ["modestly", "modestamente"], ["determined", "determinado"], ["console", "console"], ["segment", "segmento"], ["to bounce", "quicar, ricochetear"], ["angle", "ângulo"], ["rally", "troca de bolas"], ["sound effect", "efeito sonoro"], ["prototype", "protótipo"], ["mechanism", "mecanismo"], ["to overflow", "transbordar"], ["to jam", "travar"], ["proof", "prova"], ["to sue", "processar"], ["settlement", "acordo (judicial)"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que Pong fez sucesso enquanto <i>Computer Space</i> não fez. Depois dê um exemplo de um jogo atual (de celular, console ou PC) que também é simples e viciante, e explique o porquê.</p><p>Dica: use <i>while, whereas, because, that's why</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Pong was successful while <i>Computer Space</i> was not. Then give an example of a current game (mobile, console or PC) that is also simple and addictive, and explain why.</p><p>Tip: use <i>while, whereas, because, that's why</i>.</p>` },
      ex: [
        [
          ["Computer Space sold modestly because ___.", ["it was hard to understand", "it had no screen", "it was too cheap"], "Era difícil de entender.", "It was hard to understand."],
          ["The Magnavox Odyssey was ___.", ["the first home video game console", "an arcade machine", "a computer"], "O primeiro console doméstico.", "The first home console."],
          ["Alcorn divided each paddle into segments so that ___.", ["the ball would bounce at different angles", "the game was cheaper", "two balls could play"], "A bola ricocheteasse em ângulos diferentes.", "The ball bounced at different angles."],
          ["The cabinet's instructions were ___.", ["very short", "a long manual", "in French"], "Muito curtas.", "Very short."],
          ["Magnavox and Atari eventually ___.", ["reached a settlement", "merged", "went to prison"], "Fizeram um acordo.", "Reached a settlement."]
        ],
        { title: "Gaming Vocabulary in Context",
          lines: [
            "In 1971, Bushnell and Dabney [[1]] Computer Space.",
            "The Odyssey was the first home video game [[2]].",
            "The ball would [[3]] at different angles.",
            "The ball sped up during long [[4]].",
            "The coin container was [[5]] with quarters.",
            "Atari placed a [[6]] in a bar to test the game."
          ],
          bank: ["released", "console", "bounce", "rallies", "overflowing", "prototype", "bought", "television", "freeze"],
          answers: { 1: "released", 2: "console", 3: "bounce", 4: "rallies", 5: "overflowing", 6: "prototype" },
          why: {
            1: ["Released — lançaram.", "Released."],
            2: ["Console — console.", "Console."],
            3: ["Bounce — ricochetear.", "Bounce."],
            4: ["Rallies — trocas de bola.", "Rallies."],
            5: ["Overflowing — transbordando.", "Overflowing."],
            6: ["Prototype — protótipo.", "Prototype."]
          } },
        { lines: [
            "Computer Space looked very [[1]].",
            "Alcorn had no [[2]] with games.",
            "The game was [[3]] for everyone.",
            "Atari started the [[4]] of Pong cabinets.",
            "Many [[5]] made copies.",
            "Pong still has an [[6]] on game design."
          ],
          hint: { 1: "FUTURE", 2: "EXPERIENCED", 3: "ENJOY", 4: "MANUFACTURE", 5: "COMPETE", 6: "INFLUENTIAL" },
          answers: { 1: "futuristic", 2: "experience", 3: "enjoyable", 4: "manufacturing", 5: "competitors", 6: "influence" },
          why: {
            1: ["Adjetivo — futuristic.", "Adjective — futuristic."],
            2: ["Substantivo — experience.", "Noun — experience."],
            3: ["Enjoy + -able.", "Enjoy + -able."],
            4: ["Substantivo -ing — manufacturing.", "-ing noun — manufacturing."],
            5: ["Pessoas/empresas — competitors.", "Competitors."],
            6: ["Substantivo — influence.", "Noun — influence."]
          } },
        [
          ["The overflowing coin box was \"the best possible proof\" because ___.", ["it showed people were spending a lot to play", "it proved the machine was cheap", "the manager said so"], "Mostrava que as pessoas gastavam muito para jogar.", "It showed people spent a lot to play."],
          ["The instruction \"Avoid missing ball for high score\" shows that Pong was ___.", ["very easy to understand", "very complicated", "only for experts"], "Muito fácil de entender.", "Very easy to understand."],
          ["Magnavox sued Atari because ___.", ["it believed the idea came from the Odyssey", "Atari copied its logo", "Pong was dangerous"], "Achava que a ideia veio do Odyssey.", "It thought the idea came from the Odyssey."],
          ["The home version sold through Sears probably succeeded because ___.", ["people could play in their living rooms", "it was free", "arcades closed"], "Podiam jogar em casa.", "People could play at home."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Pong and the invention of a business</h2>
<p>Pong was not the first video game, nor even the first coin-operated one, but it was the first to prove that games played on a screen could be a mass-market business. Earlier experiments — from <i>Tennis for Two</i>, built on an oscilloscope at Brookhaven National Laboratory in 1958, to <i>Spacewar!</i>, written by students at MIT in the early 1960s — had circulated among scientists and engineers with access to expensive equipment. Nolan Bushnell and Ted Dabney's first attempt to commercialize the idea, the 1971 arcade cabinet <i>Computer Space</i>, was technically ingenious but demanded more patience than bar patrons were willing to give.</p>
<p>When the pair founded Atari in 1972, Bushnell assigned his first engineering hire, Allan Alcorn, what was meant to be a warm-up exercise: a simple electronic ping-pong game. Bushnell had seen a tennis game on Ralph Baer's Magnavox Odyssey, the first home console, at a demonstration earlier that year. Alcorn, working with discrete logic chips rather than a programmable processor, refined the concept considerably. Dividing each paddle into segments made the ball rebound at varying angles; gradually accelerating the ball during long exchanges raised the tension; and crude but satisfying sound effects added feedback. The result was so compelling that Bushnell decided to market it.</p>
<p>In 1972 a prototype, housed in a homemade wooden cabinet with a black-and-white television and a coin mechanism adapted from a laundromat machine, was installed at Andy Capp's Tavern in Sunnyvale. According to the oft-told story, the manager soon phoned to report that the game had broken down; Alcorn discovered that the improvised coin container was so stuffed with quarters that it had jammed. Whether embellished or not, the anecdote captured a commercial reality. Atari began production, sold thousands of cabinets and inspired a flood of imitators.</p>
<p>The game's success also exposed the industry's early legal and economic fault lines. Magnavox, which held patents related to Baer's work, sued Atari, and the dispute ended in a licensing settlement. Clones proliferated faster than Atari could innovate, foreshadowing the boom-and-bust cycles that would characterize the business. Yet Pong's design principles — instantly legible rules, rising difficulty, social competition and tight feedback between action and result — have proved remarkably durable, and the original prototype now sits in the collection of the Computer History Museum.</p>`,
      vocab: [["coin-operated", "operado a moedas"], ["mass-market", "de mercado de massa"], ["oscilloscope", "osciloscópio"], ["to circulate", "circular"], ["to commercialize", "comercializar"], ["ingenious", "engenhoso"], ["patron", "cliente, frequentador"], ["hire", "contratado"], ["warm-up exercise", "exercício de aquecimento"], ["discrete logic chips", "circuitos lógicos discretos"], ["to rebound", "ricochetear"], ["compelling", "cativante"], ["laundromat", "lavanderia automática"], ["oft-told", "muito contado"], ["to embellish", "enfeitar, exagerar"], ["imitator", "imitador"], ["fault line", "linha de fratura, ponto fraco"], ["licensing", "licenciamento"], ["clone", "clone, cópia"], ["boom-and-bust", "de expansão e colapso"], ["legible", "legível, compreensível"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique quais escolhas de design tornaram Pong tão atraente, comparando com <i>Computer Space</i>.</li><li>O texto diz que os clones se multiplicaram mais rápido do que a Atari conseguia inovar. Como empresas de jogos (ou de outros setores) podem se proteger de cópias hoje? Dê exemplos.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain which design choices made Pong so appealing, comparing it with <i>Computer Space</i>.</li><li>The text says clones multiplied faster than Atari could innovate. How can game companies (or companies in other sectors) protect themselves from copies today? Give examples.</li></ol>` },
      ex: [
        [
          ["Pong was historically important because it was the first game to ___.", ["prove video games could be a mass-market business", "use a screen", "be played at home"], "Provar que jogos eram um negócio de massa.", "Prove games were a mass-market business."],
          ["Early games like Spacewar! circulated mainly among ___.", ["scientists and engineers", "children in arcades", "bar patrons"], "Cientistas e engenheiros.", "Scientists and engineers."],
          ["Alcorn built Pong with ___.", ["discrete logic chips", "a programmable processor", "a smartphone"], "Circuitos lógicos discretos.", "Discrete logic chips."],
          ["The coin mechanism was adapted from ___.", ["a laundromat machine", "a jukebox", "a parking meter"], "Uma máquina de lavanderia.", "A laundromat machine."],
          ["The text says clones foreshadowed ___.", ["the industry's boom-and-bust cycles", "the end of arcades", "Atari's monopoly"], "Os ciclos de expansão e colapso.", "Boom-and-bust cycles."]
        ],
        { lines: [
            "Pong was not the first video game, [[1]] even the first coin-operated one.",
            "Computer Space demanded more patience [[2]] bar patrons were willing to give.",
            "Bushnell assigned his first hire what was meant [[3]] be a warm-up exercise.",
            "Alcorn worked with logic chips rather [[4]] a programmable processor.",
            "The result was [[5]] compelling that Bushnell decided to market it.",
            "The container was so stuffed with quarters that it had jammed, [[6]] to the story.",
            "[[7]] embellished or not, the anecdote captured a commercial reality.",
            "Clones proliferated faster [[8]] Atari could innovate."
          ],
          answers: { 1: "nor", 2: "than", 3: "to", 4: "than", 5: "so", 6: "according", 7: "Whether", 8: "than" },
          why: {
            1: ["Not X, nor Y.", "Not X, nor Y."],
            2: ["More X than Y.", "More X than Y."],
            3: ["Meant to be.", "Meant to be."],
            4: ["Rather than.", "Rather than."],
            5: ["So ... that.", "So ... that."],
            6: ["According to.", "According to."],
            7: ["Whether ... or not.", "Whether ... or not."],
            8: ["Faster than.", "Faster than."]
          } },
        { lines: [
            "Computer Space was technically [[1]].",
            "Pong was more [[2]] than earlier games.",
            "The ball [[3]] accelerated during rallies.",
            "Sound effects added [[4]].",
            "The anecdote may be [[5]].",
            "Pong's rules were instantly [[6]]."
          ],
          hint: { 1: "INGENUITY", 2: "COMMERCE", 3: "GRADUAL", 4: "FEED", 5: "EMBELLISH", 6: "LEGIBILITY" },
          answers: { 1: "ingenious", 2: "commercial", 3: "gradually", 4: "feedback", 5: "embellished", 6: "legible" },
          why: {
            1: ["Adjetivo — ingenious.", "Adjective — ingenious."],
            2: ["Adjetivo — commercial.", "Adjective — commercial."],
            3: ["Advérbio — gradually.", "Adverb — gradually."],
            4: ["Feed + back — feedback.", "Feed + back."],
            5: ["Particípio — embellished.", "Participle — embellished."],
            6: ["Adjetivo — legible.", "Adjective — legible."]
          } },
        { lines: [
            ["Pong wasn't the first video game, and it wasn't the first coin-operated one either.", "NOR", "Pong was not the first video game, [[1]] coin-operated one."],
            ["Bushnell decided to market the game because it was very compelling.", "SO", "The game was [[2]] Bushnell decided to market it."],
            ["It doesn't matter if the story is embellished; it captured a reality.", "WHETHER", "[[3]] or not, the story captured a reality."],
            ["Magnavox and Atari ended the dispute with a licensing settlement.", "ENDED", "The dispute [[4]] settlement."],
            ["The design principles have lasted remarkably well.", "DURABLE", "The design principles have [[5]]."]
          ],
          answers: {
            1: ["nor even the first", "nor the first"],
            2: ["so compelling that"],
            3: ["Whether embellished", "Whether it is embellished"],
            4: ["ended in a licensing"],
            5: ["proved remarkably durable", "proven remarkably durable"]
          },
          why: {
            1: ["Nor (even) the first.", "Nor (even) the first."],
            2: ["So + adjetivo + that.", "So + adjective + that."],
            3: ["Whether + particípio + or not.", "Whether + participle + or not."],
            4: ["End in a settlement.", "End in a settlement."],
            5: ["Prove + adjetivo.", "Prove + adjective."]
          } }
      ]
    },
    C1: {
      text: `
<h2>From laboratory curiosity to mass medium: the significance of Pong</h2>
<p>The history of video games is often told as a sequence of technological firsts, but Pong's importance lies elsewhere. Interactive games on screens predated it by more than a decade: William Higinbotham's <i>Tennis for Two</i> entertained visitors to Brookhaven National Laboratory in 1958, and <i>Spacewar!</i> spread through university computing centres in the 1960s. Ralph Baer's Magnavox Odyssey had brought a home console to market months before Pong appeared. What Pong demonstrated was not that games could be played on a screen, but that they could be sold — profitably, repeatedly and to people with no interest in technology.</p>
<p>Its origins were almost casual. Having failed to find a broad audience with <i>Computer Space</i>, a visually striking but cognitively demanding arcade game, Nolan Bushnell and Ted Dabney founded Atari in 1972 and handed their first engineer, Allan Alcorn, a modest assignment: an electronic ping-pong game that would serve as practice. Bushnell had encountered the Odyssey's tennis game at a demonstration, though how directly it shaped Pong would later become a matter for lawyers. Alcorn's contribution was to transform a rudimentary concept into a finely tuned experience. Segmented paddles that deflected the ball at different angles introduced skill; progressive acceleration generated drama within each rally; and audible feedback rewarded every contact. The famously laconic instruction — "Avoid missing ball for high score" — epitomized a design philosophy of immediate legibility.</p>
<p>The test installation at Andy Capp's Tavern in Sunnyvale has entered industry folklore. In the canonical version, the manager called to complain that the machine was broken, and Alcorn found its improvised coin box overflowing with quarters. Accounts differ on the details — the timing of the call, the tone of the complaint, the vessel that held the coins — but the essential point is uncontested: players were willing to pay, again and again, for a few minutes of play. That revealed preference, rather than any technical breakthrough, convinced investors and distributors that a market existed.</p>
<p>Pong's commercial triumph also anticipated the industry's structural vulnerabilities. Because its circuitry was relatively easy to replicate, competitors flooded the market with imitations, eroding Atari's advantage within months; Magnavox's patent litigation ended in a licensing agreement that acknowledged Baer's priority. The pattern of rapid imitation, saturation and collapse would recur throughout the following decade. Yet the game's core lessons — that accessibility trumps complexity, that difficulty should rise with mastery, and that tight loops of action and response sustain engagement — remain foundational to game design. In that sense, the overflowing coin box at Andy Capp's was less an anecdote about a broken machine than the first clear signal of a new mass medium.</p>`,
      vocab: [["to predate", "ser anterior a"], ["computing centre", "centro de computação"], ["casual", "casual, despretensioso"], ["cognitively demanding", "exigente do ponto de vista cognitivo"], ["finely tuned", "bem ajustado"], ["to deflect", "desviar"], ["progressive", "progressivo"], ["audible", "audível"], ["laconic", "lacônico"], ["to epitomize", "sintetizar, ser o exemplo perfeito de"], ["folklore", "folclore"], ["canonical", "canônico"], ["uncontested", "incontestado"], ["revealed preference", "preferência revelada"], ["distributor", "distribuidor"], ["circuitry", "circuitos"], ["to erode", "corroer"], ["litigation", "litígio"], ["priority", "prioridade (de invenção)"], ["saturation", "saturação"], ["to trump", "superar, vencer"], ["engagement", "engajamento"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: em produtos de entretenimento (jogos, aplicativos, séries), a acessibilidade deve sempre vencer a complexidade? Use Pong e pelo menos um exemplo atual.</p><p>Considere ao menos um contra-argumento (por exemplo, jogos difíceis e complexos que fazem sucesso) e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: in entertainment products (games, apps, series), should accessibility always trump complexity? Use Pong and at least one current example.</p><p>Address at least one counterargument (for example, difficult and complex games that succeed) and end with a clear position. Use a formal register.</p>` },
      about: "on whether accessibility should always trump complexity in entertainment products",
      ex: [
        [
          ["According to the author, Pong's importance lies in showing that games could be ___.", ["sold profitably to a mass audience", "played on a screen", "made by students"], "Vendidos com lucro ao grande público.", "Sold profitably to a mass audience."],
          ["Computer Space failed mainly because it was ___.", ["cognitively demanding", "too simple", "too expensive"], "Exigente do ponto de vista cognitivo.", "Cognitively demanding."],
          ["Segmented paddles introduced ___.", ["skill", "sound", "color"], "Habilidade.", "Skill."],
          ["Regarding the Andy Capp's story, the author says ___.", ["details differ but the main point is uncontested", "it never happened", "every detail is proven"], "Detalhes variam, mas o essencial é incontestado.", "Details differ; core uncontested."],
          ["The Magnavox litigation ended with ___.", ["a licensing agreement acknowledging Baer's priority", "Atari closing", "Magnavox losing"], "Licenciamento reconhecendo a prioridade de Baer.", "Licensing acknowledging Baer."],
          ["The author describes the overflowing coin box as ___.", ["the first clear signal of a new mass medium", "a technical failure", "a marketing trick"], "O primeiro sinal claro de uma nova mídia de massa.", "The first signal of a mass medium."]
        ],
        { lines: [
            "Interactive games on screens predated Pong [[1]] more than a decade.",
            "What Pong demonstrated was not that games could be played, [[2]] that they could be sold.",
            "[[3]] failed to find a broad audience, Bushnell and Dabney founded Atari.",
            "How directly it shaped Pong would later become a matter [[4]] lawyers.",
            "Accounts differ [[5]] the details.",
            "Players were willing to pay, again and [[6]], for a few minutes of play.",
            "Imitations eroded Atari's advantage [[7]] months.",
            "Accessibility trumps complexity, and difficulty should rise [[8]] mastery."
          ],
          answers: { 1: "by", 2: "but", 3: "Having", 4: "for", 5: "on", 6: "again", 7: "within", 8: "with" },
          why: {
            1: ["Predate by + tempo.", "Predate by + time."],
            2: ["Not X but Y.", "Not X but Y."],
            3: ["Having + particípio.", "Having + participle."],
            4: ["A matter for.", "A matter for."],
            5: ["Differ on.", "Differ on."],
            6: ["Again and again.", "Again and again."],
            7: ["Within months.", "Within months."],
            8: ["Rise with.", "Rise with."]
          } },
        { lines: [
            "Computer Space was visually [[1]].",
            "Alcorn created a finely [[2]] experience.",
            "The instruction was famously [[3]].",
            "The main point is [[4]].",
            "Imitations led to market [[5]].",
            "Tight loops sustain player [[6]]."
          ],
          hint: { 1: "STRIKE", 2: "TUNE", 3: "LACONICALLY", 4: "CONTEST", 5: "SATURATE", 6: "ENGAGE" },
          answers: { 1: "striking", 2: "tuned", 3: "laconic", 4: "uncontested", 5: "saturation", 6: "engagement" },
          why: {
            1: ["Adjetivo -ing — striking.", "-ing adjective — striking."],
            2: ["Particípio — tuned.", "Participle — tuned."],
            3: ["Adjetivo — laconic.", "Adjective — laconic."],
            4: ["Un- + contested.", "Un- + contested."],
            5: ["Substantivo — saturation.", "Noun — saturation."],
            6: ["Substantivo — engagement.", "Noun — engagement."]
          } },
        { lines: [
            ["Interactive games existed more than ten years before Pong.", "PREDATED", "Interactive games [[1]] more than a decade."],
            ["The issue later had to be settled by lawyers.", "MATTER", "It would later become [[2]] lawyers."],
            ["The accounts disagree about the details.", "DIFFER", "The accounts [[3]] details."],
            ["Imitations reduced Atari's advantage in a few months.", "ERODED", "Imitations [[4]] within months."],
            ["In Pong, accessibility was more important than complexity.", "TRUMPED", "In Pong, [[5]]."]
          ],
          answers: {
            1: ["predated Pong by"],
            2: ["a matter for"],
            3: ["differ on the"],
            4: ["eroded Atari's advantage"],
            5: ["accessibility trumped complexity"]
          },
          why: {
            1: ["Predate X by + tempo.", "Predate X by + time."],
            2: ["A matter for.", "A matter for."],
            3: ["Differ on.", "Differ on."],
            4: ["Erode an advantage.", "Erode an advantage."],
            5: ["Trump — superar.", "Trump."]
          } }
      ]
    }
  }
};
