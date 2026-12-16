export default {
  set: "tulip-mania", area: "financas", icon: "🌷", order: 371, year: 1636,
  title: "The Winter of the Tulips",
  sub: { pt: "A tulipomania holandesa (1636–1637): mito e realidade de uma bolha", en: "The Dutch tulip mania (1636–1637): myth and reality of a bubble" },
  sum: { pt: "No inverno de 1636–1637, contratos de bulbos de tulipa mudavam de mãos várias vezes por dia em tavernas holandesas, a preços altíssimos — até que, em fevereiro de 1637, os compradores sumiram. O episódio virou o exemplo clássico de bolha especulativa, mas pesquisas recentes mostram que a história famosa é, em boa parte, exagerada.", en: "In the winter of 1636–1637, contracts for tulip bulbs changed hands several times a day in Dutch taverns, at extraordinary prices — until, in February 1637, the buyers disappeared. The episode became the classic example of a speculative bubble, but recent research shows that the famous story is largely exaggerated." },
  tags: ["finance", "finanças", "economics", "economia", "bubble", "bolha", "speculation", "especulação", "tulip mania", "tulipomania", "futures", "contrato futuro", "Dutch Golden Age", "Século de Ouro holandês"],
  pro: "financial analyst",
  about: "about the Dutch tulip mania and speculative bubbles",
  vocabCheck: "Check my finance and economics vocabulary: tell me if any term would sound wrong or unusual to an English-speaking financial analyst, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a financial publication would phrase them.",
  sources: [
    ["Goldgar, A. — Tulipmania: An Overblown Crisis? (History Today)", "https://www.historytoday.com/miscellanies/tulipmania-overblown-crisis"],
    ["There Never Was a Real Tulip Fever (Smithsonian Magazine)", "https://www.smithsonianmag.com/history/there-never-was-a-real-tulip-fever-180964915/"],
    ["The Real Story Behind the 17th-Century 'Tulip Mania' Financial Crash (HISTORY)", "https://www.history.com/news/tulip-mania-financial-crash-holland"],
    ["Tulip Mania — with the 1637 dialogue of Waermondt and Gaergoedt (Encyclopaedia Romana, University of Chicago)", "https://penelope.uchicago.edu/encyclopaedia_Romana/aconite/tulipomania.html"],
  ],
  levels: {
    A2: {
      text: `
<h2>Expensive flowers</h2>
<p>In the 1600s, the Netherlands was one of the richest countries in Europe. Merchants made a lot of money with trade, and rich people loved beautiful things. One of the most fashionable things was the tulip, a flower from Turkey and Central Asia. Tulips with unusual colors, like red and white stripes, were very rare and very expensive.</p>
<p>In the winter of 1636–1637, many people started to buy and sell tulips. But in winter the bulbs were under the ground, so people didn't buy real flowers. They bought papers — contracts — that promised a bulb in the summer. They met in taverns and sold the same contract again and again, each time for a higher price.</p>
<p>Then, in February 1637, it stopped. At a sale in the city of Haarlem, nobody wanted to buy. Suddenly, everybody wanted to sell, and the prices fell very fast.</p>
<p>For a long time, people told a dramatic story: thousands of families lost everything. But a historian, Anne Goldgar, studied the old documents and found a different story. Only a small group of rich traders was involved, and the Dutch economy was fine. Still, the tulips are a famous lesson about "bubbles": prices that grow because people believe they will keep growing.</p>`,
      vocab: [["rich", "rico"], ["merchant", "comerciante"], ["trade", "comércio"], ["fashionable", "na moda"], ["rare", "raro"], ["expensive", "caro"], ["bulb", "bulbo"], ["under the ground", "debaixo da terra"], ["contract", "contrato"], ["to promise", "prometer"], ["tavern", "taverna"], ["price", "preço"], ["to fall", "cair"], ["historian", "historiador"], ["bubble", "bolha"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que as pessoas compravam no inverno de 1636–1637? O que aconteceu em fevereiro de 1637? Você conhece outro exemplo de algo que ficou caro demais porque todo mundo queria comprar?</p><p>Use o passado simples.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what did people buy in the winter of 1636–1637? What happened in February 1637? Do you know another example of something that became too expensive because everybody wanted to buy it?</p><p>Use the past simple.</p>` },
      ex: [
        [
          ["Tulips with red and white stripes were ___.", ["rare and expensive", "cheap and common", "illegal"], "Raras e caras.", "Rare and expensive."],
          ["In winter, people bought ___.", ["contracts for bulbs", "real flowers", "houses"], "Contratos de bulbos.", "Contracts for bulbs."],
          ["People met to buy and sell in ___.", ["taverns", "churches", "schools"], "Tavernas.", "Taverns."],
          ["In February 1637, at a sale in Haarlem, ___.", ["nobody wanted to buy", "prices doubled", "the government bought everything"], "Ninguém quis comprar.", "Nobody wanted to buy."],
          ["Anne Goldgar found that ___.", ["only a small group of traders was involved", "thousands of families lost everything", "tulips were free"], "Só um pequeno grupo estava envolvido.", "Only a small group was involved."]
        ],
        [
          ["Something that costs a lot of money is ___.", ["expensive", "rare", "rich"], "Expensive — caro.", "Expensive."],
          ["A person who buys and sells goods is a ___.", ["merchant", "historian", "flower"], "Merchant — comerciante.", "Merchant."],
          ["Something that is not common is ___.", ["rare", "fashionable", "cheap"], "Rare — raro.", "Rare."],
          ["A person who studies the past is a ___.", ["historian", "merchant", "trader"], "Historian — historiador.", "Historian."],
          ["When prices go down, they ___.", ["fall", "grow", "promise"], "Fall — cair.", "Fall."]
        ],
        { lines: [
            "In the 1600s, tulips were very [[1]] in the Netherlands.",
            "In winter, people bought [[2]] that promised a bulb in summer.",
            "They sold them again and again for higher [[3]].",
            "In February 1637, nobody wanted to [[4]], and prices [[5]] very fast. Today, the story is a lesson about [[6]]."
          ],
          bank: ["fashionable", "contracts", "prices", "buy", "fell", "bubbles", "boring", "flowers", "grew"],
          answers: { 1: "fashionable", 2: "contracts", 3: "prices", 4: "buy", 5: "fell", 6: "bubbles" },
          why: {
            1: ["Fashionable — na moda.", "Fashionable."],
            2: ["Contracts — contratos.", "Contracts."],
            3: ["Higher prices — preços mais altos.", "Higher prices."],
            4: ["Nobody wanted to buy.", "Nobody wanted to buy."],
            5: ["Fall → fell (passado irregular).", "Fall → fell (irregular past)."],
            6: ["Bubbles — bolhas.", "Bubbles."]
          } },
        { id: "comparatives", title: "Higher and Higher: Comparatives",
          ipt: "Escolha a forma correta do comparativo. Adjetivos curtos: -er (higher). Adjetivos longos: more (more expensive). Irregulares: good → better, bad → worse.",
          ien: "Choose the correct comparative form. Short adjectives: -er (higher). Long adjectives: more (more expensive). Irregular: good → better, bad → worse.",
          lines: [
            "Each time, the contract was sold for a [[1]] price.",
            "Striped tulips were [[2]] than normal tulips.",
            "In February, the situation got [[3]] for the traders.",
            "The real story is [[4]] than the famous version.",
            "Rare bulbs were [[5]] to find than common ones."
          ],
          opts: { 1: ["higher", "more high", "highest"], 2: ["more expensive", "expensiver", "most expensive"], 3: ["worse", "badder", "more bad"], 4: ["less dramatic", "less dramaticer", "fewer dramatic"], 5: ["harder", "more hard", "hardest"] },
          answers: { 1: "higher", 2: "more expensive", 3: "worse", 4: "less dramatic", 5: "harder" },
          why: {
            1: ["Curto: high → higher.", "Short: high → higher."],
            2: ["Longo: more expensive.", "Long: more expensive."],
            3: ["Irregular: bad → worse.", "Irregular: bad → worse."],
            4: ["Less + adjetivo — menos dramático.", "Less + adjective."],
            5: ["Curto: hard → harder.", "Short: hard → harder."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Tulip mania: the first famous bubble?</h2>
<p>In the early seventeenth century, the Dutch Republic was enjoying a golden age. Trade with Asia and the rest of Europe had made its merchants wealthy, and they spent their money on paintings, fine houses and gardens. The tulip, introduced from the Ottoman Empire in the previous century, became a symbol of taste and status. The most valued varieties had flamed or striped petals — an effect that, we now know, was caused by a virus. Because these bulbs were rare and unpredictable, their prices could be very high.</p>
<p>Normally, bulbs were bought and sold in summer, when they could be dug up and inspected. But in the winter of 1636–1637, a new kind of trade appeared. Dealers signed contracts promising to buy bulbs that were still in the ground, to be delivered in June. These contracts were then resold, often in taverns that served as informal trading clubs, sometimes several times in one day. The Dutch later called this activity <i>windhandel</i>, "wind trade", because nothing physical changed hands.</p>
<p>Prices rose quickly through December and January. Then, in early February 1637, a sale in Haarlem failed to attract buyers. Within days, the market froze. Many buyers refused to honor their contracts, and the authorities eventually encouraged the parties to settle their disputes privately, often for a small fraction of the agreed price.</p>
<p>The popular version of the story — fortunes lost, people ruined, an entire economy damaged — owes much to a book published in 1841 by the Scottish journalist Charles Mackay. Historian Anne Goldgar, after studying archives in Haarlem and other cities, concluded that the trade involved a relatively small group of wealthy people and had little effect on the wider economy. Even so, the episode remains a useful example of how prices can disconnect from real value when people buy mainly because they expect to sell to someone else at a higher price.</p>`,
      vocab: [["golden age", "era de ouro"], ["wealthy", "rico, abastado"], ["status", "status, prestígio"], ["variety", "variedade"], ["petal", "pétala"], ["unpredictable", "imprevisível"], ["to dig up", "desenterrar"], ["to inspect", "inspecionar"], ["dealer", "negociante"], ["to deliver", "entregar"], ["to resell", "revender"], ["to freeze", "congelar, paralisar"], ["to honor a contract", "cumprir um contrato"], ["to settle a dispute", "resolver uma disputa"], ["fraction", "fração"], ["archive", "arquivo histórico"], ["to disconnect from", "desvincular-se de"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique o que foi a <i>windhandel</i> e por que os preços caíram tão rápido. Depois compare com um exemplo moderno de bolha ou de ativo muito especulado (ações, imóveis, criptomoedas, colecionáveis). Quais são as semelhanças?</p><p>Dica: use conectores como <i>because, however, in the same way, unlike</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain what <i>windhandel</i> was and why prices fell so quickly. Then compare it with a modern example of a bubble or a highly speculative asset (stocks, real estate, cryptocurrencies, collectibles). What are the similarities?</p><p>Tip: use linking words such as <i>because, however, in the same way, unlike</i>.</p>` },
      ex: [
        [
          ["The flamed and striped petals were caused by ___.", ["a virus", "special paint", "cold weather"], "Um vírus.", "A virus."],
          ["Normally, bulbs were traded in ___.", ["summer", "winter", "spring only"], "No verão.", "In summer."],
          ["\"Wind trade\" got its name because ___.", ["nothing physical changed hands", "it happened on windy days", "ships carried the bulbs"], "Nada físico mudava de mãos.", "Nothing physical changed hands."],
          ["After the crash, many disputes were settled ___.", ["privately, for a small fraction of the price", "in the Supreme Court", "with full payment"], "Em particular, por uma pequena fração.", "Privately, for a small fraction."],
          ["The dramatic popular version comes largely from ___.", ["a book by Charles Mackay (1841)", "Dutch newspapers of 1637", "Anne Goldgar"], "Do livro de Charles Mackay (1841).", "Charles Mackay's 1841 book."]
        ],
        { title: "Finance Vocabulary in Context",
          lines: [
            "Trade had made Dutch merchants [[1]].",
            "Bulbs were usually dug up and [[2]] before a sale.",
            "Dealers signed contracts for bulbs to be [[3]] in June.",
            "Contracts were [[4]] several times a day.",
            "Many buyers refused to [[5]] their contracts.",
            "Disputes were settled for a small [[6]] of the price."
          ],
          bank: ["wealthy", "inspected", "delivered", "resold", "honor", "fraction", "painted", "stolen", "forget"],
          answers: { 1: "wealthy", 2: "inspected", 3: "delivered", 4: "resold", 5: "honor", 6: "fraction" },
          why: {
            1: ["Wealthy — ricos.", "Wealthy."],
            2: ["Inspected — inspecionados.", "Inspected."],
            3: ["To be delivered — para serem entregues.", "To be delivered."],
            4: ["Resold — revendidos.", "Resold."],
            5: ["Honor a contract — cumprir um contrato.", "Honor a contract."],
            6: ["A fraction of the price — uma fração do preço.", "A fraction of the price."]
          } },
        { lines: [
            "Rare bulbs were [[1]].",
            "Prices rose very [[2]].",
            "The trade was [[3]] — there was no official market.",
            "Many buyers [[4]] to pay.",
            "Mackay's story is [[5]] exaggerated.",
            "Prices lost their [[6]] with real value."
          ],
          hint: { 1: "PREDICT", 2: "RAPID", 3: "FORMAL", 4: "REFUSAL", 5: "LARGE", 6: "CONNECT" },
          answers: { 1: "unpredictable", 2: "rapidly", 3: "informal", 4: "refused", 5: "largely", 6: "connection" },
          why: {
            1: ["Un- + predict + -able — unpredictable.", "Un- + predict + -able — unpredictable."],
            2: ["Advérbio de rapid — rapidly.", "Adverb from rapid — rapidly."],
            3: ["In- + formal — informal.", "In- + formal — informal."],
            4: ["Verbo de refusal, no passado — refused.", "Verb from refusal, past — refused."],
            5: ["Advérbio de large — largely (em grande parte).", "Adverb from large — largely."],
            6: ["Substantivo de connect — connection.", "Noun from connect — connection."]
          } },
        [
          ["Prices could be very high mainly because the best bulbs were ___.", ["rare and unpredictable", "easy to grow", "imported by the government"], "Raros e imprevisíveis.", "Rare and unpredictable."],
          ["Winter trading was risky because buyers ___.", ["could not see the bulbs they were buying", "paid in gold", "had to travel to Turkey"], "Não podiam ver os bulbos.", "They could not see the bulbs."],
          ["Goldgar's research suggests that the crash ___.", ["mostly affected a small wealthy group", "destroyed the Dutch economy", "never happened"], "Afetou sobretudo um pequeno grupo rico.", "It mostly affected a small wealthy group."],
          ["According to the last sentence, a bubble forms when people buy mainly ___.", ["to sell later to someone else at a higher price", "because they need the product", "to help the economy"], "Para revender mais caro depois.", "To resell at a higher price."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Tulip mania: anatomy of a legend</h2>
<p>Few episodes in financial history are invoked as often as the Dutch tulip mania. Whenever an asset appears to soar beyond any reasonable valuation — technology shares in the late 1990s, houses in the 2000s, digital tokens more recently — commentators reach for the image of seventeenth-century burghers paying fortunes for flower bulbs. The reality, as recent scholarship has shown, was both less catastrophic and more interesting.</p>
<p>The setting was the Dutch Republic at the height of its commercial power. Tulips, brought to Western Europe from the Ottoman world in the sixteenth century, had become luxury goods, prized above all in "broken" varieties whose petals displayed flame-like streaks. Only in the twentieth century did botanists discover that this pattern was caused by a virus, which also weakened the plant and made such bulbs scarce and difficult to propagate. Scarcity, novelty and social prestige combined to push prices up.</p>
<p>What turned a luxury market into a speculative one was a change in the way bulbs were traded. Because bulbs could only be lifted in summer, trading during the winter of 1636–1637 took the form of contracts for future delivery. These were bought and resold in tavern "colleges" with their own rituals and fees, and some changed hands repeatedly before any bulb could be delivered. The arrangement resembled a futures market without a clearing house: no one guaranteed that the final buyer would actually pay. When a sale in Haarlem in early February 1637 failed to find bidders, confidence evaporated almost overnight. Buyers repudiated their contracts, and after months of wrangling, many disputes were resolved for a modest percentage of the agreed sums.</p>
<p>The legend of mass ruin largely derives from Charles Mackay's <i>Extraordinary Popular Delusions and the Madness of Crowds</i> (1841), which drew heavily on moralizing pamphlets produced after the crash. Working through notarial records, historian Anne Goldgar found little evidence of widespread bankruptcy; most participants were merchants and artisans of some means, and the Dutch economy continued to flourish. What the crisis did shake, she argues, was trust — in the value of goods and in the word of trading partners. That, rather than a parable of collective madness, may be its most relevant lesson for modern markets.</p>`,
      vocab: [["to invoke", "invocar, citar"], ["to soar", "disparar"], ["valuation", "avaliação, valor atribuído"], ["burgher", "burguês, cidadão"], ["scholarship", "pesquisa acadêmica"], ["prized", "valorizado"], ["streak", "listra, faixa"], ["scarce", "escasso"], ["to propagate", "propagar, multiplicar (plantas)"], ["to lift (bulbs)", "arrancar (bulbos)"], ["futures market", "mercado futuro"], ["clearing house", "câmara de compensação"], ["bidder", "licitante, comprador"], ["to evaporate", "evaporar, sumir"], ["to repudiate", "repudiar, rejeitar"], ["wrangling", "discussão, disputa prolongada"], ["pamphlet", "panfleto"], ["notarial records", "registros de cartório"], ["of some means", "com algum dinheiro"], ["parable", "parábola"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique como funcionava o comércio de contratos de tulipas e por que ele desmoronou tão rápido.</li><li>Goldgar diz que a principal lição é sobre confiança, não loucura coletiva. Você concorda? Relacione com um exemplo moderno.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain how the trade in tulip contracts worked and why it collapsed so quickly.</li><li>Goldgar says the main lesson is about trust, not collective madness. Do you agree? Relate it to a modern example.</li></ol>` },
      ex: [
        [
          ["According to the author, the reality of tulip mania was ___.", ["less catastrophic and more interesting than the legend", "worse than the legend", "identical to Mackay's account"], "Menos catastrófica e mais interessante.", "Less catastrophic and more interesting."],
          ["The virus that caused striped petals also ___.", ["made the bulbs scarce and hard to propagate", "made tulips grow faster", "killed all tulips in 1637"], "Tornava os bulbos escassos.", "Made the bulbs scarce."],
          ["The winter market resembled a futures market without ___.", ["a clearing house guaranteeing payment", "any contracts", "buyers"], "Uma câmara de compensação.", "A clearing house."],
          ["Mackay's account relied heavily on ___.", ["moralizing pamphlets", "notarial records", "interviews with traders"], "Panfletos moralizantes.", "Moralizing pamphlets."],
          ["According to Goldgar, the crisis mainly shook ___.", ["trust", "the Dutch economy", "the price of bread"], "A confiança.", "Trust."]
        ],
        { lines: [
            "Commentators reach [[1]] the image of burghers paying fortunes for bulbs.",
            "Tulips had become luxury goods, prized above [[2]] in \"broken\" varieties.",
            "[[3]] in the twentieth century did botanists discover the cause.",
            "Scarcity, novelty and prestige combined to push prices [[4]].",
            "Some contracts changed hands repeatedly before [[5]] bulb could be delivered.",
            "Confidence evaporated almost [[6]].",
            "The legend largely derives [[7]] Mackay's book.",
            "That, rather [[8]] a parable of madness, may be its most relevant lesson."
          ],
          answers: { 1: "for", 2: "all", 3: "Only", 4: "up", 5: "any", 6: "overnight", 7: "from", 8: "than" },
          why: {
            1: ["Reach for — recorrer a.", "Reach for."],
            2: ["Above all — acima de tudo.", "Above all."],
            3: ["Only in... did — inversão após Only.", "Only in... did — inversion."],
            4: ["Push prices up.", "Push prices up."],
            5: ["Before any — antes que qualquer.", "Before any."],
            6: ["Overnight — da noite para o dia.", "Overnight."],
            7: ["Derive from.", "Derive from."],
            8: ["Rather than.", "Rather than."]
          } },
        { lines: [
            "Asset prices sometimes soar beyond any reasonable [[1]].",
            "\"Broken\" tulips were [[2]] scarce.",
            "Botanists later explained the [[3]] of the bulbs.",
            "Bulbs were difficult to [[4]].",
            "Many disputes were resolved after months of [[5]].",
            "There was little evidence of [[6]] bankruptcy."
          ],
          hint: { 1: "VALUE", 2: "NOTORIOUS", 3: "SCARCE", 4: "PROPAGATION", 5: "WRANGLE", 6: "SPREAD" },
          answers: { 1: "valuation", 2: "notoriously", 3: "scarcity", 4: "propagate", 5: "wrangling", 6: "widespread" },
          why: {
            1: ["Substantivo de value — valuation.", "Noun from value — valuation."],
            2: ["Advérbio de notorious — notoriously.", "Adverb from notorious — notoriously."],
            3: ["Substantivo de scarce — scarcity.", "Noun from scarce — scarcity."],
            4: ["Verbo de propagation — propagate.", "Verb from propagation — propagate."],
            5: ["Substantivo -ing: wrangling.", "-ing noun: wrangling."],
            6: ["Wide + spread — widespread.", "Wide + spread — widespread."]
          } },
        { lines: [
            ["Botanists discovered the cause only in the twentieth century.", "DID", "Only in the twentieth century [[1]] the cause."],
            ["Confidence disappeared almost immediately.", "OVERNIGHT", "Confidence evaporated [[2]]."],
            ["Buyers refused to honor their contracts.", "REPUDIATED", "Buyers [[3]]."],
            ["The legend comes largely from Mackay's book.", "DERIVES", "The legend [[4]] Mackay's book."],
            ["Most participants were merchants who had some money.", "MEANS", "Most participants were merchants [[5]]."]
          ],
          answers: {
            1: ["did botanists discover"],
            2: ["almost overnight"],
            3: ["repudiated their contracts"],
            4: ["largely derives from"],
            5: ["of some means"]
          },
          why: {
            1: ["Inversão: Only... did + sujeito + verbo.", "Inversion: Only... did + subject + verb."],
            2: ["Almost overnight.", "Almost overnight."],
            3: ["Repudiate — rejeitar.", "Repudiate."],
            4: ["Derive from.", "Derive from."],
            5: ["Of some means — com algum dinheiro.", "Of some means."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Tulipmania revisited: bubble, myth, or crisis of trust?</h2>
<p>The Dutch tulip mania of 1636–1637 occupies a peculiar place in economic thought: it is at once the most cited example of speculative excess and one of the least understood. In the conventional narrative, an entire nation succumbed to collective delirium, mortgaging houses for single bulbs, until a sudden collapse ruined thousands and plunged the economy into depression. Almost every element of that story has been challenged by archival research, yet it endures because it offers something commentators need: a vivid, apparently timeless parable of greed and folly.</p>
<p>The underlying facts are more mundane and, for that reason, more instructive. In the prosperous Dutch Republic, tulips had become emblems of refinement, and the most coveted were "broken" bulbs whose petals bore flame-like patterns — the symptom, as twentieth-century botany would reveal, of a mosaic virus that also made them weak and slow to multiply. Supply was therefore inelastic and quality unpredictable, conditions in which prices for prized specimens were bound to be high. The decisive innovation was not in demand but in market structure. Since bulbs could be lifted only after flowering, trading in the winter of 1636–1637 shifted to forward contracts, struck and resold in tavern-based "colleges" with their own conventions and fees. Contracts passed through several hands with no margin requirements and no central counterparty; each buyer's solvency depended on the next. When an auction in Haarlem in early February 1637 drew no bids, the chain unravelled almost at once.</p>
<p>The aftermath was characterized less by ruin than by litigation and negotiation. Buyers repudiated contracts; sellers pressed claims before notaries; and municipal authorities, unwilling to enforce agreements widely regarded as dubious, nudged the parties towards private settlements, frequently at a small fraction of the original price. Anne Goldgar's study of the notarial archives found few traces of the bankruptcies and suicides recounted by Charles Mackay in 1841 — anecdotes he had largely drawn from satirical pamphlets — and concluded that the participants were a limited circle of reasonably prosperous merchants and craftsmen whose losses did little to dent a booming economy.</p>
<p>Whether tulipmania qualifies as a "bubble" at all remains contested; some economists have argued that much of the price movement can be explained by the rational valuation of rare varieties and by the peculiar terms of the winter contracts. Goldgar's own interpretation shifts the emphasis from economics to culture: the shock lay in the discovery that value was a matter of social agreement, and that agreement could vanish. That reading may be the episode's most durable lesson. Markets rest on trust in counterparties and in shared estimates of worth, and when either is withdrawn, prices can fall faster than any fundamental can explain.</p>`,
      vocab: [["peculiar", "peculiar, singular"], ["to succumb to", "sucumbir a"], ["delirium", "delírio"], ["to mortgage", "hipotecar"], ["to plunge into", "mergulhar em"], ["mundane", "banal, prosaico"], ["coveted", "cobiçado"], ["mosaic virus", "vírus do mosaico"], ["inelastic", "inelástico"], ["specimen", "exemplar"], ["bound to", "fadado a"], ["forward contract", "contrato a termo"], ["margin requirement", "exigência de margem"], ["central counterparty", "contraparte central"], ["solvency", "solvência"], ["to unravel", "desfazer-se, desmoronar"], ["litigation", "litígio"], ["to nudge", "empurrar de leve, incentivar"], ["dubious", "duvidoso"], ["to dent", "abalar, amassar"], ["fundamental", "fundamento (econômico)"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a tulipomania deve continuar sendo ensinada como o exemplo clássico de bolha especulativa? Use os argumentos do texto (estrutura de mercado, papel de Mackay, interpretação de Goldgar) e compare com um episódio moderno.</p><p>Considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should tulip mania still be taught as the classic example of a speculative bubble? Use the arguments in the text (market structure, Mackay's role, Goldgar's interpretation) and compare it with a modern episode.</p><p>Address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether tulip mania should still be taught as the classic example of a speculative bubble",
      ex: [
        [
          ["The conventional story endures, according to the author, because ___.", ["it offers a vivid parable that commentators need", "archival research confirms it", "Dutch historians defend it"], "Oferece uma parábola vívida.", "It offers a vivid parable."],
          ["The author calls the facts \"more instructive\" because they are ___.", ["mundane", "dramatic", "secret"], "Banais (e por isso instrutivos).", "Mundane (and so instructive)."],
          ["The decisive innovation was in ___.", ["market structure", "consumer demand", "botany"], "Na estrutura do mercado.", "In market structure."],
          ["Each buyer's solvency depended on the next because ___.", ["there were no margins and no central counterparty", "the government set prices", "bulbs were delivered daily"], "Sem margens e sem contraparte central.", "No margins, no central counterparty."],
          ["Municipal authorities ___.", ["encouraged private settlements", "enforced all contracts in full", "banned tulips"], "Incentivaram acordos privados.", "Encouraged private settlements."],
          ["Goldgar's interpretation emphasizes that ___.", ["value depends on social agreement, which can vanish", "the bubble was fully rational", "Mackay was right"], "O valor depende de acordo social.", "Value depends on social agreement."]
        ],
        { lines: [
            "It is [[1]] once the most cited example and one of the least understood.",
            "Almost every element of that story has been challenged, [[2]] it endures.",
            "The facts are more mundane and, for that [[3]], more instructive.",
            "Prices for prized specimens were [[4]] to be high.",
            "Bulbs could be lifted only [[5]] flowering.",
            "The aftermath was characterized less by ruin [[6]] by litigation.",
            "Whether tulipmania qualifies as a bubble at [[7]] remains contested.",
            "Prices can fall faster than [[8]] fundamental can explain."
          ],
          answers: { 1: "at", 2: "yet", 3: "reason", 4: "bound", 5: "after", 6: "than", 7: "all", 8: "any" },
          why: {
            1: ["At once — ao mesmo tempo.", "At once."],
            2: ["Yet — contudo.", "Yet."],
            3: ["For that reason — por isso.", "For that reason."],
            4: ["Bound to — fadado a.", "Bound to."],
            5: ["Only after.", "Only after."],
            6: ["Less X than Y.", "Less X than Y."],
            7: ["At all — de fato, sequer.", "At all."],
            8: ["Any — qualquer.", "Any."]
          } },
        { lines: [
            "Tulips had become emblems of [[1]].",
            "Supply was [[2]], so prices were high.",
            "Each buyer's [[3]] depended on the next.",
            "The aftermath involved [[4]] and negotiation.",
            "Authorities would not enforce agreements widely regarded as [[5]].",
            "Mackay's anecdotes came from [[6]] pamphlets."
          ],
          hint: { 1: "REFINE", 2: "ELASTIC", 3: "SOLVENT", 4: "LITIGATE", 5: "DOUBT", 6: "SATIRE" },
          answers: { 1: "refinement", 2: "inelastic", 3: "solvency", 4: "litigation", 5: "dubious", 6: "satirical" },
          why: {
            1: ["Substantivo de refine — refinement.", "Noun from refine — refinement."],
            2: ["In- + elastic — inelastic.", "In- + elastic — inelastic."],
            3: ["Substantivo de solvent — solvency.", "Noun from solvent — solvency."],
            4: ["Substantivo de litigate — litigation.", "Noun from litigate — litigation."],
            5: ["Adjetivo relacionado a doubt — dubious.", "Adjective related to doubt — dubious."],
            6: ["Adjetivo de satire — satirical.", "Adjective from satire — satirical."]
          } },
        { lines: [
            ["It is the most cited example and, at the same time, one of the least understood.", "ONCE", "It is [[1]] most cited example and one of the least understood."],
            ["In those conditions, high prices were inevitable.", "BOUND", "In those conditions, prices [[2]] high."],
            ["The aftermath involved more litigation than ruin.", "LESS", "The aftermath was characterized [[3]] by litigation."],
            ["The authorities encouraged the parties to settle privately.", "NUDGED", "The authorities [[4]] private settlements."],
            ["Their losses barely affected a booming economy.", "DENT", "Their losses did [[5]] a booming economy."]
          ],
          answers: {
            1: ["at once the"],
            2: ["were bound to be"],
            3: ["less by ruin than"],
            4: ["nudged the parties towards", "nudged the parties toward"],
            5: ["little to dent"]
          },
          why: {
            1: ["At once the — ao mesmo tempo o.", "At once the."],
            2: ["Be bound to be — estar fadado a ser.", "Be bound to be."],
            3: ["Less by X than by Y.", "Less by X than by Y."],
            4: ["Nudge someone towards.", "Nudge someone towards."],
            5: ["Do little to + verbo.", "Do little to + verb."]
          } }
      ]
    }
  }
};
