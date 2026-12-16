export default {
  set: "new-coke", area: "marketing", icon: "🥤", order: 341, year: 1985,
  title: "The 79 Days of New Coke",
  sub: { pt: "A troca de fórmula da Coca-Cola em 1985 e o valor da marca", en: "Coca-Cola's 1985 formula change and brand equity" },
  sum: { pt: "Em abril de 1985, a Coca-Cola trocou sua fórmula pela primeira vez em 99 anos, apoiada em testes de sabor com quase 200 mil consumidores. A reação do público foi tão forte que a fórmula original voltou 79 dias depois. O texto mostra o que as pesquisas mediram — e o que deixaram de medir.", en: "In April 1985, Coca-Cola changed its formula for the first time in 99 years, backed by taste tests with nearly 200,000 consumers. The public reaction was so strong that the original formula returned 79 days later. The text shows what the research measured — and what it missed." },
  tags: ["marketing", "brand", "marca", "New Coke", "Coca-Cola", "market research", "pesquisa de mercado", "taste test", "brand equity", "consumer behavior", "comportamento do consumidor"],
  pro: "marketing professional",
  about: "about the New Coke case and brand equity",
  vocabCheck: "Check my marketing vocabulary: tell me if any term would sound wrong or unusual to an English-speaking marketer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a marketing publication would phrase them.",
  sources: [
    ["New Coke: The Most Memorable Marketing Blunder Ever? (The Coca-Cola Company)", "https://www.coca-colacompany.com/about-us/history/new-coke-the-most-memorable-marketing-blunder-ever"],
    ["New Coke debuts, one of the biggest product flops in history (HISTORY)", "https://www.history.com/this-day-in-history/april-23/new-coke-debuts-one-of-the-biggest-product-flops-in-history"],
    ["Why Coca-Cola's 'New Coke' Flopped (HISTORY)", "https://www.history.com/news/why-coca-cola-new-coke-flopped"],
  ],
  levels: {
    A2: {
      text: `
<h2>A new taste nobody asked for</h2>
<p>In the early 1980s, Coca-Cola had a problem. Pepsi was growing, and in blind taste tests many people said they preferred the sweeter taste of Pepsi. Coca-Cola's share of the market was going down, slowly, year after year.</p>
<p>So the company did something very brave. It created a new, sweeter formula. Before the launch, nearly 200,000 people tried it in taste tests, and most of them liked it more than the old Coke and more than Pepsi. On April 23, 1985, Coca-Cola announced the change. It was the first new formula in 99 years, and the company stopped making the old one.</p>
<p>The reaction was terrible. People were angry. The company received up to 8,000 phone calls a day and about 40,000 letters. Some customers bought and stored boxes of the old Coke. For many Americans, Coca-Cola was not just a drink — it was part of their memories.</p>
<p>On July 11, 1985, only 79 days later, the old formula came back with a new name: "Coca-Cola Classic". Sales went up again. The lesson for marketers: a brand is more than a product. Taste tests can measure taste, but not feelings.</p>`,
      vocab: [["taste", "sabor; provar"], ["blind taste test", "teste cego de sabor"], ["to prefer", "preferir"], ["sweet", "doce"], ["market share", "participação de mercado"], ["brave", "corajoso, ousado"], ["formula", "fórmula"], ["launch", "lançamento"], ["to announce", "anunciar"], ["reaction", "reação"], ["angry", "irritado, bravo"], ["to store", "guardar, estocar"], ["memories", "lembranças"], ["sales", "vendas"], ["feelings", "sentimentos"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que a Coca-Cola mudou em 1985? Por que as pessoas ficaram bravas? Existe um produto ou marca que você não quer que mude? Por quê?</p><p>Use o passado simples para contar a história.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what did Coca-Cola change in 1985? Why were people angry? Is there a product or brand you don't want to change? Why?</p><p>Use the past simple to tell the story.</p>` },
      ex: [
        [
          ["In blind taste tests, many people preferred ___.", ["the sweeter taste of Pepsi", "the old Coke", "water"], "Preferiam o sabor mais doce da Pepsi.", "They preferred Pepsi's sweeter taste."],
          ["Before the launch, about ___ people tried the new formula.", ["200,000", "2,000", "20"], "Quase 200 mil pessoas.", "Nearly 200,000 people."],
          ["The new formula was the first change in ___ years.", ["99", "79", "9"], "99 anos.", "99 years."],
          ["The company received up to ___ phone calls a day.", ["8,000", "800", "80,000"], "Até 8 mil ligações por dia.", "Up to 8,000 calls a day."],
          ["The old formula came back with the name ___.", ["Coca-Cola Classic", "New Coke", "Coke Original"], "Coca-Cola Classic.", "Coca-Cola Classic."]
        ],
        [
          ["When a company starts selling a new product, it is a ___.", ["launch", "reaction", "memory"], "Launch — lançamento.", "Launch."],
          ["Sugar makes a drink ___.", ["sweet", "brave", "angry"], "Sweet — doce.", "Sweet."],
          ["The money a company gets from selling products comes from ___.", ["sales", "feelings", "tests"], "Sales — vendas.", "Sales."],
          ["To keep things for later is to ___ them.", ["store", "announce", "prefer"], "Store — guardar.", "Store."],
          ["To like one thing more than another is to ___ it.", ["prefer", "taste", "launch"], "Prefer — preferir.", "Prefer."]
        ],
        { lines: [
            "In 1985, Coca-Cola created a new, [[1]] formula.",
            "In [[2]] tests, most people liked it.",
            "But customers were [[3]], and the company received thousands of calls and [[4]].",
            "After 79 days, the old formula came [[5]]. A brand is connected to people's [[6]]."
          ],
          bank: ["sweeter", "taste", "angry", "letters", "back", "feelings", "cheaper", "happy", "down"],
          answers: { 1: "sweeter", 2: "taste", 3: "angry", 4: "letters", 5: "back", 6: "feelings" },
          why: {
            1: ["Sweeter — mais doce.", "Sweeter."],
            2: ["Taste tests — testes de sabor.", "Taste tests."],
            3: ["Angry — bravos.", "Angry."],
            4: ["Calls and letters — ligações e cartas.", "Calls and letters."],
            5: ["Come back — voltar.", "Come back."],
            6: ["Feelings — sentimentos.", "Feelings."]
          } },
        { id: "past-simple", title: "Telling the Story: Past Simple",
          ipt: "Escolha a forma correta do passado simples. Atenção aos verbos irregulares e às negativas com didn't.",
          ien: "Choose the correct past simple form. Watch out for irregular verbs and negatives with didn't.",
          lines: [
            "In 1985, Coca-Cola [[1]] a new formula.",
            "Many customers [[2]] boxes of the old Coke.",
            "People [[3]] like the change.",
            "The old formula [[4]] back after 79 days.",
            "The company [[5]] thousands of letters."
          ],
          opts: { 1: ["created", "create", "creates"], 2: ["bought", "buyed", "buy"], 3: ["didn't", "don't", "weren't"], 4: ["came", "comed", "come"], 5: ["received", "receive", "receving"] },
          answers: { 1: "created", 2: "bought", 3: "didn't", 4: "came", 5: "received" },
          why: {
            1: ["Regular: create → created.", "Regular: create → created."],
            2: ["Irregular: buy → bought.", "Irregular: buy → bought."],
            3: ["Negativa no passado: didn't + verbo.", "Past negative: didn't + verb."],
            4: ["Irregular: come → came.", "Irregular: come → came."],
            5: ["Regular: receive → received.", "Regular: receive → received."]
          } }
      ]
    },
    B1: {
      text: `
<h2>New Coke: when research gets it wrong</h2>
<p>By the early 1980s, Coca-Cola was still the world's best-selling soft drink, but its lead over Pepsi in the United States had been shrinking for about fifteen years. Pepsi's famous "Pepsi Challenge" campaign showed ordinary people choosing Pepsi in blind taste tests, and the results worried Coca-Cola's executives.</p>
<p>The company responded with a secret project to develop a new, sweeter formula. Before making a decision, it tested the new drink with nearly 200,000 consumers. The results were clear: most people preferred the new taste, both to the original Coke and to Pepsi. On April 23, 1985, CEO Roberto Goizueta announced the change at a press conference in New York. It was the first time the formula had been changed in 99 years, and production of the original drink stopped soon afterwards.</p>
<p>What followed has often been called one of the biggest marketing mistakes in history. Consumers were furious. The company's hotline received up to 8,000 calls a day, and around 40,000 letters arrived, many of them full of anger. Some people stockpiled the old Coke, and protest groups appeared in several cities. Goizueta even received a letter addressed to "Chief Dodo, The Coca-Cola Company".</p>
<p>On July 11, 1985 — 79 days after the launch — the company brought back the original formula as "Coca-Cola Classic". The news led national TV broadcasts, and sales recovered quickly. The research had measured what people thought of the taste, but it had not measured their emotional attachment to the brand. Marketers call this value "brand equity", and New Coke showed how powerful it can be.</p>`,
      vocab: [["soft drink", "refrigerante"], ["lead", "liderança, vantagem"], ["to shrink", "encolher, diminuir"], ["campaign", "campanha"], ["executive", "executivo"], ["consumer", "consumidor"], ["press conference", "entrevista coletiva"], ["production", "produção"], ["furious", "furioso"], ["hotline", "central de atendimento"], ["to stockpile", "estocar em grande quantidade"], ["protest group", "grupo de protesto"], ["broadcast", "transmissão, telejornal"], ["to recover", "recuperar-se"], ["emotional attachment", "apego emocional"], ["brand equity", "valor da marca"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que a pesquisa da Coca-Cola não previu a reação do público. Depois dê um exemplo de outra marca (brasileira ou estrangeira) com a qual as pessoas têm forte apego emocional.</p><p>Dica: use conectores como <i>because, however, so, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Coca-Cola's research did not predict the public reaction. Then give an example of another brand (Brazilian or foreign) to which people have a strong emotional attachment.</p><p>Tip: use linking words such as <i>because, however, so, as a result</i>.</p>` },
      ex: [
        [
          ["Coca-Cola's lead over Pepsi in the US had been shrinking for about ___.", ["fifteen years", "fifteen months", "fifty years"], "Cerca de quinze anos.", "About fifteen years."],
          ["The \"Pepsi Challenge\" showed people choosing Pepsi in ___.", ["blind taste tests", "supermarkets", "TV debates"], "Testes cegos de sabor.", "Blind taste tests."],
          ["The new formula was announced at ___.", ["a press conference in New York", "a sports event", "a shareholders' dinner"], "Coletiva de imprensa em Nova York.", "A press conference in New York."],
          ["The original formula returned as ___.", ["Coca-Cola Classic", "Coke II", "Pepsi Classic"], "Coca-Cola Classic.", "Coca-Cola Classic."],
          ["According to the text, the research did not measure ___.", ["emotional attachment to the brand", "the taste of the drink", "the price of Pepsi"], "O apego emocional à marca.", "Emotional attachment to the brand."]
        ],
        { title: "Marketing Vocabulary in Context",
          lines: [
            "Coca-Cola was the world's best-selling soft [[1]].",
            "Pepsi's advertising [[2]] worried Coca-Cola's executives.",
            "The new drink was tested with nearly 200,000 [[3]].",
            "The CEO announced the change at a press [[4]].",
            "After the old formula came back, sales [[5]] quickly.",
            "The emotional value of a brand is called brand [[6]]."
          ],
          bank: ["drink", "campaign", "consumers", "conference", "recovered", "equity", "food", "employees", "dropped"],
          answers: { 1: "drink", 2: "campaign", 3: "consumers", 4: "conference", 5: "recovered", 6: "equity" },
          why: {
            1: ["Soft drink — refrigerante.", "Soft drink."],
            2: ["Advertising campaign — campanha publicitária.", "Advertising campaign."],
            3: ["Consumers — consumidores.", "Consumers."],
            4: ["Press conference — coletiva.", "Press conference."],
            5: ["Sales recovered — as vendas se recuperaram.", "Sales recovered."],
            6: ["Brand equity — valor da marca.", "Brand equity."]
          } },
        { lines: [
            "Coca-Cola enjoyed enormous [[1]] around the world.",
            "The results were [[2]] for Coca-Cola's executives.",
            "Most people showed a [[3]] for the new taste.",
            "The decision was announced [[4]].",
            "Many letters were full of [[5]].",
            "People felt a strong [[6]] to the brand."
          ],
          hint: { 1: "POPULAR", 2: "WORRY", 3: "PREFER", 4: "PUBLIC", 5: "ANGRY", 6: "ATTACH" },
          answers: { 1: "popularity", 2: "worrying", 3: "preference", 4: "publicly", 5: "anger", 6: "attachment" },
          why: {
            1: ["Substantivo de popular — popularity.", "Noun from popular — popularity."],
            2: ["Adjetivo -ing: worrying (preocupante).", "-ing adjective: worrying."],
            3: ["Substantivo de prefer — preference.", "Noun from prefer — preference."],
            4: ["Advérbio de public — publicly.", "Adverb from public — publicly."],
            5: ["Substantivo de angry — anger.", "Noun from angry — anger."],
            6: ["Substantivo de attach — attachment.", "Noun from attach — attachment."]
          } },
        [
          ["Coca-Cola's executives probably thought the new formula was safe because ___.", ["the taste tests were very positive", "Pepsi had agreed", "it was cheaper"], "Os testes foram muito positivos.", "The taste tests were very positive."],
          ["People stockpiled the old Coke because they were afraid ___.", ["it would disappear forever", "the price would fall", "it was dangerous"], "Temiam que sumisse para sempre.", "They feared it would disappear forever."],
          ["The fact that the news led national TV broadcasts shows that ___.", ["the issue was very important to the public", "TV was paid by Coca-Cola", "nobody cared"], "O tema era importante para o público.", "The issue mattered to the public."],
          ["The main lesson of the text is that ___.", ["research must consider emotions, not just taste", "taste tests are useless", "companies should never change"], "A pesquisa precisa considerar emoções.", "Research must consider emotions."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Seventy-nine days that redefined brand loyalty</h2>
<p>The story of New Coke is usually told as a cautionary tale about arrogance, but the decision behind it was neither impulsive nor careless. By 1985, Coca-Cola's share lead over Pepsi in its home market had been eroding for fifteen consecutive years, and Pepsi's widely advertised "Challenge" — in which consumers picked the rival cola in blind tastings — had turned a matter of taste into a public embarrassment. Internal research suggested that sweetness was the deciding factor, so a secret team set about developing a sweeter formula.</p>
<p>By the standards of the time, the testing was exhaustive. Nearly 200,000 consumers sampled the new drink, and a majority preferred it to both the original and Pepsi. On April 23, 1985, chairman Roberto Goizueta unveiled the reformulated Coca-Cola, the first change to the recipe in 99 years. Crucially, the company chose to replace the original rather than sell the two side by side, reasoning that a second cola would split its own market share.</p>
<p>The backlash was swift and intense. Calls to the company's consumer line reportedly reached 8,000 a day; tens of thousands of letters poured in; shoppers hoarded the old product; and the controversy became a staple of comedians and news anchors alike. What the taste tests had failed to capture was that consumers were not simply buying a flavor. They were buying continuity, memory and a sense of identity — associations built over a century of advertising and everyday ritual. Taking the original away was experienced not as a product upgrade but as a loss.</p>
<p>On July 11, 1985, after 79 days, the original formula returned as Coca-Cola Classic, and its sales soon surpassed their pre-crisis levels. Cynics suggested the whole affair had been a calculated stunt, a claim the company has always denied. For marketing students, the episode remains the textbook illustration of brand equity: the value a brand holds in consumers' minds, which can exceed — and occasionally contradict — what they say about the product itself.</p>`,
      vocab: [["cautionary tale", "história que serve de alerta"], ["to erode", "corroer, desgastar"], ["consecutive", "consecutivo"], ["blind tasting", "degustação às cegas"], ["embarrassment", "constrangimento"], ["deciding factor", "fator decisivo"], ["exhaustive", "exaustivo, minucioso"], ["to sample", "experimentar, provar"], ["to unveil", "revelar, apresentar"], ["side by side", "lado a lado"], ["to split", "dividir"], ["backlash", "reação negativa"], ["to hoard", "acumular, estocar"], ["staple", "item obrigatório, presença constante"], ["continuity", "continuidade"], ["upgrade", "melhoria"], ["to surpass", "superar"], ["stunt", "jogada publicitária"], ["textbook illustration", "exemplo clássico"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique por que a decisão da Coca-Cola parecia racional em 1985 e o que as pesquisas deixaram de captar.</li><li>Imagine que você é consultor de uma marca querida que quer mudar um produto clássico. Que conselho você daria? Justifique com o caso New Coke.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain why Coca-Cola's decision seemed rational in 1985 and what the research failed to capture.</li><li>Imagine you are advising a beloved brand that wants to change a classic product. What advice would you give? Support it with the New Coke case.</li></ol>` },
      ex: [
        [
          ["The author argues that the decision behind New Coke was ___.", ["neither impulsive nor careless", "purely arrogant", "made in a hurry"], "Nem impulsiva nem descuidada.", "Neither impulsive nor careless."],
          ["The company replaced the original instead of selling both because ___.", ["it feared splitting its own market share", "the old formula was illegal", "stores had no space"], "Temia dividir a própria participação.", "It feared splitting its own share."],
          ["According to the text, consumers were buying ___.", ["continuity, memory and identity, not just a flavor", "only the lowest price", "a health product"], "Continuidade, memória e identidade.", "Continuity, memory and identity."],
          ["After the return of Coca-Cola Classic, its sales ___.", ["surpassed their pre-crisis levels", "never recovered", "stayed below Pepsi's"], "Superaram o nível pré-crise.", "They surpassed pre-crisis levels."],
          ["Regarding the idea that it was all a stunt, the company has ___.", ["always denied it", "admitted it", "never commented"], "Sempre negou.", "Always denied it."]
        ],
        { lines: [
            "Coca-Cola's share lead had been eroding [[1]] fifteen consecutive years.",
            "A secret team set [[2]] developing a sweeter formula.",
            "A majority preferred it [[3]] both the original and Pepsi.",
            "The company chose to replace the original [[4]] than sell the two side by side.",
            "The controversy became a staple of comedians and news anchors [[5]].",
            "Taking the original away was experienced not [[6]] an upgrade but as a loss.",
            "Its sales soon surpassed [[7]] pre-crisis levels.",
            "Brand value can exceed what consumers say about the product [[8]]."
          ],
          answers: { 1: "for", 2: "about", 3: "to", 4: "rather", 5: "alike", 6: "as", 7: "their", 8: "itself" },
          why: {
            1: ["For + período de tempo.", "For + period of time."],
            2: ["Set about + -ing — começar a fazer.", "Set about + -ing."],
            3: ["Prefer A to B.", "Prefer A to B."],
            4: ["Rather than — em vez de.", "Rather than."],
            5: ["A and B alike — tanto A quanto B.", "A and B alike."],
            6: ["Not as X but as Y.", "Not as X but as Y."],
            7: ["Possessivo: their (as vendas dela).", "Possessive: their."],
            8: ["Pronome enfático: the product itself.", "Emphatic pronoun: the product itself."]
          } },
        { lines: [
            "Pepsi's campaign caused public [[1]] for Coca-Cola.",
            "By the standards of the time, the testing was [[2]].",
            "The chairman presented the [[3]] Coca-Cola.",
            "The [[4]] became a staple of comedians.",
            "Consumers valued [[5]] and memory.",
            "Cynics called it a [[6]] stunt."
          ],
          hint: { 1: "EMBARRASS", 2: "EXHAUST", 3: "FORMULA", 4: "CONTROVERSIAL", 5: "CONTINUE", 6: "CALCULATE" },
          answers: { 1: "embarrassment", 2: "exhaustive", 3: "reformulated", 4: "controversy", 5: "continuity", 6: "calculated" },
          why: {
            1: ["Substantivo de embarrass — embarrassment.", "Noun from embarrass — embarrassment."],
            2: ["Adjetivo de exhaust — exhaustive.", "Adjective from exhaust — exhaustive."],
            3: ["Re- + formulate + -ed — reformulated.", "Re- + formulate + -ed — reformulated."],
            4: ["Substantivo de controversial — controversy.", "Noun from controversial — controversy."],
            5: ["Substantivo de continue — continuity.", "Noun from continue — continuity."],
            6: ["Particípio como adjetivo — calculated.", "Participle as adjective — calculated."]
          } },
        { lines: [
            ["A secret team started developing a sweeter formula.", "SET", "A secret team [[1]] a sweeter formula."],
            ["Most people liked the new drink more than Pepsi.", "PREFERRED", "Most people [[2]] Pepsi."],
            ["The company replaced the original instead of selling both.", "RATHER", "The company replaced the original [[3]] both."],
            ["Its sales soon became higher than their pre-crisis levels.", "SURPASSED", "Its sales soon [[4]] levels."],
            ["The company has always said that it was not a stunt.", "DENIED", "The company has always [[5]] a stunt."]
          ],
          answers: {
            1: ["set about developing"],
            2: ["preferred the new drink to"],
            3: ["rather than selling"],
            4: ["surpassed their pre-crisis"],
            5: ["denied that it was", "denied it was"]
          },
          why: {
            1: ["Set about + -ing.", "Set about + -ing."],
            2: ["Prefer A to B.", "Prefer A to B."],
            3: ["Rather than + -ing.", "Rather than + -ing."],
            4: ["Surpass — superar.", "Surpass."],
            5: ["Deny (that) — negar que.", "Deny (that)."]
          } }
      ]
    },
    C1: {
      text: `
<h2>What the taste tests could not taste</h2>
<p>Few corporate decisions have been dissected as thoroughly as Coca-Cola's reformulation of its flagship product in 1985, and few have been so persistently misremembered. The popular version casts New Coke as a fit of executive hubris. The record suggests something more instructive: a disciplined, data-driven decision that failed precisely because the data were answering a narrower question than the one that mattered.</p>
<p>The strategic context was genuinely alarming for the company. Its share lead over Pepsi in the United States had been slipping for fifteen consecutive years, and Pepsi's "Challenge" campaign had converted blind taste tests into a recurring public humiliation. Management concluded, not unreasonably, that the product itself had become a liability: in sip tests, a sweeter cola won. A secret programme produced a new formula, which was then tested on nearly 200,000 consumers, a sample of extraordinary size by contemporary standards. The new drink beat both the original and Pepsi. On April 23, 1985, Roberto Goizueta announced the first change to the recipe in 99 years, and the original was withdrawn rather than sold alongside its successor.</p>
<p>The reaction exposed the limits of the method. Sip tests isolate a sensory variable under artificial conditions; they do not ask what it would mean to lose the old product. Within weeks the company's consumer line was reportedly taking up to 8,000 calls a day, some 40,000 letters had arrived, and the controversy had become a national preoccupation. Many complainants conceded that they could barely tell the difference. That was, in a sense, the point. What they objected to was the unilateral alteration of something they regarded as partly their own — a fixture of childhood, regional identity and shared ritual that the company had spent a century cultivating. The researchers had measured preference; the market was expressing ownership.</p>
<p>The company's retreat was as swift as its launch had been bold. On July 11, 79 days later, the original returned as Coca-Cola Classic, and its subsequent recovery outstripped anything the reformulation had been designed to achieve. Speculation that the episode was a deliberate ploy has never been substantiated, and the company has consistently rejected it. The enduring lesson is methodological rather than moral. Consumer research is only as good as the question it poses, and brand equity — the accumulated meaning a brand carries in people's lives — rarely surfaces in a taste test. It tends to reveal itself, as it did in 1985, only when it is threatened.</p>`,
      vocab: [["to dissect", "dissecar, analisar em detalhe"], ["flagship product", "produto carro-chefe"], ["to misremember", "lembrar errado"], ["hubris", "arrogância, soberba"], ["instructive", "instrutivo, esclarecedor"], ["data-driven", "orientado por dados"], ["liability", "ponto fraco, passivo"], ["sip test", "teste de um gole"], ["sample", "amostra"], ["to withdraw", "retirar"], ["sensory variable", "variável sensorial"], ["preoccupation", "preocupação, obsessão"], ["complainant", "reclamante"], ["unilateral", "unilateral"], ["fixture", "presença fixa, elemento permanente"], ["to cultivate", "cultivar"], ["retreat", "recuo"], ["to outstrip", "superar, ultrapassar"], ["ploy", "manobra, artimanha"], ["to substantiate", "comprovar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: \"Uma pesquisa de consumidor é tão boa quanto a pergunta que faz.\" Você concorda? Use o caso New Coke e pelo menos um outro exemplo (real ou hipotético) do seu setor.</p><p>Considere ao menos um contra-argumento e conclua com uma recomendação para equipes de marketing. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: "Consumer research is only as good as the question it poses." Do you agree? Use the New Coke case and at least one other example (real or hypothetical) from your field.</p><p>Address at least one counterargument and end with a recommendation for marketing teams. Use a formal register.</p>` },
      about: "on whether consumer research is only as good as the question it poses",
      ex: [
        [
          ["The author believes the popular version of the story ___.", ["misrepresents a disciplined decision as hubris", "is completely accurate", "exaggerates the data"], "Retrata como arrogância uma decisão disciplinada.", "It portrays a disciplined decision as hubris."],
          ["Management saw the product itself as ___.", ["a liability", "an advantage", "irrelevant"], "Um ponto fraco.", "A liability."],
          ["The main limitation of sip tests, according to the author, is that they ___.", ["do not ask what losing the old product would mean", "used too few people", "were paid by Pepsi"], "Não perguntam o que significaria perder o produto.", "They don't ask what losing it would mean."],
          ["When complainants admitted they could barely taste a difference, it showed that ___.", ["their objection was about ownership, not taste", "the new drink was identical", "the tests were wrong"], "A objeção era sobre posse, não sabor.", "Their objection was about ownership."],
          ["The author describes the lesson as ___.", ["methodological rather than moral", "moral rather than methodological", "purely financial"], "Metodológica, não moral.", "Methodological, not moral."],
          ["According to the final sentence, brand equity tends to become visible ___.", ["only when it is threatened", "in every taste test", "in annual reports"], "Só quando é ameaçado.", "Only when threatened."]
        ],
        { lines: [
            "Few corporate decisions have been dissected [[1]] thoroughly as this one.",
            "The data were answering a narrower question [[2]] the one that mattered.",
            "Management concluded, not [[3]], that the product had become a liability.",
            "The original was withdrawn rather than sold [[4]] its successor.",
            "Many complainants conceded that they could [[5]] tell the difference.",
            "That was, in a [[6]], the point.",
            "Its recovery outstripped anything the reformulation had been designed [[7]] achieve.",
            "Consumer research is only as good [[8]] the question it poses."
          ],
          answers: { 1: "as", 2: "than", 3: "unreasonably", 4: ["alongside", "beside"], 5: ["barely", "hardly", "scarcely"], 6: "sense", 7: "to", 8: "as" },
          why: {
            1: ["As thoroughly as — tão minuciosamente quanto.", "As thoroughly as."],
            2: ["Narrower than.", "Narrower than."],
            3: ["Not unreasonably — com alguma razão.", "Not unreasonably."],
            4: ["Alongside — ao lado de.", "Alongside."],
            5: ["Barely/hardly — mal.", "Barely/hardly."],
            6: ["In a sense — de certa forma.", "In a sense."],
            7: ["Designed to + verbo.", "Designed to + verb."],
            8: ["Only as good as.", "Only as good as."]
          } },
        { lines: [
            "The decision has been [[1]] misremembered.",
            "The record suggests something more [[2]].",
            "The sample was [[3]] large by contemporary standards.",
            "The controversy became a national [[4]].",
            "Customers objected to a [[5]] alteration.",
            "Claims of a deliberate ploy were never [[6]]."
          ],
          hint: { 1: "PERSIST", 2: "INSTRUCT", 3: "EXTRAORDINARY", 4: "OCCUPY", 5: "LATERAL", 6: "SUBSTANCE" },
          answers: { 1: "persistently", 2: "instructive", 3: "extraordinarily", 4: "preoccupation", 5: "unilateral", 6: "substantiated" },
          why: {
            1: ["Advérbio de persistent — persistently.", "Adverb from persistent — persistently."],
            2: ["Adjetivo de instruct — instructive.", "Adjective from instruct — instructive."],
            3: ["Advérbio — extraordinarily.", "Adverb — extraordinarily."],
            4: ["Pre- + occupation — preoccupation.", "Pre- + occupation — preoccupation."],
            5: ["Uni- + lateral — unilateral.", "Uni- + lateral — unilateral."],
            6: ["Verbo substantiate, particípio — substantiated.", "Verb substantiate, participle — substantiated."]
          } },
        { lines: [
            ["Management's conclusion was fairly reasonable.", "UNREASONABLY", "Management [[1]], that the product was a liability."],
            ["The original was taken off the market instead of being sold with its successor.", "WITHDRAWN", "The original [[2]] than sold with its successor."],
            ["Many complainants admitted they could hardly taste the difference.", "CONCEDED", "Many complainants [[3]] hardly taste the difference."],
            ["Nobody has ever proved that it was a deliberate ploy.", "SUBSTANTIATED", "The claim of a deliberate ploy [[4]]."],
            ["The value of research depends entirely on the question it asks.", "GOOD", "Research is [[5]] the question it asks."]
          ],
          answers: {
            1: ["concluded, not unreasonably", "concluded not unreasonably"],
            2: ["was withdrawn rather"],
            3: ["conceded that they could", "conceded they could"],
            4: ["has never been substantiated", "was never substantiated"],
            5: ["only as good as"]
          },
          why: {
            1: ["Litotes: not unreasonably.", "Litotes: not unreasonably."],
            2: ["Voz passiva + rather than.", "Passive + rather than."],
            3: ["Concede (that) — admitir que.", "Concede (that)."],
            4: ["Passiva no present perfect.", "Present perfect passive."],
            5: ["Only as good as.", "Only as good as."]
          } }
      ]
    }
  }
};
