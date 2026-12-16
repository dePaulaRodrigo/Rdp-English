export default {
  set: "ecb-negative-rates", area: "financas", icon: "🇪🇺", order: 921, year: 2014,
  title: "Below Zero",
  sub: { pt: "Juros negativos: o experimento do Banco Central Europeu (2014–2022)", en: "Negative interest rates: the European Central Bank's experiment (2014–2022)" },
  sum: { pt: "Em junho de 2014, o Banco Central Europeu fez algo que parecia impossível: colocou abaixo de zero a taxa que paga aos bancos pelo dinheiro depositado com ele. Na prática, os bancos passaram a pagar para guardar dinheiro. O objetivo era estimular empréstimos e evitar uma inflação baixa demais. A política durou oito anos e terminou em julho de 2022. O texto explica como funcionavam os juros negativos e o que se aprendeu com eles.", en: "In June 2014, the European Central Bank did something that seemed impossible: it set the rate it pays banks for money deposited with it below zero. In practice, banks had to pay to keep money there. The goal was to encourage lending and avoid inflation that was too low. The policy lasted eight years and ended in July 2022. The text explains how negative rates worked and what was learned from them." },
  tags: ["finance", "finanças", "economics", "economia", "interest rates", "juros", "negative rates", "juros negativos", "ECB", "BCE", "central bank", "banco central", "inflation", "inflação", "monetary policy"],
  pro: "finance professional",
  about: "about the ECB's negative interest rates",
  vocabCheck: "Check my finance and economics vocabulary: tell me if any term would sound wrong or unusual to an English-speaking economist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a financial publication would phrase them.",
  sources: [
    ["European Central Bank — The ECB's negative interest rate (2014, updated 2022)", "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/why-negative-interest-rate.en.html"],
    ["Banco de España — What does it mean if interest rates are negative?", "https://www.bde.es/wbe/en/areas-actuacion/politica-monetaria/politica-monetaria-area-euro/nuevos-instrumentos-politica-monetaria/que-significa-que-los-tipos-de-interes-sean-negativos-.html"],
    ["Deutsche Bundesbank — The operational framework for monetary policy during the period of markedly low inflation starting in 2014", "https://www.bundesbank.de/de/presse/pressenotizen/deutschland-prognose-der-bundesbank-wirtschaft-erholt-sich-allmaehlich-wieder-943000"],
  ],
  levels: {
    A2: {
      text: `
<h2>When saving money costs money</h2>
<p>Usually, when you put money in a bank, the bank pays you a little extra. This extra money is called interest. Banks also keep money at the central bank, and the central bank usually pays them interest too.</p>
<p>In June 2014, the European Central Bank (ECB), the central bank for the countries that use the euro, did something very unusual. It made its interest rate for bank deposits negative: minus 0.1%. This meant that banks had to pay the ECB to keep their money there!</p>
<p>Why? At that time, the European economy was weak, and prices were almost not going up. The ECB wanted prices to grow by about 2% a year. With negative rates, keeping money was expensive, so the ECB hoped that banks would lend more money to families and companies. Then people would spend and invest more.</p>
<p>The rate went down a few more times, to minus 0.5% in 2019. Some banks charged big customers for their deposits, but most ordinary savers did not pay. In July 2022, when prices were rising fast, the ECB ended negative rates after eight years.</p>`,
      vocab: [["to put money in", "depositar"], ["interest", "juros"], ["to keep", "guardar, manter"], ["central bank", "banco central"], ["unusual", "incomum"], ["interest rate", "taxa de juros"], ["deposit", "depósito"], ["negative", "negativo"], ["economy", "economia"], ["weak", "fraco"], ["price", "preço"], ["to go up", "subir"], ["to lend", "emprestar"], ["to spend", "gastar"], ["to invest", "investir"], ["to charge", "cobrar"], ["saver", "poupador"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique o que são juros negativos e por que o BCE os usou. Diga o que você faria se o seu banco cobrasse para guardar o seu dinheiro.</p><p>Use: <i>If my bank charged me, I would...</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain what negative interest rates are and why the ECB used them. Say what you would do if your bank charged you to keep your money.</p><p>Use: <i>If my bank charged me, I would...</i></p>` },
      ex: [
        [
          ["Interest is ___.", ["extra money a bank pays you", "a type of tax", "a bank building"], "Dinheiro extra que o banco paga.", "Extra money a bank pays you."],
          ["In June 2014, the ECB's deposit rate became ___.", ["minus 0.1%", "plus 2%", "zero"], "Menos 0,1%.", "Minus 0.1%."],
          ["With negative rates, banks had to ___.", ["pay to keep money at the ECB", "close their doors", "stop lending"], "Pagar para guardar dinheiro no BCE.", "Pay to keep money at the ECB."],
          ["The ECB wanted prices to grow by about ___ a year.", ["2%", "10%", "0%"], "Cerca de 2%.", "About 2%."],
          ["The ECB ended negative rates in ___.", ["July 2022", "June 2014", "2019"], "Julho de 2022.", "July 2022."]
        ],
        [
          ["To give money that must be paid back is to ___.", ["lend", "spend", "charge"], "Lend — emprestar.", "Lend."],
          ["A person who keeps money in a bank is a ___.", ["saver", "price", "deposit"], "Saver — poupador.", "Saver."],
          ["Not strong is ___.", ["weak", "unusual", "negative"], "Weak — fraco.", "Weak."],
          ["To ask someone to pay for something is to ___ them.", ["charge", "invest", "keep"], "Charge — cobrar.", "Charge."],
          ["Something that does not happen often is ___.", ["unusual", "normal", "free"], "Unusual — incomum.", "Unusual."]
        ],
        { lines: [
            "Usually, a bank pays you [[1]] on your money.",
            "In 2014, the ECB made its rate [[2]].",
            "The European economy was [[3]].",
            "The ECB wanted banks to [[4]] more money.",
            "Then people would spend and [[5]] more.",
            "Most ordinary [[6]] did not pay for their deposits."
          ],
          bank: ["interest", "negative", "weak", "lend", "invest", "savers", "positive", "strong", "sleep"],
          answers: { 1: "interest", 2: "negative", 3: "weak", 4: "lend", 5: "invest", 6: "savers" },
          why: {
            1: ["Interest — juros.", "Interest."],
            2: ["Negative — negativo.", "Negative."],
            3: ["Weak — fraca.", "Weak."],
            4: ["Lend — emprestar.", "Lend."],
            5: ["Invest — investir.", "Invest."],
            6: ["Savers — poupadores.", "Savers."]
          } },
        { id: "first-conditional", title: "If + Present, Will + Verb",
          ipt: "Escolha a forma certa da primeira condicional: if + presente, will + verbo.",
          ien: "Choose the correct form of the first conditional: if + present, will + verb.",
          lines: [
            "If rates [[1]] negative, banks will pay to keep money.",
            "If banks lend more, companies [[2]] more.",
            "If prices rise too fast, the ECB [[3]] rates.",
            "If you [[4]] money, you will pay interest.",
            "If the economy grows, people [[5]] more."
          ],
          opts: { 1: ["are", "will be", "were"], 2: ["will invest", "invest", "invested"], 3: ["will raise", "raises", "raised"], 4: ["borrow", "will borrow", "borrowed"], 5: ["will spend", "spend", "spent"] },
          answers: { 1: "are", 2: "will invest", 3: "will raise", 4: "borrow", 5: "will spend" },
          why: {
            1: ["Depois de if — presente.", "After if — present."],
            2: ["Resultado — will + verbo.", "Result — will + verb."],
            3: ["Resultado — will + verbo.", "Result — will + verb."],
            4: ["Depois de if — presente.", "After if — present."],
            5: ["Resultado — will + verbo.", "Result — will + verb."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Paying to save: Europe's negative rates</h2>
<p>Central banks normally influence the economy by raising or lowering interest rates. When inflation is too high, they raise rates to make borrowing more expensive and saving more attractive. When inflation is too low and the economy is weak, they cut rates to encourage people and companies to borrow, spend and invest. But what happens when rates are already close to zero?</p>
<p>That was the European Central Bank's problem in 2014. Years after the global financial crisis and the euro area's debt crisis, growth was slow and inflation was far below the ECB's target of close to 2%. The bank feared deflation — a general fall in prices — which can make people delay purchases and make debts harder to repay. So, in June 2014, it lowered its deposit facility rate, the rate it pays banks for money they leave with it overnight, to minus 0.1%. For the first time, a major central bank was charging banks to hold their money.</p>
<p>The idea was to push banks to use their cash more actively, especially by lending to households and businesses, and to make borrowing cheaper across the economy. The ECB combined negative rates with other measures, including large purchases of government and company bonds and cheap long-term loans to banks. The rate was cut several more times, reaching minus 0.5% in 2019. Denmark, Switzerland, Sweden and Japan also used negative rates in this period.</p>
<p>The results are still debated. Supporters say the policy helped keep credit flowing and prevented deflation. Critics argue that it hurt banks' profits and savers, and that it encouraged risky investments. In practice, most ordinary depositors were not charged, although some banks passed the cost on to large companies and wealthy clients. When inflation rose sharply after 2021, the policy ended: in July 2022, the ECB raised its rates and brought the deposit rate back to zero, closing an eight-year experiment.</p>`,
      vocab: [["to influence", "influenciar"], ["to raise", "aumentar, elevar"], ["to lower", "reduzir, baixar"], ["borrowing", "tomada de empréstimo"], ["attractive", "atraente"], ["to cut rates", "cortar os juros"], ["financial crisis", "crise financeira"], ["debt crisis", "crise da dívida"], ["target", "meta"], ["deflation", "deflação"], ["to delay", "adiar"], ["purchase", "compra"], ["deposit facility rate", "taxa da facilidade de depósito"], ["overnight", "de um dia para o outro"], ["household", "família, domicílio"], ["bond", "título (de dívida)"], ["credit", "crédito"], ["profit", "lucro"], ["to pass on (a cost)", "repassar (um custo)"], ["wealthy", "rico"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que o BCE adotou juros negativos e quais foram os argumentos a favor e contra. Termine com a sua opinião: você acha que bancos centrais devem fazer experiências como essa? Por quê?</p><p>Dica: use conectores como <i>because, so, however, on the other hand</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why the ECB adopted negative rates and what the arguments for and against were. End with your opinion: do you think central banks should try experiments like this? Why?</p><p>Tip: use linking words such as <i>because, so, however, on the other hand</i>.</p>` },
      ex: [
        [
          ["When inflation is too low, central banks usually ___.", ["cut interest rates", "raise interest rates", "print no money"], "Cortam os juros.", "They cut interest rates."],
          ["The ECB feared deflation because it can ___.", ["make people delay purchases", "make prices rise too fast", "create jobs"], "Fazer as pessoas adiarem compras.", "Make people delay purchases."],
          ["The deposit facility rate is the rate the ECB ___.", ["pays banks for money left overnight", "charges families for loans", "pays governments"], "Paga aos bancos pelo dinheiro deixado de um dia para o outro.", "Pays banks for overnight deposits."],
          ["Besides negative rates, the ECB also ___.", ["bought large amounts of bonds", "closed banks", "raised taxes"], "Comprou grandes volumes de títulos.", "Bought large amounts of bonds."],
          ["Negative rates ended because ___.", ["inflation rose sharply", "deflation started", "banks asked for it"], "A inflação subiu fortemente.", "Inflation rose sharply."]
        ],
        { title: "Finance Vocabulary in Context",
          lines: [
            "Inflation was far below the ECB's [[1]].",
            "A general fall in prices is called [[2]].",
            "The ECB wanted banks to lend to [[3]] and businesses.",
            "The ECB also bought government [[4]].",
            "Critics said the policy hurt banks' [[5]].",
            "Some banks [[6]] the cost on to large clients."
          ],
          bank: ["target", "deflation", "households", "bonds", "profits", "passed", "inflation", "tickets", "losses"],
          answers: { 1: "target", 2: "deflation", 3: "households", 4: "bonds", 5: "profits", 6: "passed" },
          why: {
            1: ["Target — meta.", "Target."],
            2: ["Deflation — deflação.", "Deflation."],
            3: ["Households — famílias.", "Households."],
            4: ["Bonds — títulos.", "Bonds."],
            5: ["Profits — lucros.", "Profits."],
            6: ["Pass on — repassar.", "Pass on."]
          } },
        { lines: [
            "Higher rates make saving more [[1]].",
            "Growth in Europe was [[2]] slow.",
            "Banks pay to keep money [[3]] at the central bank.",
            "The policy's results are still [[4]].",
            "Some critics called the investments [[5]].",
            "Inflation rose [[6]] after 2021."
          ],
          hint: { 1: "ATTRACT", 2: "DISAPPOINT", 3: "NIGHT", 4: "DEBATE", 5: "RISK", 6: "SHARP" },
          answers: { 1: "attractive", 2: "disappointingly", 3: "overnight", 4: "debated", 5: "risky", 6: "sharply" },
          why: {
            1: ["Adjetivo — attractive.", "Adjective — attractive."],
            2: ["Advérbio — disappointingly.", "Adverb — disappointingly."],
            3: ["Over + night — overnight.", "Overnight."],
            4: ["Particípio — debated.", "Past participle — debated."],
            5: ["Adjetivo — risky.", "Adjective — risky."],
            6: ["Advérbio — sharply.", "Adverb — sharply."]
          } },
        [
          ["The question \"what happens when rates are already close to zero?\" suggests that ___.", ["normal tools had reached their limit", "rates were very high", "the ECB had no problems"], "As ferramentas normais chegaram ao limite.", "Normal tools had reached their limit."],
          ["Combining several measures suggests that negative rates alone ___.", ["were not considered enough", "solved everything", "were illegal"], "Não eram consideradas suficientes.", "They were not considered enough."],
          ["The mention of other countries shows that negative rates ___.", ["were not unique to the euro area", "existed only in Europe", "failed everywhere"], "Não eram exclusivas da zona do euro.", "They were not unique to the euro area."],
          ["The text's conclusion about the policy is ___.", ["balanced: results are debated", "very positive", "completely negative"], "Equilibrada: os resultados são debatidos.", "Balanced: results are debated."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Crossing the zero line</h2>
<p>For most of the history of central banking, zero was treated as a natural floor for interest rates. If a bank charged depositors to hold their money, the reasoning went, they would simply withdraw it and keep cash. In June 2014, the European Central Bank put that assumption to the test, cutting its deposit facility rate — the return banks earn on reserves parked with it overnight — to minus 0.1%. It became the first major central bank to do so.</p>
<p>The context explains the decision. The euro area was still recovering from the global financial crisis and its own sovereign debt crisis; unemployment was high, lending was weak and inflation, well below the ECB's target of close to 2%, was drifting towards zero. Policymakers worried about deflation, which tends to discourage spending and increase the real burden of debt. With conventional rates already near zero, negative rates offered a way to loosen policy further: by making excess reserves costly to hold, they were meant to push banks to lend, lower borrowing costs throughout the economy and, indirectly, weaken the euro to support exports.</p>
<p>Negative rates did not operate alone. They were accompanied by targeted long-term loans to banks and, from 2015, a large-scale programme of asset purchases. The deposit rate was lowered in steps to minus 0.5% by 2019, and to soften the impact on banks the ECB eventually introduced a "tiering" system that exempted part of their reserves from the charge. Other central banks, including those of Denmark, Switzerland, Sweden and Japan, adopted similar policies.</p>
<p>Assessments remain divided. Supporters credit negative rates with easing financial conditions and helping prevent a deflationary spiral without the feared flight into cash. Critics point to squeezed bank margins, frustrated savers and the risk of inflating asset prices, and question whether the stimulus justified the side effects. What is undisputed is that the experiment ended abruptly once circumstances changed: after inflation surged in 2021 and 2022, the ECB raised rates in July 2022, returning the deposit rate to zero after eight years below it.</p>`,
      vocab: [["floor", "piso, limite inferior"], ["to withdraw", "sacar, retirar"], ["return", "retorno, rendimento"], ["reserves", "reservas"], ["to park", "deixar (dinheiro) aplicado"], ["sovereign debt", "dívida soberana"], ["to drift", "deslizar, ir lentamente"], ["policymaker", "formulador de políticas"], ["real burden", "peso real"], ["to loosen policy", "afrouxar a política"], ["excess reserves", "reservas excedentes"], ["borrowing costs", "custos de empréstimo"], ["asset purchases", "compras de ativos"], ["tiering", "escalonamento (de reservas)"], ["to exempt", "isentar"], ["deflationary spiral", "espiral deflacionária"], ["flight into cash", "fuga para o dinheiro vivo"], ["to squeeze", "espremer, comprimir"], ["margin", "margem"], ["stimulus", "estímulo"], ["to surge", "disparar"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num relatório para clientes de um banco, por que o BCE adotou juros negativos e como eles deveriam funcionar.</li><li>Avalie os efeitos positivos e negativos da política e diga se, na sua opinião, ela valeu a pena.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a report for a bank's clients, why the ECB adopted negative rates and how they were supposed to work.</li><li>Evaluate the positive and negative effects of the policy and say whether, in your opinion, it was worth it.</li></ol>` },
      ex: [
        [
          ["Zero was traditionally seen as a floor because ___.", ["people would withdraw cash if charged", "it was required by law", "banks never lend"], "As pessoas sacariam dinheiro se cobradas.", "People would withdraw cash if charged."],
          ["In 2014, inflation in the euro area was ___.", ["drifting towards zero", "far above 2%", "exactly 2%"], "Caminhando para zero.", "Drifting towards zero."],
          ["Negative rates were meant to make excess reserves ___.", ["costly to hold", "more profitable", "illegal"], "Caras de manter.", "Costly to hold."],
          ["The \"tiering\" system was introduced to ___.", ["reduce the impact on banks", "raise rates", "help savers directly"], "Reduzir o impacto nos bancos.", "Reduce the impact on banks."],
          ["The feared \"flight into cash\" ___.", ["did not happen", "destroyed the banks", "happened in 2014"], "Não aconteceu.", "It did not happen."]
        ],
        { lines: [
            "Zero was treated [[1]] a natural floor for interest rates.",
            "The ECB put that assumption [[2]] the test.",
            "It became the first major central bank to do [[3]].",
            "Inflation was drifting [[4]] zero.",
            "Negative rates were accompanied [[5]] targeted loans.",
            "The rate was lowered in [[6]] to minus 0.5%.",
            "Supporters credit negative rates [[7]] easing financial conditions.",
            "The deposit rate returned to zero after eight years [[8]] it."
          ],
          answers: { 1: "as", 2: "to", 3: "so", 4: "towards", 5: "by", 6: "steps", 7: "with", 8: "below" },
          why: {
            1: ["Treat as.", "Treat as."],
            2: ["Put to the test.", "Put to the test."],
            3: ["Do so.", "Do so."],
            4: ["Drift towards.", "Drift towards."],
            5: ["Accompanied by.", "Accompanied by."],
            6: ["In steps — em etapas.", "In steps."],
            7: ["Credit X with Y.", "Credit X with Y."],
            8: ["Below — abaixo.", "Below."]
          } },
        { lines: [
            "Deflation increases the real [[1]] of debt.",
            "The ECB wanted to [[2]] monetary policy further.",
            "Part of the reserves was [[3]] from the charge.",
            "Opinions on the policy remain [[4]].",
            "Bank margins were [[5]] by negative rates.",
            "Inflation rose [[6]] after 2021."
          ],
          hint: { 1: "BURDENSOME", 2: "LOOSE", 3: "EXEMPTION", 4: "DIVIDE", 5: "SQUEEZE", 6: "DRAMATIC" },
          answers: { 1: "burden", 2: "loosen", 3: "exempted", 4: "divided", 5: "squeezed", 6: "dramatically" },
          why: {
            1: ["Substantivo — burden.", "Noun — burden."],
            2: ["Verbo — loosen.", "Verb — loosen."],
            3: ["Particípio — exempted.", "Past participle — exempted."],
            4: ["Particípio — divided.", "Past participle — divided."],
            5: ["Particípio — squeezed.", "Past participle — squeezed."],
            6: ["Advérbio — dramatically.", "Adverb — dramatically."]
          } },
        { lines: [
            ["The ECB tested that assumption in 2014.", "TEST", "The ECB put that assumption [[1]] in 2014."],
            ["It was the first major central bank to cut below zero.", "SO", "It was the first major central bank [[2]]."],
            ["Large asset purchases came with negative rates.", "ACCOMPANIED", "Negative rates [[3]] large asset purchases."],
            ["Supporters say negative rates eased financial conditions.", "CREDIT", "Supporters [[4]] easing financial conditions."],
            ["Opinions about the policy are still split.", "DIVIDED", "Assessments of the policy [[5]]."]
          ],
          answers: {
            1: ["to the test"],
            2: ["to do so"],
            3: ["were accompanied by"],
            4: ["credit negative rates with", "credit them with"],
            5: ["remain divided", "are still divided"]
          },
          why: {
            1: ["Put to the test.", "Put to the test."],
            2: ["To do so.", "To do so."],
            3: ["Passiva — be accompanied by.", "Passive — be accompanied by."],
            4: ["Credit X with Y.", "Credit X with Y."],
            5: ["Remain divided.", "Remain divided."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Negative rates and the limits of monetary policy</h2>
<p>Few policy innovations of the past two decades so directly contradicted economic intuition as negative interest rates. The prevailing assumption had long been that nominal rates faced an effective lower bound at or near zero: were banks to charge depositors, the argument ran, funds would migrate into physical cash, which yields nothing but costs nothing to hold. When the European Central Bank lowered its deposit facility rate to minus 0.1% in June 2014, it effectively tested how far below zero that bound actually lay.</p>
<p>The decision was a response to a macroeconomic predicament. Half a decade after the global financial crisis, and with the scars of the euro area's sovereign debt crisis still visible, growth was anaemic, credit was contracting in several member states and inflation was sliding well below the ECB's target of close to 2%. The danger was not merely sluggish activity but deflation, which raises the real value of debt and can entrench expectations of further price falls. With conventional rates exhausted, the Governing Council turned to unconventional instruments: negative deposit rates to penalize banks for hoarding reserves, targeted long-term refinancing operations to subsidize lending and, from 2015, large-scale purchases of public and private bonds. The deposit rate was lowered in increments to minus 0.5% by 2019, while a two-tier system introduced that year shielded part of banks' reserves from the charge.</p>
<p>Evaluating the policy is complicated by its entanglement with these other measures. Proponents contend that negative rates transmitted effectively to market rates and lending conditions, that the anticipated mass flight into cash did not materialize and that the alternative — a deflationary episode — would have been far more damaging. Sceptics counter that prolonged negative rates eroded bank profitability, which could ultimately impair the very lending they were meant to stimulate; that they penalized prudent savers and pension funds; and that they encouraged a search for yield that inflated asset prices. Both camps agree that the costs are likely to rise the longer such a policy persists.</p>
<p>The experiment ended not because the debate was resolved but because circumstances reversed. As inflation surged in 2021 and 2022, the ECB embarked on rapid tightening and in July 2022 returned its deposit rate to zero, after eight years in negative territory. What endures is a revised understanding of monetary policy's toolkit: the lower bound proved lower than once believed, yet the episode also suggested that the further a central bank travels below zero, the more its marginal benefits are offset by distortions elsewhere in the financial system.</p>`,
      vocab: [["to contradict", "contradizer"], ["prevailing", "predominante"], ["nominal rate", "taxa nominal"], ["effective lower bound", "limite inferior efetivo"], ["to migrate", "migrar"], ["predicament", "situação difícil"], ["anaemic", "anêmico, fraco"], ["sluggish", "lento"], ["to entrench", "consolidar, enraizar"], ["unconventional", "não convencional"], ["to hoard", "acumular"], ["to subsidize", "subsidiar"], ["increment", "incremento"], ["to shield", "proteger"], ["entanglement", "entrelaçamento"], ["to materialize", "concretizar-se"], ["to erode", "corroer"], ["to impair", "prejudicar"], ["search for yield", "busca por rendimento"], ["tightening", "aperto (monetário)"], ["to offset", "compensar, neutralizar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: os juros negativos foram uma resposta necessária a um risco real de deflação ou uma intervenção cujos efeitos colaterais superaram os benefícios?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: were negative interest rates a necessary response to a real risk of deflation, or an intervention whose side effects outweighed its benefits?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether negative interest rates were worth their side effects",
      ex: [
        [
          ["The \"effective lower bound\" was thought to exist because ___.", ["funds would move into cash", "laws forbade negative rates", "banks refused to lend"], "O dinheiro migraria para espécie.", "Funds would move into cash."],
          ["The author describes the danger in 2014 as ___.", ["deflation, not just slow growth", "high inflation", "a currency collapse"], "Deflação, não só crescimento lento.", "Deflation, not just slow growth."],
          ["The two-tier system was meant to ___.", ["protect part of banks' reserves from the charge", "raise rates for savers", "end asset purchases"], "Proteger parte das reservas da cobrança.", "Protect part of reserves from the charge."],
          ["Evaluating the policy is difficult because ___.", ["it was combined with other measures", "no data exists", "it lasted one month"], "Foi combinada com outras medidas.", "It was combined with other measures."],
          ["Sceptics argue that eroded bank profits could ___.", ["reduce the lending the policy wanted", "increase savings", "end inflation"], "Reduzir o crédito que a política queria.", "Reduce the lending the policy wanted."],
          ["The author's final view is that going further below zero ___.", ["brings growing distortions", "always helps more", "has no effect"], "Traz distorções crescentes.", "It brings growing distortions."]
        ],
        { lines: [
            "Few innovations so directly contradicted economic intuition [[1]] negative rates.",
            "Were banks [[2]] charge depositors, funds would migrate into cash.",
            "The decision was a response [[3]] a macroeconomic predicament.",
            "Inflation was sliding well [[4]] the ECB's target.",
            "The rate was lowered [[5]] increments to minus 0.5%.",
            "Evaluating the policy is complicated by its entanglement [[6]] other measures.",
            "The anticipated flight into cash did not [[7]].",
            "Marginal benefits are offset [[8]] distortions elsewhere."
          ],
          answers: { 1: "as", 2: "to", 3: "to", 4: "below", 5: "in", 6: "with", 7: "materialize", 8: "by" },
          why: {
            1: ["So ... as.", "So ... as."],
            2: ["Inversão condicional — were + to.", "Conditional inversion — were + to."],
            3: ["Response to.", "Response to."],
            4: ["Well below.", "Well below."],
            5: ["In increments.", "In increments."],
            6: ["Entanglement with.", "Entanglement with."],
            7: ["Materialize — concretizar-se.", "Materialize."],
            8: ["Offset by.", "Offset by."]
          } },
        { lines: [
            "The [[1]] assumption was that rates could not fall below zero.",
            "Economic activity was [[2]].",
            "The ECB used [[3]] instruments.",
            "Negative rates eroded bank [[4]].",
            "The policy penalized [[5]] savers.",
            "Higher rates marked a period of monetary [[6]]."
          ],
          hint: { 1: "PREVAIL", 2: "SLUG", 3: "CONVENTION", 4: "PROFIT", 5: "PRUDENCE", 6: "TIGHT" },
          answers: { 1: "prevailing", 2: "sluggish", 3: "unconventional", 4: "profitability", 5: "prudent", 6: "tightening" },
          why: {
            1: ["Adjetivo -ing — prevailing.", "-ing adjective — prevailing."],
            2: ["Adjetivo — sluggish.", "Adjective — sluggish."],
            3: ["Un- + conventional.", "Un- + conventional."],
            4: ["Substantivo — profitability.", "Noun — profitability."],
            5: ["Adjetivo — prudent.", "Adjective — prudent."],
            6: ["Substantivo — tightening.", "Noun — tightening."]
          } },
        { lines: [
            ["If banks charged depositors, funds would move into cash.", "WERE", "[[1]] charge depositors, funds would move into cash."],
            ["The expected mass flight into cash never happened.", "MATERIALIZE", "The anticipated flight into cash [[2]]."],
            ["Negative rates were meant to stimulate lending, but low profits could harm that lending.", "VERY", "Low profits could impair [[3]] negative rates were meant to stimulate."],
            ["The ECB began a period of rapid tightening.", "EMBARKED", "The ECB [[4]] tightening."],
            ["Distortions elsewhere cancel out the marginal benefits.", "OFFSET", "The marginal benefits [[5]] distortions elsewhere."]
          ],
          answers: {
            1: ["Were banks to"],
            2: ["did not materialize", "didn't materialize"],
            3: ["the very lending"],
            4: ["embarked on rapid"],
            5: ["are offset by"]
          },
          why: {
            1: ["Inversão — Were + sujeito + to.", "Inversion — Were + subject + to."],
            2: ["Materialize — concretizar-se.", "Materialize."],
            3: ["The very + substantivo.", "The very + noun."],
            4: ["Embark on.", "Embark on."],
            5: ["Passiva — be offset by.", "Passive — be offset by."]
          } }
      ]
    }
  }
};
