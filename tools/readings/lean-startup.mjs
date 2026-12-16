export default {
  set: "lean-startup", area: "empreendedorismo", icon: "🧪", order: 291, year: 2008,
  title: "Test Before You Build",
  sub: { pt: "O produto mínimo viável e o vídeo que lançou o Dropbox", en: "The minimum viable product and the video that launched Dropbox" },
  sum: { pt: "Antes de terminar o produto, Drew Houston gravou um vídeo de três minutos mostrando como o Dropbox funcionaria. Em 2008, outro vídeo fez a lista de espera saltar de 5 mil para 75 mil pessoas em uma noite. O caso virou exemplo clássico do \"produto mínimo viável\" (MVP), ideia central do método Lean Startup. O texto explica o método, o caso Dropbox e as críticas à ideia.", en: "Before finishing his product, Drew Houston recorded a three-minute video showing how Dropbox would work. In 2008, another video made the waiting list jump from 5,000 to 75,000 people overnight. The case became a classic example of the \"minimum viable product\" (MVP), the core idea of the Lean Startup method. The text explains the method, the Dropbox case and the criticisms of the idea." },
  tags: ["entrepreneurship", "empreendedorismo", "startup", "lean startup", "MVP", "minimum viable product", "produto mínimo viável", "Dropbox", "validation", "validação", "customer feedback", "pivot"],
  pro: "entrepreneur",
  about: "about the minimum viable product and the Lean Startup method",
  vocabCheck: "Check my business vocabulary: tell me if any term would sound wrong or unusual to an English-speaking entrepreneur or investor, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a business publication would phrase them.",
  sources: [
    ["TechCrunch (Eric Ries) — How Dropbox started as a minimal viable product (2011)", "https://techcrunch.com/2011/10/19/dropbox-minimal-viable-product/"],
    ["TechCrunch — (Founder Stories) How Dropbox got its first 10 million users (2011)", "https://techcrunch.com/2011/11/01/founder-storie-how-dropbox-got-its-first-10-million-users/"],
    ["Hacker News — My YC app: Dropbox (2007)", "https://news.ycombinator.com/item?id=8863"],
    ["Stanford eCorner — Drew Houston on distribution and growing your user base (transcript)", "https://stvp.stanford.edu/wp-content/uploads/sites/3/2024/09/distribution-and-growing-your-user-base-transcript.pdf"],
  ],
  levels: {
    A2: {
      text: `
<h2>A video before a product</h2>
<p>Many new businesses fail because they make a product that nobody wants. The founders work for months or years, spend all their money, and then discover that customers are not interested.</p>
<p>In 2007, a young American programmer called Drew Houston had an idea for a service to keep files the same on all your computers. It was very difficult to build. Before he finished, he made a simple three-minute video that showed how the service would work, and he posted it on a website for programmers. The comments helped him a lot.</p>
<p>A year later, his company, Dropbox, made a second, funny video. It had about 5,000 people on its waiting list. After the video, the list grew to 75,000 people in one night. Now the founders knew that people really wanted their product.</p>
<p>The writer Eric Ries used this story in his book <i>The Lean Startup</i> (2011). His main idea is simple: build a small, basic version of your product, called a "minimum viable product", show it to real customers, learn from their reactions and then improve it. If the idea does not work, change direction quickly. Today, many entrepreneurs use this method.</p>`,
      vocab: [["to fail", "fracassar, falir"], ["founder", "fundador"], ["to discover", "descobrir"], ["programmer", "programador"], ["service", "serviço"], ["file", "arquivo"], ["to post", "publicar"], ["comment", "comentário"], ["waiting list", "lista de espera"], ["to grow", "crescer"], ["basic version", "versão básica"], ["minimum viable product", "produto mínimo viável"], ["reaction", "reação"], ["to change direction", "mudar de direção"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: por que muitas empresas novas fracassam? O que Drew Houston fez antes de terminar o produto? O que é um MVP?</p><p>Use o passado para a história e o imperativo (<i>build, show, learn</i>) para explicar o método.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: why do many new businesses fail? What did Drew Houston do before he finished the product? What is an MVP?</p><p>Use the past for the story and the imperative (<i>build, show, learn</i>) to explain the method.</p>` },
      ex: [
        [
          ["Many new businesses fail because ___.", ["they make a product nobody wants", "they have too many customers", "they are too small"], "Fazem um produto que ninguém quer.", "They make a product nobody wants."],
          ["Drew Houston's first video was about ___ minutes long.", ["three", "thirty", "ten"], "Três minutos.", "Three minutes."],
          ["After the second video, the waiting list grew to ___.", ["75,000 people", "5,000 people", "750 people"], "75 mil pessoas.", "75,000 people."],
          ["The Lean Startup was written by ___.", ["Eric Ries", "Drew Houston", "a programmer from Dropbox"], "Eric Ries.", "Eric Ries."],
          ["A minimum viable product is ___.", ["a small, basic version of a product", "the final product", "a big advertising campaign"], "Uma versão básica.", "A basic version."]
        ],
        [
          ["A person who starts a company is a ___.", ["founder", "customer", "programmer"], "Founder — fundador.", "Founder."],
          ["When a business does not succeed, it ___.", ["fails", "grows", "posts"], "Fail — fracassar.", "Fail."],
          ["A list of people who want something that is not available yet is a ___.", ["waiting list", "shopping list", "comment"], "Waiting list — lista de espera.", "Waiting list."],
          ["To put a video or text on the internet is to ___ it.", ["post", "fail", "discover"], "Post — publicar.", "Post."],
          ["What people feel or do after they see something is their ___.", ["reaction", "version", "service"], "Reaction — reação.", "Reaction."]
        ],
        { lines: [
            "Drew Houston made a [[1]] to show how Dropbox would work before he finished the product.",
            "After a second video, the [[2]] list grew from 5,000 to 75,000 people.",
            "Eric Ries says founders should build a basic [[3]], show it to [[4]], learn from their [[5]] and change [[6]] if necessary."
          ],
          bank: ["video", "waiting", "version", "customers", "reactions", "direction", "factory", "shopping", "money"],
          answers: { 1: "video", 2: "waiting", 3: "version", 4: "customers", 5: "reactions", 6: "direction" },
          why: {
            1: ["Ele fez um vídeo.", "He made a video."],
            2: ["Waiting list — lista de espera.", "Waiting list."],
            3: ["Basic version — versão básica.", "Basic version."],
            4: ["Mostrar a clientes reais.", "Show it to real customers."],
            5: ["Aprender com as reações.", "Learn from their reactions."],
            6: ["Change direction — mudar de direção.", "Change direction."]
          } },
        { id: "first-conditional", title: "If It Works... First Conditional",
          ipt: "Escolha a forma certa. No first conditional: If + presente, will + verbo.",
          ien: "Choose the correct form. In the first conditional: If + present, will + verb.",
          lines: [
            "If customers like the video, the founders [[1]] build the product.",
            "If the idea [[2]] work, they will change direction.",
            "You will save money if you [[3]] a small version first.",
            "If nobody [[4]] the product, the company will fail.",
            "If we show it to customers, we [[5]] learn a lot."
          ],
          opts: { 1: ["will", "would", "are"], 2: ["doesn't", "won't", "didn't"], 3: ["test", "will test", "tested"], 4: ["wants", "will want", "want"], 5: ["will", "would", "do"] },
          answers: { 1: "will", 2: "doesn't", 3: "test", 4: "wants", 5: "will" },
          why: {
            1: ["Consequência — will + verbo.", "Result — will + verb."],
            2: ["Na oração com if, presente — doesn't.", "In the if-clause, present — doesn't."],
            3: ["Na oração com if, presente — test.", "In the if-clause, present — test."],
            4: ["Nobody = singular — wants.", "Nobody is singular — wants."],
            5: ["Consequência — will.", "Result — will."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Dropbox and the minimum viable product</h2>
<p>A common mistake among new entrepreneurs is to spend months perfecting a product in secret, convinced that customers will love it. When the product finally launches, they often discover that the market does not want it. The Lean Startup method, popularized by Eric Ries in his 2011 book, tries to avoid this waste by testing ideas as early and as cheaply as possible.</p>
<p>The central tool is the minimum viable product, or MVP: the simplest version of a product that allows a team to learn something real about customers. The process is a cycle called "build–measure–learn". The team builds an MVP, measures how people react and learns whether its assumptions are correct. Then it decides whether to continue or to "pivot", that is, to change an important part of its strategy.</p>
<p>Dropbox is one of the most famous examples. In 2007, Drew Houston was developing a service to synchronize files across computers, a technically complex product that would take a long time to finish. In April 2007, he posted a short screencast on Hacker News, a website for programmers, showing a working prototype. The reaction gave him valuable feedback and helped the company join the startup accelerator Y Combinator.</p>
<p>In March 2008, before the public launch, Dropbox released a second video, full of jokes for its tech-savvy audience. The beta waiting list jumped from about 5,000 to 75,000 people overnight. The team had expected maybe 15,000. This was clear evidence of demand, obtained before the product was available to the public.</p>
<p>The MVP idea has critics. Some say it encourages companies to launch unfinished products of low quality, which can damage their reputation. Others note that an MVP must still be "viable": it has to offer real value, or the test will give false results.</p>`,
      vocab: [["to perfect", "aperfeiçoar"], ["to launch", "lançar"], ["waste", "desperdício"], ["assumption", "suposição, hipótese"], ["to pivot", "pivotar, mudar de estratégia"], ["to synchronize", "sincronizar"], ["screencast", "gravação de tela"], ["prototype", "protótipo"], ["feedback", "retorno, opinião"], ["startup accelerator", "aceleradora de startups"], ["tech-savvy", "entendido em tecnologia"], ["beta", "versão beta (de teste)"], ["evidence", "evidência, prova"], ["demand", "demanda"], ["reputation", "reputação"], ["viable", "viável"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o ciclo \"construir–medir–aprender\" e o exemplo do Dropbox. Termine com a sua opinião: como você testaria uma ideia de negócio sua (ou imaginária) gastando pouco dinheiro?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, the build–measure–learn cycle and the Dropbox example. End with your opinion: how would you test a business idea of yours (real or imaginary) while spending little money?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["The Lean Startup method tries to avoid ___.", ["wasting time on products nobody wants", "testing ideas", "talking to customers"], "Evitar desperdício com produtos indesejados.", "Avoid waste on unwanted products."],
          ["To \"pivot\" means ___.", ["to change an important part of the strategy", "to close the company", "to raise money"], "Mudar parte importante da estratégia.", "Change an important part of the strategy."],
          ["Houston's first video was posted on ___.", ["Hacker News", "television", "Dropbox's blog"], "No Hacker News, em abril de 2007.", "On Hacker News, in April 2007."],
          ["Dropbox expected the waiting list to reach about ___.", ["15,000", "75,000", "5,000"], "Esperavam uns 15 mil.", "They expected about 15,000."],
          ["Critics say MVPs can ___.", ["damage a company's reputation", "be too expensive", "take too long"], "Produtos inacabados podem prejudicar a reputação.", "Unfinished products can damage reputation."]
        ],
        { title: "Startup Vocabulary in Context",
          lines: [
            "Entrepreneurs should test their [[1]] early.",
            "An MVP lets a team get real [[2]] from customers.",
            "If the results are bad, the company may decide to [[3]].",
            "Houston showed a working [[4]] in his first video.",
            "Dropbox joined a startup [[5]] called Y Combinator.",
            "The jump in the waiting list was clear evidence of [[6]]."
          ],
          bank: ["assumptions", "feedback", "pivot", "prototype", "accelerator", "demand", "salary", "retire", "supply"],
          answers: { 1: "assumptions", 2: "feedback", 3: "pivot", 4: "prototype", 5: "accelerator", 6: "demand" },
          why: {
            1: ["Assumptions — suposições.", "Assumptions."],
            2: ["Feedback — retorno.", "Feedback."],
            3: ["Pivot — mudar de estratégia.", "Pivot."],
            4: ["Prototype — protótipo.", "Prototype."],
            5: ["Startup accelerator — aceleradora.", "Startup accelerator."],
            6: ["Demand — demanda.", "Demand."]
          } },
        { lines: [
            "Many founders work in [[1]] for months.",
            "The method was [[2]] by Eric Ries.",
            "Dropbox was a [[3]] complex product.",
            "The reaction to the video was very [[4]].",
            "The waiting list grew [[5]].",
            "An MVP must still offer real [[6]]."
          ],
          hint: { 1: "SECRET", 2: "POPULAR", 3: "TECHNICAL", 4: "ENTHUSIASM", 5: "DRAMATIC", 6: "VALUABLE" },
          answers: { 1: "secret", 2: ["popularized", "popularised"], 3: "technically", 4: "enthusiastic", 5: "dramatically", 6: "value" },
          why: {
            1: ["In secret — em segredo.", "In secret."],
            2: ["Verbo de popular, na passiva — popularized.", "Verb from popular, passive — popularized."],
            3: ["Advérbio de technical — technically.", "Adverb from technical — technically."],
            4: ["Adjetivo de enthusiasm — enthusiastic.", "Adjective from enthusiasm — enthusiastic."],
            5: ["Advérbio de dramatic — dramatically.", "Adverb from dramatic — dramatically."],
            6: ["Substantivo de valuable — value.", "Noun from valuable — value."]
          } },
        [
          ["Houston's screencast was a smart choice because ___.", ["it tested interest without finishing the complex product", "it was very expensive", "it replaced the product"], "Testou o interesse antes de terminar o produto.", "It tested interest before finishing the product."],
          ["Posting on a website for programmers was effective because ___.", ["those users understood the problem well", "programmers pay more", "it was the only website"], "Público que conhecia bem o problema.", "An audience that knew the problem well."],
          ["The difference between 15,000 and 75,000 shows that ___.", ["demand was much stronger than expected", "the video was too long", "the team made a mistake"], "Demanda muito acima do esperado.", "Demand far above expectations."],
          ["The word \"viable\" in MVP reminds founders that ___.", ["the test product must offer real value", "the product must be cheap", "they should not talk to customers"], "Precisa oferecer valor real.", "It must offer real value."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Validated learning: the Dropbox story and the logic of the MVP</h2>
<p>Traditional business planning assumes that founders can predict what customers want, write a detailed plan and execute it. For startups operating under extreme uncertainty, this assumption is often fatal. The Lean Startup approach, articulated by Eric Ries in 2011 and drawing on Steve Blank's work on customer development, reframes a startup as an experiment whose purpose is to discover a viable business model before resources run out.</p>
<p>Its key concept is the minimum viable product: the version of a new product that allows a team to collect the maximum amount of validated learning about customers with the least effort. Crucially, an MVP need not be a functioning product at all. It might be a landing page, a manual service disguised as an automated one, or a video. What matters is that it tests the riskiest assumptions behind the business — above all, whether anyone actually wants what is being built.</p>
<p>Dropbox has become the canonical illustration. File synchronization that works seamlessly across operating systems is fiendishly difficult to engineer, and Drew Houston faced the risk of spending years on a product that people might not value. In April 2007, he posted a three-minute screencast on the programmers' forum that later became Hacker News, demonstrating a prototype; the response generated useful feedback and helped him secure a place at Y Combinator. In March 2008, a second video, laced with in-jokes aimed at early adopters, was posted on the social news site Digg. The beta waiting list rose from around 5,000 to 75,000 sign-ups overnight, against an expectation of perhaps 15,000. Demand had been validated before the product was broadly available.</p>
<p>The approach has drawn reasonable objections. Critics argue that "MVP" is frequently misused as an excuse to ship shoddy products, alienating early customers; that some markets, such as medical devices or aviation, cannot tolerate minimal products; and that the method favors incremental tweaks over bold visions. Ries's defenders reply that the MVP is about learning rather than launching, and that the "viable" half of the term is as important as the "minimum".</p>`,
      vocab: [["to execute", "executar"], ["extreme uncertainty", "incerteza extrema"], ["to articulate", "formular, expressar"], ["customer development", "desenvolvimento de clientes"], ["to reframe", "reformular"], ["validated learning", "aprendizado validado"], ["landing page", "página de destino"], ["riskiest assumption", "hipótese mais arriscada"], ["canonical", "clássico, de referência"], ["seamlessly", "sem falhas, de forma integrada"], ["fiendishly difficult", "diabolicamente difícil"], ["to secure a place", "garantir uma vaga"], ["laced with", "cheio de"], ["in-joke", "piada interna"], ["early adopter", "adotante inicial"], ["sign-up", "inscrição, cadastro"], ["to ship (a product)", "lançar, entregar (um produto)"], ["shoddy", "malfeito"], ["to alienate", "afastar"], ["tweak", "pequeno ajuste"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique o que é aprendizado validado e por que o caso Dropbox é considerado exemplar.</li><li>Dê a sua opinião: em que tipo de negócio o MVP não é uma boa ideia? Dê um exemplo e justifique.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain what validated learning is and why the Dropbox case is considered exemplary.</li><li>Give your opinion: in what kind of business is an MVP not a good idea? Give an example and justify it.</li></ol>` },
      ex: [
        [
          ["According to the text, traditional planning fails startups because ___.", ["it assumes founders can predict what customers want", "it is too cheap", "investors dislike plans"], "Pressupõe que os fundadores sabem o que o cliente quer.", "It assumes founders can predict customer wants."],
          ["An MVP \"need not be a functioning product\", which means it ___.", ["can be something like a video or a landing page", "must always work perfectly", "has to be sold"], "Pode ser um vídeo ou uma página.", "It can be a video or a landing page."],
          ["The main assumption Dropbox needed to test was ___.", ["whether people wanted the product", "whether it could be built", "whether investors would pay"], "Se alguém queria o produto.", "Whether anyone wanted it."],
          ["The second video worked partly because it ___.", ["spoke directly to early adopters", "was very long", "was shown on television"], "Piadas internas para os adotantes iniciais.", "In-jokes aimed at early adopters."],
          ["Ries's defenders argue that the MVP is about ___.", ["learning rather than launching", "launching as fast as possible", "reducing quality"], "Aprender, não lançar.", "Learning rather than launching."]
        ],
        { lines: [
            "For startups operating [[1]] extreme uncertainty, this assumption is often fatal.",
            "The approach reframes a startup as an experiment [[2]] purpose is to discover a viable business model.",
            "It aims to discover a viable model before resources run [[3]].",
            "An MVP need not be a functioning product [[4]] all.",
            "File synchronization is fiendishly difficult [[5]] engineer.",
            "The waiting list rose from around 5,000 to 75,000, [[6]] an expectation of perhaps 15,000.",
            "Critics say \"MVP\" is often misused as an excuse [[7]] ship shoddy products.",
            "The \"viable\" half of the term is as important [[8]] the \"minimum\"."
          ],
          answers: { 1: "under", 2: "whose", 3: "out", 4: "at", 5: "to", 6: "against", 7: "to", 8: "as" },
          why: {
            1: ["Under uncertainty — sob incerteza.", "Under uncertainty."],
            2: ["Whose — cujo.", "Whose."],
            3: ["Run out — acabar.", "Run out."],
            4: ["Not at all — de modo algum.", "Not at all."],
            5: ["Difficult to + verbo.", "Difficult to + verb."],
            6: ["Against — em comparação com.", "Against — compared with."],
            7: ["An excuse to + verbo.", "An excuse to + verb."],
            8: ["As important as.", "As important as."]
          } },
        { lines: [
            "Startups face extreme [[1]].",
            "The MVP should test the [[2]] assumptions.",
            "Files must be synchronized [[3]] across systems.",
            "The video generated [[4]] feedback.",
            "Dropbox's demand was [[5]] before launch.",
            "Shoddy products can [[6]] early customers."
          ],
          hint: { 1: "CERTAIN", 2: "RISK", 3: "SEAM", 4: "USE", 5: "VALID", 6: "ALIEN" },
          answers: { 1: "uncertainty", 2: "riskiest", 3: "seamlessly", 4: "useful", 5: "validated", 6: "alienate" },
          why: {
            1: ["Un- + certain + -ty — uncertainty.", "Un- + certain + -ty — uncertainty."],
            2: ["Superlativo de risky — riskiest.", "Superlative of risky — riskiest."],
            3: ["Seam + -less + -ly — seamlessly.", "Seam + -less + -ly — seamlessly."],
            4: ["Adjetivo de use: -FUL — useful.", "Adjective from use: -FUL — useful."],
            5: ["Particípio de validate — validated.", "Past participle of validate — validated."],
            6: ["Verbo de alien — alienate.", "Verb from alien — alienate."]
          } },
        { lines: [
            ["An MVP does not have to be a functioning product.", "NEED", "An MVP [[1]] a functioning product."],
            ["Houston risked spending years on a product nobody valued.", "FACED", "Houston [[2]] spending years on a product nobody valued."],
            ["The video helped him get a place at Y Combinator.", "SECURE", "The video helped him [[3]] at Y Combinator."],
            ["The team had expected only about 15,000 sign-ups.", "EXPECTATION", "There had been [[4]] about 15,000 sign-ups."],
            ["Critics say the term is often used as an excuse for poor products.", "MISUSED", "Critics say the term is [[5]] excuse for poor products."]
          ],
          answers: {
            1: ["need not be", "needn't be"],
            2: ["faced the risk of"],
            3: ["secure a place", "to secure a place"],
            4: ["an expectation of only", "an expectation of"],
            5: ["often misused as an", "frequently misused as an"]
          },
          why: {
            1: ["Need not + verbo — não precisa.", "Need not + verb."],
            2: ["Face the risk of + -ing — correr o risco de.", "Face the risk of + -ing."],
            3: ["Secure a place — garantir uma vaga.", "Secure a place."],
            4: ["An expectation of — uma expectativa de.", "An expectation of."],
            5: ["Be misused as — ser usado indevidamente como.", "Be misused as."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Beyond the MVP: what the Lean Startup gets right — and wrong</h2>
<p>Few management ideas of the past two decades have spread as rapidly through the start-up world as the Lean Startup. Codified by Eric Ries in 2011, building on Steve Blank's customer-development methodology, it recasts entrepreneurship as a disciplined process of experimentation. Its premise is that a new venture's greatest risk is not technical failure but building something nobody wants, and that this risk should be confronted first, cheaply and empirically, through a cycle of building, measuring and learning.</p>
<p>The minimum viable product is the method's emblematic instrument, and Dropbox its most frequently cited case. Drew Houston's problem was characteristic of technically ambitious ventures: reliable cross-platform file synchronization was exceptionally hard to build, and years of engineering might be spent before customers delivered their verdict. Houston's response was to test demand with representations rather than finished software. A rough screencast posted in April 2007 on the forum that became Hacker News drew substantive feedback and helped him gain admission to Y Combinator; a second, more playful video posted on Digg in March 2008 pushed the beta waiting list from roughly 5,000 to 75,000 sign-ups in a single day, several times what the team had anticipated. The evidence of demand arrived before a public product existed, which is precisely the point.</p>
<p>The method's strengths are real. It counters the founder's natural overconfidence, replaces opinion with evidence and gives investors a vocabulary — hypotheses, metrics, pivots — for judging progress before revenue. Yet its popularity has bred distortions. "MVP" is routinely invoked to justify releasing products of poor quality, conflating learning with launching. The approach also maps poorly onto sectors where the minimum acceptable product is far from minimal: a medical device, an aircraft component or a financial clearing system cannot be released half-finished to see what happens. More subtly, critics contend that an excessive reliance on incremental customer feedback can discourage the kind of visionary bets that customers are unable to articulate in advance; people rarely request products that redefine a category.</p>
<p>A fair reading suggests that the Lean Startup is best understood not as a universal recipe but as a method for reducing a particular kind of uncertainty — uncertainty about demand. Where that is the dominant risk, as it was for Dropbox, rapid, inexpensive experiments are invaluable. Where the binding constraints are regulatory, technical or capital-intensive, the MVP must be reinterpreted, and the "viable" in its name deserves at least as much weight as the "minimum".</p>`,
      vocab: [["to codify", "sistematizar"], ["to recast", "reformular"], ["venture", "empreendimento"], ["empirically", "empiricamente"], ["emblematic", "emblemático"], ["cross-platform", "multiplataforma"], ["verdict", "veredito"], ["representation", "representação"], ["substantive", "substancial"], ["admission", "admissão"], ["to counter", "contrapor-se a"], ["overconfidence", "excesso de confiança"], ["to breed", "gerar, produzir"], ["to conflate", "confundir, misturar"], ["to map onto", "corresponder a, adequar-se a"], ["clearing system", "sistema de compensação"], ["to contend", "argumentar, sustentar"], ["visionary bet", "aposta visionária"], ["binding constraint", "restrição determinante"], ["capital-intensive", "intensivo em capital"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o método Lean Startup ajuda ou atrapalha inovações realmente radicais? Use o caso Dropbox e pense em outro exemplo (por exemplo, o primeiro iPhone ou um produto da área da saúde).</p><p>Considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: does the Lean Startup method help or hinder truly radical innovation? Use the Dropbox case and think of another example (for instance, the first iPhone or a healthcare product).</p><p>Address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether the Lean Startup method helps or hinders truly radical innovation",
      ex: [
        [
          ["The Lean Startup's premise is that the greatest risk for a new venture is ___.", ["building something nobody wants", "technical failure", "competition"], "Construir algo que ninguém quer.", "Building something nobody wants."],
          ["Houston tested demand with ___.", ["representations rather than finished software", "a finished product", "a market survey"], "Representações, não software pronto.", "Representations, not finished software."],
          ["The phrase \"which is precisely the point\" emphasizes that ___.", ["evidence came before the product", "the product was finished early", "the video was expensive"], "A evidência veio antes do produto.", "The evidence came before the product."],
          ["According to the text, one distortion of the method is ___.", ["confusing learning with launching", "too much quality control", "ignoring metrics"], "Confundir aprender com lançar.", "Conflating learning with launching."],
          ["Critics argue that customer feedback ___.", ["rarely leads to products that redefine a category", "always produces radical innovation", "is too expensive"], "As pessoas raramente pedem produtos que redefinem categorias.", "People rarely ask for category-defining products."],
          ["The author concludes that the Lean Startup is ___.", ["best for reducing uncertainty about demand", "a universal recipe", "useless for software"], "Melhor para reduzir incerteza sobre demanda.", "Best for reducing demand uncertainty."]
        ],
        { lines: [
            "Few management ideas have spread [[1]] rapidly through the start-up world as the Lean Startup.",
            "It was codified by Eric Ries, building [[2]] Steve Blank's methodology.",
            "This risk should be confronted first, cheaply and [[3]].",
            "Years of engineering might be spent [[4]] customers delivered their verdict.",
            "The waiting list grew to several times [[5]] the team had anticipated.",
            "Its popularity has [[6]] distortions.",
            "The approach maps poorly [[7]] sectors where the minimum acceptable product is far from minimal.",
            "The \"viable\" deserves at [[8]] as much weight as the \"minimum\"."
          ],
          answers: { 1: "as", 2: "on", 3: "empirically", 4: "before", 5: "what", 6: "bred", 7: "onto", 8: "least" },
          why: {
            1: ["As... as.", "As... as."],
            2: ["Build on — basear-se em.", "Build on."],
            3: ["Empirically — empiricamente.", "Empirically."],
            4: ["Before + oração.", "Before + clause."],
            5: ["What = the number that.", "What = the amount that."],
            6: ["Breed, bred, bred — gerar.", "Breed, bred, bred."],
            7: ["Map onto — adequar-se a.", "Map onto."],
            8: ["At least — pelo menos.", "At least."]
          } },
        { lines: [
            "The method recasts entrepreneurship as [[1]].",
            "The MVP is the method's [[2]] instrument.",
            "Reliable synchronization was [[3]] hard to build.",
            "The method counters founders' natural [[4]].",
            "Customers cannot [[5]] needs they do not yet have.",
            "Rapid experiments are [[6]] when demand is uncertain."
          ],
          hint: { 1: "EXPERIMENT", 2: "EMBLEM", 3: "EXCEPTION", 4: "CONFIDENT", 5: "ARTICULATION", 6: "VALUE" },
          answers: { 1: "experimentation", 2: "emblematic", 3: "exceptionally", 4: "overconfidence", 5: "articulate", 6: "invaluable" },
          why: {
            1: ["Substantivo de experiment — experimentation.", "Noun from experiment — experimentation."],
            2: ["Adjetivo de emblem — emblematic.", "Adjective from emblem — emblematic."],
            3: ["Advérbio de exception(al) — exceptionally.", "Adverb from exceptional — exceptionally."],
            4: ["Over- + confidence — overconfidence.", "Over- + confidence — overconfidence."],
            5: ["Verbo de articulation — articulate.", "Verb from articulation — articulate."],
            6: ["In- + value + -able — invaluable (inestimável).", "In- + value + -able — invaluable (very valuable)."]
          } },
        { lines: [
            ["The Lean Startup is based on Steve Blank's methodology.", "BUILDS", "The Lean Startup [[1]] Blank's methodology."],
            ["Houston used representations instead of finished software to test demand.", "RATHER", "Houston tested demand with representations [[2]] software."],
            ["The method's popularity has led to distortions.", "BRED", "The method's popularity [[3]]."],
            ["People hardly ever ask for products that redefine a category.", "RARELY", "People [[4]] that redefine a category."],
            ["The method is not a universal recipe.", "UNDERSTOOD", "The method is best [[5]] universal recipe."]
          ],
          answers: {
            1: ["builds on Steve"],
            2: ["rather than finished"],
            3: ["has bred distortions"],
            4: ["rarely request products", "rarely ask for products"],
            5: ["understood not as a"]
          },
          why: {
            1: ["Build on — basear-se em.", "Build on."],
            2: ["Rather than.", "Rather than."],
            3: ["Present perfect de breed — has bred.", "Present perfect of breed — has bred."],
            4: ["Rarely + verbo — raramente.", "Rarely + verb."],
            5: ["Best understood not as — mais bem entendido não como.", "Best understood not as."]
          } }
      ]
    }
  }
};
