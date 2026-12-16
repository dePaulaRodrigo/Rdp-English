export default {
  set: "microcredit", area: "empreendedorismo", icon: "🤝", order: 301, year: 1976,
  title: "Small Loans, Big Questions",
  sub: { pt: "O microcrédito, de Muhammad Yunus ao Crediamigo", en: "Microcredit, from Muhammad Yunus to Crediamigo" },
  sum: { pt: "Em 1976, o economista Muhammad Yunus emprestou 27 dólares a 42 mulheres de uma aldeia em Bangladesh. A ideia virou o Grameen Bank e rendeu a ele o Nobel da Paz de 2006. No Brasil, o Crediamigo, do Banco do Nordeste, segue o mesmo modelo de grupos solidários. O texto conta a história e discute o que as pesquisas mostram sobre o impacto real do microcrédito.", en: "In 1976, the economist Muhammad Yunus lent 27 dollars to 42 women in a village in Bangladesh. The idea became the Grameen Bank and earned him the 2006 Nobel Peace Prize. In Brazil, Banco do Nordeste's Crediamigo follows the same model of solidarity groups. The text tells the story and discusses what research shows about the real impact of microcredit." },
  tags: ["entrepreneurship", "empreendedorismo", "microcredit", "microcrédito", "microfinance", "microfinanças", "Grameen Bank", "Muhammad Yunus", "Crediamigo", "Banco do Nordeste", "solidarity group", "grupo solidário", "poverty", "pobreza"],
  pro: "entrepreneur",
  about: "about microcredit",
  vocabCheck: "Check my financial vocabulary: tell me if any term would sound wrong or unusual to an English-speaking entrepreneur or banker, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an economics publication would phrase them.",
  sources: [
    ["NobelPrize.org — Muhammad Yunus and Grameen Bank, Nobel Peace Prize 2006", "https://www.nobelprize.org/prizes/peace/2006/summary/"],
    ["Banerjee, A.; Karlan, D.; Zinman, J. — Six Randomized Evaluations of Microcredit (American Economic Journal: Applied Economics, 2015)", "https://doi.org/10.1257/app.20140287"],
    ["Banco do Nordeste — Crediamigo: estudo sobre emprego e renda (2022)", "https://www.bnb.gov.br/s482-dspace/bitstream/123456789/1457/1/2022_AET_13.pdf"],
    ["Diário do Nordeste — Crediamigo faz 25 anos e foi inspirado em modelo de Bangladesh", "https://diariodonordeste.verdesmares.com.br/negocios/programa-que-traz-lula-ao-ceara-crediamigo-faz-25-anos-e-foi-inspirado-em-modelo-de-bangladesh-1.3411844"],
  ],
  levels: {
    A2: {
      text: `
<h2>Twenty-seven dollars</h2>
<p>In 1976, Muhammad Yunus was an economics professor in Bangladesh. Near his university, he visited a poor village. He met women who made bamboo stools. They borrowed money from a lender to buy bamboo, but the lender asked for a very high interest rate, so the women earned almost nothing.</p>
<p>Yunus lent 27 dollars of his own money to 42 women. With this small amount, they could buy materials and sell their products at a fair price. Later, they paid him back.</p>
<p>Normal banks did not want to lend money to poor people, because they had no guarantees. So Yunus created his own bank, the Grameen Bank. Borrowers met in small groups, and the members of each group helped and encouraged each other to pay. Most borrowers were women. In 2006, Yunus and the Grameen Bank won the Nobel Peace Prize.</p>
<p>Today, there are microcredit programs in many countries. In Brazil, the biggest one is Crediamigo, from Banco do Nordeste, which started in 1998. But does microcredit really end poverty? Studies show that it helps some people, but it is not a magic solution.</p>`,
      vocab: [["economics professor", "professor de economia"], ["village", "aldeia, vilarejo"], ["stool", "banquinho"], ["to borrow", "pegar emprestado"], ["lender", "agiota, credor"], ["interest rate", "taxa de juros"], ["to lend (lent)", "emprestar"], ["fair price", "preço justo"], ["to pay back", "pagar de volta"], ["guarantee", "garantia"], ["borrower", "tomador de empréstimo"], ["to encourage", "incentivar"], ["poverty", "pobreza"], ["magic solution", "solução mágica"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que Yunus fez em 1976? Por que os bancos normais não emprestavam aos pobres? O microcrédito acaba com a pobreza?</p><p>Use o passado: <i>visited, lent, created, won</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what did Yunus do in 1976? Why did normal banks not lend to poor people? Does microcredit end poverty?</p><p>Use the past: <i>visited, lent, created, won</i>.</p>` },
      ex: [
        [
          ["The women in the village made ___.", ["bamboo stools", "clothes", "bread"], "Banquinhos de bambu.", "Bamboo stools."],
          ["The lender asked for a very high ___.", ["interest rate", "salary", "price for bamboo"], "Taxa de juros altíssima.", "A very high interest rate."],
          ["Yunus lent 27 dollars to ___ women.", ["42", "27", "1,000"], "A 42 mulheres.", "To 42 women."],
          ["In the Grameen Bank, borrowers met in ___.", ["small groups", "big offices", "other countries"], "Em pequenos grupos.", "In small groups."],
          ["In Brazil, the biggest microcredit program is ___.", ["Crediamigo", "Grameen Bank", "the Nobel Prize"], "O Crediamigo, do Banco do Nordeste.", "Crediamigo, from Banco do Nordeste."]
        ],
        [
          ["To give someone money that they will pay back later is to ___.", ["lend", "borrow", "earn"], "Lend — emprestar.", "Lend."],
          ["To receive money that you will pay back later is to ___.", ["borrow", "lend", "sell"], "Borrow — pegar emprestado.", "Borrow."],
          ["The extra money you pay for a loan is the ___.", ["interest", "guarantee", "price"], "Interest — juros.", "Interest."],
          ["A small place in the countryside where people live is a ___.", ["village", "bank", "university"], "Village — aldeia.", "Village."],
          ["The situation of being very poor is ___.", ["poverty", "guarantee", "interest"], "Poverty — pobreza.", "Poverty."]
        ],
        { lines: [
            "In 1976, Muhammad Yunus [[1]] 27 dollars to 42 poor women in a village.",
            "Normal banks did not lend to poor people because they had no [[2]]. So Yunus created the Grameen [[3]].",
            "Borrowers met in small [[4]] and helped each other to pay [[5]]. In 2006, Yunus won the Nobel [[6]] Prize."
          ],
          bank: ["lent", "guarantees", "Bank", "groups", "back", "Peace", "borrowed", "jobs", "Economics"],
          answers: { 1: "lent", 2: "guarantees", 3: "Bank", 4: "groups", 5: "back", 6: "Peace" },
          why: {
            1: ["Lend, lent — emprestar.", "Lend, lent."],
            2: ["Guarantees — garantias.", "Guarantees."],
            3: ["Grameen Bank.", "Grameen Bank."],
            4: ["Small groups — pequenos grupos.", "Small groups."],
            5: ["Pay back — pagar de volta.", "Pay back."],
            6: ["Nobel Peace Prize — Nobel da Paz.", "Nobel Peace Prize."]
          } },
        { id: "lend-borrow", title: "Lend or Borrow?",
          ipt: "Escolha a forma certa. Lend = emprestar (dar). Borrow = pegar emprestado (receber). Os dois são irregulares ou regulares de formas diferentes: lend, lent; borrow, borrowed.",
          ien: "Choose the correct form. Lend = give money for a time. Borrow = receive money for a time. Past forms: lend, lent; borrow, borrowed.",
          lines: [
            "The women [[1]] money from a lender to buy bamboo.",
            "Yunus [[2]] them 27 dollars.",
            "Banks did not want to [[3]] money to poor people.",
            "Can I [[4]] your pen, please?",
            "The bank [[5]] money to thousands of women every year."
          ],
          opts: { 1: ["borrowed", "lent", "lend"], 2: ["lent", "borrowed", "lended"], 3: ["lend", "borrow", "lent"], 4: ["borrow", "lend", "lent"], 5: ["lends", "borrows", "lend"] },
          answers: { 1: "borrowed", 2: "lent", 3: "lend", 4: "borrow", 5: "lends" },
          why: {
            1: ["As mulheres receberam — borrowed.", "The women received it — borrowed."],
            2: ["Yunus deu — lent (passado irregular).", "Yunus gave it — lent (irregular past)."],
            3: ["Os bancos dariam — lend.", "Banks would give it — lend."],
            4: ["Eu vou receber a caneta — borrow.", "I will receive the pen — borrow."],
            5: ["O banco dá; sujeito singular — lends.", "The bank gives; singular subject — lends."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Microcredit: lending to the poor</h2>
<p>In 1974, Bangladesh suffered a terrible famine. Muhammad Yunus, a young economist who had studied in the United States, was teaching at Chittagong University. He felt that his economic theories meant little to the hungry people around him, so he started visiting the nearby village of Jobra. There he met women who made bamboo furniture but were trapped by moneylenders who charged enormous interest rates.</p>
<p>In 1976, Yunus lent a total of 27 dollars to 42 villagers. To his surprise, they all repaid the money. When banks refused to lend to the poor without collateral, he began to act as a guarantor himself and, in 1983, transformed the project into an independent institution: the Grameen Bank, which means "village bank".</p>
<p>The Grameen model had several innovations. Instead of collateral, it used social pressure: borrowers formed small groups, and if one member did not pay, the others could not receive new loans. Loans were very small and repaid in weekly installments. The bank also focused on women, who, Yunus argued, were more likely to use the money for their families. In 2006, Yunus and the Grameen Bank shared the Nobel Peace Prize.</p>
<p>The idea spread worldwide. In Brazil, Banco do Nordeste launched Crediamigo in 1998, inspired by the Bangladesh model. It uses solidarity groups and credit agents who visit entrepreneurs, and it is considered the largest microcredit program in South America.</p>
<p>However, more recent research has moderated the enthusiasm. In 2015, a collection of six rigorous studies in different countries found that microcredit had positive effects for some businesses, but did not significantly raise average household incomes or lift most borrowers out of poverty. Microcredit, it seems, is a useful tool, but not a cure for poverty.</p>`,
      vocab: [["famine", "fome coletiva"], ["moneylender", "agiota"], ["to charge interest", "cobrar juros"], ["to repay", "reembolsar, pagar"], ["collateral", "garantia (real)"], ["guarantor", "fiador"], ["social pressure", "pressão social"], ["weekly installment", "parcela semanal"], ["to share a prize", "dividir um prêmio"], ["solidarity group", "grupo solidário"], ["credit agent", "agente de crédito"], ["rigorous", "rigoroso"], ["household income", "renda familiar"], ["to lift out of poverty", "tirar da pobreza"], ["cure", "cura"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como funciona o modelo do Grameen Bank. Termine com a sua opinião: o microcrédito é uma boa política para combater a pobreza no Brasil, ou outras medidas são mais importantes?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how the Grameen Bank model works. End with your opinion: is microcredit a good policy to fight poverty in Brazil, or are other measures more important?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["Yunus started visiting Jobra because ___.", ["he felt his theories meant little to the hungry", "he wanted to open a bank", "the government asked him"], "Sentia que as teorias pouco significavam diante da fome.", "He felt his theories meant little to hungry people."],
          ["The 42 villagers ___.", ["all repaid the money", "never repaid", "repaid half"], "Todos pagaram.", "They all repaid."],
          ["Instead of collateral, Grameen used ___.", ["social pressure in groups", "houses as guarantees", "government money"], "Pressão social nos grupos.", "Social pressure in groups."],
          ["Crediamigo was launched in ___.", ["1998", "1976", "2006"], "Em 1998.", "In 1998."],
          ["The 2015 studies found that microcredit ___.", ["did not significantly raise average incomes", "ended poverty", "had no effect at all"], "Não aumentou significativamente a renda média.", "It did not significantly raise average incomes."]
        ],
        { title: "Finance Vocabulary in Context",
          lines: [
            "Moneylenders charged enormous [[1]] rates.",
            "Banks refused to lend without [[2]].",
            "Grameen loans were repaid in weekly [[3]].",
            "Crediamigo uses solidarity [[4]] and credit agents.",
            "The studies looked at average household [[5]].",
            "Microcredit did not [[6]] most borrowers out of poverty."
          ],
          bank: ["interest", "collateral", "installments", "groups", "incomes", "lift", "salary", "prizes", "push"],
          answers: { 1: "interest", 2: "collateral", 3: "installments", 4: "groups", 5: "incomes", 6: "lift" },
          why: {
            1: ["Interest rates — taxas de juros.", "Interest rates."],
            2: ["Collateral — garantia.", "Collateral."],
            3: ["Installments — parcelas.", "Installments."],
            4: ["Solidarity groups — grupos solidários.", "Solidarity groups."],
            5: ["Household incomes — rendas familiares.", "Household incomes."],
            6: ["Lift out of poverty — tirar da pobreza.", "Lift out of poverty."]
          } },
        { lines: [
            "The famine was a [[1]] experience for the country.",
            "Yunus was [[2]] when all the villagers repaid.",
            "The Grameen model had several [[3]].",
            "Members of a group were [[4]] for each other's loans.",
            "The research was very [[5]].",
            "Microcredit is a useful tool, but its effects are [[6]]."
          ],
          hint: { 1: "TERROR", 2: "SURPRISE", 3: "INNOVATE", 4: "RESPONSIBILITY", 5: "RIGOR", 6: "LIMIT" },
          answers: { 1: "terrible", 2: "surprised", 3: "innovations", 4: "responsible", 5: ["rigorous", "rigourous"], 6: "limited" },
          why: {
            1: ["Adjetivo — terrible.", "Adjective — terrible."],
            2: ["Adjetivo em -ED — surprised (sentimento).", "Adjective in -ED — surprised (feeling)."],
            3: ["Substantivo plural de innovate — innovations.", "Plural noun from innovate — innovations."],
            4: ["Adjetivo de responsibility — responsible.", "Adjective from responsibility — responsible."],
            5: ["Adjetivo de rigor — rigorous.", "Adjective from rigor — rigorous."],
            6: ["Particípio usado como adjetivo — limited.", "Participle used as an adjective — limited."]
          } },
        [
          ["The famine in 1974 seems to have ___.", ["changed Yunus's view of economics", "made him leave Bangladesh", "closed his university"], "Ele passou a questionar as próprias teorias.", "He began to question his own theories."],
          ["Group lending works because ___.", ["members have a reason to make sure others pay", "the groups are very rich", "banks pay the debts"], "Os membros se incentivam a pagar.", "Members encourage each other to pay."],
          ["Yunus focused on women because he believed ___.", ["they used the money for their families", "they were better at business", "men did not want loans"], "Elas usariam o dinheiro na família.", "They would use the money for their families."],
          ["The last paragraph suggests that the early enthusiasm for microcredit was ___.", ["too optimistic", "too negative", "completely correct"], "Otimista demais.", "Too optimistic."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Microcredit: from Nobel Prize to sober evidence</h2>
<p>Few development ideas have enjoyed as much acclaim as microcredit. Its origin story is compelling. In 1976, Muhammad Yunus, an economics professor at Chittagong University, lent the equivalent of 27 dollars from his own pocket to 42 villagers in Jobra, Bangladesh, who had been borrowing at ruinous rates from moneylenders to finance small crafts. Every one of them repaid. Frustrated by commercial banks' refusal to lend to people without collateral, Yunus expanded the experiment, and in 1983 it became the Grameen Bank.</p>
<p>The model overturned conventional banking wisdom. Rather than demanding collateral, Grameen relied on joint liability: borrowers, overwhelmingly women, were organized into small groups whose members could not obtain further credit if any of them defaulted. Loans were tiny, repaid in frequent installments, and accompanied by a set of social commitments. Reported repayment rates of well above 90% seemed to prove that the poor were creditworthy after all. In 2006, Yunus and the Grameen Bank were jointly awarded the Nobel Peace Prize "for their efforts to create economic and social development from below".</p>
<p>The approach was replicated around the world. In Brazil, Banco do Nordeste launched Crediamigo in 1998, explicitly inspired by the Bangladesh experience, combining solidarity groups with credit agents who visit and advise clients. By 2021 it accounted for roughly three-quarters of Brazil's productive microcredit market, making it the largest such program in South America.</p>
<p>As microfinance grew into a global industry, however, economists began testing its claims more rigorously. In 2015, the <i>American Economic Journal: Applied Economics</i> published six randomized evaluations from Bosnia and Herzegovina, Ethiopia, India, Mexico, Mongolia and Morocco. Their findings were sobering: access to microcredit led to modest increases in business activity for some borrowers, but no consistent, significant rise in average household income, consumption or measures of well-being. The researchers did not conclude that microcredit was harmful, but that its benefits were narrower than its champions had claimed. Episodes of over-indebtedness in some markets, where commercial lenders expanded aggressively, reinforced the case for prudence.</p>`,
      vocab: [["acclaim", "aclamação, elogio"], ["compelling", "convincente, cativante"], ["ruinous rates", "juros ruinosos"], ["crafts", "artesanato"], ["conventional wisdom", "senso comum, ideia estabelecida"], ["joint liability", "responsabilidade solidária"], ["overwhelmingly", "em grande maioria"], ["to default", "ficar inadimplente"], ["creditworthy", "digno de crédito"], ["from below", "de baixo para cima"], ["to replicate", "replicar"], ["to account for", "representar"], ["randomized evaluation", "avaliação randomizada"], ["sobering", "que traz à realidade"], ["consumption", "consumo"], ["well-being", "bem-estar"], ["champion", "defensor"], ["over-indebtedness", "superendividamento"], ["prudence", "prudência"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique o modelo do Grameen Bank e o que as avaliações de 2015 descobriram.</li><li>Dê a sua opinião: se o microcrédito não aumenta a renda média, ainda vale a pena oferecê-lo? Para quem?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain the Grameen Bank model and what the 2015 evaluations found.</li><li>Give your opinion: if microcredit does not raise average income, is it still worth offering? To whom?</li></ol>` },
      ex: [
        [
          ["The villagers in Jobra had been borrowing from moneylenders ___.", ["at extremely high rates", "without interest", "from commercial banks"], "A juros ruinosos.", "At ruinous rates."],
          ["Joint liability means that ___.", ["group members are affected if one of them defaults", "the bank pays all debts", "only men can borrow"], "Se alguém não paga, o grupo é afetado.", "If one defaults, the group is affected."],
          ["High repayment rates seemed to show that ___.", ["poor people were good borrowers", "interest rates were low", "banks were generous"], "Os pobres eram bons pagadores.", "The poor were creditworthy."],
          ["Crediamigo's share of the market in 2021 was about ___.", ["three-quarters", "one-quarter", "half"], "Cerca de três quartos.", "About three-quarters."],
          ["The researchers concluded that microcredit ___.", ["had narrower benefits than claimed", "was harmful", "solved poverty"], "Benefícios mais restritos do que se dizia.", "Narrower benefits than claimed."]
        ],
        { lines: [
            "Few development ideas have enjoyed as much acclaim [[1]] microcredit.",
            "He lent 27 dollars [[2]] his own pocket.",
            "Every one of [[3]] repaid.",
            "Grameen relied [[4]] joint liability rather than collateral.",
            "Members could not obtain further credit [[5]] any of them defaulted.",
            "The poor were creditworthy [[6]] all.",
            "Crediamigo was explicitly inspired [[7]] the Bangladesh experience.",
            "Over-indebtedness reinforced the case [[8]] prudence."
          ],
          answers: { 1: "as", 2: "from", 3: "them", 4: "on", 5: "if", 6: "after", 7: "by", 8: "for" },
          why: {
            1: ["As much... as.", "As much... as."],
            2: ["From one's own pocket — do próprio bolso.", "From one's own pocket."],
            3: ["Every one of them — cada um deles.", "Every one of them."],
            4: ["Rely on.", "Rely on."],
            5: ["If — se.", "If."],
            6: ["After all — afinal.", "After all."],
            7: ["Inspired by.", "Inspired by."],
            8: ["The case for — os argumentos a favor de.", "The case for."]
          } },
        { lines: [
            "The origin story of microcredit is very [[1]].",
            "Commercial banks [[2]] to lend to the poor.",
            "Borrowers were [[3]] women.",
            "The evidence was [[4]].",
            "Researchers found no [[5]] rise in income.",
            "Some lenders expanded [[6]]."
          ],
          hint: { 1: "COMPEL", 2: "REFUSAL", 3: "OVERWHELM", 4: "SOBER", 5: "SIGNIFY", 6: "AGGRESSION" },
          answers: { 1: "compelling", 2: "refused", 3: "overwhelmingly", 4: "sobering", 5: "significant", 6: "aggressively" },
          why: {
            1: ["Adjetivo em -ING — compelling.", "Adjective in -ING — compelling."],
            2: ["Verbo de refusal, no passado — refused.", "Verb from refusal, past — refused."],
            3: ["Advérbio — overwhelmingly.", "Adverb — overwhelmingly."],
            4: ["Adjetivo em -ING — sobering.", "Adjective in -ING — sobering."],
            5: ["Adjetivo de signify — significant.", "Adjective from signify — significant."],
            6: ["Advérbio de aggression — aggressively.", "Adverb from aggression — aggressively."]
          } },
        { lines: [
            ["Commercial banks refused to lend to people who had no collateral.", "WITHOUT", "Commercial banks refused to lend to [[1]]."],
            ["Most of the borrowers were women.", "OVERWHELMINGLY", "The borrowers were [[2]]."],
            ["Yunus and the Grameen Bank shared the Nobel Peace Prize.", "JOINTLY", "Yunus and the Grameen Bank [[3]] the Nobel Peace Prize."],
            ["Crediamigo had about 75% of the market in 2021.", "ACCOUNTED", "In 2021, Crediamigo [[4]] three-quarters of the market."],
            ["The benefits were not as broad as its champions had claimed.", "NARROWER", "The benefits were [[5]] champions had claimed."]
          ],
          answers: {
            1: ["people without collateral", "anyone without collateral", "borrowers without collateral"],
            2: ["overwhelmingly women"],
            3: ["were jointly awarded", "jointly received", "jointly won"],
            4: ["accounted for roughly", "accounted for about", "accounted for around"],
            5: ["narrower than its"]
          },
          why: {
            1: ["Without + substantivo — sem.", "Without + noun."],
            2: ["Advérbio + substantivo — overwhelmingly women.", "Adverb + noun — overwhelmingly women."],
            3: ["Jointly — conjuntamente.", "Jointly — together."],
            4: ["Account for — representar.", "Account for — make up."],
            5: ["Comparativo — narrower than.", "Comparative — narrower than."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The rise and recalibration of microcredit</h2>
<p>Microcredit offers a case study in how a compelling idea travels from village experiment to global orthodoxy — and how evidence can later recalibrate it. Its founding narrative is well known. In 1976, Muhammad Yunus, then teaching economics at Chittagong University, lent about 27 dollars of his own money to 42 residents of Jobra who were financing small crafts through moneylenders at exorbitant rates. All repaid. From this he drew a radical conclusion: the poor were not uncreditworthy, they were simply excluded by banking practices designed for those with collateral. The Grameen Bank, incorporated in 1983, institutionalized an alternative built on small loans, frequent repayment and joint liability within groups of mostly female borrowers.</p>
<p>The model's apparent success, including repayment rates reported above 95%, helped turn microfinance into a cause célèbre. It was championed by donors and governments, enshrined in the United Nations' International Year of Microcredit in 2005, and crowned the following year when Yunus and Grameen shared the Nobel Peace Prize. In Brazil, Banco do Nordeste's Crediamigo, launched in 1998 and modelled explicitly on Bangladesh, adapted the approach to the urban informal economy of the Northeast, combining solidarity groups with credit agents who assess and accompany clients; it now dominates the country's productive microcredit sector.</p>
<p>The intellectual tide began to turn as randomized controlled trials became the standard tool of development economics. In 2015, six such evaluations — conducted in Bosnia and Herzegovina, Ethiopia, India, Mexico, Mongolia and Morocco and published together in the <i>American Economic Journal: Applied Economics</i> — delivered a deliberately understated verdict. Expanded access to credit tended to increase business investment and scale for some borrowers, particularly those who already ran businesses, but produced no consistent, statistically significant gains in average household income, consumption or broader welfare. The editors' conclusion was that microcredit's effects were "modestly positive, but not transformative". Meanwhile, episodes of over-indebtedness in markets where profit-driven lenders expanded rapidly showed that the same instrument could harm vulnerable households when loans outpaced borrowers' capacity to repay.</p>
<p>None of this amounts to a refutation. Access to credit appears to give households greater flexibility in managing risk and smoothing consumption, and some entrepreneurs clearly benefit. What the evidence undermines is the grander claim that small loans could, on their own, lift the poor out of poverty. The lesson extends beyond microfinance: a policy can be genuinely useful and still fail to live up to the expectations attached to it, and those expectations, once inflated, can distort how resources are allocated.</p>`,
      vocab: [["to recalibrate", "recalibrar"], ["orthodoxy", "ortodoxia"], ["exorbitant", "exorbitante"], ["uncreditworthy", "sem capacidade de crédito"], ["to incorporate", "constituir (empresa)"], ["cause célèbre", "causa célebre"], ["to enshrine", "consagrar"], ["to crown", "coroar"], ["informal economy", "economia informal"], ["the tide turns", "a maré muda"], ["understated", "comedido, discreto"], ["verdict", "veredito"], ["welfare", "bem-estar"], ["transformative", "transformador"], ["profit-driven", "movido pelo lucro"], ["to outpace", "superar, ultrapassar"], ["refutation", "refutação"], ["to smooth consumption", "suavizar o consumo"], ["to live up to", "corresponder a"], ["inflated", "inflado, exagerado"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: uma política pública que é \"modestamente positiva, mas não transformadora\" merece investimento do governo? Use o microcrédito como exemplo e, se quiser, compare com outra política brasileira.</p><p>Considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: does a public policy that is "modestly positive, but not transformative" deserve government investment? Use microcredit as your example and, if you like, compare it with another Brazilian policy.</p><p>Address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether a policy that is modestly positive but not transformative, such as microcredit, deserves government investment",
      ex: [
        [
          ["Yunus's \"radical conclusion\" was that the poor ___.", ["were excluded by banking practices, not uncreditworthy", "did not need credit", "should save instead of borrowing"], "Eram excluídos pelas práticas bancárias.", "They were excluded by banking practices."],
          ["The phrase \"cause célèbre\" suggests that microfinance became ___.", ["widely celebrated and promoted", "illegal", "forgotten"], "Amplamente celebrada.", "Widely celebrated."],
          ["Crediamigo adapted the model to ___.", ["the urban informal economy of the Northeast", "rural Bangladesh", "large companies"], "Economia informal urbana do Nordeste.", "The urban informal economy of the Northeast."],
          ["According to the 2015 evaluations, the people who benefited most were ___.", ["those who already ran businesses", "the poorest households", "people without businesses"], "Quem já tinha negócio.", "Those who already ran businesses."],
          ["The author's view is that the evidence ___.", ["undermines the grand claim, not the idea itself", "proves microcredit is useless", "confirms all the early claims"], "Mina a grande promessa, não a ideia.", "It undermines the grand claim, not the idea."],
          ["The final lesson is that inflated expectations ___.", ["can distort how resources are allocated", "always help policies", "are rare"], "Distorcem a alocação de recursos.", "They distort resource allocation."]
        ],
        { lines: [
            "Microcredit offers a case study in how a compelling idea travels from village experiment [[1]] global orthodoxy.",
            "He lent about 27 dollars of his own money to 42 residents, all of [[2]] repaid.",
            "The poor were not uncreditworthy; they were [[3]] excluded by banking practices.",
            "The model's success helped turn microfinance [[4]] a cause célèbre.",
            "The intellectual tide began to [[5]] as randomized trials became standard.",
            "Effects were \"modestly positive, but not transformative\", [[6]] to the editors.",
            "Loans sometimes outpaced borrowers' capacity [[7]] repay.",
            "A policy can be useful and still fail to live up [[8]] the expectations attached to it."
          ],
          answers: { 1: "to", 2: "whom", 3: "simply", 4: "into", 5: "turn", 6: "according", 7: "to", 8: "to" },
          why: {
            1: ["From X to Y.", "From X to Y."],
            2: ["All of whom — todos os quais.", "All of whom."],
            3: ["Simply — simplesmente.", "Simply."],
            4: ["Turn X into Y.", "Turn X into Y."],
            5: ["The tide began to turn — a maré começou a mudar.", "The tide began to turn."],
            6: ["According to.", "According to."],
            7: ["Capacity to + verbo.", "Capacity to + verb."],
            8: ["Live up to — corresponder a.", "Live up to."]
          } },
        { lines: [
            "Moneylenders charged [[1]] rates.",
            "The Grameen Bank [[2]] an alternative model.",
            "The verdict was deliberately [[3]].",
            "There were no [[4]] significant gains in income.",
            "Over-[[5]] harmed some vulnerable households.",
            "The evidence is not a [[6]] of microcredit."
          ],
          hint: { 1: "EXORBITANCE", 2: "INSTITUTION", 3: "STATE", 4: "STATISTICS", 5: "DEBT", 6: "REFUTE" },
          answers: { 1: "exorbitant", 2: ["institutionalized", "institutionalised"], 3: "understated", 4: "statistically", 5: ["indebtedness", "-indebtedness"], 6: "refutation" },
          why: {
            1: ["Adjetivo de exorbitance — exorbitant.", "Adjective from exorbitance — exorbitant."],
            2: ["Verbo de institution, passado — institutionalized.", "Verb from institution, past — institutionalized."],
            3: ["Under- + stated — understated.", "Under- + stated — understated."],
            4: ["Advérbio de statistics — statistically.", "Adverb from statistics — statistically."],
            5: ["In- + debt + -ed + -ness — indebtedness.", "In- + debt + -ed + -ness — indebtedness."],
            6: ["Substantivo de refute — refutation.", "Noun from refute — refutation."]
          } },
        { lines: [
            ["The poor had been shut out by banking practices.", "EXCLUDED", "The poor [[1]] banking practices."],
            ["Donors and governments strongly supported microcredit.", "CHAMPIONED", "Microcredit [[2]] donors and governments."],
            ["Average income did not rise consistently.", "CONSISTENT", "There was [[3]] in average income."],
            ["Loans sometimes grew faster than borrowers' ability to repay.", "OUTPACED", "Loans sometimes [[4]] to repay."],
            ["None of this proves that microcredit is wrong.", "AMOUNT", "None of this [[5]] refutation."]
          ],
          answers: {
            1: ["had been excluded by"],
            2: ["was championed by"],
            3: ["no consistent rise", "no consistent increase", "no consistent growth"],
            4: ["outpaced borrowers' capacity", "outpaced borrowers' ability"],
            5: ["amounts to a"]
          },
          why: {
            1: ["Past perfect passivo — had been excluded by.", "Past perfect passive — had been excluded by."],
            2: ["Passiva — was championed by.", "Passive — was championed by."],
            3: ["No consistent + substantivo — nenhum aumento consistente.", "No consistent + noun."],
            4: ["Outpace — superar.", "Outpace — grow faster than."],
            5: ["Amount to — equivaler a.", "Amount to."]
          } }
      ]
    }
  }
};
