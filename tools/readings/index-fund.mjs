export default {
  set: "index-fund", area: "financas", icon: "📈", order: 391, year: 1976,
  title: "Bogle's Folly",
  sub: { pt: "O primeiro fundo de índice para o público (1976) e a ascensão do investimento passivo", en: "The first index fund for the public (1976) and the rise of passive investing" },
  sum: { pt: "Em 1976, John Bogle lançou um fundo que não tentava escolher as melhores ações: apenas comprava as empresas do índice S&P 500, com custo baixo. A estreia foi um fracasso — arrecadou menos de um décimo da meta — e o mercado chamou a ideia de \"loucura do Bogle\". Meio século depois, os fundos passivos já têm mais dinheiro nos EUA do que os ativos.", en: "In 1976, John Bogle launched a fund that did not try to pick the best stocks: it simply bought the companies in the S&P 500 index, at low cost. The launch was a failure — it raised less than a tenth of its target — and Wall Street called the idea \"Bogle's folly\". Half a century later, passive funds hold more money in the US than active ones." },
  tags: ["finance", "finanças", "investing", "investimentos", "index fund", "fundo de índice", "passive investing", "investimento passivo", "S&P 500", "Vanguard", "Bogle", "mutual fund", "fundo mútuo", "fees", "taxas", "ETF"],
  pro: "financial advisor",
  about: "about index funds and passive investing",
  vocabCheck: "Check my finance vocabulary: tell me if any term would sound wrong or unusual to an English-speaking financial advisor, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a financial publication would phrase them.",
  sources: [
    ["50th anniversary of First Index Investment Trust — news release (Vanguard, Aug. 31, 2026)", "https://corporate.vanguard.com/content/corporatesite/us/en/corp/who-we-are/pressroom/press-release-50th-anniversary-vanguard-500-index-fund-083126.html"],
    ["The Index Fund Turns 50: How Jack Bogle Changed Investing Forever (Morningstar)", "https://www.morningstar.com/funds/index-fund-turns-50-how-jack-bogle-changed-investing-forever"],
    ["Paul Samuelson and the Birth of the Index Fund (Macmillan Learning, economics blog)", "https://community.macmillanlearning.com/t5/economics-blog/paul-samuelson-and-the-birth-of-the-index-fund/m-p/3279"],
    ["Index Funds Have Officially Won (Morningstar)", "https://www.morningstar.com/columns/rekenthaler-report/index-funds-have-officially-won"],
  ],
  levels: {
    A2: {
      text: `
<h2>A fund that doesn't try to win</h2>
<p>Most investment funds have managers. These managers study companies and try to choose the best stocks. They want to do better than the market. But this work is expensive, and the investors pay for it with fees every year.</p>
<p>John Bogle, an American businessman, had a different idea. Why not just buy all the big companies in the market, in the same proportions as an index like the S&P 500? This kind of fund doesn't need expensive managers, so the fees are very low. It doesn't try to beat the market — it simply follows it.</p>
<p>On August 31, 1976, Bogle's company, Vanguard, started the first index fund for normal investors. He wanted to collect $150 million, but he got only $11.3 million. With that money, the fund could buy only 280 of the 500 companies in the index. People on Wall Street laughed and called it "Bogle's folly" — a crazy idea.</p>
<p>But the idea worked. Over many years, low fees made a big difference, and many active managers did not beat the index. According to Vanguard, $10,000 invested in the fund in 1976 became more than $2.4 million by 2026. Today, in the United States, there is more money in passive funds like this than in active funds.</p>`,
      vocab: [["investment fund", "fundo de investimento"], ["manager", "gestor"], ["stock", "ação"], ["market", "mercado"], ["expensive", "caro"], ["investor", "investidor"], ["fee", "taxa"], ["proportion", "proporção"], ["index", "índice"], ["to beat", "vencer, superar"], ["to follow", "seguir, acompanhar"], ["to collect", "arrecadar"], ["folly", "loucura, insensatez"], ["to invest", "investir"], ["passive", "passivo"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: qual é a diferença entre um fundo ativo e um fundo de índice? Por que as pessoas riram da ideia de Bogle? Você prefere tentar \"vencer o mercado\" ou apenas acompanhá-lo? Por quê?</p><p>Use o presente simples para explicar e o passado simples para a história.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what is the difference between an active fund and an index fund? Why did people laugh at Bogle's idea? Would you prefer to try to "beat the market" or just follow it? Why?</p><p>Use the present simple to explain and the past simple for the story.</p>` },
      ex: [
        [
          ["Managers of active funds try to ___.", ["choose the best stocks", "follow the index", "lower all fees"], "Escolher as melhores ações.", "Choose the best stocks."],
          ["An index fund has low fees because ___.", ["it doesn't need expensive managers", "the government pays", "it buys few stocks"], "Não precisa de gestores caros.", "It doesn't need expensive managers."],
          ["Bogle wanted to collect ___.", ["$150 million", "$11.3 million", "$2.4 million"], "150 milhões.", "$150 million."],
          ["At the start, the fund could buy ___.", ["only 280 of the 500 companies", "all 500 companies", "only 28 companies"], "Só 280 das 500.", "Only 280 of the 500."],
          ["\"Bogle's folly\" means people thought the idea was ___.", ["crazy", "brilliant", "illegal"], "Uma loucura.", "Crazy."]
        ],
        [
          ["A small part of a company you can buy is a ___.", ["stock", "fee", "manager"], "Stock — ação.", "Stock."],
          ["Money you pay for a service every year is a ___.", ["fee", "folly", "market"], "Fee — taxa.", "Fee."],
          ["To do better than someone is to ___ them.", ["beat", "follow", "collect"], "Beat — superar.", "Beat."],
          ["A person who puts money in a fund is an ___.", ["investor", "index", "employee"], "Investor — investidor.", "Investor."],
          ["A list that measures a group of stocks, like the S&P 500, is an ___.", ["index", "invoice", "income"], "Index — índice.", "Index."]
        ],
        { lines: [
            "Active managers try to [[1]] the market.",
            "An index fund simply [[2]] the market, and its [[3]] are low.",
            "In 1976, Bogle's fund collected only $11.3 million, and people called it a [[4]].",
            "But over many years, low fees made a big [[5]]. Today, [[6]] funds have more money than active funds in the US."
          ],
          bank: ["beat", "follows", "fees", "folly", "difference", "passive", "lose", "salaries", "mistake"],
          answers: { 1: "beat", 2: "follows", 3: "fees", 4: "folly", 5: "difference", 6: "passive" },
          why: {
            1: ["Beat the market — superar o mercado.", "Beat the market."],
            2: ["He/she/it: follows.", "He/she/it: follows."],
            3: ["Fees — taxas.", "Fees."],
            4: ["Folly — loucura.", "Folly."],
            5: ["Make a difference — fazer diferença.", "Make a difference."],
            6: ["Passive funds — fundos passivos.", "Passive funds."]
          } },
        { id: "numbers-money", title: "Talking About Numbers and Money",
          ipt: "Escolha a forma correta. Em inglês, million não vai para o plural depois de um número (11 million), e usamos ponto para decimais (11.3).",
          ien: "Choose the correct form. In English, million has no plural after a number (11 million), and we use a point for decimals (11.3).",
          lines: [
            "Bogle wanted to collect 150 [[1]] dollars.",
            "He collected only $11.3 [[2]].",
            "The fund bought 280 [[3]] the 500 companies.",
            "$10,000 became more [[4]] $2.4 million.",
            "[[5]] of millions of people invest in index funds today."
          ],
          opts: { 1: ["million", "millions", "millions of"], 2: ["million", "millions", "of million"], 3: ["of", "from", "in"], 4: ["than", "that", "then"], 5: ["Hundreds", "Hundred", "Hundreds of of"] },
          answers: { 1: "million", 2: "million", 3: "of", 4: "than", 5: "Hundreds" },
          why: {
            1: ["Número + million (sem -s).", "Number + million (no -s)."],
            2: ["$11.3 million — sem -s.", "$11.3 million — no -s."],
            3: ["280 of the 500.", "280 of the 500."],
            4: ["More than.", "More than."],
            5: ["Hundreds of millions — sem número antes, usa -s.", "No number before: hundreds of."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Bogle's folly: the birth of the index fund</h2>
<p>For most of the twentieth century, investing in a mutual fund meant paying a professional manager to pick stocks. The promise was simple: an expert would choose better investments than an ordinary person could. But research in the 1960s and early 1970s began to question that promise. Many studies showed that, after fees, the average professional manager did not beat the market. In 1974, the economist Paul Samuelson even challenged the industry to create a fund that simply copied a broad market index.</p>
<p>John Bogle accepted the challenge. He had founded the Vanguard Group in 1974, with an unusual structure: the company was owned by its funds, and therefore by the funds' investors, which meant it had a reason to keep costs low. On August 31, 1976, Vanguard launched the First Index Investment Trust, designed to track the S&P 500 index of large American companies. Instead of trying to find winners, it would hold the companies in the index and accept the market's return, minus very small costs.</p>
<p>The launch was a disappointment. Bogle had hoped to raise $150 million, but the offering brought in just $11.3 million — not enough to buy all 500 stocks in the index. Competitors mocked the fund as "Bogle's folly", and some even called indexing "un-American", as if accepting average returns meant giving up. Samuelson, however, welcomed it in his magazine column.</p>
<p>Slowly, the numbers made the argument. Because costs compound over time, a fund that charges much less can end up far ahead after decades. The fund, later renamed the Vanguard 500 Index Fund, grew enormously, and competitors eventually launched their own index products, including exchange-traded funds (ETFs). By the start of 2024, according to Morningstar, passive funds in the United States held more assets than actively managed ones.</p>`,
      vocab: [["mutual fund", "fundo mútuo"], ["to pick stocks", "escolher ações"], ["average", "médio, média"], ["broad", "amplo"], ["to found", "fundar"], ["structure", "estrutura"], ["to track", "acompanhar, replicar"], ["return", "retorno, rentabilidade"], ["disappointment", "decepção"], ["to raise (money)", "captar (dinheiro)"], ["offering", "oferta (de cotas)"], ["to mock", "zombar"], ["to welcome", "acolher, aplaudir"], ["to compound", "acumular (juros compostos)"], ["to charge", "cobrar"], ["exchange-traded fund (ETF)", "fundo negociado em bolsa"], ["assets", "ativos, patrimônio"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que a ideia de Bogle parecia estranha em 1976 e por que ela acabou funcionando. Termine com uma reflexão: no Brasil, as pessoas conhecem bem os fundos de índice e os ETFs? Por quê?</p><p>Dica: use conectores como <i>at first, however, over time, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Bogle's idea seemed strange in 1976 and why it eventually worked. End with a reflection: in Brazil, do people know index funds and ETFs well? Why?</p><p>Tip: use linking words such as <i>at first, however, over time, as a result</i>.</p>` },
      ex: [
        [
          ["Research in the 1960s and 1970s showed that the average manager, after fees, ___.", ["did not beat the market", "always beat the market", "lost all the money"], "Não superava o mercado.", "Did not beat the market."],
          ["Paul Samuelson challenged the industry to ___.", ["create a fund that copied a market index", "stop charging fees", "close all mutual funds"], "Criar um fundo que copiasse um índice.", "Create a fund copying an index."],
          ["Vanguard had a reason to keep costs low because ___.", ["it was owned by its funds' investors", "the government required it", "it had no employees"], "Era dos investidores dos fundos.", "It was owned by the funds' investors."],
          ["Some critics called indexing \"un-American\" because ___.", ["accepting average returns seemed like giving up", "it was invented abroad", "it was illegal"], "Aceitar a média parecia desistir.", "Accepting average seemed like giving up."],
          ["According to Morningstar, by the start of 2024 ___.", ["passive funds held more assets than active ones in the US", "index funds had disappeared", "ETFs were banned"], "Passivos superaram ativos nos EUA.", "Passive overtook active in the US."]
        ],
        { title: "Investment Vocabulary in Context",
          lines: [
            "Active managers try to [[1]] stocks that will do well.",
            "The fund was designed to [[2]] the S&P 500.",
            "It accepted the market's [[3]], minus small costs.",
            "Bogle hoped to [[4]] $150 million.",
            "Costs [[5]] over time, so low fees matter.",
            "Today there are many exchange-[[6]] funds."
          ],
          bank: ["pick", "track", "return", "raise", "compound", "traded", "sell", "salary", "borrow"],
          answers: { 1: "pick", 2: "track", 3: "return", 4: "raise", 5: "compound", 6: "traded" },
          why: {
            1: ["Pick stocks — escolher ações.", "Pick stocks."],
            2: ["Track an index — replicar um índice.", "Track an index."],
            3: ["The market's return — o retorno do mercado.", "The market's return."],
            4: ["Raise money — captar.", "Raise money."],
            5: ["Compound — acumular.", "Compound."],
            6: ["Exchange-traded — negociado em bolsa.", "Exchange-traded."]
          } },
        { lines: [
            "An expert would choose better [[1]] than an ordinary person.",
            "Vanguard had an [[2]] structure.",
            "The launch was a big [[3]].",
            "Competitors [[4]] laughed at the fund.",
            "Bogle believed that low costs were [[5]].",
            "The fund grew [[6]]."
          ],
          hint: { 1: "INVEST", 2: "USUAL", 3: "DISAPPOINT", 4: "OPEN", 5: "ESSENCE", 6: "ENORMOUS" },
          answers: { 1: "investments", 2: "unusual", 3: "disappointment", 4: "openly", 5: "essential", 6: "enormously" },
          why: {
            1: ["Substantivo plural — investments.", "Plural noun — investments."],
            2: ["Un- + usual — unusual.", "Un- + usual — unusual."],
            3: ["Substantivo de disappoint — disappointment.", "Noun from disappoint — disappointment."],
            4: ["Advérbio de open — openly.", "Adverb from open — openly."],
            5: ["Adjetivo de essence — essential.", "Adjective from essence — essential."],
            6: ["Advérbio de enormous — enormously.", "Adverb from enormous — enormously."]
          } },
        [
          ["Samuelson's welcome suggests that ___.", ["some respected economists supported the idea", "everyone hated the fund", "he worked for Vanguard"], "Alguns economistas respeitados apoiavam a ideia.", "Some respected economists supported it."],
          ["The fund could not buy all 500 stocks at first because ___.", ["it had raised too little money", "the law did not allow it", "some companies refused"], "Captou pouco dinheiro.", "It raised too little money."],
          ["\"The numbers made the argument\" means that ___.", ["results over time proved Bogle right", "Bogle wrote many books", "prices went down"], "Os resultados provaram que ele tinha razão.", "Results proved Bogle right."],
          ["Competitors launched their own index products probably because ___.", ["investors were moving money to them", "Bogle forced them", "active funds became illegal"], "Os investidores migravam para eles.", "Investors were moving money there."]
        ]
      ]
    },
    B2: {
      text: `
<h2>From folly to orthodoxy: the index fund at fifty</h2>
<p>When Vanguard opened the First Index Investment Trust to the public on August 31, 1976, few on Wall Street took it seriously. The premise ran against the industry's entire business model. Mutual funds sold expertise: highly paid managers who promised to identify undervalued companies and outperform the market. Bogle's fund promised the opposite — to own the 500 stocks of the S&P 500 in proportion to their size, accept whatever the market delivered and charge as little as possible for doing so.</p>
<p>The intellectual groundwork had been laid by academic finance. The efficient-market hypothesis held that prices already reflect available information, making consistent outperformance difficult; studies of fund returns found that, once fees were deducted, the typical manager lagged the index. In a 1974 essay, Paul Samuelson had gone further, urging someone to set up a low-cost fund that simply tracked a broad index. Bogle, who had founded Vanguard that year with a mutual ownership structure that gave it no outside shareholders to satisfy, was unusually well placed to answer.</p>
<p>The market's verdict was initially harsh. The underwriters had aimed for $150 million; they raised $11.3 million, so little that the fund could initially buy only 280 of the index's 500 stocks. Rivals derided it as "Bogle's folly", and critics implied that no serious investor would settle for being average. Yet the arithmetic was relentless. Before costs, investors as a whole earn the market's return; after costs, the average actively managed dollar must therefore trail it. A difference of one or two percentage points a year, compounded over decades, can separate a comfortable retirement from a modest one.</p>
<p>Half a century later, the outsider has become the establishment. Index mutual funds and ETFs now hold more assets in the United States than active funds, and fee levels across the industry have fallen sharply. Success, however, has raised new questions. Critics worry that if most money is invested passively, fewer investors will be doing the research that sets prices, and that a handful of giant index providers now hold large voting stakes in nearly every listed company. Defenders respond that active traders still determine prices at the margin and that low-cost diversification has been among the most valuable financial innovations for ordinary savers.</p>`,
      vocab: [["orthodoxy", "ortodoxia, padrão aceito"], ["premise", "premissa"], ["undervalued", "subavaliado"], ["to outperform", "superar (em desempenho)"], ["groundwork", "base, alicerce"], ["efficient-market hypothesis", "hipótese dos mercados eficientes"], ["to deduct", "deduzir"], ["to lag", "ficar atrás de"], ["to urge", "exortar, insistir"], ["shareholder", "acionista"], ["well placed", "em boa posição"], ["underwriter", "coordenador da oferta"], ["to deride", "ridicularizar"], ["to settle for", "contentar-se com"], ["relentless", "implacável"], ["to trail", "ficar atrás"], ["establishment", "o sistema estabelecido"], ["voting stake", "participação com direito a voto"], ["at the margin", "na margem"], ["diversification", "diversificação"], ["saver", "poupador"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique o \"argumento aritmético\" a favor dos fundos de índice, com as suas palavras.</li><li>Discuta uma das críticas do último parágrafo (formação de preços ou concentração de votos). Ela é preocupante? Justifique.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain the "arithmetic argument" for index funds in your own words.</li><li>Discuss one of the criticisms in the last paragraph (price discovery or concentrated voting power). Is it a real concern? Explain your view.</li></ol>` },
      ex: [
        [
          ["Bogle's fund ran against the industry's business model because the industry sold ___.", ["expertise in picking stocks", "index products", "insurance"], "Expertise na escolha de ações.", "Expertise in picking stocks."],
          ["The efficient-market hypothesis says that prices ___.", ["already reflect available information", "are always wrong", "are set by the government"], "Já refletem a informação disponível.", "Already reflect available information."],
          ["Vanguard was well placed because ___.", ["it had no outside shareholders to satisfy", "it was the largest fund company", "Samuelson owned it"], "Não tinha acionistas externos.", "It had no outside shareholders."],
          ["The \"arithmetic\" argument is that, after costs, ___.", ["the average active dollar must trail the market", "active funds always win", "index funds lose money"], "O dólar ativo médio fica atrás.", "The average active dollar trails."],
          ["One criticism of passive investing is that ___.", ["a few index providers hold large voting stakes", "fees are too high", "ETFs are illegal"], "Poucos gestores concentram votos.", "A few providers hold large voting stakes."]
        ],
        { lines: [
            "The premise ran [[1]] the industry's business model.",
            "It promised to accept [[2]] the market delivered.",
            "The groundwork had been laid [[3]] academic finance.",
            "Samuelson had gone further, urging someone to set [[4]] a low-cost fund.",
            "The fund raised so [[5]] that it could buy only 280 stocks.",
            "No one would settle [[6]] being average.",
            "A difference of one or two points, compounded [[7]] decades, matters.",
            "Active traders still determine prices at the [[8]]."
          ],
          answers: { 1: "against", 2: "whatever", 3: "by", 4: "up", 5: "little", 6: "for", 7: "over", 8: "margin" },
          why: {
            1: ["Run against — ir contra.", "Run against."],
            2: ["Whatever — o que quer que.", "Whatever."],
            3: ["Passiva: laid by.", "Passive: laid by."],
            4: ["Set up — criar, montar.", "Set up."],
            5: ["So little that.", "So little that."],
            6: ["Settle for — contentar-se com.", "Settle for."],
            7: ["Over decades — ao longo de décadas.", "Over decades."],
            8: ["At the margin — na margem.", "At the margin."]
          } },
        { lines: [
            "Managers promised to find [[1]] companies.",
            "Consistent [[2]] is difficult.",
            "The typical manager lagged the index once fees were [[3]].",
            "Bogle founded Vanguard with a [[4]] ownership structure.",
            "The industry's fee levels have fallen [[5]].",
            "Low-cost [[6]] has helped ordinary savers."
          ],
          hint: { 1: "VALUE", 2: "PERFORM", 3: "DEDUCTION", 4: "MUTUALLY", 5: "SHARP", 6: "DIVERSE" },
          answers: { 1: "undervalued", 2: "outperformance", 3: "deducted", 4: "mutual", 5: "sharply", 6: "diversification" },
          why: {
            1: ["Under- + value + -d — undervalued.", "Under- + value + -d — undervalued."],
            2: ["Out- + perform + -ance — outperformance.", "Out- + perform + -ance — outperformance."],
            3: ["Verbo deduct, particípio — deducted.", "Verb deduct, participle — deducted."],
            4: ["Adjetivo de mutually — mutual.", "Adjective from mutually — mutual."],
            5: ["Advérbio de sharp — sharply.", "Adverb from sharp — sharply."],
            6: ["Substantivo de diversify — diversification.", "Noun from diversify — diversification."]
          } },
        { lines: [
            ["The idea contradicted the industry's business model.", "RAN", "The idea [[1]] the industry's business model."],
            ["Academic finance had prepared the intellectual basis.", "LAID", "The intellectual groundwork [[2]] academic finance."],
            ["Samuelson asked someone to create a low-cost fund.", "SET", "Samuelson urged someone [[3]] a low-cost fund."],
            ["Nobody would accept being merely average.", "SETTLE", "Nobody would [[4]] being merely average."],
            ["The average active dollar must do worse than the market.", "TRAIL", "The average active dollar [[5]] the market."]
          ],
          answers: {
            1: ["ran against", "ran counter to"],
            2: ["had been laid by", "was laid by"],
            3: ["to set up"],
            4: ["settle for"],
            5: ["must trail"]
          },
          why: {
            1: ["Run against.", "Run against."],
            2: ["Passiva: had been laid by.", "Passive: had been laid by."],
            3: ["Urge someone to + verbo.", "Urge someone to + verb."],
            4: ["Settle for.", "Settle for."],
            5: ["Must trail.", "Must trail."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The quiet revolution: index funds and the economics of not trying</h2>
<p>Financial innovation is usually associated with complexity — derivatives, structured products, high-frequency trading. One of the most consequential innovations of the past half-century was, by contrast, an exercise in deliberate simplicity. On August 31, 1976, Vanguard launched the First Index Investment Trust, a mutual fund that made no attempt to select superior securities. It would hold the constituents of the S&P 500 in proportion to their market value and pass the resulting return to investors at minimal cost. Its founder, John Bogle, had taken up an idea that academic economists, most prominently Paul Samuelson, had been promoting for some years.</p>
<p>The case rested on two pillars. The first was empirical: decades of data suggested that professional managers, on average, failed to beat broad indices once their fees were taken into account, and that past outperformance was a poor predictor of future results. The second was logical and, in a sense, irrefutable. Since all investors collectively own the market, their aggregate return before costs must equal the market's; after costs, the average actively managed dollar must fall short by roughly the amount it pays for management and trading. Indexing did not require a belief that markets were perfectly efficient — only that beating them was, for most participants, a zero-sum game made negative by fees.</p>
<p>The industry was not persuaded, at least not at first. The initial offering, targeted at $150 million, raised $11.3 million, leaving the fund unable to hold every stock in the index. "Bogle's folly" became a standing joke, and indexing was disparaged as a counsel of mediocrity. Vanguard's unusual mutual structure, under which the funds own the management company, allowed it to persist through years of indifference, cutting costs as assets grew. The compounding effect of those savings gradually became impossible to ignore, and by early 2024 passive vehicles held more assets than active ones in the American fund market.</p>
<p>Triumph has brought its own paradoxes. Index investors are free riders on price discovery: they benefit from the research of active traders without paying for it, and if too many abstain, prices could become less informative. A more pressing concern for regulators is concentration, since a small number of index providers now cast votes on behalf of millions of savers at almost every major listed company, raising questions about stewardship and accountability. None of this has dented the core insight. For the ordinary saver, the most reliable way to capture the returns of capitalism may be to stop trying to outsmart it — a conclusion as unglamorous as it is difficult to refute.</p>`,
      vocab: [["consequential", "de grandes consequências"], ["derivative", "derivativo"], ["security", "título, valor mobiliário"], ["constituent", "componente (do índice)"], ["to take up (an idea)", "adotar (uma ideia)"], ["pillar", "pilar"], ["empirical", "empírico"], ["predictor", "indicador, preditor"], ["irrefutable", "irrefutável"], ["aggregate", "agregado, total"], ["to fall short", "ficar aquém"], ["zero-sum game", "jogo de soma zero"], ["standing joke", "piada recorrente"], ["to disparage", "depreciar"], ["mediocrity", "mediocridade"], ["indifference", "indiferença"], ["vehicle", "veículo (de investimento)"], ["free rider", "carona, aproveitador"], ["price discovery", "formação de preços"], ["to abstain", "abster-se"], ["stewardship", "gestão responsável (de participações)"], ["to outsmart", "ser mais esperto que"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o sucesso dos fundos de índice é um problema para os mercados? Considere a formação de preços e a concentração de votos, e compare com os benefícios para o poupador comum.</p><p>Discuta ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: is the success of index funds a problem for markets? Consider price discovery and concentrated voting power, and weigh them against the benefits for ordinary savers.</p><p>Address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether the success of index funds is a problem for markets",
      ex: [
        [
          ["The author contrasts index funds with financial innovations based on ___.", ["complexity", "simplicity", "regulation"], "Complexidade.", "Complexity."],
          ["The empirical pillar states that past outperformance ___.", ["is a poor predictor of future results", "guarantees future gains", "is illegal to advertise"], "Prevê mal o futuro.", "Poorly predicts the future."],
          ["The logical pillar does not require believing that ___.", ["markets are perfectly efficient", "fees exist", "investors own the market"], "Mercados são perfeitamente eficientes.", "Markets are perfectly efficient."],
          ["Vanguard's mutual structure helped because it ___.", ["allowed the company to persist and cut costs", "attracted rich shareholders", "avoided all regulation"], "Permitiu persistir e cortar custos.", "Let it persist and cut costs."],
          ["Index investors are called \"free riders\" because they ___.", ["benefit from active research without paying for it", "pay no taxes", "ride buses"], "Usam a pesquisa alheia sem pagar.", "Use others' research without paying."],
          ["The author's final conclusion is described as ___.", ["unglamorous but hard to refute", "exciting and new", "politically controversial"], "Sem glamour, mas difícil de refutar.", "Unglamorous but hard to refute."]
        ],
        { lines: [
            "One of the most consequential innovations was, [[1]] contrast, an exercise in simplicity.",
            "The fund made no attempt [[2]] select superior securities.",
            "Bogle had taken [[3]] an idea promoted by academic economists.",
            "Managers failed to beat indices once their fees were taken [[4]] account.",
            "After costs, the average active dollar must fall [[5]].",
            "The offering left the fund unable [[6]] hold every stock.",
            "Prices could become less informative if too [[7]] investors abstain.",
            "The conclusion is as unglamorous [[8]] it is difficult to refute."
          ],
          answers: { 1: "by", 2: "to", 3: "up", 4: "into", 5: "short", 6: "to", 7: "many", 8: "as" },
          why: {
            1: ["By contrast — em contraste.", "By contrast."],
            2: ["Attempt to + verbo.", "Attempt to + verb."],
            3: ["Take up — adotar.", "Take up."],
            4: ["Take into account.", "Take into account."],
            5: ["Fall short — ficar aquém.", "Fall short."],
            6: ["Unable to.", "Unable to."],
            7: ["Too many + plural contável.", "Too many + countable plural."],
            8: ["As X as Y.", "As X as Y."]
          } },
        { lines: [
            "It was one of the most [[1]] innovations.",
            "The logical argument is, in a sense, [[2]].",
            "Indexing was [[3]] as a counsel of mediocrity.",
            "Vanguard persisted through years of [[4]].",
            "Passive [[5]] now hold more assets than active ones.",
            "Regulators worry about [[6]] and accountability."
          ],
          hint: { 1: "CONSEQUENCE", 2: "REFUTE", 3: "DISPARAGEMENT", 4: "DIFFERENT", 5: "VEHICULAR", 6: "STEWARD" },
          answers: { 1: "consequential", 2: "irrefutable", 3: "disparaged", 4: "indifference", 5: "vehicles", 6: "stewardship" },
          why: {
            1: ["Adjetivo de consequence — consequential.", "Adjective from consequence — consequential."],
            2: ["Ir- + refute + -able — irrefutable.", "Ir- + refute + -able — irrefutable."],
            3: ["Verbo disparage, particípio — disparaged.", "Verb disparage, participle — disparaged."],
            4: ["In- + difference — indifference.", "In- + difference — indifference."],
            5: ["Substantivo plural — vehicles.", "Plural noun — vehicles."],
            6: ["Steward + -ship — stewardship.", "Steward + -ship — stewardship."]
          } },
        { lines: [
            ["Managers failed to beat indices after considering their fees.", "ACCOUNT", "Managers failed to beat indices once their fees [[1]]."],
            ["The average active dollar must underperform the market.", "SHORT", "The average active dollar must [[2]] the market."],
            ["Because of the small offering, the fund could not hold every stock.", "UNABLE", "The small offering left the fund [[3]] every stock."],
            ["Index investors benefit from research without paying for it.", "RIDERS", "Index investors are [[4]] price discovery."],
            ["The conclusion is unglamorous and also hard to refute.", "AS", "The conclusion is [[5]] it is hard to refute."]
          ],
          answers: {
            1: ["were taken into account", "had been taken into account"],
            2: ["fall short of"],
            3: ["unable to hold"],
            4: ["free riders on"],
            5: ["as unglamorous as"]
          },
          why: {
            1: ["Passiva: were taken into account.", "Passive: were taken into account."],
            2: ["Fall short of.", "Fall short of."],
            3: ["Leave X unable to.", "Leave X unable to."],
            4: ["Free riders on.", "Free riders on."],
            5: ["As X as.", "As X as."]
          } }
      ]
    }
  }
};
