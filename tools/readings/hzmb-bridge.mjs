export default {
  set: "hzmb-bridge", area: "engenharia", icon: "🌉", order: 771, year: 2018,
  title: "Bridge, Island, Tunnel",
  sub: { pt: "A ligação Hong Kong–Zhuhai–Macau, a maior travessia marítima do mundo (2018)", en: "The Hong Kong–Zhuhai–Macau link, the world's longest sea crossing (2018)" },
  sum: { pt: "Inaugurada em outubro de 2018, a ligação Hong Kong–Zhuhai–Macau tem 55 quilômetros, com pontes estaiadas, duas ilhas artificiais e um túnel submerso de 6,7 quilômetros sob uma das rotas marítimas mais movimentadas da Ásia. O texto explica por que os engenheiros combinaram ponte e túnel, como construíram as ilhas e o túnel no mar e que desafios a obra enfrentou, de tufões a custos.", en: "Opened in October 2018, the Hong Kong–Zhuhai–Macau link is 55 kilometers long, with cable-stayed bridges, two artificial islands and a 6.7-kilometer immersed tunnel beneath one of Asia's busiest shipping routes. The text explains why engineers combined bridge and tunnel, how they built the islands and the tunnel at sea, and what challenges the project faced, from typhoons to costs." },
  tags: ["engineering", "engenharia", "bridge", "ponte", "tunnel", "túnel", "Hong Kong", "Macau", "China", "artificial island", "ilha artificial", "immersed tunnel", "túnel submerso", "infrastructure", "infraestrutura"],
  pro: "engineer",
  about: "about the Hong Kong–Zhuhai–Macau Bridge",
  vocabCheck: "Check my engineering vocabulary: tell me if any term would sound wrong or unusual to an English-speaking civil engineer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an engineering magazine feature would phrase them.",
  sources: [
    ["Macao Trade and Investment Promotion Institute — Hong Kong-Zhuhai-Macao Bridge opens (2018)", "https://www.ipim.gov.mo/en/?p=240437"],
    ["China Daily — Eight things you need to know about Hong Kong-Zhuhai-Macao Bridge (2018)", "https://www.chinadaily.com.cn/a/201810/23/WS5bceca56a310eff3032840c0_5.html"],
    ["TunnelTalk — Hong Kong-Zhuhai-Macao link opens (2018)", "https://tunneltalk.com/TunnelCast-Hong-Kong-Zhuhai-Macao-link-opens.php"],
    ["RNZ — World's longest sea crossing: Hong Kong-Zhuhai bridge opens (2018)", "https://www.rnz.co.nz/news/world/369308/world-s-longest-sea-crossing-hong-kong-zuhai-bridge-opens"],
  ],
  levels: {
    A2: {
      text: `
<h2>A road across the sea</h2>
<p>Hong Kong, Macau and the city of Zhuhai are in the south of China, around a big bay called the Pearl River Delta. Before 2018, people needed boats or long drives around the bay to travel between them. The trip could take three or four hours.</p>
<p>In October 2018, a new road across the sea opened. It is 55 kilometers long, including its connecting roads — the longest sea crossing in the world. Now the trip takes about 30 to 45 minutes.</p>
<p>The crossing is not only a bridge. It has bridges, two artificial islands and a tunnel under the sea. Why a tunnel? Many big ships use this area every day. A very high bridge could be a problem for ships and for planes near Hong Kong's airport. So, in the middle, the road goes down into a 6.7-kilometer tunnel and then comes up again on the other island.</p>
<p>Building in the sea was very difficult. The engineers made the islands with giant steel cylinders. They built the tunnel in pieces on land and then put them on the seabed. The crossing was built to resist typhoons and earthquakes, and to last 120 years. It cost about 20 billion dollars.</p>`,
      vocab: [["bay", "baía"], ["boat", "barco"], ["drive", "viagem de carro"], ["across", "através de, de um lado ao outro"], ["sea crossing", "travessia marítima"], ["artificial island", "ilha artificial"], ["ship", "navio"], ["airport", "aeroporto"], ["to go down", "descer"], ["steel", "aço"], ["cylinder", "cilindro"], ["piece", "peça, parte"], ["seabed", "fundo do mar"], ["to resist", "resistir a"], ["typhoon", "tufão"], ["earthquake", "terremoto"], ["to last", "durar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que a nova travessia liga? Por que ela tem um túnel? Como a viagem mudou?</p><p>Use <i>before</i> e <i>now</i>: <i>Before 2018, people…; Now, the trip…</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what does the new crossing connect? Why does it have a tunnel? How has the trip changed?</p><p>Use <i>before</i> and <i>now</i>: <i>Before 2018, people…; Now, the trip…</i></p>` },
      ex: [
        [
          ["The crossing connects Hong Kong, Macau and ___.", ["Zhuhai", "Beijing", "Shanghai"], "E Zhuhai.", "And Zhuhai."],
          ["The crossing is ___ long, including its connecting roads.", ["55 kilometers", "6.7 kilometers", "120 kilometers"], "55 km.", "55 km."],
          ["The crossing has a tunnel because ___.", ["many big ships use the area", "the sea is very deep everywhere", "bridges are illegal"], "Muitos navios grandes passam por ali.", "Many big ships use the area."],
          ["The tunnel pieces were built ___.", ["on land", "under the sea", "in the air"], "Em terra.", "On land."],
          ["The crossing was built to last ___ years.", ["120", "20", "55"], "120 anos.", "120 years."]
        ],
        [
          ["A large area of sea partly surrounded by land is a ___.", ["bay", "bridge", "island"], "Bay — baía.", "Bay."],
          ["The ground at the bottom of the sea is the ___.", ["seabed", "airport", "cylinder"], "Seabed — fundo do mar.", "Seabed."],
          ["A very strong storm in Asia is a ___.", ["typhoon", "piece", "drive"], "Typhoon — tufão.", "Typhoon."],
          ["A strong metal used in buildings is ___.", ["steel", "glass", "wood"], "Steel — aço.", "Steel."],
          ["To continue for a long time is to ___.", ["last", "resist", "cross"], "Last — durar.", "Last."]
        ],
        { lines: [
            "The cities are around a big [[1]] in the south of China.",
            "In 2018, the longest sea [[2]] in the world opened.",
            "It has bridges, two artificial [[3]] and a tunnel.",
            "The tunnel lets big [[4]] pass over it.",
            "The tunnel pieces were put on the [[5]].",
            "The crossing can resist [[6]] and earthquakes."
          ],
          bank: ["bay", "crossing", "islands", "ships", "seabed", "typhoons", "mountain", "trains", "roof"],
          answers: { 1: "bay", 2: "crossing", 3: "islands", 4: "ships", 5: "seabed", 6: "typhoons" },
          why: {
            1: ["Bay — baía.", "Bay."],
            2: ["Sea crossing — travessia marítima.", "Sea crossing."],
            3: ["Artificial islands — ilhas artificiais.", "Artificial islands."],
            4: ["Ships — navios.", "Ships."],
            5: ["Seabed — fundo do mar.", "Seabed."],
            6: ["Typhoons — tufões.", "Typhoons."]
          } },
        { id: "prepositions-movement", title: "Across, Under, Around",
          ipt: "Escolha a preposição de movimento ou lugar certa.",
          ien: "Choose the correct preposition of movement or place.",
          lines: [
            "Before 2018, people drove [[1]] the bay.",
            "Now a road goes [[2]] the sea.",
            "In the middle, the road goes [[3]] the sea in a tunnel.",
            "Ships can pass [[4]] the tunnel without problems.",
            "The tunnel pieces sit [[5]] the seabed."
          ],
          opts: { 1: ["around", "under", "into"], 2: ["across", "around", "below"], 3: ["under", "over", "around"], 4: ["over", "under", "through"], 5: ["on", "over", "at"] },
          answers: { 1: "around", 2: "across", 3: "under", 4: "over", 5: "on" },
          why: {
            1: ["Around — ao redor de.", "Around."],
            2: ["Across — de um lado ao outro.", "Across."],
            3: ["Under — por baixo de.", "Under."],
            4: ["Over — por cima de.", "Over."],
            5: ["On — sobre (apoiado).", "On (resting on)."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Why build a bridge that turns into a tunnel?</h2>
<p>On 24 October 2018, traffic began crossing the Hong Kong–Zhuhai–Macau Bridge, a 55-kilometer link across the Pearl River estuary in southern China. Construction had started in 2009. The project cut the journey between Hong Kong and the western side of the delta from several hours to well under an hour, and it is the longest sea crossing in the world.</p>
<p>Despite its name, the link is not a single bridge. It combines about 23 kilometers of bridges over the sea, a 6.7-kilometer tunnel and two artificial islands, each about 100,000 square meters, where the road changes from bridge to tunnel. The reason is the location. The estuary contains some of the busiest shipping lanes in Asia, used by very large container ships, and it lies close to Hong Kong International Airport. A bridge high enough for the ships would have needed tall towers in the flight path of aircraft. A tunnel solved both problems.</p>
<p>The tunnel is an "immersed tube." Instead of digging under the seabed, engineers built 33 enormous concrete sections in a factory, each about 180 meters long and weighing around 80,000 tonnes. They floated each section to the site, sank it into a trench dredged in the seabed and joined it underwater to the previous one, with extreme precision. The islands were created quickly by driving giant steel cylinders into the seabed and filling them with sand.</p>
<p>The link was designed to resist strong typhoons and earthquakes and to have a service life of 120 years. It was also expensive: estimates of the total cost, including connecting roads and border facilities, are around 20 billion US dollars. In its first years, traffic was lower than expected, partly because private cars need special permits to use it.</p>`,
      vocab: [["traffic", "tráfego"], ["estuary", "estuário"], ["journey", "viagem, trajeto"], ["shipping lane", "rota marítima"], ["container ship", "navio porta-contêineres"], ["tower", "torre"], ["flight path", "rota de voo"], ["immersed tube", "túnel submerso (de elementos pré-moldados)"], ["concrete", "concreto"], ["section", "segmento, elemento"], ["to float", "flutuar, fazer flutuar"], ["to sink", "afundar"], ["trench", "vala"], ["to dredge", "dragar"], ["to join", "unir"], ["to drive into", "cravar em"], ["service life", "vida útil"], ["border facilities", "instalações de fronteira"], ["permit", "licença, autorização"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que os engenheiros combinaram pontes, ilhas e túnel nessa obra. Termine com a sua opinião: grandes obras que custam bilhões valem a pena mesmo quando o tráfego é menor do que o esperado?</p><p>Dica: use conectores como <i>because, so, instead of, however</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why engineers combined bridges, islands and a tunnel in this project. End with your opinion: are huge projects that cost billions worth it even when traffic is lower than expected?</p><p>Tip: use linking words such as <i>because, so, instead of, however</i>.</p>` },
      ex: [
        [
          ["Construction of the link began in ___.", ["2009", "2018", "1999"], "Em 2009.", "In 2009."],
          ["The artificial islands are where ___.", ["the road changes from bridge to tunnel", "the toll booths are", "ships stop"], "Onde a ponte vira túnel.", "Where bridge becomes tunnel."],
          ["A high bridge would have been a problem for ___.", ["ships and aircraft", "fish", "trains"], "Para navios e aviões.", "For ships and aircraft."],
          ["The tunnel sections were ___.", ["built in a factory and sunk into place", "dug under the seabed", "made of steel cylinders"], "Feitos em fábrica e afundados.", "Built in a factory and sunk."],
          ["Traffic was lower than expected partly because ___.", ["private cars need special permits", "the bridge was closed", "it is too slow"], "Carros particulares precisam de licença.", "Private cars need permits."]
        ],
        { title: "Engineering Vocabulary in Context",
          lines: [
            "The link crosses the Pearl River [[1]].",
            "The area has some of Asia's busiest shipping [[2]].",
            "Tall towers would be in the flight [[3]] of aircraft.",
            "Each tunnel section was made of [[4]].",
            "Engineers [[5]] a trench in the seabed.",
            "The link has a planned service [[6]] of 120 years."
          ],
          bank: ["estuary", "lanes", "path", "concrete", "dredged", "life", "desert", "streets", "plastic"],
          answers: { 1: "estuary", 2: "lanes", 3: "path", 4: "concrete", 5: "dredged", 6: "life" },
          why: {
            1: ["Estuary — estuário.", "Estuary."],
            2: ["Shipping lanes — rotas marítimas.", "Shipping lanes."],
            3: ["Flight path — rota de voo.", "Flight path."],
            4: ["Concrete — concreto.", "Concrete."],
            5: ["Dredge — dragar.", "Dredge."],
            6: ["Service life — vida útil.", "Service life."]
          } },
        { lines: [
            "The link has an impressive [[1]] of 55 kilometers.",
            "The choice of a tunnel was a smart [[2]].",
            "Joining the sections required extreme [[3]].",
            "The islands were built very [[4]].",
            "The crossing is [[5]] to typhoons.",
            "Traffic was [[6]] low in the first years."
          ],
          hint: { 1: "LONG", 2: "SOLVE", 3: "PRECISE", 4: "QUICK", 5: "RESIST", 6: "SURPRISE" },
          answers: { 1: "length", 2: "solution", 3: "precision", 4: "quickly", 5: "resistant", 6: "surprisingly" },
          why: {
            1: ["Substantivo de long — length.", "Noun from long — length."],
            2: ["Substantivo de solve — solution.", "Noun from solve — solution."],
            3: ["Substantivo de precise — precision.", "Noun from precise — precision."],
            4: ["Advérbio — quickly.", "Adverb — quickly."],
            5: ["Adjetivo de resist — resistant.", "Adjective from resist — resistant."],
            6: ["Advérbio de surprising — surprisingly.", "Adverb from surprising — surprisingly."]
          } },
        [
          ["The text suggests that the location was the main reason for ___.", ["the bridge–tunnel design", "the cost", "the opening date"], "A localização explica o desenho.", "The location explains the design."],
          ["Building the tunnel sections in a factory was probably chosen because ___.", ["it allowed better quality control", "it was cheaper than bridges", "factories are near the airport"], "Permitia melhor controle de qualidade.", "It allowed better quality control."],
          ["Creating islands with steel cylinders and sand suggests that engineers wanted to ___.", ["work quickly in the sea", "make the islands beautiful", "avoid using machines"], "Trabalhar rápido no mar.", "Work quickly at sea."],
          ["The last paragraph suggests that the project's success ___.", ["depends on more than engineering", "was immediate", "is guaranteed"], "Depende de mais do que engenharia.", "It depends on more than engineering."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Building in the Pearl River estuary</h2>
<p>Few sites illustrate the competing demands placed on modern infrastructure as clearly as the Pearl River estuary. Any fixed link between Hong Kong, Macau and Zhuhai had to cross one of the world's busiest shipping corridors, respect the height restrictions of a major international airport, withstand typhoons and minimize disruption to a sensitive marine environment, home among other species to the Chinese white dolphin. The design adopted for the Hong Kong–Zhuhai–Macau Bridge, opened in October 2018 after nine years of construction, is essentially an answer to those constraints.</p>
<p>The 55-kilometer system combines roughly 23 kilometers of bridge over the sea, a 6.7-kilometer immersed tunnel and two offshore artificial islands, each of about 100,000 square meters, which serve as transition points between the bridge and the tunnel. Where navigation channels permitted, cable-stayed spans carry the road above the water; where they did not, the road descends below the seabed so that the deepest channels remain unobstructed for large vessels.</p>
<p>Both the islands and the tunnel relied on prefabrication to limit work at sea. Instead of conventional reclamation, which would have taken years, the islands were formed by driving 120 giant steel cylinders, each around 22 meters in diameter, into the seabed and filling the enclosed area — a method that allowed them to be completed within months. The tunnel consists of 33 reinforced concrete elements, each roughly 180 meters long and weighing about 80,000 tonnes, cast in a factory, towed out, ballasted and lowered into a dredged trench up to around 45 meters deep, then connected underwater. Achieving watertight joints at that depth, on soft seabed sediments and with strong currents, demanded millimeter-level positioning.</p>
<p>The link's engineering ambitions have not been matched by its early traffic figures, which fell well short of projections, partly because of quota and permit systems for cross-boundary vehicles. Critics also raised concerns about cost, environmental impact and worker safety during construction. As with many megaprojects, its long-term value will depend on how fully the economies it connects come to use it.</p>`,
      vocab: [["fixed link", "ligação fixa (ponte ou túnel)"], ["shipping corridor", "corredor marítimo"], ["height restriction", "restrição de altura"], ["to withstand", "resistir a"], ["marine environment", "ambiente marinho"], ["offshore", "em alto-mar, no mar"], ["transition point", "ponto de transição"], ["navigation channel", "canal de navegação"], ["cable-stayed span", "vão estaiado"], ["unobstructed", "desobstruído"], ["prefabrication", "pré-fabricação"], ["land reclamation", "aterro (conquista de terra ao mar)"], ["enclosed area", "área fechada"], ["reinforced concrete", "concreto armado"], ["to cast", "moldar, concretar"], ["to tow", "rebocar"], ["to ballast", "lastrear"], ["watertight joint", "junta estanque"], ["sediment", "sedimento"], ["quota", "cota"], ["cross-boundary", "transfronteiriço"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo técnico curto, como as restrições do local determinaram o desenho da obra.</li><li>Discuta o papel da pré-fabricação em grandes obras marítimas: quais são as vantagens e que riscos ela traz?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a short technical article, how the site's constraints determined the project's design.</li><li>Discuss the role of prefabrication in large marine projects: what are its advantages and what risks does it bring?</li></ol>` },
      ex: [
        [
          ["The first paragraph presents the design as ___.", ["a response to several constraints", "a purely aesthetic choice", "a copy of another bridge"], "Uma resposta a várias restrições.", "A response to several constraints."],
          ["Cable-stayed spans were used where ___.", ["navigation channels permitted", "the sea was deepest", "the airport was closest"], "Onde os canais de navegação permitiam.", "Where navigation channels permitted."],
          ["The islands were built with steel cylinders because this method was ___.", ["much faster than conventional reclamation", "cheaper than concrete", "required by the airport"], "Muito mais rápido.", "Much faster."],
          ["The tunnel elements were ___.", ["cast in a factory and lowered into a trench", "bored through rock", "assembled on the islands"], "Moldados em fábrica e afundados.", "Cast in a factory and lowered."],
          ["According to the last paragraph, early traffic was low partly due to ___.", ["quota and permit systems", "typhoon damage", "high tolls only"], "Sistemas de cotas e licenças.", "Quota and permit systems."]
        ],
        { lines: [
            "Any fixed link had to cross one [[1]] the world's busiest shipping corridors.",
            "The design is essentially an answer [[2]] those constraints.",
            "The islands serve [[3]] transition points between bridge and tunnel.",
            "Where channels did not permit spans, the road descends [[4]] the seabed.",
            "The islands were completed [[5]] months.",
            "The elements were lowered into a trench up to around 45 meters [[6]].",
            "Traffic figures fell well short [[7]] projections.",
            "Its value will depend on how fully the economies come to [[8]] it."
          ],
          answers: { 1: "of", 2: "to", 3: "as", 4: ["below", "beneath", "under"], 5: "within", 6: "deep", 7: "of", 8: "use" },
          why: {
            1: ["One of + plural.", "One of + plural."],
            2: ["An answer to — uma resposta a.", "An answer to."],
            3: ["Serve as — servir como.", "Serve as."],
            4: ["Below — abaixo de.", "Below."],
            5: ["Within months — em poucos meses.", "Within months."],
            6: ["X meters deep — de X metros de profundidade.", "X meters deep."],
            7: ["Fall short of — ficar aquém de.", "Fall short of."],
            8: ["Come to + verbo — passar a.", "Come to + verb."]
          } },
        { lines: [
            "The link must cause minimal [[1]] to marine life.",
            "Deep channels remain [[2]] for large vessels.",
            "[[3]] limited the amount of work at sea.",
            "The joints had to be completely [[4]].",
            "Positioning required millimeter-level [[5]].",
            "Traffic was much lower than [[6]]."
          ],
          hint: { 1: "DISRUPT", 2: "OBSTRUCT", 3: "FABRICATE", 4: "WATER", 5: "ACCURATE", 6: "PROJECT" },
          answers: { 1: "disruption", 2: "unobstructed", 3: "Prefabrication", 4: "watertight", 5: "accuracy", 6: "projected" },
          why: {
            1: ["Substantivo de disrupt — disruption.", "Noun from disrupt — disruption."],
            2: ["Un- + obstructed — unobstructed.", "Un- + obstructed — unobstructed."],
            3: ["Pre- + fabrication — Prefabrication.", "Pre- + fabrication — Prefabrication."],
            4: ["Adjetivo composto — watertight.", "Compound adjective — watertight."],
            5: ["Substantivo de accurate — accuracy.", "Noun from accurate — accuracy."],
            6: ["Particípio — projected.", "Participle — projected."]
          } },
        { lines: [
            ["The link had to be able to resist typhoons.", "WITHSTAND", "The link had to [[1]] typhoons."],
            ["The islands act as transition points.", "SERVE", "The islands [[2]] transition points."],
            ["Conventional reclamation would have taken years.", "TAKEN", "Conventional reclamation would [[3]] years."],
            ["Traffic was much lower than the projections.", "SHORT", "Traffic fell well [[4]] projections."],
            ["Long-term value depends on how much the economies use it.", "FULLY", "Long-term value depends on [[5]] economies use it."]
          ],
          answers: {
            1: ["be able to withstand"],
            2: ["serve as"],
            3: ["have taken"],
            4: ["short of the", "short of"],
            5: ["how fully the"]
          },
          why: {
            1: ["Be able to + withstand.", "Be able to + withstand."],
            2: ["Serve as.", "Serve as."],
            3: ["Would have + particípio.", "Would have + participle."],
            4: ["Fall short of.", "Fall short of."],
            5: ["How fully — em que medida.", "How fully."]
          } }
      ]
    },
    C1: {
      text: `
<h2>A bridge–island–tunnel system and the economics of megaprojects</h2>
<p>The Hong Kong–Zhuhai–Macau Bridge is frequently described by its superlatives — the world's longest sea crossing at 55 kilometers, with the longest immersed road tunnel — but its design is better understood as an exercise in reconciling incompatible demands. The Pearl River estuary carries dense container traffic towards some of the world's largest ports; Hong Kong International Airport imposes strict height limits on structures near its approaches; seasonal typhoons generate extreme wind and wave loads; and the waters support a protected population of Chinese white dolphins. A continuous high-level bridge would have intruded into airspace, while a tunnel throughout would have been prohibitively expensive and technically daunting over such a distance.</p>
<p>The compromise was a hybrid: cable-stayed and continuous-girder bridges where navigation permits, a 6.7-kilometer immersed tube beneath the principal shipping channel, and two artificial islands that serve as portals and transition structures. The construction strategy emphasized industrialized, off-site production. The islands were formed by driving large-diameter steel cylinders into the seabed and filling them, a technique that compressed reclamation timelines from years to months and reduced dredging. The tunnel's 33 reinforced concrete elements, each weighing roughly 80,000 tonnes, were cast in a dedicated yard, floated to the site and immersed into a trench at depths of up to around 45 meters — far deeper than most immersed tunnels — where soft marine clays and strong currents made settlement control and joint alignment exceptionally demanding. The designers specified a 120-year service life, considerably longer than the norm, which in turn shaped decisions on concrete durability and corrosion protection.</p>
<p>The project's economic performance has been less straightforward than its engineering. Total investment, including link roads and border facilities, is commonly estimated at around 20 billion US dollars. Traffic in the early years fell well short of forecasts, reflecting quota systems for private vehicles, separate customs regimes and the disruption of cross-boundary travel during the COVID-19 pandemic. Reports of construction fatalities and environmental concerns attracted criticism as well.</p>
<p>Such a gap between technical achievement and early utilization is typical rather than exceptional among megaprojects. Infrastructure economists have long observed that very large projects tend to suffer from optimistic demand forecasts, and that their benefits — if they materialize — often depend on complementary policies outside the engineer's control. The HZMB thus raises a question familiar from many fixed links: whether a structure designed to last 120 years should be judged by its first decade of traffic at all.</p>`,
      vocab: [["to reconcile", "conciliar"], ["incompatible", "incompatível"], ["approach (airport)", "aproximação (de pouso)"], ["wave load", "carga de ondas"], ["to intrude into", "invadir"], ["prohibitively expensive", "proibitivamente caro"], ["daunting", "intimidador, assustador"], ["hybrid", "híbrido"], ["continuous girder", "viga contínua"], ["off-site production", "produção fora do canteiro"], ["to compress a timeline", "encurtar um cronograma"], ["casting yard", "pátio de pré-moldagem"], ["marine clay", "argila marinha"], ["settlement", "recalque"], ["joint alignment", "alinhamento das juntas"], ["durability", "durabilidade"], ["corrosion protection", "proteção contra corrosão"], ["utilization", "utilização"], ["customs regime", "regime aduaneiro"], ["fatality", "morte (em acidente)"], ["demand forecast", "previsão de demanda"], ["to materialize", "concretizar-se"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: uma obra projetada para durar 120 anos deve ser julgada pelo tráfego dos primeiros anos? Como governos deveriam decidir se um megaprojeto vale a pena?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should a structure designed to last 120 years be judged by its traffic in the first years? How should governments decide whether a megaproject is worth it?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on how governments should judge whether a megaproject is worth it",
      ex: [
        [
          ["The author suggests that the bridge's design is best seen as ___.", ["a way of reconciling conflicting demands", "a record-breaking monument", "a political symbol"], "Conciliar exigências incompatíveis.", "Reconciling incompatible demands."],
          ["A tunnel throughout was rejected because it would have been ___.", ["too expensive and technically hard", "too short", "dangerous for dolphins"], "Caro demais e tecnicamente difícil.", "Too expensive and technically daunting."],
          ["Steel cylinders compressed reclamation timelines because they ___.", ["allowed islands to be formed in months", "were cheaper than sand", "required no dredging at all"], "Ilhas em meses, não anos.", "Islands in months, not years."],
          ["The 120-year service life influenced decisions on ___.", ["concrete durability and corrosion protection", "the bridge's color", "toll prices"], "Durabilidade e proteção contra corrosão.", "Durability and corrosion protection."],
          ["According to the text, low early traffic is ___ among megaprojects.", ["typical", "rare", "unknown"], "É típico.", "It is typical."],
          ["The final question suggests that ___.", ["short-term traffic may be the wrong measure", "the project failed", "the bridge should be closed"], "O tráfego inicial pode ser a medida errada.", "Early traffic may be the wrong measure."]
        ],
        { lines: [
            "Its design is better understood [[1]] an exercise in reconciling demands.",
            "The airport imposes strict height limits [[2]] structures near its approaches.",
            "A continuous high-level bridge would have intruded [[3]] airspace.",
            "The islands serve [[4]] portals and transition structures.",
            "The technique compressed reclamation timelines from years [[5]] months.",
            "Traffic fell well short [[6]] forecasts.",
            "Such a gap is typical rather [[7]] exceptional.",
            "Benefits often depend on policies outside the engineer's [[8]]."
          ],
          answers: { 1: "as", 2: "on", 3: "into", 4: "as", 5: "to", 6: "of", 7: "than", 8: "control" },
          why: {
            1: ["Be understood as.", "Be understood as."],
            2: ["Impose limits on — impor limites a.", "Impose limits on."],
            3: ["Intrude into — invadir.", "Intrude into."],
            4: ["Serve as.", "Serve as."],
            5: ["From X to Y.", "From X to Y."],
            6: ["Fall short of.", "Fall short of."],
            7: ["Rather than.", "Rather than."],
            8: ["Outside someone's control — fora do controle de.", "Outside someone's control."]
          } },
        { lines: [
            "The demands of the site were partly [[1]].",
            "A long tunnel would have been [[2]] expensive.",
            "The engineers adopted a [[3]] solution.",
            "Settlement control was [[4]] demanding.",
            "Early [[5]] of the link was low.",
            "Demand forecasts for megaprojects are often too [[6]]."
          ],
          hint: { 1: "COMPATIBLE", 2: "PROHIBIT", 3: "HYBRIDITY", 4: "EXCEPTION", 5: "UTILIZE", 6: "OPTIMISM" },
          answers: { 1: "incompatible", 2: "prohibitively", 3: "hybrid", 4: "exceptionally", 5: "utilization", 6: "optimistic" },
          why: {
            1: ["In- + compatible — incompatible.", "In- + compatible — incompatible."],
            2: ["Prohibit → prohibitive → prohibitively.", "Prohibit → prohibitive → prohibitively."],
            3: ["Adjetivo — hybrid.", "Adjective — hybrid."],
            4: ["Exception → exceptional → exceptionally.", "Exception → exceptional → exceptionally."],
            5: ["Substantivo de utilize — utilization.", "Noun from utilize — utilization."],
            6: ["Adjetivo de optimism — optimistic.", "Adjective from optimism — optimistic."]
          } },
        { lines: [
            ["The design is best seen as a way of reconciling incompatible demands.", "UNDERSTOOD", "The design is [[1]] an exercise in reconciling incompatible demands."],
            ["A tunnel all the way would have cost far too much.", "PROHIBITIVELY", "A tunnel throughout would [[2]] expensive."],
            ["The technique reduced reclamation time from years to months.", "COMPRESSED", "The technique [[3]] from years to months."],
            ["Traffic was considerably lower than forecasts.", "WELL", "Traffic fell [[4]] forecasts."],
            ["Benefits often depend on policies the engineer cannot control.", "OUTSIDE", "Benefits often depend on policies [[5]] control."]
          ],
          answers: {
            1: ["better understood as", "best understood as"],
            2: ["have been prohibitively"],
            3: ["compressed reclamation timelines", "compressed reclamation time"],
            4: ["well short of"],
            5: ["outside the engineer's"]
          },
          why: {
            1: ["Be better understood as.", "Be better understood as."],
            2: ["Would have been + advérbio + adjetivo.", "Would have been + adverb + adjective."],
            3: ["Compress + objeto.", "Compress + object."],
            4: ["Fall well short of.", "Fall well short of."],
            5: ["Outside someone's control.", "Outside someone's control."]
          } }
      ]
    }
  }
};
