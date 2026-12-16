export default {
  set: "leicester-title", area: "esportes", icon: "🦊", order: 1151, year: 2016,
  title: "The 5,000-to-1 Champions",
  sub: { pt: "O título improvável do Leicester City na Premier League (2016)", en: "Leicester City's unlikely Premier League title (2016)" },
  sum: { pt: "No início da temporada 2015-16, as casas de apostas davam 5.000 para 1 contra o título do Leicester City, um clube que quase tinha sido rebaixado no ano anterior. Em maio de 2016, o Leicester foi campeão inglês pela primeira vez em 132 anos de história, à frente dos gigantes ricos da liga. O texto conta como o time de Claudio Ranieri, Jamie Vardy, Riyad Mahrez e N'Golo Kanté conseguiu uma das maiores zebras da história do esporte.", en: "At the start of the 2015-16 season, bookmakers offered 5,000 to 1 against Leicester City winning the title — a club that had nearly been relegated the year before. In May 2016, Leicester became English champions for the first time in their 132-year history, ahead of the league's wealthy giants. The text tells how Claudio Ranieri's team, with Jamie Vardy, Riyad Mahrez and N'Golo Kanté, pulled off one of the biggest upsets in sporting history." },
  tags: ["sports", "esportes", "football", "futebol", "Premier League", "Leicester City", "underdog", "zebra", "teamwork", "trabalho em equipe", "England", "Inglaterra", "odds", "apostas", "management", "gestão"],
  pro: "sports professional",
  about: "about Leicester City's 2016 title",
  vocabCheck: "Check my football and sports vocabulary: tell me if any term would sound wrong or unusual to an English-speaking sports journalist, and suggest the standard term (British football English).",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a sports publication would phrase them.",
  sources: [
    ["Premier League — 2015/16 Season Review", "https://www.premierleague.com/en/news/693680"],
    ["Sky Sports — Leicester City 2015/16 Premier League season review", "https://www.skysports.com/football/news/10283289/leicester-city-201516-premier-league-season-review"],
    ["Leicester City FC — In Numbers: The Foxes' first top-flight English title", "https://www.lcfc.com/media-article/In-Numbers:-The-Foxes'-First-Top-Flight-English-Title"],
    ["NPR — Longshot Leicester City wins English Premier League title (2016)", "https://www.npr.org/sections/thetwo-way/2016/05/02/476498542/longshot-leicester-city-win-english-premiere-league-title"],
  ],
  levels: {
    A2: {
      text: `
<h2>A small club wins the big prize</h2>
<p>The English Premier League is one of the richest football leagues in the world. For many years, the champions were almost always big clubs like Manchester United, Chelsea, Arsenal and Manchester City.</p>
<p>Leicester City was a small club. In the 2014-15 season, it was almost relegated, but it won seven of its last nine games and stayed in the league. Before the next season, betting companies said the chance of Leicester winning the title was 5,000 to 1. Almost nobody believed in the team.</p>
<p>But Leicester surprised everyone. The coach, Claudio Ranieri, created a simple, fast and organised team. The striker Jamie Vardy, who played in a lower, non-professional league only a few years before, scored in 11 games in a row — a Premier League record. Riyad Mahrez created and scored many goals, and N'Golo Kanté won the ball again and again in midfield.</p>
<p>On 2 May 2016, Tottenham, the second team in the table, drew 2-2 with Chelsea. That result made Leicester champions for the first time in 132 years. The players were watching the game together at Vardy's house, and they celebrated with great joy.</p>`,
      vocab: [["rich", "rico"], ["league", "liga, campeonato"], ["champion", "campeão"], ["to be relegated", "ser rebaixado"], ["betting company", "casa de apostas"], ["chance", "chance, probabilidade"], ["title", "título"], ["to believe in", "acreditar em"], ["coach", "treinador"], ["organised", "organizado"], ["striker", "atacante"], ["in a row", "seguidos"], ["midfield", "meio-campo"], ["to draw", "empatar"], ["table", "tabela (classificação)"], ["to celebrate", "comemorar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique por que o título do Leicester foi uma surpresa. Fale de uma zebra (vitória inesperada) no esporte que você lembra.</p><p>Use: <i>Nobody expected... / It was a surprise because...</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain why Leicester's title was a surprise. Write about an upset (unexpected victory) in sport that you remember.</p><p>Use: <i>Nobody expected... / It was a surprise because...</i></p>` },
      ex: [
        [
          ["In 2014-15, Leicester was almost ___.", ["relegated", "champion", "sold"], "Rebaixado.", "Relegated."],
          ["Betting companies gave Leicester a chance of ___.", ["5,000 to 1", "50 to 1", "2 to 1"], "5.000 para 1.", "5,000 to 1."],
          ["Jamie Vardy scored in ___ games in a row.", ["11", "5", "20"], "11 jogos seguidos.", "11 games in a row."],
          ["Leicester became champions when ___.", ["Tottenham drew with Chelsea", "Leicester beat Chelsea", "Arsenal lost"], "O Tottenham empatou com o Chelsea.", "Tottenham drew with Chelsea."],
          ["The players watched the game ___.", ["at Vardy's house", "at the stadium", "on a plane"], "Na casa do Vardy.", "At Vardy's house."]
        ],
        [
          ["The person who trains and manages a team is the ___.", ["coach", "striker", "fan"], "Coach — treinador.", "Coach."],
          ["A player whose main job is to score goals is a ___.", ["striker", "goalkeeper", "coach"], "Striker — atacante.", "Striker."],
          ["To finish a game with the same score is to ___.", ["draw", "win", "lose"], "Draw — empatar.", "Draw."],
          ["To go down to a lower league is to be ___.", ["relegated", "promoted", "celebrated"], "Relegated — rebaixado.", "Relegated."],
          ["One after the other, without a break, is ___.", ["in a row", "on time", "at home"], "In a row — seguidos.", "In a row."]
        ],
        { lines: [
            "The Premier League is one of the [[1]] leagues in the world.",
            "Leicester won seven of its last nine [[2]].",
            "Almost nobody believed [[3]] the team.",
            "Vardy scored in 11 games in a [[4]].",
            "Kanté won the ball again and again in [[5]].",
            "Leicester became [[6]] for the first time in 132 years."
          ],
          bank: ["richest", "games", "in", "row", "midfield", "champions", "poorest", "on", "line"],
          answers: { 1: "richest", 2: "games", 3: "in", 4: "row", 5: "midfield", 6: "champions" },
          why: {
            1: ["Superlativo — richest.", "Superlative — richest."],
            2: ["Games — jogos.", "Games."],
            3: ["Believe in.", "Believe in."],
            4: ["In a row.", "In a row."],
            5: ["Midfield — meio-campo.", "Midfield."],
            6: ["Champions — campeões.", "Champions."]
          } },
        { id: "past-simple-irregular", title: "Past Simple: Regular and Irregular Verbs",
          ipt: "Escolha a forma correta do passado simples.",
          ien: "Choose the correct past simple form.",
          lines: [
            "Leicester [[1]] seven of its last nine games.",
            "Almost nobody [[2]] in the team.",
            "Vardy [[3]] in 11 games in a row.",
            "Tottenham [[4]] 2-2 with Chelsea.",
            "The players [[5]] with great joy."
          ],
          opts: { 1: ["won", "winned", "win"], 2: ["believed", "belief", "believes"], 3: ["scored", "scoreded", "score"], 4: ["drew", "drawed", "draw"], 5: ["celebrated", "celebrate", "celebratted"] },
          answers: { 1: "won", 2: "believed", 3: "scored", 4: "drew", 5: "celebrated" },
          why: {
            1: ["Irregular: win → won.", "Irregular: win → won."],
            2: ["Regular: believe → believed.", "Regular: believed."],
            3: ["Regular: score → scored.", "Regular: scored."],
            4: ["Irregular: draw → drew.", "Irregular: draw → drew."],
            5: ["Regular: celebrate → celebrated.", "Regular: celebrated."]
          } }
      ]
    },
    B1: {
      text: `
<h2>How Leicester beat the odds</h2>
<p>When the 2015-16 Premier League season began, few people expected anything from Leicester City. The club had only returned to the top division in 2014 and, a few months earlier, had been bottom of the table before a late run of seven wins in nine matches saved it from relegation. Bookmakers offered odds of 5,000 to 1 on Leicester winning the title — longer odds than they gave on many absurd events.</p>
<p>The appointment of Claudio Ranieri as manager also surprised many fans. The experienced Italian had coached big clubs but had never won a major league title. Instead of changing everything, he kept most of the players and built on their strengths: a solid defence, hard work without the ball and fast counter-attacks. The team often had less possession than its opponents, but it was extremely dangerous when it won the ball back.</p>
<p>Several players had remarkable seasons. Jamie Vardy, who had been playing non-league football only four years earlier, scored in 11 consecutive Premier League matches, a new record, and finished with 24 league goals. Riyad Mahrez, a skilful winger bought for a small fee, was named the league's best player by his fellow professionals, and N'Golo Kanté, a little-known midfielder signed from France, seemed to be everywhere on the pitch.</p>
<p>By spring, the impossible was becoming real. On 2 May 2016, second-placed Tottenham drew 2-2 at Chelsea, which meant they could no longer catch Leicester. The Foxes were champions with two games to spare and eventually won the league by ten points. Their success showed that, even in a league dominated by money, organisation, team spirit and good recruitment can still make a difference.</p>`,
      vocab: [["to beat the odds", "superar as probabilidades"], ["top division", "primeira divisão"], ["bottom of the table", "lanterna"], ["run", "sequência"], ["bookmaker", "casa de apostas"], ["odds", "cotação, probabilidade"], ["appointment", "nomeação, contratação"], ["manager", "técnico (no futebol inglês)"], ["strength", "ponto forte"], ["defence", "defesa"], ["counter-attack", "contra-ataque"], ["possession", "posse de bola"], ["opponent", "adversário"], ["consecutive", "consecutivo"], ["winger", "ponta"], ["fee", "valor de transferência"], ["fellow", "colega"], ["to sign", "contratar (jogador)"], ["pitch", "campo"], ["to spare", "de sobra"], ["recruitment", "recrutamento, contratações"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, os fatores que levaram o Leicester ao título. Termine dizendo que lição essa história pode ensinar fora do esporte, por exemplo numa empresa ou numa escola.</p><p>Dica: use <i>first, also, finally, this shows that</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, the factors that led Leicester to the title. End by saying what lesson this story can teach outside sport, for example in a company or a school.</p><p>Tip: use <i>first, also, finally, this shows that</i>.</p>` },
      ex: [
        [
          ["Before 2015-16, Leicester had been saved from relegation by ___.", ["seven wins in nine matches", "buying new players", "a rule change"], "Sete vitórias em nove jogos.", "Seven wins in nine matches."],
          ["Ranieri's approach was to ___.", ["keep most players and build on their strengths", "change the whole team", "play only long balls"], "Manter os jogadores e aproveitar seus pontos fortes.", "Keep players and build on strengths."],
          ["Leicester was most dangerous when it ___.", ["won the ball back", "had more possession", "played at night"], "Recuperava a bola.", "Won the ball back."],
          ["Mahrez was named best player by ___.", ["his fellow professionals", "the fans only", "the bookmakers"], "Os colegas de profissão.", "His fellow professionals."],
          ["Leicester won the league by ___.", ["ten points", "one point", "goal difference"], "Dez pontos.", "Ten points."]
        ],
        { title: "Football Vocabulary in Context",
          lines: [
            "Bookmakers offered long [[1]] on Leicester.",
            "Leicester often had less [[2]] than its opponents.",
            "The team scored many goals on the [[3]].",
            "Mahrez is a skilful [[4]].",
            "Kanté seemed to be everywhere on the [[5]].",
            "Leicester were champions with two games to [[6]]."
          ],
          bank: ["odds", "possession", "counter-attack", "winger", "pitch", "spare", "prices", "goalkeeper", "save"],
          answers: { 1: "odds", 2: "possession", 3: "counter-attack", 4: "winger", 5: "pitch", 6: "spare" },
          why: {
            1: ["Odds — cotação.", "Odds."],
            2: ["Possession — posse de bola.", "Possession."],
            3: ["On the counter-attack — no contra-ataque.", "On the counter-attack."],
            4: ["Winger — ponta.", "Winger."],
            5: ["Pitch — campo.", "Pitch."],
            6: ["To spare — de sobra.", "To spare."]
          } },
        { lines: [
            "Ranieri's [[1]] surprised many fans.",
            "Ranieri was an [[2]] coach.",
            "Vardy's season was [[3]].",
            "Mahrez is a very [[4]] player.",
            "Kanté was a little-[[5]] midfielder.",
            "Good [[6]] can make a difference."
          ],
          hint: { 1: "APPOINT", 2: "EXPERIENCE", 3: "REMARK", 4: "SKILL", 5: "KNOW", 6: "ORGANISE" },
          answers: { 1: "appointment", 2: "experienced", 3: "remarkable", 4: "skilful", 5: "known", 6: "organisation" },
          why: {
            1: ["Substantivo — appointment.", "Noun — appointment."],
            2: ["Adjetivo -ed — experienced.", "-ed adjective — experienced."],
            3: ["Adjetivo -able — remarkable.", "-able adjective — remarkable."],
            4: ["Adjetivo -ful — skilful (britânico).", "-ful adjective — skilful."],
            5: ["Particípio — known.", "Participle — known."],
            6: ["Substantivo — organisation.", "Noun — organisation."]
          } },
        [
          ["Comparing Leicester's odds with 'absurd events' suggests that the title seemed ___.", ["almost impossible", "very likely", "already decided"], "Quase impossível.", "Almost impossible."],
          ["The text implies that big clubs usually win because they ___.", ["have more money", "have older players", "play at home more"], "Têm mais dinheiro.", "Have more money."],
          ["Buying Mahrez 'for a small fee' shows that Leicester ___.", ["recruited cleverly", "had no scouts", "spent a fortune"], "Contratou com inteligência.", "Recruited cleverly."],
          ["The main message of the last paragraph is that ___.", ["money is not everything in football", "small clubs always win", "Leicester will win again"], "Dinheiro não é tudo no futebol.", "Money is not everything."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The greatest upset in modern sport?</h2>
<p>Modern elite football is, to a large extent, a contest of budgets. In the two decades before 2016, the English Premier League title had been shared almost exclusively among a handful of wealthy clubs, whose revenues dwarfed those of their rivals. Leicester City were not among them. Promoted in 2014, they had spent much of the following season rooted to the bottom of the table and survived only thanks to a remarkable late surge of seven wins in their final nine matches. When bookmakers priced them at 5,000 to 1 to win the 2015-16 title, few thought the odds unduly generous.</p>
<p>Claudio Ranieri's appointment as manager in the summer of 2015 was greeted with scepticism. Rather than overhauling the squad, however, the Italian preserved the core of the team and refined its strengths. Leicester played a compact, disciplined style, conceding possession willingly and then striking at speed on the counter-attack. The approach depended on extraordinary work rate, particularly from N'Golo Kanté, a largely unknown midfielder recruited from France, whose ability to recover the ball seemed almost limitless.</p>
<p>Individual stories gave the season its fairy-tale quality. Jamie Vardy, who had been playing semi-professional football only a few years earlier, broke the Premier League record by scoring in 11 consecutive matches. Riyad Mahrez, an inexpensive signing from French football, was voted player of the year by his peers. Far from fading after a bright start, as many expected, Leicester grew stronger as the season wore on.</p>
<p>The title was sealed on 2 May 2016, when Tottenham, their only remaining challengers, let slip a two-goal lead to draw 2-2 at Chelsea. Leicester finished ten points clear, champions of England for the first time in the club's 132-year history. The achievement is often cited as evidence that intelligent recruitment, tactical clarity and collective commitment can occasionally overcome even vast financial disadvantages — although the fact that it remains so exceptional also says something about how rarely that happens.</p>`,
      vocab: [["elite", "de elite"], ["to a large extent", "em grande medida"], ["budget", "orçamento"], ["revenue", "receita"], ["to dwarf", "fazer parecer minúsculo"], ["promoted", "promovido, que subiu de divisão"], ["rooted to", "preso a"], ["unduly", "excessivamente"], ["scepticism", "ceticismo"], ["to overhaul", "reformular completamente"], ["squad", "elenco"], ["to refine", "aperfeiçoar"], ["compact", "compacto"], ["to concede", "ceder"], ["work rate", "intensidade, entrega"], ["fairy-tale", "de conto de fadas"], ["peers", "pares, colegas"], ["to fade", "perder força"], ["to wear on", "avançar (o tempo)"], ["to seal", "selar, garantir"], ["to let slip", "deixar escapar"], ["clear", "à frente"], ["commitment", "comprometimento"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Analise, como num artigo para uma revista esportiva, por que o título do Leicester é considerado uma das maiores zebras da história.</li><li>Compare com uma história de superação no esporte brasileiro (de um clube, seleção ou atleta).</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Analyse, as in an article for a sports magazine, why Leicester's title is considered one of the greatest upsets in history.</li><li>Compare it with an underdog story from Brazilian sport (a club, a national team or an athlete).</li></ol>` },
      ex: [
        [
          ["The author describes modern elite football as ___.", ["largely a contest of budgets", "purely about talent", "unpredictable"], "Em grande parte uma disputa de orçamentos.", "Largely a contest of budgets."],
          ["Ranieri's appointment was greeted with ___.", ["scepticism", "celebration", "indifference"], "Ceticismo.", "Scepticism."],
          ["Leicester's style involved ___.", ["conceding possession and counter-attacking", "keeping the ball at all times", "long-range shooting"], "Ceder a posse e contra-atacar.", "Conceding possession and counter-attacking."],
          ["Many expected Leicester to ___ after a bright start.", ["fade", "improve", "buy players"], "Perder força.", "Fade."],
          ["The final sentence suggests that Leicester's success ___.", ["is exceptional and rarely repeated", "will become common", "was due to luck alone"], "É excepcional e raramente se repete.", "Is exceptional and rarely repeated."]
        ],
        { lines: [
            "Modern football is, to a large [[1]], a contest of budgets.",
            "Leicester survived only thanks [[2]] a late surge.",
            "Few thought the odds unduly [[3]].",
            "Rather [[4]] overhauling the squad, Ranieri preserved its core.",
            "Leicester grew stronger as the season wore [[5]].",
            "Far [[6]] fading, Leicester improved.",
            "Tottenham let [[7]] a two-goal lead.",
            "Leicester finished ten points [[8]]."
          ],
          answers: { 1: "extent", 2: "to", 3: "generous", 4: "than", 5: "on", 6: "from", 7: "slip", 8: "clear" },
          why: {
            1: ["To a large extent.", "To a large extent."],
            2: ["Thanks to.", "Thanks to."],
            3: ["Generous — generosas.", "Generous."],
            4: ["Rather than.", "Rather than."],
            5: ["Wear on.", "Wear on."],
            6: ["Far from + -ing.", "Far from + -ing."],
            7: ["Let slip.", "Let slip."],
            8: ["Points clear — pontos à frente.", "Points clear."]
          } },
        { lines: [
            "Big clubs have enormous [[1]].",
            "Fans reacted with [[2]].",
            "Leicester played a very [[3]] style.",
            "Kanté's energy seemed [[4]].",
            "Mahrez was an [[5]] signing.",
            "The team showed great collective [[6]]."
          ],
          hint: { 1: "REVENUE", 2: "SCEPTICAL", 3: "DISCIPLINE", 4: "LIMIT", 5: "EXPENSIVE", 6: "COMMIT" },
          answers: { 1: "revenues", 2: "scepticism", 3: "disciplined", 4: "limitless", 5: "inexpensive", 6: "commitment" },
          why: {
            1: ["Plural — revenues.", "Plural — revenues."],
            2: ["Substantivo — scepticism.", "Noun — scepticism."],
            3: ["Adjetivo -ed — disciplined.", "-ed adjective — disciplined."],
            4: ["-less — limitless.", "Limitless."],
            5: ["In- + expensive.", "Inexpensive."],
            6: ["Substantivo — commitment.", "Noun — commitment."]
          } },
        { lines: [
            ["Leicester survived only because of a late surge.", "THANKS", "Leicester survived only [[1]] late surge."],
            ["Ranieri did not overhaul the squad; he preserved its core.", "RATHER", "[[2]] the squad, Ranieri preserved its core."],
            ["Leicester did not fade; in fact, they grew stronger.", "FAR", "[[3]], Leicester grew stronger."],
            ["Tottenham lost a two-goal lead.", "SLIP", "Tottenham [[4]] lead."],
            ["Leicester finished ten points ahead of everyone else.", "CLEAR", "Leicester finished [[5]]."]
          ],
          answers: {
            1: ["thanks to a"],
            2: ["Rather than overhauling"],
            3: ["Far from fading"],
            4: ["let slip a two-goal"],
            5: ["ten points clear"]
          },
          why: {
            1: ["Thanks to.", "Thanks to."],
            2: ["Rather than + -ing.", "Rather than + -ing."],
            3: ["Far from + -ing.", "Far from + -ing."],
            4: ["Let slip.", "Let slip."],
            5: ["Points clear.", "Points clear."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Defying the economics of football</h2>
<p>If elite football has a governing law, it is that money tends to translate into trophies. In the two decades preceding 2016, the Premier League title had been monopolised by a small cartel of clubs whose commercial and broadcasting revenues placed them in a different financial universe from the rest. Leicester City, by contrast, had been languishing in the second tier as recently as 2014 and spent much of their first season back in the top flight anchored to the foot of the table, escaping relegation only through an implausible late sequence of seven victories in nine matches. The 5,000-to-1 odds that bookmakers offered against their winning the title the following season were less an insult than a sober assessment.</p>
<p>The appointment of Claudio Ranieri, a widely respected coach without a major league title to his name, did little to alter that assessment. Yet his restraint proved decisive. Rather than dismantling a squad that had just survived, he retained its spine and sharpened its identity: a compact, rigorously organised side that ceded possession without anxiety and punished opponents with rapid transitions. Its engine was N'Golo Kanté, an unheralded recruit from France whose capacity to regain the ball made the system viable, while Jamie Vardy's pace in behind defences and Riyad Mahrez's invention on the flank converted that defensive solidity into goals.</p>
<p>The season acquired an almost mythic quality. Vardy, who had been playing in the semi-professional leagues only a few years earlier, scored in a record 11 consecutive Premier League matches; Mahrez, acquired for a modest fee, was voted the division's outstanding player by his peers. Each week brought predictions of an imminent collapse, and each week those predictions were confounded. The title was confirmed on 2 May 2016, when Tottenham, the last remaining challengers, surrendered a two-goal advantage at Chelsea; Leicester ultimately finished ten points clear.</p>
<p>It is tempting to draw sweeping lessons from the episode — that culture beats capital, or that shrewd recruitment can neutralise financial disparity. A more measured reading would acknowledge that Leicester's triumph depended on a rare convergence of factors, including the simultaneous underperformance of several wealthier rivals. Its enduring significance lies precisely in its rarity: it demonstrated that the structural advantages of wealth, however formidable, are not absolute, while its very singularity underlines how seldom they are overcome.</p>`,
      vocab: [["governing law", "lei que rege"], ["to translate into", "converter-se em"], ["to monopolise", "monopolizar"], ["cartel", "cartel, grupo fechado"], ["broadcasting", "direitos de transmissão"], ["to languish", "definhar, estagnar"], ["second tier", "segunda divisão"], ["top flight", "primeira divisão"], ["anchored to", "preso a"], ["implausible", "improvável"], ["sober", "sóbrio, realista"], ["restraint", "comedimento"], ["to dismantle", "desmontar"], ["spine", "espinha dorsal"], ["transition", "transição"], ["unheralded", "desconhecido, sem alarde"], ["flank", "lado do campo"], ["mythic", "mítico"], ["imminent", "iminente"], ["to confound", "contrariar"], ["to surrender", "entregar, ceder"], ["sweeping", "abrangente, generalizante"], ["shrewd", "astuto"], ["disparity", "disparidade"], ["convergence", "convergência"], ["singularity", "singularidade"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o título do Leicester prova que organização e cultura podem vencer o dinheiro, ou foi apenas uma exceção que confirma a regra?</p><p>Apresente os dois lados, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: does Leicester's title prove that organisation and culture can beat money, or was it merely the exception that proves the rule?</p><p>Present both sides, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether Leicester's title shows that culture can beat money",
      ex: [
        [
          ["The author suggests that the 'governing law' of elite football is that ___.", ["money tends to bring trophies", "talent always wins", "home teams win"], "Dinheiro tende a trazer títulos.", "Money tends to bring trophies."],
          ["The 5,000-to-1 odds are described as ___.", ["a sober assessment", "an insult", "a mistake"], "Uma avaliação realista.", "A sober assessment."],
          ["Ranieri's key quality, according to the author, was ___.", ["restraint", "aggression", "spending"], "Comedimento.", "Restraint."],
          ["Kanté is described as the team's ___.", ["engine", "captain", "goalkeeper"], "Motor.", "Engine."],
          ["A 'more measured reading' notes that Leicester also benefited from ___.", ["rivals underperforming", "rule changes", "a weaker league"], "Rivais abaixo do esperado.", "Rivals underperforming."],
          ["The author concludes that Leicester's significance lies in ___.", ["its rarity", "its tactics alone", "its stadium"], "Sua raridade.", "Its rarity."]
        ],
        { lines: [
            "Money tends to translate [[1]] trophies.",
            "Leicester were in a different financial universe [[2]] the elite.",
            "They escaped relegation only [[3]] an implausible late run.",
            "The odds were less an insult [[4]] a sober assessment.",
            "Ranieri had no major league title to his [[5]].",
            "Each week, predictions of collapse were [[6]].",
            "It is tempting to draw sweeping lessons [[7]] the episode.",
            "Wealth's advantages, however formidable, are not [[8]]."
          ],
          answers: { 1: "into", 2: "from", 3: "through", 4: "than", 5: "name", 6: "confounded", 7: "from", 8: "absolute" },
          why: {
            1: ["Translate into.", "Translate into."],
            2: ["Different from.", "Different from."],
            3: ["Through — por meio de.", "Through."],
            4: ["Less X than Y.", "Less X than Y."],
            5: ["To his name.", "To his name."],
            6: ["Confounded — contrariadas.", "Confounded."],
            7: ["Draw lessons from.", "Draw lessons from."],
            8: ["Absolute.", "Absolute."]
          } },
        { lines: [
            "A few clubs [[1]] the title for years.",
            "Their survival seemed almost [[2]].",
            "Ranieri showed great [[3]].",
            "Kanté was a largely [[4]] recruit.",
            "Leicester's success had an almost [[5]] quality.",
            "The financial [[6]] between clubs is huge."
          ],
          hint: { 1: "MONOPOLY", 2: "PLAUSIBLE", 3: "RESTRAIN", 4: "HERALD", 5: "MYTH", 6: "DISPARATE" },
          answers: { 1: "monopolised", 2: "implausible", 3: "restraint", 4: "unheralded", 5: "mythic", 6: "disparity" },
          why: {
            1: ["Verbo no passado — monopolised.", "Past verb — monopolised."],
            2: ["Im- + plausible.", "Implausible."],
            3: ["Substantivo — restraint.", "Noun — restraint."],
            4: ["Un- + heralded.", "Unheralded."],
            5: ["Adjetivo — mythic.", "Adjective — mythic."],
            6: ["Substantivo — disparity.", "Noun — disparity."]
          } },
        { lines: [
            ["Money usually becomes trophies in elite football.", "TRANSLATE", "In elite football, money tends [[1]] trophies."],
            ["Ranieri had never won a major league title.", "NAME", "Ranieri had no major league title [[2]]."],
            ["Every week, the predictions of collapse proved wrong.", "CONFOUNDED", "Every week, the predictions [[3]]."],
            ["It is tempting to reach broad conclusions from the episode.", "SWEEPING", "It is tempting to [[4]] from the episode."],
            ["Although wealth's advantages are formidable, they are not absolute.", "HOWEVER", "Wealth's advantages, [[5]], are not absolute."]
          ],
          answers: {
            1: ["to translate into"],
            2: ["to his name"],
            3: ["of collapse were confounded"],
            4: ["draw sweeping lessons", "draw sweeping conclusions"],
            5: ["however formidable they are", "however formidable they may be"]
          },
          why: {
            1: ["Tend to translate into.", "Tend to translate into."],
            2: ["To his name.", "To his name."],
            3: ["Passiva — were confounded.", "Passive — were confounded."],
            4: ["Draw sweeping lessons.", "Draw sweeping lessons."],
            5: ["However + adjetivo.", "However + adjective."]
          } }
      ]
    }
  }
};
