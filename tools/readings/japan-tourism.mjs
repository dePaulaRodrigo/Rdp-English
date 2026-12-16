export default {
  set: "japan-tourism", area: "viagem", icon: "🗻", order: 1141, year: 2024,
  title: "Japan's Tourism Boom",
  sub: { pt: "Recordes de visitantes, iene fraco e a gestão das multidões (2024–2025)", en: "Record visitors, a weak yen and managing the crowds (2024–2025)" },
  sum: { pt: "Depois da pandemia, o Japão viveu um boom turístico sem precedentes: 36,9 milhões de visitantes estrangeiros em 2024 e 42,7 milhões em 2025, muito acima do recorde anterior. O iene fraco tornou o país mais barato para estrangeiros. O sucesso trouxe também multidões em lugares como Quioto e o Monte Fuji, onde passou a ser cobrada uma taxa de escalada com limite diário de pessoas. O texto explica as causas do boom e as medidas adotadas.", en: "After the pandemic, Japan experienced an unprecedented tourism boom: 36.9 million foreign visitors in 2024 and 42.7 million in 2025, well above the previous record. The weak yen made the country cheaper for foreigners. Success also brought crowds to places such as Kyoto and Mount Fuji, where a climbing fee and a daily cap were introduced. The text explains the causes of the boom and the measures adopted." },
  tags: ["travel", "viagem", "tourism", "turismo", "Japan", "Japão", "Mount Fuji", "Monte Fuji", "Kyoto", "Quioto", "exchange rate", "câmbio", "yen", "iene", "overtourism", "sobreturismo"],
  pro: "travel professional",
  about: "about Japan's tourism boom",
  vocabCheck: "Check my travel and tourism vocabulary: tell me if any term would sound wrong or unusual to an English-speaking tourism professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a travel publication would phrase them.",
  sources: [
    ["Nippon.com — Japan sets new record with 36.9 million international visitors in 2024", "https://www.nippon.com/en/japan-data/h02262/"],
    ["Nippon.com — Japan welcomes record 42.7 million international visitors in 2025", "https://www.nippon.com/en/japan-data/h02673/"],
    ["Al Jazeera — Japan's tourist arrivals hit all-time high as weak currency draws masses (2025)", "https://www.aljazeera.com/economy/2025/1/15/japans-tourist-arrivals-hit-all-time-high-as-weak-currency-draws-masses"],
    ["Yamanashi Prefecture — New fees for the Mt. Fuji Yoshida Trail (2024)", "https://www.pref.yamanashi.jp/documents/100127/240523kisei_english.pdf"],
    ["Time Out Tokyo — Mt Fuji has increased ticket prices for the 2025 climbing season", "https://www.timeout.com/tokyo/news/mt-fuji-has-increased-ticket-prices-for-the-2025-climbing-season-031825"],
  ],
  levels: {
    A2: {
      text: `
<h2>Everyone wants to visit Japan</h2>
<p>Japan is very popular with tourists. People love its food, its temples, its modern cities and its beautiful nature. After the pandemic, the number of foreign visitors grew very fast.</p>
<p>In 2019, about 32 million foreign tourists visited Japan. That was a record. In 2024, the number was even higher: almost 37 million. And in 2025, Japan received more than 42 million visitors for the first time.</p>
<p>One important reason is money. The Japanese currency, the yen, became weak. This means that a dollar or a euro buys more yen than before, so hotels, trains and meals in Japan are cheaper for many foreigners.</p>
<p>But more tourists also bring problems. Some streets in Kyoto are very crowded. On Mount Fuji, the most famous mountain in Japan, there were too many climbers on the trails. In 2024, the local government started to charge a fee to climb the most popular trail and limited the number of climbers to 4,000 a day. In 2025, the fee went up to 4,000 yen.</p>`,
      vocab: [["popular", "popular, procurado"], ["temple", "templo"], ["nature", "natureza"], ["foreign", "estrangeiro"], ["to grow", "crescer"], ["record", "recorde"], ["even higher", "ainda maior"], ["for the first time", "pela primeira vez"], ["currency", "moeda"], ["weak", "fraco"], ["meal", "refeição"], ["cheap", "barato"], ["crowded", "lotado"], ["climber", "alpinista, escalador"], ["trail", "trilha"], ["to charge a fee", "cobrar uma taxa"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Diga por que tantos turistas vão ao Japão e qual é o problema. Diga se você gostaria de visitar o Japão e o que faria lá.</p><p>Use: <i>I would like to... / I would visit...</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Say why so many tourists go to Japan and what the problem is. Say if you would like to visit Japan and what you would do there.</p><p>Use: <i>I would like to... / I would visit...</i></p>` },
      ex: [
        [
          ["In 2019, about ___ foreign tourists visited Japan.", ["32 million", "3 million", "100 million"], "32 milhões.", "32 million."],
          ["In 2025, Japan received more than ___ visitors.", ["42 million", "20 million", "60 million"], "Mais de 42 milhões.", "More than 42 million."],
          ["A weak yen means that Japan is ___ for many foreigners.", ["cheaper", "more expensive", "closed"], "Mais barato.", "Cheaper."],
          ["Some streets in ___ are very crowded.", ["Kyoto", "Lisbon", "Venice"], "Quioto.", "Kyoto."],
          ["On the most popular Fuji trail, climbers are limited to ___ a day.", ["4,000", "400", "40,000"], "4.000.", "4,000."]
        ],
        [
          ["The money of a country is its ___.", ["currency", "trail", "temple"], "Currency — moeda.", "Currency."],
          ["The best result ever is a ___.", ["record", "meal", "fee"], "Record — recorde.", "Record."],
          ["Full of people is ___.", ["crowded", "weak", "cheap"], "Crowded — lotado.", "Crowded."],
          ["A path in the mountains is a ___.", ["trail", "street", "temple"], "Trail — trilha.", "Trail."],
          ["Breakfast, lunch and dinner are ___.", ["meals", "trails", "records"], "Meals — refeições.", "Meals."]
        ],
        { lines: [
            "People love Japan's food and [[1]].",
            "The number of foreign visitors [[2]] very fast.",
            "In 2025, Japan had more than 42 million visitors for the first [[3]].",
            "The yen became [[4]].",
            "Hotels and meals are [[5]] for many foreigners.",
            "The local government started to charge a [[6]]."
          ],
          bank: ["temples", "grew", "time", "weak", "cheaper", "fee", "fell", "strong", "beaches"],
          answers: { 1: "temples", 2: "grew", 3: "time", 4: "weak", 5: "cheaper", 6: "fee" },
          why: {
            1: ["Temples — templos.", "Temples."],
            2: ["Grew — cresceu.", "Grew."],
            3: ["For the first time.", "For the first time."],
            4: ["Weak — fraco.", "Weak."],
            5: ["Cheaper — mais barato.", "Cheaper."],
            6: ["Fee — taxa.", "Fee."]
          } },
        { id: "comparatives-numbers", title: "Comparatives: Higher, Cheaper, More Crowded",
          ipt: "Escolha a forma comparativa correta.",
          ien: "Choose the correct comparative form.",
          lines: [
            "In 2024, the number of visitors was [[1]] than in 2019.",
            "Because of the weak yen, Japan is [[2]] than before.",
            "Kyoto is [[3]] than it was ten years ago.",
            "The fee in 2025 was [[4]] than in 2024.",
            "For many tourists, Japan is [[5]] to visit now."
          ],
          opts: { 1: ["higher", "more high", "highest"], 2: ["cheaper", "more cheap", "cheapest"], 3: ["more crowded", "crowdeder", "most crowded"], 4: ["bigger", "more big", "biggest"], 5: ["easier", "more easy", "easiest"] },
          answers: { 1: "higher", 2: "cheaper", 3: "more crowded", 4: "bigger", 5: "easier" },
          why: {
            1: ["Adjetivo curto: high → higher.", "Short adjective: higher."],
            2: ["Cheap → cheaper.", "Cheap → cheaper."],
            3: ["Adjetivo longo: more crowded.", "Long adjective: more crowded."],
            4: ["Big → bigger (dobra o g).", "Big → bigger."],
            5: ["Easy → easier (y vira i).", "Easy → easier."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Record numbers and new rules</h2>
<p>For years, Japan was a destination that many people dreamed of but considered expensive and far away. That changed quickly after the pandemic. When the country fully reopened to tourists in late 2022, visitors returned in large numbers. In 2024, Japan received a record 36.9 million foreign visitors, about five million more than the previous record of 2019. In 2025, the total passed 40 million for the first time, reaching 42.7 million.</p>
<p>Several factors explain the boom. The most important is the exchange rate. In 2019, one US dollar bought about 110 yen; during 2024 and 2025 it bought around 150, which made hotels, restaurants and shopping much cheaper for foreigners. More international flights, the popularity of Japanese food and culture, and social media images of cherry blossoms and snowy mountains also helped. Spending by foreign visitors reached a record of more than 8 trillion yen in 2024.</p>
<p>The boom, however, created pressure in a few famous places. In Kyoto, residents complained about crowded buses and tourists entering private streets in the old Gion district to take photos. In the town of Fujikawaguchiko, so many visitors gathered to photograph Mount Fuji above a convenience store that local authorities put up a large screen to block the view.</p>
<p>The most visible response came on Mount Fuji itself. In 2024, Yamanashi Prefecture began charging 2,000 yen to use the Yoshida Trail, the most popular route to the summit, and limited it to 4,000 climbers a day. In 2025, the fee doubled to 4,000 yen and was extended to the other main trails. The government still wants more visitors — its target is 60 million a year by 2030 — but it is also trying to spread them across the country.</p>`,
      vocab: [["destination", "destino"], ["to reopen", "reabrir"], ["previous", "anterior"], ["factor", "fator"], ["exchange rate", "taxa de câmbio"], ["international flight", "voo internacional"], ["cherry blossom", "flor de cerejeira"], ["snowy", "nevado"], ["spending", "gastos"], ["trillion", "trilhão"], ["pressure", "pressão"], ["to complain", "reclamar"], ["district", "bairro, distrito"], ["to gather", "reunir-se"], ["convenience store", "loja de conveniência"], ["to block the view", "bloquear a vista"], ["visible", "visível"], ["prefecture", "província (no Japão)"], ["summit", "cume"], ["target", "meta"], ["to spread", "distribuir, espalhar"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique por que o turismo no Japão cresceu tanto e quais medidas foram tomadas. Termine com a sua opinião: é justo cobrar dos turistas para subir o Monte Fuji?</p><p>Dica: use <i>because of, as a result, however, I think</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain why tourism in Japan grew so much and what measures were taken. End with your opinion: is it fair to charge tourists to climb Mount Fuji?</p><p>Tip: use <i>because of, as a result, however, I think</i>.</p>` },
      ex: [
        [
          ["Japan fully reopened to tourists in ___.", ["late 2022", "2019", "2025"], "Final de 2022.", "Late 2022."],
          ["The most important factor in the boom was ___.", ["the exchange rate", "the weather", "new airports"], "A taxa de câmbio.", "The exchange rate."],
          ["In 2024 and 2025, one dollar bought about ___ yen.", ["150", "110", "50"], "Cerca de 150.", "About 150."],
          ["In Fujikawaguchiko, authorities put up a screen because ___.", ["crowds gathered to photograph Mount Fuji", "the store closed", "it was snowing"], "Multidões fotografavam o Monte Fuji.", "Crowds gathered to photograph Fuji."],
          ["The government's target for 2030 is ___ visitors a year.", ["60 million", "40 million", "100 million"], "60 milhões.", "60 million."]
        ],
        { title: "Tourism Vocabulary in Context",
          lines: [
            "Japan became a popular [[1]].",
            "The [[2]] rate made Japan cheaper.",
            "Visitor [[3]] reached a record.",
            "Residents [[4]] about crowded buses.",
            "The Yoshida Trail leads to the [[5]].",
            "The government wants to [[6]] visitors across the country."
          ],
          bank: ["destination", "exchange", "spending", "complained", "summit", "spread", "interest", "celebrated", "airport"],
          answers: { 1: "destination", 2: "exchange", 3: "spending", 4: "complained", 5: "summit", 6: "spread" },
          why: {
            1: ["Destination — destino.", "Destination."],
            2: ["Exchange rate — câmbio.", "Exchange rate."],
            3: ["Spending — gastos.", "Spending."],
            4: ["Complained — reclamaram.", "Complained."],
            5: ["Summit — cume.", "Summit."],
            6: ["Spread — distribuir.", "Spread."]
          } },
        { lines: [
            "Japan used to be [[1]] for many tourists.",
            "The [[2]] of Japanese food helped tourism.",
            "Social media is full of images of [[3]] mountains.",
            "The screen was the most [[4]] response in the town.",
            "The fee became [[5]] on all main trails.",
            "Kyoto residents felt [[6]] by the crowds."
          ],
          hint: { 1: "EXPENSE", 2: "POPULAR", 3: "SNOW", 4: "VISION", 5: "OBLIGE", 6: "ANNOY" },
          answers: { 1: "expensive", 2: "popularity", 3: "snowy", 4: "visible", 5: "obligatory", 6: "annoyed" },
          why: {
            1: ["Adjetivo — expensive.", "Adjective — expensive."],
            2: ["Substantivo — popularity.", "Noun — popularity."],
            3: ["Adjetivo -y — snowy.", "-y adjective — snowy."],
            4: ["Adjetivo — visible.", "Adjective — visible."],
            5: ["Adjetivo — obligatory.", "Adjective — obligatory."],
            6: ["Adjetivo -ed — annoyed.", "-ed adjective — annoyed."]
          } },
        [
          ["The first paragraph suggests that before the pandemic, Japan seemed ___.", ["attractive but expensive", "boring", "dangerous"], "Atraente, mas caro.", "Attractive but expensive."],
          ["The screen in Fujikawaguchiko shows that ___.", ["tourism can disturb daily life in small towns", "Mount Fuji is ugly", "stores dislike money"], "O turismo pode atrapalhar a vida em cidades pequenas.", "Tourism can disturb daily life."],
          ["The daily cap on the Yoshida Trail is mainly meant to ___.", ["reduce dangerous crowding", "raise money only", "stop all climbing"], "Reduzir aglomerações perigosas.", "Reduce dangerous crowding."],
          ["Spreading visitors across the country means ___.", ["encouraging trips to less famous places", "closing Kyoto", "reducing flights"], "Incentivar viagens a lugares menos famosos.", "Encouraging trips to less famous places."]
        ]
      ]
    },
    B2: {
      text: `
<h2>A boom built on a weak yen</h2>
<p>Japan's post-pandemic tourism surge has outpaced almost every forecast. Having kept its borders largely closed to tourists until late 2022, the country welcomed a record 36.9 million international visitors in 2024, comfortably above the pre-pandemic peak of 31.9 million set in 2019. The following year it broke through the 40-million mark for the first time, receiving 42.7 million. Visitor spending climbed accordingly, exceeding 8 trillion yen in 2024.</p>
<p>The single biggest driver has been the currency. Whereas a US dollar bought roughly 110 yen in 2019, it hovered around 150 throughout 2024 and 2025, turning a destination long regarded as pricey into something of a bargain for travellers from abroad. Expanded flight routes, the global appeal of Japanese food, design and pop culture, and the endless circulation of images of cherry blossoms, autumn foliage and powder snow on social media have amplified the effect.</p>
<p>The benefits have not been evenly distributed, however, and nor have the costs. Visitors remain heavily concentrated in a handful of hotspots. In Kyoto, residents have grumbled about buses too packed to board and photographers trespassing in the private lanes of the Gion district. In Fujikawaguchiko, crowds converging on a pavement to photograph Mount Fuji rising above a convenience store prompted the town to erect a large mesh screen to obstruct the view.</p>
<p>Mount Fuji has become the emblem of the policy response. In 2024, Yamanashi Prefecture introduced a 2,000-yen charge and a daily cap of 4,000 climbers on the Yoshida Trail, the busiest route to the summit, citing overcrowding and the risks posed by unprepared hikers attempting overnight ascents. For 2025, the fee was doubled and extended to the mountain's other main trails. Tokyo still aims to attract 60 million visitors a year by 2030, but the emphasis is increasingly on dispersing them beyond the usual circuit of Tokyo, Kyoto and Osaka, so that the country can absorb growth without alienating the communities that host it.</p>`,
      vocab: [["surge", "aumento súbito"], ["to outpace", "superar"], ["forecast", "previsão"], ["comfortably", "folgadamente"], ["peak", "pico"], ["accordingly", "proporcionalmente"], ["driver", "fator determinante"], ["to hover", "oscilar em torno de"], ["pricey", "caro"], ["bargain", "pechincha"], ["foliage", "folhagem"], ["to amplify", "ampliar"], ["evenly", "uniformemente"], ["hotspot", "ponto muito procurado"], ["to grumble", "resmungar"], ["to trespass", "invadir (propriedade)"], ["to converge", "convergir"], ["to erect", "erguer"], ["mesh", "tela, malha"], ["to obstruct", "obstruir"], ["ascent", "subida"], ["to disperse", "dispersar"], ["to alienate", "afastar, indispor"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num relatório para uma agência de viagens, as causas do boom turístico japonês.</li><li>Dê duas recomendações a um cliente brasileiro que quer visitar o Japão evitando multidões.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a report for a travel agency, the causes of Japan's tourism boom.</li><li>Give two recommendations to a Brazilian client who wants to visit Japan while avoiding crowds.</li></ol>` },
      ex: [
        [
          ["Japan's tourism surge has ___.", ["outpaced almost every forecast", "disappointed experts", "stopped in 2025"], "Superou quase todas as previsões.", "Outpaced almost every forecast."],
          ["The 'single biggest driver' of the boom was ___.", ["the weak yen", "new hotels", "lower taxes"], "O iene fraco.", "The weak yen."],
          ["According to the text, visitors are ___.", ["concentrated in a few hotspots", "evenly spread", "avoiding cities"], "Concentrados em poucos pontos.", "Concentrated in a few hotspots."],
          ["The Yoshida Trail measures cited ___.", ["overcrowding and unprepared hikers", "bad weather", "lack of hotels"], "Superlotação e alpinistas despreparados.", "Overcrowding and unprepared hikers."],
          ["The government's emphasis is increasingly on ___.", ["dispersing visitors beyond the usual circuit", "reducing tourism", "closing Kyoto"], "Dispersar visitantes.", "Dispersing visitors."]
        ],
        { lines: [
            "Japan had kept its borders largely closed [[1]] late 2022.",
            "The figure was comfortably above the pre-pandemic [[2]].",
            "Whereas a dollar bought 110 yen in 2019, it hovered [[3]] 150.",
            "Japan was long regarded [[4]] pricey.",
            "The benefits have not been evenly distributed, and [[5]] have the costs.",
            "Crowds prompted the town [[6]] erect a screen.",
            "Officials cited the risks posed [[7]] unprepared hikers.",
            "The country wants to absorb growth without alienating [[8]] communities."
          ],
          answers: { 1: "until", 2: "peak", 3: "around", 4: "as", 5: "nor", 6: "to", 7: "by", 8: "local" },
          why: {
            1: ["Until.", "Until."],
            2: ["Peak — pico.", "Peak."],
            3: ["Hover around.", "Hover around."],
            4: ["Regarded as.", "Regarded as."],
            5: ["And nor have.", "And nor have."],
            6: ["Prompt + objeto + to.", "Prompt + object + to."],
            7: ["Posed by.", "Posed by."],
            8: ["Local communities.", "Local communities."]
          } },
        { lines: [
            "Visitor numbers rose [[1]].",
            "Tourists are not [[2]] distributed.",
            "The screen was meant to be an [[3]] to the view.",
            "Many hikers were [[4]] for an overnight climb.",
            "The government wants the [[5]] of tourists.",
            "Crowds risk [[6]] local communities."
          ],
          hint: { 1: "ACCORD", 2: "EVEN", 3: "OBSTRUCT", 4: "PREPARE", 5: "DISPERSE", 6: "ALIEN" },
          answers: { 1: "accordingly", 2: "evenly", 3: "obstruction", 4: "unprepared", 5: "dispersal", 6: "alienating" },
          why: {
            1: ["Advérbio — accordingly.", "Adverb — accordingly."],
            2: ["Advérbio — evenly.", "Adverb — evenly."],
            3: ["Substantivo — obstruction.", "Noun — obstruction."],
            4: ["Un- + prepared.", "Unprepared."],
            5: ["Substantivo — dispersal.", "Noun — dispersal."],
            6: ["Gerúndio — alienating.", "Gerund — alienating."]
          } },
        { lines: [
            ["The surge has grown faster than almost every forecast predicted.", "OUTPACED", "The surge has [[1]] forecast."],
            ["People had long considered Japan expensive.", "REGARDED", "Japan had long [[2]] pricey."],
            ["The crowds led the town to put up a screen.", "PROMPTED", "The crowds [[3]] up a screen."],
            ["The costs, like the benefits, have not been evenly distributed.", "NOR", "The benefits have not been evenly distributed, [[4]] costs."],
            ["Unprepared hikers create risks.", "POSED", "There are risks [[5]] hikers."]
          ],
          answers: {
            1: ["outpaced almost every"],
            2: ["been regarded as"],
            3: ["prompted the town to put", "prompted the town to set"],
            4: ["and nor have the", "nor have the"],
            5: ["posed by unprepared"]
          },
          why: {
            1: ["Outpace + objeto.", "Outpace + object."],
            2: ["Be regarded as.", "Be regarded as."],
            3: ["Prompt + objeto + to.", "Prompt + object + to."],
            4: ["Nor + inversão.", "Nor + inversion."],
            5: ["Posed by.", "Posed by."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The price of popularity</h2>
<p>Few countries have experienced a tourism rebound as dramatic as Japan's. Having maintained some of the world's strictest border controls well into the pandemic, the country reopened fully to independent travellers only in late 2022. Within two years it had shattered its previous record: 36.9 million international visitors arrived in 2024, some five million more than in 2019, and 2025 saw the 40-million threshold breached for the first time, with 42.7 million arrivals. Visitor expenditure rose in step, surpassing 8 trillion yen in 2024.</p>
<p>Underlying this surge is a pronounced depreciation of the yen. A US dollar that fetched roughly 110 yen in 2019 commanded around 150 for much of 2024 and 2025, effectively offering foreign visitors a substantial discount on accommodation, dining and retail in a country long reputed to be costly. Currency alone does not account for the phenomenon, however: the restoration and expansion of air links, the international prestige of Japanese cuisine and popular culture, and the ceaseless circulation on social media of cherry blossoms, autumn leaves and powder snow have all reinforced the appeal.</p>
<p>The gains, though considerable, have come at a cost that falls disproportionately on a handful of locations. Kyoto's residents have voiced frustration at overcrowded public transport and at visitors intruding into the private alleys of the Gion district in pursuit of photographs. In Fujikawaguchiko, the spectacle of crowds massing on a narrow pavement to capture Mount Fuji framed above a convenience store led the municipality to install a screen expressly to obscure the view — a measure as revealing as it was unusual.</p>
<p>Mount Fuji itself has become a test case for managing demand. In 2024, Yamanashi Prefecture imposed a 2,000-yen fee and a daily ceiling of 4,000 climbers on the Yoshida Trail, citing congestion and the hazards posed by ill-equipped hikers attempting to reach the summit overnight; the following season the charge was doubled and applied to all four principal routes. The national government continues to aspire to 60 million visitors annually by 2030, yet its rhetoric has shifted perceptibly from sheer volume towards distribution — encouraging travel beyond the familiar triangle of Tokyo, Kyoto and Osaka. Whether Japan can reconcile its ambitions with the tolerance of the communities on the front line will determine how durable the boom proves to be.</p>`,
      vocab: [["rebound", "recuperação"], ["to shatter", "despedaçar, quebrar (recorde)"], ["to breach", "romper"], ["expenditure", "despesa, gasto"], ["in step", "em sintonia"], ["pronounced", "acentuado"], ["depreciation", "desvalorização"], ["to fetch", "valer, render"], ["to command", "obter, valer"], ["reputed", "tido como"], ["to account for", "explicar"], ["prestige", "prestígio"], ["ceaseless", "incessante"], ["disproportionately", "desproporcionalmente"], ["to intrude", "intrometer-se, invadir"], ["in pursuit of", "em busca de"], ["to mass", "aglomerar-se"], ["to obscure", "encobrir"], ["test case", "caso de teste"], ["ceiling", "teto, limite"], ["ill-equipped", "mal equipado"], ["perceptibly", "perceptivelmente"], ["to reconcile", "conciliar"], ["front line", "linha de frente"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: um país deve buscar sempre mais turistas, ou chega um ponto em que o crescimento deve ser limitado?</p><p>Use o Japão (e, se quiser, Veneza) como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should a country always seek more tourists, or is there a point at which growth should be limited?</p><p>Use Japan (and, if you wish, Venice) as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether countries should limit tourism growth",
      ex: [
        [
          ["Japan reopened fully to independent travellers ___.", ["only in late 2022", "in early 2020", "in 2019"], "Só no final de 2022.", "Only in late 2022."],
          ["The text says the weak yen offered foreigners ___.", ["a substantial discount", "higher prices", "fewer flights"], "Um desconto substancial.", "A substantial discount."],
          ["According to the author, currency alone ___.", ["does not account for the phenomenon", "explains everything", "is irrelevant"], "Não explica sozinha o fenômeno.", "Does not explain it alone."],
          ["The author calls the Fujikawaguchiko screen 'as revealing as it was unusual' because it ___.", ["shows how far crowds had disrupted local life", "was very cheap", "attracted more tourists"], "Mostra o quanto as multidões perturbavam a vida local.", "Shows how crowds disrupted local life."],
          ["The government's rhetoric has shifted from volume towards ___.", ["distribution", "reduction", "closure"], "Distribuição.", "Distribution."],
          ["The durability of the boom depends on ___.", ["reconciling ambitions with local tolerance", "the yen getting weaker", "more social media"], "Conciliar ambições e tolerância local.", "Reconciling ambitions with local tolerance."]
        ],
        { lines: [
            "Japan had maintained strict controls well [[1]] the pandemic.",
            "The 40-million threshold was breached for the first [[2]].",
            "Expenditure rose in [[3]], surpassing 8 trillion yen.",
            "Japan was long reputed [[4]] be costly.",
            "Currency alone does not account [[5]] the phenomenon.",
            "Visitors intruded into private alleys in pursuit [[6]] photographs.",
            "The screen was a measure as revealing [[7]] it was unusual.",
            "Japan must reconcile its ambitions [[8]] local tolerance."
          ],
          answers: { 1: "into", 2: "time", 3: "step", 4: "to", 5: "for", 6: "of", 7: "as", 8: "with" },
          why: {
            1: ["Well into.", "Well into."],
            2: ["For the first time.", "For the first time."],
            3: ["In step.", "In step."],
            4: ["Reputed to.", "Reputed to."],
            5: ["Account for.", "Account for."],
            6: ["In pursuit of.", "In pursuit of."],
            7: ["As... as.", "As... as."],
            8: ["Reconcile with.", "Reconcile with."]
          } },
        { lines: [
            "The yen suffered a sharp [[1]].",
            "Visitor [[2]] surpassed 8 trillion yen.",
            "The costs fall [[3]] on a few places.",
            "Some hikers were badly [[4]].",
            "The shift in rhetoric was [[5]].",
            "Japan must find a [[6]] between growth and tolerance."
          ],
          hint: { 1: "DEPRECIATE", 2: "EXPEND", 3: "PROPORTION", 4: "EQUIP", 5: "PERCEIVE", 6: "RECONCILE" },
          answers: { 1: "depreciation", 2: "expenditure", 3: "disproportionately", 4: "equipped", 5: "perceptible", 6: "reconciliation" },
          why: {
            1: ["Substantivo — depreciation.", "Noun — depreciation."],
            2: ["Substantivo — expenditure.", "Noun — expenditure."],
            3: ["Dis- + proportion + -ately.", "Disproportionately."],
            4: ["Particípio — equipped.", "Participle — equipped."],
            5: ["Adjetivo — perceptible.", "Adjective — perceptible."],
            6: ["Substantivo — reconciliation.", "Noun — reconciliation."]
          } },
        { lines: [
            ["Visitor spending rose at the same rate as arrivals.", "STEP", "Visitor spending rose [[1]] arrivals."],
            ["People had long believed that Japan was costly.", "REPUTED", "Japan had long been [[2]] costly."],
            ["The weak currency does not fully explain the phenomenon.", "ACCOUNT", "The weak currency does not fully [[3]] phenomenon."],
            ["Visitors entered private alleys because they wanted photographs.", "PURSUIT", "Visitors entered private alleys [[4]] photographs."],
            ["Japan must make its ambitions compatible with local tolerance.", "RECONCILE", "Japan must [[5]] local tolerance."]
          ],
          answers: {
            1: ["in step with"],
            2: ["reputed to be"],
            3: ["account for the"],
            4: ["in pursuit of"],
            5: ["reconcile its ambitions with"]
          },
          why: {
            1: ["In step with.", "In step with."],
            2: ["Reputed to be.", "Reputed to be."],
            3: ["Account for.", "Account for."],
            4: ["In pursuit of.", "In pursuit of."],
            5: ["Reconcile X with Y.", "Reconcile X with Y."]
          } }
      ]
    }
  }
};
