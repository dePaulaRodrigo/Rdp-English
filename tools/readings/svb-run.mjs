export default {
  set: "svb-run", area: "financas", icon: "🏦", order: 931, year: 2023,
  title: "A Bank Run in the Smartphone Age",
  sub: { pt: "A quebra do Silicon Valley Bank em 48 horas (2023)", en: "The collapse of Silicon Valley Bank in 48 hours (2023)" },
  sum: { pt: "Em março de 2023, o Silicon Valley Bank, um dos maiores bancos dos Estados Unidos e muito ligado às startups de tecnologia, quebrou em menos de dois dias. Os clientes tentaram sacar 42 bilhões de dólares em um único dia, muitos deles pelo celular, depois que a notícia de um prejuízo se espalhou nas redes sociais. O texto explica como o banco ficou vulnerável, por que a corrida foi tão rápida e o que os reguladores fizeram depois.", en: "In March 2023, Silicon Valley Bank, one of the largest banks in the United States and closely linked to tech start-ups, collapsed in less than two days. Customers tried to withdraw 42 billion dollars in a single day, many of them by phone, after news of a loss spread on social media. The text explains how the bank became vulnerable, why the run was so fast and what regulators did next." },
  tags: ["finance", "finanças", "banking", "bancos", "bank run", "corrida bancária", "Silicon Valley Bank", "SVB", "interest rates", "juros", "risk management", "gestão de risco", "regulation", "regulação", "liquidity"],
  pro: "finance professional",
  about: "about the collapse of Silicon Valley Bank",
  vocabCheck: "Check my banking and finance vocabulary: tell me if any term would sound wrong or unusual to an English-speaking banker or analyst, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a financial publication would phrase them.",
  sources: [
    ["Federal Reserve — Review of the Federal Reserve's supervision and regulation of Silicon Valley Bank: Key takeaways (2023)", "https://www.federalreserve.gov/publications/2023-april-svb-key-takeaways.htm"],
    ["FDIC — Remarks on recent bank failures (March 2023)", "https://www.fdic.gov/news/speeches/2023/spmar2923.html"],
    ["NPR — What to know about the Silicon Valley Bank collapse, takeover and fallout (2023)", "https://www.npr.org/2023/03/14/1163135286/silicon-valley-bank-collapse-fallout-whats-next"],
    ["Fortune — $42 billion in one day: SVB bank run biggest in more than a decade (2023)", "https://fortune.com/2023/03/11/silicon-valley-bank-run-42-billion-attempted-withdrawals-in-one-day/"],
  ],
  levels: {
    A2: {
      text: `
<h2>A bank closes in two days</h2>
<p>Silicon Valley Bank, or SVB, was a big bank in California. Many of its customers were technology start-ups and their investors. During the COVID-19 pandemic, these companies received a lot of money, and they put it in SVB. The bank's deposits doubled in about a year.</p>
<p>SVB used much of this money to buy government bonds. Bonds are safe, but when interest rates go up, old bonds lose value. In 2022, interest rates in the United States went up very fast, and SVB's bonds lost billions of dollars in value.</p>
<p>On March 8, 2023, SVB announced a big loss. Customers got scared. Investors told their start-ups on social media to take their money out. On March 9, customers tried to withdraw 42 billion dollars in just one day — many of them with a few clicks on their phones. The bank did not have enough money.</p>
<p>On March 10, the government closed SVB. Two days later, it promised that all customers would get their money back. It was one of the biggest bank failures in American history, and it happened very fast.</p>`,
      vocab: [["customer", "cliente"], ["start-up", "startup"], ["investor", "investidor"], ["deposit", "depósito"], ["to double", "dobrar"], ["government bond", "título do governo"], ["safe", "seguro"], ["interest rate", "taxa de juros"], ["value", "valor"], ["loss", "prejuízo, perda"], ["scared", "assustado"], ["to take out", "retirar"], ["to withdraw", "sacar"], ["enough", "suficiente"], ["to promise", "prometer"], ["failure", "falência, quebra"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique, passo a passo, o que aconteceu com o SVB. Use palavras de sequência como <i>first, then, after that, finally</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain, step by step, what happened to SVB. Use sequence words such as <i>first, then, after that, finally</i>.</p>` },
      ex: [
        [
          ["Many of SVB's customers were ___.", ["tech start-ups", "farmers", "governments"], "Startups de tecnologia.", "Tech start-ups."],
          ["SVB bought a lot of ___.", ["government bonds", "houses", "cars"], "Títulos do governo.", "Government bonds."],
          ["When interest rates go up, old bonds ___.", ["lose value", "gain value", "disappear"], "Perdem valor.", "They lose value."],
          ["On March 9, customers tried to withdraw ___.", ["42 billion dollars", "42 million dollars", "4 billion dollars"], "42 bilhões de dólares.", "42 billion dollars."],
          ["After SVB closed, the government promised that ___.", ["customers would get their money back", "the bank would reopen the next day", "nobody would get money"], "Os clientes receberiam o dinheiro.", "Customers would get their money back."]
        ],
        [
          ["Money you lose in business is a ___.", ["loss", "deposit", "bond"], "Loss — prejuízo.", "Loss."],
          ["To take money out of a bank is to ___.", ["withdraw", "deposit", "promise"], "Withdraw — sacar.", "Withdraw."],
          ["Afraid means ___.", ["scared", "safe", "enough"], "Scared — assustado.", "Scared."],
          ["To become two times bigger is to ___.", ["double", "lose", "close"], "Double — dobrar.", "Double."],
          ["When a business closes because it has no money, it is a ___.", ["failure", "customer", "value"], "Failure — falência.", "Failure."]
        ],
        { lines: [
            "Start-ups put a lot of money in SVB as [[1]].",
            "SVB bought government [[2]] with the money.",
            "When interest [[3]] went up, the bonds lost value.",
            "SVB announced a big [[4]].",
            "Scared customers tried to [[5]] their money.",
            "The bank did not have [[6]] money."
          ],
          bank: ["deposits", "bonds", "rates", "loss", "withdraw", "enough", "profit", "houses", "too"],
          answers: { 1: "deposits", 2: "bonds", 3: "rates", 4: "loss", 5: "withdraw", 6: "enough" },
          why: {
            1: ["Deposits — depósitos.", "Deposits."],
            2: ["Bonds — títulos.", "Bonds."],
            3: ["Interest rates — juros.", "Interest rates."],
            4: ["A loss — um prejuízo.", "A loss."],
            5: ["Withdraw — sacar.", "Withdraw."],
            6: ["Enough — suficiente.", "Enough."]
          } },
        { id: "too-enough", title: "Too, Enough, Not Enough",
          ipt: "Escolha a forma certa: too (demais), enough (suficiente) ou not enough (não o suficiente).",
          ien: "Choose the correct form: too (more than necessary), enough (sufficient) or not enough (insufficient).",
          lines: [
            "The bank did not have [[1]] cash.",
            "The withdrawals were [[2]] fast for the bank.",
            "There was [[3]] time to sell the bonds.",
            "SVB depended [[4]] much on start-ups.",
            "Was the government's help fast [[5]]?"
          ],
          opts: { 1: ["enough", "too", "too much"], 2: ["too", "enough", "very much"], 3: ["not enough", "too", "enough of"], 4: ["too", "enough", "not enough"], 5: ["enough", "too", "not"] },
          answers: { 1: "enough", 2: "too", 3: "not enough", 4: "too", 5: "enough" },
          why: {
            1: ["Not ... enough + substantivo.", "Not ... enough + noun."],
            2: ["Too + adjetivo — demais.", "Too + adjective."],
            3: ["There was not enough — não havia o suficiente.", "There was not enough."],
            4: ["Too much — demais.", "Too much."],
            5: ["Adjetivo + enough.", "Adjective + enough."]
          } }
      ]
    },
    B1: {
      text: `
<h2>What happened to Silicon Valley Bank?</h2>
<p>For forty years, Silicon Valley Bank (SVB) was the bank of choice for American tech start-ups and the venture capital firms that invested in them. During the pandemic, when tech companies raised huge amounts of money, SVB's deposits grew enormously — from about 62 billion dollars in early 2020 to about 124 billion a year later, and higher still by 2022. By the end of 2022 it was the 16th-largest bank in the United States.</p>
<p>The bank invested a large part of those deposits in long-term government bonds and mortgage securities. These are considered safe because they will be paid back, but their market value falls when interest rates rise. In 2022, the US Federal Reserve raised rates quickly to fight inflation, and the value of SVB's bonds dropped sharply. At the same time, start-ups were raising less money and withdrawing more of their deposits.</p>
<p>On March 8, 2023, SVB announced that it had sold bonds at a loss of 1.8 billion dollars and needed to raise new capital. Instead of calming people, the news caused panic. Most of SVB's deposits were above the 250,000-dollar limit covered by government insurance, so customers feared losing their money. Influential investors advised their companies on social media and in group chats to move their funds. On March 9, depositors withdrew around 42 billion dollars, and the bank expected another 100 billion to leave the next day. On March 10, regulators closed it.</p>
<p>To stop the panic from spreading, the government announced on March 12 that all SVB depositors would be protected, even above the insurance limit, and the Federal Reserve created a new lending program for banks. A later Federal Reserve review concluded that the bank's management had failed to control its interest rate and liquidity risks, and that supervisors had not acted quickly enough. The case showed that, in the age of smartphones and social media, a bank run can happen in hours rather than weeks.</p>`,
      vocab: [["bank of choice", "banco preferido"], ["venture capital firm", "fundo de capital de risco"], ["to raise money", "captar dinheiro"], ["enormously", "enormemente"], ["long-term", "de longo prazo"], ["mortgage securities", "títulos lastreados em hipotecas"], ["market value", "valor de mercado"], ["sharply", "acentuadamente"], ["capital", "capital"], ["panic", "pânico"], ["insurance", "seguro"], ["influential", "influente"], ["funds", "recursos, fundos"], ["depositor", "depositante"], ["regulator", "regulador"], ["to spread", "espalhar-se"], ["lending program", "programa de empréstimos"], ["liquidity", "liquidez"], ["supervisor", "supervisor"], ["bank run", "corrida bancária"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que o SVB quebrou tão rápido. Termine com a sua opinião: o governo agiu certo ao proteger todos os depositantes, mesmo acima do limite do seguro? Por quê?</p><p>Dica: use conectores como <i>because, at the same time, as a result, however</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why SVB collapsed so fast. End with your opinion: was the government right to protect all depositors, even above the insurance limit? Why?</p><p>Tip: use linking words such as <i>because, at the same time, as a result, however</i>.</p>` },
      ex: [
        [
          ["SVB's deposits grew enormously during the pandemic because ___.", ["tech companies raised huge amounts of money", "interest rates were high", "it opened many branches"], "Empresas de tecnologia captaram muito dinheiro.", "Tech companies raised huge amounts of money."],
          ["The value of SVB's bonds fell because ___.", ["interest rates rose", "the government stopped paying", "start-ups bought them"], "Os juros subiram.", "Interest rates rose."],
          ["The March 8 announcement ___.", ["caused panic", "calmed customers", "was ignored"], "Causou pânico.", "It caused panic."],
          ["Customers feared losing money because most deposits ___.", ["were above the insurance limit", "were in cash", "were in other banks"], "Estavam acima do limite do seguro.", "They were above the insurance limit."],
          ["The Federal Reserve review blamed ___.", ["both management and supervisors", "only customers", "only social media"], "A gestão e os supervisores.", "Both management and supervisors."]
        ],
        { title: "Banking Vocabulary in Context",
          lines: [
            "The bank's [[1]] grew enormously during the pandemic.",
            "Bonds lose market [[2]] when rates rise.",
            "SVB needed to raise new [[3]].",
            "Most deposits were above the [[4]] limit.",
            "On March 10, [[5]] closed the bank.",
            "The bank failed to manage its [[6]] risk."
          ],
          bank: ["deposits", "value", "capital", "insurance", "regulators", "liquidity", "salary", "customers", "price"],
          answers: { 1: "deposits", 2: "value", 3: "capital", 4: "insurance", 5: "regulators", 6: "liquidity" },
          why: {
            1: ["Deposits — depósitos.", "Deposits."],
            2: ["Market value — valor de mercado.", "Market value."],
            3: ["Capital — capital.", "Capital."],
            4: ["Insurance limit — limite do seguro.", "Insurance limit."],
            5: ["Regulators — reguladores.", "Regulators."],
            6: ["Liquidity risk — risco de liquidez.", "Liquidity risk."]
          } },
        { lines: [
            "SVB's deposits grew [[1]].",
            "The bonds' value dropped [[2]].",
            "Some [[3]] investors spread the alarm.",
            "Thousands of [[4]] withdrew their money.",
            "The panic began to [[5]] to other banks.",
            "The [[6]] of the bank surprised the world."
          ],
          hint: { 1: "ENORMOUS", 2: "SHARP", 3: "INFLUENCE", 4: "DEPOSIT", 5: "SPREAD", 6: "COLLAPSE" },
          answers: { 1: "enormously", 2: "sharply", 3: "influential", 4: "depositors", 5: "spread", 6: "collapse" },
          why: {
            1: ["Advérbio — enormously.", "Adverb — enormously."],
            2: ["Advérbio — sharply.", "Adverb — sharply."],
            3: ["Adjetivo — influential.", "Adjective — influential."],
            4: ["Pessoas — depositors.", "People — depositors."],
            5: ["Verbo — spread.", "Verb — spread."],
            6: ["Substantivo — collapse.", "Noun — collapse."]
          } },
        [
          ["Having mostly tech customers made SVB vulnerable because ___.", ["they all reacted in the same way at the same time", "they never had money", "they did not use phones"], "Todos reagiram igual ao mesmo tempo.", "They all reacted the same way at once."],
          ["The text suggests that SVB's announcement was meant to ___.", ["reassure people, but had the opposite effect", "close the bank", "attract new customers"], "Tranquilizar, mas teve efeito oposto.", "Reassure people, but had the opposite effect."],
          ["The government protected all depositors mainly to ___.", ["stop panic spreading to other banks", "reward start-ups", "punish SVB"], "Evitar que o pânico se espalhasse.", "Stop panic spreading."],
          ["The final sentence suggests that technology ___.", ["makes bank runs faster", "prevents bank runs", "has no effect on banks"], "Torna as corridas bancárias mais rápidas.", "It makes bank runs faster."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Anatomy of a 48-hour bank run</h2>
<p>Bank runs are usually associated with black-and-white photographs of anxious crowds queuing outside closed branches. The collapse of Silicon Valley Bank in March 2023 updated the image: the queue was digital, and the panic spread through group chats and social media posts. Within roughly 48 hours, the 16th-largest bank in the United States went from announcing a capital raise to being taken over by regulators.</p>
<p>The vulnerability had been building for some time. SVB had specialized in serving technology start-ups and their venture capital backers, and during the pandemic boom it was flooded with deposits, which roughly doubled in a year to well over $100 billion. With loan demand unable to absorb that inflow, the bank invested heavily in long-dated government bonds and mortgage-backed securities. Those assets carried little credit risk, but they were highly sensitive to interest rates. When the Federal Reserve raised rates aggressively in 2022, their market value fell sharply, leaving the bank with large unrealized losses. Meanwhile, start-ups, finding it harder to raise money, were drawing down their deposits.</p>
<p>The trigger came on March 8, when SVB disclosed that it had sold $21 billion of securities at a $1.8 billion loss and planned to raise $2.25 billion in capital. The move was intended to shore up its balance sheet; instead, it signalled weakness. Because the overwhelming majority of SVB's deposits exceeded the $250,000 limit guaranteed by federal insurance, customers had every reason to move first. Prominent investors urged portfolio companies to withdraw, and on March 9 depositors pulled out about $42 billion. Management expected a further $100 billion to leave the following day. The bank was closed on the morning of March 10.</p>
<p>Fearing contagion, the authorities announced on March 12 that all deposits would be guaranteed and the Federal Reserve set up an emergency lending facility for banks. The Fed's own review later pointed to failures on both sides: weak interest-rate and liquidity risk management at the bank, and supervisors who identified problems but did not push hard enough for them to be fixed. The episode prompted a broader reassessment of how quickly deposits can flee when information, and fear, travel at the speed of a smartphone.</p>`,
      vocab: [["anxious", "ansioso"], ["to queue", "fazer fila"], ["capital raise", "aumento de capital"], ["to take over", "assumir o controle"], ["backer", "investidor, apoiador"], ["to be flooded with", "ser inundado por"], ["inflow", "entrada (de recursos)"], ["long-dated", "de longo prazo"], ["mortgage-backed security", "título lastreado em hipoteca"], ["credit risk", "risco de crédito"], ["unrealized loss", "perda não realizada"], ["to draw down", "sacar, reduzir"], ["trigger", "gatilho"], ["to disclose", "divulgar"], ["to shore up", "reforçar"], ["balance sheet", "balanço patrimonial"], ["overwhelming", "esmagador"], ["portfolio company", "empresa investida"], ["contagion", "contágio"], ["lending facility", "linha de crédito"], ["reassessment", "reavaliação"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num relatório para a diretoria de um banco, as causas da quebra do SVB.</li><li>Recomende três medidas que um banco deveria tomar para não correr o mesmo risco.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a report for a bank's board, the causes of SVB's collapse.</li><li>Recommend three measures a bank should take to avoid the same risk.</li></ol>` },
      ex: [
        [
          ["The author says the SVB run updated the traditional image because ___.", ["the queue was digital", "there were no customers", "it lasted months"], "A fila era digital.", "The queue was digital."],
          ["SVB invested in bonds mainly because ___.", ["loan demand could not absorb its deposits", "the law required it", "start-ups asked it to"], "A demanda por empréstimos não absorvia os depósitos.", "Loan demand could not absorb its deposits."],
          ["SVB's bonds had little credit risk but high ___.", ["sensitivity to interest rates", "default risk", "currency risk"], "Sensibilidade aos juros.", "Sensitivity to interest rates."],
          ["The capital raise announcement ___.", ["signalled weakness instead of strength", "solved the problem", "was kept secret"], "Sinalizou fraqueza.", "It signalled weakness."],
          ["According to the Fed review, supervisors ___.", ["saw problems but did not push hard enough", "had no information", "caused the run"], "Viram os problemas, mas não pressionaram o suficiente.", "Saw problems but did not push hard enough."]
        ],
        { lines: [
            "Bank runs are usually associated [[1]] anxious crowds.",
            "The bank went from announcing a capital raise [[2]] being taken over.",
            "During the boom, it was flooded [[3]] deposits.",
            "Loan demand was unable to absorb [[4]] inflow.",
            "The move was intended to shore [[5]] its balance sheet.",
            "Customers had every reason to move [[6]].",
            "On March 9, depositors pulled [[7]] about $42 billion.",
            "Supervisors did not push hard enough for problems to [[8]] fixed."
          ],
          answers: { 1: "with", 2: "to", 3: "with", 4: "that", 5: "up", 6: "first", 7: "out", 8: "be" },
          why: {
            1: ["Associated with.", "Associated with."],
            2: ["From X to Y.", "From X to Y."],
            3: ["Flooded with.", "Flooded with."],
            4: ["Demonstrativo — that.", "Demonstrative — that."],
            5: ["Shore up — reforçar.", "Shore up."],
            6: ["Move first.", "Move first."],
            7: ["Pull out — retirar.", "Pull out."],
            8: ["Passiva — to be fixed.", "Passive — to be fixed."]
          } },
        { lines: [
            "SVB's losses were still [[1]] on paper.",
            "The bonds were very [[2]] to rate changes.",
            "SVB had to [[3]] its losses to investors.",
            "An [[4]] majority of deposits were uninsured.",
            "Regulators feared financial [[5]].",
            "The case led to a broad [[6]] of risk."
          ],
          hint: { 1: "REALIZE", 2: "SENSE", 3: "DISCLOSURE", 4: "WHELM", 5: "CONTAGIOUS", 6: "ASSESS" },
          answers: { 1: "unrealized", 2: "sensitive", 3: "disclose", 4: "overwhelming", 5: "contagion", 6: "reassessment" },
          why: {
            1: ["Un- + realized — unrealized.", "Un- + realized."],
            2: ["Adjetivo — sensitive.", "Adjective — sensitive."],
            3: ["Verbo — disclose.", "Verb — disclose."],
            4: ["Over- + whelming — overwhelming.", "Overwhelming."],
            5: ["Substantivo — contagion.", "Noun — contagion."],
            6: ["Re- + assessment.", "Re- + assessment."]
          } },
        { lines: [
            ["People usually connect bank runs with anxious crowds.", "ASSOCIATED", "Bank runs are usually [[1]] anxious crowds."],
            ["During the boom, SVB received an enormous amount of deposits.", "FLOODED", "During the boom, SVB [[2]] deposits."],
            ["The capital raise was meant to strengthen the balance sheet.", "SHORE", "The capital raise was intended to [[3]] the balance sheet."],
            ["Depositors withdrew about $42 billion on March 9.", "PULLED", "Depositors [[4]] about $42 billion on March 9."],
            ["Regulators took control of the bank on March 10.", "TAKEN", "The bank [[5]] by regulators on March 10."]
          ],
          answers: {
            1: ["associated with"],
            2: ["was flooded with"],
            3: ["shore up"],
            4: ["pulled out"],
            5: ["was taken over"]
          },
          why: {
            1: ["Associated with.", "Associated with."],
            2: ["Passiva — be flooded with.", "Passive — be flooded with."],
            3: ["Shore up.", "Shore up."],
            4: ["Pull out.", "Pull out."],
            5: ["Passiva de take over.", "Passive of take over."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Silicon Valley Bank and the speed of modern bank runs</h2>
<p>The failure of Silicon Valley Bank in March 2023 was, in one sense, a textbook case. A bank funded by short-term, flighty deposits had invested in long-duration assets whose value depended on interest rates remaining low; when rates rose, the mismatch was exposed, depositors lost confidence and the bank could not meet their demands. What distinguished SVB was not the mechanism but the velocity. In roughly two days, the 16th-largest bank in the United States went from a routine-looking capital announcement to receivership.</p>
<p>The fragility originated in success. SVB had built a dominant franchise among technology start-ups and their venture capital investors, and the pandemic-era funding boom swelled its deposits from about $62 billion in early 2020 to well over $100 billion within a year. Lacking sufficient loan demand, the bank channelled much of this inflow into long-dated Treasury and mortgage-backed securities — assets of negligible credit risk but considerable duration risk. The Federal Reserve's rapid tightening in 2022 eroded their market value, generating large unrealized losses, while start-ups, facing a harsher funding climate, steadily drew down their balances. Compounding the danger, the depositor base was unusually concentrated and overwhelmingly uninsured: the great majority of deposits exceeded the $250,000 federal guarantee.</p>
<p>The denouement was swift. On March 8 the bank disclosed a $1.8 billion loss on the sale of $21 billion of securities and an intention to raise $2.25 billion of capital. Intended as a prudent repair, the announcement functioned as a distress signal to a tightly networked clientele whose members communicated constantly and could move funds instantly through online banking. Prominent investors advised portfolio companies to withdraw; on March 9 depositors removed some $42 billion, and management anticipated a further $100 billion the next day. Regulators closed the bank on March 10, and on March 12, invoking a systemic risk exception, the authorities guaranteed all deposits while the Federal Reserve introduced an emergency term funding programme for banks.</p>
<p>The subsequent Federal Reserve review was unusually candid, attributing the failure both to deficient governance and risk management at the bank and to supervisory shortcomings, including a failure to escalate identified problems with sufficient force. The broader implications remain under discussion. Deposit insurance limits, liquidity requirements and stress-testing regimes were all designed for a world in which withdrawals unfold over days or weeks. SVB demonstrated that concentrated, uninsured and digitally connected depositors can compress a run into hours — a reality to which regulation is still adapting.</p>`,
      vocab: [["textbook case", "caso clássico"], ["flighty", "volátil, instável"], ["long-duration assets", "ativos de longa duração"], ["mismatch", "descasamento"], ["receivership", "intervenção, liquidação judicial"], ["franchise", "posição de mercado, franquia"], ["to swell", "inchar, crescer"], ["duration risk", "risco de duração (de juros)"], ["harsh", "duro, severo"], ["to compound", "agravar"], ["concentrated", "concentrado"], ["denouement", "desfecho"], ["distress signal", "sinal de socorro"], ["clientele", "clientela"], ["to invoke", "invocar"], ["systemic risk exception", "exceção de risco sistêmico"], ["candid", "franco"], ["shortcoming", "deficiência, falha"], ["to escalate", "escalar, levar adiante"], ["stress testing", "teste de estresse"], ["to compress", "comprimir"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a quebra do SVB foi principalmente culpa da gestão do banco, dos reguladores ou da nova velocidade das informações e dos saques? O que deveria mudar na regulação bancária?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: was SVB's collapse mainly the fault of the bank's management, the regulators or the new speed of information and withdrawals? What should change in banking regulation?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on who was responsible for SVB's collapse and what should change",
      ex: [
        [
          ["The author calls SVB's failure a \"textbook case\" because ___.", ["its basic mechanism was classic", "it was described in textbooks before", "it was very slow"], "O mecanismo básico era clássico.", "Its basic mechanism was classic."],
          ["What distinguished SVB was ___.", ["the speed of the run", "the type of assets", "the size of its branches"], "A velocidade da corrida.", "The speed of the run."],
          ["SVB's securities had little credit risk but considerable ___.", ["duration risk", "currency risk", "fraud risk"], "Risco de duração.", "Duration risk."],
          ["The March 8 announcement \"functioned as a distress signal\" because ___.", ["a tightly networked clientele read it as weakness", "it was published at night", "it promised high returns"], "Uma clientela muito conectada viu fraqueza.", "A networked clientele read it as weakness."],
          ["The Federal Reserve review was described as ___.", ["unusually candid", "secret", "favourable to the bank"], "Excepcionalmente franca.", "Unusually candid."],
          ["The author suggests that regulation ___.", ["is still adapting to faster runs", "is already perfect", "should be abolished"], "Ainda está se adaptando a corridas mais rápidas.", "It is still adapting to faster runs."]
        ],
        { lines: [
            "The bank had invested in assets whose value depended [[1]] rates remaining low.",
            "The bank could not meet [[2]] demands.",
            "The fragility originated [[3]] success.",
            "The bank channelled much of this inflow [[4]] long-dated securities.",
            "Start-ups faced a harsher funding climate and drew [[5]] their balances.",
            "The announcement was intended [[6]] a prudent repair.",
            "The authorities guaranteed all deposits, invoking a systemic risk [[7]].",
            "Regulation is still adapting [[8]] this reality."
          ],
          answers: { 1: "on", 2: "their", 3: "in", 4: "into", 5: "down", 6: "as", 7: "exception", 8: "to" },
          why: {
            1: ["Depend on.", "Depend on."],
            2: ["Possessivo — their.", "Possessive — their."],
            3: ["Originate in.", "Originate in."],
            4: ["Channel into.", "Channel into."],
            5: ["Draw down.", "Draw down."],
            6: ["Intended as.", "Intended as."],
            7: ["Systemic risk exception.", "Systemic risk exception."],
            8: ["Adapt to.", "Adapt to."]
          } },
        { lines: [
            "Start-ups' deposits proved [[1]] and unstable.",
            "The pandemic boom [[2]] SVB's deposits.",
            "Concentration [[3]] the danger.",
            "The deposits were [[4]] uninsured.",
            "The review found serious supervisory [[5]].",
            "Digital depositors can [[6]] a run into hours."
          ],
          hint: { 1: "FLIGHT", 2: "SWELL", 3: "COMPOUND", 4: "OVERWHELM", 5: "SHORT", 6: "COMPRESSION" },
          answers: { 1: "flighty", 2: "swelled", 3: "compounded", 4: "overwhelmingly", 5: "shortcomings", 6: "compress" },
          why: {
            1: ["Adjetivo — flighty.", "Adjective — flighty."],
            2: ["Verbo no passado — swelled.", "Past verb — swelled."],
            3: ["Verbo no passado — compounded.", "Past verb — compounded."],
            4: ["Advérbio — overwhelmingly.", "Adverb — overwhelmingly."],
            5: ["Substantivo plural — shortcomings.", "Plural noun — shortcomings."],
            6: ["Verbo — compress.", "Verb — compress."]
          } },
        { lines: [
            ["SVB's weakness started with its success.", "ORIGINATED", "SVB's fragility [[1]] success."],
            ["The bank put much of the inflow into long-dated securities.", "CHANNELLED", "The bank [[2]] long-dated securities."],
            ["The concentrated depositor base made the danger worse.", "COMPOUNDING", "[[3]], the depositor base was highly concentrated."],
            ["The announcement was meant to be a prudent repair.", "INTENDED", "The announcement [[4]] a prudent repair."],
            ["Supervisors did not press identified problems with enough force.", "ESCALATE", "Supervisors failed [[5]] problems with sufficient force."]
          ],
          answers: {
            1: ["originated in its"],
            2: ["channelled much of this inflow into", "channelled much of the inflow into", "channelled the inflow into"],
            3: ["Compounding the danger"],
            4: ["was intended as"],
            5: ["to escalate identified", "to escalate the identified"]
          },
          why: {
            1: ["Originate in.", "Originate in."],
            2: ["Channel into.", "Channel into."],
            3: ["Particípio no início — Compounding the danger.", "Participle clause — Compounding the danger."],
            4: ["Be intended as.", "Be intended as."],
            5: ["Fail to + verbo.", "Fail to + verb."]
          } }
      ]
    }
  }
};
