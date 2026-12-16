export default {
  set: "toyota-lean", area: "negocios", icon: "🏭", order: 261, year: 1950,
  title: "The Toyota Way",
  sub: { pt: "O Sistema Toyota de Produção, o just-in-time e a produção enxuta", en: "The Toyota Production System, just-in-time and lean manufacturing" },
  sum: { pt: "Depois da Segunda Guerra, a Toyota não tinha dinheiro nem espaço para copiar as gigantescas fábricas americanas. Taiichi Ohno criou então um sistema baseado em produzir só o necessário, na hora certa, e em parar a linha ao primeiro defeito. O modelo virou referência mundial com o nome de \"produção enxuta\". O texto explica as ideias centrais e os limites do just-in-time revelados por desastres e pela falta de chips.", en: "After the Second World War, Toyota had neither the money nor the space to copy the huge American factories. Taiichi Ohno created a system based on producing only what is needed, when it is needed, and on stopping the line at the first defect. The model became a global reference under the name \"lean production\". The text explains the core ideas and the limits of just-in-time revealed by disasters and chip shortages." },
  tags: ["business", "negócios", "Toyota", "lean", "produção enxuta", "just-in-time", "kaizen", "kanban", "andon", "operations", "operações", "manufacturing", "manufatura", "supply chain"],
  pro: "business professional",
  about: "about the Toyota Production System and lean manufacturing",
  vocabCheck: "Check my business and operations vocabulary: tell me if any term would sound wrong or unusual to an English-speaking manager, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a business publication would phrase them.",
  sources: [
    ["Toyota Motor Corporation — Toyota Production System", "https://global.toyota/en/company/vision-and-philosophy/production-system/"],
    ["Lean Enterprise Institute — What is Lean?", "https://www.lean.org/explore-lean/what-is-lean/"],
    ["Lean Enterprise Institute — Lexicon: Jidoka", "https://www.lean.org/lexicon-terms/jidoka/"],
  ],
  levels: {
    A2: {
      text: `
<h2>Only what you need, when you need it</h2>
<p>In the 1950s, American car factories were enormous. They made thousands of cars of the same model and kept huge warehouses full of parts. Toyota, in Japan, was a small company. It did not have the money or the space to do the same.</p>
<p>So an engineer called Taiichi Ohno created a different system. His main idea was simple: make only what the customer needs, only when it is needed. This is called "just-in-time". Parts arrive at the factory a short time before workers use them, so the company does not need big warehouses. Ohno got part of the idea from American supermarkets, where shelves are filled again when customers take products.</p>
<p>Another idea was to stop problems early. At Toyota, any worker can pull a cord and stop the production line when he or she sees a problem. Then the team finds the cause and fixes it. Workers also look for small improvements every day. In Japanese, this is called "kaizen".</p>
<p>Toyota's system was very successful, and companies all over the world copied it. They call it "lean production". But just-in-time has a risk: if one supplier stops, the whole factory can stop too.</p>`,
      vocab: [["factory", "fábrica"], ["model", "modelo"], ["warehouse", "armazém, depósito"], ["part", "peça"], ["customer", "cliente"], ["just-in-time", "just-in-time (na hora certa)"], ["shelf (plural: shelves)", "prateleira"], ["to pull a cord", "puxar uma corda"], ["production line", "linha de produção"], ["cause", "causa"], ["improvement", "melhoria"], ["to copy", "copiar"], ["supplier", "fornecedor"], ["risk", "risco"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: por que a Toyota criou um sistema diferente? O que é just-in-time? Você conhece uma empresa que usa \"kaizen\"?</p><p>Use o presente simples para explicar como o sistema funciona.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: why did Toyota create a different system? What is just-in-time? Do you know a company that uses kaizen?</p><p>Use the present simple to explain how the system works.</p>` },
      ex: [
        [
          ["In the 1950s, Toyota was a ___ company.", ["small", "very rich", "American"], "A Toyota era pequena.", "Toyota was small."],
          ["Just-in-time means making only what the customer needs, ___.", ["only when it is needed", "every day", "in big quantities"], "Só o necessário, na hora certa.", "Only what is needed, when it is needed."],
          ["Ohno got part of the idea from ___.", ["American supermarkets", "Japanese restaurants", "German factories"], "Dos supermercados americanos.", "From American supermarkets."],
          ["At Toyota, any worker can ___.", ["stop the production line", "change the car model", "close the factory"], "Puxar a corda e parar a linha.", "Pull a cord and stop the line."],
          ["The risk of just-in-time is that ___.", ["one supplier can stop the whole factory", "warehouses get too big", "cars become expensive"], "Se um fornecedor para, a fábrica para.", "If one supplier stops, the factory stops."]
        ],
        [
          ["A big building where companies keep products and parts is a ___.", ["warehouse", "supermarket", "line"], "Warehouse — armazém.", "Warehouse."],
          ["A company that sells parts to another company is a ___.", ["supplier", "customer", "worker"], "Supplier — fornecedor.", "Supplier."],
          ["A person who buys a product is a ___.", ["customer", "supplier", "engineer"], "Customer — cliente.", "Customer."],
          ["A change that makes something better is an ___.", ["improvement", "accident", "order"], "Improvement — melhoria.", "Improvement."],
          ["The reason why something happens is the ___.", ["cause", "cord", "shelf"], "Cause — causa.", "Cause."]
        ],
        { lines: [
            "Toyota could not copy the big American [[1]], so Taiichi Ohno created a new system.",
            "With just-in-time, parts arrive shortly before workers use them, so the company does not need big [[2]].",
            "Any worker can stop the production [[3]] when there is a problem. Workers look for small [[4]] every day.",
            "Companies around the world [[5]] the system, but if a [[6]] stops, the factory can stop too."
          ],
          bank: ["factories", "warehouses", "line", "improvements", "copied", "supplier", "customers", "sold", "windows"],
          answers: { 1: "factories", 2: "warehouses", 3: "line", 4: "improvements", 5: "copied", 6: "supplier" },
          why: {
            1: ["Factories — fábricas.", "Factories."],
            2: ["Warehouses — armazéns.", "Warehouses."],
            3: ["Production line — linha de produção.", "Production line."],
            4: ["Improvements — melhorias (kaizen).", "Improvements (kaizen)."],
            5: ["Copy, copied — copiar.", "Copy, copied."],
            6: ["Supplier — fornecedor.", "Supplier."]
          } },
        { id: "only-when", title: "Rules of the System: zero conditional",
          ipt: "Escolha a forma certa. No zero conditional, usamos o presente nas duas partes para falar de regras e fatos: If/When + presente, presente.",
          ien: "Choose the correct form. In the zero conditional, we use the present in both parts for rules and facts: If/When + present, present.",
          lines: [
            "If a worker [[1]] a problem, he or she pulls the cord.",
            "When the cord is pulled, the line [[2]].",
            "If a supplier stops, the factory [[3]] parts.",
            "When customers take products, the shelves [[4]] filled again.",
            "If the team [[5]] the cause, it fixes the problem."
          ],
          opts: { 1: ["sees", "will see", "saw"], 2: ["stops", "will stop", "stopped"], 3: ["doesn't get", "won't got", "didn't get"], 4: ["are", "will be", "were"], 5: ["finds", "will find", "found"] },
          answers: { 1: "sees", 2: "stops", 3: "doesn't get", 4: "are", 5: "finds" },
          why: {
            1: ["Presente na oração com if — sees.", "Present in the if-clause — sees."],
            2: ["Regra geral — presente: stops.", "General rule — present: stops."],
            3: ["Presente negativo — doesn't get.", "Present negative — doesn't get."],
            4: ["Passiva no presente — are filled.", "Present passive — are filled."],
            5: ["Presente — finds.", "Present — finds."]
          } }
      ]
    },
    B1: {
      text: `
<h2>How Toyota changed manufacturing</h2>
<p>After the Second World War, Japan's economy was weak, and Toyota was a small carmaker with limited money and a small market. American companies like Ford produced huge numbers of identical cars and stored large quantities of parts "just in case". Toyota could not afford this. Over the following decades, the engineer Taiichi Ohno, with the support of the company's leaders, developed what became known as the Toyota Production System (TPS).</p>
<p>The system rests on two main ideas. The first is just-in-time: each process produces only what the next process needs, in the quantity needed, at the moment it is needed. To control this, Ohno used simple cards called "kanban", which signal when more parts should be produced or delivered. The second idea is "jidoka", sometimes translated as automation with a human touch. Machines stop automatically when something goes wrong, and workers can pull a cord, the "andon", to stop the line. Instead of passing defects along, the team solves the problem immediately.</p>
<p>Behind these tools is a culture of continuous improvement, or "kaizen". Workers are expected to suggest small changes that reduce waste — unnecessary movement, waiting, stock or defects.</p>
<p>The results impressed the world. In 1990, researchers from MIT published a famous book, <i>The Machine That Changed the World</i>, which compared car factories around the globe and popularized the term "lean production". Since then, lean ideas have been applied in hospitals, software development and offices.</p>
<p>Just-in-time also has weaknesses. After the 2011 earthquake and tsunami in Japan, many factories stopped because suppliers could not deliver parts. Toyota learned from this and began to keep larger stocks of critical components, such as computer chips, which helped it during the global chip shortage of 2021.</p>`,
      vocab: [["carmaker", "montadora"], ["identical", "idêntico"], ["just in case", "por precaução"], ["to afford", "ter condições de pagar"], ["process", "processo, etapa"], ["kanban", "kanban (cartão de sinalização)"], ["to signal", "sinalizar"], ["to deliver", "entregar"], ["jidoka", "jidoka (autonomação)"], ["defect", "defeito"], ["continuous improvement", "melhoria contínua"], ["waste", "desperdício"], ["stock", "estoque"], ["lean production", "produção enxuta"], ["critical component", "componente crítico"], ["shortage", "escassez, falta"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o just-in-time e o jidoka. Termine com a sua opinião: as ideias da produção enxuta funcionariam na empresa onde você trabalha (ou gostaria de trabalhar)?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, just-in-time and jidoka. End with your opinion: would lean ideas work in the company where you work (or would like to work)?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["American companies stored large quantities of parts ___.", ["just in case", "just in time", "only on Fridays"], "Por precaução — just in case.", "Just in case."],
          ["Kanban cards signal ___.", ["when more parts should be produced or delivered", "when workers can rest", "when a car is sold"], "Quando produzir ou entregar mais peças.", "When to produce or deliver more parts."],
          ["With jidoka, machines ___.", ["stop automatically when something goes wrong", "never stop", "work without people"], "Param sozinhas diante de um problema.", "They stop automatically when there is a problem."],
          ["The term \"lean production\" was popularized by ___.", ["a book by MIT researchers", "Taiichi Ohno's diary", "the Japanese government"], "O livro do MIT de 1990.", "The 1990 MIT book."],
          ["After 2011, Toyota began to ___.", ["keep larger stocks of critical components", "stop using suppliers", "close its factories"], "Manter estoques maiores de componentes críticos.", "Keep larger stocks of critical components."]
        ],
        { title: "Operations Vocabulary in Context",
          lines: [
            "Toyota could not [[1]] to store huge quantities of parts.",
            "Each process produces only what the next process needs: this is just-in-[[2]].",
            "Workers stop the line instead of passing [[3]] along.",
            "Kaizen means continuous [[4]].",
            "Lean companies try to reduce [[5]], such as waiting and unnecessary movement.",
            "During the chip [[6]] of 2021, Toyota's extra stock helped."
          ],
          bank: ["afford", "time", "defects", "improvement", "waste", "shortage", "profit", "case", "growth"],
          answers: { 1: "afford", 2: "time", 3: "defects", 4: "improvement", 5: "waste", 6: "shortage" },
          why: {
            1: ["Afford — ter condições de pagar.", "Afford — have enough money for."],
            2: ["Just-in-time — na hora certa.", "Just-in-time."],
            3: ["Defects — defeitos.", "Defects."],
            4: ["Continuous improvement — melhoria contínua.", "Continuous improvement."],
            5: ["Waste — desperdício.", "Waste."],
            6: ["Shortage — escassez.", "Shortage."]
          } },
        { lines: [
            "Ford produced huge numbers of [[1]] cars.",
            "Kanban helps to control [[2]].",
            "Machines stop [[3]] when there is a problem.",
            "Workers suggest changes to remove [[4]] movement.",
            "The book had great [[5]] around the world.",
            "Just-in-time can make supply chains [[6]]."
          ],
          hint: { 1: "IDENTITY", 2: "PRODUCE", 3: "AUTOMATIC", 4: "NECESSARY", 5: "INFLUENTIAL", 6: "VULNERABILITY" },
          answers: { 1: "identical", 2: "production", 3: "automatically", 4: "unnecessary", 5: "influence", 6: "vulnerable" },
          why: {
            1: ["Adjetivo relacionado a identity — identical.", "Adjective related to identity — identical."],
            2: ["Substantivo de produce — production.", "Noun from produce — production."],
            3: ["Advérbio de automatic — automatically.", "Adverb from automatic — automatically."],
            4: ["Prefixo un- — unnecessary.", "The prefix un- — unnecessary."],
            5: ["Substantivo de influential — influence.", "Noun from influential — influence."],
            6: ["Adjetivo de vulnerability — vulnerable.", "Adjective from vulnerability — vulnerable."]
          } },
        [
          ["Toyota's system was partly a response to ___.", ["its lack of money and space", "a law in Japan", "American advice"], "Falta de dinheiro e mercado pequeno.", "Lack of money and a small market."],
          ["Stopping the line immediately is useful because ___.", ["problems are solved before they multiply", "workers can rest", "it saves electricity"], "Resolve-se o problema antes que se espalhe.", "Problems are solved before they spread."],
          ["The use of lean ideas in hospitals suggests that ___.", ["the principles apply beyond car factories", "hospitals make cars", "lean only works in Japan"], "Os princípios valem fora das fábricas.", "The principles apply outside factories."],
          ["Toyota's reaction after 2011 shows that ___.", ["the company adapted its own system", "it abandoned lean completely", "earthquakes do not affect factories"], "A empresa ajustou o próprio sistema.", "The company adjusted its own system."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The Toyota Production System: doing more with less</h2>
<p>In the years after the Second World War, Toyota faced a problem that would shape modern management. The American model of mass production, perfected by Ford, relied on long runs of identical vehicles, dedicated machinery and buffer stocks of parts held "just in case". For a small Japanese manufacturer with scarce capital, a fragmented domestic market and demand for many different models in small volumes, that model was simply unaffordable.</p>
<p>The response, developed over several decades by the engineer Taiichi Ohno under the leadership of Eiji Toyoda, became the Toyota Production System. It rests on two pillars. Just-in-time aims to produce exactly what is needed, in the required quantity, at the required time, with each process "pulling" parts from the one before rather than pushing output forward regardless of demand. Ohno reportedly drew inspiration from American supermarkets, which restocked shelves only as customers removed goods; the kanban card became the factory's equivalent signal. The second pillar, jidoka, gives machines and people the authority to halt production the moment an abnormality is detected. Pulling the andon cord may stop an assembly line, but it prevents defects from being built into thousands of vehicles.</p>
<p>Underlying both pillars is a relentless focus on eliminating waste, from overproduction and waiting time to excess inventory and rework, combined with kaizen: incremental improvement driven by the workers who know the process best. The approach treats problems not as failures to be hidden but as opportunities to learn.</p>
<p>By the 1980s, Japanese carmakers' superior quality and productivity had become impossible to ignore. A five-year MIT study, summarized in the 1990 book <i>The Machine That Changed the World</i>, popularized the label "lean production" and triggered a wave of imitation across industries, from aerospace to healthcare and software.</p>
<p>Lean has its critics. Minimal inventories leave little margin when supply is disrupted, as the 2011 Tōhoku earthquake demonstrated. Toyota itself responded by mapping its supply chain in greater depth and holding strategic stocks of vulnerable components such as semiconductors — a precaution that left it better placed than many rivals during the chip shortage of 2021.</p>`,
      vocab: [["long run (of production)", "grande lote (de produção)"], ["dedicated machinery", "máquinas dedicadas"], ["buffer stock", "estoque de segurança"], ["scarce capital", "capital escasso"], ["pillar", "pilar"], ["to pull", "puxar (produção puxada)"], ["regardless of", "independentemente de"], ["to restock", "repor (estoque)"], ["to halt", "interromper"], ["abnormality", "anormalidade"], ["assembly line", "linha de montagem"], ["relentless", "incansável"], ["overproduction", "superprodução"], ["inventory", "estoque"], ["rework", "retrabalho"], ["incremental", "incremental, gradual"], ["to trigger", "desencadear"], ["to disrupt", "interromper, perturbar"], ["semiconductor", "semicondutor"], ["better placed", "em melhor posição"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique os dois pilares do Sistema Toyota de Produção e a ideia de desperdício.</li><li>Dê a sua opinião: depois da pandemia e da falta de chips, as empresas devem continuar enxutas ou voltar a manter estoques maiores?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain the two pillars of the Toyota Production System and the idea of waste.</li><li>Give your opinion: after the pandemic and the chip shortage, should companies stay lean or go back to holding larger stocks?</li></ol>` },
      ex: [
        [
          ["The American model was unaffordable for Toyota mainly because ___.", ["Toyota had little capital and needed many models in small volumes", "Americans refused to sell machines", "Japan banned large factories"], "Pouco capital e demanda variada em baixo volume.", "Little capital and varied low-volume demand."],
          ["In a \"pull\" system, ___.", ["each process takes what it needs from the previous one", "output is pushed forward regardless of demand", "customers build their own cars"], "Cada etapa puxa da anterior.", "Each process pulls from the one before."],
          ["The andon cord is valuable because ___.", ["it prevents defects from spreading", "it speeds up the line", "it calls the managers to lunch"], "Evita defeitos em milhares de veículos.", "It prevents defects in thousands of vehicles."],
          ["In TPS, problems are treated as ___.", ["opportunities to learn", "failures to hide", "the managers' responsibility only"], "Oportunidades de aprendizado.", "Opportunities to learn."],
          ["Toyota coped better with the 2021 chip shortage because ___.", ["it held strategic stocks of semiconductors", "it stopped making cars", "it produced its own chips"], "Mantinha estoques estratégicos.", "It held strategic stocks."]
        ],
        { lines: [
            "Mass production relied [[1]] long runs of identical vehicles.",
            "Toyota faced a problem [[2]] would shape modern management.",
            "Each process pulls parts from the one before rather [[3]] pushing output forward.",
            "Supermarkets restocked shelves only [[4]] customers removed goods.",
            "Jidoka gives people the authority to halt production the moment an abnormality [[5]] detected.",
            "Problems are treated not as failures [[6]] be hidden but as opportunities to learn.",
            "By the 1980s, Japanese carmakers' superior quality had become impossible [[7]] ignore.",
            "Minimal inventories leave little margin [[8]] supply is disrupted."
          ],
          answers: { 1: "on", 2: ["that", "which"], 3: "than", 4: "as", 5: "is", 6: "to", 7: "to", 8: ["when", "if"] },
          why: {
            1: ["Rely on.", "Rely on."],
            2: ["Pronome relativo — that, which.", "Relative pronoun — that, which."],
            3: ["Rather than + -ing.", "Rather than + -ing."],
            4: ["As — à medida que.", "As — while, at the same time as."],
            5: ["Passiva no presente — is detected.", "Present passive — is detected."],
            6: ["To be + particípio — a ser escondido.", "To be + participle."],
            7: ["Impossible to + verbo.", "Impossible to + verb."],
            8: ["When/if — quando/se.", "When/if."]
          } },
        { lines: [
            "For Toyota, mass production was simply [[1]].",
            "Ohno drew [[2]] from American supermarkets.",
            "Excess [[3]] is a form of waste.",
            "Kaizen relies on [[4]] improvement.",
            "Japanese carmakers achieved higher [[5]].",
            "Toyota mapped its supply chain to reduce its [[6]] to disruption."
          ],
          hint: { 1: "AFFORD", 2: "INSPIRE", 3: "PRODUCE", 4: "INCREMENT", 5: "PRODUCTIVE", 6: "EXPOSE" },
          answers: { 1: "unaffordable", 2: "inspiration", 3: "overproduction", 4: "incremental", 5: "productivity", 6: "exposure" },
          why: {
            1: ["Un- + afford + -able — unaffordable.", "Un- + afford + -able — unaffordable."],
            2: ["Substantivo de inspire — inspiration.", "Noun from inspire — inspiration."],
            3: ["Over- + produce + -tion — overproduction.", "Over- + produce + -tion — overproduction."],
            4: ["Adjetivo de increment — incremental.", "Adjective from increment — incremental."],
            5: ["Substantivo de productive — productivity.", "Noun from productive — productivity."],
            6: ["Substantivo de expose — exposure.", "Noun from expose — exposure."]
          } },
        { lines: [
            ["Toyota could not afford the American model.", "BEYOND", "The American model was [[1]] means."],
            ["Ohno was reportedly inspired by American supermarkets.", "DREW", "Ohno reportedly [[2]] American supermarkets."],
            ["Workers can stop production as soon as they detect a problem.", "MOMENT", "Workers can stop production [[3]] detect a problem."],
            ["The book made the term \"lean production\" popular.", "POPULARIZED", "The term \"lean production\" [[4]] the book."],
            ["Toyota was in a better position than many rivals in 2021.", "PLACED", "In 2021, Toyota was [[5]] many rivals."]
          ],
          answers: {
            1: ["beyond Toyota's"],
            2: ["drew inspiration from"],
            3: ["the moment they"],
            4: ["was popularized by"],
            5: ["better placed than"]
          },
          why: {
            1: ["Beyond someone's means — além das possibilidades de alguém.", "Beyond someone's means."],
            2: ["Draw inspiration from — inspirar-se em.", "Draw inspiration from."],
            3: ["The moment — no momento em que, assim que.", "The moment — as soon as."],
            4: ["Passiva — was popularized by.", "Passive — was popularized by."],
            5: ["Better placed than — em melhor posição que.", "Better placed than."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Lean after the shocks: is just-in-time still fit for purpose?</h2>
<p>Few management ideas have travelled as far as those that emerged from Toyota's factories in the decades after 1945. Constrained by scarce capital and a domestic market that demanded variety rather than volume, the company could not replicate the Fordist model of long production runs and large buffer inventories. Under Taiichi Ohno, it built instead a system designed to expose and eliminate waste. Just-in-time production synchronized each process with the needs of the next, using kanban signals to "pull" materials through the plant; jidoka empowered machines and workers to stop production at the first sign of abnormality, so that defects were addressed at their source rather than inspected out at the end of the line.</p>
<p>The system's deeper logic was epistemological as much as operational. Low inventories were valued not only because they freed capital, but because they made problems visible. A large buffer stock conceals a temperamental machine or an unreliable supplier; remove the buffer and the line stops, forcing the organization to confront the root cause. Continuous improvement, or kaizen, institutionalized this learning, devolving much of it to front-line workers. When the 1990 MIT study <i>The Machine That Changed the World</i> codified these practices as "lean production", it presented them as a general philosophy rather than a set of Japanese peculiarities, and lean methods duly spread to aerospace, hospitals and software teams.</p>
<p>Imitators, however, frequently adopted the tools while missing the philosophy, treating inventory reduction as a cost-cutting target rather than a means of learning. That distinction became painfully relevant in the crises of the twenty-first century. The 2011 Tōhoku earthquake halted production across Japan's automotive industry as single-source suppliers went offline, and the pandemic-era disruptions that culminated in the semiconductor shortage of 2021 forced many carmakers to idle plants for months.</p>
<p>Tellingly, Toyota itself weathered the chip shortage better than most. After 2011 it had built a detailed map of its multi-tier supply chain and required suppliers to hold several months' stock of critical components with long lead times. Far from abandoning just-in-time, it refined it, distinguishing between items where leanness pays and those where the cost of a stock-out vastly exceeds the cost of holding inventory. The lesson for managers is that lean was never meant to mean fragile; it was meant to mean deliberate, and resilience can be engineered into a lean system rather than traded off against it.</p>`,
      vocab: [["fit for purpose", "adequado à finalidade"], ["Fordist", "fordista"], ["to replicate", "replicar"], ["to synchronize", "sincronizar"], ["to empower", "dar autonomia a"], ["to inspect out", "eliminar por inspeção"], ["epistemological", "epistemológico (ligado ao conhecimento)"], ["temperamental", "instável, irregular"], ["root cause", "causa raiz"], ["to institutionalize", "institucionalizar"], ["to devolve", "delegar"], ["front-line worker", "trabalhador da linha de frente"], ["to codify", "codificar, sistematizar"], ["single-source supplier", "fornecedor único"], ["to idle a plant", "paralisar uma fábrica"], ["to weather", "enfrentar, atravessar (uma crise)"], ["multi-tier", "de vários níveis"], ["lead time", "prazo de entrega"], ["stock-out", "ruptura de estoque"], ["to trade off against", "sacrificar em troca de"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: empresas que dizem ser \"lean\" muitas vezes só cortam estoques e custos. Isso é uma distorção da ideia original? Use o texto e, se puder, um exemplo do Brasil.</p><p>Considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: companies that call themselves "lean" often just cut inventory and costs. Is this a distortion of the original idea? Use the text and, if you can, an example from Brazil.</p><p>Address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether companies that only cut inventory and costs distort the original idea of lean production",
      ex: [
        [
          ["Toyota could not copy the Fordist model because ___.", ["its market wanted variety and capital was scarce", "Ford refused to share it", "Japan had too many workers"], "Mercado de variedade e capital escasso.", "A market for variety and scarce capital."],
          ["The author calls the system's logic \"epistemological\" because ___.", ["low inventories made problems visible and forced learning", "it was invented by philosophers", "it ignored knowledge"], "Estoques baixos revelam problemas.", "Low inventories reveal problems."],
          ["According to the text, many imitators ___.", ["copied the tools but not the philosophy", "improved on Toyota's ideas", "rejected lean completely"], "Adotaram as ferramentas e perderam a filosofia.", "They adopted the tools and missed the philosophy."],
          ["The 2011 earthquake revealed the danger of ___.", ["single-source suppliers", "large inventories", "automation"], "Fornecedores únicos fora do ar.", "Single-source suppliers going offline."],
          ["After 2011, Toyota ___.", ["refined just-in-time rather than abandoning it", "abandoned just-in-time", "stopped working with suppliers"], "Refinou, não abandonou.", "It refined it rather than abandoning it."],
          ["The final sentence argues that resilience and leanness ___.", ["can be combined", "are opposites", "are irrelevant"], "A resiliência pode ser projetada num sistema enxuto.", "Resilience can be engineered into a lean system."]
        ],
        { lines: [
            "Few management ideas have travelled as far [[1]] those from Toyota's factories.",
            "The market demanded variety rather [[2]] volume.",
            "Defects were addressed at their source rather than inspected [[3]] at the end of the line.",
            "Low inventories were valued not only because they freed capital, [[4]] because they made problems visible.",
            "Remove the buffer [[5]] the line stops.",
            "Lean methods duly spread [[6]] aerospace, hospitals and software teams.",
            "[[7]], Toyota itself weathered the chip shortage better than most.",
            "Resilience can be engineered into a lean system rather than traded off [[8]] it."
          ],
          answers: { 1: "as", 2: "than", 3: "out", 4: "but", 5: "and", 6: "to", 7: "Tellingly", 8: "against" },
          why: {
            1: ["As far as — tão longe quanto.", "As far as."],
            2: ["Rather than.", "Rather than."],
            3: ["Inspect out — eliminar por inspeção.", "Inspect out."],
            4: ["Not only... but (also).", "Not only... but (also)."],
            5: ["Imperativo + and — condição.", "Imperative + and — a condition."],
            6: ["Spread to — espalhar-se para.", "Spread to."],
            7: ["Tellingly — de modo revelador.", "Tellingly — revealingly."],
            8: ["Trade off against — sacrificar em troca de.", "Trade off against."]
          } },
        { lines: [
            "Toyota could not [[1]] the Fordist model.",
            "Jidoka [[2]] workers to stop production.",
            "A buffer stock can [[3]] an unreliable supplier.",
            "Kaizen [[4]] learning within the organization.",
            "Many plants were [[5]] for months.",
            "Toyota made its supply chain more [[6]]."
          ],
          hint: { 1: "REPLICA", 2: "POWER", 3: "CONCEALMENT", 4: "INSTITUTION", 5: "ACTIVE", 6: "RESILIENCE" },
          answers: { 1: "replicate", 2: "empowered", 3: "conceal", 4: ["institutionalized", "institutionalises", "institutionalizes", "institutionalised"], 5: "inactive", 6: "resilient" },
          why: {
            1: ["Verbo de replica — replicate.", "Verb from replica — replicate."],
            2: ["Em- + power + -ed — empowered.", "Em- + power + -ed — empowered."],
            3: ["Verbo de concealment — conceal.", "Verb from concealment — conceal."],
            4: ["Verbo de institution — institutionalize(d).", "Verb from institution — institutionalize(d)."],
            5: ["Prefixo in- — inactive.", "The prefix in- — inactive."],
            6: ["Adjetivo de resilience — resilient.", "Adjective from resilience — resilient."]
          } },
        { lines: [
            ["Toyota did not have the capital to copy the Fordist model.", "CONSTRAINED", "[[1]] capital, Toyota could not copy the Fordist model."],
            ["A large buffer stock hides an unreliable supplier.", "CONCEALS", "An unreliable supplier [[2]] large buffer stock."],
            ["Imitators often used the tools but did not understand the philosophy.", "MISSING", "Imitators often adopted the tools [[3]] philosophy."],
            ["Toyota did not abandon just-in-time; it refined it.", "FAR", "[[4]] just-in-time, Toyota refined it."],
            ["A stock-out costs much more than holding inventory.", "EXCEEDS", "The cost of a stock-out [[5]] of holding inventory."]
          ],
          answers: {
            1: ["Constrained by scarce", "Constrained by limited", "Constrained by a lack of"],
            2: ["is concealed by a"],
            3: ["while missing the", "but missed the"],
            4: ["Far from abandoning"],
            5: ["vastly exceeds the cost", "far exceeds the cost", "greatly exceeds the cost"]
          },
          why: {
            1: ["Particípio no início — constrained by (limitado por).", "Participle clause — constrained by."],
            2: ["Passiva — is concealed by.", "Passive — is concealed by."],
            3: ["While + -ing — enquanto.", "While + -ing."],
            4: ["Far from + -ing — longe de.", "Far from + -ing."],
            5: ["Exceed — exceder; the cost of.", "Exceed; the cost of."]
          } }
      ]
    }
  }
};
