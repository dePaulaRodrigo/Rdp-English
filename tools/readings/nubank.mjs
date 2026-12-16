export default {
  set: "nubank", area: "negocios", icon: "💜", order: 811, year: 2013,
  title: "The Purple Card",
  sub: { pt: "Nubank: do cartão sem anuidade (2013) a um dos maiores bancos digitais do mundo", en: "Nubank: from a no-fee card (2013) to one of the world's largest digital banks" },
  sum: { pt: "Fundado em São Paulo em 2013, o Nubank começou com um único produto: um cartão de crédito roxo, sem anuidade, controlado por um aplicativo. Num mercado dominado por poucos bancos grandes e cheio de tarifas, a proposta atraiu milhões de clientes. Em 2021, a empresa abriu capital em Nova York e, em 2026, já passava de 130 milhões de clientes no Brasil, no México e na Colômbia. O texto explica a estratégia e os riscos desse crescimento.", en: "Founded in São Paulo in 2013, Nubank started with a single product: a purple credit card with no annual fee, managed through an app. In a market dominated by a few large banks and full of fees, the offer attracted millions of customers. In 2021, the company went public in New York and, by 2026, it had more than 130 million customers in Brazil, Mexico and Colombia. The text explains the strategy and the risks of this growth." },
  tags: ["business", "negócios", "Nubank", "fintech", "digital bank", "banco digital", "Brazil", "Brasil", "credit card", "cartão de crédito", "banking", "IPO", "competition", "concorrência", "customer experience"],
  pro: "business professional",
  about: "about the growth of Nubank",
  vocabCheck: "Check my business and finance vocabulary: tell me if any term would sound wrong or unusual to an English-speaking business analyst, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a business case study would phrase them.",
  sources: [
    ["Nubank — Nubank turns 13 as one of the most influential financial institutions in the world (2026)", "https://international.nubank.com.br/company/nubank-turns-13-as-one-of-the-most-influential-financial-institutions-in-the-world/"],
    ["Nubank blog — Nubank reaches 100 million customers: how we got here (2024)", "https://blog.nubank.com.br/nubank-100-million-customers/"],
    ["CNBC — Buffett-backed Nubank rises in trading on the NYSE in blockbuster IPO (2021)", "https://www.cnbc.com/2021/12/09/buffett-backed-nubank-rises-in-trading-on-the-nyse-in-blockbuster-ipo.html"],
    ["Banco Central do Brasil — Relatório de Economia Bancária", "https://www.bcb.gov.br/publicacoes/relatorioeconomiabancaria"],
  ],
  levels: {
    A2: {
      text: `
<h2>A bank in your phone</h2>
<p>In 2012, David Vélez, a young man from Colombia, moved to São Paulo. He wanted to open a bank account. It was very difficult: he waited a long time, filled out many papers and paid high fees. He thought: "There must be a better way."</p>
<p>In 2013, he started a company with two partners, Cristina Junqueira, from Brazil, and Edward Wible, from the United States. They called it Nubank. Their first product was simple: a purple credit card with no annual fee. Customers did everything in an app on their phones — no bank branch, no long lines.</p>
<p>At that time, a few big banks controlled most of the Brazilian market, and many people were unhappy with fees and bad service. Nubank grew very fast, mostly because happy customers told their friends. Later, it offered a digital bank account, loans, insurance and investments.</p>
<p>In December 2021, Nubank started selling its shares on the New York Stock Exchange. In 2024, it reached 100 million customers, and in 2026 it had about 135 million in Brazil, Mexico and Colombia. For millions of people, Nubank was their first credit card or bank account.</p>`,
      vocab: [["to move", "mudar-se"], ["bank account", "conta bancária"], ["to fill out", "preencher"], ["fee", "tarifa, taxa"], ["partner", "sócio"], ["product", "produto"], ["credit card", "cartão de crédito"], ["annual fee", "anuidade"], ["customer", "cliente"], ["bank branch", "agência bancária"], ["line", "fila"], ["to control", "controlar"], ["service", "atendimento, serviço"], ["loan", "empréstimo"], ["insurance", "seguro"], ["share", "ação"], ["stock exchange", "bolsa de valores"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: por que o Nubank foi criado? Qual foi o primeiro produto? Por que ele cresceu tão rápido?</p><p>Use o passado: <i>moved, wanted, started, grew</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: why was Nubank created? What was its first product? Why did it grow so fast?</p><p>Use the past: <i>moved, wanted, started, grew</i>.</p>` },
      ex: [
        [
          ["David Vélez had problems when he tried to ___.", ["open a bank account", "buy a phone", "find a job"], "Abrir uma conta bancária.", "Open a bank account."],
          ["Nubank's first product was ___.", ["a credit card with no annual fee", "a loan", "a bank branch"], "Cartão sem anuidade.", "A no-fee credit card."],
          ["Customers used Nubank ___.", ["through an app", "only in branches", "by letter"], "Por um aplicativo.", "Through an app."],
          ["Nubank grew fast mostly because ___.", ["happy customers told their friends", "it had many branches", "it was very expensive"], "Clientes satisfeitos indicavam amigos.", "Happy customers told friends."],
          ["In 2026, Nubank had about ___ customers.", ["135 million", "13.5 million", "1 million"], "Cerca de 135 milhões.", "About 135 million."]
        ],
        [
          ["Money you pay a bank for a service is a ___.", ["fee", "loan", "branch"], "Fee — tarifa.", "Fee."],
          ["A person who starts a company with you is your ___.", ["partner", "customer", "teller"], "Partner — sócio.", "Partner."],
          ["Money a bank lends you is a ___.", ["loan", "share", "fee"], "Loan — empréstimo.", "Loan."],
          ["A local office of a bank is a bank ___.", ["branch", "card", "line"], "Branch — agência.", "Branch."],
          ["A person who buys from a company is a ___.", ["customer", "partner", "product"], "Customer — cliente.", "Customer."]
        ],
        { lines: [
            "Opening a bank [[1]] in Brazil was slow and expensive.",
            "Nubank's first product was a purple credit card with no annual [[2]].",
            "Customers used an [[3]] instead of going to a bank branch.",
            "Happy [[4]] told their friends about it.",
            "Later, Nubank offered loans and [[5]], and it sold [[6]] in New York."
          ],
          bank: ["account", "fee", "app", "customers", "insurance", "shares", "branch", "letters", "tickets"],
          answers: { 1: "account", 2: "fee", 3: "app", 4: "customers", 5: "insurance", 6: "shares" },
          why: {
            1: ["Bank account — conta bancária.", "Bank account."],
            2: ["Annual fee — anuidade.", "Annual fee."],
            3: ["App — aplicativo.", "App."],
            4: ["Customers — clientes.", "Customers."],
            5: ["Insurance — seguro.", "Insurance."],
            6: ["Shares — ações.", "Shares."]
          } },
        { id: "have-to", title: "Had To, Didn't Have To",
          ipt: "Escolha a forma certa: had to (obrigação no passado), didn't have to (não era necessário) ou doesn't have to (não é necessário hoje).",
          ien: "Choose the correct form: had to (past obligation), didn't have to (it was not necessary) or doesn't have to (it is not necessary now).",
          lines: [
            "In 2012, David [[1]] fill out many papers to open an account.",
            "Nubank customers [[2]] go to a branch: they used an app.",
            "Before, people [[3]] pay high fees for a credit card.",
            "Today, a Nubank customer [[4]] wait in line.",
            "With the purple card, people [[5]] pay an annual fee."
          ],
          opts: { 1: ["had to", "didn't have to", "doesn't have to"], 2: ["didn't have to", "had to", "doesn't have"], 3: ["had to", "doesn't have to", "has to"], 4: ["doesn't have to", "didn't have to", "don't have to"], 5: ["didn't have to", "had to", "hasn't to"] },
          answers: { 1: "had to", 2: "didn't have to", 3: "had to", 4: "doesn't have to", 5: "didn't have to" },
          why: {
            1: ["Obrigação no passado — had to.", "Past obligation — had to."],
            2: ["Não era necessário — didn't have to.", "Not necessary in the past — didn't have to."],
            3: ["Obrigação no passado — had to.", "Past obligation — had to."],
            4: ["Presente, sujeito singular — doesn't have to.", "Present, singular — doesn't have to."],
            5: ["Não era necessário — didn't have to.", "Not necessary — didn't have to."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Competing with the big banks</h2>
<p>When Nubank was founded in São Paulo in May 2013, Brazilian banking was one of the most concentrated and expensive in the world. A handful of large banks held most deposits and loans, interest rates on credit cards could exceed 300% a year, and customers often complained about fees, bureaucracy and long queues in branches. Founder David Vélez, a Colombian investor who had struggled to open an account after moving to Brazil, saw that frustration as an opportunity.</p>
<p>Together with Cristina Junqueira and Edward Wible, he launched a simple first product in 2014: a purple Mastercard credit card with no annual fee, fully managed through a smartphone app. Customers could check their spending in real time, change their limit and talk to support by chat. Because the company had no branches, its costs per customer were much lower than those of traditional banks.</p>
<p>Growth came mostly through recommendations. Nubank invested heavily in customer service, and satisfied users brought in friends and family, which kept marketing costs low. The company then expanded its offer: a free digital account in 2017–2018, personal loans, insurance, investments and, after the launch of Pix, instant payments. It also entered Mexico and Colombia.</p>
<p>In December 2021, Nubank's parent company, Nu Holdings, went public on the New York Stock Exchange, raising about 2.6 billion dollars. Investors included Warren Buffett's Berkshire Hathaway. In May 2024, it passed 100 million customers, and by early 2026 it served about 135 million people. The company says it gave millions of Brazilians their first credit card or bank account. Its biggest challenges are managing credit risk — making sure customers repay their loans — and continuing to grow profitably as traditional banks improve their own digital services.</p>`,
      vocab: [["concentrated", "concentrado"], ["deposit", "depósito"], ["interest rate", "taxa de juros"], ["to exceed", "ultrapassar"], ["bureaucracy", "burocracia"], ["queue", "fila"], ["to struggle", "ter dificuldade"], ["frustration", "frustração"], ["opportunity", "oportunidade"], ["spending", "gastos"], ["limit", "limite"], ["support", "atendimento, suporte"], ["recommendation", "indicação, recomendação"], ["marketing costs", "custos de marketing"], ["instant payment", "pagamento instantâneo"], ["parent company", "controladora"], ["to go public", "abrir capital"], ["credit risk", "risco de crédito"], ["to repay", "pagar de volta, quitar"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, que problemas do mercado bancário brasileiro o Nubank aproveitou e como ele cresceu. Termine com a sua opinião: a chegada dos bancos digitais foi boa para os consumidores? Dê um exemplo da sua experiência.</p><p>Dica: use conectores como <i>because, as a result, also, however</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, which problems in the Brazilian banking market Nubank took advantage of and how it grew. End with your opinion: was the arrival of digital banks good for consumers? Give an example from your experience.</p><p>Tip: use linking words such as <i>because, as a result, also, however</i>.</p>` },
      ex: [
        [
          ["In 2013, Brazilian banking was ___.", ["concentrated and expensive", "cheap and competitive", "completely digital"], "Concentrado e caro.", "Concentrated and expensive."],
          ["Nubank's costs per customer were lower because ___.", ["it had no branches", "it charged high fees", "it had few employees in IT"], "Não tinha agências.", "It had no branches."],
          ["Nubank grew mainly through ___.", ["recommendations", "TV advertising", "buying other banks"], "Indicações.", "Recommendations."],
          ["Nu Holdings went public in ___.", ["December 2021", "May 2013", "May 2024"], "Dezembro de 2021.", "December 2021."],
          ["One of Nubank's biggest challenges is ___.", ["managing credit risk", "opening branches", "finding customers in Brazil"], "Gerenciar o risco de crédito.", "Managing credit risk."]
        ],
        { title: "Business Vocabulary in Context",
          lines: [
            "Credit card interest [[1]] could exceed 300% a year.",
            "Customers complained about bureaucracy and long [[2]].",
            "Vélez saw the customers' frustration as an [[3]].",
            "Satisfied customers made [[4]] to friends and family.",
            "In 2021, the company went [[5]] in New York.",
            "A bank must make sure customers [[6]] their loans."
          ],
          bank: ["rates", "queues", "opportunity", "recommendations", "public", "repay", "prices", "problem", "forget"],
          answers: { 1: "rates", 2: "queues", 3: "opportunity", 4: "recommendations", 5: "public", 6: "repay" },
          why: {
            1: ["Interest rates — taxas de juros.", "Interest rates."],
            2: ["Queues — filas.", "Queues."],
            3: ["Opportunity — oportunidade.", "Opportunity."],
            4: ["Recommendations — indicações.", "Recommendations."],
            5: ["Go public — abrir capital.", "Go public."],
            6: ["Repay — pagar de volta.", "Repay."]
          } },
        { lines: [
            "Brazilian banking was highly [[1]].",
            "Customers were [[2]] with the big banks.",
            "For customers, the app was very [[3]].",
            "The company [[4]] its offer to loans and insurance.",
            "Nubank's growth was very [[5]].",
            "The company must keep growing [[6]]."
          ],
          hint: { 1: "CONCENTRATE", 2: "SATISFIED", 3: "CONVENIENCE", 4: "EXPANSION", 5: "IMPRESS", 6: "PROFIT" },
          answers: { 1: "concentrated", 2: "dissatisfied", 3: "convenient", 4: "expanded", 5: "impressive", 6: "profitably" },
          why: {
            1: ["Particípio adjetivo — concentrated.", "Participial adjective — concentrated."],
            2: ["Dis- + satisfied — dissatisfied.", "Dis- + satisfied — dissatisfied."],
            3: ["Adjetivo de convenience — convenient.", "Adjective from convenience — convenient."],
            4: ["Verbo de expansion, no passado — expanded.", "Verb from expansion, past — expanded."],
            5: ["Adjetivo de impress — impressive.", "Adjective from impress — impressive."],
            6: ["Profit → profitable → profitably.", "Profit → profitable → profitably."]
          } },
        [
          ["Vélez's personal experience suggests that Nubank was born from ___.", ["a real customer problem", "a government plan", "a big bank's idea"], "Um problema real de cliente.", "A real customer problem."],
          ["Starting with one simple product was probably a way to ___.", ["focus resources and earn trust", "avoid customers", "copy big banks"], "Concentrar recursos e ganhar confiança.", "Focus resources and earn trust."],
          ["Low marketing costs were possible because ___.", ["customers recommended the company", "Nubank never advertised anywhere", "the government paid for ads"], "Clientes indicavam a empresa.", "Customers recommended it."],
          ["The last sentence suggests that Nubank's advantage ___.", ["may shrink as old banks go digital", "is permanent", "depends only on its color"], "Pode diminuir com bancos tradicionais digitais.", "It may shrink as old banks go digital."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Attacking a concentrated market</h2>
<p>Highly concentrated markets with dissatisfied customers are an entrepreneur's ideal target, but they are rarely easy to enter. Brazilian retail banking in the early 2010s fit that description. A small group of incumbent banks controlled most of the market, revolving credit card interest could reach several hundred percent a year, and branch networks and legacy technology imposed high costs that were passed on to customers through fees. Regulatory barriers, meanwhile, made launching a new bank slow and expensive.</p>
<p>Nubank, founded in May 2013 by David Vélez, Cristina Junqueira and Edward Wible, chose a narrow point of entry. Instead of trying to become a full-service bank at once, it issued a single product in 2014: a no-fee credit card controlled entirely through a mobile app. The choice was strategic. Credit cards were one of the most profitable products for incumbents and one of the most resented by consumers; a purely digital operation could offer them at far lower cost; and the card's distinctive purple color turned every purchase into free advertising. Heavy investment in customer service and a referral-driven growth model kept acquisition costs low.</p>
<p>From that foothold, the company expanded its product range — a digital account, personal loans, insurance, investments and, with the arrival of Pix in 2020, instant payments — and its geography, entering Mexico and Colombia. Regulatory changes by Brazil's Central Bank aimed at increasing competition, including new categories of payment and credit institutions, also helped fintechs scale. When Nu Holdings listed on the New York Stock Exchange in December 2021, raising about $2.6 billion, it was valued above several large Brazilian banks.</p>
<p>The model's main exposure lies in lending. Serving customers who previously lacked access to credit is socially valuable and commercially attractive, but it requires accurate risk assessment; default rates can rise sharply in economic downturns. With some 135 million customers by 2026, Nubank has shown that a digital challenger can reach the scale of an incumbent. Whether it can retain its cost advantage as it becomes one is the question now facing management.</p>`,
      vocab: [["retail banking", "varejo bancário"], ["revolving credit", "crédito rotativo"], ["legacy technology", "tecnologia legada"], ["to pass on (costs)", "repassar (custos)"], ["regulatory barrier", "barreira regulatória"], ["point of entry", "ponto de entrada"], ["full-service bank", "banco completo"], ["to issue (a card)", "emitir (um cartão)"], ["resented", "detestado, malvisto"], ["referral", "indicação"], ["acquisition cost", "custo de aquisição (de clientes)"], ["foothold", "ponto de apoio"], ["product range", "linha de produtos"], ["to scale", "ganhar escala"], ["to list (on a stock exchange)", "listar-se (na bolsa)"], ["exposure", "exposição (a risco)"], ["lending", "concessão de crédito"], ["risk assessment", "avaliação de risco"], ["default rate", "taxa de inadimplência"], ["downturn", "desaceleração, crise"], ["challenger", "desafiante"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Analise, como num estudo de caso, por que o cartão de crédito foi um bom ponto de entrada para o Nubank.</li><li>Discuta o principal risco do modelo hoje e sugira como a empresa poderia lidar com ele.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Analyze, as in a case study, why the credit card was a good point of entry for Nubank.</li><li>Discuss the model's main risk today and suggest how the company could deal with it.</li></ol>` },
      ex: [
        [
          ["The first paragraph describes Brazilian retail banking as ___.", ["concentrated, costly and hard to enter", "open and competitive", "fully digital"], "Concentrado, caro e difícil de entrar.", "Concentrated, costly and hard to enter."],
          ["Nubank chose a \"narrow point of entry\" by ___.", ["launching a single product", "buying a bank", "opening many branches"], "Lançando um só produto.", "Launching a single product."],
          ["The purple color helped because it ___.", ["turned purchases into free advertising", "was cheaper to print", "was required by law"], "Cada compra virava propaganda.", "Purchases became free ads."],
          ["Central Bank regulatory changes ___.", ["helped fintechs grow", "blocked Nubank", "raised interest rates"], "Ajudaram as fintechs a crescer.", "They helped fintechs scale."],
          ["The final question is whether Nubank can ___.", ["keep its cost advantage as it grows", "find customers", "list on a stock exchange"], "Manter a vantagem de custo ao crescer.", "Keep its cost advantage as it grows."]
        ],
        { lines: [
            "Brazilian retail banking in the early 2010s fit [[1]] description.",
            "High costs were passed [[2]] to customers through fees.",
            "Instead of becoming a full-service bank [[3]] once, it issued a single product.",
            "Credit cards were one of the most resented products [[4]] consumers.",
            "From that foothold, the company expanded [[5]] product range.",
            "It was valued [[6]] several large Brazilian banks.",
            "The model's main exposure lies [[7]] lending.",
            "Default rates can rise sharply [[8]] economic downturns."
          ],
          answers: { 1: "that", 2: "on", 3: "at", 4: "by", 5: "its", 6: "above", 7: "in", 8: ["in", "during"] },
          why: {
            1: ["Fit that description — encaixar-se nessa descrição.", "Fit that description."],
            2: ["Pass on — repassar.", "Pass on."],
            3: ["At once — de uma vez.", "At once."],
            4: ["Resented by — detestado por.", "Resented by."],
            5: ["Possessivo — its.", "Possessive — its."],
            6: ["Valued above — avaliado acima de.", "Valued above."],
            7: ["Lie in — estar em.", "Lie in."],
            8: ["In downturns — em crises.", "In downturns."]
          } },
        { lines: [
            "Customers were deeply [[1]] with fees.",
            "Credit cards were very [[2]] for incumbents.",
            "The card's color was very [[3]].",
            "Nubank relied on a [[4]]-driven growth model.",
            "Accurate risk [[5]] is essential in lending.",
            "Can the company [[6]] its cost advantage?"
          ],
          hint: { 1: "SATISFY", 2: "PROFIT", 3: "DISTINCT", 4: "REFER", 5: "ASSESS", 6: "RETENTION" },
          answers: { 1: "dissatisfied", 2: "profitable", 3: "distinctive", 4: "referral", 5: "assessment", 6: "retain" },
          why: {
            1: ["Dis- + satisfied — dissatisfied.", "Dis- + satisfied — dissatisfied."],
            2: ["Profit + -able — profitable.", "Profit + -able — profitable."],
            3: ["Adjetivo de distinct — distinctive.", "Adjective from distinct — distinctive."],
            4: ["Substantivo de refer — referral.", "Noun from refer — referral."],
            5: ["Substantivo de assess — assessment.", "Noun from assess — assessment."],
            6: ["Verbo de retention — retain.", "Verb from retention — retain."]
          } },
        { lines: [
            ["Banks passed their high costs to customers through fees.", "ON", "High costs [[1]] to customers through fees."],
            ["Nubank did not try to become a full-service bank immediately.", "ONCE", "Nubank did not try to become a full-service bank [[2]]."],
            ["Consumers disliked credit cards more than most other products.", "RESENTED", "Credit cards were one of [[3]] products."],
            ["The company used its first product as a base to expand.", "FOOTHOLD", "The company used its first product [[4]] to expand."],
            ["The main risk of the model is in lending.", "LIES", "The model's main exposure [[5]] lending."]
          ],
          answers: {
            1: ["were passed on"],
            2: ["all at once", "at once"],
            3: ["the most resented"],
            4: ["as a foothold"],
            5: ["lies in"]
          },
          why: {
            1: ["Passiva de pass on.", "Passive of pass on."],
            2: ["At once — de uma vez.", "At once."],
            3: ["Superlativo — the most resented.", "Superlative — the most resented."],
            4: ["As a foothold — como ponto de apoio.", "As a foothold."],
            5: ["Lie in.", "Lie in."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Nubank and the contestability of banking</h2>
<p>Economists describe a market as contestable when the threat of entry disciplines incumbents even if few entrants actually arrive. For much of its history, Brazilian retail banking was not contestable in that sense. Regulatory licensing, capital requirements, the cost of physical distribution and the stickiness of customer relationships allowed a small number of large banks to sustain high spreads and fees, with revolving credit card interest at times running into the hundreds of percent per year. Nubank's trajectory since its founding in 2013 is a case study in how technology and regulation together can lower barriers that once seemed structural.</p>
<p>The company's initial design reflected an acute reading of where incumbents were most vulnerable. Its first product, a no-fee credit card managed entirely through a smartphone application, targeted a line of business that was both highly profitable for banks and widely resented by consumers. Operating without branches and on modern cloud-based infrastructure, Nubank could serve customers at a fraction of incumbents' unit costs; investing disproportionately in service quality, it converted satisfaction into referrals that substituted for expensive advertising. The distinctive purple card itself functioned as a marketing channel.</p>
<p>Regulatory evolution amplified these advantages. Brazil's Central Bank pursued an agenda of competition and financial inclusion, creating licensing categories for payment and direct-credit institutions, introducing open finance and, in 2020, launching Pix, an instant payment system that eroded the value of incumbents' payment networks. Nubank leveraged this environment to broaden its offering — accounts, loans, insurance, investments — and to expand into Mexico and Colombia. Its listing on the New York Stock Exchange in December 2021, raising roughly $2.6 billion, signaled international confidence in the model, and by 2026 it reported some 135 million customers.</p>
<p>Scale, however, transforms the questions a challenger must answer. Lending to customers with limited credit histories expands inclusion but heightens sensitivity to macroeconomic cycles; underwriting models that perform well during expansions may prove optimistic in downturns. Incumbents, for their part, have digitized aggressively and launched their own low-cost brands, narrowing the experience gap. And as Nubank grows into a systemically relevant institution, it faces the regulatory expectations — and the organizational complexity — that once distinguished the incumbents it set out to challenge. Its legacy may ultimately lie less in its own market share than in having made Brazilian banking demonstrably more contestable.</p>`,
      vocab: [["contestable market", "mercado contestável"], ["to discipline", "disciplinar"], ["entrant", "entrante (novo concorrente)"], ["licensing", "licenciamento"], ["capital requirements", "exigências de capital"], ["stickiness", "fidelidade forçada, aderência"], ["spread", "spread bancário"], ["structural", "estrutural"], ["acute", "aguçado"], ["unit cost", "custo unitário"], ["to substitute for", "substituir"], ["financial inclusion", "inclusão financeira"], ["direct-credit institution", "sociedade de crédito direto"], ["open finance", "open finance"], ["to erode", "corroer"], ["to leverage", "aproveitar"], ["credit history", "histórico de crédito"], ["macroeconomic cycle", "ciclo macroeconômico"], ["underwriting model", "modelo de concessão de crédito"], ["experience gap", "diferença de experiência"], ["systemically relevant", "sistemicamente relevante"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o sucesso do Nubank se deve mais à inovação da empresa ou às mudanças regulatórias do Banco Central? O que isso sugere sobre o papel do governo na concorrência?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: is Nubank's success due more to the company's innovation or to the Central Bank's regulatory changes? What does this suggest about the role of government in competition?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether Nubank's success is due more to innovation or to regulatory change",
      ex: [
        [
          ["A \"contestable\" market is one in which ___.", ["the threat of entry disciplines incumbents", "there are no regulations", "only one company operates"], "A ameaça de entrada disciplina os incumbentes.", "The threat of entry disciplines incumbents."],
          ["According to the author, Nubank's first product targeted a business that was ___.", ["profitable for banks and resented by consumers", "unprofitable", "unknown in Brazil"], "Lucrativo e detestado.", "Profitable and resented."],
          ["Referrals \"substituted for expensive advertising\" means that ___.", ["satisfied customers did the marketing", "Nubank paid customers", "advertising was illegal"], "Clientes satisfeitos faziam o marketing.", "Satisfied customers did the marketing."],
          ["Pix is presented as a measure that ___.", ["weakened incumbents' payment networks", "helped only big banks", "replaced credit cards"], "Corroeu o valor das redes dos incumbentes.", "It eroded incumbents' payment networks."],
          ["Lending to customers with limited credit histories ___.", ["increases inclusion but also risk", "has no risks", "is forbidden"], "Aumenta a inclusão e o risco.", "Increases inclusion and risk."],
          ["The final sentence suggests Nubank's most lasting effect may be ___.", ["making the market more competitive", "its market share", "its purple color"], "Tornar o mercado mais contestável.", "Making the market more contestable."]
        ],
        { lines: [
            "The threat of entry disciplines incumbents even [[1]] few entrants arrive.",
            "Revolving interest at times ran [[2]] the hundreds of percent per year.",
            "Nubank could serve customers at a fraction [[3]] incumbents' costs.",
            "Referrals substituted [[4]] expensive advertising.",
            "Nubank leveraged this environment to broaden [[5]] offering.",
            "Models that perform well in expansions may prove optimistic [[6]] downturns.",
            "Incumbents, for [[7]] part, have digitized aggressively.",
            "Its legacy may lie less in its own market share [[8]] in making banking more contestable."
          ],
          answers: { 1: ["if", "though", "when"], 2: "into", 3: "of", 4: "for", 5: "its", 6: ["in", "during"], 7: "their", 8: "than" },
          why: {
            1: ["Even if — mesmo que.", "Even if."],
            2: ["Run into — chegar a.", "Run into."],
            3: ["A fraction of — uma fração de.", "A fraction of."],
            4: ["Substitute for — substituir.", "Substitute for."],
            5: ["Possessivo — its.", "Possessive — its."],
            6: ["In downturns.", "In downturns."],
            7: ["For their part — por sua vez.", "For their part."],
            8: ["Less X than Y.", "Less X than Y."]
          } },
        { lines: [
            "Brazilian banking was not [[1]] for much of its history.",
            "The [[2]] of customer relationships protected incumbents.",
            "Nubank showed that some barriers were not truly [[3]].",
            "Regulation [[4]] Nubank's advantages.",
            "Lending to new customers [[5]] sensitivity to economic cycles.",
            "Nubank has become a [[6]] relevant institution."
          ],
          hint: { 1: "CONTEST", 2: "STICKY", 3: "STRUCTURE", 4: "AMPLE", 5: "HEIGHT", 6: "SYSTEM" },
          answers: { 1: "contestable", 2: "stickiness", 3: "structural", 4: "amplified", 5: "heightens", 6: "systemically" },
          why: {
            1: ["Contest + -able — contestable.", "Contest + -able — contestable."],
            2: ["Sticky + -ness — stickiness.", "Sticky + -ness — stickiness."],
            3: ["Adjetivo de structure — structural.", "Adjective from structure — structural."],
            4: ["Amplify, no passado — amplified.", "Amplify, past — amplified."],
            5: ["Height + -en, terceira pessoa — heightens.", "Height + -en, third person — heightens."],
            6: ["System → systemic → systemically.", "System → systemic → systemically."]
          } },
        { lines: [
            ["Incumbents are disciplined by the threat of entry, even if few entrants arrive.", "EVEN", "The threat of entry disciplines incumbents [[1]] entrants arrive."],
            ["Nubank's costs were only a small part of the incumbents' costs.", "FRACTION", "Nubank served customers at [[2]] incumbents' costs."],
            ["Referrals replaced expensive advertising.", "SUBSTITUTED", "Referrals [[3]] advertising."],
            ["Incumbents, on their side, have digitized aggressively.", "PART", "Incumbents, [[4]], have digitized aggressively."],
            ["Its legacy is more about making banking contestable than about its market share.", "LESS", "Its legacy may lie [[5]] market share than in making banking contestable."]
          ],
          answers: {
            1: ["even if few", "even when few", "even though few"],
            2: ["a fraction of"],
            3: ["substituted for expensive"],
            4: ["for their part"],
            5: ["less in its own", "less in its"]
          },
          why: {
            1: ["Even if — mesmo que.", "Even if."],
            2: ["A fraction of.", "A fraction of."],
            3: ["Substitute for.", "Substitute for."],
            4: ["For their part — por sua vez.", "For their part."],
            5: ["Lie less in X than in Y.", "Lie less in X than in Y."]
          } }
      ]
    }
  }
};
