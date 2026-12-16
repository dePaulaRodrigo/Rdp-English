export default {
  set: "nvidia-cuda", area: "negocios", icon: "🟩", order: 791, year: 2023,
  title: "The Long Bet",
  sub: { pt: "Como a aposta da Nvidia no CUDA, em 2006, a transformou na empresa da era da IA", en: "How Nvidia's 2006 bet on CUDA turned it into the company of the AI era" },
  sum: { pt: "Em 2006, a Nvidia, conhecida pelas placas de vídeo para games, lançou o CUDA, uma plataforma para usar seus chips em qualquer tipo de cálculo. Durante anos, investidores não viram retorno. Quando a inteligência artificial explodiu, a aposta se pagou: em 2023 a empresa passou de 1 trilhão de dólares em valor de mercado e, em julho de 2025, foi a primeira a chegar a 4 trilhões. O texto explica a estratégia e o que ela ensina sobre ecossistemas e paciência.", en: "In 2006, Nvidia, known for gaming graphics cards, launched CUDA, a platform for using its chips for any kind of calculation. For years, investors saw no return. When artificial intelligence exploded, the bet paid off: in 2023 the company passed one trillion dollars in market value and, in July 2025, became the first to reach four trillion. The text explains the strategy and what it teaches about ecosystems and patience." },
  tags: ["business", "negócios", "Nvidia", "CUDA", "GPU", "chips", "semiconductors", "semicondutores", "artificial intelligence", "inteligência artificial", "strategy", "estratégia", "ecosystem", "ecossistema", "market value"],
  pro: "business professional",
  about: "about Nvidia's strategy with CUDA",
  vocabCheck: "Check my business vocabulary: tell me if any term would sound wrong or unusual to an English-speaking business analyst, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a business magazine or strategy case study would phrase them.",
  sources: [
    ["Yahoo Finance — Nvidia: how the chipmaker evolved from a gaming startup to an AI giant (2025)", "https://finance.yahoo.com/news/nvidia-how-the-chipmaker-evolved-from-a-gaming-startup-to-an-ai-giant-140140110.html"],
    ["NBC News — Nvidia becomes first company worth $4 trillion: what to know (2025)", "https://www.nbcnews.com/business/business-news/nvidia-becomes-first-company-worth-4-trillion-what-to-know-rcna217721"],
    ["NVIDIA Developer — CUDA Zone", "https://developer.nvidia.com/cuda-zone"],
    ["Krizhevsky, Sutskever and Hinton — ImageNet Classification with Deep Convolutional Neural Networks (2012)", "https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html"],
  ],
  levels: {
    A2: {
      text: `
<h2>From video games to artificial intelligence</h2>
<p>Nvidia is an American company. For many years, it was famous for one product: graphics cards, the chips that make video games look beautiful. These chips, called GPUs, are very good at doing many small calculations at the same time.</p>
<p>In 2006, Nvidia had an idea. Scientists and programmers could use GPUs for other jobs too, not only for games. So the company created CUDA, a free tool that helps programmers use GPUs for any kind of calculation. It cost Nvidia a lot of money, and for years, it did not make much profit. Some investors thought it was a mistake.</p>
<p>Then artificial intelligence changed everything. In 2012, researchers used two Nvidia GPUs to train a program that recognized images much better than any program before. After that, AI researchers everywhere started to use Nvidia chips and CUDA. When ChatGPT arrived in 2022, companies needed thousands of GPUs to train and run AI.</p>
<p>Nvidia's value grew fast. In 2023, the company was worth more than one trillion dollars. In July 2025, it became the first company in history worth four trillion dollars. Its old idea was finally paying off.</p>`,
      vocab: [["graphics card", "placa de vídeo"], ["chip", "chip"], ["calculation", "cálculo"], ["at the same time", "ao mesmo tempo"], ["idea", "ideia"], ["tool", "ferramenta"], ["profit", "lucro"], ["investor", "investidor"], ["mistake", "erro"], ["researcher", "pesquisador"], ["to train (AI)", "treinar (IA)"], ["to recognize", "reconhecer"], ["value", "valor"], ["to be worth", "valer"], ["to pay off", "valer a pena, dar retorno"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é o CUDA? Por que alguns investidores acharam que era um erro? Como a inteligência artificial mudou a história da Nvidia?</p><p>Use o passado: <i>created, thought, used, became</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what is CUDA? Why did some investors think it was a mistake? How did artificial intelligence change Nvidia's story?</p><p>Use the past: <i>created, thought, used, became</i>.</p>` },
      ex: [
        [
          ["For many years, Nvidia was famous for ___.", ["graphics cards", "smartphones", "social media"], "Placas de vídeo.", "Graphics cards."],
          ["GPUs are very good at ___.", ["doing many small calculations at the same time", "storing photos", "making phone calls"], "Muitos cálculos ao mesmo tempo.", "Many calculations at the same time."],
          ["CUDA helps programmers ___.", ["use GPUs for any kind of calculation", "design video games only", "sell chips"], "Usar GPUs para qualquer cálculo.", "Use GPUs for any calculation."],
          ["In 2012, researchers used Nvidia GPUs to ___.", ["recognize images", "play games", "send emails"], "Reconhecer imagens.", "Recognize images."],
          ["In July 2025, Nvidia became the first company worth ___.", ["four trillion dollars", "one billion dollars", "four million dollars"], "Quatro trilhões de dólares.", "Four trillion dollars."]
        ],
        [
          ["Money that a company earns after paying its costs is ___.", ["profit", "value", "tool"], "Profit — lucro.", "Profit."],
          ["A person who puts money into a company is an ___.", ["investor", "researcher", "programmer"], "Investor — investidor.", "Investor."],
          ["Something you use to do a job is a ___.", ["tool", "chip", "mistake"], "Tool — ferramenta.", "Tool."],
          ["When an effort finally gives good results, it pays ___.", ["off", "on", "in"], "Pay off — dar retorno.", "Pay off."],
          ["Something you do wrong is a ___.", ["mistake", "value", "card"], "Mistake — erro.", "Mistake."]
        ],
        { lines: [
            "Nvidia was famous for graphics [[1]] for video games.",
            "In 2006, it created CUDA, a free [[2]] for programmers.",
            "For years, CUDA did not make much [[3]].",
            "AI [[4]] started to use Nvidia chips after 2012.",
            "In 2025, the company was [[5]] four trillion dollars: the old idea finally paid [[6]]."
          ],
          bank: ["cards", "tool", "profit", "researchers", "worth", "off", "phones", "doctors", "up"],
          answers: { 1: "cards", 2: "tool", 3: "profit", 4: "researchers", 5: "worth", 6: "off" },
          why: {
            1: ["Graphics cards — placas de vídeo.", "Graphics cards."],
            2: ["Tool — ferramenta.", "Tool."],
            3: ["Profit — lucro.", "Profit."],
            4: ["Researchers — pesquisadores.", "Researchers."],
            5: ["Be worth — valer.", "Be worth."],
            6: ["Pay off — dar retorno.", "Pay off."]
          } },
        { id: "past-continuous", title: "What Was Happening?",
          ipt: "Escolha a forma certa: passado contínuo (was/were + -ing) para a ação em andamento, passado simples para a ação que acontece no meio dela.",
          ien: "Choose the correct form: past continuous (was/were + -ing) for the action in progress, past simple for the action that happens in the middle of it.",
          lines: [
            "Nvidia [[1]] chips for games when it had the idea for CUDA.",
            "Investors were complaining about costs when AI [[2]] to grow.",
            "Researchers [[3]] with GPUs when they made a big discovery in 2012.",
            "Companies were looking for more chips when ChatGPT [[4]].",
            "Nvidia's value [[5]] fast when it reached four trillion dollars."
          ],
          opts: { 1: ["was making", "were making", "made"], 2: ["started", "was starting to", "starts"], 3: ["were working", "was working", "work"], 4: ["arrived", "was arriving", "arrives"], 5: ["was growing", "were growing", "grows"] },
          answers: { 1: "was making", 2: "started", 3: "were working", 4: "arrived", 5: "was growing" },
          why: {
            1: ["Ação em andamento, sujeito singular — was making.", "Action in progress, singular — was making."],
            2: ["Ação que acontece no meio — started.", "The interrupting action — started."],
            3: ["Sujeito plural — were working.", "Plural subject — were working."],
            4: ["Ação pontual — arrived.", "Single event — arrived."],
            5: ["Ação em andamento, singular — was growing.", "In progress, singular — was growing."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Why Nvidia gave away its most important product</h2>
<p>In the early 2000s, Nvidia sold graphics processing units (GPUs) mainly to gamers. A GPU contains hundreds or thousands of small cores that perform calculations in parallel, which is perfect for drawing millions of pixels. Some scientists noticed that the same ability could speed up other tasks, such as simulations, but programming a GPU for anything except graphics was extremely difficult.</p>
<p>In 2006, Nvidia launched CUDA, a software platform that let programmers use its GPUs for general-purpose computing with familiar languages like C. The company made CUDA free and added support for it to all its new chips, even cheap ones. It also spent years training developers, funding university courses and building libraries of ready-made code. Between 2006 and 2017, Nvidia invested billions of dollars in research and development, much of it connected to CUDA, while the business results were modest. Many investors questioned the strategy.</p>
<p>The turning point came from artificial intelligence. In 2012, a neural network called AlexNet, trained on two Nvidia gaming GPUs, won a major image-recognition competition by a large margin. Researchers realized that GPUs could train neural networks far faster than ordinary processors, and almost all of them were already using CUDA. Nvidia then designed chips and systems specifically for AI.</p>
<p>When the generative AI boom began in late 2022, technology companies rushed to buy Nvidia's data center chips. Its market value passed one trillion dollars in 2023, and on 9 July 2025 it became the first public company to reach four trillion. Competitors make powerful chips too, but switching is costly because so much AI software is written for CUDA. Nvidia's real advantage, analysts say, is not only its hardware but the ecosystem it spent almost two decades building.</p>`,
      vocab: [["to give away", "dar de graça"], ["core", "núcleo"], ["in parallel", "em paralelo"], ["pixel", "pixel"], ["to speed up", "acelerar"], ["simulation", "simulação"], ["general-purpose computing", "computação de uso geral"], ["developer", "desenvolvedor"], ["to fund", "financiar"], ["library (code)", "biblioteca (de código)"], ["research and development", "pesquisa e desenvolvimento"], ["to question", "questionar"], ["turning point", "ponto de virada"], ["by a large margin", "por larga margem"], ["boom", "boom, explosão"], ["to rush", "correr, apressar-se"], ["data center", "data center"], ["market value", "valor de mercado"], ["to switch", "trocar, mudar"], ["ecosystem", "ecossistema"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que a Nvidia ofereceu o CUDA de graça e como isso a ajudou quando a IA cresceu. Termine com a sua opinião: empresas deveriam fazer apostas de longo prazo, mesmo que os investidores reclamem?</p><p>Dica: use conectores como <i>because, although, as a result, in my opinion</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Nvidia offered CUDA for free and how this helped it when AI grew. End with your opinion: should companies make long-term bets even if investors complain?</p><p>Tip: use linking words such as <i>because, although, as a result, in my opinion</i>.</p>` },
      ex: [
        [
          ["Before CUDA, programming a GPU for non-graphics tasks was ___.", ["extremely difficult", "very easy", "illegal"], "Extremamente difícil.", "Extremely difficult."],
          ["Nvidia added CUDA support to ___.", ["all its new chips, even cheap ones", "only its most expensive chips", "its competitors' chips"], "A todos os chips novos, até os baratos.", "All new chips, even cheap ones."],
          ["For years, the business results of the strategy were ___.", ["modest", "spectacular", "negative for customers"], "Modestos.", "Modest."],
          ["AlexNet was important because it showed that GPUs could ___.", ["train neural networks much faster", "replace programmers", "make games cheaper"], "Treinar redes neurais muito mais rápido.", "Train neural networks much faster."],
          ["Switching to competitors is costly because ___.", ["so much AI software is written for CUDA", "competitors' chips are weak", "it is forbidden"], "Muito software de IA é feito para CUDA.", "Much AI software is written for CUDA."]
        ],
        { title: "Business Vocabulary in Context",
          lines: [
            "Nvidia decided to give CUDA [[1]] for free.",
            "The company invested billions in research and [[2]].",
            "Many investors [[3]] the strategy for years.",
            "AlexNet was the [[4]] point for GPUs in AI.",
            "In 2022, companies [[5]] to buy data center chips.",
            "Nvidia's main advantage is the [[6]] around its chips."
          ],
          bank: ["away", "development", "questioned", "turning", "rushed", "ecosystem", "marketing", "loved", "price"],
          answers: { 1: "away", 2: "development", 3: "questioned", 4: "turning", 5: "rushed", 6: "ecosystem" },
          why: {
            1: ["Give away — dar de graça.", "Give away."],
            2: ["Research and development (R&D).", "Research and development."],
            3: ["Question — questionar.", "Question."],
            4: ["Turning point — ponto de virada.", "Turning point."],
            5: ["Rush — correr para.", "Rush."],
            6: ["Ecosystem — ecossistema.", "Ecosystem."]
          } },
        { lines: [
            "GPUs perform calculations in [[1]].",
            "CUDA made general-purpose computing more [[2]].",
            "The strategy was a big [[3]] for the company.",
            "AlexNet's victory was very [[4]].",
            "Nvidia's [[5]] make powerful chips too.",
            "Switching to another platform is [[6]]."
          ],
          hint: { 1: "PARALLELISM", 2: "ACCESS", 3: "INVEST", 4: "CONVINCE", 5: "COMPETE", 6: "COST" },
          answers: { 1: "parallel", 2: "accessible", 3: "investment", 4: "convincing", 5: "competitors", 6: "costly" },
          why: {
            1: ["In parallel — em paralelo.", "In parallel."],
            2: ["Access + -ible — accessible.", "Access + -ible — accessible."],
            3: ["Substantivo de invest — investment.", "Noun from invest — investment."],
            4: ["Adjetivo em -ING — convincing.", "Adjective in -ING — convincing."],
            5: ["Substantivo de pessoa, plural — competitors.", "Person noun, plural — competitors."],
            6: ["Adjetivo — costly.", "Adjective — costly."]
          } },
        [
          ["Nvidia made CUDA free probably because it wanted ___.", ["as many developers as possible to use its chips", "to lose money", "to stop selling GPUs"], "O máximo de desenvolvedores usando seus chips.", "As many developers as possible on its chips."],
          ["The text suggests that the success of CUDA depended partly on ___.", ["an event Nvidia did not plan: the rise of AI", "lower chip prices", "government support"], "Um evento não planejado: a IA.", "An unplanned event: the rise of AI."],
          ["Training developers and funding courses suggests that Nvidia ___.", ["invested in people, not only in technology", "had too many employees", "wanted to become a university"], "Investiu em pessoas também.", "It invested in people too."],
          ["The final sentence suggests Nvidia's position is strong because ___.", ["its software ecosystem is hard to replace", "it has no competitors", "its chips are the cheapest"], "O ecossistema é difícil de substituir.", "Its ecosystem is hard to replace."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Building a moat before the castle</h2>
<p>Corporate strategy textbooks distinguish between advantages that competitors can copy and those that compound over time. Nvidia's rise to the top of the global market-value rankings is a striking illustration of the second kind. The company's processors are formidable, but its most durable asset is a software platform launched almost two decades before the generative AI boom made it indispensable.</p>
<p>In 2006, when Nvidia unveiled CUDA, graphics processors were specialized devices for rendering images. Their massively parallel architecture made them potentially useful for scientific computing, yet exploiting that potential required obscure graphics-programming techniques. CUDA allowed developers to write general-purpose code for GPUs in a dialect of C, and Nvidia took a series of decisions that sacrificed short-term margins for long-term reach: it built CUDA compatibility into its entire product line, including consumer gaming cards, distributed the toolkit free of charge and invested heavily in libraries, documentation and university partnerships. For years, the payoff was elusive. Revenue from scientific and data-center applications remained small, and some shareholders saw the spending as a distraction from the core business.</p>
<p>The inflection point came in 2012, when AlexNet, a deep neural network trained on two consumer Nvidia GPUs, outperformed rival approaches in the ImageNet image-recognition challenge by a wide margin. Deep learning research subsequently standardized on Nvidia hardware and, crucially, on CUDA-based software, including libraries such as cuDNN that later underpinned major machine-learning frameworks. Nvidia doubled down, designing data-center accelerators and complete systems optimized for AI.</p>
<p>When demand for AI computing surged after the launch of ChatGPT in late 2022, Nvidia was positioned to capture an outsized share of it. Its market capitalization passed $1 trillion in 2023 and, on 9 July 2025, it became the first public company to exceed $4 trillion. Rivals have developed competitive chips, and large customers are designing their own. Yet the switching costs created by millions of developers, years of optimized code and a mature toolchain remain substantial — a moat dug long before anyone knew how valuable the castle would become.</p>`,
      vocab: [["moat", "fosso (vantagem competitiva duradoura)"], ["to compound", "acumular-se, crescer sobre si mesmo"], ["striking", "marcante"], ["durable asset", "ativo duradouro"], ["indispensable", "indispensável"], ["to unveil", "revelar, lançar"], ["to render", "renderizar"], ["massively parallel", "massivamente paralelo"], ["obscure", "obscuro, pouco conhecido"], ["dialect", "dialeto"], ["margin", "margem (de lucro)"], ["reach", "alcance"], ["toolkit", "conjunto de ferramentas"], ["elusive", "difícil de alcançar"], ["shareholder", "acionista"], ["inflection point", "ponto de inflexão"], ["to outperform", "superar o desempenho de"], ["to underpin", "sustentar"], ["to double down", "redobrar a aposta"], ["accelerator", "acelerador (chip)"], ["outsized", "desproporcionalmente grande"], ["switching costs", "custos de troca"], ["toolchain", "cadeia de ferramentas"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num estudo de caso curto, a estratégia da Nvidia com o CUDA e por que ela criou custos de troca altos para os clientes.</li><li>Discuta os riscos: o que poderia ameaçar essa vantagem nos próximos anos?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a short case study, Nvidia's strategy with CUDA and why it created high switching costs for customers.</li><li>Discuss the risks: what could threaten this advantage in the coming years?</li></ol>` },
      ex: [
        [
          ["The first paragraph presents Nvidia as an example of ___.", ["an advantage that compounds over time", "an advantage that is easy to copy", "a company with weak products"], "Uma vantagem que se acumula.", "An advantage that compounds."],
          ["Nvidia \"sacrificed short-term margins for long-term reach\" by ___.", ["making CUDA free and widely available", "raising chip prices", "stopping gaming products"], "Tornando o CUDA gratuito e amplamente disponível.", "Making CUDA free and widely available."],
          ["Some shareholders saw the CUDA spending as ___.", ["a distraction from the core business", "the main source of revenue", "illegal"], "Distração do negócio principal.", "A distraction from the core business."],
          ["After AlexNet, deep learning research ___.", ["standardized on Nvidia hardware and software", "abandoned GPUs", "moved to phones"], "Padronizou-se em Nvidia.", "It standardized on Nvidia."],
          ["The image of the moat and the castle suggests that Nvidia ___.", ["built its defense before the market's value was clear", "built a real castle", "copied its rivals"], "Construiu a defesa antes de o valor ficar claro.", "It built its defense before the value was clear."]
        ],
        { lines: [
            "Strategy textbooks distinguish [[1]] advantages competitors can copy and those that compound.",
            "Its most durable asset is a software platform launched almost two decades [[2]] the AI boom.",
            "Exploiting that potential required obscure graphics-programming techniques, [[3]] CUDA changed.",
            "Nvidia sacrificed short-term margins [[4]] long-term reach.",
            "It distributed the toolkit free [[5]] charge.",
            "AlexNet outperformed rival approaches [[6]] a wide margin.",
            "Nvidia was positioned to capture an outsized share [[7]] it.",
            "Switching costs remain substantial, [[8]] rivals have developed competitive chips."
          ],
          answers: { 1: "between", 2: "before", 3: ["which", "something"], 4: "for", 5: "of", 6: "by", 7: "of", 8: ["although", "though", "even though"] },
          why: {
            1: ["Distinguish between — distinguir entre.", "Distinguish between."],
            2: ["X years before — X anos antes de.", "X years before."],
            3: ["Which — o que (refere-se à ideia anterior).", "Which — refers to the previous idea."],
            4: ["Sacrifice X for Y.", "Sacrifice X for Y."],
            5: ["Free of charge — gratuitamente.", "Free of charge."],
            6: ["By a wide margin — por larga margem.", "By a wide margin."],
            7: ["A share of — uma parcela de.", "A share of."],
            8: ["Concessão — although.", "Concession — although."]
          } },
        { lines: [
            "CUDA became [[1]] for AI researchers.",
            "For years, the payoff remained [[2]].",
            "Nvidia showed long-term [[3]] in its strategy.",
            "AlexNet [[4]] all rival approaches.",
            "Nvidia's [[5]] passed $1 trillion in 2023.",
            "The software toolchain is now very [[6]]."
          ],
          hint: { 1: "DISPENSE", 2: "ELUDE", 3: "COMMIT", 4: "PERFORM", 5: "CAPITAL", 6: "MATURITY" },
          answers: { 1: "indispensable", 2: "elusive", 3: "commitment", 4: "outperformed", 5: "capitalization", 6: "mature" },
          why: {
            1: ["In- + dispense + -able — indispensable.", "In- + dispense + -able — indispensable."],
            2: ["Adjetivo de elude — elusive.", "Adjective from elude — elusive."],
            3: ["Substantivo de commit — commitment.", "Noun from commit — commitment."],
            4: ["Out- + perform, no passado — outperformed.", "Out- + perform, past — outperformed."],
            5: ["Capital → capitalize → capitalization.", "Capital → capitalize → capitalization."],
            6: ["Adjetivo de maturity — mature.", "Adjective from maturity — mature."]
          } },
        { lines: [
            ["Nvidia gave up short-term margins to gain long-term reach.", "SACRIFICED", "Nvidia [[1]] margins for long-term reach."],
            ["For years, it was hard to see any payoff.", "ELUSIVE", "For years, the payoff [[2]]."],
            ["AlexNet beat rival approaches by a wide margin.", "OUTPERFORMED", "AlexNet [[3]] by a wide margin."],
            ["Nvidia increased its commitment to AI.", "DOUBLED", "Nvidia [[4]] AI."],
            ["Nvidia was in a position to capture a huge share of the demand.", "POSITIONED", "Nvidia [[5]] capture a huge share of the demand."]
          ],
          answers: {
            1: ["sacrificed short-term"],
            2: ["remained elusive", "was elusive", "proved elusive"],
            3: ["outperformed rival approaches"],
            4: ["doubled down on"],
            5: ["was positioned to", "was well positioned to"]
          },
          why: {
            1: ["Sacrifice X for Y.", "Sacrifice X for Y."],
            2: ["Remain elusive — continuar difícil de alcançar.", "Remain elusive."],
            3: ["Outperform + objeto.", "Outperform + object."],
            4: ["Double down on — redobrar a aposta em.", "Double down on."],
            5: ["Be positioned to.", "Be positioned to."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Platform strategy and the economics of patience: the Nvidia case</h2>
<p>Few corporate turnarounds are as frequently retold, or as frequently misread, as Nvidia's ascent from graphics-card maker to the defining company of the AI era. The popular version credits luck: a gaming chip that happened to suit neural networks. The more instructive version concerns a platform decision taken in 2006 and sustained, at considerable cost and under investor skepticism, for the better part of a decade before its value became evident.</p>
<p>CUDA's strategic logic was that of a two-sided ecosystem. By exposing the parallelism of GPUs to developers through an accessible programming model, and by guaranteeing that every Nvidia chip — down to inexpensive consumer cards — would run CUDA code, the company lowered the cost of experimentation for researchers and students while ensuring that whatever they built would run only on its hardware. The toolkit was free; the libraries, documentation, training programs and academic partnerships were subsidized. Each new developer made the platform more attractive to the next, and each new library raised the cost of leaving. Through the late 2000s, these investments weighed on margins, and returns from high-performance computing were too small to silence critics who regarded the effort as a costly diversion.</p>
<p>The 2012 ImageNet result achieved by AlexNet, trained on two GeForce cards, converted a latent option into a dominant position. Because the deep learning community coalesced around CUDA-based tools, Nvidia captured not only chip sales but the role of de facto standard, which it reinforced through specialized libraries and, later, integrated systems combining accelerators, networking and software. The surge in demand following the release of ChatGPT in late 2022 translated that position into extraordinary financial results: a market capitalization above $1 trillion in 2023 and, in July 2025, the first to exceed $4 trillion.</p>
<p>The case is sometimes cited as vindication of long-term thinking in general, but the lesson is narrower. Patience paid off because the investment created compounding switching costs, not merely because it was patient; many long bets simply fail. Nor is the moat permanent. Hyperscale customers are developing in-house accelerators, competitors are investing in alternative software stacks, and regulators in several jurisdictions have scrutinized the company's market power. Nvidia's experience suggests that platform advantages are built slowly and defended continuously — and that their eventual value depends on developments no strategist can fully foresee.</p>`,
      vocab: [["turnaround", "virada, recuperação"], ["to misread", "interpretar mal"], ["ascent", "ascensão"], ["to credit", "atribuir"], ["for the better part of", "durante a maior parte de"], ["two-sided ecosystem", "ecossistema de dois lados"], ["to expose", "expor, disponibilizar"], ["programming model", "modelo de programação"], ["to subsidize", "subsidiar"], ["to weigh on", "pesar sobre"], ["diversion", "desvio, distração"], ["latent option", "opção latente"], ["to coalesce around", "unir-se em torno de"], ["de facto standard", "padrão de fato"], ["to reinforce", "reforçar"], ["vindication", "justificação, prova de acerto"], ["hyperscale customer", "cliente de hiperescala (grandes nuvens)"], ["in-house", "interno, próprio"], ["software stack", "pilha de software"], ["jurisdiction", "jurisdição"], ["to scrutinize", "examinar minuciosamente"], ["to foresee", "prever"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o sucesso da Nvidia prova que empresas devem priorizar apostas de longo prazo sobre resultados trimestrais, ou é um caso excepcional que não deve servir de regra?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: does Nvidia's success prove that companies should prioritize long-term bets over quarterly results, or is it an exceptional case that should not become a rule?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether Nvidia's success proves that companies should prioritize long-term bets",
      ex: [
        [
          ["The author says the popular version of Nvidia's story ___.", ["gives too much credit to luck", "ignores gaming", "is entirely accurate"], "Atribui demais à sorte.", "It credits luck too much."],
          ["Guaranteeing that every chip ran CUDA ensured that developers' work ___.", ["would run only on Nvidia hardware", "would be free forever", "would work on any chip"], "Rodaria só em hardware Nvidia.", "It would run only on Nvidia hardware."],
          ["\"Each new library raised the cost of leaving\" describes ___.", ["growing switching costs", "falling prices", "open competition"], "Custos de troca crescentes.", "Growing switching costs."],
          ["AlexNet \"converted a latent option into a dominant position\" means that ___.", ["an investment with uncertain value suddenly became decisive", "Nvidia bought AlexNet", "CUDA was abandoned"], "Um investimento incerto virou decisivo.", "An uncertain investment became decisive."],
          ["According to the author, patience paid off mainly because ___.", ["the investment created compounding switching costs", "patience always works", "competitors were weak"], "O investimento criou custos de troca crescentes.", "It created compounding switching costs."],
          ["The final paragraph warns that Nvidia's moat ___.", ["is not permanent", "cannot be attacked", "has already disappeared"], "Não é permanente.", "It is not permanent."]
        ],
        { lines: [
            "Few turnarounds are as frequently retold, or as frequently misread, [[1]] Nvidia's.",
            "The popular version credits luck: a gaming chip that happened [[2]] suit neural networks.",
            "The decision was sustained for the better part [[3]] a decade.",
            "The company lowered the cost of experimentation [[4]] ensuring the code ran only on its hardware.",
            "These investments weighed [[5]] margins.",
            "The community coalesced [[6]] CUDA-based tools.",
            "Patience paid off because the investment created switching costs, not merely [[7]] it was patient.",
            "Their eventual value depends on developments no strategist can fully [[8]]."
          ],
          answers: { 1: "as", 2: "to", 3: "of", 4: ["while", "whilst"], 5: "on", 6: "around", 7: "because", 8: ["foresee", "predict", "anticipate"] },
          why: {
            1: ["As… as — tão… quanto.", "As… as."],
            2: ["Happen to + verbo — por acaso.", "Happen to + verb."],
            3: ["The better part of — a maior parte de.", "The better part of."],
            4: ["While + -ing — ao mesmo tempo que.", "While + -ing."],
            5: ["Weigh on — pesar sobre.", "Weigh on."],
            6: ["Coalesce around — unir-se em torno de.", "Coalesce around."],
            7: ["Not merely because — não apenas porque.", "Not merely because."],
            8: ["Foresee — prever.", "Foresee."]
          } },
        { lines: [
            "Nvidia's [[1]] from graphics to AI is often retold.",
            "Investors expressed deep [[2]] about CUDA.",
            "The libraries and training programs were [[3]].",
            "Critics saw the effort as a costly [[4]].",
            "Nvidia [[5]] its position with specialized libraries.",
            "Regulators have [[6]] the company's market power."
          ],
          hint: { 1: "ASCEND", 2: "SKEPTIC", 3: "SUBSIDY", 4: "DIVERT", 5: "FORCE", 6: "SCRUTINY" },
          answers: { 1: "ascent", 2: "skepticism", 3: "subsidized", 4: "diversion", 5: "reinforced", 6: "scrutinized" },
          why: {
            1: ["Substantivo de ascend — ascent.", "Noun from ascend — ascent."],
            2: ["Substantivo de skeptic — skepticism.", "Noun from skeptic — skepticism."],
            3: ["Verbo de subsidy, na passiva — subsidized.", "Verb from subsidy, passive — subsidized."],
            4: ["Substantivo de divert — diversion.", "Noun from divert — diversion."],
            5: ["Re- + in- + force, no passado — reinforced.", "Re- + in- + force, past — reinforced."],
            6: ["Verbo de scrutiny, no particípio — scrutinized.", "Verb from scrutiny, participle — scrutinized."]
          } },
        { lines: [
            ["The decision was maintained for most of a decade.", "BETTER", "The decision was sustained for [[1]] a decade."],
            ["Returns were too small to stop the critics from complaining.", "SILENCE", "Returns were too small [[2]]."],
            ["The research community united around CUDA-based tools.", "COALESCED", "The research community [[3]] tools."],
            ["Nvidia became the standard in practice, not by law.", "FACTO", "Nvidia became the [[4]]."],
            ["No strategist can completely predict these developments.", "FORESEE", "These are developments no strategist [[5]]."]
          ],
          answers: {
            1: ["the better part of"],
            2: ["to silence the critics", "to silence critics", "to silence its critics"],
            3: ["coalesced around CUDA-based"],
            4: ["de facto standard"],
            5: ["can fully foresee", "can completely foresee", "can entirely foresee"]
          },
          why: {
            1: ["The better part of.", "The better part of."],
            2: ["Too + adjetivo + to.", "Too + adjective + to."],
            3: ["Coalesce around.", "Coalesce around."],
            4: ["De facto standard — padrão de fato.", "De facto standard."],
            5: ["Can + advérbio + foresee.", "Can + adverb + foresee."]
          } }
      ]
    }
  }
};
