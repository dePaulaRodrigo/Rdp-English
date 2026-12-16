export default {
  set: "brand-men", area: "marketing", icon: "🧼", order: 351, year: 1931,
  title: "Three Pages About Soap",
  sub: { pt: "O memorando de Neil McElroy (1931) e o nascimento da gestão de marcas", en: "Neil McElroy's 1931 memo and the birth of brand management" },
  sum: { pt: "Em 1931, um jovem funcionário da Procter & Gamble, responsável pela propaganda do sabonete Camay, escreveu um memorando de três páginas propondo que cada marca tivesse uma equipe dedicada — os \"brand men\". A ideia criou a profissão de gerente de marca e, mais tarde, inspirou o cargo de gerente de produto.", en: "In 1931, a young Procter & Gamble employee in charge of advertising Camay soap wrote a three-page memo proposing that each brand have a dedicated team — the \"brand men\". The idea created the profession of brand manager and later inspired the role of product manager." },
  tags: ["marketing", "brand management", "gestão de marcas", "brand manager", "gerente de marca", "Procter & Gamble", "P&G", "Camay", "Ivory", "McElroy", "memo", "memorando", "product manager"],
  pro: "brand manager",
  about: "about the McElroy memo and brand management",
  vocabCheck: "Check my marketing vocabulary: tell me if any term would sound wrong or unusual to an English-speaking brand manager, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a business publication would phrase them.",
  sources: [
    ["P&G: Changing the Face of Consumer Marketing (Harvard Business School Working Knowledge)", "https://hbswk.hbs.edu/archive/american-business-1920-2000-how-it-worked-pg-changing-the-face-of-consumer-marketing"],
    ["Great Moments In Branding: Neil McElroy Memo (Branding Strategy Insider)", "https://brandingstrategyinsider.com/great-moments-in-branding-neil-mcelroy-memo"],
    ["Schwarzkopf, S. — Turning Trade Marks into Brands: How Advertising Agencies Created Brands in the Global Market Place, 1900–1930 (Queen Mary, University of London, 2008)", "https://cgr.sbm.qmul.ac.uk/CGRWP18.pdf"],
    ["Brand Man: Origin of Product Management (transcription of the 1931 memo)", "https://chsasank.github.io/classic_papers/neil-mcelroy-brand-men.html"],
  ],
  levels: {
    A2: {
      text: `
<h2>One person for every brand</h2>
<p>In 1931, Neil McElroy was a young man working at Procter & Gamble (P&G), a big American company that made soap and other products. His job was to plan the advertising for a soap called Camay.</p>
<p>McElroy had a problem. P&G's most famous soap was Ivory, and Ivory got most of the attention and money. Camay was a good product, but nobody at the company was really responsible for it. Its sales were not very good.</p>
<p>So on May 13, 1931, McElroy wrote a memo to his bosses. At P&G, memos had to be only one page long, but his was three pages! In it, he said that every brand needed its own small team. The leader of the team, a "brand man", would study sales, find problems and plan advertising for that one brand only. Each brand would work almost like a separate business.</p>
<p>The company's president liked the idea. Soon P&G had brand teams for all its products. Today, almost every big consumer company has brand managers, and the idea also inspired the job of "product manager" in technology companies.</p>`,
      vocab: [["soap", "sabonete, sabão"], ["advertising", "propaganda, publicidade"], ["attention", "atenção"], ["responsible for", "responsável por"], ["sales", "vendas"], ["memo", "memorando"], ["boss", "chefe"], ["brand", "marca"], ["team", "equipe"], ["leader", "líder"], ["to study", "estudar, analisar"], ["separate", "separado"], ["president", "presidente"], ["brand manager", "gerente de marca"], ["to inspire", "inspirar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: qual era o problema do Camay? O que McElroy propôs? Qual marca você usa todo dia? Quem você acha que cuida dela?</p><p>Use o passado simples para a história e o presente simples para hoje.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what was Camay's problem? What did McElroy suggest? Which brand do you use every day? Who do you think takes care of it?</p><p>Use the past simple for the story and the present simple for today.</p>` },
      ex: [
        [
          ["McElroy's job was to plan the advertising for ___.", ["Camay soap", "Ivory soap", "a car"], "Sabonete Camay.", "Camay soap."],
          ["Ivory was P&G's ___ soap.", ["most famous", "newest", "cheapest"], "O mais famoso.", "The most famous."],
          ["At P&G, memos usually had to be ___.", ["one page long", "three pages long", "ten pages long"], "Uma página.", "One page."],
          ["A \"brand man\" worked for ___.", ["one brand only", "all brands", "the president only"], "Uma marca só.", "One brand only."],
          ["The idea later inspired the job of ___ in technology companies.", ["product manager", "programmer", "designer"], "Gerente de produto.", "Product manager."]
        ],
        [
          ["A short written message inside a company is a ___.", ["memo", "brand", "team"], "Memo — memorando.", "Memo."],
          ["The person you work for is your ___.", ["boss", "team", "brand"], "Boss — chefe.", "Boss."],
          ["Names like Camay and Ivory are ___.", ["brands", "memos", "presidents"], "Brands — marcas.", "Brands."],
          ["A group of people who work together is a ___.", ["team", "soap", "sale"], "Team — equipe.", "Team."],
          ["TV commercials and posters are types of ___.", ["advertising", "attention", "memos"], "Advertising — publicidade.", "Advertising."]
        ],
        { lines: [
            "In 1931, Camay soap did not get much [[1]] at P&G.",
            "McElroy wrote a three-page [[2]] to his bosses.",
            "He said every [[3]] needed its own [[4]].",
            "Each brand would work like a [[5]] business. Today, many companies have brand [[6]]."
          ],
          bank: ["attention", "memo", "brand", "team", "separate", "managers", "money", "song", "drivers"],
          answers: { 1: "attention", 2: "memo", 3: "brand", 4: "team", 5: "separate", 6: "managers" },
          why: {
            1: ["Attention — atenção.", "Attention."],
            2: ["Memo — memorando.", "Memo."],
            3: ["Every brand — cada marca.", "Every brand."],
            4: ["Its own team — sua própria equipe.", "Its own team."],
            5: ["Separate business — negócio separado.", "Separate business."],
            6: ["Brand managers — gerentes de marca.", "Brand managers."]
          } },
        { id: "every-each-all", title: "Every, Each and All",
          ipt: "Escolha a palavra correta. Every/each + substantivo no singular; all + substantivo no plural (ou all the).",
          ien: "Choose the correct word. Every/each + singular noun; all + plural noun (or all the).",
          lines: [
            "[[1]] brand needed its own team.",
            "Soon P&G had teams for [[2]] its products.",
            "[[3]] team had a leader.",
            "The brand man studied the sales [[4]] week.",
            "Almost [[5]] big consumer companies have brand managers today."
          ],
          opts: { 1: ["Every", "All", "Some of"], 2: ["all", "every", "each"], 3: ["Each", "All", "Both"], 4: ["every", "all", "each of"], 5: ["all", "every", "each"] },
          answers: { 1: "Every", 2: "all", 3: "Each", 4: "every", 5: "all" },
          why: {
            1: ["Every + singular: every brand.", "Every + singular: every brand."],
            2: ["All + plural: all its products.", "All + plural: all its products."],
            3: ["Each + singular: each team.", "Each + singular: each team."],
            4: ["Every week — toda semana.", "Every week."],
            5: ["All + plural: all big companies.", "All + plural."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The memo that created brand management</h2>
<p>Neil McElroy joined Procter & Gamble in 1925, right after graduating from Harvard. By 1931 he was a junior executive in the advertising department, responsible for Camay, a perfumed beauty soap. It was a difficult assignment. Camay had to compete not only with products from other companies but also with Ivory, P&G's own best-selling soap, which received most of the company's attention and advertising budget. In practice, no one inside P&G was fully responsible for Camay's success.</p>
<p>On May 13, 1931, McElroy sent a memo proposing a solution. Each brand, he argued, should be managed by a dedicated team, led by a "brand man" with the help of an assistant and people who would check results in the field. The brand man would study shipments of his product region by region, find out where sales were strong or weak, investigate the causes and take action — through advertising, promotions or changes in distribution. In other words, each brand would be treated almost like an independent business, even if it competed with other P&G brands.</p>
<p>The memo was three pages long, which broke a well-known company rule that internal memos should fit on a single page. But its logic convinced the company's leaders, including president Richard Deupree, and the system was adopted. P&G's success with it encouraged other consumer-goods companies to copy the model in the following decades.</p>
<p>Brand management became one of the most important careers in marketing, and many future executives started as brand managers. The idea also influenced the technology industry, where "product managers" today have a similar role: understanding customers and coordinating everything needed for one product to succeed.</p>`,
      vocab: [["to graduate", "formar-se"], ["junior executive", "executivo júnior"], ["perfumed", "perfumado"], ["assignment", "tarefa, incumbência"], ["to compete with", "competir com"], ["budget", "orçamento"], ["dedicated", "dedicado, exclusivo"], ["in the field", "em campo"], ["shipment", "remessa, envio"], ["to take action", "tomar providências"], ["promotion", "promoção"], ["distribution", "distribuição"], ["independent", "independente"], ["to convince", "convencer"], ["to adopt", "adotar"], ["consumer goods", "bens de consumo"], ["to coordinate", "coordenar"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique o que um \"brand man\" fazia segundo o memorando e por que essa ideia ajudou o Camay. Depois diga: na sua empresa (ou numa que você conhece), quem é responsável pelo sucesso de cada produto ou serviço?</p><p>Dica: use <i>would</i> para descrever o plano de McElroy (\"the brand man would study...\").</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain what a "brand man" did according to the memo and why the idea helped Camay. Then say: in your company (or one you know), who is responsible for the success of each product or service?</p><p>Tip: use <i>would</i> to describe McElroy's plan ("the brand man would study...").</p>` },
      ex: [
        [
          ["Camay's main difficulty was competing with ___.", ["Ivory, another P&G soap", "Coca-Cola", "Harvard"], "Competir com o Ivory, da própria P&G.", "Competing with Ivory, another P&G soap."],
          ["Before the memo, ___ was fully responsible for Camay.", ["no one", "the president", "a big team"], "Ninguém.", "No one."],
          ["The brand man would study shipments ___.", ["region by region", "once a year", "only in New York"], "Região por região.", "Region by region."],
          ["The memo broke a company rule because it was ___.", ["three pages long", "written by hand", "sent to customers"], "Tinha três páginas.", "It was three pages long."],
          ["Today, a similar role in technology is the ___.", ["product manager", "sales assistant", "data entry clerk"], "Gerente de produto.", "Product manager."]
        ],
        { title: "Marketing Vocabulary in Context",
          lines: [
            "Ivory received most of the company's advertising [[1]].",
            "McElroy wanted a [[2]] team for each brand.",
            "Some team members would check results in the [[3]].",
            "The brand man would study [[4]] region by region.",
            "He could change advertising, promotions or [[5]].",
            "Other consumer-[[6]] companies copied the model."
          ],
          bank: ["budget", "dedicated", "field", "shipments", "distribution", "goods", "salary", "lazy", "office"],
          answers: { 1: "budget", 2: "dedicated", 3: "field", 4: "shipments", 5: "distribution", 6: "goods" },
          why: {
            1: ["Advertising budget — verba de publicidade.", "Advertising budget."],
            2: ["Dedicated team — equipe exclusiva.", "Dedicated team."],
            3: ["In the field — em campo.", "In the field."],
            4: ["Shipments — remessas.", "Shipments."],
            5: ["Distribution — distribuição.", "Distribution."],
            6: ["Consumer goods — bens de consumo.", "Consumer goods."]
          } },
        { lines: [
            "Camay was a [[1]] beauty soap.",
            "It was a difficult [[2]] for a young executive.",
            "Each brand was treated like an [[3]] business.",
            "The memo's logic was very [[4]].",
            "P&G's leaders approved the [[5]].",
            "Brand management became a [[6]] career."
          ],
          hint: { 1: "PERFUME", 2: "ASSIGN", 3: "DEPEND", 4: "CONVINCE", 5: "PROPOSE", 6: "PRESTIGE" },
          answers: { 1: "perfumed", 2: "assignment", 3: "independent", 4: "convincing", 5: "proposal", 6: "prestigious" },
          why: {
            1: ["Adjetivo -ed: perfumed.", "-ed adjective: perfumed."],
            2: ["Substantivo de assign — assignment.", "Noun from assign — assignment."],
            3: ["In- + depend + -ent — independent.", "In- + depend + -ent — independent."],
            4: ["Adjetivo -ing: convincing (convincente).", "-ing adjective: convincing."],
            5: ["Substantivo de propose — proposal.", "Noun from propose — proposal."],
            6: ["Adjetivo de prestige — prestigious.", "Adjective from prestige — prestigious."]
          } },
        [
          ["We can infer that before 1931, P&G's attention went mostly to ___.", ["its biggest brand", "new brands", "foreign markets"], "À sua maior marca.", "Its biggest brand."],
          ["McElroy's idea was surprising because P&G brands would ___.", ["compete against each other", "stop advertising", "share one manager"], "Competiriam entre si.", "They would compete against each other."],
          ["The fact that the memo was approved despite breaking a rule suggests that ___.", ["the content mattered more than the format", "rules were never followed", "nobody read it"], "O conteúdo importou mais que o formato.", "Content mattered more than format."],
          ["Brand managers and product managers are similar because both ___.", ["take responsibility for one product's success", "write computer code", "work only in sales"], "Respondem pelo sucesso de um produto.", "Both take responsibility for one product."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Brand men: how a junior executive reorganized marketing</h2>
<p>In the spring of 1931, Procter & Gamble was already one of America's most sophisticated marketers, but its organization had a blind spot. Responsibility for products was split between departments: sales handled distribution, advertising handled campaigns, and nobody owned the overall performance of any individual brand. The weakness was most visible in Camay, a perfumed soap launched to reach a more upscale market. Camay was eclipsed not by a competitor but by Ivory, the company's own flagship, which absorbed the lion's share of attention and spending.</p>
<p>Neil McElroy, a Harvard graduate who had joined P&G in 1925 and was by then managing Camay's advertising, set out his diagnosis in an internal memo dated May 13, 1931. His remedy was to give each brand a dedicated team: a "brand man", an assistant, and a group of "check-up" people who would visit stores and report on what was happening in the field. The brand man's duties were strikingly analytical. He was to study shipments of his brand by unit and by territory, identify where it was developing well and where it was lagging, work out why, and then devise a plan — whether in advertising, promotion or merchandising — to fix the weak spots.</p>
<p>Two features made the proposal radical. First, it treated each brand almost as a separate business, accountable for its own results. Second, it accepted that P&G's brands would compete with one another, on the assumption that internal rivalry would sharpen performance rather than waste resources. The memo ran to three pages, flouting the company's celebrated preference for one-page memos, yet its argument persuaded senior management, and president Richard Deupree endorsed it.</p>
<p>The consequences extended far beyond soap. The brand-management system became a defining feature of the consumer-goods industry, and brand management became a classic route to senior leadership; at P&G, McElroy himself later rose to the presidency. Today's technology companies employ "product managers" whose job — owning a product's success across functions — is a direct descendant of the brand man.</p>`,
      vocab: [["sophisticated", "sofisticado"], ["blind spot", "ponto cego"], ["to own (a result)", "ser dono de, responder por"], ["upscale", "sofisticado, de alto padrão"], ["to eclipse", "ofuscar"], ["flagship", "carro-chefe"], ["the lion's share", "a maior parte"], ["remedy", "solução, remédio"], ["strikingly", "notavelmente"], ["to lag", "ficar para trás"], ["to devise", "elaborar, conceber"], ["merchandising", "merchandising (exposição no ponto de venda)"], ["accountable for", "responsável por (prestando contas)"], ["rivalry", "rivalidade"], ["to sharpen", "aguçar, aprimorar"], ["to flout", "desrespeitar abertamente"], ["to endorse", "apoiar, endossar"], ["descendant", "descendente"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique o problema que McElroy identificou na P&G e a solução que propôs.</li><li>Discuta: é uma boa ideia uma empresa ter marcas que competem entre si? Dê argumentos a favor e contra, com um exemplo atual.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain the problem McElroy identified at P&G and the solution he proposed.</li><li>Discuss: is it a good idea for a company to have brands that compete with each other? Give arguments for and against, with a current example.</li></ol>` },
      ex: [
        [
          ["P&G's organizational blind spot was that ___.", ["nobody owned the overall performance of a brand", "it had no advertising department", "it sold only one product"], "Ninguém respondia pelo desempenho geral da marca.", "Nobody owned a brand's overall performance."],
          ["Camay was eclipsed mainly by ___.", ["Ivory, P&G's own flagship", "a foreign competitor", "a new law"], "Pelo Ivory, da própria P&G.", "By Ivory, P&G's own flagship."],
          ["The text describes the brand man's duties as ___.", ["strikingly analytical", "mostly creative", "purely administrative"], "Notavelmente analíticas.", "Strikingly analytical."],
          ["P&G accepted internal competition on the assumption that it would ___.", ["sharpen performance", "reduce costs immediately", "eliminate Ivory"], "Aprimoraria o desempenho.", "Sharpen performance."],
          ["Modern product managers are described as ___ of the brand man.", ["a direct descendant", "the opposite", "a replacement"], "Descendente direto.", "A direct descendant."]
        ],
        { lines: [
            "Responsibility for products was split [[1]] departments.",
            "Camay was eclipsed not by a competitor [[2]] by Ivory.",
            "Ivory absorbed the lion's [[3]] of attention.",
            "McElroy set [[4]] his diagnosis in an internal memo.",
            "He was to study where the brand was developing well and where it was [[5]].",
            "Internal rivalry would sharpen performance rather [[6]] waste resources.",
            "The memo ran [[7]] three pages.",
            "The consequences extended far [[8]] soap."
          ],
          answers: { 1: "between", 2: "but", 3: "share", 4: "out", 5: "lagging", 6: "than", 7: "to", 8: "beyond" },
          why: {
            1: ["Split between — dividido entre.", "Split between."],
            2: ["Not by X but by Y.", "Not by X but by Y."],
            3: ["The lion's share — a maior parte.", "The lion's share."],
            4: ["Set out — expor, apresentar.", "Set out."],
            5: ["Lagging — ficando para trás.", "Lagging."],
            6: ["Rather than.", "Rather than."],
            7: ["Run to + extensão — chegar a.", "Run to + length."],
            8: ["Far beyond — muito além de.", "Far beyond."]
          } },
        { lines: [
            "P&G was one of America's most [[1]] marketers.",
            "Camay targeted a more [[2]] market than Ivory.",
            "The brand man's duties were [[3]] analytical.",
            "Each brand was [[4]] for its own results.",
            "Internal [[5]] was part of the system.",
            "The system became a [[6]] feature of the industry."
          ],
          hint: { 1: "SOPHISTICATION", 2: "SCALE", 3: "STRIKE", 4: "ACCOUNT", 5: "RIVAL", 6: "DEFINE" },
          answers: { 1: "sophisticated", 2: "upscale", 3: "strikingly", 4: "accountable", 5: "rivalry", 6: "defining" },
          why: {
            1: ["Adjetivo — sophisticated.", "Adjective — sophisticated."],
            2: ["Up- + scale — upscale.", "Up- + scale — upscale."],
            3: ["Advérbio de striking — strikingly.", "Adverb from striking — strikingly."],
            4: ["Adjetivo de account — accountable.", "Adjective from account — accountable."],
            5: ["Substantivo de rival — rivalry.", "Noun from rival — rivalry."],
            6: ["Adjetivo -ing: defining (definidor).", "-ing adjective: defining."]
          } },
        { lines: [
            ["Ivory received most of the company's attention.", "SHARE", "Ivory received the [[1]] the company's attention."],
            ["McElroy explained his diagnosis in a memo.", "OUT", "McElroy [[2]] diagnosis in a memo."],
            ["Each brand had to answer for its own results.", "ACCOUNTABLE", "Each brand [[3]] its own results."],
            ["The memo ignored the company's preference for one-page memos.", "FLOUTED", "The memo [[4]] preference for one-page memos."],
            ["President Deupree supported the proposal.", "ENDORSED", "The proposal [[5]] President Deupree."]
          ],
          answers: {
            1: ["lion's share of"],
            2: ["set out his"],
            3: ["was accountable for"],
            4: ["flouted the company's"],
            5: ["was endorsed by"]
          },
          why: {
            1: ["The lion's share of — a maior parte de.", "The lion's share of."],
            2: ["Set out — expor.", "Set out."],
            3: ["Be accountable for.", "Be accountable for."],
            4: ["Flout — desrespeitar.", "Flout."],
            5: ["Voz passiva: was endorsed by.", "Passive: was endorsed by."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The brand man memo and the logic of ownership</h2>
<p>Management history has a weakness for founding documents, and the memorandum Neil McElroy sent to his superiors at Procter & Gamble on May 13, 1931, is among the most frequently invoked. Its reputation as the "birth certificate" of brand management is somewhat inflated — some historians argue that comparable practices were emerging in advertising agencies and other firms at the time — but its clarity and its consequences justify the attention it continues to receive.</p>
<p>The problem McElroy diagnosed was organizational rather than creative. P&G divided responsibility along functional lines: sales departments moved product, advertising departments bought space, and no single person was answerable for how a given brand fared in the market. For a dominant product such as Ivory, the arrangement was tolerable; for Camay, a perfumed soap aimed at a more upscale customer and perpetually overshadowed by its stablemate, it was corrosive. McElroy, then a young executive handling Camay's advertising, proposed that each brand be assigned a "brand man", supported by an assistant and by field staff who would monitor conditions in stores. The brand man was to analyze shipments unit by unit and territory by territory, determine where the brand was thriving and where it was faltering, ascertain why, and assemble a corrective programme drawing on advertising, promotion and merchandising alike.</p>
<p>Two premises gave the memo its force. The first was that accountability should follow the brand rather than the function — that someone should, in effect, run each product as a business within the business. The second, more counterintuitive, was that P&G's brands should be allowed to compete against one another, on the theory that disciplined internal rivalry would expand the company's total share rather than merely redistribute it. That the document ran to three pages, in defiance of a house style that famously prized the one-page memo, has become part of its legend; what mattered was that its reasoning won over senior management, including president Richard Deupree.</p>
<p>The system's long-term influence is difficult to overstate. It shaped the organization of consumer-goods companies for decades, made brand management a recognized apprenticeship for general management, and supplied the template for the product manager in contemporary technology firms. Its central insight — that a brand prospers only when someone owns its fate across every function that touches it — has outlived the soap, the era and the gendered title in which it was first expressed.</p>`,
      vocab: [["to invoke", "invocar, citar"], ["inflated", "exagerado, inflado"], ["along functional lines", "por áreas funcionais"], ["answerable for", "responsável por"], ["to fare", "sair-se"], ["tolerable", "tolerável"], ["perpetually", "perpetuamente"], ["stablemate", "produto da mesma empresa"], ["corrosive", "corrosivo, prejudicial"], ["to thrive", "prosperar"], ["to falter", "fraquejar"], ["to ascertain", "apurar, verificar"], ["premise", "premissa"], ["counterintuitive", "contraintuitivo"], ["to redistribute", "redistribuir"], ["in defiance of", "em desafio a"], ["house style", "estilo da casa, padrão interno"], ["to overstate", "exagerar"], ["apprenticeship", "aprendizado, formação"], ["template", "modelo"], ["gendered", "marcado por gênero"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a ideia central do memorando — \"alguém precisa ser dono do destino de cada produto\" — ainda vale nas empresas de hoje, com equipes multifuncionais e decisões baseadas em dados?</p><p>Use exemplos do seu setor, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: does the memo's central idea — "someone must own the fate of each product" — still hold in today's companies, with cross-functional teams and data-driven decisions?</p><p>Use examples from your field, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether the brand man memo's idea of product ownership still holds today",
      ex: [
        [
          ["The author considers the memo's reputation as a \"birth certificate\" ___.", ["somewhat exaggerated", "completely false", "fully accurate"], "Um tanto exagerada.", "Somewhat exaggerated."],
          ["According to the text, McElroy's diagnosis was mainly ___.", ["organizational", "creative", "financial"], "Organizacional.", "Organizational."],
          ["The functional arrangement was \"corrosive\" for Camay because ___.", ["it was always overshadowed by Ivory", "it had no sales department", "it was too expensive"], "Vivia ofuscado pelo Ivory.", "It was always overshadowed by Ivory."],
          ["The second premise was counterintuitive because it ___.", ["allowed P&G's brands to compete with each other", "eliminated advertising", "gave power to customers"], "Permitia que as marcas competissem entre si.", "It let P&G brands compete with each other."],
          ["The author suggests the three-page length ___.", ["is part of the legend but not what mattered", "caused the memo's rejection", "was the main reason for success"], "Faz parte da lenda, mas não foi o essencial.", "It is legend, not what mattered."],
          ["The phrase \"the gendered title\" refers to ___.", ["the term \"brand man\"", "Camay's advertising", "Deupree's position"], "O termo \"brand man\".", "The term \"brand man\"."]
        ],
        { lines: [
            "Management history has a weakness [[1]] founding documents.",
            "The problem was organizational [[2]] than creative.",
            "No single person was answerable for how a brand [[3]] in the market.",
            "McElroy proposed that each brand [[4]] assigned a \"brand man\".",
            "The programme drew on advertising, promotion and merchandising [[5]].",
            "Accountability should follow the brand rather than the function — someone should, [[6]] effect, run each product as a business.",
            "[[7]] the document ran to three pages has become part of its legend.",
            "Its influence is difficult [[8]] overstate."
          ],
          answers: { 1: "for", 2: "rather", 3: "fared", 4: "be", 5: "alike", 6: "in", 7: "That", 8: "to" },
          why: {
            1: ["A weakness for — um fraco por.", "A weakness for."],
            2: ["Rather than.", "Rather than."],
            3: ["Fare — sair-se (passado: fared).", "Fare — past: fared."],
            4: ["Subjuntivo: propose that + be.", "Subjunctive: propose that + be."],
            5: ["A, B and C alike.", "A, B and C alike."],
            6: ["In effect — na prática.", "In effect."],
            7: ["Oração-sujeito: That + oração.", "That-clause as subject."],
            8: ["Difficult to + verbo.", "Difficult to + verb."]
          } },
        { lines: [
            "Its reputation as a founding document is somewhat [[1]].",
            "For Ivory, the arrangement was [[2]].",
            "Camay was [[3]] overshadowed by its stablemate.",
            "The second premise was more [[4]].",
            "Rivalry would expand total share rather than merely [[5]] it.",
            "Brand management became a recognized [[6]] for general management."
          ],
          hint: { 1: "INFLATION", 2: "TOLERATE", 3: "PERPETUAL", 4: "INTUITION", 5: "DISTRIBUTE", 6: "APPRENTICE" },
          answers: { 1: "inflated", 2: "tolerable", 3: "perpetually", 4: "counterintuitive", 5: "redistribute", 6: "apprenticeship" },
          why: {
            1: ["Adjetivo/particípio de inflate — inflated.", "Participle from inflate — inflated."],
            2: ["Adjetivo de tolerate — tolerable.", "Adjective from tolerate — tolerable."],
            3: ["Advérbio de perpetual — perpetually.", "Adverb from perpetual — perpetually."],
            4: ["Counter- + intuitive — counterintuitive.", "Counter- + intuitive — counterintuitive."],
            5: ["Re- + distribute — redistribute.", "Re- + distribute — redistribute."],
            6: ["Apprentice + -ship — apprenticeship.", "Apprentice + -ship — apprenticeship."]
          } },
        { lines: [
            ["No single person was responsible for each brand's performance.", "ANSWERABLE", "No single person [[1]] each brand's performance."],
            ["He suggested assigning a brand man to each brand.", "BE", "He proposed that each brand [[2]] brand man."],
            ["The memo ignored a house style that valued one-page memos.", "DEFIANCE", "The memo ran to three pages [[3]] a house style."],
            ["Its reasoning persuaded senior management.", "WON", "Its reasoning [[4]] management."],
            ["It is hard to exaggerate the system's influence.", "OVERSTATE", "The system's influence [[5]]."]
          ],
          answers: {
            1: ["was answerable for"],
            2: ["be assigned a", "should be assigned a"],
            3: ["in defiance of"],
            4: ["won over senior"],
            5: ["is difficult to overstate", "is hard to overstate"]
          },
          why: {
            1: ["Be answerable for.", "Be answerable for."],
            2: ["Subjuntivo + passiva: be assigned.", "Subjunctive passive: be assigned."],
            3: ["In defiance of.", "In defiance of."],
            4: ["Win over — convencer.", "Win over."],
            5: ["Difficult to overstate.", "Difficult to overstate."]
          } }
      ]
    }
  }
};
