export default {
  set: "endurance-found", area: "historia", icon: "🚢", order: 1041, year: 2022,
  title: "Found Beneath the Ice",
  sub: { pt: "A descoberta do Endurance, navio de Shackleton, na Antártida (2022)", en: "The discovery of Shackleton's ship Endurance in Antarctica (2022)" },
  sum: { pt: "Em 1915, o navio Endurance, do explorador Ernest Shackleton, ficou preso no gelo do Mar de Weddell, na Antártida, e afundou. Toda a tripulação sobreviveu, numa das maiores histórias de resistência já contadas. Em março de 2022, cem anos depois do funeral de Shackleton, uma expedição encontrou o navio a mais de 3.000 metros de profundidade, impressionantemente bem conservado. O texto conta a história do naufrágio e da busca.", en: "In 1915, explorer Ernest Shackleton's ship Endurance became trapped in the ice of the Weddell Sea, in Antarctica, and sank. The whole crew survived, in one of the greatest survival stories ever told. In March 2022, a hundred years after Shackleton's funeral, an expedition found the ship more than 3,000 metres deep, remarkably well preserved. The text tells the story of the shipwreck and the search." },
  tags: ["history", "história", "exploration", "exploração", "Antarctica", "Antártida", "Shackleton", "Endurance", "shipwreck", "naufrágio", "archaeology", "arqueologia", "leadership", "liderança", "survival"],
  pro: "historian",
  about: "about the discovery of Shackleton's ship Endurance",
  vocabCheck: "Check my history and exploration vocabulary: tell me if any term would sound wrong or unusual to an English-speaking historian, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a history magazine would phrase them.",
  sources: [
    ["Endurance22 — Endurance is found (2022)", "https://endurance22.org/endurance-is-found"],
    ["Scientific American — Legendary shipwreck of Shackleton's Endurance discovered in Antarctic waters (2022)", "https://www.scientificamerican.com/article/legendary-shipwreck-of-shackletons-endurance-is-discovered-in-antarctic-waters/"],
    ["National Oceanography Centre — Sir Ernest Shackleton's ship Endurance discovered (2022)", "https://noc.ac.uk/news/sir-ernest-shackletons-ship-endurance-discovered"],
    ["Geographical — Wreck of Ernest Shackleton's Endurance found (2022)", "https://geographical.co.uk/science-environment/wreck-of-ernest-shackletons-endurance-found"],
  ],
  levels: {
    A2: {
      text: `
<h2>A ship under the ice</h2>
<p>In 1914, the British explorer Ernest Shackleton left England with 27 men on a wooden ship called Endurance. His plan was to cross Antarctica on foot, from one side to the other. But in the Weddell Sea, the ship got stuck in the ice. For months, the men waited. Slowly, the ice crushed the ship, and in November 1915 it sank.</p>
<p>The men lived on the ice for months. Then they took small boats to a lonely island. From there, Shackleton and five men sailed 1,300 kilometres across a terrible ocean to get help. Amazingly, every member of the crew survived.</p>
<p>For more than 100 years, nobody saw the Endurance again. The Weddell Sea is very cold and full of ice, so it is very difficult to search there. In 2022, a team on a South African ship called Agulhas II tried again. They used underwater robots to look at the bottom of the sea.</p>
<p>On 5 March 2022 — 100 years after Shackleton's funeral — they found it, 3,008 metres deep. The ship was in excellent condition, and its name, ENDURANCE, was still clear on the back. The team took photos and videos but did not touch it. The wreck is protected by international law.</p>`,
      vocab: [["explorer", "explorador"], ["wooden", "de madeira"], ["to cross", "atravessar"], ["on foot", "a pé"], ["to get stuck", "ficar preso"], ["to crush", "esmagar"], ["to sink", "afundar"], ["lonely", "isolado, solitário"], ["island", "ilha"], ["to sail", "navegar"], ["crew", "tripulação"], ["to survive", "sobreviver"], ["underwater robot", "robô submarino"], ["bottom of the sea", "fundo do mar"], ["deep", "profundo"], ["wreck", "naufrágio, destroços"], ["to protect", "proteger"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Conte o que aconteceu com o Endurance em 1915 e o que aconteceu em 2022.</p><p>Use o passado: <i>got stuck, sank, survived, found</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Tell what happened to Endurance in 1915 and what happened in 2022.</p><p>Use the past: <i>got stuck, sank, survived, found</i>.</p>` },
      ex: [
        [
          ["Shackleton's plan was to ___.", ["cross Antarctica on foot", "find a new island", "catch whales"], "Atravessar a Antártida a pé.", "Cross Antarctica on foot."],
          ["The Endurance sank because ___.", ["the ice crushed it", "it hit a rock", "there was a fire"], "O gelo a esmagou.", "The ice crushed it."],
          ["Of the crew, ___.", ["every member survived", "half survived", "nobody survived"], "Todos sobreviveram.", "Every member survived."],
          ["In 2022, the team searched with ___.", ["underwater robots", "divers", "planes"], "Robôs submarinos.", "Underwater robots."],
          ["When they found the ship, the team ___.", ["took photos but did not touch it", "brought it to the surface", "took its name board"], "Fotografou, mas não tocou.", "Took photos but did not touch it."]
        ],
        [
          ["All the people who work on a ship are the ___.", ["crew", "island", "wreck"], "Crew — tripulação.", "Crew."],
          ["To go down under the water is to ___.", ["sink", "sail", "cross"], "Sink — afundar.", "Sink."],
          ["To stay alive after danger is to ___.", ["survive", "crush", "protect"], "Survive — sobreviver.", "Survive."],
          ["Made of wood is ___.", ["wooden", "deep", "lonely"], "Wooden — de madeira.", "Wooden."],
          ["The remains of a ship under the sea are a ___.", ["wreck", "crew", "robot"], "Wreck — destroços.", "Wreck."]
        ],
        { lines: [
            "Endurance was a [[1]] ship.",
            "In the Weddell Sea, it got [[2]] in the ice.",
            "The ice slowly [[3]] the ship.",
            "Every member of the [[4]] survived.",
            "The team used underwater [[5]].",
            "The wreck is [[6]] by international law."
          ],
          bank: ["wooden", "stuck", "crushed", "crew", "robots", "protected", "metal", "lost", "built"],
          answers: { 1: "wooden", 2: "stuck", 3: "crushed", 4: "crew", 5: "robots", 6: "protected" },
          why: {
            1: ["Wooden — de madeira.", "Wooden."],
            2: ["Get stuck — ficar preso.", "Get stuck."],
            3: ["Crushed — esmagou.", "Crushed."],
            4: ["Crew — tripulação.", "Crew."],
            5: ["Robots — robôs.", "Robots."],
            6: ["Protected — protegido.", "Protected."]
          } },
        { id: "past-continuous-2", title: "Was / Were + -ing",
          ipt: "Escolha a forma certa: passado contínuo (was/were + -ing) para ações em andamento, ou passado simples para ações completas.",
          ien: "Choose the correct form: past continuous (was/were + -ing) for actions in progress, or past simple for completed actions.",
          lines: [
            "The ship [[1]] through the Weddell Sea when it got stuck.",
            "The men [[2]] on the ice for months.",
            "While they were waiting, the ice slowly [[3]] the ship.",
            "In 2022, the robot [[4]] the sea floor when it found the wreck.",
            "The team [[5]] very happy when they saw the name."
          ],
          opts: { 1: ["was sailing", "were sailing", "sails"], 2: ["lived", "was living", "lives"], 3: ["crushed", "was crush", "crushing"], 4: ["was exploring", "were exploring", "explores"], 5: ["were", "was being", "are"] },
          answers: { 1: "was sailing", 2: "lived", 3: "crushed", 4: "was exploring", 5: "were" },
          why: {
            1: ["Ação em andamento, singular — was sailing.", "Action in progress — was sailing."],
            2: ["Período completo — lived.", "Completed period — lived."],
            3: ["Ação completa — crushed.", "Completed action — crushed."],
            4: ["Ação em andamento — was exploring.", "Action in progress — was exploring."],
            5: ["Estado no passado, plural — were.", "Past state, plural — were."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The search for Endurance</h2>
<p>In August 1914, just as the First World War was beginning, Ernest Shackleton sailed from England on the Imperial Trans-Antarctic Expedition. His goal was to make the first land crossing of Antarctica, from the Weddell Sea to the Ross Sea via the South Pole. In January 1915, before reaching land, his ship, Endurance, became trapped in the thick pack ice of the Weddell Sea. For ten months the crew of 28 lived on board as the ice carried the ship slowly north. Eventually the pressure of the ice broke its wooden hull, and in November 1915 Endurance sank.</p>
<p>What followed became a legend. The men camped on the moving ice, then escaped in three lifeboats to Elephant Island. Shackleton and five companions sailed about 800 nautical miles in a small open boat to South Georgia, crossed its unexplored mountains and reached a whaling station. He then organized a rescue, and by August 1916 every man had been saved.</p>
<p>Finding the ship seemed almost impossible. The Weddell Sea is covered by ice for much of the year, and earlier searches had failed. In February 2022, the Endurance22 expedition, organized by the Falklands Maritime Heritage Trust, set out from Cape Town on the South African icebreaker S.A. Agulhas II. The team used autonomous underwater vehicles to scan a search area based on the position recorded by Endurance's captain, Frank Worsley, using a sextant over a century earlier.</p>
<p>On 5 March 2022, exactly 100 years after Shackleton's funeral, the vehicles found the wreck at a depth of 3,008 metres, about four miles from Worsley's recorded position. The ship was sitting upright on the seabed, remarkably intact, with its name and a star clearly visible on the stern. Because the cold water lacks the wood-eating creatures found in other oceans, the timber had barely decayed. The expedition filmed and surveyed the wreck without touching it, as it is a protected historic monument under the Antarctic Treaty.</p>`,
      vocab: [["expedition", "expedição"], ["land crossing", "travessia por terra"], ["via", "via, passando por"], ["pack ice", "banquisa, gelo marinho"], ["on board", "a bordo"], ["pressure", "pressão"], ["hull", "casco"], ["legend", "lenda"], ["to camp", "acampar"], ["lifeboat", "bote salva-vidas"], ["nautical mile", "milha náutica"], ["whaling station", "estação baleeira"], ["rescue", "resgate"], ["icebreaker", "quebra-gelo"], ["autonomous", "autônomo"], ["to scan", "varrer, escanear"], ["sextant", "sextante"], ["upright", "na posição vertical"], ["stern", "popa"], ["timber", "madeira"], ["to decay", "deteriorar-se"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que encontrar o Endurance era tão difícil e como a expedição de 2022 conseguiu. Termine com a sua opinião: o naufrágio deveria ser deixado onde está ou trazido para um museu? Por quê?</p><p>Dica: use conectores como <i>because, however, thanks to, finally</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why finding Endurance was so difficult and how the 2022 expedition succeeded. End with your opinion: should the wreck be left where it is or brought to a museum? Why?</p><p>Tip: use linking words such as <i>because, however, thanks to, finally</i>.</p>` },
      ex: [
        [
          ["Shackleton's expedition began ___.", ["as the First World War was starting", "after the war ended", "in 2022"], "Quando a Primeira Guerra começava.", "As the First World War was starting."],
          ["The crew lived on board for about ___.", ["ten months", "ten days", "ten years"], "Dez meses.", "Ten months."],
          ["Shackleton sailed to South Georgia in order to ___.", ["get help", "find gold", "explore whales"], "Buscar ajuda.", "Get help."],
          ["The search area was based on ___.", ["Worsley's recorded position", "satellite photos from 1915", "a guess"], "A posição registrada por Worsley.", "Worsley's recorded position."],
          ["The timber had barely decayed because ___.", ["the cold water lacks wood-eating creatures", "it was painted", "it was covered in ice"], "A água fria não tem criaturas que comem madeira.", "The water lacks wood-eating creatures."]
        ],
        { title: "History Vocabulary in Context",
          lines: [
            "Endurance was trapped in thick [[1]] ice.",
            "The pressure of the ice broke the ship's [[2]].",
            "The men escaped in three [[3]].",
            "The expedition used a South African [[4]].",
            "The wreck was sitting [[5]] on the seabed.",
            "Its name was visible on the [[6]]."
          ],
          bank: ["pack", "hull", "lifeboats", "icebreaker", "upright", "stern", "snow", "sails", "bow"],
          answers: { 1: "pack", 2: "hull", 3: "lifeboats", 4: "icebreaker", 5: "upright", 6: "stern" },
          why: {
            1: ["Pack ice — banquisa.", "Pack ice."],
            2: ["Hull — casco.", "Hull."],
            3: ["Lifeboats — botes salva-vidas.", "Lifeboats."],
            4: ["Icebreaker — quebra-gelo.", "Icebreaker."],
            5: ["Upright — em pé.", "Upright."],
            6: ["Stern — popa.", "Stern."]
          } },
        { lines: [
            "Shackleton led a famous [[1]].",
            "The story of the crew became a [[2]].",
            "Shackleton organized a successful [[3]].",
            "The vehicles were fully [[4]].",
            "The wreck was [[5]] intact.",
            "The ship is a [[6]] monument."
          ],
          hint: { 1: "EXPEDITE", 2: "LEGENDARY", 3: "RESCUER", 4: "AUTONOMY", 5: "REMARK", 6: "HISTORY" },
          answers: { 1: "expedition", 2: "legend", 3: "rescue", 4: "autonomous", 5: "remarkably", 6: "historic" },
          why: {
            1: ["Substantivo — expedition.", "Noun — expedition."],
            2: ["Substantivo — legend.", "Noun — legend."],
            3: ["Substantivo — rescue.", "Noun — rescue."],
            4: ["Adjetivo — autonomous.", "Adjective — autonomous."],
            5: ["Advérbio — remarkably.", "Adverb — remarkably."],
            6: ["Adjetivo — historic.", "Adjective — historic."]
          } },
        [
          ["The fact that every man survived suggests that Shackleton was ___.", ["an exceptional leader", "very lucky only", "careless"], "Um líder excepcional.", "An exceptional leader."],
          ["Finding the wreck only four miles from Worsley's position shows that his navigation was ___.", ["very accurate", "completely wrong", "unimportant"], "Muito precisa.", "Very accurate."],
          ["Finding it on the anniversary of the funeral was ___.", ["a coincidence", "planned by law", "impossible"], "Uma coincidência.", "A coincidence."],
          ["Not touching the wreck shows respect for ___.", ["its historical value and the law", "the robots", "the weather"], "Seu valor histórico e a lei.", "Its historical value and the law."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The ship that came back</h2>
<p>Few stories in the history of exploration have been retold as often as that of Endurance. Ernest Shackleton's Imperial Trans-Antarctic Expedition sailed in August 1914 with the ambition of making the first land crossing of the continent. Instead, its ship was beset by the pack ice of the Weddell Sea in January 1915, drifted helplessly for ten months and was finally crushed, sinking in November 1915. The ensuing ordeal — months on drifting floes, a desperate voyage in lifeboats to Elephant Island, and an 800-nautical-mile crossing of the Southern Ocean in a small open boat to South Georgia — ended with every member of the 28-strong crew rescued. The expedition failed in its objective yet became a byword for leadership in adversity.</p>
<p>The wreck itself remained beyond reach for over a century. The Weddell Sea's thick, shifting ice cover deterred and defeated previous searches, including one in 2019 that lost an underwater vehicle. The Endurance22 expedition, sponsored by the Falklands Maritime Heritage Trust, departed from Cape Town in February 2022 aboard the South African polar vessel S.A. Agulhas II. Its director of exploration, the marine archaeologist Mensun Bound, defined a search box around the sinking position calculated by Endurance's captain, Frank Worsley, using a sextant and chronometer in 1915.</p>
<p>After more than two weeks of surveying with hybrid autonomous underwater vehicles, the team located the wreck on 5 March 2022 — by coincidence, the centenary of Shackleton's funeral — at a depth of 3,008 metres and about four miles south of Worsley's fix. Images showed the ship upright on the seabed in what Bound called the finest wooden shipwreck he had ever seen: the hull largely intact, rigging tumbled over the deck and the name ENDURANCE arching across the stern beneath a five-pointed star. The near-freezing water and absence of wood-boring organisms had preserved the timbers almost as they were when they slipped beneath the ice.</p>
<p>The expedition deliberately left the site undisturbed. Endurance is designated a historic site and monument under the Antarctic Treaty, and the team surveyed and filmed it without contact. In that restraint lies part of the discovery's significance: modern technology made it possible to find the ship, but the decision to leave it where it lies reflects a view of shipwrecks as memorials rather than prizes.</p>`,
      vocab: [["to be beset", "ser cercado, preso"], ["to drift", "ficar à deriva"], ["helplessly", "impotente"], ["ensuing", "subsequente"], ["ordeal", "provação"], ["floe", "placa de gelo flutuante"], ["voyage", "viagem (marítima)"], ["byword", "sinônimo, símbolo"], ["adversity", "adversidade"], ["to deter", "dissuadir"], ["polar vessel", "navio polar"], ["marine archaeologist", "arqueólogo marinho"], ["chronometer", "cronômetro"], ["to survey", "levantar, mapear"], ["centenary", "centenário"], ["fix (navigation)", "posição determinada"], ["rigging", "cordame, mastreação"], ["wood-boring", "perfurador de madeira"], ["to designate", "designar"], ["restraint", "contenção"], ["memorial", "memorial"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Conte, como num artigo de revista, a história do Endurance e da sua descoberta.</li><li>Discuta a decisão de não tocar nos destroços: naufrágios históricos devem ser tratados como memoriais ou como fontes de objetos para museus?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Tell, as in a magazine article, the story of Endurance and its discovery.</li><li>Discuss the decision not to touch the wreck: should historic shipwrecks be treated as memorials or as sources of objects for museums?</li></ol>` },
      ex: [
        [
          ["The expedition is described as having ___.", ["failed in its objective but become a symbol of leadership", "achieved its main goal", "lost most of its crew"], "Falhado no objetivo, mas virado símbolo de liderança.", "Failed but became a symbol of leadership."],
          ["Earlier searches failed mainly because of ___.", ["the thick, shifting ice", "lack of money", "bad maps"], "O gelo espesso e móvel.", "The thick, shifting ice."],
          ["Mensun Bound defined the search area using ___.", ["Worsley's 1915 calculations", "satellite data from 1915", "local legends"], "Os cálculos de Worsley em 1915.", "Worsley's 1915 calculations."],
          ["The timbers were well preserved because of ___.", ["cold water and no wood-boring organisms", "a protective paint", "shallow water"], "Água fria e ausência de organismos que perfuram madeira.", "Cold water and no wood-boring organisms."],
          ["The author sees the decision to leave the wreck as treating it as ___.", ["a memorial", "a prize", "a tourist attraction"], "Um memorial.", "A memorial."]
        ],
        { lines: [
            "Few stories have been retold as often [[1]] that of Endurance.",
            "The ship was beset [[2]] pack ice.",
            "The ordeal ended [[3]] every crew member rescued.",
            "The expedition became a byword [[4]] leadership in adversity.",
            "The wreck remained beyond [[5]] for over a century.",
            "It was found about four miles south [[6]] Worsley's fix.",
            "It is designated a historic monument [[7]] the Antarctic Treaty.",
            "In that restraint lies part [[8]] the discovery's significance."
          ],
          answers: { 1: "as", 2: "by", 3: "with", 4: "for", 5: "reach", 6: "of", 7: "under", 8: "of" },
          why: {
            1: ["As often as.", "As often as."],
            2: ["Beset by.", "Beset by."],
            3: ["End with.", "End with."],
            4: ["A byword for.", "A byword for."],
            5: ["Beyond reach.", "Beyond reach."],
            6: ["South of.", "South of."],
            7: ["Under a treaty.", "Under a treaty."],
            8: ["Part of.", "Part of."]
          } },
        { lines: [
            "The ship drifted [[1]] for ten months.",
            "The [[2]] ordeal lasted many months.",
            "The thick ice [[3]] earlier searchers.",
            "The wreck was found on the [[4]] of Shackleton's funeral.",
            "The team showed admirable [[5]].",
            "The ship is now a [[6]] to the crew."
          ],
          hint: { 1: "HELP", 2: "ENSUE", 3: "DETERRENT", 4: "CENTURY", 5: "RESTRAIN", 6: "MEMORY" },
          answers: { 1: "helplessly", 2: "ensuing", 3: "deterred", 4: "centenary", 5: "restraint", 6: "memorial" },
          why: {
            1: ["Help + -less + -ly — helplessly.", "Adverb — helplessly."],
            2: ["Adjetivo -ing — ensuing.", "-ing adjective — ensuing."],
            3: ["Verbo no passado — deterred.", "Past verb — deterred."],
            4: ["Substantivo — centenary.", "Noun — centenary."],
            5: ["Substantivo — restraint.", "Noun — restraint."],
            6: ["Substantivo — memorial.", "Noun — memorial."]
          } },
        { lines: [
            ["The ship was trapped by the pack ice.", "BESET", "The ship [[1]] the pack ice."],
            ["The expedition became a symbol of leadership in adversity.", "BYWORD", "The expedition became [[2]] leadership in adversity."],
            ["Nobody could reach the wreck for over a century.", "BEYOND", "The wreck remained [[3]] for over a century."],
            ["The team left the site exactly as it was.", "UNDISTURBED", "The team [[4]]."],
            ["Part of the significance is found in that restraint.", "LIES", "In that restraint [[5]] the significance."]
          ],
          answers: {
            1: ["was beset by"],
            2: ["a byword for"],
            3: ["beyond reach"],
            4: ["left the site undisturbed"],
            5: ["lies part of"]
          },
          why: {
            1: ["Passiva — be beset by.", "Passive — be beset by."],
            2: ["A byword for.", "A byword for."],
            3: ["Beyond reach.", "Beyond reach."],
            4: ["Leave X undisturbed.", "Leave X undisturbed."],
            5: ["Inversão — In X lies Y.", "Inversion — In X lies Y."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Endurance and the ethics of discovery</h2>
<p>The discovery in March 2022 of Endurance, the ship of Sir Ernest Shackleton's Imperial Trans-Antarctic Expedition, was celebrated as both a technical triumph and an act of historical closure. Few narratives of exploration have exerted such lasting fascination. Beset by the pack ice of the Weddell Sea in January 1915 before it could land its shore party, the ship drifted for ten months before the pressure of the ice breached its hull; it sank in November of that year. The crew's subsequent survival — camping on disintegrating floes, reaching Elephant Island by lifeboat, and depending on an 800-nautical-mile crossing to South Georgia by Shackleton and five companions — culminated in the rescue of all 28 men. An expedition that failed in every stated aim became an enduring parable of leadership.</p>
<p>The wreck's recovery as an object of knowledge, if not of possession, presented formidable obstacles. The Weddell Sea's perennial ice and its gyre, which keeps floes circulating and compacting, had frustrated previous attempts. The Endurance22 expedition, organized by the Falklands Maritime Heritage Trust and operating from the South African icebreaker S.A. Agulhas II, combined archival scholarship with contemporary robotics. Its search box was predicated on the position fixed by the ship's captain, Frank Worsley, with sextant and chronometer in 1915 — an implicit test of the precision of early twentieth-century navigation. Hybrid autonomous underwater vehicles surveyed the seabed for more than two weeks before locating the vessel on 5 March 2022 at a depth of 3,008 metres, approximately four miles from Worsley's recorded fix.</p>
<p>What the cameras revealed exceeded expectations. Endurance sat upright and largely intact, its timbers preserved by near-freezing temperatures and the absence of the wood-boring organisms that consume wrecks in warmer waters; the name on its stern remained legible beneath a five-pointed star. The expedition's director of exploration, the marine archaeologist Mensun Bound, described it as the finest wooden shipwreck he had ever seen.</p>
<p>Equally notable was what the team chose not to do. Designated a historic site and monument under the Antarctic Treaty, the wreck was documented without being touched, and nothing was removed. That restraint reflects an evolution in underwater archaeology away from salvage and towards in situ preservation, informed by the recognition that wrecks are often graves or memorials as well as repositories of artefacts. The discovery thus demonstrated not only what technology now makes possible, but a maturing consensus about what discovery should entail: knowledge gained without possession, and memory honoured without disturbance.</p>`,
      vocab: [["closure", "encerramento"], ["to exert", "exercer"], ["shore party", "grupo de desembarque"], ["to breach", "romper"], ["disintegrating", "em desintegração"], ["to culminate in", "culminar em"], ["parable", "parábola"], ["formidable", "formidável, enorme"], ["perennial", "perene"], ["gyre", "giro (corrente oceânica)"], ["to compact", "compactar"], ["archival", "de arquivo"], ["predicated on", "baseado em"], ["implicit", "implícito"], ["legible", "legível"], ["salvage", "resgate (de bens), salvatagem"], ["in situ", "no local"], ["repository", "repositório"], ["artefact", "artefato"], ["consensus", "consenso"], ["to entail", "implicar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: naufrágios históricos devem ser deixados intactos no fundo do mar ou recuperados para que o público possa vê-los em museus?</p><p>Apresente os dois lados, use o caso do Endurance como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should historic shipwrecks be left intact on the seabed or recovered so that the public can see them in museums?</p><p>Present both sides, use the Endurance case as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether historic shipwrecks should be left in place or recovered",
      ex: [
        [
          ["The author describes the expedition of 1914–16 as having ___.", ["failed in every aim yet become a parable of leadership", "achieved all its goals", "lost its leader"], "Falhado em tudo, mas virado parábola de liderança.", "Failed but became a parable of leadership."],
          ["The Weddell Sea's gyre made searches difficult because it ___.", ["keeps ice circulating and compacting", "warms the water", "moves the wreck"], "Mantém o gelo circulando e se compactando.", "Keeps ice circulating and compacting."],
          ["The search was an implicit test of ___.", ["the precision of early navigation", "modern satellites", "Shackleton's diary"], "A precisão da navegação antiga.", "The precision of early navigation."],
          ["The wreck was preserved because of ___.", ["near-freezing water and no wood-boring organisms", "a protective coating", "shallow depth"], "Água quase congelada e ausência de organismos.", "Cold water and no wood-borers."],
          ["The team's restraint reflects a shift towards ___.", ["in situ preservation", "salvage", "tourism"], "Preservação no local.", "In situ preservation."],
          ["The author's final idea is that discovery should mean ___.", ["knowledge without possession", "ownership of artefacts", "rapid recovery"], "Conhecimento sem posse.", "Knowledge without possession."]
        ],
        { lines: [
            "Few narratives have exerted [[1]] lasting fascination.",
            "The pressure of the ice breached [[2]] hull.",
            "Their survival culminated [[3]] the rescue of all 28 men.",
            "The ice had frustrated previous [[4]].",
            "The search box was predicated [[5]] Worsley's position.",
            "The vessel was located at a depth [[6]] 3,008 metres.",
            "The wreck was documented without [[7]] touched.",
            "Underwater archaeology has moved away from salvage and [[8]] in situ preservation."
          ],
          answers: { 1: "such", 2: "its", 3: "in", 4: "attempts", 5: "on", 6: "of", 7: "being", 8: "towards" },
          why: {
            1: ["Such + adjetivo + substantivo.", "Such + adjective + noun."],
            2: ["Possessivo — its.", "Possessive — its."],
            3: ["Culminate in.", "Culminate in."],
            4: ["Previous attempts.", "Previous attempts."],
            5: ["Predicated on.", "Predicated on."],
            6: ["A depth of.", "A depth of."],
            7: ["Without being + particípio.", "Without being + past participle."],
            8: ["Away from X towards Y.", "Away from X towards Y."]
          } },
        { lines: [
            "The find brought a sense of historical [[1]].",
            "The floes were [[2]] beneath the men.",
            "The obstacles were [[3]].",
            "The name on the stern was still [[4]].",
            "Earlier archaeology often focused on [[5]].",
            "Wrecks are [[6]] of artefacts."
          ],
          hint: { 1: "CLOSE", 2: "INTEGRATE", 3: "FORMIDABLY", 4: "LEGIBILITY", 5: "SALVAGEABLE", 6: "REPOSITORY" },
          answers: { 1: "closure", 2: "disintegrating", 3: "formidable", 4: "legible", 5: "salvage", 6: "repositories" },
          why: {
            1: ["Substantivo — closure.", "Noun — closure."],
            2: ["Dis- + integrating.", "Dis- + integrating."],
            3: ["Adjetivo — formidable.", "Adjective — formidable."],
            4: ["Adjetivo — legible.", "Adjective — legible."],
            5: ["Substantivo — salvage.", "Noun — salvage."],
            6: ["Plural — repositories.", "Plural — repositories."]
          } },
        { lines: [
            ["Few stories have fascinated people for so long.", "EXERTED", "Few narratives [[1]] lasting fascination."],
            ["Their survival ended with the rescue of all 28 men.", "CULMINATED", "Their survival [[2]] of all 28 men."],
            ["The search box was based on Worsley's fix.", "PREDICATED", "The search box [[3]] Worsley's fix."],
            ["The team documented the wreck but never touched it.", "BEING", "The wreck was documented [[4]] touched."],
            ["The discovery shows what technology can now do.", "POSSIBLE", "The discovery shows what technology [[5]]."]
          ],
          answers: {
            1: ["have exerted such"],
            2: ["culminated in the rescue"],
            3: ["was predicated on"],
            4: ["without ever being"],
            5: ["now makes possible", "makes possible now"]
          },
          why: {
            1: ["Present perfect + such.", "Present perfect + such."],
            2: ["Culminate in.", "Culminate in."],
            3: ["Passiva — be predicated on.", "Passive — be predicated on."],
            4: ["Without being + particípio.", "Without being + past participle."],
            5: ["Make possible.", "Make possible."]
          } }
      ]
    }
  }
};
