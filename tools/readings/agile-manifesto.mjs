export default {
  set: "agile-manifesto", area: "vida-corporativa", icon: "🗂️", order: 331, year: 2001,
  title: "Seventeen People at a Ski Resort",
  sub: { pt: "O Manifesto Ágil (2001) e a gestão de projetos", en: "The Agile Manifesto (2001) and project management" },
  sum: { pt: "Em fevereiro de 2001, dezessete desenvolvedores de software se reuniram numa estação de esqui em Utah e escreveram um texto curto com quatro valores. O Manifesto Ágil desafiou o planejamento rígido em cascata e mudou a forma como empresas do mundo todo gerenciam projetos — dentro e fora da tecnologia. O texto explica os valores, as práticas que vieram depois e as críticas ao \"agile\" de fachada.", en: "In February 2001, seventeen software developers met at a ski resort in Utah and wrote a short text with four values. The Agile Manifesto challenged rigid waterfall planning and changed how companies around the world manage projects — inside and outside technology. The text explains the values, the practices that followed and the criticisms of \"agile\" in name only." },
  tags: ["corporate life", "vida corporativa", "project management", "gestão de projetos", "agile", "ágil", "Scrum", "waterfall", "cascata", "Agile Manifesto", "sprint", "stakeholders", "analyst"],
  pro: "project manager",
  about: "about the Agile Manifesto and project management",
  vocabCheck: "Check my project management vocabulary: tell me if any term would sound wrong or unusual to an English-speaking project manager, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a management publication would phrase them.",
  sources: [
    ["Manifesto for Agile Software Development (agilemanifesto.org)", "https://agilemanifesto.org/"],
    ["Principles behind the Agile Manifesto (agilemanifesto.org)", "https://agilemanifesto.org/principles.html"],
    ["History: The Agile Manifesto (agilemanifesto.org)", "https://agilemanifesto.org/history.html"],
    ["The Scrum Guide (Schwaber & Sutherland)", "https://scrumguides.org/scrum-guide.html"],
  ],
  levels: {
    A2: {
      text: `
<h2>A short text that changed project management</h2>
<p>In the 1990s, many software projects were planned like buildings. First, the team wrote all the requirements. Then they designed the whole system, built it, tested it and finally gave it to the customer. This is called the "waterfall" model. The problem was that the process could take years. When the software was ready, the customer's needs had often changed.</p>
<p>In February 2001, seventeen software developers met at a ski resort in Utah, in the United States. They had different methods, but they agreed on some important ideas. They wrote a very short text called the "Manifesto for Agile Software Development". It has four values. For example, it says that people and conversations are more important than processes and tools, and that responding to change is more important than following a plan.</p>
<p>Agile teams work in short cycles of one to four weeks. In each cycle, they deliver a small part of the product, show it to the customer and listen to feedback. Then they decide what to do next.</p>
<p>Today, agile methods like Scrum are used in banks, marketing teams, hospitals and government. But some people say that many companies only use the words, not the real ideas.</p>`,
      vocab: [["project", "projeto"], ["to plan", "planejar"], ["requirements", "requisitos"], ["to design", "projetar"], ["to test", "testar"], ["waterfall model", "modelo em cascata"], ["needs", "necessidades"], ["developer", "desenvolvedor"], ["ski resort", "estação de esqui"], ["to agree", "concordar"], ["value", "valor"], ["cycle", "ciclo"], ["to deliver", "entregar"], ["feedback", "retorno, opinião"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: qual era o problema do modelo em cascata? O que é o Manifesto Ágil? Sua empresa (ou escola) usa métodos ágeis? Como?</p><p>Use o presente simples para explicar como funciona.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what was the problem with the waterfall model? What is the Agile Manifesto? Does your company (or school) use agile methods? How?</p><p>Use the present simple to explain how it works.</p>` },
      ex: [
        [
          ["In the waterfall model, the team first wrote all the ___.", ["requirements", "tests", "emails"], "Primeiro, todos os requisitos.", "First, all the requirements."],
          ["The problem was that when the software was ready, ___.", ["the customer's needs had often changed", "it was too cheap", "nobody tested it"], "As necessidades do cliente tinham mudado.", "The customer's needs had changed."],
          ["The Agile Manifesto was written by ___ developers.", ["seventeen", "seven", "seventy"], "Dezessete.", "Seventeen."],
          ["The manifesto has ___ values.", ["four", "twelve", "two"], "Quatro valores.", "Four values."],
          ["Agile teams work in cycles of ___.", ["one to four weeks", "one to four years", "one day"], "De uma a quatro semanas.", "One to four weeks."]
        ],
        [
          ["A person who writes software is a ___.", ["developer", "customer", "manager"], "Developer — desenvolvedor.", "Developer."],
          ["To give a product to a customer is to ___ it.", ["deliver", "design", "agree"], "Deliver — entregar.", "Deliver."],
          ["What the customer says about your work is ___.", ["feedback", "a requirement", "a cycle"], "Feedback — retorno.", "Feedback."],
          ["To have the same opinion is to ___.", ["agree", "test", "plan"], "Agree — concordar.", "Agree."],
          ["A period of work that repeats is a ___.", ["cycle", "value", "resort"], "Cycle — ciclo.", "Cycle."]
        ],
        { lines: [
            "In the [[1]] model, teams planned everything at the start, and projects took years.",
            "In 2001, seventeen [[2]] wrote the Agile Manifesto. It says that responding to [[3]] is more important than following a [[4]].",
            "Agile teams work in short [[5]] and listen to customer [[6]]."
          ],
          bank: ["waterfall", "developers", "change", "plan", "cycles", "feedback", "river", "doctors", "prices"],
          answers: { 1: "waterfall", 2: "developers", 3: "change", 4: "plan", 5: "cycles", 6: "feedback" },
          why: {
            1: ["Waterfall — cascata.", "Waterfall."],
            2: ["Developers — desenvolvedores.", "Developers."],
            3: ["Responding to change — responder a mudanças.", "Responding to change."],
            4: ["Following a plan — seguir um plano.", "Following a plan."],
            5: ["Short cycles — ciclos curtos.", "Short cycles."],
            6: ["Customer feedback — retorno do cliente.", "Customer feedback."]
          } },
        { id: "more-than", title: "Comparing Values",
          ipt: "Escolha a forma certa. Para comparar a importância de duas coisas: more important than / less important than.",
          ien: "Choose the correct form. To compare the importance of two things: more important than / less important than.",
          lines: [
            "For agile teams, people are [[1]] than tools.",
            "Working software is more important [[2]] long documents.",
            "In the waterfall model, the plan was [[3]] important thing.",
            "Short cycles are [[4]] than long projects.",
            "For agile teams, contracts are [[5]] important than collaboration."
          ],
          opts: { 1: ["more important", "importanter", "most important"], 2: ["than", "that", "then"], 3: ["the most", "the more", "most"], 4: ["better", "gooder", "more good"], 5: ["less", "least", "fewer"] },
          answers: { 1: "more important", 2: "than", 3: "the most", 4: "better", 5: "less" },
          why: {
            1: ["Adjetivo longo: more important.", "Long adjective: more important."],
            2: ["Comparativo + than.", "Comparative + than."],
            3: ["Superlativo: the most important.", "Superlative: the most important."],
            4: ["Comparativo de good — better.", "Comparative of good — better."],
            5: ["Less important than — menos importante que.", "Less important than."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The Agile Manifesto: a new way to run projects</h2>
<p>For decades, large projects were managed according to a sequential method often called "waterfall". Each phase — requirements, design, implementation, testing and delivery — had to be completed before the next could begin. The approach seemed logical, but in software development it often failed. Requirements changed while the work was in progress, problems were discovered only at the end, and projects ran over budget and schedule.</p>
<p>During the 1990s, several developers experimented with lighter methods, such as Scrum and Extreme Programming. In February 2001, seventeen of them met at the Snowbird ski resort in Utah to find what their methods had in common. The result was the "Manifesto for Agile Software Development", which states four values. The authors wrote that they value individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; and responding to change over following a plan. They added that the items on the right still have value, but the items on the left are more important. Twelve principles complete the document, including frequent delivery and close, daily cooperation between business people and developers.</p>
<p>In practice, agile teams usually work in short iterations, called sprints in Scrum, which typically last two weeks. At the end of each sprint, they present a working product increment, receive feedback and adjust their priorities. Daily meetings, task boards and retrospectives help the team stay coordinated and improve continuously.</p>
<p>Agile has spread far beyond software, into marketing, HR, product development and even public administration. However, critics argue that many organizations adopt the vocabulary — sprints, stand-ups, backlogs — without changing how decisions are made, creating what some call "agile theater".</p>`,
      vocab: [["sequential", "sequencial"], ["phase", "fase"], ["implementation", "implementação"], ["in progress", "em andamento"], ["over budget", "acima do orçamento"], ["schedule", "cronograma"], ["to have in common", "ter em comum"], ["comprehensive documentation", "documentação abrangente"], ["contract negotiation", "negociação de contratos"], ["principle", "princípio"], ["iteration", "iteração"], ["sprint", "sprint (ciclo curto de trabalho)"], ["product increment", "incremento do produto"], ["priority", "prioridade"], ["task board", "quadro de tarefas"], ["retrospective", "retrospectiva"], ["backlog", "backlog (lista de pendências)"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, a diferença entre o modelo em cascata e os métodos ágeis. Termine com a sua opinião: os métodos ágeis funcionam em qualquer tipo de projeto? Dê um exemplo.</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, the difference between the waterfall model and agile methods. End with your opinion: do agile methods work for every kind of project? Give an example.</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["In the waterfall model, each phase ___.", ["had to be completed before the next began", "happened at the same time", "was optional"], "Uma fase só começava depois da anterior.", "Each phase had to finish before the next."],
          ["The seventeen developers met to ___.", ["find what their methods had in common", "create a new company", "write a programming language"], "Encontrar o que tinham em comum.", "Find what they had in common."],
          ["According to the manifesto, the items on the right ___.", ["still have value", "have no value", "are more important"], "Ainda têm valor, mas menos.", "They still have value, but less."],
          ["In Scrum, sprints typically last ___.", ["two weeks", "two months", "two days"], "Duas semanas.", "Two weeks."],
          ["\"Agile theater\" refers to companies that ___.", ["use agile words without real change", "perform plays", "reject agile completely"], "Usam o vocabulário sem mudar de verdade.", "Use the vocabulary without real change."]
        ],
        { title: "Project Vocabulary in Context",
          lines: [
            "Waterfall projects often ran over budget and [[1]].",
            "The manifesto values working software over comprehensive [[2]].",
            "It values customer collaboration over contract [[3]].",
            "In Scrum, short iterations are called [[4]].",
            "At the end of a sprint, the team adjusts its [[5]].",
            "Teams hold a [[6]] to discuss how to improve."
          ],
          bank: ["schedule", "documentation", "negotiation", "sprints", "priorities", "retrospective", "salary", "marathons", "invoice"],
          answers: { 1: "schedule", 2: "documentation", 3: "negotiation", 4: "sprints", 5: "priorities", 6: "retrospective" },
          why: {
            1: ["Schedule — cronograma.", "Schedule."],
            2: ["Documentation — documentação.", "Documentation."],
            3: ["Contract negotiation — negociação de contratos.", "Contract negotiation."],
            4: ["Sprints — ciclos curtos.", "Sprints."],
            5: ["Priorities — prioridades.", "Priorities."],
            6: ["Retrospective — retrospectiva.", "Retrospective."]
          } },
        { lines: [
            "Waterfall is a [[1]] method.",
            "Problems were often [[2]] only at the end.",
            "Agile teams deliver the product [[3]].",
            "Agile values close [[4]] with customers.",
            "Teams try to improve [[5]].",
            "Critics say many companies adopt agile only [[6]]."
          ],
          hint: { 1: "SEQUENCE", 2: "COVER", 3: "INCREMENT", 4: "COLLABORATE", 5: "CONTINUOUS", 6: "SUPERFICIAL" },
          answers: { 1: "sequential", 2: "discovered", 3: "incrementally", 4: "collaboration", 5: "continuously", 6: "superficially" },
          why: {
            1: ["Adjetivo de sequence — sequential.", "Adjective from sequence — sequential."],
            2: ["Dis- + cover + -ed — discovered.", "Dis- + cover + -ed — discovered."],
            3: ["Advérbio de increment — incrementally.", "Adverb from increment — incrementally."],
            4: ["Substantivo de collaborate — collaboration.", "Noun from collaborate — collaboration."],
            5: ["Advérbio de continuous — continuously.", "Adverb from continuous — continuously."],
            6: ["Advérbio de superficial — superficially.", "Adverb from superficial — superficially."]
          } },
        [
          ["Waterfall often failed in software because ___.", ["requirements changed during the work", "developers were lazy", "computers were slow"], "Os requisitos mudavam no meio do projeto.", "Requirements changed during the work."],
          ["The phrase \"the items on the right still have value\" shows that the authors ___.", ["did not reject plans and documents completely", "hated documentation", "wanted no contracts"], "Não rejeitavam totalmente planos e documentos.", "They did not reject plans and documents completely."],
          ["Frequent delivery helps because ___.", ["the team gets feedback early", "customers pay less", "there is less work"], "O retorno chega cedo.", "Feedback comes early."],
          ["\"Agile theater\" suggests that ___.", ["changing words is easier than changing decisions", "agile is always successful", "meetings are always useless"], "Mudar palavras é mais fácil que mudar decisões.", "Changing words is easier than changing decisions."]
        ]
      ]
    },
    B2: {
      text: `
<h2>From waterfall to agile: the manifesto and its afterlife</h2>
<p>For much of the twentieth century, large projects were governed by a plan-driven logic borrowed from engineering and construction. In software, this took the form of what came to be called the waterfall model: requirements were fixed up front, followed by design, implementation, testing and delivery in strict sequence. The model promised predictability. In practice, it frequently delivered the opposite. Customers struggled to specify everything in advance, requirements shifted while work was under way, and defects surfaced late, when they were most expensive to fix.</p>
<p>Through the 1990s, practitioners developed a family of "lightweight" alternatives, among them Scrum, Extreme Programming and the Dynamic Systems Development Method. In February 2001, seventeen of their proponents gathered at the Snowbird resort in Utah's Wasatch Mountains. Despite their differences, they agreed on a one-page "Manifesto for Agile Software Development", built on four value statements: individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; and responding to change over following a plan. Crucially, the authors stressed that while there is value in the items on the right, they value the items on the left more — a nuance often lost in later debates. Twelve supporting principles called for, among other things, early and continuous delivery, sustainable pace and regular reflection on how to become more effective.</p>
<p>The manifesto's influence has been extraordinary. Scrum, with its fixed-length sprints, product owner, backlog and daily stand-up, became the most widely adopted framework, and agile ideas migrated into marketing, HR, product management and even public-sector transformation programmes. Large organisations have sought to "scale" agility through elaborate frameworks spanning dozens of teams.</p>
<p>That success has generated its own discontents, including among the manifesto's signatories. Critics argue that agile has been commercialised into certifications, consultancies and rituals that coexist with the same top-down control the original authors sought to escape. Daily stand-ups can become status reports for managers; sprints can be used to squeeze teams rather than to learn. Defenders reply that such distortions reflect poor implementation, not flaws in the underlying values, which remain a useful corrective to rigid planning in uncertain environments.</p>`,
      vocab: [["plan-driven", "orientado por plano"], ["up front", "de antemão"], ["predictability", "previsibilidade"], ["to specify", "especificar"], ["under way", "em andamento"], ["defect", "defeito"], ["to surface", "vir à tona"], ["practitioner", "profissional da área"], ["lightweight", "leve"], ["proponent", "defensor"], ["value statement", "declaração de valor"], ["nuance", "nuance"], ["sustainable pace", "ritmo sustentável"], ["framework", "metodologia, estrutura"], ["product owner", "dono do produto"], ["stand-up (meeting)", "reunião diária em pé"], ["to scale", "escalar"], ["discontent", "insatisfação"], ["signatory", "signatário"], ["to squeeze", "espremer, pressionar"], ["corrective", "corretivo"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique os quatro valores do manifesto com as suas palavras e por que eles surgiram.</li><li>Dê a sua opinião: na sua experiência, o \"ágil\" melhora o trabalho ou virou só ritual? Dê um exemplo concreto.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain the manifesto's four values in your own words and why they emerged.</li><li>Give your opinion: in your experience, does "agile" improve work, or has it become mere ritual? Give a concrete example.</li></ol>` },
      ex: [
        [
          ["The waterfall model promised ___ but often failed to deliver it.", ["predictability", "flexibility", "creativity"], "Prometia previsibilidade.", "It promised predictability."],
          ["Defects in waterfall projects were costly because ___.", ["they appeared late", "they were invisible", "customers caused them"], "Apareciam tarde.", "They surfaced late."],
          ["The nuance \"often lost in later debates\" is that ___.", ["the items on the right still have value", "the manifesto has twelve values", "plans are useless"], "Os itens da direita ainda têm valor.", "The items on the right still have value."],
          ["Critics say agile has been ___.", ["commercialized into certifications and rituals", "abandoned by most companies", "made illegal"], "Comercializado em certificações e rituais.", "Commercialized into certifications and rituals."],
          ["Defenders argue that problems come from ___.", ["poor implementation, not the values", "the values themselves", "the number of signatories"], "Implementação ruim.", "Poor implementation."]
        ],
        { lines: [
            "Large projects were governed by a plan-driven logic borrowed [[1]] engineering.",
            "Requirements were fixed up [[2]].",
            "Requirements shifted while work was under [[3]].",
            "Seventeen proponents gathered at the Snowbird resort [[4]] their differences.",
            "While there is value in the items on the right, they value the items on the left [[5]].",
            "The principles called for, [[6]] other things, early and continuous delivery.",
            "Agile ideas migrated [[7]] marketing, HR and product management.",
            "Rituals coexist [[8]] the same top-down control."
          ],
          answers: { 1: "from", 2: "front", 3: "way", 4: ["despite", "notwithstanding"], 5: "more", 6: "among", 7: "into", 8: "with" },
          why: {
            1: ["Borrowed from — emprestado de.", "Borrowed from."],
            2: ["Up front — de antemão.", "Up front."],
            3: ["Under way — em andamento.", "Under way."],
            4: ["Despite + substantivo — apesar de.", "Despite + noun."],
            5: ["Value X more — valorizar mais.", "Value X more."],
            6: ["Among other things — entre outras coisas.", "Among other things."],
            7: ["Migrate into — migrar para.", "Migrate into."],
            8: ["Coexist with — coexistir com.", "Coexist with."]
          } },
        { lines: [
            "Waterfall offered the promise of [[1]].",
            "Customers found it difficult to [[2]] everything in advance.",
            "Scrum is the most [[3]] adopted framework.",
            "The principles recommend a [[4]] pace.",
            "Agile has been heavily [[5]].",
            "The values remain a useful [[6]] to rigid planning."
          ],
          hint: { 1: "PREDICT", 2: "SPECIFIC", 3: "WIDE", 4: "SUSTAIN", 5: "COMMERCIAL", 6: "CORRECT" },
          answers: { 1: "predictability", 2: "specify", 3: "widely", 4: "sustainable", 5: ["commercialized", "commercialised"], 6: "corrective" },
          why: {
            1: ["Substantivo de predict — predictability.", "Noun from predict — predictability."],
            2: ["Verbo de specific — specify.", "Verb from specific — specify."],
            3: ["Advérbio de wide — widely.", "Adverb from wide — widely."],
            4: ["Adjetivo de sustain — sustainable.", "Adjective from sustain — sustainable."],
            5: ["Verbo de commercial, particípio — commercialized.", "Verb from commercial, participle — commercialized."],
            6: ["Substantivo/adjetivo de correct — corrective.", "Noun from correct — corrective."]
          } },
        { lines: [
            ["Requirements were decided before the work started.", "FRONT", "Requirements were [[1]]."],
            ["Requirements changed while the work was in progress.", "WAY", "Requirements shifted while work [[2]]."],
            ["Although they were different, they agreed on a manifesto.", "DESPITE", "[[3]] differences, they agreed on a manifesto."],
            ["The principles asked for early and continuous delivery.", "CALLED", "The principles [[4]] and continuous delivery."],
            ["Distortions come from poor implementation, not from the values.", "REFLECT", "Distortions [[5]], not flaws in the values."]
          ],
          answers: {
            1: ["fixed up front", "decided up front", "set up front"],
            2: ["was under way"],
            3: ["Despite their"],
            4: ["called for early"],
            5: ["reflect poor implementation"]
          },
          why: {
            1: ["Up front — de antemão.", "Up front."],
            2: ["Under way — em andamento.", "Under way."],
            3: ["Despite + possessivo + substantivo.", "Despite + possessive + noun."],
            4: ["Call for — pedir, exigir.", "Call for."],
            5: ["Reflect — refletir, ser resultado de.", "Reflect — result from."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Agile at twenty-five: a revolution routinized</h2>
<p>The Manifesto for Agile Software Development is a curiously modest document to have reorganized so much of corporate life. Drafted in February 2001 by seventeen practitioners gathered at the Snowbird ski resort in Utah, it consists of four value statements and twelve principles, fits comfortably on a single page and avoids prescribing any particular method. Its authors, who represented competing approaches such as Scrum and Extreme Programming, were reacting against a dominant paradigm in which software projects were treated like civil-engineering works: fully specified in advance, executed in sequential phases and controlled through contracts and documentation. That paradigm had produced a long record of late, over-budget systems that no longer matched their users' needs by the time they were delivered.</p>
<p>The manifesto's rhetorical structure is easily misread. Each value statement contrasts two goods — individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan — and the authors explicitly concede that the latter terms retain value. The document is thus less a rejection of planning and process than an argument about priorities under uncertainty. Where requirements are volatile and knowledge is gained only by building, short feedback loops, incremental delivery and empowered teams reduce the cost of being wrong. The principles reinforce this with commitments to sustainable pace, technical excellence and regular reflection, aspects that tend to receive less attention than ceremonies.</p>
<p>Two and a half decades on, agile has achieved a kind of victory that its originators view with ambivalence. Scrum and its derivatives are pervasive; job titles, certifications and scaled frameworks for coordinating dozens of teams have proliferated; and the vocabulary of sprints, backlogs and stand-ups is now heard in marketing departments, HR teams and government ministries. Yet routinization has blunted the original intent. In many organizations, agile ceremonies are layered on top of unchanged hierarchies, annual budgets and fixed-scope commitments, producing what critics call agile theater: teams that iterate on tasks whose scope and deadlines were set elsewhere. Several of the manifesto's own signatories have publicly lamented the industry of consultants and certifications that grew up around a set of ideas intended to reduce bureaucracy.</p>
<p>The more useful question for project managers and analysts is therefore not whether an organization "is agile", but whether the conditions the manifesto presupposed are present: genuine uncertainty about what should be built, direct access to users, authority for teams to change course, and leadership willing to judge progress by working results rather than adherence to plan. Where those conditions hold, agile practices can be transformative. Where they do not, adopting the rituals without the substance may simply add a new layer of process — the very outcome the authors set out to avoid.</p>`,
      vocab: [["to routinize", "rotinizar"], ["to draft", "redigir"], ["to prescribe", "prescrever"], ["paradigm", "paradigma"], ["rhetorical structure", "estrutura retórica"], ["to concede", "admitir, conceder"], ["volatile", "volátil, instável"], ["feedback loop", "ciclo de retorno"], ["empowered team", "equipe com autonomia"], ["ceremony", "cerimônia (rito ágil)"], ["ambivalence", "ambivalência"], ["pervasive", "onipresente"], ["to proliferate", "proliferar"], ["to blunt", "enfraquecer, embotar"], ["to layer", "sobrepor"], ["fixed-scope", "de escopo fixo"], ["to lament", "lamentar"], ["to presuppose", "pressupor"], ["adherence", "adesão, cumprimento"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a sua organização (ou uma que você conhece) tem as condições que o Manifesto Ágil pressupõe? Se não tem, faz sentido adotar métodos ágeis assim mesmo?</p><p>Use os critérios do último parágrafo, considere ao menos um contra-argumento e conclua com uma recomendação clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: does your organization (or one you know) have the conditions the Agile Manifesto presupposes? If not, does it still make sense to adopt agile methods?</p><p>Use the criteria in the last paragraph, address at least one counterargument and end with a clear recommendation. Use a formal register.</p>` },
      about: "on whether an organization has the conditions that the Agile Manifesto presupposes and whether it should adopt agile methods",
      ex: [
        [
          ["The author calls the manifesto \"curiously modest\" because ___.", ["it is short and prescribes no method, yet had huge influence", "its authors were unknown", "it was rejected at first"], "Curto e sem método, mas muito influente.", "Short and method-free, yet hugely influential."],
          ["The paradigm the authors reacted against treated software projects like ___.", ["civil-engineering works", "artistic projects", "scientific experiments"], "Obras de engenharia civil.", "Civil-engineering works."],
          ["According to the text, the manifesto is mainly ___.", ["an argument about priorities under uncertainty", "a rejection of all planning", "a technical standard"], "Um argumento sobre prioridades sob incerteza.", "An argument about priorities under uncertainty."],
          ["The author suggests that sustainable pace and technical excellence ___.", ["receive less attention than ceremonies", "are the most famous parts", "were added later"], "Recebem menos atenção que as cerimônias.", "They get less attention than ceremonies."],
          ["\"Agile theater\" occurs when ___.", ["teams iterate on work whose scope was decided elsewhere", "teams have full authority", "there are no meetings"], "Iterar sobre escopo decidido em outro lugar.", "Iterating on scope decided elsewhere."],
          ["The author's final advice is to ask whether ___.", ["the conditions agile presupposes are present", "the company has enough certifications", "Scrum is used correctly"], "Se as condições pressupostas existem.", "Whether the presupposed conditions exist."]
        ],
        { lines: [
            "It is a curiously modest document [[1]] have reorganized so much of corporate life.",
            "It fits comfortably [[2]] a single page.",
            "The authors were reacting [[3]] a dominant paradigm.",
            "The authors explicitly concede that the latter terms [[4]] value.",
            "The document is less a rejection of planning [[5]] an argument about priorities.",
            "Knowledge is gained only [[6]] building.",
            "Ceremonies are layered on [[7]] of unchanged hierarchies.",
            "Adopting the rituals may add a new layer of process — the very outcome the authors set [[8]] to avoid."
          ],
          answers: { 1: "to", 2: "on", 3: "against", 4: "retain", 5: "than", 6: "by", 7: "top", 8: "out" },
          why: {
            1: ["To have + particípio — por ter.", "To have + participle."],
            2: ["Fit on a page — caber numa página.", "Fit on a page."],
            3: ["React against — reagir contra.", "React against."],
            4: ["Retain value — manter valor.", "Retain value."],
            5: ["Less X than Y.", "Less X than Y."],
            6: ["By + -ing — fazendo.", "By + -ing."],
            7: ["On top of — por cima de.", "On top of."],
            8: ["Set out to — propor-se a.", "Set out to."]
          } },
        { lines: [
            "The manifesto avoids [[1]] any method.",
            "Requirements are often [[2]].",
            "Agile practices are now [[3]].",
            "Certifications have [[4]].",
            "Routinization has [[5]] the original intent.",
            "Progress should be judged by results, not [[6]] to plan."
          ],
          hint: { 1: "PRESCRIPTION", 2: "VOLATILITY", 3: "PERVADE", 4: "PROLIFERATION", 5: "BLUNT", 6: "ADHERE" },
          answers: { 1: "prescribing", 2: "volatile", 3: "pervasive", 4: "proliferated", 5: "blunted", 6: "adherence" },
          why: {
            1: ["Avoid + -ing — prescribing.", "Avoid + -ing — prescribing."],
            2: ["Adjetivo de volatility — volatile.", "Adjective from volatility — volatile."],
            3: ["Adjetivo de pervade — pervasive.", "Adjective from pervade — pervasive."],
            4: ["Verbo de proliferation, particípio — proliferated.", "Verb from proliferation, participle — proliferated."],
            5: ["Particípio de blunt — blunted.", "Past participle of blunt — blunted."],
            6: ["Substantivo de adhere — adherence.", "Noun from adhere — adherence."]
          } },
        { lines: [
            ["The manifesto does not recommend any particular method.", "AVOIDS", "The manifesto [[1]] method."],
            ["The authors admit that the latter terms still have value.", "CONCEDE", "The authors [[2]] terms retain value."],
            ["Routinization has weakened what the authors originally intended.", "BLUNTED", "Routinization [[3]] intent."],
            ["Several signatories have publicly regretted the consulting industry.", "LAMENTED", "Several signatories [[4]] the consulting industry."],
            ["Adopting rituals may produce exactly what the authors wanted to avoid.", "VERY", "Adopting rituals may produce [[5]] the authors wanted to avoid."]
          ],
          answers: {
            1: ["avoids prescribing any particular", "avoids prescribing any"],
            2: ["concede that the latter"],
            3: ["has blunted the original"],
            4: ["have publicly lamented"],
            5: ["the very outcome", "the very thing", "the very result"]
          },
          why: {
            1: ["Avoid + -ing.", "Avoid + -ing."],
            2: ["Concede that — admitir que.", "Concede that."],
            3: ["Has blunted the original — enfraqueceu a original.", "Has blunted the original."],
            4: ["Have publicly lamented.", "Have publicly lamented."],
            5: ["The very + substantivo — justamente o.", "The very + noun."]
          } }
      ]
    }
  }
};
