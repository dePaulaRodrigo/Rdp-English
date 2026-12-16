export default {
  set: "venice-fee", area: "viagem", icon: "🛶", order: 1121, year: 2024,
  title: "A Ticket to Enter a City",
  sub: { pt: "Veneza e a taxa de acesso para visitantes de um dia (2024)", en: "Venice and the access fee for day-trippers (2024)" },
  sum: { pt: "Em abril de 2024, Veneza se tornou a primeira cidade do mundo a cobrar uma taxa de entrada de quem a visita por um só dia: 5 euros em dias de muito movimento. A ideia era controlar o excesso de turistas numa cidade onde os moradores são cada vez menos. Em 2025, a taxa passou a ser cobrada em mais dias e subiu para 10 euros para quem reservasse em cima da hora. O texto explica a medida, seus resultados e o debate sobre o \"sobreturismo\".", en: "In April 2024, Venice became the first city in the world to charge an entry fee to people visiting for just one day: 5 euros on busy days. The idea was to control the excess of tourists in a city where residents are increasingly few. In 2025, the fee was charged on more days and rose to 10 euros for last-minute bookings. The text explains the measure, its results and the debate about \"overtourism\"." },
  tags: ["travel", "viagem", "tourism", "turismo", "Venice", "Veneza", "overtourism", "sobreturismo", "Italy", "Itália", "day-trippers", "city management", "gestão urbana", "heritage", "patrimônio"],
  pro: "travel professional",
  about: "about the Venice day-tripper fee",
  vocabCheck: "Check my travel and tourism vocabulary: tell me if any term would sound wrong or unusual to an English-speaking tourism professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a travel publication would phrase them.",
  sources: [
    ["Skift — Venice's tourist fee: 3 things we've learned so far (2024)", "https://skift.com/2024/07/23/venices-tourist-fee-3-things-weve-learned-so-far-and-what-comes-next"],
    ["Euronews — Venice's daytripper fee raised €5 million in 2025, but did it curb overtourism? (2025)", "https://www.euronews.com/2025/09/08/venices-daytripper-fee-raised-5-million-in-2025-but-did-it-curb-overtourism"],
    ["Lonely Planet — Venice introduces new booking system and entry fee for visitors", "https://www.lonelyplanet.com/news/venice-introduces-new-booking-system-and-entry-fee-for-visitors"],
    ["The Art Newspaper — Venice's increased tourist tax still unlikely to control the crowds, experts warn (2024)", "https://www.theartnewspaper.com/2024/12/12/venices-increased-tourist-tax-of-10-still-unlikely-to-control-the-crowds-experts-warn"],
  ],
  levels: {
    A2: {
      text: `
<h2>Pay to visit Venice</h2>
<p>Venice is one of the most beautiful cities in the world, with canals instead of streets and gondolas instead of cars. Millions of tourists visit it every year. But the historic centre is small, and fewer than 50,000 people live there today. On busy days, there are more tourists than residents.</p>
<p>Many tourists come for just one day. They arrive in the morning by train, bus or cruise ship and leave in the evening. They fill the streets and bridges, but they do not sleep in hotels, so they spend less money in the city.</p>
<p>In April 2024, Venice tried something new. On 29 busy days, mostly weekends and holidays, day visitors had to pay 5 euros to enter the old city. People who stayed in a hotel did not pay, and neither did residents, students or workers. Visitors received a QR code on their phones, and staff checked it at the entrances.</p>
<p>Did it work? Not completely. Many people still came. In 2025, the city charged the fee on more days, and people who booked at the last minute paid 10 euros. The city collected more money, but the debate about too many tourists continues.</p>`,
      vocab: [["canal", "canal"], ["gondola", "gôndola"], ["historic centre", "centro histórico"], ["busy", "movimentado"], ["resident", "morador"], ["cruise ship", "navio de cruzeiro"], ["to fill", "encher"], ["bridge", "ponte"], ["to spend money", "gastar dinheiro"], ["holiday", "feriado"], ["to enter", "entrar"], ["fee", "taxa"], ["entrance", "entrada"], ["to book", "reservar"], ["at the last minute", "em cima da hora"], ["to collect", "arrecadar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique por que Veneza criou a taxa e como ela funciona. Diga se você pagaria 5 ou 10 euros para visitar Veneza por um dia.</p><p>Use: <i>I would pay... because...</i> / <i>I wouldn't pay... because...</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain why Venice created the fee and how it works. Say if you would pay 5 or 10 euros to visit Venice for a day.</p><p>Use: <i>I would pay... because...</i> / <i>I wouldn't pay... because...</i></p>` },
      ex: [
        [
          ["Today, fewer than ___ people live in Venice's historic centre.", ["50,000", "500,000", "5,000"], "50 mil.", "50,000."],
          ["Day visitors spend less money because they ___.", ["do not sleep in hotels", "do not eat", "do not take photos"], "Não dormem em hotéis.", "They do not sleep in hotels."],
          ["In 2024, the fee was ___.", ["5 euros", "50 euros", "free"], "5 euros.", "5 euros."],
          ["People who did not pay included ___.", ["hotel guests and residents", "all foreigners", "cruise passengers"], "Hóspedes de hotel e moradores.", "Hotel guests and residents."],
          ["In 2025, last-minute visitors paid ___.", ["10 euros", "5 euros", "nothing"], "10 euros.", "10 euros."]
        ],
        [
          ["A person who lives in a place is a ___.", ["resident", "tourist", "gondola"], "Resident — morador.", "Resident."],
          ["Money you must pay to do something is a ___.", ["fee", "bridge", "canal"], "Fee — taxa.", "Fee."],
          ["A big ship for holidays at sea is a ___ ship.", ["cruise", "cargo", "fishing"], "Cruise ship — navio de cruzeiro.", "Cruise ship."],
          ["To reserve something in advance is to ___.", ["book", "fill", "enter"], "Book — reservar.", "Book."],
          ["With many people and activities is ___.", ["busy", "historic", "small"], "Busy — movimentado.", "Busy."]
        ],
        { lines: [
            "Venice has canals instead of [[1]].",
            "On busy days, there are more tourists than [[2]].",
            "Many tourists arrive by train or [[3]] ship.",
            "Day visitors had to pay a [[4]].",
            "Staff checked a QR code at the [[5]].",
            "People who booked at the last [[6]] paid 10 euros."
          ],
          bank: ["streets", "residents", "cruise", "fee", "entrances", "minute", "rivers", "doctors", "hour"],
          answers: { 1: "streets", 2: "residents", 3: "cruise", 4: "fee", 5: "entrances", 6: "minute" },
          why: {
            1: ["Streets — ruas.", "Streets."],
            2: ["Residents — moradores.", "Residents."],
            3: ["Cruise ship — navio de cruzeiro.", "Cruise ship."],
            4: ["Fee — taxa.", "Fee."],
            5: ["Entrances — entradas.", "Entrances."],
            6: ["At the last minute — em cima da hora.", "At the last minute."]
          } },
        { id: "more-fewer-than", title: "More Than, Fewer Than, Less Than",
          ipt: "Escolha a forma certa: more than (mais que), fewer than (menos que, contáveis) ou less than (menos que, incontáveis).",
          ien: "Choose the correct form: more than, fewer than (countable) or less than (uncountable).",
          lines: [
            "On busy days, there are [[1]] tourists than residents.",
            "Today, [[2]] 50,000 people live in the historic centre.",
            "Day visitors spend [[3]] money than hotel guests.",
            "In 2025, the fee was charged on [[4]] days than in 2024.",
            "Five euros is [[5]] than the price of a coffee in some places."
          ],
          opts: { 1: ["more", "less", "fewer"], 2: ["fewer than", "less than", "few than"], 3: ["less", "fewer", "little"], 4: ["more", "much", "most"], 5: ["less", "fewer", "few"] },
          answers: { 1: "more", 2: "fewer than", 3: "less", 4: "more", 5: "less" },
          why: {
            1: ["Mais — more.", "More."],
            2: ["Pessoas (contável) — fewer than.", "People (countable) — fewer than."],
            3: ["Money (incontável) — less.", "Money (uncountable) — less."],
            4: ["Mais dias — more.", "More days — more."],
            5: ["Valor — less.", "Amount — less."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Venice tries to manage its crowds</h2>
<p>Few places suffer from overtourism as much as Venice. The historic centre, built on more than 100 small islands in a lagoon, receives millions of visitors a year, while its permanent population has fallen to under 50,000 — less than a third of what it was in the 1950s. Many residents have left because of high rents, the conversion of homes into holiday apartments and the difficulty of daily life in crowded streets. A large part of the pressure comes from day-trippers, who arrive by train, bus or cruise ship and leave the same day without staying overnight.</p>
<p>After years of discussion, Venice introduced an experiment in 2024. On 29 selected days between 25 April and 14 July, mostly weekends and holidays, visitors over 14 who were not staying overnight had to pay a 5-euro "access fee" to enter the historic centre between 8:30 a.m. and 4 p.m. Residents, workers, students and hotel guests were exempt, although they also had to register. Visitors downloaded a QR code, and stewards carried out spot checks at key entry points such as the main train station. People caught without a ticket could be fined.</p>
<p>The results were mixed. About 485,000 day-trippers paid the fee, raising roughly 2.4 million euros, but this was less than the cost of running the system. City officials said the number of day-trippers on those days did not exceed 2023 levels, while critics pointed to data showing that total visitor numbers had actually risen and argued that 5 euros was too little to change anyone's plans.</p>
<p>Despite the criticism, the city extended the scheme in 2025 to more than 50 days and introduced a higher price of 10 euros for those who booked less than four days in advance. That season, more than 720,000 payments were recorded, raising over 5 million euros. The debate continues: supporters see the fee as a useful tool for collecting data and planning, while opponents believe Venice needs stronger measures, such as limiting holiday rentals and supporting the people who still live there.</p>`,
      vocab: [["overtourism", "sobreturismo, excesso de turismo"], ["lagoon", "laguna"], ["permanent population", "população fixa"], ["rent", "aluguel"], ["conversion", "conversão"], ["holiday apartment", "apartamento de temporada"], ["day-tripper", "turista de um dia"], ["overnight", "pernoite"], ["experiment", "experimento"], ["access fee", "taxa de acesso"], ["exempt", "isento"], ["to register", "cadastrar-se"], ["steward", "fiscal, agente"], ["spot check", "verificação aleatória"], ["entry point", "ponto de entrada"], ["to fine", "multar"], ["mixed results", "resultados mistos"], ["to exceed", "ultrapassar"], ["scheme", "programa, plano"], ["in advance", "com antecedência"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o problema de Veneza e como a taxa funciona. Termine com a sua opinião: a taxa é uma boa solução para o excesso de turistas? Que outra medida você sugeriria?</p><p>Dica: use conectores como <i>because, however, in addition, in my opinion</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, Venice's problem and how the fee works. End with your opinion: is the fee a good solution to overtourism? What other measure would you suggest?</p><p>Tip: use linking words such as <i>because, however, in addition, in my opinion</i>.</p>` },
      ex: [
        [
          ["Venice's population today is ___ what it was in the 1950s.", ["less than a third of", "double", "the same as"], "Menos de um terço.", "Less than a third of."],
          ["Many residents left because of ___.", ["high rents and crowded streets", "bad weather", "lack of schools only"], "Aluguéis altos e ruas lotadas.", "High rents and crowded streets."],
          ["In 2024, the fee applied ___.", ["on 29 selected days", "every day of the year", "only in winter"], "Em 29 dias selecionados.", "On 29 selected days."],
          ["In 2024, the money collected was ___ the cost of running the system.", ["less than", "much more than", "equal to"], "Menor que.", "Less than."],
          ["In 2025, visitors who booked late ___.", ["paid 10 euros", "were not allowed in", "paid nothing"], "Pagaram 10 euros.", "Paid 10 euros."]
        ],
        { title: "Travel Vocabulary in Context",
          lines: [
            "Venice suffers from serious [[1]].",
            "The city is built on islands in a [[2]].",
            "Many homes became holiday [[3]].",
            "Hotel guests were [[4]] from the fee.",
            "Stewards carried out spot [[5]].",
            "Last-minute visitors had not booked in [[6]]."
          ],
          bank: ["overtourism", "lagoon", "apartments", "exempt", "checks", "advance", "traffic", "desert", "time"],
          answers: { 1: "overtourism", 2: "lagoon", 3: "apartments", 4: "exempt", 5: "checks", 6: "advance" },
          why: {
            1: ["Overtourism — excesso de turismo.", "Overtourism."],
            2: ["Lagoon — laguna.", "Lagoon."],
            3: ["Holiday apartments — apartamentos de temporada.", "Holiday apartments."],
            4: ["Exempt — isentos.", "Exempt."],
            5: ["Spot checks — verificações aleatórias.", "Spot checks."],
            6: ["In advance — com antecedência.", "In advance."]
          } },
        { lines: [
            "Venice's [[1]] population is falling.",
            "Life in crowded streets is very [[2]].",
            "The fee was introduced as an [[3]].",
            "The results were not very [[4]].",
            "Opponents believe stronger action is [[5]].",
            "Supporters see the fee as a [[6]] planning tool."
          ],
          hint: { 1: "PERMANENCE", 2: "DIFFICULTY", 3: "EXPERIMENTAL", 4: "CONVINCE", 5: "NECESSITY", 6: "USE" },
          answers: { 1: "permanent", 2: "difficult", 3: "experiment", 4: "convincing", 5: "necessary", 6: "useful" },
          why: {
            1: ["Adjetivo — permanent.", "Adjective — permanent."],
            2: ["Adjetivo — difficult.", "Adjective — difficult."],
            3: ["Substantivo — experiment.", "Noun — experiment."],
            4: ["Adjetivo -ing — convincing.", "-ing adjective — convincing."],
            5: ["Adjetivo — necessary.", "Adjective — necessary."],
            6: ["Adjetivo -ful — useful.", "-ful adjective — useful."]
          } },
        [
          ["Targeting day-trippers rather than hotel guests suggests that the city ___.", ["wants visitors who stay and spend more", "dislikes all tourists", "wants fewer hotels"], "Quer visitantes que fiquem e gastem mais.", "Wants visitors who stay and spend more."],
          ["Critics thought 5 euros was ___.", ["too little to change behaviour", "too expensive", "illegal"], "Pouco demais para mudar comportamentos.", "Too little to change behaviour."],
          ["The higher price for late bookings aimed to ___.", ["encourage planning ahead", "punish residents", "reduce hotel prices"], "Incentivar o planejamento.", "Encourage planning ahead."],
          ["The final paragraph suggests that overtourism ___.", ["needs more than one solution", "has been solved", "is not a real problem"], "Precisa de mais de uma solução.", "Needs more than one solution."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Can a city charge admission?</h2>
<p>For decades, Venice has been the emblem of overtourism. Its historic centre, a maze of canals and alleys spread across a lagoon, now has fewer than 50,000 permanent residents — a fraction of its post-war population — while visitor numbers on peak days can outstrip the resident population. The departure of locals, driven by rising rents, the spread of short-term holiday lets and the strain of navigating crowded streets, has left many fearing that the city is becoming a stage set rather than a living community.</p>
<p>In April 2024, after years of debate and postponements, Venice became the first city in the world to charge day-trippers for entry. On 29 designated days, chiefly weekends and public holidays between late April and mid-July, visitors aged over 14 who were not staying overnight had to buy a 5-euro access ticket to enter the historic centre during daytime hours. Overnight guests, who already pay a hotel tax, were exempt, as were residents, commuters and students, though most had to register for an exemption. Compliance relied on QR codes and spot checks by stewards at major arrival points, with fines for those caught without a ticket.</p>
<p>The pilot's outcome was ambiguous. Around 485,000 payments brought in about €2.4 million, short of the system's running costs. Officials argued that day-tripper numbers had stayed below 2023 levels on the designated days and that the data gathered would help manage flows. Sceptics countered that overall visitor numbers had actually risen and that a charge smaller than the price of a coffee in St Mark's Square was unlikely to deter anyone. Undeterred, the city expanded the scheme in 2025 to over 50 days and doubled the price to €10 for anyone booking within three days of arrival. Payments rose to more than 720,000 and revenue to over €5 million, yet the question of whether crowds had meaningfully thinned remained open.</p>
<p>The experiment has been closely watched by other destinations struggling with mass tourism. Its value may lie less in the money raised than in establishing a principle — that access to fragile historic centres can be managed — and in generating data. Most observers agree, however, that a modest fee cannot by itself reverse Venice's depopulation, which depends on housing policy, the regulation of short-term rentals and the creation of jobs beyond tourism.</p>`,
      vocab: [["emblem", "símbolo"], ["maze", "labirinto"], ["alley", "beco, viela"], ["post-war", "pós-guerra"], ["to outstrip", "superar"], ["short-term let", "aluguel de curta temporada"], ["strain", "tensão, desgaste"], ["stage set", "cenário (de teatro)"], ["postponement", "adiamento"], ["designated", "designado"], ["commuter", "quem vai e volta (do trabalho)"], ["compliance", "cumprimento (das regras)"], ["pilot", "projeto-piloto"], ["ambiguous", "ambíguo"], ["running costs", "custos operacionais"], ["to deter", "dissuadir"], ["undeterred", "sem se deixar abater"], ["to thin", "diminuir (multidão)"], ["fragile", "frágil"], ["depopulation", "despovoamento"], ["housing policy", "política habitacional"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Avalie, como num relatório para uma prefeitura, os resultados da taxa de Veneza.</li><li>Recomende um conjunto de medidas para uma cidade turística brasileira que sofre com excesso de visitantes (por exemplo, uma cidade histórica ou uma praia famosa).</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Evaluate, as in a report for a city council, the results of the Venice fee.</li><li>Recommend a set of measures for a Brazilian tourist town that suffers from too many visitors (for example, a historic town or a famous beach).</li></ol>` },
      ex: [
        [
          ["Many fear Venice is becoming ___.", ["a stage set rather than a community", "a modern city", "an industrial area"], "Um cenário, não uma comunidade.", "A stage set rather than a community."],
          ["Overnight guests were exempt because they ___.", ["already pay a hotel tax", "are always residents", "arrive by cruise ship"], "Já pagam taxa de hotel.", "They already pay a hotel tax."],
          ["The pilot's outcome is described as ___.", ["ambiguous", "a total success", "a complete failure"], "Ambíguo.", "Ambiguous."],
          ["Sceptics compared the fee to ___.", ["the price of a coffee", "a hotel night", "a train ticket"], "O preço de um café.", "The price of a coffee."],
          ["According to observers, Venice's depopulation depends mainly on ___.", ["housing policy and jobs", "the access fee", "cruise ships"], "Política habitacional e empregos.", "Housing policy and jobs."]
        ],
        { lines: [
            "Visitor numbers can outstrip [[1]] resident population.",
            "Many fear the city is becoming a stage set rather [[2]] a community.",
            "Venice became the first city [[3]] charge day-trippers for entry.",
            "Most had to register [[4]] an exemption.",
            "Revenue fell short [[5]] the system's running costs.",
            "A small charge was unlikely [[6]] deter anyone.",
            "The fee doubled for anyone booking [[7]] three days of arrival.",
            "A modest fee cannot [[8]] itself reverse depopulation."
          ],
          answers: { 1: "the", 2: "than", 3: "to", 4: "for", 5: "of", 6: "to", 7: "within", 8: "by" },
          why: {
            1: ["Artigo — the.", "Article — the."],
            2: ["Rather than.", "Rather than."],
            3: ["The first + to.", "The first + to."],
            4: ["Register for.", "Register for."],
            5: ["Short of.", "Short of."],
            6: ["Unlikely to.", "Unlikely to."],
            7: ["Within.", "Within."],
            8: ["By itself.", "By itself."]
          } },
        { lines: [
            "Visitors can [[1]] the number of residents.",
            "The fee started after several [[2]].",
            "[[3]] was checked by stewards.",
            "The results were [[4]].",
            "The city was [[5]] by the criticism.",
            "Venice faces serious [[6]]."
          ],
          hint: { 1: "STRIP", 2: "POSTPONE", 3: "COMPLY", 4: "AMBIGUITY", 5: "DETER", 6: "POPULATE" },
          answers: { 1: "outstrip", 2: "postponements", 3: "Compliance", 4: "ambiguous", 5: "undeterred", 6: "depopulation" },
          why: {
            1: ["Out- + strip — outstrip.", "Outstrip."],
            2: ["Substantivo plural — postponements.", "Plural noun — postponements."],
            3: ["Substantivo — Compliance.", "Noun — Compliance."],
            4: ["Adjetivo — ambiguous.", "Adjective — ambiguous."],
            5: ["Un- + deterred — undeterred.", "Undeterred."],
            6: ["De- + population — depopulation.", "Depopulation."]
          } },
        { lines: [
            ["On peak days, visitors can be more numerous than residents.", "OUTSTRIP", "On peak days, visitors can [[1]] population."],
            ["The money collected was not enough to cover running costs.", "SHORT", "The revenue fell [[2]] running costs."],
            ["Such a small charge would probably not discourage anyone.", "DETER", "Such a small charge was unlikely [[3]]."],
            ["The criticism did not stop the city from expanding the scheme.", "UNDETERRED", "[[4]], the city expanded the scheme."],
            ["A modest fee alone cannot reverse depopulation.", "ITSELF", "A modest fee cannot [[5]] depopulation."]
          ],
          answers: {
            1: ["outstrip the resident"],
            2: ["short of the", "short of"],
            3: ["to deter anyone"],
            4: ["Undeterred by the criticism", "Undeterred by criticism"],
            5: ["by itself reverse"]
          },
          why: {
            1: ["Outstrip + objeto.", "Outstrip + object."],
            2: ["Fall short of.", "Fall short of."],
            3: ["Unlikely to + verbo.", "Unlikely to + verb."],
            4: ["Undeterred by.", "Undeterred by."],
            5: ["By itself.", "By itself."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Pricing access to a living city</h2>
<p>Few urban dilemmas are as stark as that of Venice. A city whose economy depends overwhelmingly on visitors is, by the same token, being hollowed out by them. The permanent population of the historic centre has fallen below 50,000, a fraction of its mid-twentieth-century level, as housing has been absorbed by short-term rentals and everyday services have given way to souvenir shops. On peak days, the influx of visitors can rival or exceed the resident population, straining infrastructure that was never designed for such volumes and lending credence to fears that Venice risks becoming a museum without inhabitants.</p>
<p>The access fee introduced in April 2024 was conceived as one response. For 29 designated days that spring and summer, visitors over the age of 14 who were not spending the night were required to purchase a €5 ticket to enter the historic centre during daytime hours; residents, commuters, students and overnight guests — the last already liable for a lodging tax — were exempt but generally obliged to register. Enforcement relied on QR codes and random checks at principal points of arrival. The city framed the measure explicitly as an experiment, and the novelty was genuine: no other city had attempted to charge for entry in this way.</p>
<p>Evaluating the trial proved contentious. Approximately 485,000 payments generated around €2.4 million, less than the system's operating costs. Municipal officials maintained that day-tripper volumes on the affected dates had not exceeded those of the previous year and emphasized the value of the data collected; critics cited figures suggesting that total arrivals had in fact increased and argued that a charge lower than the price of a café drink was too small to alter behaviour. The city nonetheless expanded the scheme in 2025 to more than 50 days and introduced a €10 tariff for bookings made fewer than four days in advance, a modification that yielded over 720,000 payments and more than €5 million in revenue without settling the question of efficacy.</p>
<p>The broader lesson is that pricing is an instrument, not a strategy. A modest fee can smooth peaks, generate revenue and, perhaps most usefully, produce granular information about visitor flows. What it cannot do is address the structural forces driving residents away — the economics of housing, the dominance of a monoculture of tourism and the scarcity of employment in other sectors. Venice's experiment has nonetheless shifted the terms of debate for heritage destinations worldwide: the question is no longer whether access to fragile places may be managed, but how, and to what end.</p>`,
      vocab: [["stark", "gritante"], ["by the same token", "pela mesma razão"], ["to hollow out", "esvaziar"], ["to give way to", "dar lugar a"], ["influx", "afluxo"], ["to rival", "rivalizar com"], ["to lend credence to", "dar crédito a"], ["to be liable for", "estar sujeito a (pagar)"], ["lodging tax", "taxa de hospedagem"], ["enforcement", "fiscalização"], ["novelty", "novidade"], ["contentious", "controverso"], ["municipal", "municipal"], ["tariff", "tarifa"], ["efficacy", "eficácia"], ["instrument", "instrumento"], ["to smooth peaks", "suavizar picos"], ["granular", "detalhado"], ["structural forces", "forças estruturais"], ["monoculture", "monocultura"], ["to what end", "com que finalidade"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: cidades históricas devem cobrar para que turistas entrem, ou isso transforma um espaço público em um produto?</p><p>Apresente os dois lados, use o caso de Veneza como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should historic cities charge tourists to enter, or does this turn a public space into a product?</p><p>Present both sides, use the Venice case as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether historic cities should charge tourists for entry",
      ex: [
        [
          ["The author describes Venice's dilemma as ___.", ["depending on visitors who are also hollowing it out", "having too few tourists", "lacking museums"], "Depender de visitantes que também a esvaziam.", "Depending on visitors who hollow it out."],
          ["Overnight guests were exempt because ___.", ["they already pay a lodging tax", "they are residents", "they arrive by train"], "Já pagam taxa de hospedagem.", "They already pay a lodging tax."],
          ["The author calls the evaluation of the trial ___.", ["contentious", "simple", "unnecessary"], "Controversa.", "Contentious."],
          ["The 2025 changes yielded more revenue but ___.", ["did not settle the question of efficacy", "ended overtourism", "reduced costs"], "Não resolveram a questão da eficácia.", "Did not settle efficacy."],
          ["The broader lesson is that pricing is ___.", ["an instrument, not a strategy", "the only solution", "useless"], "Um instrumento, não uma estratégia.", "An instrument, not a strategy."],
          ["According to the author, the debate has shifted from whether access may be managed to ___.", ["how and to what end", "who pays", "when to stop tourism"], "Como e com que finalidade.", "How and to what end."]
        ],
        { lines: [
            "Venice is, by the same [[1]], being hollowed out by visitors.",
            "Everyday services have given way [[2]] souvenir shops.",
            "The influx can rival [[3]] exceed the resident population.",
            "This lends credence [[4]] fears about the city's future.",
            "Overnight guests were already liable [[5]] a lodging tax.",
            "The modification yielded more revenue without settling the question [[6]] efficacy.",
            "Pricing is an instrument, [[7]] a strategy.",
            "The question is how, and to what [[8]]."
          ],
          answers: { 1: "token", 2: "to", 3: "or", 4: "to", 5: "for", 6: "of", 7: "not", 8: "end" },
          why: {
            1: ["By the same token.", "By the same token."],
            2: ["Give way to.", "Give way to."],
            3: ["X or Y.", "X or Y."],
            4: ["Lend credence to.", "Lend credence to."],
            5: ["Liable for.", "Liable for."],
            6: ["Question of.", "Question of."],
            7: ["X, not Y.", "X, not Y."],
            8: ["To what end.", "To what end."]
          } },
        { lines: [
            "The dilemma is [[1]] obvious.",
            "There is a huge [[2]] of visitors on peak days.",
            "[[3]] relied on QR codes.",
            "The trial's evaluation was [[4]].",
            "The fee's [[5]] remains unproven.",
            "Venice suffers from a tourism [[6]]."
          ],
          hint: { 1: "STARK", 2: "FLOW", 3: "ENFORCE", 4: "CONTENTION", 5: "EFFICACIOUS", 6: "CULTURE" },
          answers: { 1: "starkly", 2: "influx", 3: "Enforcement", 4: "contentious", 5: "efficacy", 6: "monoculture" },
          why: {
            1: ["Advérbio — starkly.", "Adverb — starkly."],
            2: ["In + flux — influx.", "Influx."],
            3: ["Substantivo — Enforcement.", "Noun — Enforcement."],
            4: ["Adjetivo — contentious.", "Adjective — contentious."],
            5: ["Substantivo — efficacy.", "Noun — efficacy."],
            6: ["Mono- + culture.", "Mono- + culture."]
          } },
        { lines: [
            ["For the same reason, visitors are emptying the city.", "TOKEN", "[[1]], visitors are hollowing out the city."],
            ["Souvenir shops have replaced everyday services.", "WAY", "Everyday services have [[2]] souvenir shops."],
            ["This makes people more likely to believe fears about the city.", "CREDENCE", "This [[3]] fears about the city."],
            ["Overnight guests already had to pay a lodging tax.", "LIABLE", "Overnight guests were already [[4]] tax."],
            ["The question is how, and for what purpose.", "END", "The question is how, and [[5]]."]
          ],
          answers: {
            1: ["By the same token"],
            2: ["given way to"],
            3: ["lends credence to"],
            4: ["liable for a lodging"],
            5: ["to what end"]
          },
          why: {
            1: ["By the same token.", "By the same token."],
            2: ["Give way to.", "Give way to."],
            3: ["Lend credence to.", "Lend credence to."],
            4: ["Liable for.", "Liable for."],
            5: ["To what end.", "To what end."]
          } }
      ]
    }
  }
};
