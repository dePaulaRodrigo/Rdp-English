export default {
  set: "gotthard-tunnel", area: "engenharia", icon: "🚆", order: 761, year: 2016,
  title: "Under Two Kilometers of Rock",
  sub: { pt: "O Túnel de Base do São Gotardo, o mais longo túnel ferroviário do mundo (Suíça, 2016)", en: "The Gotthard Base Tunnel, the world's longest railway tunnel (Switzerland, 2016)" },
  sum: { pt: "Em 1º de junho de 2016, depois de 17 anos de obras, a Suíça inaugurou o Túnel de Base do São Gotardo: 57 quilômetros sob os Alpes, com até 2.300 metros de rocha por cima. O texto explica por que o país decidiu construir um túnel plano e profundo, como as máquinas tuneladoras enfrentaram rochas quentes e instáveis, e o que a obra mudou no transporte de cargas entre o norte e o sul da Europa.", en: "On 1 June 2016, after 17 years of work, Switzerland opened the Gotthard Base Tunnel: 57 kilometers under the Alps, with up to 2,300 meters of rock above it. The text explains why the country decided to build a flat, deep tunnel, how tunnel boring machines dealt with hot and unstable rock, and what the project changed in freight transport between northern and southern Europe." },
  tags: ["engineering", "engenharia", "tunnel", "túnel", "Gotthard", "São Gotardo", "Switzerland", "Suíça", "railway", "ferrovia", "Alps", "Alpes", "tunnel boring machine", "tuneladora", "freight", "carga"],
  pro: "engineer",
  about: "about the Gotthard Base Tunnel",
  vocabCheck: "Check my engineering vocabulary: tell me if any term would sound wrong or unusual to an English-speaking civil engineer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an engineering magazine feature would phrase them.",
  sources: [
    ["Swiss Federal Department of Foreign Affairs — New Rail Link through the Alps: facts and figures (2016, PDF)", "https://www.eda.admin.ch/content/dam/PRS-Web/en/dokumente/gottardo2016-fact-figures_EN.pdf"],
    ["Swiss Confederation — The Gotthard Base Tunnel (PDF)", "https://www.newsd.admin.ch/newsd/message/attachments/39644.pdf"],
    ["UIC — The world's longest and deepest railway tunnel officially inaugurated (2016)", "https://uic.org/com/enews/nr/502/article/the-world-s-longest-and-deepest-railway-tunnel-officially-inaugurated-in"],
    ["Euronews — The Gotthard Base Tunnel: a project of unprecedented scale (2016)", "https://www.euronews.com/2016/05/31/the-gotthard-base-tunnel-a-project-of-unprecedented-scale"],
  ],
  levels: {
    A2: {
      text: `
<h2>The longest railway tunnel in the world</h2>
<p>The Alps are high mountains in the middle of Europe. For centuries, they were a big problem for travelers. In Switzerland, people built roads over the mountains and, in 1882, a railway tunnel 15 kilometers long. Its construction was very dangerous, and 177 workers died.</p>
<p>In 2016, Switzerland opened a new tunnel: the Gotthard Base Tunnel. It is 57 kilometers long — the longest railway tunnel in the world. It goes through the bottom of the mountains, not the top. In some places, there are 2,300 meters of rock above the trains.</p>
<p>The work took 17 years. Four giant machines, called tunnel boring machines, dug through the rock. Inside the mountain, the rock was very hot, up to 45 °C. Engineers had to cool the tunnel for the workers.</p>
<p>Why did Switzerland build it? First, trains can now cross the Alps faster, without going up and down. Second, the Swiss want to move goods from trucks to trains, to protect the mountains from pollution and traffic. In 1992, Swiss voters said yes to the project.</p>`,
      vocab: [["mountain", "montanha"], ["traveler", "viajante"], ["railway", "ferrovia"], ["tunnel", "túnel"], ["construction", "construção"], ["dangerous", "perigoso"], ["worker", "trabalhador"], ["to go through", "atravessar"], ["rock", "rocha"], ["giant", "gigante"], ["to dig", "cavar, escavar"], ["to cool", "resfriar"], ["to cross", "atravessar"], ["goods", "mercadorias"], ["truck", "caminhão"], ["pollution", "poluição"], ["voter", "eleitor"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: qual é o tamanho do túnel? Quais foram as dificuldades da obra? Por que a Suíça construiu o túnel?</p><p>Use superlativos e o passado: <i>the longest, took, dug, wanted</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: how long is the tunnel? What were the difficulties of the work? Why did Switzerland build the tunnel?</p><p>Use superlatives and the past: <i>the longest, took, dug, wanted</i>.</p>` },
      ex: [
        [
          ["The Gotthard Base Tunnel is ___ long.", ["57 kilometers", "15 kilometers", "2,300 kilometers"], "57 km.", "57 km."],
          ["The tunnel goes through ___ of the mountains.", ["the bottom", "the top", "the side"], "Pela base das montanhas.", "Through the bottom of the mountains."],
          ["The construction took ___.", ["17 years", "7 years", "70 years"], "17 anos.", "17 years."],
          ["Inside the mountain, the rock was very ___.", ["hot", "cold", "soft"], "Muito quente, até 45 °C.", "Very hot, up to 45 °C."],
          ["One reason for the tunnel is to move goods from trucks to ___.", ["trains", "planes", "ships"], "Dos caminhões para os trens.", "From trucks to trains."]
        ],
        [
          ["A long hole under a mountain for trains or cars is a ___.", ["tunnel", "bridge", "road"], "Tunnel — túnel.", "Tunnel."],
          ["Very, very big is ___.", ["giant", "dangerous", "hot"], "Giant — gigante.", "Giant."],
          ["To make a hole in the ground is to ___.", ["dig", "cool", "cross"], "Dig — escavar.", "Dig."],
          ["Things that companies sell and transport are ___.", ["goods", "voters", "rocks"], "Goods — mercadorias.", "Goods."],
          ["Dirty air and water are a kind of ___.", ["pollution", "construction", "traffic"], "Pollution — poluição.", "Pollution."]
        ],
        { lines: [
            "The Alps are high [[1]] in the middle of Europe.",
            "In 2016, Switzerland opened the longest railway [[2]] in the world.",
            "Giant machines [[3]] through the rock for 17 years.",
            "Inside the mountain, the [[4]] was very hot.",
            "The Swiss want to move [[5]] from trucks to trains to reduce [[6]]."
          ],
          bank: ["mountains", "tunnel", "dug", "rock", "goods", "pollution", "rivers", "slept", "money"],
          answers: { 1: "mountains", 2: "tunnel", 3: "dug", 4: "rock", 5: "goods", 6: "pollution" },
          why: {
            1: ["Mountains — montanhas.", "Mountains."],
            2: ["Railway tunnel — túnel ferroviário.", "Railway tunnel."],
            3: ["Dig, dug — escavar (irregular).", "Dig, dug (irregular)."],
            4: ["Rock — rocha.", "Rock."],
            5: ["Goods — mercadorias.", "Goods."],
            6: ["Reduce pollution — reduzir a poluição.", "Reduce pollution."]
          } },
        { id: "superlatives", title: "The Longest, the Deepest",
          ipt: "Escolha a forma certa do superlativo.",
          ien: "Choose the correct superlative form.",
          lines: [
            "It is [[1]] railway tunnel in the world.",
            "It is also [[2]] railway tunnel: 2,300 meters under the rock.",
            "The [[3]] part of the tunnel is only 550 meters above sea level.",
            "For workers, the heat was one of [[4]] problems.",
            "The trains are [[5]] way to cross the Alps today."
          ],
          opts: { 1: ["the longest", "the most long", "longer"], 2: ["the deepest", "the most deep", "deeper"], 3: ["highest", "most high", "higher"], 4: ["the biggest", "the most big", "the bigest"], 5: ["the fastest", "the most fast", "faster"] },
          answers: { 1: "the longest", 2: "the deepest", 3: "highest", 4: "the biggest", 5: "the fastest" },
          why: {
            1: ["Long — the longest.", "Long — the longest."],
            2: ["Deep — the deepest.", "Deep — the deepest."],
            3: ["The highest (o the já está na frase).", "The highest (the is already in the sentence)."],
            4: ["Big — the biggest (dobra o g).", "Big — the biggest (double g)."],
            5: ["Fast — the fastest.", "Fast — the fastest."]
          } }
      ]
    },
    B1: {
      text: `
<h2>A flat railway through the Alps</h2>
<p>For more than a century, trains crossing the Swiss Alps had to climb. The first Gotthard railway tunnel, opened in 1882, lies more than 1,100 meters above sea level, and the lines leading to it are steep and full of curves. Heavy freight trains needed extra locomotives, and speeds were low.</p>
<p>The solution was a "base tunnel" — a tunnel at the foot of the mountains, almost flat. In a referendum in 1992, Swiss voters approved a program of new rail links through the Alps, and in 1999 work began on the Gotthard Base Tunnel. When it opened on 1 June 2016, it became the longest railway tunnel in the world, at 57 kilometers, and the deepest, with up to 2,300 meters of rock above it. Its highest point is only about 550 meters above sea level.</p>
<p>The tunnel is actually two single-track tubes, connected every 325 meters by cross passages, so passengers can escape to the other tube in an emergency. Including access tunnels and shafts, the system measures about 152 kilometers. Four tunnel boring machines excavated most of the rock, while explosives were used in difficult zones. The workers faced rock temperatures of around 45 °C and zones of crushed rock that could collapse. Tragically, nine workers died during construction.</p>
<p>Passenger trains can now travel through the tunnel at up to 250 km/h, and journeys between Zurich and Milan have become significantly shorter. Above all, the tunnel supports Switzerland's policy of moving freight from roads to railways, protecting the fragile Alpine environment from the noise and pollution of hundreds of thousands of trucks.</p>`,
      vocab: [["to climb", "subir"], ["above sea level", "acima do nível do mar"], ["steep", "íngreme"], ["curve", "curva"], ["freight train", "trem de carga"], ["locomotive", "locomotiva"], ["base tunnel", "túnel de base"], ["referendum", "plebiscito, referendo"], ["to approve", "aprovar"], ["single-track", "de via única"], ["tube", "galeria, tubo"], ["cross passage", "galeria de ligação"], ["to escape", "fugir, escapar"], ["shaft", "poço (vertical)"], ["tunnel boring machine", "tuneladora (TBM)"], ["explosives", "explosivos"], ["crushed rock", "rocha fragmentada"], ["to collapse", "desabar"], ["fragile", "frágil"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, a diferença entre o túnel antigo e o túnel de base, e por que um túnel plano é melhor para trens de carga. Termine com a sua opinião: o Brasil deveria investir mais em ferrovias para transportar cargas? Por quê?</p><p>Dica: use conectores como <i>while, because, as a result, in my opinion</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, the difference between the old tunnel and the base tunnel, and why a flat tunnel is better for freight trains. End with your opinion: should Brazil invest more in railways to transport freight? Why?</p><p>Tip: use linking words such as <i>while, because, as a result, in my opinion</i>.</p>` },
      ex: [
        [
          ["The old Gotthard tunnel lies more than ___ meters above sea level.", ["1,100", "550", "2,300"], "Mais de 1.100 m.", "More than 1,100 m."],
          ["Swiss voters approved the program in ___.", ["1992", "1999", "2016"], "Em 1992.", "In 1992."],
          ["The tunnel's highest point is about ___ meters above sea level.", ["550", "1,100", "2,300"], "Cerca de 550 m.", "About 550 m."],
          ["The cross passages allow passengers to ___.", ["escape to the other tube", "change trains", "see the mountains"], "Fugir para a outra galeria.", "Escape to the other tube."],
          ["The main policy goal of the tunnel is to ___.", ["move freight from roads to railways", "build more highways", "close the old railway"], "Levar cargas das estradas para os trilhos.", "Move freight from road to rail."]
        ],
        { title: "Engineering Vocabulary in Context",
          lines: [
            "The old lines are [[1]] and full of curves.",
            "Heavy freight trains needed extra [[2]].",
            "The new tunnel is made of two single-track [[3]].",
            "Including access tunnels and [[4]], the system is 152 km long.",
            "Four tunnel boring machines [[5]] most of the rock.",
            "In some zones, crushed rock could [[6]]."
          ],
          bank: ["steep", "locomotives", "tubes", "shafts", "excavated", "collapse", "flat", "drivers", "explode"],
          answers: { 1: "steep", 2: "locomotives", 3: "tubes", 4: "shafts", 5: "excavated", 6: "collapse" },
          why: {
            1: ["Steep — íngreme.", "Steep."],
            2: ["Locomotives — locomotivas.", "Locomotives."],
            3: ["Tubes — galerias.", "Tubes."],
            4: ["Shafts — poços.", "Shafts."],
            5: ["Excavate — escavar.", "Excavate."],
            6: ["Collapse — desabar.", "Collapse."]
          } },
        { lines: [
            "The new tunnel is almost [[1]] flat.",
            "Swiss voters gave their [[2]] in 1992.",
            "Cross passages are essential for passenger [[3]].",
            "The [[4]] of the rock took 17 years.",
            "Journeys between Zurich and Milan are [[5]] shorter.",
            "The Alpine environment is very [[6]]."
          ],
          hint: { 1: "COMPLETE", 2: "APPROVE", 3: "SAFE", 4: "EXCAVATE", 5: "SIGNIFICANCE", 6: "FRAGILITY" },
          answers: { 1: "completely", 2: "approval", 3: "safety", 4: "excavation", 5: "significantly", 6: "fragile" },
          why: {
            1: ["Advérbio — completely.", "Adverb — completely."],
            2: ["Substantivo de approve — approval.", "Noun from approve — approval."],
            3: ["Substantivo de safe — safety.", "Noun from safe — safety."],
            4: ["Substantivo de excavate — excavation.", "Noun from excavate — excavation."],
            5: ["Significance → significant → significantly.", "Significance → significant → significantly."],
            6: ["Adjetivo de fragility — fragile.", "Adjective from fragility — fragile."]
          } },
        [
          ["The need for extra locomotives on the old line shows that ___.", ["climbing was costly and slow", "trains were too light", "the tunnel was too long"], "Subir era caro e lento.", "Climbing was costly and slow."],
          ["The referendum suggests that the project ___.", ["had democratic support", "was imposed by Europe", "was secret"], "Teve apoio democrático.", "It had democratic support."],
          ["Building two tubes instead of one is mainly about ___.", ["safety", "decoration", "lower costs"], "Segurança.", "Safety."],
          ["The last paragraph suggests the tunnel is about ___ as much as transport.", ["the environment", "tourism", "military defense"], "Também é questão ambiental.", "It is about the environment too."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Engineering at the foot of the Alps</h2>
<p>The logic of a base tunnel is simple; its execution is not. Instead of climbing towards a summit tunnel, as the 19th-century Gotthard line does, a base tunnel crosses a mountain range at roughly valley level, allowing trains to run on gradients so gentle that heavy freight can be hauled by a single locomotive and passenger trains can reach high speeds. The price is depth and length: the Gotthard Base Tunnel, opened on 1 June 2016 after 17 years of construction, runs for 57 kilometers beneath up to 2,300 meters of rock, making it the world's longest and deepest railway tunnel.</p>
<p>The project formed the centerpiece of Switzerland's New Rail Link through the Alps, approved by referendum in 1992. To shorten the construction period, the tunnel was driven simultaneously from several points: the two portals at Erstfeld and Bodio and three intermediate access points at Amsteg, Sedrun and Faido, the last two reached by long access tunnels and, at Sedrun, by 800-meter vertical shafts. Around 80% of the excavation was carried out by four gripper tunnel boring machines, the remainder by drill-and-blast methods in zones where the geology was too variable for mechanized boring.</p>
<p>That geology posed the greatest risks. Engineers had to anticipate squeezing rock, which deforms under enormous pressure and can crush tunnel supports, as well as faults filled with loose, water-bearing material. Rock temperatures approached 45 °C, requiring extensive cooling systems to keep working conditions tolerable. Survey accuracy was equally demanding: when the final breakthrough occurred in 2010, the two headings met with deviations of only a few centimeters.</p>
<p>The operational design reflects lessons from earlier Alpine tunnel fires. Two single-track tubes, linked by cross passages every 325 meters, and two multifunction stations with emergency stops allow passengers to reach a safe tube within minutes. The tunnel's value, however, is ultimately judged by policy outcomes: whether, together with the Ceneri Base Tunnel completed in 2020, it shifts a decisive share of trans-Alpine freight from road to rail.</p>`,
      vocab: [["execution", "execução"], ["summit tunnel", "túnel de cume"], ["mountain range", "cordilheira"], ["gradient", "rampa, inclinação"], ["to haul", "rebocar, puxar"], ["centerpiece", "peça central"], ["to drive (a tunnel)", "escavar (um túnel)"], ["portal", "emboque, portal"], ["intermediate access point", "frente intermediária de ataque"], ["gripper TBM", "tuneladora de garra (gripper)"], ["drill-and-blast", "perfuração e detonação"], ["mechanized boring", "escavação mecanizada"], ["squeezing rock", "rocha expansiva (que se deforma)"], ["tunnel support", "suporte do túnel"], ["fault", "falha geológica"], ["water-bearing", "com água (aquífero)"], ["survey accuracy", "precisão topográfica"], ["breakthrough", "ruptura final (encontro das frentes)"], ["heading", "frente de escavação"], ["multifunction station", "estação multifuncional"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo técnico curto, as vantagens de um túnel de base e os principais riscos geológicos da obra.</li><li>Discuta: um investimento desse tamanho só se justifica se mudar de fato o transporte de cargas? Que indicadores você usaria para avaliar o sucesso do túnel?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a short technical article, the advantages of a base tunnel and the main geological risks of the project.</li><li>Discuss: is an investment of this size justified only if it really changes freight transport? Which indicators would you use to assess the tunnel's success?</li></ol>` },
      ex: [
        [
          ["The main advantage of a base tunnel is that ___.", ["trains can run on very gentle gradients", "it is shorter than a summit tunnel", "it is cheaper to build"], "Rampas muito suaves.", "Very gentle gradients."],
          ["The tunnel was driven from several points in order to ___.", ["shorten the construction period", "reduce safety risks for passengers", "use fewer machines"], "Para encurtar o prazo.", "To shorten the construction period."],
          ["Drill-and-blast methods were used where ___.", ["the geology was too variable", "the rock was too hot", "the shafts were deep"], "Onde a geologia variava demais.", "Where geology was too variable."],
          ["Squeezing rock is dangerous because it ___.", ["can crush tunnel supports", "contains explosives", "is very hot"], "Pode esmagar os suportes.", "It can crush supports."],
          ["According to the last paragraph, the tunnel's value is ultimately judged by ___.", ["policy outcomes on freight", "its length", "its safety stations"], "Pelos resultados na política de cargas.", "By freight policy outcomes."]
        ],
        { lines: [
            "The logic of a base tunnel is simple; its execution is [[1]].",
            "Trains run on gradients so gentle [[2]] heavy freight needs only one locomotive.",
            "The price is depth and length: the tunnel runs [[3]] up to 2,300 meters of rock.",
            "The tunnel was driven simultaneously [[4]] several points.",
            "Around 80% of the excavation was carried [[5]] by four machines.",
            "Rock temperatures approached 45 °C, [[6]] extensive cooling systems.",
            "The two headings met [[7]] deviations of only a few centimeters.",
            "The question is [[8]] the tunnel shifts freight from road to rail."
          ],
          answers: { 1: "not", 2: "that", 3: "beneath", 4: "from", 5: "out", 6: "requiring", 7: "with", 8: "whether" },
          why: {
            1: ["Elipse: is not (simple).", "Ellipsis: is not (simple)."],
            2: ["So + adjetivo + that.", "So + adjective + that."],
            3: ["Beneath — sob.", "Beneath — under."],
            4: ["From several points — a partir de vários pontos.", "From several points."],
            5: ["Carry out — realizar.", "Carry out."],
            6: ["Oração participial — requiring.", "Participle clause — requiring."],
            7: ["With deviations — com desvios.", "With deviations."],
            8: ["Whether — se.", "Whether."]
          } },
        { lines: [
            "Gradients in the tunnel are [[1]] gentle.",
            "The project was the [[2]] of the program.",
            "Mechanized boring was [[3]] in some zones.",
            "Loose material in faults can be very [[4]].",
            "Cooling kept working conditions [[5]].",
            "The [[6]] of the survey was remarkable."
          ],
          hint: { 1: "REMARK", 2: "CENTER", 3: "POSSIBLE", 4: "STABLE", 5: "TOLERATE", 6: "ACCURATE" },
          answers: { 1: "remarkably", 2: "centerpiece", 3: "impossible", 4: "unstable", 5: "tolerable", 6: "accuracy" },
          why: {
            1: ["Remark → remarkable → remarkably.", "Remark → remarkable → remarkably."],
            2: ["Substantivo composto — centerpiece.", "Compound noun — centerpiece."],
            3: ["Im- + possible — impossible.", "Im- + possible — impossible."],
            4: ["Un- + stable — unstable.", "Un- + stable — unstable."],
            5: ["Tolerate + -able — tolerable.", "Tolerate + -able — tolerable."],
            6: ["Substantivo de accurate — accuracy.", "Noun from accurate — accuracy."]
          } },
        { lines: [
            ["Gradients are so gentle that one locomotive can haul heavy freight.", "ENOUGH", "Gradients are gentle [[1]] locomotive to haul heavy freight."],
            ["Construction began at several points at the same time.", "SIMULTANEOUSLY", "The tunnel was driven [[2]] points."],
            ["Four machines did around 80% of the excavation.", "CARRIED", "Around 80% of the excavation [[3]] four machines."],
            ["The headings met, and the deviation was only a few centimeters.", "WITH", "The headings met [[4]] a few centimeters."],
            ["It is not yet clear if the tunnel will shift freight to rail.", "WHETHER", "It is not yet clear [[5]] shift freight to rail."]
          ],
          answers: {
            1: ["enough for a single", "enough for one"],
            2: ["simultaneously from several"],
            3: ["was carried out by"],
            4: ["with deviations of only", "with a deviation of only", "with deviations of just"],
            5: ["whether the tunnel will"]
          },
          why: {
            1: ["Adjetivo + enough for + objeto + to.", "Adjective + enough for + object + to."],
            2: ["Simultaneously from.", "Simultaneously from."],
            3: ["Passiva de carry out.", "Passive of carry out."],
            4: ["With deviations of.", "With deviations of."],
            5: ["Whether + sujeito + verbo.", "Whether + subject + verb."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The Gotthard Base Tunnel as infrastructure and as policy</h2>
<p>Megaprojects are often justified by the superlatives they generate, and the Gotthard Base Tunnel generated several. Opened on 1 June 2016, it is, at 57 kilometers, the longest railway tunnel in the world and, with a maximum overburden of about 2,300 meters, the deepest. Yet its significance lies less in records than in the coherence between an engineering concept and a political commitment that Swiss voters ratified repeatedly — in the 1992 vote on new Alpine rail links and in a 1994 constitutional provision mandating the transfer of trans-Alpine freight from road to rail.</p>
<p>The engineering concept is that of the flat railway. By crossing the Alps at an apex of roughly 550 meters, the base tunnel eliminates the ramps that constrained the 1882 summit line, permitting heavier, longer freight trains with fewer locomotives and passenger speeds of up to 250 km/h. Delivering that alignment through the heart of the massif required a construction strategy calibrated to geological uncertainty. The tunnel was attacked from five sites, two portals and three intermediate points, to shorten the schedule and to distribute risk. Four gripper tunnel boring machines excavated most of the length, while drill-and-blast advance handled zones — notably the squeezing rock of the Tavetsch intermediate massif near Sedrun — where convergence of the excavated profile demanded yielding support systems capable of accommodating deformation rather than resisting it outright. Rock temperatures near 45 °C, water ingress along fault zones and the logistics of removing some 28 million tonnes of excavated material compounded the difficulty.</p>
<p>Safety design embodies the lessons of the catastrophic road-tunnel fires at Mont Blanc and Gotthard around the turn of the century. Twin single-track tubes linked at 325-meter intervals, two emergency stop stations with ventilation capable of controlling smoke, and the separation of opposing traffic reduce the probability that a single incident escalates. The resilience of the system has nonetheless been tested: a freight derailment in 2023 damaged one tube severely enough to restrict operations for about a year, a reminder that redundancy mitigates rather than eliminates operational risk.</p>
<p>Whether the investment, on the order of 12 billion Swiss francs, fulfills its rationale depends on outcomes beyond the tunnel itself — complementary works such as the Ceneri Base Tunnel, the capacity of access lines in neighboring countries and the pricing of road haulage. The Gotthard is, in this sense, less a solitary monument than a component of a corridor, and its success is measured not in kilometers but in the share of freight that no longer crosses the Alps by truck.</p>`,
      vocab: [["megaproject", "megaprojeto"], ["superlative", "superlativo, recorde"], ["overburden", "cobertura de rocha"], ["coherence", "coerência"], ["to ratify", "ratificar"], ["constitutional provision", "dispositivo constitucional"], ["to mandate", "determinar, exigir"], ["apex", "ponto mais alto"], ["ramp", "rampa"], ["alignment", "traçado"], ["massif", "maciço (montanhoso)"], ["to calibrate", "calibrar"], ["convergence", "convergência (fechamento do perfil escavado)"], ["yielding support", "suporte deformável"], ["outright", "totalmente, de frente"], ["water ingress", "infiltração de água"], ["to compound", "agravar"], ["to embody", "incorporar, encarnar"], ["to escalate", "agravar-se, escalar"], ["resilience", "resiliência"], ["derailment", "descarrilamento"], ["road haulage", "transporte rodoviário de cargas"], ["corridor", "corredor"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: megaprojetos de infraestrutura devem ser avaliados pela grandiosidade técnica ou pelos resultados de política pública que produzem? Use o túnel do São Gotardo como exemplo principal.</p><p>Apresente os dois lados, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should infrastructure megaprojects be judged by their technical grandeur or by the public policy outcomes they produce? Use the Gotthard tunnel as your main example.</p><p>Present both sides, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on how infrastructure megaprojects should be judged",
      ex: [
        [
          ["According to the first paragraph, the tunnel's significance lies mainly in ___.", ["the coherence between engineering and political commitment", "its world records", "its cost"], "Coerência entre engenharia e compromisso político.", "Coherence between engineering and political commitment."],
          ["The 1994 constitutional provision required ___.", ["moving trans-Alpine freight from road to rail", "building new highways", "closing the old tunnel"], "Transferir cargas da estrada para o trilho.", "Moving freight from road to rail."],
          ["Yielding support systems were needed because the rock ___.", ["deformed under pressure", "was too hot", "contained water only"], "A rocha se deformava.", "The rock deformed."],
          ["The tunnel's safety design was influenced by ___.", ["earlier road-tunnel fires", "the 2023 derailment", "the Panama Canal"], "Incêndios anteriores em túneis rodoviários.", "Earlier road-tunnel fires."],
          ["The 2023 derailment showed that redundancy ___.", ["reduces but does not eliminate risk", "eliminates all risk", "is unnecessary"], "Mitiga, não elimina.", "It mitigates rather than eliminates."],
          ["The final paragraph presents the tunnel as ___.", ["part of a wider corridor", "a solitary monument", "a failed investment"], "Componente de um corredor.", "A component of a corridor."]
        ],
        { lines: [
            "Megaprojects are often justified [[1]] the superlatives they generate.",
            "Its significance lies less in records [[2]] in coherence.",
            "The tunnel eliminates the ramps that constrained the 1882 line, [[3]] heavier trains.",
            "The tunnel was attacked [[4]] five sites.",
            "Supports had to accommodate deformation rather than resist it [[5]].",
            "Twin tubes are linked [[6]] 325-meter intervals.",
            "The investment was [[7]] the order of 12 billion Swiss francs.",
            "Its success is measured not in kilometers [[8]] in the share of freight."
          ],
          answers: { 1: "by", 2: "than", 3: "permitting", 4: "from", 5: "outright", 6: "at", 7: "on", 8: "but" },
          why: {
            1: ["Justify by — justificar por.", "Justify by."],
            2: ["Less X than Y.", "Less X than Y."],
            3: ["Oração participial — permitting.", "Participle clause — permitting."],
            4: ["From five sites.", "From five sites."],
            5: ["Outright — de forma total.", "Outright — completely."],
            6: ["At intervals — a intervalos.", "At intervals."],
            7: ["On the order of — na ordem de.", "On the order of."],
            8: ["Not X but Y.", "Not X but Y."]
          } },
        { lines: [
            "Voters [[1]] the program in 1992.",
            "The constitution [[2]] a transfer of freight to rail.",
            "Supports had to be [[3]], not rigid.",
            "Water [[4]] along fault zones complicated the work.",
            "The [[5]] of the system was tested in 2023.",
            "The tunnel is part of a [[6]] approach to Alpine transport."
          ],
          hint: { 1: "RATIFICATION", 2: "MANDATORY", 3: "YIELD", 4: "INGRESS", 5: "RESILIENT", 6: "COMPLEMENT" },
          answers: { 1: "ratified", 2: "mandated", 3: "yielding", 4: "ingress", 5: "resilience", 6: "complementary" },
          why: {
            1: ["Verbo de ratification, no passado — ratified.", "Verb from ratification, past — ratified."],
            2: ["Verbo mandate, no passado — mandated.", "Verb mandate, past — mandated."],
            3: ["Adjetivo em -ING — yielding.", "Adjective in -ING — yielding."],
            4: ["Substantivo — ingress (infiltração).", "Noun — ingress."],
            5: ["Substantivo de resilient — resilience.", "Noun from resilient — resilience."],
            6: ["Adjetivo de complement — complementary.", "Adjective from complement — complementary."]
          } },
        { lines: [
            ["Its significance comes more from coherence than from records.", "LIES", "Its significance [[1]] records than in coherence."],
            ["Crossing at a low apex removes the ramps of the old line.", "ELIMINATES", "Crossing at a low apex [[2]] of the old line."],
            ["The support had to accept deformation instead of resisting it.", "RATHER", "The support had to accommodate deformation [[3]] it."],
            ["Redundancy reduces operational risk but does not remove it.", "MITIGATES", "Redundancy [[4]] eliminates operational risk."],
            ["We measure its success by the share of freight, not by kilometers.", "MEASURED", "Its success [[5]] kilometers but in the share of freight."]
          ],
          answers: {
            1: ["lies less in"],
            2: ["eliminates the ramps"],
            3: ["rather than resisting", "rather than resist"],
            4: ["mitigates rather than"],
            5: ["is measured not in"]
          },
          why: {
            1: ["Lie less in X than in Y.", "Lie less in X than in Y."],
            2: ["Eliminate + objeto.", "Eliminate + object."],
            3: ["Rather than + -ing/verbo.", "Rather than + -ing/verb."],
            4: ["X rather than Y.", "X rather than Y."],
            5: ["Passiva + not in X but in Y.", "Passive + not in X but in Y."]
          } }
      ]
    }
  }
};
