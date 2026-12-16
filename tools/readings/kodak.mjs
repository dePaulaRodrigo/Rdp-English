export default {
  set: "kodak", area: "negocios", icon: "📷", order: 271, year: 1975,
  title: "Kodak and the Camera It Invented",
  sub: { pt: "A empresa que inventou a câmera digital e quase desapareceu por causa dela", en: "The company that invented the digital camera and nearly disappeared because of it" },
  sum: { pt: "Em 1975, o engenheiro Steven Sasson construiu na Kodak a primeira câmera digital portátil. A empresa, que dominava o mercado de filmes, demorou a apostar na tecnologia que ameaçava o seu negócio mais lucrativo. Em 2012, pediu recuperação judicial. O texto conta o caso e discute o \"dilema da inovação\" que ele ilustra.", en: "In 1975, the engineer Steven Sasson built the first portable digital camera at Kodak. The company, which dominated the film market, was slow to bet on a technology that threatened its most profitable business. In 2012, it filed for bankruptcy protection. The text tells the story and discusses the \"innovator's dilemma\" it illustrates." },
  tags: ["business", "negócios", "Kodak", "digital camera", "câmera digital", "innovation", "inovação", "disruption", "disrupção", "strategy", "estratégia", "bankruptcy", "recuperação judicial", "innovator's dilemma"],
  pro: "business professional",
  about: "about Kodak and the digital camera",
  vocabCheck: "Check my business vocabulary: tell me if any term would sound wrong or unusual to an English-speaking business professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a business publication would phrase them.",
  sources: [
    ["IEEE Spectrum — The first digital camera was invented at Kodak in 1975", "https://spectrum.ieee.org/first-digital-camera-history"],
    ["Kodak — Eastman Kodak Company and its U.S. subsidiaries commence voluntary Chapter 11 business reorganization (2012)", "https://investor.kodak.com/static-files/05f5a744-ac6d-44ae-ab35-54ffca1c2133"],
    ["Harvard Business Review — Kodak's downfall wasn't about technology (2016)", "https://hbr.org/2016/07/kodaks-downfall-wasnt-about-technology"],
    ["IndustryWeek (AP) — Photography pioneer Eastman Kodak files for bankruptcy (2012)", "https://www.industryweek.com/regulations/photography-pioneer-eastman-kodak-files-bankruptcy"],
  ],
  levels: {
    A2: {
      text: `
<h2>The company that invented its own problem</h2>
<p>For about a hundred years, Kodak was the most famous name in photography. People bought Kodak cameras and Kodak film, and they paid Kodak to develop their photos. The company made a lot of money from film.</p>
<p>In 1975, a young Kodak engineer, Steven Sasson, built something new: the first portable digital camera. It was as big as a toaster, it weighed 3.6 kilograms, and it took black-and-white photos with only 10,000 pixels. It needed 23 seconds to save one photo on a cassette tape. You could see the photo on a TV.</p>
<p>The managers were interested, but they were also worried. A camera without film was dangerous for a company that made its money from film. Kodak continued to develop digital technology, but slowly.</p>
<p>In the 2000s, digital cameras became cheap and popular, and then phones started to take good photos. People stopped buying film. Kodak's sales fell, and the company lost thousands of jobs. In January 2012, Kodak asked for protection from its creditors in a bankruptcy court. It survived, but it is now a much smaller company.</p>`,
      vocab: [["photography", "fotografia"], ["film", "filme (fotográfico)"], ["to develop photos", "revelar fotos"], ["portable", "portátil"], ["toaster", "torradeira"], ["to weigh", "pesar"], ["pixel", "pixel"], ["to save", "salvar, gravar"], ["manager", "gerente"], ["worried", "preocupado"], ["sales", "vendas"], ["to fall", "cair"], ["creditor", "credor"], ["bankruptcy court", "tribunal de falências"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: como era a primeira câmera digital? Por que os gerentes da Kodak ficaram preocupados? O que aconteceu com a empresa?</p><p>Use o passado: <i>built, weighed, worried, fell</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what was the first digital camera like? Why were Kodak's managers worried? What happened to the company?</p><p>Use the past: <i>built, weighed, worried, fell</i>.</p>` },
      ex: [
        [
          ["Kodak made a lot of money from ___.", ["film", "phones", "televisions"], "O dinheiro vinha do filme.", "The money came from film."],
          ["The first digital camera was as big as a ___.", ["toaster", "phone", "car"], "Do tamanho de uma torradeira.", "The size of a toaster."],
          ["It needed 23 seconds to ___.", ["save one photo", "turn on", "print a photo"], "Para gravar uma foto na fita.", "To save one photo on the tape."],
          ["The managers were worried because ___.", ["a camera without film was a danger to their business", "the camera was too cheap", "Sasson wanted to leave"], "Câmera sem filme ameaçava o negócio.", "A camera without film threatened their business."],
          ["In 2012, Kodak ___.", ["asked for bankruptcy protection", "invented the smartphone", "bought a phone company"], "Pediu proteção contra credores.", "It asked for protection from creditors."]
        ],
        [
          ["Something you can carry easily is ___.", ["portable", "worried", "digital"], "Portable — portátil.", "Portable."],
          ["A person who directs a team in a company is a ___.", ["manager", "creditor", "pixel"], "Manager — gerente.", "Manager."],
          ["The money a company receives from selling products is its ___.", ["sales", "film", "court"], "Sales — vendas.", "Sales."],
          ["A person or company you owe money to is a ___.", ["creditor", "customer", "manager"], "Creditor — credor.", "Creditor."],
          ["To find out how heavy something is, you ___ it.", ["weigh", "save", "develop"], "Weigh — pesar.", "Weigh."]
        ],
        { lines: [
            "Kodak was famous for cameras and [[1]]. In 1975, Steven Sasson built the first [[2]] camera.",
            "The [[3]] were worried, because the new camera did not need film.",
            "Later, digital cameras and phones became popular, Kodak's [[4]] fell, and the company lost thousands of [[5]]. In 2012, it went to a [[6]] court."
          ],
          bank: ["film", "digital", "managers", "sales", "jobs", "bankruptcy", "music", "workers", "prices"],
          answers: { 1: "film", 2: "digital", 3: "managers", 4: "sales", 5: "jobs", 6: "bankruptcy" },
          why: {
            1: ["Film — filme fotográfico.", "Film."],
            2: ["Digital camera — câmera digital.", "Digital camera."],
            3: ["Managers — gerentes.", "Managers."],
            4: ["Sales — vendas.", "Sales."],
            5: ["Lose jobs — perder empregos (fechar vagas).", "Lose jobs."],
            6: ["Bankruptcy court — tribunal de falências.", "Bankruptcy court."]
          } },
        { id: "because-so", title: "Cause and Result: because, so, but",
          ipt: "Escolha o conector certo: because (causa), so (consequência), but (contraste).",
          ien: "Choose the correct linking word: because (cause), so (result), but (contrast).",
          lines: [
            "The managers were worried [[1]] the camera did not use film.",
            "The camera was very slow, [[2]] it was an important invention.",
            "People stopped buying film, [[3]] Kodak's sales fell.",
            "Kodak survived, [[4]] it is now much smaller.",
            "Phones became popular [[5]] they took good photos."
          ],
          opts: { 1: ["because", "so", "but"], 2: ["but", "so", "because"], 3: ["so", "because", "but"], 4: ["but", "because", "so"], 5: ["because", "so", "but"] },
          answers: { 1: "because", 2: "but", 3: "so", 4: "but", 5: "because" },
          why: {
            1: ["Causa — because.", "Cause — because."],
            2: ["Contraste — but.", "Contrast — but."],
            3: ["Consequência — so.", "Result — so."],
            4: ["Contraste — but.", "Contrast — but."],
            5: ["Causa — because.", "Cause — because."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Kodak's digital dilemma</h2>
<p>For most of the twentieth century, Kodak dominated photography. Its slogan, "You press the button, we do the rest", summed up a profitable business model: sell cameras at a low price and earn money again and again from film, chemicals and photo processing. At its peak, in 1988, the company employed more than 145,000 people.</p>
<p>Ironically, the technology that would threaten this model was born inside Kodak. In 1975, Steven Sasson, a 24-year-old engineer, was asked to explore a new electronic image sensor. He built a camera that weighed 3.6 kilograms, captured black-and-white images of 0.01 megapixels and took 23 seconds to record each one on a cassette tape. When he showed it to executives, they were curious but cautious. Sasson later recalled that they wondered why anyone would want to look at photos on a television screen.</p>
<p>Kodak did not ignore digital technology. It developed sensors, registered important patents and sold digital cameras. However, the managers faced a real dilemma. Film had very high profit margins, while digital products earned much less. Every digital camera that succeeded could reduce film sales. So the company moved carefully, trying to protect its main business.</p>
<p>Meanwhile, competitors from Japan and elsewhere moved faster. In the 2000s, digital cameras replaced film cameras, and soon smartphones replaced many digital cameras. Kodak's film sales collapsed. After years of losses, the company filed for Chapter 11 bankruptcy protection in January 2012, sold many of its patents and emerged in 2013 as a smaller company focused on printing and imaging for businesses.</p>
<p>Today, business schools often use Kodak as an example of how hard it is for a successful company to change.</p>`,
      vocab: [["to dominate", "dominar"], ["slogan", "slogan"], ["to sum up", "resumir"], ["business model", "modelo de negócio"], ["photo processing", "revelação de fotos"], ["peak", "auge, pico"], ["ironically", "ironicamente"], ["image sensor", "sensor de imagem"], ["executive", "executivo"], ["cautious", "cauteloso"], ["to recall", "lembrar, recordar"], ["patent", "patente"], ["profit margin", "margem de lucro"], ["competitor", "concorrente"], ["to collapse", "despencar, entrar em colapso"], ["Chapter 11", "Capítulo 11 (recuperação judicial nos EUA)"], ["to emerge", "sair (de um processo)"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o dilema da Kodak: por que era difícil apostar no digital? Termine com a sua opinião: o que você teria feito se fosse o presidente da empresa em 1990?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, Kodak's dilemma: why was it difficult to bet on digital? End with your opinion: what would you have done if you had been the company's CEO in 1990?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["Kodak's business model was to sell cameras cheaply and ___.", ["make money from film and processing", "make money from TVs", "give film away"], "O lucro vinha do filme e da revelação.", "The profit came from film and processing."],
          ["At its peak, Kodak employed more than ___ people.", ["145,000", "14,500", "1,450,000"], "Mais de 145 mil, em 1988.", "More than 145,000, in 1988."],
          ["Sasson's camera recorded images on ___.", ["a cassette tape", "film", "a memory card"], "Numa fita cassete.", "On a cassette tape."],
          ["The executives' reaction was ___.", ["curious but cautious", "very enthusiastic", "angry"], "Curiosos, mas cautelosos.", "Curious but cautious."],
          ["After bankruptcy, Kodak focused on ___.", ["printing and imaging for businesses", "smartphones", "film for cinema only"], "Impressão e imagem para empresas.", "Printing and imaging for businesses."]
        ],
        { title: "Business Vocabulary in Context",
          lines: [
            "Kodak's business [[1]] depended on selling film again and again.",
            "Film had very high profit [[2]].",
            "Kodak registered many important [[3]] in digital imaging.",
            "Japanese [[4]] moved faster in the digital market.",
            "After years of [[5]], Kodak filed for bankruptcy protection.",
            "It [[6]] in 2013 as a smaller company."
          ],
          bank: ["model", "margins", "patents", "competitors", "losses", "emerged", "customers", "profits", "arrived"],
          answers: { 1: "model", 2: "margins", 3: "patents", 4: "competitors", 5: "losses", 6: "emerged" },
          why: {
            1: ["Business model — modelo de negócio.", "Business model."],
            2: ["Profit margins — margens de lucro.", "Profit margins."],
            3: ["Patents — patentes.", "Patents."],
            4: ["Competitors — concorrentes.", "Competitors."],
            5: ["Losses — prejuízos.", "Losses."],
            6: ["Emerge — sair (de um processo).", "Emerge — come out."]
          } },
        { lines: [
            "Kodak's business was very [[1]] for decades.",
            "[[2]], the threat came from inside the company.",
            "The executives were [[3]] about the new camera.",
            "Digital products earned much [[4]] money than film.",
            "Kodak's film sales fell [[5]].",
            "Kodak is a famous case of business [[6]]."
          ],
          hint: { 1: "PROFIT", 2: "IRONY", 3: "CAUTION", 4: "LITTLE", 5: "DRAMA", 6: "FAIL" },
          answers: { 1: "profitable", 2: "Ironically", 3: "cautious", 4: "less", 5: "dramatically", 6: "failure" },
          why: {
            1: ["Adjetivo de profit: -ABLE — profitable.", "Adjective from profit: -ABLE — profitable."],
            2: ["Advérbio de irony — ironically.", "Adverb from irony — ironically."],
            3: ["Adjetivo de caution — cautious.", "Adjective from caution — cautious."],
            4: ["Comparativo irregular de little — less.", "Irregular comparative of little — less."],
            5: ["Advérbio de drama — dramatically.", "Adverb from drama — dramatically."],
            6: ["Substantivo de fail — failure.", "Noun from fail — failure."]
          } },
        [
          ["The slogan \"You press the button, we do the rest\" suggests that ___.", ["Kodak earned money after the photo was taken", "cameras were very expensive", "customers developed their own photos"], "A Kodak ganhava com a revelação.", "Kodak earned money from processing."],
          ["The executives' question about TV screens shows that ___.", ["they could not imagine how people would use digital photos", "televisions were rare", "they hated technology"], "Não imaginavam o uso das fotos digitais.", "They could not imagine how digital photos would be used."],
          ["Kodak's dilemma was that ___.", ["success in digital would hurt its most profitable business", "digital cameras were illegal", "it had no engineers"], "O digital canibalizaria o filme.", "Digital would cannibalize film."],
          ["The text suggests that Kodak's main problem was ___.", ["acting too slowly, not lack of technology", "lack of patents", "bad engineers"], "Tinha a tecnologia, mas agiu devagar.", "It had the technology but acted slowly."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Kodak: the innovator that hesitated</h2>
<p>Kodak's decline is one of the most frequently cited cautionary tales in business, often summarized as the story of a company that failed to see the future. The reality is more interesting. Kodak saw the future clearly; indeed, it built it. What it struggled with was the cost of abandoning a present that was still extremely profitable.</p>
<p>For a century, Kodak's strategy followed what is sometimes called the "razor and blades" model. Cameras were sold cheaply, while film, chemicals and processing generated recurring revenue at high margins. By the early 1980s, the company dominated the American film market, and in 1988 its workforce peaked at more than 145,000.</p>
<p>The threat emerged from its own laboratories. In 1975, Steven Sasson, a young electrical engineer, assembled the first self-contained digital camera from a new image sensor, a lens from a movie camera and a cassette recorder. The eight-pound device took 23 seconds to store a 100-by-100-pixel image. Management's response was polite curiosity, coupled with the observation that such a product could undermine the film business.</p>
<p>Kodak did invest in digital imaging. It developed the first megapixel sensor in the 1980s, accumulated a valuable patent portfolio and for a time was among the leading sellers of digital cameras in the United States. Yet these efforts were constrained by the economics of the core business. A digital camera generated a one-time sale at a thin margin; film generated profit with every roll. Managers whose bonuses depended on film results had little incentive to accelerate its replacement. When digital photography became mainstream in the 2000s, and smartphones then absorbed much of the camera market itself, Kodak found itself competing in a low-margin hardware business against nimbler rivals.</p>
<p>In January 2012, after years of losses, Eastman Kodak filed for Chapter 11 bankruptcy protection. It sold patents, exited consumer cameras and emerged in 2013 as a smaller company focused on commercial printing and imaging. The lesson usually drawn is not that Kodak lacked innovation, but that incumbents find it extraordinarily hard to cannibalize their own profitable products before competitors do it for them.</p>`,
      vocab: [["decline", "declínio"], ["cautionary tale", "história de advertência"], ["razor and blades model", "modelo da lâmina e do aparelho de barbear"], ["recurring revenue", "receita recorrente"], ["workforce", "força de trabalho"], ["self-contained", "autônomo, independente"], ["coupled with", "acompanhado de"], ["to undermine", "minar, prejudicar"], ["patent portfolio", "carteira de patentes"], ["core business", "negócio principal"], ["one-time sale", "venda única"], ["thin margin", "margem pequena"], ["incentive", "incentivo"], ["mainstream", "convencional, popular"], ["nimble", "ágil"], ["to exit (a market)", "sair (de um mercado)"], ["incumbent", "empresa estabelecida"], ["to cannibalize", "canibalizar"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique por que a Kodak, mesmo tendo inventado a câmera digital, não conseguiu liderar a mudança.</li><li>Dê a sua opinião: que empresa ou setor hoje corre o risco de cometer o mesmo erro? Justifique.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain why Kodak, despite inventing the digital camera, failed to lead the change.</li><li>Give your opinion: which company or sector today risks making the same mistake? Justify your view.</li></ol>` },
      ex: [
        [
          ["The author argues that Kodak's real problem was ___.", ["the cost of abandoning a profitable present", "not seeing the future", "a lack of engineers"], "Viu o futuro, mas abandonar o presente era caro.", "It saw the future, but abandoning the present was costly."],
          ["In the \"razor and blades\" model, profit comes mainly from ___.", ["recurring sales of consumables", "the initial product", "advertising"], "Vendas recorrentes de consumíveis.", "Recurring sales of consumables."],
          ["Management's first response to Sasson's camera was ___.", ["polite curiosity and concern for film", "immediate investment", "complete rejection"], "Curiosidade educada e preocupação com o filme.", "Polite curiosity and concern about film."],
          ["Managers lacked incentives to speed up digital because ___.", ["their bonuses depended on film results", "digital was illegal", "they did not have patents"], "Bônus atrelados ao filme.", "Bonuses tied to film."],
          ["After bankruptcy, Kodak ___.", ["left the consumer camera market", "became a smartphone maker", "returned to film only"], "Saiu das câmeras de consumo.", "It exited consumer cameras."]
        ],
        { lines: [
            "Kodak's decline is often summarized [[1]] the story of a company that failed to see the future.",
            "Kodak saw the future clearly; [[2]], it built it.",
            "Cameras were sold cheaply, [[3]] film generated recurring revenue.",
            "Management's response was polite curiosity, coupled [[4]] concern.",
            "For a time, it was [[5]] the leading sellers of digital cameras.",
            "These efforts were constrained [[6]] the economics of the core business.",
            "Kodak found [[7]] competing against nimbler rivals.",
            "Incumbents find it hard to cannibalize their own products before competitors do it [[8]] them."
          ],
          answers: { 1: "as", 2: "indeed", 3: ["while", "whereas"], 4: "with", 5: "among", 6: "by", 7: "itself", 8: "for" },
          why: {
            1: ["Summarize as — resumir como.", "Summarize as."],
            2: ["Indeed — de fato, aliás.", "Indeed — in fact."],
            3: ["Contraste — while, whereas.", "Contrast — while, whereas."],
            4: ["Coupled with — acompanhado de.", "Coupled with."],
            5: ["Among — entre (um grupo).", "Among — one of a group."],
            6: ["Constrained by.", "Constrained by."],
            7: ["Find oneself + -ing — ver-se fazendo.", "Find oneself + -ing."],
            8: ["Do it for them — fazer por eles.", "Do it for them."]
          } },
        { lines: [
            "Kodak's story is often told as a [[1]] tale.",
            "Film generated [[2]] revenue.",
            "Sasson [[3]] the camera from existing parts.",
            "The camera could [[4]] the film business.",
            "Kodak's rivals were more [[5]].",
            "Kodak [[6]] from bankruptcy in 2013."
          ],
          hint: { 1: "CAUTION", 2: "RECUR", 3: "ASSEMBLY", 4: "MINE", 5: "AGILITY", 6: "EMERGENCE" },
          answers: { 1: "cautionary", 2: "recurring", 3: "assembled", 4: "undermine", 5: "agile", 6: "emerged" },
          why: {
            1: ["Adjetivo de caution — cautionary.", "Adjective from caution — cautionary."],
            2: ["Adjetivo em -ING — recurring.", "Adjective in -ING — recurring."],
            3: ["Verbo de assembly, no passado — assembled.", "Verb from assembly, past — assembled."],
            4: ["Under- + mine — undermine.", "Under- + mine — undermine."],
            5: ["Adjetivo de agility — agile.", "Adjective from agility — agile."],
            6: ["Verbo de emergence, no passado — emerged.", "Verb from emergence, past — emerged."]
          } },
        { lines: [
            ["Kodak did not fail to see the future; it actually built it.", "FAR", "[[1]] failing to see the future, Kodak actually built it."],
            ["The new product could damage the film business.", "UNDERMINE", "The new product [[2]] film business."],
            ["Kodak was one of the top sellers of digital cameras for a time.", "AMONG", "For a time, Kodak [[3]] sellers of digital cameras."],
            ["Managers had no reason to speed up film's replacement.", "INCENTIVE", "Managers had [[4]] film's replacement."],
            ["Kodak left the consumer camera business.", "EXITED", "Kodak [[5]] business."]
          ],
          answers: {
            1: ["Far from"],
            2: ["could undermine the"],
            3: ["was among the leading", "was among the top"],
            4: ["no incentive to accelerate", "no incentive to speed up", "little incentive to accelerate"],
            5: ["exited the consumer camera"]
          },
          why: {
            1: ["Far from + -ing — longe de.", "Far from + -ing."],
            2: ["Undermine — minar.", "Undermine — weaken."],
            3: ["Be among — estar entre.", "Be among."],
            4: ["No incentive to — nenhum incentivo para.", "No incentive to."],
            5: ["Exit + mercado — sair de.", "Exit + market."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Kodak and the economics of disruption</h2>
<p>It has become customary to invoke Kodak whenever an established company is accused of complacency. The caricature — a dinosaur that ignored digital photography until it was too late — is comfortable but inaccurate, and its inaccuracy is precisely what makes the case instructive. Kodak did not ignore the future. It invented it, studied it and, for a while, profited from it. Its difficulty lay in the economics and organizational incentives that made embracing that future feel like an act of self-harm.</p>
<p>The origins of the paradox are well documented. In 1975, a junior engineer, Steven Sasson, cobbled together the first self-contained digital camera from a Fairchild image sensor, a salvaged movie-camera lens and a digital cassette recorder. The device was crude — 0.01 megapixels, 23 seconds to record a frame — but its implications were not lost on Kodak's leadership, which recognized that filmless photography would eventually threaten a business built on consumables. Internal forecasts in the following years reportedly suggested that the company had roughly a decade to prepare for digital substitution.</p>
<p>Kodak used much of that time productively in technical terms. It produced the first megapixel sensor, built an extensive patent portfolio that would later generate substantial licensing income, and in the mid-2000s briefly led the U.S. market for digital cameras. Strategically, however, it was trapped. Film was the archetypal "razor and blades" business, yielding gross margins that digital hardware could never match; every digital success eroded the franchise that funded the company. Clayton Christensen's theory of disruptive innovation describes exactly this bind: rational managers, allocating resources to their most profitable customers and products, systematically underinvest in technologies that are initially inferior and less lucrative but eventually displace the incumbents' core offering. Kodak's executives were not irrational; they were responding sensibly to the incentives in front of them, which is precisely the problem.</p>
<p>Two further forces compounded the difficulty. Digital photography did not merely replace film; it eliminated the printing and processing that had generated much of the profit, as images migrated to screens and social networks. And the camera itself was soon absorbed into the smartphone, collapsing an entire product category. By January 2012, when Eastman Kodak filed for Chapter 11 protection, it had shed most of the 145,000 jobs it supported at its 1988 peak. The enduring lesson is uncomfortable: an incumbent that waits for a new technology to become profitable before committing to it will usually find that someone else has already captured the profits.</p>`,
      vocab: [["complacency", "acomodação, complacência"], ["caricature", "caricatura"], ["to embrace", "abraçar, adotar"], ["self-harm", "autoflagelação (aqui, prejudicar a si mesmo)"], ["paradox", "paradoxo"], ["to cobble together", "montar de improviso"], ["salvaged", "aproveitado, recuperado"], ["crude", "rudimentar"], ["consumables", "consumíveis"], ["licensing income", "receita de licenciamento"], ["archetypal", "arquetípico, típico"], ["gross margin", "margem bruta"], ["to erode", "corroer"], ["franchise (business)", "negócio principal, base de receita"], ["bind", "impasse, aperto"], ["to underinvest", "investir menos que o necessário"], ["to displace", "substituir, deslocar"], ["to compound", "agravar"], ["to shed jobs", "cortar empregos"], ["to capture profits", "capturar os lucros"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: empresas líderes devem canibalizar o próprio produto mais lucrativo antes que um concorrente o faça? Use o caso da Kodak e um exemplo atual (por exemplo, bancos tradicionais diante de bancos digitais).</p><p>Considere ao menos um contra-argumento e conclua com uma recomendação clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should market leaders cannibalize their own most profitable product before a competitor does? Use the Kodak case and a current example (for instance, traditional banks facing digital banks).</p><p>Address at least one counterargument and end with a clear recommendation. Use a formal register.</p>` },
      about: "on whether market leaders should cannibalize their own most profitable product before a competitor does",
      ex: [
        [
          ["The author considers the popular image of Kodak ___.", ["comfortable but inaccurate", "accurate and useful", "unfair to digital companies"], "Confortável, mas imprecisa.", "Comfortable but inaccurate."],
          ["Kodak's leadership reacted to Sasson's camera by ___.", ["recognizing its long-term threat", "ignoring it completely", "launching it immediately"], "Reconheceu a ameaça de longo prazo.", "It recognized the long-term threat."],
          ["Kodak's patent portfolio later ___.", ["generated substantial licensing income", "was worthless", "was stolen by rivals"], "Gerou receita de licenciamento.", "It generated licensing income."],
          ["According to Christensen's theory, managers underinvest in disruptive technologies because ___.", ["they focus on their most profitable customers and products", "they are lazy", "regulators forbid it"], "Alocam recursos ao que é mais lucrativo hoje.", "They allocate resources to what is most profitable now."],
          ["The text says digital photography also eliminated ___.", ["much of the printing and processing business", "the need for lenses", "social networks"], "A impressão e a revelação.", "Printing and processing."],
          ["The \"enduring lesson\" is that waiting for a technology to become profitable ___.", ["usually lets others capture the profits", "is always the safest strategy", "guarantees success"], "Outros capturam os lucros antes.", "Others capture the profits first."]
        ],
        { lines: [
            "It has become customary to invoke Kodak [[1]] an established company is accused of complacency.",
            "Its inaccuracy is precisely [[2]] makes the case instructive.",
            "Its difficulty lay [[3]] the economics and incentives of the business.",
            "Its implications were not lost [[4]] Kodak's leadership.",
            "Film yielded gross margins that digital hardware could [[5]] match.",
            "Kodak's executives were not irrational; they were responding sensibly to the incentives in front [[6]] them.",
            "Digital photography did not [[7]] replace film; it eliminated printing and processing.",
            "By 2012, it had shed most [[8]] the jobs it supported at its peak."
          ],
          answers: { 1: ["whenever", "when"], 2: "what", 3: "in", 4: "on", 5: "never", 6: "of", 7: ["merely", "simply", "just", "only"], 8: "of" },
          why: {
            1: ["Whenever — sempre que.", "Whenever."],
            2: ["What = the thing that.", "What = the thing that."],
            3: ["Lie in — residir em.", "Lie in."],
            4: ["Be lost on someone — passar despercebido por alguém.", "Be lost on someone."],
            5: ["Could never — jamais poderia.", "Could never."],
            6: ["In front of.", "In front of."],
            7: ["Not merely X; Y — não apenas.", "Not merely X; Y."],
            8: ["Most of.", "Most of."]
          } },
        { lines: [
            "Kodak is often accused of [[1]].",
            "The first digital camera was [[2]] but important.",
            "Kodak's patents generated substantial [[3]] income.",
            "Digital success [[4]] the film franchise.",
            "Managers [[5]] in disruptive technologies.",
            "The smartphone absorbed the camera, [[6]] an entire product category."
          ],
          hint: { 1: "COMPLACENT", 2: "CRUDELY", 3: "LICENSE", 4: "EROSION", 5: "INVEST", 6: "COLLAPSE" },
          answers: { 1: "complacency", 2: "crude", 3: "licensing", 4: ["eroded", "erodes"], 5: ["underinvest", "underinvested"], 6: "collapsing" },
          why: {
            1: ["Substantivo de complacent — complacency.", "Noun from complacent — complacency."],
            2: ["Adjetivo de crudely — crude.", "Adjective from crudely — crude."],
            3: ["Licensing income — receita de licenciamento.", "Licensing income."],
            4: ["Verbo de erosion — erode(d).", "Verb from erosion — erode(d)."],
            5: ["Under- + invest — underinvest.", "Under- + invest — underinvest."],
            6: ["Oração participial — collapsing.", "Participle clause — collapsing."]
          } },
        { lines: [
            ["Kodak's executives understood the implications of the camera.", "LOST", "The implications of the camera were [[1]] Kodak's executives."],
            ["Digital hardware could never achieve margins as high as film's.", "MATCH", "Digital hardware could never [[2]] margins."],
            ["Every digital success weakened the business that paid for the company.", "ERODED", "Every digital success [[3]] that funded the company."],
            ["The executives acted sensibly, and that is exactly the problem.", "PRECISELY", "The executives acted sensibly, which [[4]] problem."],
            ["Someone else will usually have taken the profits already.", "CAPTURED", "Someone else will usually [[5]] the profits."]
          ],
          answers: {
            1: ["not lost on"],
            2: ["match film's gross"],
            3: ["eroded the franchise", "eroded the business"],
            4: ["is precisely the"],
            5: ["have already captured"]
          },
          why: {
            1: ["Not lost on — não passou despercebido por.", "Not lost on — understood by."],
            2: ["Match — igualar.", "Match — equal."],
            3: ["Erode — corroer.", "Erode — wear away."],
            4: ["Which is precisely the — que é exatamente o.", "Which is precisely the."],
            5: ["Future perfect — will have already captured.", "Future perfect — will have already captured."]
          } }
      ]
    }
  }
};
