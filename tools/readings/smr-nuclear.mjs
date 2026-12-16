export default {
  set: "smr-nuclear", area: "tecnologia", icon: "⚛️", order: 201, year: 2023,
  title: "Small Reactors, Big Hopes",
  sub: { pt: "Os pequenos reatores modulares e o retorno da energia nuclear", en: "Small modular reactors and the nuclear comeback" },
  sum: { pt: "Depois de décadas de usinas caras e atrasadas, a indústria nuclear aposta em reatores pequenos, fabricados em série. Em 2023, o primeiro projeto americano certificado foi cancelado por custos; em 2025, o Canadá autorizou a construção do primeiro pequeno reator do G7, e grandes empresas de tecnologia passaram a comprar energia nuclear para seus centros de dados. O texto explica a tecnologia, os argumentos a favor e as dúvidas que continuam.", en: "After decades of expensive, delayed power plants, the nuclear industry is betting on small reactors built in series. In 2023, the first certified American design lost its first project because of costs; in 2025, Canada licensed construction of the first small reactor in the G7, and big tech companies began buying nuclear power for their data centers. The text explains the technology, the arguments for it and the doubts that remain." },
  tags: ["technology", "tecnologia", "nuclear energy", "energia nuclear", "small modular reactor", "SMR", "reator modular", "NuScale", "Darlington", "data centers", "centros de dados", "Angra", "electricity", "energia elétrica"],
  about: "about small modular nuclear reactors",
  vocabCheck: "Check my technical vocabulary: tell me if any term would sound wrong or unusual to an English-speaking engineer in the energy sector, and suggest the standard term.",
  sources: [
    ["Canadian Nuclear Safety Commission — Commission authorizes OPG to construct 1 BWRX-300 reactor (April 2025)", "https://www.canada.ca/en/nuclear-safety-commission/news/2025/04/commission-authorizes-ontario-power-generation-inc-to-construct-1-bwrx-300-reactor-at-the-darlington-new-nuclear-project-site.html"],
    ["Fortune (AP) — First U.S. small nuclear reactor project canceled (Nov. 2023)", "https://fortune.com/2023/11/09/modular-nuclear-reactor-nuscale-power-project-utah-killed-biden-clean-energy-agenda/"],
    ["Clean Air Task Force — Lessons learned from the cancelled NuScale-UAMPS project", "https://www.catf.us/2023/11/lessons-learned-recently-cancelled-nuscale-uamps-project/"],
    ["S&P Global — New nuclear development moves 2 steps forward, 1 step back in 2023", "https://www.spglobal.com/market-intelligence/en/news-insights/articles/2023/12/new-nuclear-development-moves-2-steps-forward-1-step-back-in-2023-79780503"],
  ],
  levels: {
    A2: {
      text: `
<h2>Nuclear power, but smaller</h2>
<p>Nuclear power plants make a lot of electricity, and they do not produce carbon dioxide (CO₂) when they work. But they are very big and very expensive, and they often take more than ten years to build. In Brazil, for example, the construction of Angra 3 started in the 1980s, and the plant is still not finished.</p>
<p>Some engineers think the answer is to make reactors smaller. They are called small modular reactors, or SMRs. A small reactor produces less electricity, but factories can build its parts in series, like cars or airplanes. Then trucks or ships take the parts to the site. The idea is that this will make reactors cheaper and faster to build.</p>
<p>It is not easy. In 2023, the American company NuScale had the first SMR design approved in the United States, but its first project was canceled because the price went up too much. In 2025, Canada gave permission to build a small reactor near Toronto.</p>
<p>Today, big technology companies need huge amounts of electricity for their data centers and for artificial intelligence. Some of them have signed agreements to buy nuclear energy. Will small reactors be the solution? Nobody knows yet.</p>`,
      vocab: [["power plant", "usina"], ["electricity", "eletricidade, energia elétrica"], ["carbon dioxide", "dióxido de carbono"], ["expensive", "caro"], ["to build", "construir"], ["reactor", "reator"], ["in series", "em série"], ["site", "local (da obra)"], ["cheap", "barato"], ["design", "projeto"], ["to approve", "aprovar"], ["permission", "permissão, autorização"], ["data center", "centro de dados"], ["agreement", "acordo"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: qual é o problema das grandes usinas nucleares? O que é um SMR? Você é a favor da energia nuclear no Brasil? Por quê?</p><p>Use comparativos: <i>smaller, cheaper, faster, more expensive</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what is the problem with big nuclear power plants? What is an SMR? Are you in favor of nuclear energy in Brazil? Why?</p><p>Use comparatives: <i>smaller, cheaper, faster, more expensive</i>.</p>` },
      ex: [
        [
          ["Nuclear power plants do not produce ___ when they work.", ["CO₂", "electricity", "heat"], "Não emitem CO₂ durante a operação.", "They do not emit CO₂ while they operate."],
          ["The construction of Angra 3 started in the ___.", ["1980s", "2010s", "2020s"], "Começou nos anos 1980 e ainda não terminou.", "It started in the 1980s and is still not finished."],
          ["Factories can build the parts of SMRs ___.", ["in series", "only by hand", "at the site"], "Em série, como carros.", "In series, like cars."],
          ["NuScale's first project was canceled because ___.", ["the price went up too much", "the design was not approved", "there was an accident"], "O preço subiu demais.", "The price went up too much."],
          ["Technology companies need a lot of electricity for ___.", ["data centers", "cars", "factories in Brazil"], "Centros de dados e inteligência artificial.", "Data centers and artificial intelligence."]
        ],
        [
          ["A place where electricity is produced is a power ___.", ["plant", "center", "series"], "Power plant — usina.", "Power plant."],
          ["Something that costs a lot of money is ___.", ["expensive", "cheap", "small"], "Expensive — caro.", "Expensive — costing a lot."],
          ["When the government says yes officially, it gives ___.", ["permission", "electricity", "design"], "Permission — autorização.", "Permission — official approval."],
          ["A building full of computers that store data is a ___.", ["data center", "power plant", "factory"], "Data center — centro de dados.", "Data center."],
          ["When two companies decide on a deal together, they sign an ___.", ["agreement", "accident", "airplane"], "Agreement — acordo.", "Agreement — a deal."]
        ],
        { lines: [
            "Big nuclear power [[1]] are expensive and take many years to [[2]].",
            "Small modular [[3]] are smaller, and factories can make their parts in [[4]].",
            "In 2023, NuScale's first project was [[5]]. In 2025, Canada gave [[6]] to build a small reactor."
          ],
          bank: ["plants", "build", "reactors", "series", "canceled", "permission", "cars", "sell", "money"],
          answers: { 1: "plants", 2: "build", 3: "reactors", 4: "series", 5: "canceled", 6: "permission" },
          why: {
            1: ["Power plants — usinas.", "Power plants."],
            2: ["Build — construir.", "Build."],
            3: ["Small modular reactors — pequenos reatores modulares.", "Small modular reactors."],
            4: ["In series — em série.", "In series."],
            5: ["Canceled — cancelado.", "Canceled."],
            6: ["Give permission — autorizar.", "Give permission."]
          } },
        { id: "comparatives", title: "Big or Small? Comparatives",
          ipt: "Escolha a forma certa do comparativo em cada lacuna.",
          ien: "Choose the correct comparative form in each blank.",
          lines: [
            "An SMR is [[1]] than a traditional nuclear plant.",
            "Small reactors could be [[2]] to build.",
            "Big plants are [[3]] than small ones.",
            "Factory parts may be [[4]] than parts made at the site.",
            "Some people think nuclear energy is [[5]] than coal for the environment."
          ],
          opts: { 1: ["smaller", "more small", "smallest"], 2: ["faster", "more fast", "fastest"], 3: ["more expensive", "expensiver", "most expensive"], 4: ["cheaper", "more cheap", "cheapest"], 5: ["better", "gooder", "more good"] },
          answers: { 1: "smaller", 2: "faster", 3: "more expensive", 4: "cheaper", 5: "better" },
          why: {
            1: ["Adjetivo curto: -ER — smaller.", "Short adjective: -ER — smaller."],
            2: ["Adjetivo curto: -ER — faster.", "Short adjective: -ER — faster."],
            3: ["Adjetivo longo: more + adjetivo.", "Long adjective: more + adjective."],
            4: ["Adjetivo curto: -ER — cheaper.", "Short adjective: -ER — cheaper."],
            5: ["Comparativo irregular de good — better.", "Irregular comparative of good — better."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Can small reactors save nuclear power?</h2>
<p>Nuclear power has a big advantage: it produces large amounts of electricity day and night with almost no carbon emissions. But in many countries, new nuclear plants have become symbols of delays and rising costs. In the United States, the two new reactors at the Vogtle plant in Georgia started operating years late and billions of dollars over budget. In Brazil, work on Angra 3 began in 1984 and has stopped and started several times.</p>
<p>Small modular reactors (SMRs) are an attempt to solve this problem. A typical SMR produces up to about 300 megawatts, compared with more than 1,000 for a large reactor. The key idea is "modular": instead of building a unique, enormous structure at each site, companies would manufacture standard modules in factories and transport them. Many designs also use passive safety systems, which can cool the reactor without pumps or human action if something goes wrong.</p>
<p>So far, the results are mixed. In January 2023, the U.S. Nuclear Regulatory Commission certified NuScale's SMR design, the first in the country. But in November of the same year, NuScale's first project, in Idaho, was canceled: the estimated price of the electricity had risen sharply, and not enough utilities agreed to buy it. On the other hand, in April 2025 Canada licensed Ontario Power Generation to build a 300-megawatt BWRX-300 reactor at its Darlington site, the first SMR of its kind in a G7 country.</p>
<p>A new source of demand may change the economics. Technology companies are building data centers that use enormous amounts of electricity, especially for artificial intelligence, and several of them have signed long-term agreements to buy nuclear power. Critics, however, point out that no SMR has yet proved that it can be built on time and on budget.</p>`,
      vocab: [["carbon emissions", "emissões de carbono"], ["delay", "atraso"], ["over budget", "acima do orçamento"], ["megawatt", "megawatt"], ["unique", "único, exclusivo"], ["to manufacture", "fabricar"], ["module", "módulo"], ["passive safety system", "sistema de segurança passiva"], ["pump", "bomba"], ["mixed results", "resultados mistos"], ["to certify", "certificar"], ["utility", "concessionária de energia"], ["to license", "licenciar, autorizar"], ["demand", "demanda"], ["long-term agreement", "acordo de longo prazo"], ["on time and on budget", "no prazo e no orçamento"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que são os SMRs e por que eles poderiam ser mais baratos. Termine com a sua opinião: o Brasil deveria investir em pequenos reatores ou em outras fontes, como solar e eólica?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what SMRs are and why they could be cheaper. End with your opinion: should Brazil invest in small reactors or in other sources, such as solar and wind?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["The Vogtle reactors are mentioned as an example of ___.", ["delays and high costs", "small reactors", "a successful SMR"], "Atrasaram anos e custaram bilhões a mais.", "They were years late and billions over budget."],
          ["A typical SMR produces up to about ___.", ["300 megawatts", "1,000 megawatts", "30 megawatts"], "Até cerca de 300 MW.", "Up to about 300 MW."],
          ["Passive safety systems can cool the reactor ___.", ["without pumps or human action", "only with electricity", "with sea water"], "Sem bombas nem ação humana.", "Without pumps or human action."],
          ["NuScale's Idaho project was canceled because ___.", ["the price rose and not enough buyers agreed", "the design was rejected", "Canada built it first"], "Preço subiu e faltaram compradores.", "The price rose and not enough utilities agreed to buy."],
          ["The Darlington reactor is the first SMR of its kind ___.", ["in a G7 country", "in the world", "in Brazil"], "O primeiro do tipo num país do G7.", "The first of its kind in a G7 country."]
        ],
        { title: "Energy Vocabulary in Context",
          lines: [
            "Nuclear power produces electricity with almost no carbon [[1]].",
            "The Vogtle reactors were billions of dollars over [[2]].",
            "SMRs are built from standard [[3]] made in factories.",
            "Passive safety systems work without [[4]].",
            "The Idaho project failed because not enough [[5]] agreed to buy the electricity.",
            "Data centers have created new [[6]] for electricity."
          ],
          bank: ["emissions", "budget", "modules", "pumps", "utilities", "demand", "salary", "windows", "supply"],
          answers: { 1: "emissions", 2: "budget", 3: "modules", 4: "pumps", 5: "utilities", 6: "demand" },
          why: {
            1: ["Carbon emissions — emissões de carbono.", "Carbon emissions."],
            2: ["Over budget — acima do orçamento.", "Over budget."],
            3: ["Modules — módulos.", "Modules — standard parts."],
            4: ["Pumps — bombas.", "Pumps."],
            5: ["Utilities — concessionárias de energia.", "Utilities — electricity companies."],
            6: ["Demand — demanda.", "Demand — the need for something."]
          } },
        { lines: [
            "The new reactors started operating years [[1]] than planned.",
            "SMR parts would be [[2]] in factories.",
            "Many designs have [[3]] safety systems.",
            "So far, the results have been [[4]].",
            "The price of the electricity rose [[5]].",
            "Critics say SMRs still have to prove they are [[6]]."
          ],
          hint: { 1: "LATE", 2: "MANUFACTURE", 3: "PASSIVELY", 4: "DISAPPOINT", 5: "SHARP", 6: "AFFORD" },
          answers: { 1: "later", 2: "manufactured", 3: "passive", 4: "disappointing", 5: "sharply", 6: "affordable" },
          why: {
            1: ["Comparativo de late — later.", "Comparative of late — later."],
            2: ["Particípio de manufacture (passiva).", "Past participle of manufacture (passive)."],
            3: ["Adjetivo de passively — passive.", "Adjective from passively — passive."],
            4: ["Adjetivo de disappoint: -ING — disappointing.", "Adjective from disappoint: -ING — disappointing."],
            5: ["Advérbio de sharp: -LY — sharply.", "Adverb from sharp: -LY — sharply."],
            6: ["Adjetivo de afford: -ABLE — affordable.", "Adjective from afford: -ABLE — affordable."]
          } },
        [
          ["The author mentions Angra 3 to show that ___.", ["Brazil has also had problems with big nuclear projects", "Brazil is building SMRs", "Angra 3 is an SMR"], "O Brasil também tem uma obra nuclear atrasada.", "Brazil also has a delayed nuclear project."],
          ["The word \"modular\" is key because ___.", ["factory production should reduce costs", "modules are bigger", "it means the reactor is portable"], "Produção em fábrica, em série, para baratear.", "Factory production in series, to cut costs."],
          ["The NuScale case shows that ___.", ["approval of a design does not guarantee a successful project", "SMRs are dangerous", "the US has stopped nuclear power"], "Projeto certificado, mas projeto comercial cancelado.", "A certified design, but a canceled commercial project."],
          ["Data centers may help SMRs because ___.", ["tech companies are willing to buy power for many years", "data centers produce electricity", "they are built next to reactors in Brazil"], "Acordos de compra de longo prazo dão segurança.", "Long-term purchase agreements give security."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Small modular reactors: the economics of thinking small</h2>
<p>Nuclear power's problem has rarely been technical. Large reactors run reliably for decades, produce firm, low-carbon electricity around the clock and occupy little land. What has undermined the industry in much of the West is construction: one-of-a-kind megaprojects that routinely overrun their schedules and budgets. The expansion of the Vogtle plant in Georgia, the first new U.S. reactors in decades, entered service in 2023 and 2024 roughly seven years late and at about twice the original estimate. Brazil's Angra 3, begun in 1984, remains unfinished.</p>
<p>Small modular reactors (SMRs) promise to change the equation by changing the scale. Rather than building a single gigawatt-sized unit on site, vendors propose reactors of up to roughly 300 megawatts whose components would be fabricated in factories and shipped for assembly. Proponents argue that serial production would bring the learning-curve savings seen in other industries, that a smaller upfront investment would reduce financial risk, and that simpler designs relying on passive safety — natural circulation and gravity rather than pumps and operators — would ease licensing.</p>
<p>Reality has proved more complicated. NuScale became the first company to have an SMR design certified by the U.S. Nuclear Regulatory Commission, in January 2023, only to see its flagship project in Idaho terminated that November after the projected price of its power rose sharply and too few municipal utilities signed up. Critics noted that small reactors sacrifice the economies of scale that made large ones attractive in the first place, and that factory savings only materialize once dozens of identical units are on order.</p>
<p>Momentum has nevertheless returned. In April 2025, Canada's nuclear regulator licensed Ontario Power Generation to build a 300-megawatt GE Hitachi BWRX-300 at Darlington, the first such licence in the G7. Meanwhile, the rapid growth of data centers, driven largely by artificial intelligence, has led technology companies to sign long-term contracts for nuclear power, including agreements involving SMR developers. Such demand could provide the order books that factory production requires. Whether SMRs will deliver electricity at a competitive price, however, will be settled not by press releases but by the first fleets actually built.</p>`,
      vocab: [["firm electricity", "energia firme (disponível sempre)"], ["around the clock", "24 horas por dia"], ["to undermine", "minar, prejudicar"], ["one-of-a-kind", "único, sob medida"], ["to overrun", "estourar (prazo, orçamento)"], ["to enter service", "entrar em operação"], ["gigawatt", "gigawatt"], ["to fabricate", "fabricar"], ["assembly", "montagem"], ["learning curve", "curva de aprendizado"], ["upfront investment", "investimento inicial"], ["natural circulation", "circulação natural"], ["licensing", "licenciamento"], ["flagship project", "projeto principal, carro-chefe"], ["economies of scale", "economias de escala"], ["to materialize", "concretizar-se"], ["on order", "encomendado"], ["momentum", "impulso"], ["order book", "carteira de pedidos"], ["fleet", "frota"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Resuma os argumentos a favor dos SMRs e as principais críticas.</li><li>Dê a sua opinião: o Brasil, que já tem uma matriz elétrica bastante renovável, precisa de energia nuclear? Justifique.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Summarize the arguments for SMRs and the main criticisms.</li><li>Give your opinion: does Brazil, whose electricity is already largely renewable, need nuclear power? Justify your view.</li></ol>` },
      ex: [
        [
          ["According to the first paragraph, nuclear power's main problem in the West has been ___.", ["construction cost and delays", "reactor safety", "lack of uranium"], "Megaprojetos que estouram prazos e orçamentos.", "Megaprojects that overrun schedules and budgets."],
          ["Passive safety relies on ___.", ["natural circulation and gravity", "more operators", "powerful pumps"], "Circulação natural e gravidade.", "Natural circulation and gravity."],
          ["Critics say small reactors ___.", ["lose the economies of scale of large ones", "are too large", "cannot be licensed"], "Perdem as economias de escala.", "They sacrifice economies of scale."],
          ["Factory savings only appear when ___.", ["many identical units are ordered", "the first reactor is finished", "governments pay for them"], "Só com dezenas de unidades encomendadas.", "Only with dozens of units on order."],
          ["The author's final point is that ___.", ["only real projects will show whether SMRs are competitive", "SMRs are already cheaper", "data centers will build their own reactors"], "Será decidido pelas primeiras frotas construídas.", "It will be settled by the first fleets actually built."]
        ],
        { lines: [
            "Nuclear power's problem has [[1]] been technical.",
            "The Vogtle expansion entered service roughly seven years late and [[2]] about twice the original estimate.",
            "[[3]] than building a single large unit, vendors propose smaller reactors.",
            "Components would be fabricated in factories and shipped [[4]] assembly.",
            "NuScale's design was certified, only [[5]] see its flagship project terminated.",
            "Small reactors sacrifice the economies of scale that made large ones attractive in the first [[6]].",
            "Such demand could provide the order books [[7]] factory production requires.",
            "This will be settled not by press releases [[8]] by the first fleets actually built."
          ],
          answers: { 1: "rarely", 2: "at", 3: "Rather", 4: "for", 5: "to", 6: "place", 7: ["that", "which"], 8: "but" },
          why: {
            1: ["Rarely — raramente.", "Rarely — not often."],
            2: ["At twice the estimate — pelo dobro da estimativa.", "At twice the estimate."],
            3: ["Rather than — em vez de.", "Rather than — instead of."],
            4: ["For assembly — para montagem.", "For assembly."],
            5: ["Only to + verbo — só para (resultado inesperado).", "Only to + verb — with an unexpected result."],
            6: ["In the first place — em primeiro lugar, originalmente.", "In the first place — originally."],
            7: ["Pronome relativo — that, which.", "Relative pronoun — that, which."],
            8: ["Not X but Y.", "Not X but Y."]
          } },
        { lines: [
            "Large reactors run [[1]] for decades.",
            "Megaprojects [[2]] overrun their budgets.",
            "Serial [[3]] could reduce costs.",
            "Passive safety might make [[4]] easier.",
            "Factory savings have yet to [[5]].",
            "Will SMRs produce electricity at a [[6]] price?"
          ],
          hint: { 1: "RELIABLE", 2: "ROUTINE", 3: "PRODUCE", 4: "LICENSE", 5: "MATERIAL", 6: "COMPETE" },
          answers: { 1: "reliably", 2: "routinely", 3: "production", 4: "licensing", 5: "materialize", 6: "competitive" },
          why: {
            1: ["Advérbio de reliable — reliably.", "Adverb from reliable — reliably."],
            2: ["Advérbio de routine — routinely.", "Adverb from routine — routinely."],
            3: ["Substantivo de produce: -TION — production.", "Noun from produce: -TION — production."],
            4: ["Substantivo em -ING — licensing.", "Noun in -ING — licensing."],
            5: ["Verbo de material: -IZE — materialize.", "Verb from material: -IZE — materialize."],
            6: ["Adjetivo de compete — competitive.", "Adjective from compete — competitive."]
          } },
        { lines: [
            ["Nuclear power's problem has seldom been technical.", "RARELY", "Nuclear power's problem [[1]] technical."],
            ["The plant cost about twice as much as originally estimated.", "DOUBLE", "The plant cost about [[2]] estimate."],
            ["NuScale's design was certified, but then its project was terminated.", "ONLY", "NuScale's design was certified, [[3]] its project terminated."],
            ["Factory savings will not appear until dozens of units are ordered.", "ONCE", "Factory savings will only appear [[4]] are ordered."],
            ["Only real projects will show whether SMRs are competitive.", "SETTLED", "Whether SMRs are competitive will [[5]] real projects."]
          ],
          answers: {
            1: ["has rarely been"],
            2: ["double the original"],
            3: ["only to see"],
            4: ["once dozens of units"],
            5: ["be settled by"]
          },
          why: {
            1: ["Rarely no lugar de seldom — has rarely been.", "Rarely replaces seldom — has rarely been."],
            2: ["Double the + substantivo — o dobro de.", "Double the + noun."],
            3: ["Only to + verbo — resultado inesperado.", "Only to + verb — an unexpected result."],
            4: ["Once — assim que.", "Once — as soon as."],
            5: ["Be settled by — ser decidido por.", "Be settled by."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The SMR wager: can nuclear power learn to be cheap?</h2>
<p>The case for nuclear energy has always rested on its physical attributes: dispatchable, near-zero-carbon generation, enormous energy density and a modest land footprint. The case against it, in most liberalized Western electricity markets, has rested on its economics. Large light-water reactors have become synonymous with cost overruns, not because the technology is unproven but because each project is, in effect, a first-of-a-kind construction effort undertaken with a workforce and supply chain that have atrophied since the 1980s. Vogtle Units 3 and 4 in Georgia, completed in 2023 and 2024, came in years behind schedule and at roughly double their initial budget; Brazil's Angra 3, begun in 1984, has become a byword for stop-start public investment.</p>
<p>Small modular reactors represent a bet that the industry's problem is one of method rather than physics. By capping output at a few hundred megawatts and standardizing designs, vendors hope to move most fabrication from construction sites to factories, where quality control is easier and repeated production can drive costs down the learning curve. Smaller units also lower the upfront capital at risk and allow capacity to be added incrementally. Many designs incorporate passive safety features, relying on natural convection and gravity to remove decay heat, which in principle simplifies both engineering and regulation.</p>
<p>The difficulty is that these benefits are, for now, largely prospective. Scale economies in reactors are real: shrinking a plant raises the cost per megawatt of components that do not shrink proportionally, such as containment, security and licensing. Factory economics only materialize with a sustained order book of identical units, yet no utility wants to be the first to buy. NuScale's experience encapsulates the dilemma. Its design became, in January 2023, the first SMR certified by the U.S. Nuclear Regulatory Commission, but its pioneering Idaho project collapsed later that year when the target power price rose by more than half and municipal subscribers withdrew.</p>
<p>Two developments have revived the argument. Regulators have begun to approve actual construction — most notably Canada, whose Nuclear Safety Commission licensed a GE Hitachi BWRX-300 at Darlington in April 2025 — and a new class of buyers has emerged. Hyperscale technology companies, facing soaring electricity demand from artificial intelligence and committed to decarbonization targets, have signed long-term power purchase agreements with nuclear operators and SMR developers alike. Such contracts could supply precisely the guaranteed demand that serial manufacturing needs. Yet the core question remains empirical. SMRs will vindicate their promise only if the second, fifth and tenth units are demonstrably cheaper than the first; until then, the wager remains just that.</p>`,
      vocab: [["dispatchable", "despachável (controlável sob demanda)"], ["energy density", "densidade energética"], ["land footprint", "área ocupada"], ["liberalized market", "mercado liberalizado"], ["cost overrun", "estouro de custos"], ["first-of-a-kind", "pioneiro, primeiro do tipo"], ["to atrophy", "atrofiar"], ["byword", "sinônimo, exemplo típico"], ["to cap", "limitar"], ["incrementally", "de forma gradual"], ["decay heat", "calor residual (de decaimento)"], ["prospective", "potencial, futuro"], ["containment", "contenção"], ["to encapsulate", "resumir, sintetizar"], ["subscriber", "assinante, participante"], ["hyperscale", "de hiperescala"], ["power purchase agreement", "contrato de compra de energia (PPA)"], ["to vindicate", "justificar, confirmar"], ["wager", "aposta"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: é justo que empresas de tecnologia financiem a nova geração de reatores nucleares para alimentar a inteligência artificial?</p><p>Considere custos, riscos, clima e quem se beneficia; apresente ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: is it a good idea for technology companies to finance the new generation of nuclear reactors to power artificial intelligence?</p><p>Consider costs, risks, climate and who benefits; address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether technology companies should finance the new generation of nuclear reactors",
      ex: [
        [
          ["According to the text, large reactors are expensive mainly because ___.", ["each project is effectively built for the first time", "the technology is unproven", "uranium prices are high"], "Cada obra é, na prática, a primeira do tipo.", "Each project is, in effect, first-of-a-kind."],
          ["SMRs are described as a bet that the problem is one of ___.", ["method rather than physics", "physics rather than method", "politics"], "Método, não física.", "Method rather than physics."],
          ["Shrinking a plant can raise the cost per megawatt because ___.", ["some costs do not shrink with size", "small reactors use more fuel", "factories are expensive"], "Contenção, segurança e licenciamento não encolhem.", "Containment, security and licensing do not shrink proportionally."],
          ["The dilemma NuScale illustrates is that ___.", ["factories need orders, but no one wants to be first", "regulators refuse SMRs", "SMRs are unsafe"], "Ninguém quer ser o primeiro comprador.", "No utility wants to be the first to buy."],
          ["Tech companies are interested in nuclear power because ___.", ["they need much more electricity and want to cut emissions", "they own uranium mines", "it is cheaper than solar"], "Demanda crescente e metas de descarbonização.", "Soaring demand and decarbonization targets."],
          ["The final sentence implies that SMRs will prove themselves only when ___.", ["later units cost less than the first", "the first unit is finished", "governments approve them"], "As unidades seguintes precisam ser mais baratas.", "Later units must be demonstrably cheaper."]
        ],
        { lines: [
            "The case for nuclear energy has always rested [[1]] its physical attributes.",
            "Large reactors have become synonymous [[2]] cost overruns.",
            "Each project is, in [[3]], a first-of-a-kind construction effort.",
            "Angra 3 has become a [[4]] for stop-start public investment.",
            "Smaller units allow capacity to be added [[5]].",
            "These benefits are, [[6]] now, largely prospective.",
            "Its Idaho project collapsed when the target price rose [[7]] more than half.",
            "Until then, the wager remains [[8]] that."
          ],
          answers: { 1: "on", 2: "with", 3: "effect", 4: "byword", 5: "incrementally", 6: "for", 7: "by", 8: "just" },
          why: {
            1: ["Rest on — basear-se em.", "Rest on — be based on."],
            2: ["Synonymous with — sinônimo de.", "Synonymous with."],
            3: ["In effect — na prática.", "In effect — in practice."],
            4: ["A byword for — sinônimo de, exemplo típico de.", "A byword for — a typical example of."],
            5: ["Incrementally — aos poucos.", "Incrementally — gradually."],
            6: ["For now — por enquanto.", "For now."],
            7: ["Rise by — subir (em uma quantidade).", "Rise by — increase by an amount."],
            8: ["Just that — exatamente isso (só isso).", "Just that — exactly that and no more."]
          } },
        { lines: [
            "Nuclear plants have a [[1]] land footprint.",
            "The workforce has [[2]] since the 1980s.",
            "Passive features relying on natural [[3]] simplify engineering.",
            "Costs do not shrink [[4]] with size.",
            "Electricity demand from AI has been [[5]].",
            "SMRs must be [[6]] cheaper after the first unit."
          ],
          hint: { 1: "MODESTY", 2: "ATROPHY", 3: "CONVECT", 4: "PROPORTION", 5: "SOAR", 6: "DEMONSTRATE" },
          answers: { 1: "modest", 2: "atrophied", 3: "convection", 4: "proportionally", 5: "soaring", 6: "demonstrably" },
          why: {
            1: ["Adjetivo de modesty — modest.", "Adjective from modesty — modest."],
            2: ["Particípio de atrophy — atrophied.", "Past participle of atrophy — atrophied."],
            3: ["Substantivo de convect — convection.", "Noun from convect — convection."],
            4: ["Advérbio de proportion — proportionally.", "Adverb from proportion — proportionally."],
            5: ["Adjetivo em -ING — soaring.", "Adjective in -ING — soaring."],
            6: ["Advérbio de demonstrate — demonstrably.", "Adverb from demonstrate — demonstrably."]
          } },
        { lines: [
            ["Large reactors are expensive not because the technology is unproven.", "DUE", "The high cost of large reactors is [[1]] unproven technology."],
            ["Most fabrication would take place in factories instead of on construction sites.", "RATHER", "Most fabrication would take place in factories [[2]] construction sites."],
            ["No utility wants to be the first to buy.", "WILLING", "No utility [[3]] the first to buy."],
            ["The target power price rose by more than half.", "INCREASE", "There was [[4]] more than half in the target power price."],
            ["SMRs will only vindicate their promise if later units are cheaper.", "UNLESS", "SMRs will not vindicate their promise [[5]] cheaper."]
          ],
          answers: {
            1: ["not due to"],
            2: ["rather than on"],
            3: ["is willing to be"],
            4: ["an increase of", "a price increase of"],
            5: ["unless later units are"]
          },
          why: {
            1: ["Not due to — não se deve a.", "Not due to — not caused by."],
            2: ["Rather than — em vez de.", "Rather than — instead of."],
            3: ["Be willing to — estar disposto a.", "Be willing to."],
            4: ["An increase of — um aumento de.", "An increase of."],
            5: ["Unless — a menos que.", "Unless — except if."]
          } }
      ]
    }
  }
};
