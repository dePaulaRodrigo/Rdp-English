export default {
  set: "wordle", area: "entretenimento", icon: "🟩", order: 1101, year: 2022,
  title: "Five Letters, Six Tries",
  sub: { pt: "Wordle: o jogo de palavras criado como presente que conquistou o mundo (2021–2022)", en: "Wordle: the word game made as a gift that conquered the world (2021–2022)" },
  sum: { pt: "Josh Wardle, um engenheiro de software, criou um jogo simples para a companheira, que adorava jogos de palavras: adivinhar uma palavra de cinco letras em seis tentativas, uma vez por dia. Lançado na internet em outubro de 2021, o Wordle tinha 90 jogadores em novembro e milhões em janeiro. Em 2022, o jornal The New York Times o comprou por um valor de sete dígitos. O texto explica por que um jogo sem anúncios nem truques viciou tanta gente.", en: "Josh Wardle, a software engineer, created a simple game for his partner, who loved word games: guess a five-letter word in six tries, once a day. Released online in October 2021, Wordle had 90 players in November and millions in January. In 2022, The New York Times bought it for a seven-figure sum. The text explains why a game with no ads or tricks hooked so many people." },
  tags: ["entertainment", "entretenimento", "games", "jogos", "Wordle", "word games", "jogos de palavras", "The New York Times", "viral", "social media", "redes sociais", "puzzles", "quebra-cabeças", "simplicity", "simplicidade"],
  pro: "entertainment professional",
  about: "about the success of Wordle",
  vocabCheck: "Check my games and media vocabulary: tell me if any term would sound wrong or unusual to an English-speaking games journalist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an entertainment magazine would phrase them.",
  sources: [
    ["NPR — The NYT has purchased Wordle for a low-seven figure price (2022)", "https://www.npr.org/2022/01/31/1077089945/nyt-wordle"],
    ["TIME — Interview with Wordle creator Josh Wardle on the sale (2022)", "https://time.com/6143715/wordle-sale-josh-wardle-interview"],
    ["Inc. — The creator of Wordle just sold it for seven figures (2022)", "https://www.inc.com/bill-murphy-jr/the-creator-of-wordle-just-sold-it-for-seven-figures-taught-5-smart-lessons-in-process.html"],
    ["TechCrunch — Wordle brought 'tens of millions' of new users to the New York Times (2022)", "https://techcrunch.com/2022/05/04/wordle-new-york-times-user-growth"],
  ],
  levels: {
    A2: {
      text: `
<h2>A game made with love</h2>
<p>Josh Wardle is a software engineer from Wales who lives in New York. His partner, Palak Shah, loves word games. In 2021, during the pandemic, Josh made a little game for her. He called it Wordle, a play on his last name.</p>
<p>The rules are simple. Every day there is one secret word with five letters. You have six tries to guess it. After each try, the letters change colour. Green means the letter is in the right place. Yellow means the letter is in the word, but in a different place. Grey means the letter is not in the word. Everybody in the world gets the same word on the same day.</p>
<p>In October 2021, Josh put the game on the internet for free. On 1 November, only 90 people played it. But people started sharing their results on social media as small grids of green, yellow and grey squares, without showing the answer. Their friends wanted to play too. By January 2022, millions of people played every day.</p>
<p>At the end of January 2022, The New York Times bought Wordle for more than a million dollars. The game is still free, and it is still one word a day.</p>`,
      vocab: [["software engineer", "engenheiro de software"], ["partner", "companheira, parceira"], ["word game", "jogo de palavras"], ["a play on", "um trocadilho com"], ["last name", "sobrenome"], ["rule", "regra"], ["secret", "secreto"], ["letter", "letra"], ["try", "tentativa"], ["to guess", "adivinhar"], ["right place", "lugar certo"], ["to share", "compartilhar"], ["result", "resultado"], ["grid", "grade"], ["square", "quadrado"], ["answer", "resposta"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique as regras do Wordle com as suas palavras e diga por que você acha que ele ficou tão popular.</p><p>Use o imperativo para as regras: <i>Guess..., Look at..., Try...</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain the rules of Wordle in your own words and say why you think it became so popular.</p><p>Use the imperative for the rules: <i>Guess..., Look at..., Try...</i></p>` },
      ex: [
        [
          ["Josh made Wordle for ___.", ["his partner", "a company", "his students"], "Sua companheira.", "His partner."],
          ["The secret word has ___ letters.", ["five", "six", "seven"], "Cinco.", "Five."],
          ["A green letter means it is ___.", ["in the right place", "not in the word", "in the wrong place"], "No lugar certo.", "In the right place."],
          ["People shared their results ___.", ["without showing the answer", "with the answer", "only by email"], "Sem mostrar a resposta.", "Without showing the answer."],
          ["In January 2022, Wordle was bought by ___.", ["The New York Times", "Google", "a game company"], "The New York Times.", "The New York Times."]
        ],
        [
          ["To say what you think the answer is is to ___.", ["guess", "share", "buy"], "Guess — adivinhar.", "Guess."],
          ["A shape with four equal sides is a ___.", ["square", "grid", "letter"], "Square — quadrado.", "Square."],
          ["Something nobody else knows is ___.", ["secret", "free", "simple"], "Secret — secreto.", "Secret."],
          ["The family name is the ___ name.", ["last", "first", "secret"], "Last name — sobrenome.", "Last name."],
          ["To show something to other people is to ___.", ["share", "hide", "guess"], "Share — compartilhar.", "Share."]
        ],
        { lines: [
            "Wordle is a [[1]] on Josh's last name.",
            "Every day there is one [[2]] word.",
            "You have six tries to [[3]] it.",
            "Yellow means the letter is in a different [[4]].",
            "People shared small [[5]] of coloured squares.",
            "The game is still [[6]]."
          ],
          bank: ["play", "secret", "guess", "place", "grids", "free", "song", "write", "expensive"],
          answers: { 1: "play", 2: "secret", 3: "guess", 4: "place", 5: "grids", 6: "free" },
          why: {
            1: ["A play on — trocadilho com.", "A play on."],
            2: ["Secret — secreta.", "Secret."],
            3: ["Guess — adivinhar.", "Guess."],
            4: ["Place — lugar.", "Place."],
            5: ["Grids — grades.", "Grids."],
            6: ["Free — grátis.", "Free."]
          } },
        { id: "means-that", title: "Every, All, Each",
          ipt: "Escolha a palavra certa: every (todo, cada — com singular), all (todos — com plural) ou each (cada um).",
          ien: "Choose the correct word: every (with singular nouns), all (with plural nouns) or each (one by one).",
          lines: [
            "There is a new word [[1]] day.",
            "[[2]] players get the same word.",
            "After [[3]] try, the letters change colour.",
            "[[4]] the squares were green: I won!",
            "I play Wordle [[5]] morning."
          ],
          opts: { 1: ["every", "all", "each of"], 2: ["All", "Every", "Each"], 3: ["each", "all", "every of"], 4: ["All", "Every", "Each"], 5: ["every", "all", "each of"] },
          answers: { 1: "every", 2: "All", 3: "each", 4: "All", 5: "every" },
          why: {
            1: ["Every + singular — every day.", "Every + singular — every day."],
            2: ["All + plural — All players.", "All + plural — All players."],
            3: ["Each — cada uma.", "Each — one by one."],
            4: ["All + plural — All the squares.", "All + plural — All the squares."],
            5: ["Every + singular — every morning.", "Every + singular — every morning."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The simple game that everyone played</h2>
<p>In early 2022, social media was suddenly full of strange little grids of green, yellow and grey squares. They came from Wordle, a free online word game created by Josh Wardle, a Welsh software engineer living in Brooklyn. He had first made a prototype in 2013, but in 2021 he returned to the idea as a gift for his partner, Palak Shah, who loved word games. For months they played it privately, and Shah helped choose the list of possible answers, removing obscure words that most people would not know.</p>
<p>The game is easy to learn. Players have six attempts to guess a five-letter word. After each guess, the tiles change colour: green for a correct letter in the correct position, yellow for a correct letter in the wrong position and grey for a letter that is not in the word. There is only one puzzle per day, and it is the same for everyone in the world.</p>
<p>Wardle released the game to the public in October 2021. On 1 November it had 90 players; by early January it had around 300,000, and by mid-January about 2 million people were playing daily. The key to this growth was a feature Wardle added after noticing what players were doing: a button that let them share their results as a grid of coloured squares without revealing the answer. The grids worked like a mystery for people who had not played yet, and they made everyone curious.</p>
<p>Unusually, Wardle refused to add advertisements or collect personal data. He said he did not want the game to become his full-time job, and on 31 January 2022, The New York Times announced that it had bought Wordle for "an undisclosed price in the low seven figures". The newspaper kept the game free. A few months later, it said Wordle had brought tens of millions of new users to its website, showing how a small, kind idea could become a valuable product.</p>`,
      vocab: [["Welsh", "galês"], ["prototype", "protótipo"], ["gift", "presente"], ["privately", "em particular"], ["obscure", "obscuro, pouco conhecido"], ["attempt", "tentativa"], ["tile", "quadradinho, peça"], ["position", "posição"], ["puzzle", "quebra-cabeça, desafio"], ["to release", "lançar"], ["daily", "diariamente"], ["feature", "recurso"], ["to notice", "perceber"], ["to reveal", "revelar"], ["mystery", "mistério"], ["curious", "curioso"], ["to refuse", "recusar-se"], ["personal data", "dados pessoais"], ["full-time job", "emprego de tempo integral"], ["undisclosed", "não divulgado"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como o Wordle cresceu tão rápido. Termine com a sua opinião: por que você acha que um jogo tão simples atraiu milhões de pessoas, enquanto jogos caros e complexos às vezes fracassam?</p><p>Dica: use conectores como <i>because, at first, then, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how Wordle grew so fast. End with your opinion: why do you think such a simple game attracted millions of people, while expensive, complex games sometimes fail?</p><p>Tip: use linking words such as <i>because, at first, then, as a result</i>.</p>` },
      ex: [
        [
          ["Wardle first made a prototype of the game in ___.", ["2013", "2021", "2022"], "2013.", "2013."],
          ["Palak Shah helped by ___.", ["choosing the list of possible answers", "designing the colours", "selling the game"], "Escolhendo a lista de respostas.", "Choosing the list of answers."],
          ["There is ___ puzzle per day.", ["only one", "three", "an unlimited number of"], "Só um.", "Only one."],
          ["The share button was important because it ___.", ["showed results without revealing the answer", "revealed the answer", "sent money"], "Mostrava os resultados sem revelar a resposta.", "Showed results without the answer."],
          ["Wardle did not want ___.", ["ads or personal data collection", "people to play", "the game to be free"], "Anúncios nem coleta de dados.", "Ads or data collection."]
        ],
        { title: "Games Vocabulary in Context",
          lines: [
            "Wardle had made a [[1]] years earlier.",
            "Shah removed [[2]] words from the list.",
            "Players have six [[3]] to find the word.",
            "The [[4]] change colour after each guess.",
            "The share button did not [[5]] the answer.",
            "The price of the sale was [[6]]."
          ],
          bank: ["prototype", "obscure", "attempts", "tiles", "reveal", "undisclosed", "song", "easy", "hide"],
          answers: { 1: "prototype", 2: "obscure", 3: "attempts", 4: "tiles", 5: "reveal", 6: "undisclosed" },
          why: {
            1: ["Prototype — protótipo.", "Prototype."],
            2: ["Obscure — obscuras.", "Obscure."],
            3: ["Attempts — tentativas.", "Attempts."],
            4: ["Tiles — quadradinhos.", "Tiles."],
            5: ["Reveal — revelar.", "Reveal."],
            6: ["Undisclosed — não divulgado.", "Undisclosed."]
          } },
        { lines: [
            "Wardle and Shah played the game [[1]] for months.",
            "The grids created a sense of [[2]].",
            "People were [[3]] about the coloured squares.",
            "The game had no [[4]].",
            "The growth of the game was [[5]].",
            "Wordle became a very [[6]] product."
          ],
          hint: { 1: "PRIVATE", 2: "MYSTERIOUS", 3: "CURIOSITY", 4: "ADVERTISE", 5: "EXPLOSION", 6: "VALUE" },
          answers: { 1: "privately", 2: "mystery", 3: "curious", 4: "advertisements", 5: "explosive", 6: "valuable" },
          why: {
            1: ["Advérbio — privately.", "Adverb — privately."],
            2: ["Substantivo — mystery.", "Noun — mystery."],
            3: ["Adjetivo — curious.", "Adjective — curious."],
            4: ["Substantivo plural — advertisements.", "Plural noun — advertisements."],
            5: ["Adjetivo — explosive.", "Adjective — explosive."],
            6: ["Adjetivo — valuable.", "Adjective — valuable."]
          } },
        [
          ["Removing obscure words probably made the game ___.", ["fairer and more enjoyable", "more difficult", "less popular"], "Mais justo e agradável.", "Fairer and more enjoyable."],
          ["Having one puzzle a day for everyone created ___.", ["a shared daily conversation", "competition for money", "boredom"], "Uma conversa diária compartilhada.", "A shared daily conversation."],
          ["Adding the share button after watching players shows that Wardle ___.", ["learned from his users", "ignored feedback", "copied another game"], "Aprendeu com os usuários.", "Learned from his users."],
          ["The New York Times probably bought Wordle mainly to ___.", ["attract new users to its games", "make it paid immediately", "close it"], "Atrair novos usuários para seus jogos.", "Attract new users."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The anti-addictive hit</h2>
<p>The most successful games of the smartphone era tend to share a familiar playbook: endless content, notifications designed to pull players back, rewards that keep them scrolling and business models built on advertising or in-app purchases. Wordle, the word game that became a global habit in the winter of 2021–22, broke almost every one of those rules. Its improbable success says something about what people want from digital entertainment.</p>
<p>The game began as a private gesture. Josh Wardle, a Welsh software engineer in Brooklyn, revived an old prototype in 2021 for his partner, Palak Shah, a keen player of word puzzles. Shah curated the list of answers, filtering out obscure words to keep the challenge fair. The rules can be explained in a sentence: guess a five-letter word in six attempts, with tiles turning green, yellow or grey to signal correct letters in the right place, correct letters in the wrong place and letters that are absent. Crucially, there is only one puzzle a day, identical for every player.</p>
<p>After its public release in October 2021, the game spread slowly and then explosively. It had 90 players on 1 November, around 300,000 by the start of January and some two million daily by mid-January. The accelerant was a feature Wardle built after seeing players type out their results: a button that turned each game into a spoiler-free grid of coloured squares that could be pasted onto social media. The grids were cryptic enough to intrigue outsiders and personal enough to invite comparison, turning a solitary puzzle into a collective ritual.</p>
<p>Wardle resisted the obvious ways to monetize the craze, declining to add ads or harvest data, and in January 2022 he sold the game to The New York Times for a sum reported only as being in "the low seven figures". The paper kept it free and later credited it with bringing tens of millions of new users to its games. The scarcity built into Wordle — one puzzle, a few minutes, then nothing until tomorrow — proved to be its greatest strength. In an attention economy designed to maximize time spent, a game that respected its players' time turned out to be remarkably compelling.</p>`,
      vocab: [["playbook", "manual, receita"], ["notification", "notificação"], ["to scroll", "rolar a tela"], ["improbable", "improvável"], ["gesture", "gesto"], ["to revive", "reviver"], ["keen", "entusiasmado"], ["to curate", "fazer curadoria"], ["to filter out", "filtrar, eliminar"], ["absent", "ausente"], ["explosively", "de forma explosiva"], ["accelerant", "acelerador"], ["spoiler-free", "sem spoiler"], ["cryptic", "enigmático"], ["to intrigue", "intrigar"], ["solitary", "solitário"], ["to monetize", "monetizar"], ["to harvest data", "coletar dados"], ["scarcity", "escassez"], ["attention economy", "economia da atenção"], ["compelling", "cativante"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo de revista, por que o Wordle é diferente da maioria dos jogos de celular.</li><li>Discuta: aplicativos e jogos deveriam respeitar mais o tempo dos usuários? Dê exemplos.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a magazine article, why Wordle is different from most mobile games.</li><li>Discuss: should apps and games respect users' time more? Give examples.</li></ol>` },
      ex: [
        [
          ["Most successful smartphone games, according to the author, ___.", ["are designed to keep players engaged endlessly", "have one puzzle a day", "avoid notifications"], "São feitos para prender os jogadores sem fim.", "Are designed to keep players engaged endlessly."],
          ["Shah filtered out obscure words to ___.", ["keep the challenge fair", "make it harder", "save time"], "Manter o desafio justo.", "Keep the challenge fair."],
          ["The share grids were described as ___.", ["cryptic but personal", "boring", "full of spoilers"], "Enigmáticos, mas pessoais.", "Cryptic but personal."],
          ["Wardle declined to ___.", ["add ads or harvest data", "sell the game", "release it publicly"], "Adicionar anúncios ou coletar dados.", "Add ads or harvest data."],
          ["The author's main argument is that Wordle succeeded because it ___.", ["respected players' time", "was very complex", "had many levels"], "Respeitava o tempo dos jogadores.", "Respected players' time."]
        ],
        { lines: [
            "Wordle broke almost every one [[1]] those rules.",
            "Shah filtered [[2]] obscure words.",
            "The rules can be explained [[3]] a sentence.",
            "The game spread slowly and then [[4]].",
            "Results could be pasted [[5]] social media.",
            "The grids invited comparison, turning a solitary puzzle [[6]] a collective ritual.",
            "Wardle resisted the obvious ways [[7]] monetize the craze.",
            "The paper credited it [[8]] bringing in tens of millions of users."
          ],
          answers: { 1: "of", 2: "out", 3: "in", 4: "explosively", 5: "onto", 6: "into", 7: "to", 8: "with" },
          why: {
            1: ["Every one of.", "Every one of."],
            2: ["Filter out.", "Filter out."],
            3: ["In a sentence.", "In a sentence."],
            4: ["Advérbio — explosively.", "Adverb — explosively."],
            5: ["Paste onto.", "Paste onto."],
            6: ["Turn X into Y.", "Turn X into Y."],
            7: ["Ways to.", "Ways to."],
            8: ["Credit X with Y.", "Credit X with Y."]
          } },
        { lines: [
            "Wordle's success was highly [[1]].",
            "Shah [[2]] the list of answers.",
            "The grids were [[3]] to outsiders.",
            "The puzzle was a [[4]] activity until people shared it.",
            "Wardle refused to [[5]] the game.",
            "The game is surprisingly [[6]]."
          ],
          hint: { 1: "PROBABLE", 2: "CURATOR", 3: "CRYPT", 4: "SOLITUDE", 5: "MONEY", 6: "COMPEL" },
          answers: { 1: "improbable", 2: "curated", 3: "cryptic", 4: "solitary", 5: "monetize", 6: "compelling" },
          why: {
            1: ["Im- + probable.", "Im- + probable."],
            2: ["Verbo no passado — curated.", "Past verb — curated."],
            3: ["Adjetivo — cryptic.", "Adjective — cryptic."],
            4: ["Adjetivo — solitary.", "Adjective — solitary."],
            5: ["Verbo — monetize.", "Verb — monetize."],
            6: ["Adjetivo -ing — compelling.", "-ing adjective — compelling."]
          } },
        { lines: [
            ["Shah removed obscure words from the list.", "FILTERED", "Shah [[1]] obscure words."],
            ["The grids made outsiders curious.", "INTRIGUE", "The grids were cryptic enough [[2]] outsiders."],
            ["Wardle did not add ads.", "DECLINED", "Wardle [[3]] ads."],
            ["The newspaper said Wordle had brought it tens of millions of users.", "CREDITED", "The newspaper [[4]] bringing it tens of millions of users."],
            ["Wordle respected players' time, and this proved its greatest strength.", "TURNED", "A game that respected players' time [[5]] compelling."]
          ],
          answers: {
            1: ["filtered out"],
            2: ["to intrigue"],
            3: ["declined to add"],
            4: ["credited Wordle with", "credited it with"],
            5: ["turned out to be"]
          },
          why: {
            1: ["Filter out.", "Filter out."],
            2: ["Enough to + verbo.", "Enough to + verb."],
            3: ["Decline to + verbo.", "Decline to + verb."],
            4: ["Credit X with Y.", "Credit X with Y."],
            5: ["Turn out to be.", "Turn out to be."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Wordle and the economics of restraint</h2>
<p>Digital entertainment has, over the past two decades, been shaped by a single overriding metric: engagement. Games and platforms compete to maximize time spent, deploying infinite feeds, variable rewards and carefully timed notifications. Wordle, which became a worldwide pastime in the winter of 2021–22, achieved comparable cultural reach by doing almost the opposite. Its trajectory offers an instructive counterexample to prevailing assumptions about what makes digital products succeed.</p>
<p>Its origins were disarmingly modest. Josh Wardle, a Welsh software engineer based in Brooklyn, returned in 2021 to a prototype he had abandoned years earlier, refashioning it as a private game for his partner, Palak Shah. Her curation of the answer list — excluding obscure vocabulary — was essential to its sense of fairness. The design is austere: six attempts to identify a five-letter word, with each guess colour-coded to indicate letters correctly placed, misplaced or absent. Above all, the puzzle is rationed. There is one per day, shared by every player on the planet.</p>
<p>That constraint proved generative. After Wardle opened the game to the public in October 2021, its audience expanded from 90 players on 1 November to roughly 300,000 by early January and about two million daily by mid-month. The catalyst was a feature derived from observing users: a share function that rendered each game as a grid of coloured squares, legible as a narrative of effort yet devoid of spoilers. Because everyone faced the same word, these grids functioned as a common language, enabling comparison, commiseration and gentle competition among people who might otherwise never discuss a puzzle at all.</p>
<p>Equally striking was Wardle's refusal to exploit the phenomenon. He added no advertising, collected no personal data and, unwilling to turn the game into a full-time occupation, sold it in January 2022 to The New York Times for an undisclosed sum in the low seven figures. The newspaper preserved its free, once-a-day format and subsequently reported that Wordle had drawn tens of millions of new users to its games. The lesson is not that engagement-maximizing design is obsolete; it plainly remains commercially dominant. It is rather that scarcity, simplicity and shared experience can themselves be sources of value — and that a product which asks little of its users' attention may, paradoxically, earn a lasting place in their routines.</p>`,
      vocab: [["overriding", "predominante"], ["metric", "métrica"], ["to deploy", "empregar, usar"], ["variable reward", "recompensa variável"], ["pastime", "passatempo"], ["counterexample", "contraexemplo"], ["disarmingly", "desarmantemente"], ["to refashion", "reformular"], ["curation", "curadoria"], ["austere", "austero, simples"], ["colour-coded", "codificado por cores"], ["to ration", "racionar"], ["generative", "gerador, produtivo"], ["catalyst", "catalisador"], ["to render", "apresentar, converter"], ["devoid of", "desprovido de"], ["commiseration", "solidariedade, comiseração"], ["to exploit", "explorar"], ["occupation", "ocupação"], ["obsolete", "obsoleto"], ["paradoxically", "paradoxalmente"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: produtos digitais que limitam o tempo de uso, como o Wordle, podem ser um modelo de negócio viável, ou o sucesso dele foi uma exceção?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: can digital products that limit time of use, like Wordle, be a viable business model, or was its success an exception?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether time-limited digital products are a viable model",
      ex: [
        [
          ["The author says digital entertainment has been shaped by the metric of ___.", ["engagement", "price", "simplicity"], "Engajamento.", "Engagement."],
          ["Wordle is presented as ___ to prevailing assumptions.", ["a counterexample", "a confirmation", "irrelevant"], "Um contraexemplo.", "A counterexample."],
          ["Shah's curation was essential to the game's ___.", ["sense of fairness", "difficulty", "advertising"], "Senso de justiça.", "Sense of fairness."],
          ["The share grids worked as ___.", ["a common language", "a password", "an advertisement"], "Uma linguagem comum.", "A common language."],
          ["Wardle sold the game partly because he ___.", ["did not want it to become a full-time job", "needed to pay debts", "was asked by Google"], "Não queria que virasse emprego integral.", "Did not want a full-time job."],
          ["The author concludes that engagement-maximizing design ___.", ["remains dominant, but scarcity can also create value", "is obsolete", "always fails"], "Ainda domina, mas a escassez também gera valor.", "Remains dominant, but scarcity creates value too."]
        ],
        { lines: [
            "Digital entertainment has been shaped [[1]] a single metric.",
            "Wordle achieved comparable reach by doing almost the [[2]].",
            "He returned to a prototype he [[3]] abandoned years earlier.",
            "Each guess is colour-coded to indicate letters correctly placed, misplaced [[4]] absent.",
            "There is one puzzle per day, shared [[5]] every player.",
            "The grids were legible yet devoid [[6]] spoilers.",
            "He was unwilling [[7]] turn the game into a full-time occupation.",
            "The lesson is not that such design is obsolete; it is [[8]] that scarcity can create value."
          ],
          answers: { 1: "by", 2: "opposite", 3: "had", 4: "or", 5: "by", 6: "of", 7: "to", 8: "rather" },
          why: {
            1: ["Passiva — by.", "Passive — by."],
            2: ["The opposite — o oposto.", "The opposite."],
            3: ["Past perfect — had abandoned.", "Past perfect — had abandoned."],
            4: ["X, Y or Z.", "X, Y or Z."],
            5: ["Passiva — by.", "Passive — by."],
            6: ["Devoid of.", "Devoid of."],
            7: ["Unwilling to.", "Unwilling to."],
            8: ["Not X; rather Y.", "Not X; rather Y."]
          } },
        { lines: [
            "Engagement is the [[1]] metric of the industry.",
            "The game's origins were [[2]] modest.",
            "The design is simple and [[3]].",
            "The daily puzzle is strictly [[4]].",
            "The constraint proved highly [[5]].",
            "[[6]], a game that asks little earns a lasting place."
          ],
          hint: { 1: "OVERRIDE", 2: "DISARM", 3: "AUSTERITY", 4: "RATION", 5: "GENERATE", 6: "PARADOX" },
          answers: { 1: "overriding", 2: "disarmingly", 3: "austere", 4: "rationed", 5: "generative", 6: "Paradoxically" },
          why: {
            1: ["Adjetivo -ing — overriding.", "-ing adjective — overriding."],
            2: ["Advérbio — disarmingly.", "Adverb — disarmingly."],
            3: ["Adjetivo — austere.", "Adjective — austere."],
            4: ["Particípio — rationed.", "Past participle — rationed."],
            5: ["Adjetivo — generative.", "Adjective — generative."],
            6: ["Advérbio — Paradoxically.", "Adverb — Paradoxically."]
          } },
        { lines: [
            ["Wordle reached as many people by doing nearly the reverse.", "OPPOSITE", "Wordle achieved comparable reach by [[1]]."],
            ["He went back to a prototype he had given up.", "RETURNED", "He [[2]] he had abandoned."],
            ["The grids contained no spoilers.", "DEVOID", "The grids were [[3]]."],
            ["He did not want to make the game a full-time occupation.", "UNWILLING", "He was [[4]] the game into a full-time occupation."],
            ["The point is rather that scarcity can create value.", "RATHER", "[[5]] scarcity can create value."]
          ],
          answers: {
            1: ["doing almost the opposite", "doing the opposite"],
            2: ["returned to a prototype"],
            3: ["devoid of spoilers"],
            4: ["unwilling to turn"],
            5: ["It is rather that", "It's rather that"]
          },
          why: {
            1: ["Do the opposite.", "Do the opposite."],
            2: ["Return to.", "Return to."],
            3: ["Devoid of.", "Devoid of."],
            4: ["Unwilling to + verbo.", "Unwilling to + verb."],
            5: ["It is rather that...", "It is rather that..."]
          } }
      ]
    }
  }
};
