export default {
  set: "panama-expansion", area: "engenharia", icon: "🚢", order: 781, year: 2016,
  title: "A Third Lane Between Two Oceans",
  sub: { pt: "A ampliação do Canal do Panamá e as novas eclusas (2016)", en: "The Panama Canal expansion and its new locks (2016)" },
  sum: { pt: "Em 26 de junho de 2016, depois de nove anos de obras, o Canal do Panamá inaugurou um novo conjunto de eclusas, capaz de receber navios muito maiores do que os do canal original de 1914. O texto explica como funcionam as eclusas, como as bacias de economia de água reaproveitam 60% da água de cada passagem e por que a seca de 2023 mostrou que a maior limitação do canal pode ser a chuva.", en: "On 26 June 2016, after nine years of work, the Panama Canal opened a new set of locks able to take ships much larger than those of the original 1914 canal. The text explains how the locks work, how water-saving basins reuse 60% of the water from each transit and why the 2023 drought showed that the canal's biggest limit may be rain." },
  tags: ["engineering", "engenharia", "Panama Canal", "Canal do Panamá", "locks", "eclusas", "shipping", "navegação", "Neopanamax", "water", "água", "drought", "seca", "logistics", "logística"],
  pro: "engineer",
  about: "about the Panama Canal expansion",
  vocabCheck: "Check my engineering vocabulary: tell me if any term would sound wrong or unusual to an English-speaking civil or hydraulic engineer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an engineering or logistics report would phrase them.",
  sources: [
    ["Panama Canal Authority — Inaugural transit of the expanded Panama Canal begins (2016)", "https://pancanal.com/en/inaugural-transit-of-the-expanded-panama-canal-begins/"],
    ["Panama Canal Authority — Game changer: inauguration of the expanded Panama Canal ushers in new era of global trade (2016)", "https://pancanal.com/en/game-changer-inauguration-of-the-expanded-panama-canal-ushers-in-new-era-of-global-trade/"],
    ["Al Jazeera — First vessel passes through expanded Panama Canal (2016)", "https://www.aljazeera.com/economy/2016/6/26/first-vessel-passes-through-expanded-panama-canal"],
    ["Panama Canal Authority — Anniversary of the expansion", "https://pancanal.com/en/?p=39147"],
  ],
  levels: {
    A2: {
      text: `
<h2>Bigger ships, bigger locks</h2>
<p>The Panama Canal is a waterway that connects the Atlantic Ocean and the Pacific Ocean. It opened in 1914. Before the canal, ships from New York to California had to travel around South America. The canal made the trip thousands of kilometers shorter.</p>
<p>But there is a problem: the middle of Panama is higher than the oceans. So the canal uses <b>locks</b>, big boxes of water with gates. A ship goes into a lock, the gates close, and water comes in to lift the ship up, like an elevator. On the other side, other locks take the ship down again.</p>
<p>Over the years, ships became bigger and bigger. Many modern ships were too big for the old locks. So Panama decided to build new, larger locks. In 2006, the people of Panama voted yes to the project. The work started in 2007, and the new locks opened on 26 June 2016. Now ships that carry about three times more containers can use the canal.</p>
<p>The canal needs a lot of fresh water from a big lake, Gatun Lake, and that water comes from rain. In 2023, there was very little rain. The canal had to reduce the number of ships for months.</p>`,
      vocab: [["waterway", "via navegável"], ["ocean", "oceano"], ["ship", "navio"], ["around", "ao redor de, contornando"], ["shorter", "mais curto"], ["lock", "eclusa"], ["gate", "comporta, portão"], ["to lift", "levantar"], ["elevator", "elevador"], ["larger", "maior"], ["to vote", "votar"], ["container", "contêiner"], ["fresh water", "água doce"], ["lake", "lago"], ["rain", "chuva"], ["to reduce", "reduzir"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: para que serve o Canal do Panamá? Como funciona uma eclusa? Por que o Panamá construiu novas eclusas?</p><p>Use comparativos: <i>bigger, shorter, larger, more</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what is the Panama Canal for? How does a lock work? Why did Panama build new locks?</p><p>Use comparatives: <i>bigger, shorter, larger, more</i>.</p>` },
      ex: [
        [
          ["The Panama Canal connects the Atlantic Ocean and the ___.", ["Pacific Ocean", "Indian Ocean", "Mediterranean Sea"], "E o Pacífico.", "And the Pacific."],
          ["The canal uses locks because ___.", ["the middle of Panama is higher than the oceans", "the water is salty", "ships are too fast"], "O meio do país é mais alto.", "The middle is higher than the oceans."],
          ["A lock lifts a ship like ___.", ["an elevator", "a crane", "a plane"], "Como um elevador.", "Like an elevator."],
          ["The new locks opened in ___.", ["2016", "1914", "2006"], "Em 2016.", "In 2016."],
          ["In 2023, the canal reduced the number of ships because ___.", ["there was very little rain", "the locks were closed for repairs", "ships were too small"], "Choveu muito pouco.", "There was very little rain."]
        ],
        [
          ["A big box of water with gates that lifts ships is a ___.", ["lock", "lake", "port"], "Lock — eclusa.", "Lock."],
          ["Water that is not salty is ___ water.", ["fresh", "deep", "sea"], "Fresh water — água doce.", "Fresh water."],
          ["To move something up is to ___ it.", ["lift", "reduce", "vote"], "Lift — levantar.", "Lift."],
          ["A large metal box for transporting goods on ships is a ___.", ["container", "gate", "lake"], "Container — contêiner.", "Container."],
          ["Water that falls from the sky is ___.", ["rain", "ocean", "elevator"], "Rain — chuva.", "Rain."]
        ],
        { lines: [
            "The Panama Canal connects two [[1]].",
            "It uses [[2]] to lift ships up and take them down.",
            "Modern ships were too [[3]] for the old locks.",
            "In 2006, the people of Panama [[4]] yes to new locks.",
            "The canal needs a lot of water from Gatun [[5]].",
            "In 2023, there was very little [[6]]."
          ],
          bank: ["oceans", "locks", "big", "voted", "Lake", "rain", "small", "planes", "snow"],
          answers: { 1: "oceans", 2: "locks", 3: "big", 4: "voted", 5: "Lake", 6: "rain" },
          why: {
            1: ["Oceans — oceanos.", "Oceans."],
            2: ["Locks — eclusas.", "Locks."],
            3: ["Too big — grandes demais.", "Too big."],
            4: ["Vote, voted — votar.", "Vote, voted."],
            5: ["Gatun Lake — nome próprio, com maiúscula.", "Gatun Lake (a proper name)."],
            6: ["Rain — chuva.", "Rain."]
          } },
        { id: "too-enough", title: "Too Big or Big Enough?",
          ipt: "Escolha a forma certa: too + adjetivo (demais) ou adjetivo + enough (suficiente).",
          ien: "Choose the correct form: too + adjective (more than necessary) or adjective + enough (sufficient).",
          lines: [
            "Many modern ships were [[1]] for the old locks.",
            "The new locks are [[2]] for much bigger ships.",
            "In 2023, the lake was not [[3]] for all ships.",
            "The old route around South America was [[4]].",
            "Some ships are still [[5]] for the new locks."
          ],
          opts: { 1: ["too big", "big enough", "enough big"], 2: ["big enough", "too big", "enough big"], 3: ["full enough", "too full", "enough full"], 4: ["too long", "long enough", "enough long"], 5: ["too big", "big enough", "too enough"] },
          answers: { 1: "too big", 2: "big enough", 3: "full enough", 4: "too long", 5: "too big" },
          why: {
            1: ["Grandes demais — too big.", "More than possible — too big."],
            2: ["Suficientemente grandes — big enough.", "Sufficient — big enough."],
            3: ["Enough vem depois do adjetivo — full enough.", "Enough comes after the adjective — full enough."],
            4: ["Longa demais — too long.", "Too long."],
            5: ["Grandes demais — too big.", "Too big."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Expanding a century-old canal</h2>
<p>When the Panama Canal opened in 1914, its locks were enormous for the time: about 300 meters long and 33.5 meters wide. For decades, shipbuilders designed vessels to fit them, a size known as "Panamax." But by the 1990s, the largest container ships had become too big, and the canal risked losing business to other routes.</p>
<p>In a national referendum in 2006, more than 75% of Panamanian voters approved a plan to build a third set of locks. Construction began in 2007, and after several delays and disputes about costs, the expanded canal was inaugurated on 26 June 2016. The first ship to use it was the container ship COSCO Shipping Panama, nearly 300 meters long and 48 meters wide.</p>
<p>The new locks, called Agua Clara on the Atlantic side and Cocolí on the Pacific side, are about 427 meters long and 55 meters wide. They can handle "Neopanamax" ships carrying more than 14,000 containers, compared with about 5,000 on the largest ships that fit the old locks. They also work differently. Instead of gates that swing open like doors, they use rolling gates that slide sideways, and ships are guided by tugboats rather than by small locomotives on rails.</p>
<p>The most important innovation concerns water. Each time a ship passes, millions of liters of fresh water from Gatun Lake flow out to the sea. To save water, each lock chamber has three water-saving basins that store part of the water and reuse it, recycling about 60% per transit. This became critical in 2023, when a severe drought lowered the lake so much that the canal had to limit the number and size of ships for many months.</p>`,
      vocab: [["for the time", "para a época"], ["shipbuilder", "construtor naval"], ["vessel", "embarcação"], ["to fit", "caber"], ["route", "rota"], ["to inaugurate", "inaugurar"], ["delay", "atraso"], ["dispute", "disputa"], ["to handle", "atender, operar"], ["to swing open", "abrir girando"], ["rolling gate", "comporta deslizante"], ["to slide", "deslizar"], ["sideways", "para o lado"], ["tugboat", "rebocador"], ["innovation", "inovação"], ["to flow out", "escoar"], ["chamber", "câmara"], ["water-saving basin", "bacia de economia de água"], ["severe drought", "seca severa"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que o Panamá precisou ampliar o canal e o que as novas eclusas têm de diferente. Termine com a sua opinião: como a mudança do clima pode afetar obras de engenharia como o canal?</p><p>Dica: use conectores como <i>because, instead of, as a result, however</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Panama needed to expand the canal and what is different about the new locks. End with your opinion: how can climate change affect engineering works like the canal?</p><p>Tip: use linking words such as <i>because, instead of, as a result, however</i>.</p>` },
      ex: [
        [
          ["\"Panamax\" was the ___.", ["maximum ship size for the old locks", "name of the first ship", "new set of locks"], "O tamanho máximo para as eclusas antigas.", "The maximum size for the old locks."],
          ["The expansion was approved by ___.", ["a national referendum", "the United States", "shipping companies"], "Por plebiscito nacional.", "By a national referendum."],
          ["The new locks use gates that ___.", ["slide sideways", "swing open like doors", "lift up"], "Deslizam para o lado.", "Slide sideways."],
          ["In the new locks, ships are guided by ___.", ["tugboats", "small locomotives", "helicopters"], "Por rebocadores.", "By tugboats."],
          ["The water-saving basins recycle about ___ of the water per transit.", ["60%", "6%", "100%"], "Cerca de 60%.", "About 60%."]
        ],
        { title: "Engineering Vocabulary in Context",
          lines: [
            "Shipbuilders designed [[1]] to fit the old locks.",
            "The project faced [[2]] and disputes about costs.",
            "The new locks can [[3]] ships with more than 14,000 containers.",
            "Rolling gates [[4]] sideways instead of swinging open.",
            "Each lock [[5]] has three water-saving basins.",
            "In 2023, a severe [[6]] lowered Gatun Lake."
          ],
          bank: ["vessels", "delays", "handle", "slide", "chamber", "drought", "trains", "jump", "flood"],
          answers: { 1: "vessels", 2: "delays", 3: "handle", 4: "slide", 5: "chamber", 6: "drought" },
          why: {
            1: ["Vessels — embarcações.", "Vessels."],
            2: ["Delays — atrasos.", "Delays."],
            3: ["Handle — atender, operar.", "Handle."],
            4: ["Slide — deslizar.", "Slide."],
            5: ["Lock chamber — câmara da eclusa.", "Lock chamber."],
            6: ["Drought — seca.", "Drought."]
          } },
        { lines: [
            "The old locks were [[1]] for their time.",
            "The canal risked losing business to other [[2]].",
            "The expanded canal was [[3]] in June 2016.",
            "The new locks work [[4]] from the old ones.",
            "Water-saving basins are the most important [[5]].",
            "The drought made water [[6]] a critical issue."
          ],
          hint: { 1: "ENORMITY", 2: "ROUTE", 3: "INAUGURATION", 4: "DIFFERENT", 5: "INNOVATE", 6: "CONSERVE" },
          answers: { 1: "enormous", 2: "routes", 3: "inaugurated", 4: "differently", 5: "innovation", 6: "conservation" },
          why: {
            1: ["Adjetivo — enormous.", "Adjective — enormous."],
            2: ["Plural — routes.", "Plural — routes."],
            3: ["Verbo de inauguration, na passiva — inaugurated.", "Verb from inauguration, passive — inaugurated."],
            4: ["Advérbio — differently.", "Adverb — differently."],
            5: ["Substantivo de innovate — innovation.", "Noun from innovate — innovation."],
            6: ["Substantivo de conserve — conservation.", "Noun from conserve — conservation."]
          } },
        [
          ["The risk of \"losing business to other routes\" suggests that ___.", ["the canal competes with other ways of transporting goods", "Panama wanted to close the canal", "ships were getting smaller"], "O canal compete com outras rotas.", "The canal competes with other routes."],
          ["The large majority in the referendum shows that ___.", ["most Panamanians supported the project", "the project was secret", "voters were against it"], "A maioria apoiou.", "Most supported it."],
          ["The water-saving basins were designed because ___.", ["fresh water is a limited resource for the canal", "sea water is expensive", "ships need clean water"], "A água doce é um recurso limitado.", "Fresh water is limited."],
          ["The 2023 drought suggests that the canal's capacity ___.", ["depends on rainfall", "is unlimited", "depends only on the locks"], "Depende da chuva.", "It depends on rainfall."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Engineering a third lane</h2>
<p>For most of the 20th century, the dimensions of the Panama Canal's locks — roughly 305 meters by 33.5 meters — effectively set a global standard. Ships built to the "Panamax" limit could squeeze through with little room to spare; anything larger had to sail around Cape Horn or transfer cargo across land. By the turn of the millennium, the growth of post-Panamax container ships and liquefied natural gas carriers threatened to erode the canal's competitiveness, and with it a central pillar of Panama's economy.</p>
<p>The Expansion Program, approved by more than three-quarters of voters in a 2006 referendum and launched the following year, centered on a third set of locks: Agua Clara on the Atlantic side and Cocolí on the Pacific side. Each complex has three chambers, about 427 meters long, 55 meters wide and 18.3 meters deep, connected to the existing lake system by new access channels. The program also deepened and widened navigational channels and raised the operating level of Gatun Lake to increase water storage.</p>
<p>The design departed from the original canal in several respects. Rolling gates, which retract into recesses in the lock walls, replaced the miter gates that swing like doors, simplifying maintenance because a spare gate can be swapped in. Tugboats replaced the electric "mules" that tow ships through the old locks. Most significantly, each chamber is flanked by three water-saving basins at different levels: as a chamber is emptied, water flows into the basins rather than to the sea, and is reused for the next lockage. The system recycles about 60% of the water per transit, so that the much larger locks consume less water per transit than the old ones.</p>
<p>The project was not without difficulties. It opened in June 2016, about two years behind schedule, after prolonged disputes with the construction consortium over cost overruns and the discovery of leaks during testing. More fundamentally, the 2023 drought — when low water levels in Gatun Lake forced the authority to cut daily transits sharply for months — demonstrated that the canal's binding constraint is not concrete or steel, but rainfall.</p>`,
      vocab: [["to set a standard", "estabelecer um padrão"], ["to squeeze through", "passar apertado"], ["room to spare", "folga"], ["post-Panamax", "pós-Panamax (maior que o limite antigo)"], ["liquefied natural gas carrier", "navio de gás natural liquefeito"], ["pillar", "pilar"], ["access channel", "canal de acesso"], ["operating level", "nível de operação"], ["to depart from", "afastar-se de"], ["to retract", "recolher"], ["recess", "nicho, recesso"], ["miter gate", "comporta de folha dupla (tipo porta)"], ["to swap in", "trocar, substituir"], ["mule (canal)", "locomotiva de reboque"], ["to flank", "ladear"], ["lockage", "eclusagem"], ["behind schedule", "atrasado"], ["consortium", "consórcio"], ["cost overrun", "estouro de custos"], ["leak", "vazamento"], ["binding constraint", "restrição determinante"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num relatório técnico curto, as principais diferenças de projeto entre as eclusas antigas e as novas.</li><li>Discuta: diante da seca de 2023, que medidas o canal deveria adotar para garantir água no futuro, e quais seriam os custos e riscos dessas medidas?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a short technical report, the main design differences between the old and the new locks.</li><li>Discuss: in view of the 2023 drought, what measures should the canal adopt to secure water in the future, and what would be the costs and risks of those measures?</li></ol>` },
      ex: [
        [
          ["The old locks' dimensions \"effectively set a global standard\" because ___.", ["many ships were built to fit them", "they were the deepest locks", "they were copied by other canals"], "Muitos navios foram construídos para caber nelas.", "Many ships were built to fit them."],
          ["The expansion threatened by larger ships was important because the canal is ___.", ["a central pillar of Panama's economy", "a tourist attraction", "owned by shipping companies"], "Pilar da economia do Panamá.", "A pillar of Panama's economy."],
          ["Rolling gates simplify maintenance because ___.", ["a spare gate can be swapped in", "they never break", "they are made of wood"], "Uma comporta reserva pode ser trocada.", "A spare gate can be swapped in."],
          ["Thanks to the basins, the new locks use ___ water per transit than the old ones.", ["less", "more", "the same"], "Menos água.", "Less water."],
          ["The final sentence argues that the canal's real limit is ___.", ["rainfall", "steel", "the number of tugboats"], "A chuva.", "Rainfall."]
        ],
        { lines: [
            "Panamax ships could squeeze through [[1]] little room to spare.",
            "Larger ships had to sail [[2]] Cape Horn.",
            "Growing ships threatened to erode the canal's competitiveness, and [[3]] it a pillar of the economy.",
            "The program was approved by more [[4]] three-quarters of voters.",
            "The design departed [[5]] the original canal in several respects.",
            "Water flows into the basins rather [[6]] to the sea.",
            "The project opened about two years behind [[7]].",
            "The canal's binding constraint is [[8]] concrete or steel, but rainfall."
          ],
          answers: { 1: "with", 2: "around", 3: "with", 4: "than", 5: "from", 6: "than", 7: "schedule", 8: "not" },
          why: {
            1: ["With little room to spare — com pouca folga.", "With little room to spare."],
            2: ["Sail around — contornar.", "Sail around."],
            3: ["And with it — e junto com ela.", "And with it."],
            4: ["More than.", "More than."],
            5: ["Depart from — afastar-se de.", "Depart from."],
            6: ["Rather than.", "Rather than."],
            7: ["Behind schedule — atrasado.", "Behind schedule."],
            8: ["Not X but Y.", "Not X but Y."]
          } },
        { lines: [
            "Larger ships threatened the canal's [[1]].",
            "The program [[2]] navigational channels.",
            "Rolling gates [[3]] into recesses in the walls.",
            "Each chamber is [[4]] by three basins.",
            "The project suffered cost [[5]].",
            "Daily transits were cut [[6]] in 2023."
          ],
          hint: { 1: "COMPETE", 2: "DEEP", 3: "RETRACTION", 4: "FLANK", 5: "OVERRUN", 6: "SHARP" },
          answers: { 1: "competitiveness", 2: "deepened", 3: "retract", 4: "flanked", 5: "overruns", 6: "sharply" },
          why: {
            1: ["Compete → competitive → competitiveness.", "Compete → competitive → competitiveness."],
            2: ["Deep + -en, no passado — deepened.", "Deep + -en, past — deepened."],
            3: ["Verbo de retraction — retract.", "Verb from retraction — retract."],
            4: ["Particípio na passiva — flanked.", "Participle in the passive — flanked."],
            5: ["Plural — overruns.", "Plural — overruns."],
            6: ["Advérbio — sharply.", "Adverb — sharply."]
          } },
        { lines: [
            ["Ships built to the Panamax limit had very little space left in the locks.", "SPARE", "Panamax ships squeezed through with [[1]]."],
            ["The new design is different from the original canal in several ways.", "DEPARTED", "The new design [[2]] original canal in several respects."],
            ["Water goes into the basins and not to the sea.", "RATHER", "Water flows into the basins [[3]] the sea."],
            ["The project opened two years later than planned.", "SCHEDULE", "The project opened two years [[4]]."],
            ["Rainfall, not concrete or steel, limits the canal.", "BINDING", "Rainfall is the canal's [[5]], not concrete or steel."]
          ],
          answers: {
            1: ["little room to spare", "very little room to spare"],
            2: ["departed from the"],
            3: ["rather than to"],
            4: ["behind schedule"],
            5: ["binding constraint"]
          },
          why: {
            1: ["Room to spare — folga.", "Room to spare."],
            2: ["Depart from.", "Depart from."],
            3: ["Rather than to.", "Rather than to."],
            4: ["Behind schedule.", "Behind schedule."],
            5: ["Binding constraint — restrição determinante.", "Binding constraint."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The Panama Canal expansion and the hydrology of global trade</h2>
<p>The Panama Canal is often described as a triumph of early 20th-century engineering, but its operation has always rested on a hydrological bargain. Ships are raised some 26 meters to Gatun Lake, an artificial reservoir fed by rainfall over the Chagres watershed, and lowered again on the far side; each lockage releases fresh water to the sea. The 2016 expansion — the most significant intervention since the canal opened in 1914 — enlarged the canal's capacity in ways that made that bargain both more efficient and more consequential.</p>
<p>The strategic rationale was straightforward. The original locks, at roughly 305 by 33.5 meters, had defined the Panamax class, and by the 1990s an increasing share of container and gas carriers exceeded it. Without expansion, the canal risked ceding traffic to the Suez route, to U.S. intermodal rail and, potentially, to Arctic passages. Approved by referendum in 2006, the program added a third lane of locks at Agua Clara and Cocolí, each a three-step flight of chambers some 427 meters long and 55 meters wide, along with new access channels, deeper navigation channels and a higher maximum operating level for Gatun Lake.</p>
<p>The engineering choices reveal a design philosophy oriented toward operability and resource efficiency. Rolling gates housed in recesses enable maintenance without prolonged chamber closures, since spare leaves can be exchanged. Tug-assisted positioning dispensed with the locomotive "mules" of the original system. Above all, the water-saving basins, three per chamber, capture water from a descending chamber at successively lower elevations and return it by gravity, recovering about 60% per lockage. That the new locks, despite their far greater volume, use less water per transit than their predecessors is a measure of the system's ingenuity. The project's delivery was nonetheless contentious: it was inaugurated in June 2016 roughly two years late, after protracted claims by the contractor consortium over overruns and the discovery of seepage during commissioning.</p>
<p>The decisive test came not from engineering but from climate. During the drought of 2023, among the driest years on record for the watershed, falling lake levels forced the canal authority to reduce draft limits and cut daily transits drastically, generating queues of vessels and diverting cargo to other routes. The episode demonstrated that an expansion designed to accommodate larger ships cannot, by itself, guarantee capacity if the water supply on which all lockages depend becomes less predictable. Proposals for new reservoirs, notably on the Indio River, illustrate the next phase of the problem: securing water for both the canal and the human population that relies on the same lakes, while managing the social and environmental costs of further intervention in the watershed.</p>`,
      vocab: [["hydrological", "hidrológico"], ["bargain", "barganha, acordo"], ["reservoir", "reservatório"], ["watershed", "bacia hidrográfica"], ["consequential", "de grandes consequências"], ["rationale", "fundamento, justificativa"], ["to cede", "ceder"], ["intermodal rail", "ferrovia intermodal"], ["flight (of locks)", "série (de eclusas)"], ["operability", "operabilidade"], ["leaf (gate)", "folha (de comporta)"], ["to dispense with", "dispensar"], ["by gravity", "por gravidade"], ["ingenuity", "engenhosidade"], ["contentious", "controverso"], ["claim", "pleito, reclamação"], ["seepage", "infiltração, vazamento"], ["commissioning", "comissionamento (testes iniciais)"], ["draft limit", "limite de calado"], ["queue", "fila"], ["to divert", "desviar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: em obras que dependem de recursos naturais, como a água do Canal do Panamá, a engenharia consegue compensar os efeitos da mudança do clima, ou é preciso mudar o modelo de uso?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: in works that depend on natural resources, like the Panama Canal's water, can engineering compensate for the effects of climate change, or does the model of use have to change?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether engineering can compensate for climate change in works that depend on natural resources",
      ex: [
        [
          ["The \"hydrological bargain\" refers to the fact that ___.", ["each lockage uses fresh water from a rain-fed lake", "ships pay for water", "the canal sells electricity"], "Cada eclusagem gasta água doce de um lago abastecido pela chuva.", "Each lockage uses rain-fed fresh water."],
          ["Without expansion, the canal risked ___.", ["losing traffic to other routes", "closing completely", "flooding"], "Perder tráfego para outras rotas.", "Losing traffic to other routes."],
          ["The design philosophy emphasized ___.", ["operability and resource efficiency", "low cost above all", "speed of construction"], "Operabilidade e eficiência de recursos.", "Operability and resource efficiency."],
          ["The water-saving basins return water to the chamber ___.", ["by gravity", "with powerful pumps", "from the sea"], "Por gravidade.", "By gravity."],
          ["The 2023 drought showed that ___.", ["larger locks cannot guarantee capacity without water", "the locks were badly built", "ships are too large"], "Eclusas maiores não garantem capacidade sem água.", "Larger locks cannot guarantee capacity without water."],
          ["The last sentence suggests that new reservoirs ___.", ["involve social and environmental costs", "are free of problems", "have already solved the issue"], "Têm custos sociais e ambientais.", "They involve social and environmental costs."]
        ],
        { lines: [
            "Its operation has always rested [[1]] a hydrological bargain.",
            "Ships are raised some 26 meters [[2]] Gatun Lake.",
            "The canal risked ceding traffic [[3]] the Suez route.",
            "The program added a third lane, [[4]] with new access channels.",
            "Rolling gates enable maintenance [[5]] prolonged closures.",
            "[[6]] the new locks use less water per transit is a measure of the system's ingenuity.",
            "It was inaugurated roughly two years late, [[7]] protracted claims.",
            "An expansion cannot, [[8]] itself, guarantee capacity."
          ],
          answers: { 1: "on", 2: "to", 3: "to", 4: "along", 5: "without", 6: "That", 7: "after", 8: "by" },
          why: {
            1: ["Rest on — apoiar-se em.", "Rest on."],
            2: ["Raise to — elevar até.", "Raise to."],
            3: ["Cede to — ceder a.", "Cede to."],
            4: ["Along with — junto com.", "Along with."],
            5: ["Without — sem.", "Without."],
            6: ["Oração com that como sujeito.", "That-clause as subject."],
            7: ["After — depois de.", "After."],
            8: ["By itself — por si só.", "By itself."]
          } },
        { lines: [
            "The expansion made the bargain more [[1]].",
            "The program's [[2]] was straightforward.",
            "Rolling gates improve [[3]].",
            "The basins show the system's [[4]].",
            "The project's delivery was [[5]].",
            "The water supply became less [[6]]."
          ],
          hint: { 1: "CONSEQUENCE", 2: "RATIONAL", 3: "OPERATE", 4: "INGENIOUS", 5: "CONTEND", 6: "PREDICT" },
          answers: { 1: "consequential", 2: "rationale", 3: "operability", 4: "ingenuity", 5: "contentious", 6: "predictable" },
          why: {
            1: ["Adjetivo de consequence — consequential.", "Adjective from consequence — consequential."],
            2: ["Substantivo — rationale (justificativa).", "Noun — rationale."],
            3: ["Operate → operable → operability.", "Operate → operable → operability."],
            4: ["Substantivo de ingenious — ingenuity.", "Noun from ingenious — ingenuity."],
            5: ["Adjetivo de contend — contentious.", "Adjective from contend — contentious."],
            6: ["Predict + -able — predictable.", "Predict + -able — predictable."]
          } },
        { lines: [
            ["The canal's operation has always depended on a hydrological bargain.", "RESTED", "The canal's operation has always [[1]] hydrological bargain."],
            ["Without expansion, other routes might have taken traffic from the canal.", "CEDING", "Without expansion, the canal risked [[2]] other routes."],
            ["Tugboats made the locomotive mules unnecessary.", "DISPENSED", "Tug-assisted positioning [[3]] locomotive mules."],
            ["The new locks use less water per transit, which shows the system's ingenuity.", "MEASURE", "That the new locks use less water is [[4]] system's ingenuity."],
            ["An expansion alone cannot guarantee capacity.", "ITSELF", "An expansion cannot, [[5]] capacity."]
          ],
          answers: {
            1: ["rested on a"],
            2: ["ceding traffic to"],
            3: ["dispensed with the"],
            4: ["a measure of the"],
            5: ["by itself, guarantee", "by itself guarantee"]
          },
          why: {
            1: ["Rest on.", "Rest on."],
            2: ["Risk + -ing; cede to.", "Risk + -ing; cede to."],
            3: ["Dispense with.", "Dispense with."],
            4: ["A measure of — uma medida de.", "A measure of."],
            5: ["By itself — por si só.", "By itself."]
          } }
      ]
    }
  }
};
