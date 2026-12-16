export default {
  set: "museu-nacional", area: "cultura", icon: "🏛️", order: 1071, year: 2018,
  title: "Rising from the Ashes",
  sub: { pt: "O incêndio do Museu Nacional (2018) e a reconstrução", en: "The National Museum fire (2018) and its reconstruction" },
  sum: { pt: "Na noite de 2 de setembro de 2018, um incêndio destruiu o Museu Nacional, no Rio de Janeiro, o museu mais antigo do Brasil, fundado em 1818. Grande parte de um acervo de cerca de 20 milhões de itens foi perdida. Nos escombros, porém, pesquisadores encontraram o crânio de Luzia, um dos fósseis humanos mais antigos das Américas. Desde então, o museu recebe doações do mundo todo e começou a reabrir em 2025. O texto conta a tragédia e a reconstrução.", en: "On the night of 2 September 2018, a fire destroyed the National Museum in Rio de Janeiro, Brazil's oldest museum, founded in 1818. Much of a collection of around 20 million items was lost. In the ruins, however, researchers found the skull of Luzia, one of the oldest human fossils in the Americas. Since then, the museum has received donations from around the world and began to reopen in 2025. The text tells the story of the tragedy and the rebuilding." },
  tags: ["culture", "cultura", "museum", "museu", "Museu Nacional", "Rio de Janeiro", "Brazil", "Brasil", "heritage", "patrimônio", "fire", "incêndio", "Luzia", "reconstruction", "science"],
  pro: "culture professional",
  about: "about the National Museum fire and its reconstruction",
  vocabCheck: "Check my culture and museum vocabulary: tell me if any term would sound wrong or unusual to an English-speaking museum professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a cultural magazine would phrase them.",
  sources: [
    ["Smithsonian Magazine — Brazil lost 80 percent of its National Museum collection in one night. Here's how it's fighting to rebuild", "https://www.smithsonianmag.com/science-nature/brazil-lost-80-percent-of-its-national-museum-collection-in-one-night-heres-how-its-fighting-to-rebuild-180988796/"],
    ["The Art Newspaper — National Museum of Brazil to partially reopen (2025)", "https://www.theartnewspaper.com/2025/06/02/national-museum-brazil-partial-reopening-devastating-fire"],
    ["Smithsonian Magazine — Five things we've learned since Brazil's devastating National Museum fire (2018)", "https://www.smithsonianmag.com/smart-news/these-are-latest-updates-brazils-devastating-national-museum-fire-180970232/"],
    ["Revista Pesquisa FAPESP — The pain of loss (2018)", "https://revistapesquisa.fapesp.br/en/the-pain-of-loss"],
  ],
  levels: {
    A2: {
      text: `
<h2>A museum in flames</h2>
<p>The National Museum in Rio de Janeiro is the oldest museum in Brazil. It was founded in 1818, and since 1892 it has been in a palace where the Brazilian royal family once lived. Before 2018, it had about 20 million objects: dinosaur bones, Egyptian mummies, meteorites, insects, ancient pottery and much more.</p>
<p>On the evening of 2 September 2018, just after the museum closed, a fire started. It began with an electrical problem. The fire spread very fast through the old building, and firefighters had problems finding enough water. The fire burned for about six hours. In the morning, only the walls were standing.</p>
<p>It was a terrible loss for Brazil and for the world. But there was some good news. Some collections were in other buildings and survived. The giant Bendegó meteorite, at the entrance, was not damaged. And in October, researchers found pieces of the skull of Luzia, a woman who lived about 11,500 years ago — one of the oldest people ever found in the Americas.</p>
<p>Since then, people and institutions from many countries have donated thousands of objects. In 2025, the museum opened some rooms to the public again, and the work continues.</p>`,
      vocab: [["oldest", "mais antigo"], ["to found", "fundar"], ["palace", "palácio"], ["royal family", "família real"], ["object", "objeto"], ["dinosaur", "dinossauro"], ["mummy", "múmia"], ["meteorite", "meteorito"], ["insect", "inseto"], ["pottery", "cerâmica"], ["electrical problem", "problema elétrico"], ["to spread", "espalhar-se"], ["loss", "perda"], ["to survive", "sobreviver"], ["entrance", "entrada"], ["to donate", "doar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Conte o que aconteceu com o Museu Nacional e o que foi salvo. Diga qual museu você gostaria de visitar e por quê.</p><p>Use o passado: <i>started, burned, survived, found</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Tell what happened to the National Museum and what was saved. Say which museum you would like to visit and why.</p><p>Use the past: <i>started, burned, survived, found</i>.</p>` },
      ex: [
        [
          ["The National Museum was founded in ___.", ["1818", "1892", "2018"], "1818.", "1818."],
          ["The museum was in a palace where ___.", ["the royal family once lived", "the president lives", "scientists studied"], "A família real morou.", "The royal family once lived."],
          ["The fire began with ___.", ["an electrical problem", "a lightning storm", "a cigarette"], "Um problema elétrico.", "An electrical problem."],
          ["Firefighters had problems because ___.", ["there was not enough water", "the doors were locked", "it was raining"], "Faltava água.", "There was not enough water."],
          ["Luzia lived about ___ years ago.", ["11,500", "1,150", "115,000"], "11.500.", "11,500."]
        ],
        [
          ["A very big, beautiful house for a king is a ___.", ["palace", "museum", "loss"], "Palace — palácio.", "Palace."],
          ["A rock that falls from space is a ___.", ["meteorite", "mummy", "skull"], "Meteorite — meteorito.", "Meteorite."],
          ["Objects made of baked clay are ___.", ["pottery", "insects", "walls"], "Pottery — cerâmica.", "Pottery."],
          ["To give something for free is to ___.", ["donate", "found", "spread"], "Donate — doar.", "Donate."],
          ["The way into a building is the ___.", ["entrance", "palace", "loss"], "Entrance — entrada.", "Entrance."]
        ],
        { lines: [
            "The museum was [[1]] in 1818.",
            "It had dinosaur bones and Egyptian [[2]].",
            "The fire [[3]] very fast through the building.",
            "It was a terrible [[4]] for Brazil.",
            "The Bendegó [[5]] was not damaged.",
            "Many institutions [[6]] objects to the museum."
          ],
          bank: ["founded", "mummies", "spread", "loss", "meteorite", "donated", "closed", "cars", "sold"],
          answers: { 1: "founded", 2: "mummies", 3: "spread", 4: "loss", 5: "meteorite", 6: "donated" },
          why: {
            1: ["Founded — fundado.", "Founded."],
            2: ["Mummies — múmias.", "Mummies."],
            3: ["Spread — espalhou-se.", "Spread."],
            4: ["Loss — perda.", "Loss."],
            5: ["Meteorite — meteorito.", "Meteorite."],
            6: ["Donated — doaram.", "Donated."]
          } },
        { id: "present-perfect-since", title: "Present Perfect with Since and For",
          ipt: "Escolha a forma certa: present perfect (has been / have donated) com since (desde) ou for (há, durante).",
          ien: "Choose the correct form: present perfect (has been / have donated) with since or for.",
          lines: [
            "The museum [[1]] in the palace since 1892.",
            "People [[2]] thousands of objects since the fire.",
            "The museum has existed [[3]] more than 200 years.",
            "Researchers have worked there [[4]] 2018.",
            "The rebuilding [[5]] for several years."
          ],
          opts: { 1: ["has been", "is", "was being"], 2: ["have donated", "donate", "has donate"], 3: ["for", "since", "during"], 4: ["since", "for", "from"], 5: ["has continued", "continues", "continue"] },
          answers: { 1: "has been", 2: "have donated", 3: "for", 4: "since", 5: "has continued" },
          why: {
            1: ["Desde 1892 até hoje — has been.", "From 1892 until now — has been."],
            2: ["Desde o incêndio — have donated.", "Since the fire — have donated."],
            3: ["Duração — for.", "Duration — for."],
            4: ["Ponto de partida — since.", "Starting point — since."],
            5: ["Até agora — has continued.", "Until now — has continued."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Brazil's National Museum: loss and rebirth</h2>
<p>Founded by King João VI in 1818, Rio de Janeiro's National Museum was the oldest scientific institution in Brazil and one of the largest natural history and anthropology museums in the Americas. Since 1892 it had occupied the Palace of São Cristóvão, the former home of the imperial family. Its collection of around 20 million items included the skeleton of a dinosaur found in Brazil, Egyptian mummies collected by Emperor Pedro II, rare indigenous artefacts, enormous libraries and millions of insects and other specimens.</p>
<p>On the evening of 2 September 2018, shortly after closing time, a fire started, apparently caused by an electrical fault in an air-conditioning unit. The flames spread quickly through the old wooden floors and ceilings. When firefighters arrived, the hydrants near the building did not have enough water, and they had to bring water from elsewhere. The fire lasted about six hours and destroyed most of the palace and the great majority of the collection. Many commentators pointed out that the museum had suffered from years of insufficient maintenance.</p>
<p>In the following months, researchers searched the ruins carefully. Some items survived, including the Bendegó meteorite, a 5-tonne iron rock displayed at the entrance, and parts of collections stored in other buildings. The most celebrated recovery came in October 2018, when fragments of Luzia were found. Luzia is the name given to a woman who lived about 11,500 years ago; her skull is one of the oldest human remains ever found in the Americas.</p>
<p>Reconstruction has been slow but steady. The façade and roof have been restored, and an international campaign has encouraged donations. By 2025, the museum had received about 14,000 objects from public and private collections in Brazil and abroad, and on 2 July 2025 it partially reopened to the public with a temporary exhibition. Full reopening is planned for the coming years, as the museum works not only to rebuild its walls but also to rebuild a collection for future generations.</p>`,
      vocab: [["scientific institution", "instituição científica"], ["natural history", "história natural"], ["anthropology", "antropologia"], ["to occupy", "ocupar"], ["imperial family", "família imperial"], ["indigenous", "indígena"], ["artefact", "artefato"], ["specimen", "espécime"], ["electrical fault", "falha elétrica"], ["air-conditioning unit", "aparelho de ar-condicionado"], ["ceiling", "teto"], ["hydrant", "hidrante"], ["maintenance", "manutenção"], ["ruins", "ruínas"], ["fragment", "fragmento"], ["remains", "restos"], ["steady", "constante"], ["façade", "fachada"], ["abroad", "no exterior"], ["temporary exhibition", "exposição temporária"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que o Brasil perdeu no incêndio e como o museu está sendo reconstruído. Termine com a sua opinião: o que as pessoas comuns podem fazer para proteger o patrimônio cultural?</p><p>Dica: use conectores como <i>however, fortunately, since then, in my opinion</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what Brazil lost in the fire and how the museum is being rebuilt. End with your opinion: what can ordinary people do to protect cultural heritage?</p><p>Tip: use linking words such as <i>however, fortunately, since then, in my opinion</i>.</p>` },
      ex: [
        [
          ["The museum was founded by ___.", ["King João VI", "Emperor Pedro II", "a university"], "D. João VI.", "King João VI."],
          ["The fire was apparently caused by ___.", ["an air-conditioning unit", "fireworks", "a gas leak"], "Um aparelho de ar-condicionado.", "An air-conditioning unit."],
          ["Firefighters had difficulty because ___.", ["nearby hydrants lacked water", "the roads were closed", "the building was locked"], "Os hidrantes não tinham água suficiente.", "Hydrants lacked water."],
          ["The Bendegó meteorite is ___.", ["a 5-tonne iron rock", "a small stone", "a painting"], "Uma rocha de ferro de 5 toneladas.", "A 5-tonne iron rock."],
          ["In July 2025, the museum ___.", ["partially reopened", "closed forever", "moved to São Paulo"], "Reabriu parcialmente.", "Partially reopened."]
        ],
        { title: "Museum Vocabulary in Context",
          lines: [
            "The collection included rare indigenous [[1]].",
            "It also held millions of insects and other [[2]].",
            "The fire was caused by an electrical [[3]].",
            "The museum had suffered from poor [[4]].",
            "Researchers found [[5]] of Luzia's skull.",
            "The museum received donations from [[6]]."
          ],
          bank: ["artefacts", "specimens", "fault", "maintenance", "fragments", "abroad", "paintings", "storm", "home"],
          answers: { 1: "artefacts", 2: "specimens", 3: "fault", 4: "maintenance", 5: "fragments", 6: "abroad" },
          why: {
            1: ["Artefacts — artefatos.", "Artefacts."],
            2: ["Specimens — espécimes.", "Specimens."],
            3: ["Electrical fault — falha elétrica.", "Electrical fault."],
            4: ["Maintenance — manutenção.", "Maintenance."],
            5: ["Fragments — fragmentos.", "Fragments."],
            6: ["Abroad — exterior.", "Abroad."]
          } },
        { lines: [
            "The museum was a major [[1]] institution.",
            "Many objects were [[2]] important.",
            "The [[3]] of the fire was enormous.",
            "Funding for the museum was [[4]] for years.",
            "Luzia's [[5]] was celebrated worldwide.",
            "The museum hopes for a full [[6]] soon."
          ],
          hint: { 1: "SCIENCE", 2: "HISTORY", 3: "DESTROY", 4: "SUFFICIENT", 5: "RECOVER", 6: "OPEN" },
          answers: { 1: "scientific", 2: "historically", 3: "destruction", 4: "insufficient", 5: "recovery", 6: "reopening" },
          why: {
            1: ["Adjetivo — scientific.", "Adjective — scientific."],
            2: ["Advérbio — historically.", "Adverb — historically."],
            3: ["Substantivo — destruction.", "Noun — destruction."],
            4: ["In- + sufficient — insufficient.", "Insufficient."],
            5: ["Substantivo — recovery.", "Noun — recovery."],
            6: ["Re- + opening — reopening.", "Reopening."]
          } },
        [
          ["The mention of insufficient maintenance suggests the fire was ___.", ["partly preventable", "completely unavoidable", "caused by visitors"], "Em parte evitável.", "Partly preventable."],
          ["Storing collections in other buildings proved ___.", ["important for saving some items", "useless", "dangerous"], "Importante para salvar alguns itens.", "Important for saving some items."],
          ["Finding Luzia was celebrated because ___.", ["she is one of the oldest humans found in the Americas", "she was a queen", "her skull was made of gold"], "É um dos humanos mais antigos achados nas Américas.", "She is one of the oldest humans in the Americas."],
          ["The phrase \"rebuild a collection\" suggests that ___.", ["new objects must be gathered over time", "the old objects can be repaired", "the museum will be empty"], "Novos objetos precisam ser reunidos com o tempo.", "New objects must be gathered over time."]
        ]
      ]
    },
    B2: {
      text: `
<h2>What a nation lost in one night</h2>
<p>When the National Museum in Rio de Janeiro celebrated its two-hundredth anniversary in June 2018, few could have imagined that within three months most of its collection would be reduced to ash. Founded by King João VI in 1818 and housed since 1892 in the Palace of São Cristóvão, the former imperial residence, it was Brazil's oldest scientific institution and a major centre for research in natural history, anthropology and archaeology. Its holdings, estimated at some 20 million items, ranged from fossils and meteorites to Egyptian mummies, Indigenous artefacts, recordings of languages no longer spoken and vast entomological collections.</p>
<p>On the night of 2 September 2018, shortly after the museum closed, a fire broke out — reportedly triggered by an overheating air-conditioning unit — and raced through the palace's wooden floors. Firefighters found the hydrants nearest the building dry and had to draw water from a nearby lake. By the time the blaze was extinguished, some six hours later, the building had been gutted. The disaster prompted a wave of anger and soul-searching, as researchers recalled years of underfunding, deteriorating wiring and delayed repairs that had left the collection vulnerable.</p>
<p>Recovery work in the ruins nonetheless produced moments of hope. Collections housed in separate buildings, including the herbarium and parts of the vertebrate and library holdings, had survived. The Bendegó meteorite, a 5.36-tonne mass of iron at the entrance, stood unharmed amid the debris. Most significantly, in October 2018, researchers recovered fragments of Luzia, an approximately 11,500-year-old skull that ranks among the oldest human remains ever found in the Americas and had been feared lost.</p>
<p>Reconstruction, coordinated by the Federal University of Rio de Janeiro with support from national and international partners, has advanced in stages: the façade and roof were restored first, and fundraising and donations have helped rebuild the collection, with around 14,000 items received from institutions and collectors worldwide. The museum reopened partially in July 2025, and full reopening is expected later. The tragedy has become a reference point in debates on heritage protection, a reminder that the survival of a collection depends less on its value than on the unglamorous, continuous work of maintaining the buildings that hold it.</p>`,
      vocab: [["to be reduced to ash", "virar cinzas"], ["to be housed", "estar instalado"], ["imperial residence", "residência imperial"], ["holdings", "acervo"], ["entomological", "entomológico"], ["to be triggered", "ser desencadeado"], ["overheating", "superaquecimento"], ["to race through", "espalhar-se rapidamente"], ["to draw water", "retirar água"], ["to extinguish", "extinguir"], ["gutted", "destruído por dentro"], ["soul-searching", "autoexame, reflexão"], ["underfunding", "falta de verbas"], ["wiring", "fiação"], ["vulnerable", "vulnerável"], ["herbarium", "herbário"], ["vertebrate", "vertebrado"], ["unharmed", "ileso"], ["amid", "em meio a"], ["unglamorous", "sem glamour"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo de revista cultural, o que aconteceu com o Museu Nacional e o que foi recuperado.</li><li>Proponha três medidas para evitar tragédias semelhantes em museus e prédios históricos.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a cultural magazine article, what happened to the National Museum and what was recovered.</li><li>Propose three measures to prevent similar tragedies in museums and historic buildings.</li></ol>` },
      ex: [
        [
          ["The fire happened ___ after the museum's 200th anniversary.", ["about three months", "ten years", "one day"], "Cerca de três meses depois.", "About three months after."],
          ["The museum's holdings included ___.", ["recordings of languages no longer spoken", "modern cars", "only paintings"], "Gravações de línguas extintas.", "Recordings of extinct languages."],
          ["Firefighters drew water from ___.", ["a nearby lake", "the sea", "a swimming pool"], "Um lago próximo.", "A nearby lake."],
          ["The fire led to soul-searching about ___.", ["years of underfunding and poor maintenance", "too many visitors", "a lack of guards"], "Anos de falta de verbas e manutenção.", "Underfunding and poor maintenance."],
          ["The author's final lesson is that a collection's survival depends on ___.", ["continuous maintenance", "its market value", "its fame"], "Manutenção contínua.", "Continuous maintenance."]
        ],
        { lines: [
            "Few could have imagined that most of its collection would be reduced [[1]] ash.",
            "It had been housed [[2]] the palace since 1892.",
            "Its holdings ranged [[3]] fossils to mummies.",
            "The fire was reportedly triggered [[4]] an overheating unit.",
            "By the time the blaze was extinguished, the building [[5]] been gutted.",
            "Underfunding had left the collection [[6]].",
            "The meteorite stood unharmed [[7]] the debris.",
            "Survival depends less on value [[8]] on maintenance."
          ],
          answers: { 1: "to", 2: "in", 3: "from", 4: "by", 5: "had", 6: "vulnerable", 7: "amid", 8: "than" },
          why: {
            1: ["Reduce to ash.", "Reduce to ash."],
            2: ["Housed in.", "Housed in."],
            3: ["Range from X to Y.", "Range from X to Y."],
            4: ["Passiva — by.", "Passive — by."],
            5: ["Past perfect — had been.", "Past perfect — had been."],
            6: ["Leave X vulnerable.", "Leave X vulnerable."],
            7: ["Amid — em meio a.", "Amid."],
            8: ["Less X than Y.", "Less X than Y."]
          } },
        { lines: [
            "The museum had vast [[1]] collections of insects.",
            "The unit had been [[2]].",
            "The building was completely [[3]].",
            "Years of [[4]] had weakened the museum.",
            "The meteorite remained [[5]].",
            "Maintenance is [[6]] but essential work."
          ],
          hint: { 1: "ENTOMOLOGY", 2: "HEAT", 3: "GUT", 4: "FUND", 5: "HARM", 6: "GLAMOUR" },
          answers: { 1: "entomological", 2: "overheating", 3: "gutted", 4: "underfunding", 5: "unharmed", 6: "unglamorous" },
          why: {
            1: ["Adjetivo — entomological.", "Adjective — entomological."],
            2: ["Over- + heating — overheating.", "Overheating."],
            3: ["Particípio — gutted.", "Past participle — gutted."],
            4: ["Under- + funding — underfunding.", "Underfunding."],
            5: ["Un- + harmed — unharmed.", "Unharmed."],
            6: ["Un- + glamorous — unglamorous.", "Unglamorous."]
          } },
        { lines: [
            ["Most of the collection was turned into ash.", "REDUCED", "Most of the collection [[1]] ash."],
            ["The museum had been in the palace since 1892.", "HOUSED", "The museum [[2]] the palace since 1892."],
            ["Firefighters had to take water from a nearby lake.", "DRAW", "Firefighters had to [[3]] a nearby lake."],
            ["Underfunding made the collection vulnerable.", "LEFT", "Underfunding had [[4]] vulnerable."],
            ["A collection's survival depends more on maintenance than on its value.", "LESS", "A collection's survival depends [[5]] value than on maintenance."]
          ],
          answers: {
            1: ["was reduced to"],
            2: ["had been housed in"],
            3: ["draw water from"],
            4: ["left the collection"],
            5: ["less on its"]
          },
          why: {
            1: ["Passiva — be reduced to.", "Passive — be reduced to."],
            2: ["Past perfect passivo.", "Past perfect passive."],
            3: ["Draw water from.", "Draw water from."],
            4: ["Leave X + adjetivo.", "Leave X + adjective."],
            5: ["Less X than Y.", "Less X than Y."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The National Museum and the politics of preservation</h2>
<p>Catastrophic losses of cultural heritage are rarely the product of a single cause. The fire that consumed Rio de Janeiro's National Museum on the night of 2 September 2018 began, according to investigators, with an overheating air-conditioning unit; but the speed and scale of the destruction reflected decades of accumulated vulnerability. Founded in 1818 and housed since 1892 in the former imperial palace of São Cristóvão, the museum held an estimated 20 million items spanning natural history, anthropology and archaeology. Within roughly six hours, most of the building and the overwhelming majority of its collection had been lost.</p>
<p>The circumstances of the fire made it emblematic. Firefighters arriving at the scene found the nearest hydrants without adequate pressure and resorted to drawing water from a lake in the surrounding park. Researchers and staff had long warned of deteriorating electrical installations, chronic underfunding and the absence of a modern fire-suppression system — warnings that, in retrospect, read as a chronicle of a disaster foretold. The loss encompassed irreplaceable material: type specimens on which scientific species descriptions depend, Indigenous artefacts and documentation of cultures whose languages are no longer spoken, and archives that could not be reconstituted from any other source.</p>
<p>Against this background, the recoveries took on outsized symbolic weight. Collections kept in annex buildings, notably the herbarium and parts of the zoological and library holdings, escaped the flames. The Bendegó meteorite, a 5.36-tonne iron mass that had stood at the entrance for more than a century, emerged unscathed. Above all, the retrieval in October 2018 of fragments of Luzia — a skull of roughly 11,500 years that is among the oldest human remains in the Americas — offered a measure of consolation, affirming that something of the museum's scientific core endured.</p>
<p>The reconstruction led by the Federal University of Rio de Janeiro and its partners has been deliberately framed as more than restoration. Alongside the rebuilding of the palace's façade and roof, the institution has solicited donations to reconstitute its collections, receiving around 14,000 items from Brazil and abroad, and partially reopened in July 2025. The deeper lesson, however, concerns prevention rather than recovery. Heritage is rarely lost for want of public affection; it is lost when the routine, unspectacular work of maintenance is persistently deferred. The National Museum's fate is thus as much an indictment of neglect as a story of resilience.</p>`,
      vocab: [["catastrophic", "catastrófico"], ["accumulated", "acumulado"], ["to span", "abranger"], ["emblematic", "emblemático"], ["to resort to", "recorrer a"], ["fire-suppression system", "sistema de combate a incêndio"], ["foretold", "anunciado"], ["to encompass", "abranger"], ["irreplaceable", "insubstituível"], ["type specimen", "espécime-tipo"], ["to reconstitute", "reconstituir"], ["outsized", "desproporcional"], ["annex", "anexo"], ["unscathed", "ileso"], ["retrieval", "recuperação"], ["consolation", "consolo"], ["to solicit", "solicitar"], ["for want of", "por falta de"], ["to defer", "adiar"], ["indictment", "acusação, condenação"], ["resilience", "resiliência"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: quem deve ser responsável pela preservação do patrimônio cultural — o Estado, a iniciativa privada ou a sociedade como um todo?</p><p>Apresente os dois lados, use o caso do Museu Nacional como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: who should be responsible for preserving cultural heritage — the state, the private sector or society as a whole?</p><p>Present both sides, use the National Museum case as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on who should be responsible for preserving cultural heritage",
      ex: [
        [
          ["The author argues that the destruction reflected ___.", ["decades of accumulated vulnerability", "a single unlucky accident", "an attack"], "Décadas de vulnerabilidade acumulada.", "Decades of accumulated vulnerability."],
          ["The warnings of staff are described as ___.", ["a chronicle of a disaster foretold", "exaggerated", "recent"], "Crônica de um desastre anunciado.", "A chronicle of a disaster foretold."],
          ["Type specimens are important because ___.", ["scientific species descriptions depend on them", "they are valuable to collectors", "they are decorative"], "Descrições científicas de espécies dependem deles.", "Species descriptions depend on them."],
          ["The recoveries had ___ symbolic weight.", ["outsized", "little", "no"], "Desproporcional.", "Outsized."],
          ["The reconstruction is framed as ___.", ["more than restoration", "a simple repair", "a temporary measure"], "Mais do que restauração.", "More than restoration."],
          ["According to the author, heritage is usually lost because ___.", ["maintenance is persistently deferred", "people do not care", "visitors damage it"], "A manutenção é adiada repetidamente.", "Maintenance is persistently deferred."]
        ],
        { lines: [
            "Catastrophic losses are rarely the product [[1]] a single cause.",
            "The collection spanned natural history, anthropology [[2]] archaeology.",
            "Firefighters resorted [[3]] drawing water from a lake.",
            "The warnings read as a chronicle of a disaster [[4]].",
            "The recoveries took [[5]] outsized symbolic weight.",
            "The meteorite emerged [[6]].",
            "Heritage is rarely lost for want [[7]] public affection.",
            "The fate is as much an indictment of neglect [[8]] a story of resilience."
          ],
          answers: { 1: "of", 2: "and", 3: "to", 4: "foretold", 5: "on", 6: "unscathed", 7: "of", 8: "as" },
          why: {
            1: ["The product of.", "The product of."],
            2: ["X, Y and Z.", "X, Y and Z."],
            3: ["Resort to + -ing.", "Resort to + -ing."],
            4: ["Foretold — anunciado.", "Foretold."],
            5: ["Take on — assumir.", "Take on."],
            6: ["Unscathed — ileso.", "Unscathed."],
            7: ["For want of.", "For want of."],
            8: ["As much X as Y.", "As much X as Y."]
          } },
        { lines: [
            "The losses were truly [[1]].",
            "The fire became an [[2]] case.",
            "Many lost items were [[3]].",
            "Collections in [[4]] buildings survived.",
            "Luzia's [[5]] offered some consolation.",
            "The story is also one of [[6]]."
          ],
          hint: { 1: "CATASTROPHE", 2: "EMBLEM", 3: "REPLACE", 4: "ANNEX", 5: "RETRIEVE", 6: "RESILIENT" },
          answers: { 1: "catastrophic", 2: "emblematic", 3: "irreplaceable", 4: "annex", 5: "retrieval", 6: "resilience" },
          why: {
            1: ["Adjetivo — catastrophic.", "Adjective — catastrophic."],
            2: ["Adjetivo — emblematic.", "Adjective — emblematic."],
            3: ["Ir- + replaceable.", "Ir- + replaceable."],
            4: ["Substantivo como adjetivo — annex.", "Noun as modifier — annex."],
            5: ["Substantivo — retrieval.", "Noun — retrieval."],
            6: ["Substantivo — resilience.", "Noun — resilience."]
          } },
        { lines: [
            ["One cause alone rarely produces catastrophic losses.", "PRODUCT", "Catastrophic losses are rarely [[1]] a single cause."],
            ["Firefighters had no choice but to take water from a lake.", "RESORTED", "Firefighters [[2]] water from a lake."],
            ["The meteorite came out completely undamaged.", "UNSCATHED", "The meteorite [[3]]."],
            ["Heritage is rarely lost because people lack affection for it.", "WANT", "Heritage is rarely lost [[4]] affection."],
            ["The fate shows neglect just as much as resilience.", "INDICTMENT", "The fate is as much [[5]] neglect as a story of resilience."]
          ],
          answers: {
            1: ["the product of"],
            2: ["resorted to drawing", "resorted to taking"],
            3: ["emerged completely unscathed", "came out completely unscathed", "was left unscathed"],
            4: ["for want of public", "for want of"],
            5: ["an indictment of"]
          },
          why: {
            1: ["The product of.", "The product of."],
            2: ["Resort to + -ing.", "Resort to + -ing."],
            3: ["Emerge unscathed.", "Emerge unscathed."],
            4: ["For want of.", "For want of."],
            5: ["An indictment of.", "An indictment of."]
          } }
      ]
    }
  }
};
