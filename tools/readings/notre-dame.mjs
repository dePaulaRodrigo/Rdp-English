export default {
  set: "notre-dame", area: "historia", icon: "⛪", order: 1051, year: 2019,
  title: "Notre-Dame Rises Again",
  sub: { pt: "O incêndio da Catedral de Notre-Dame (2019) e a sua reabertura (2024)", en: "The Notre-Dame Cathedral fire (2019) and its reopening (2024)" },
  sum: { pt: "Em 15 de abril de 2019, um incêndio destruiu o telhado e a flecha da Catedral de Notre-Dame de Paris, construída a partir do século XII. O mundo assistiu ao vivo. Em poucas horas começaram as doações: 846 milhões de euros de 340 mil doadores em 150 países. Cerca de 2.000 profissionais — carpinteiros, pedreiros, restauradores — reconstruíram a catedral, em grande parte com técnicas medievais, e ela reabriu em dezembro de 2024. O texto conta essa história.", en: "On 15 April 2019, a fire destroyed the roof and spire of Notre-Dame Cathedral in Paris, built from the twelfth century onwards. The world watched live. Within hours, donations began: 846 million euros from 340,000 donors in 150 countries. Around 2,000 professionals — carpenters, stonemasons, restorers — rebuilt the cathedral, largely with medieval techniques, and it reopened in December 2024. The text tells this story." },
  tags: ["history", "história", "Notre-Dame", "Paris", "cathedral", "catedral", "heritage", "patrimônio", "restoration", "restauração", "Gothic", "gótico", "craftsmanship", "artesanato", "France"],
  pro: "historian",
  about: "about the Notre-Dame fire and restoration",
  vocabCheck: "Check my history and architecture vocabulary: tell me if any term would sound wrong or unusual to an English-speaking historian or architect, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a history magazine would phrase them.",
  sources: [
    ["Ministère de la Culture — Notre-Dame de Paris, renaissance d'un symbole", "https://www.culture.gouv.fr/dossiers/notre-dame-de-paris-renaissance-d-un-symbole"],
    ["CNN — Notre Dame's restoration (2024)", "https://amp.cnn.com/cnn/2024/11/30/style/notre-dame-reopening-restoration-intl"],
    ["Artnet News — Notre-Dame rises again: the stats behind the restoration (2024)", "https://news.artnet.com/art-world/notre-dame-restoration-stats-2578291"],
    ["The Irish Times — How a divided France came together to rebuild Notre-Dame (2024)", "https://www.irishtimes.com/world/europe/2024/12/29/how-a-divided-france-came-together-to-rebuild-notre-dame"],
  ],
  levels: {
    A2: {
      text: `
<h2>Fire at the cathedral</h2>
<p>Notre-Dame is a famous cathedral in the centre of Paris. Builders started it in the twelfth century, more than 850 years ago. Every year, millions of people visited it.</p>
<p>On the evening of 15 April 2019, a fire started in the roof. The roof was made of old oak wood, and it burned very fast. Thousands of people in the streets watched with sad faces, and millions watched on TV. At about 8 p.m., the tall, thin spire fell down. Firefighters worked all night, and they saved the stone walls, the two towers and many works of art.</p>
<p>The next day, people around the world started giving money. In the end, 340,000 people from 150 countries gave 846 million euros. About 2,000 workers — carpenters, stonemasons, glassmakers and others — rebuilt the cathedral. They used 1,300 oak trees to make a new roof exactly like the old one, and they built a new spire just like the one from the nineteenth century.</p>
<p>On 7 December 2024, five and a half years after the fire, Notre-Dame opened its doors again. Inside, the stones were clean and bright. Many visitors cried with happiness.</p>`,
      vocab: [["cathedral", "catedral"], ["builder", "construtor"], ["century", "século"], ["roof", "telhado"], ["oak", "carvalho"], ["to burn", "queimar"], ["spire", "flecha, torre pontiaguda"], ["to fall down", "cair, desabar"], ["firefighter", "bombeiro"], ["stone", "pedra"], ["tower", "torre"], ["work of art", "obra de arte"], ["carpenter", "carpinteiro"], ["stonemason", "pedreiro, canteiro"], ["to rebuild", "reconstruir"], ["bright", "claro, brilhante"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Conte o que aconteceu em 2019 e em 2024. Diga se você já visitou (ou gostaria de visitar) uma catedral famosa.</p><p>Use o passado: <i>started, burned, fell, opened</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Tell what happened in 2019 and in 2024. Say if you have visited (or would like to visit) a famous cathedral.</p><p>Use the past: <i>started, burned, fell, opened</i>.</p>` },
      ex: [
        [
          ["Notre-Dame was started in the ___.", ["twelfth century", "nineteenth century", "twentieth century"], "Século XII.", "Twelfth century."],
          ["The roof burned fast because it was made of ___.", ["old oak wood", "plastic", "glass"], "Madeira antiga de carvalho.", "Old oak wood."],
          ["Firefighters saved ___.", ["the stone walls and the towers", "the roof", "the spire"], "As paredes de pedra e as torres.", "The stone walls and the towers."],
          ["The donations came from ___.", ["340,000 people in 150 countries", "only French people", "one rich family"], "340 mil pessoas em 150 países.", "340,000 people in 150 countries."],
          ["Notre-Dame reopened in ___.", ["December 2024", "April 2020", "December 2019"], "Dezembro de 2024.", "December 2024."]
        ],
        [
          ["The top part that covers a building is the ___.", ["roof", "tower", "stone"], "Roof — telhado.", "Roof."],
          ["A person who works with wood is a ___.", ["carpenter", "firefighter", "builder"], "Carpenter — carpinteiro.", "Carpenter."],
          ["One hundred years is a ___.", ["century", "spire", "decade"], "Century — século.", "Century."],
          ["A person who stops fires is a ___.", ["firefighter", "stonemason", "visitor"], "Firefighter — bombeiro.", "Firefighter."],
          ["To build again is to ___.", ["rebuild", "burn", "fall down"], "Rebuild — reconstruir.", "Rebuild."]
        ],
        { lines: [
            "Notre-Dame is a famous [[1]] in Paris.",
            "In 2019, a fire started in the [[2]].",
            "The tall [[3]] fell down.",
            "[[4]] worked all night.",
            "Workers used 1,300 [[5]] trees for the new roof.",
            "In 2024, the cathedral opened its [[6]] again."
          ],
          bank: ["cathedral", "roof", "spire", "Firefighters", "oak", "doors", "museum", "Doctors", "windows"],
          answers: { 1: "cathedral", 2: "roof", 3: "spire", 4: "Firefighters", 5: "oak", 6: "doors" },
          why: {
            1: ["Cathedral — catedral.", "Cathedral."],
            2: ["Roof — telhado.", "Roof."],
            3: ["Spire — flecha.", "Spire."],
            4: ["Firefighters — bombeiros.", "Firefighters."],
            5: ["Oak trees — carvalhos.", "Oak trees."],
            6: ["Open its doors — abrir as portas.", "Open its doors."]
          } },
        { id: "ago-for-since", title: "Ago, For, After",
          ipt: "Escolha a palavra certa: ago (atrás), for (durante) ou after (depois de).",
          ien: "Choose the correct word: ago, for or after.",
          lines: [
            "Builders started Notre-Dame more than 850 years [[1]].",
            "Firefighters worked [[2]] many hours.",
            "The cathedral reopened five years [[3]] the fire.",
            "The fire happened several years [[4]].",
            "The cathedral was closed [[5]] more than five years."
          ],
          opts: { 1: ["ago", "for", "after"], 2: ["for", "ago", "after"], 3: ["after", "ago", "for"], 4: ["ago", "for", "after"], 5: ["for", "ago", "after"] },
          answers: { 1: "ago", 2: "for", 3: "after", 4: "ago", 5: "for" },
          why: {
            1: ["Tempo + ago — atrás.", "Time + ago."],
            2: ["For + duração.", "For + duration."],
            3: ["After + evento.", "After + event."],
            4: ["Tempo + ago — atrás.", "Time + ago."],
            5: ["For + duração.", "For + duration."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The rebirth of Notre-Dame</h2>
<p>For more than eight centuries, Notre-Dame de Paris has been one of the great symbols of France and of Gothic architecture. Construction began in 1163 and continued for almost two hundred years. Above its stone vaults was a huge timber framework, known as "the forest", made from oak trees cut in the thirteenth century, and above that rose a slender spire added in the nineteenth century by the architect Eugène Viollet-le-Duc.</p>
<p>On 15 April 2019, a fire broke out in the roof. Fed by the dry ancient wood, it spread quickly, and within an hour the spire collapsed through the vault into the nave. Firefighters fought for hours to stop the flames from reaching the bell towers, which might have brought down the whole building. They succeeded, and they also rescued many of the cathedral's most precious objects, including the relic known as the Crown of Thorns. The images of the burning cathedral shocked people all over the world.</p>
<p>The response was immediate. Within days, large companies and families had promised hundreds of millions of euros, and ordinary people sent small donations. In total, 340,000 donors from 150 countries gave about 846 million euros. After a period of making the building safe, there was a debate about whether to rebuild the spire in a modern style. The final decision was to restore the cathedral to its last known appearance, including Viollet-le-Duc's spire and an oak roof frame made with traditional methods.</p>
<p>The restoration brought together around 2,000 craftspeople and specialists. Carpenters shaped about 1,300 oak trees, often using hand tools similar to those of the Middle Ages; stonemasons cut new blocks; and the interior was carefully cleaned, revealing pale stone that had been dark for centuries. On 7 December 2024, Notre-Dame reopened with a ceremony led by the Archbishop of Paris, and the following day Mass was celebrated there again. The restoration cost around 700 million euros, and the remaining donations were set aside for further work on the cathedral.</p>`,
      vocab: [["Gothic", "gótico"], ["vault", "abóbada"], ["timber framework", "estrutura de madeira"], ["slender", "esguio, fino"], ["to break out", "começar (incêndio)"], ["ancient", "antigo"], ["to collapse", "desabar"], ["nave", "nave (da igreja)"], ["flame", "chama"], ["bell tower", "campanário"], ["to rescue", "resgatar"], ["precious", "precioso"], ["relic", "relíquia"], ["Crown of Thorns", "Coroa de Espinhos"], ["to restore", "restaurar"], ["appearance", "aparência"], ["craftspeople", "artesãos"], ["hand tool", "ferramenta manual"], ["Archbishop", "arcebispo"], ["to set aside", "reservar"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como Notre-Dame foi salva e reconstruída. Termine com a sua opinião: foi a decisão certa reconstruir a flecha exatamente como era, em vez de fazer um projeto moderno? Por quê?</p><p>Dica: use conectores como <i>after, then, however, in the end</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how Notre-Dame was saved and rebuilt. End with your opinion: was it the right decision to rebuild the spire exactly as it was, instead of a modern design? Why?</p><p>Tip: use linking words such as <i>after, then, however, in the end</i>.</p>` },
      ex: [
        [
          ["\"The forest\" was ___.", ["the oak framework of the roof", "a park near the cathedral", "a stained-glass window"], "A estrutura de carvalho do telhado.", "The oak roof framework."],
          ["The spire had been added ___.", ["in the nineteenth century", "in 1163", "in 2019"], "No século XIX.", "In the nineteenth century."],
          ["Firefighters focused on the bell towers because ___.", ["their collapse might have brought down the whole building", "the bells were valuable", "they were made of wood"], "A queda delas poderia derrubar o prédio todo.", "Their collapse could bring down the building."],
          ["The final decision was to ___.", ["restore the cathedral to its last known appearance", "build a glass roof", "leave it in ruins"], "Restaurar a catedral à última aparência conhecida.", "Restore its last known appearance."],
          ["The extra donations were ___.", ["set aside for further work", "returned", "lost"], "Reservadas para mais obras.", "Set aside for further work."]
        ],
        { title: "Architecture Vocabulary in Context",
          lines: [
            "Above the stone [[1]] was a timber framework.",
            "A fire [[2]] out in the roof.",
            "The spire collapsed into the [[3]].",
            "Firefighters [[4]] precious objects.",
            "Carpenters used hand [[5]] like those of the Middle Ages.",
            "The remaining money was set [[6]] for further work."
          ],
          bank: ["vaults", "broke", "nave", "rescued", "tools", "aside", "windows", "came", "lost"],
          answers: { 1: "vaults", 2: "broke", 3: "nave", 4: "rescued", 5: "tools", 6: "aside" },
          why: {
            1: ["Vaults — abóbadas.", "Vaults."],
            2: ["Break out — começar.", "Break out."],
            3: ["Nave — nave.", "Nave."],
            4: ["Rescued — resgataram.", "Rescued."],
            5: ["Hand tools — ferramentas manuais.", "Hand tools."],
            6: ["Set aside — reservar.", "Set aside."]
          } },
        { lines: [
            "Notre-Dame is a masterpiece of Gothic [[1]].",
            "The old wood was very dry and [[2]].",
            "The fire caused enormous [[3]].",
            "The [[4]] of the cathedral took five years.",
            "Each beam was made [[5]] with traditional tools.",
            "The clean stones gave a [[6]] new look."
          ],
          hint: { 1: "ARCHITECT", 2: "FLAME", 3: "DAMAGING", 4: "RESTORE", 5: "CARE", 6: "SURPRISE" },
          answers: { 1: "architecture", 2: "flammable", 3: "damage", 4: "restoration", 5: "carefully", 6: "surprising" },
          why: {
            1: ["Substantivo — architecture.", "Noun — architecture."],
            2: ["Adjetivo — flammable.", "Adjective — flammable."],
            3: ["Substantivo — damage.", "Noun — damage."],
            4: ["Substantivo — restoration.", "Noun — restoration."],
            5: ["Advérbio — carefully.", "Adverb — carefully."],
            6: ["Adjetivo -ing — surprising.", "-ing adjective — surprising."]
          } },
        [
          ["The huge number of donors suggests that Notre-Dame was seen as ___.", ["a symbol for people worldwide", "only a French monument", "a tourist attraction only"], "Um símbolo para pessoas do mundo todo.", "A symbol for people worldwide."],
          ["Using medieval techniques shows a desire to ___.", ["respect the original craftsmanship", "save money", "finish faster"], "Respeitar o trabalho artesanal original.", "Respect the original craftsmanship."],
          ["The pale stone \"that had been dark for centuries\" means that ___.", ["dirt had covered its real colour", "it was painted black", "the fire changed its colour"], "A sujeira cobria a cor verdadeira.", "Dirt had covered its real colour."],
          ["The text presents the reopening as ___.", ["both a cultural and a religious event", "only a tourist event", "a political protest"], "Um evento cultural e religioso.", "Both cultural and religious."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Five years to rebuild eight centuries</h2>
<p>When smoke began rising from the roof of Notre-Dame de Paris on the evening of 15 April 2019, few onlookers grasped how quickly the catastrophe would unfold. Within the hour, the cathedral's medieval oak roof frame — a lattice of beams so dense it was nicknamed "the forest" — was ablaze, and at around 7:50 p.m. the 96-metre spire designed by Eugène Viollet-le-Duc in the nineteenth century toppled through the vaulting into the nave. Firefighters made the decisive stand inside the north bell tower, where flames threatened the timber supporting the bells; had that structure failed, the tower might have collapsed and taken much of the façade with it. By morning the fire was out, the stone shell was standing, and the Crown of Thorns and many other treasures had been carried to safety.</p>
<p>Grief translated quickly into generosity. Pledges from wealthy families and corporations ran into hundreds of millions of euros within a day, and ultimately some 340,000 donors in 150 countries contributed around €846 million. The first years were devoted to securing a structure weakened by heat, water and the weight of fallen debris, including the delicate removal of tangled, fire-melted scaffolding. A public debate over whether the spire should be replaced with a contemporary design was settled in favour of fidelity: the cathedral would be restored to its last known state.</p>
<p>That decision shaped one of the most ambitious heritage projects of the century. Around 2,000 professionals took part. Carpenters converted roughly 1,300 oaks from French forests into a new frame, shaping many beams with axes in the manner of their medieval predecessors; stonemasons carved replacement blocks for the shattered vaults; and conservators cleaned the interior, stripping away centuries of grime to reveal limestone of an unexpected luminosity. The rebuilt spire, crowned once again by a gilded rooster, rose above Paris in 2023.</p>
<p>Notre-Dame reopened on 7 December 2024 with a ceremony led by the Archbishop of Paris, and Mass was celebrated at its new altar the next day. The restoration cost an estimated €700 million, with the surplus reserved for further work. Beyond its architectural achievement, the project offered something rarer: a demonstration that traditional crafts, often thought to be dying, could still be mobilized at scale.</p>`,
      vocab: [["onlooker", "espectador"], ["to grasp", "compreender"], ["to unfold", "desenrolar-se"], ["lattice", "treliça"], ["ablaze", "em chamas"], ["to topple", "tombar"], ["vaulting", "abobadamento"], ["decisive stand", "resistência decisiva"], ["façade", "fachada"], ["grief", "luto, pesar"], ["pledge", "promessa (de doação)"], ["debris", "escombros"], ["scaffolding", "andaime"], ["fidelity", "fidelidade"], ["heritage", "patrimônio"], ["predecessor", "antecessor"], ["shattered", "despedaçado"], ["conservator", "conservador-restaurador"], ["grime", "sujeira incrustada"], ["gilded", "dourado"], ["surplus", "excedente"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Conte, como num artigo de revista, os momentos decisivos do incêndio e da reconstrução.</li><li>Discuta o que a reconstrução de Notre-Dame mostrou sobre o valor dos ofícios tradicionais hoje.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Tell, as in a magazine article, the decisive moments of the fire and the reconstruction.</li><li>Discuss what the rebuilding of Notre-Dame showed about the value of traditional crafts today.</li></ol>` },
      ex: [
        [
          ["The firefighters' decisive stand took place ___.", ["inside the north bell tower", "on the spire", "in the crypt"], "Dentro da torre norte.", "Inside the north bell tower."],
          ["If the bell tower's timber had failed, ___.", ["the tower might have collapsed", "the bells would have rung", "the fire would have stopped"], "A torre poderia ter desabado.", "The tower might have collapsed."],
          ["The first years of work focused on ___.", ["making the damaged structure safe", "building the spire", "opening to tourists"], "Tornar a estrutura segura.", "Making the structure safe."],
          ["The debate over the spire was settled in favour of ___.", ["fidelity to its last known state", "a contemporary design", "no spire"], "Fidelidade ao último estado conhecido.", "Fidelity to its last state."],
          ["The author suggests the project showed that traditional crafts ___.", ["can still be mobilized at scale", "are completely dead", "are too expensive"], "Ainda podem ser mobilizados em grande escala.", "Can still be mobilized at scale."]
        ],
        { lines: [
            "Few onlookers grasped how quickly the catastrophe [[1]] unfold.",
            "The spire toppled [[2]] the vaulting into the nave.",
            "Had that structure [[3]], the tower might have collapsed.",
            "Grief translated quickly [[4]] generosity.",
            "Pledges ran [[5]] hundreds of millions of euros.",
            "The debate was settled in favour [[6]] fidelity.",
            "Carpenters shaped beams in the manner [[7]] their medieval predecessors.",
            "The surplus was reserved [[8]] further work."
          ],
          answers: { 1: "would", 2: "through", 3: "failed", 4: "into", 5: "into", 6: "of", 7: "of", 8: "for" },
          why: {
            1: ["Futuro no passado — would.", "Future in the past — would."],
            2: ["Through — através de.", "Through."],
            3: ["Condicional invertida — Had X failed.", "Inverted conditional — Had X failed."],
            4: ["Translate into.", "Translate into."],
            5: ["Run into — chegar a.", "Run into."],
            6: ["In favour of.", "In favour of."],
            7: ["In the manner of.", "In the manner of."],
            8: ["Reserved for.", "Reserved for."]
          } },
        { lines: [
            "Thousands of [[1]] watched in shock.",
            "The roof was [[2]] within an hour.",
            "The restoration showed great [[3]] to the original.",
            "Notre-Dame is part of the world's [[4]].",
            "The stone had an unexpected [[5]].",
            "The donations produced a [[6]]."
          ],
          hint: { 1: "LOOK", 2: "BLAZE", 3: "FAITHFUL", 4: "HERIT", 5: "LUMINOUS", 6: "PLUS" },
          answers: { 1: "onlookers", 2: "ablaze", 3: "fidelity", 4: "heritage", 5: "luminosity", 6: "surplus" },
          why: {
            1: ["On + lookers — onlookers.", "Onlookers."],
            2: ["A- + blaze — ablaze.", "Ablaze."],
            3: ["Substantivo — fidelity.", "Noun — fidelity."],
            4: ["Substantivo — heritage.", "Noun — heritage."],
            5: ["Substantivo — luminosity.", "Noun — luminosity."],
            6: ["Sur- + plus — surplus.", "Surplus."]
          } },
        { lines: [
            ["Few people understood how quickly the disaster would develop.", "GRASPED", "Few onlookers [[1]] the disaster would develop."],
            ["If that structure had failed, the tower might have collapsed.", "HAD", "[[2]] failed, the tower might have collapsed."],
            ["Sadness quickly turned into generosity.", "TRANSLATED", "Grief [[3]] generosity."],
            ["The debate ended with a decision for fidelity.", "FAVOUR", "The debate was settled [[4]] fidelity."],
            ["Carpenters worked in the same way as their medieval predecessors.", "MANNER", "Carpenters worked [[5]] their medieval predecessors."]
          ],
          answers: {
            1: ["grasped how quickly"],
            2: ["Had that structure", "Had the structure"],
            3: ["quickly translated into", "translated quickly into"],
            4: ["in favour of"],
            5: ["in the manner of"]
          },
          why: {
            1: ["Grasp + how.", "Grasp + how."],
            2: ["Condicional invertida.", "Inverted conditional."],
            3: ["Translate into.", "Translate into."],
            4: ["In favour of.", "In favour of."],
            5: ["In the manner of.", "In the manner of."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Notre-Dame and the meaning of restoration</h2>
<p>Few events of recent decades have provoked such a spontaneous, global outpouring of emotion as the fire that engulfed Notre-Dame de Paris on 15 April 2019. Within an hour of the alarm, the cathedral's thirteenth-century oak roof frame — "the forest" — was consumed, and Viollet-le-Duc's nineteenth-century spire collapsed through the vault into the nave before an audience of millions. That the catastrophe was not total owed much to the firefighters who held the north tower, whose timber belfry, had it given way, could have brought down the western façade. By the following morning the stone envelope survived, and the cathedral's principal relics and treasures had been removed to safety.</p>
<p>The ensuing restoration raised questions that are as philosophical as they are technical. Conservation theory has long oscillated between preserving a monument as it has come down to us, scars included, and returning it to a coherent former state. The temptation to mark the catastrophe with a contemporary intervention — a new spire, a glass roof — was widely discussed and ultimately set aside in favour of reinstating the cathedral's last documented appearance. Critics of this choice saw a missed opportunity for the present to leave its own mark; its defenders argued that Notre-Dame's identity was inseparable from its historical form, and that a building in continuous liturgical use is not a museum piece to be curated but a living church to be made whole.</p>
<p>The decision had a striking corollary: it required the revival of crafts at a scale few thought feasible. Around 2,000 professionals participated. Roughly 1,300 oaks were selected from forests across France, and carpenters hewed many of the beams by axe, deliberately reproducing the tool marks of their medieval forebears; stonemasons replaced damaged vault sections; conservators cleaned the interior to reveal a pale limestone obscured for generations. Funding came from some 340,000 donors in 150 countries, whose €846 million exceeded the roughly €700 million the work ultimately cost.</p>
<p>When the cathedral reopened on 7 December 2024, with a rite of reopening led by the Archbishop of Paris and the consecration of a new altar the following day, the restoration was widely hailed as a triumph. Its broader significance may lie in what it revealed: that a society often described as fragmented could still unite around a shared inheritance, and that knowledge transmitted from hand to hand across centuries had not, after all, been lost.</p>`,
      vocab: [["outpouring", "efusão"], ["to engulf", "engolfar, tomar"], ["to give way", "ceder"], ["envelope", "invólucro, estrutura externa"], ["to oscillate", "oscilar"], ["scar", "cicatriz"], ["coherent", "coerente"], ["intervention", "intervenção"], ["to reinstate", "restabelecer"], ["inseparable", "inseparável"], ["liturgical", "litúrgico"], ["to curate", "fazer curadoria"], ["corollary", "corolário, consequência"], ["feasible", "viável"], ["to hew", "talhar"], ["forebear", "antepassado"], ["to obscure", "encobrir"], ["rite", "rito"], ["consecration", "consagração"], ["inheritance", "herança"], ["to transmit", "transmitir"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: monumentos históricos danificados devem ser restaurados exatamente como eram ou devem receber marcas da época atual?</p><p>Apresente os dois lados, use o caso de Notre-Dame como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should damaged historic monuments be restored exactly as they were, or should they carry the marks of our own time?</p><p>Present both sides, use the Notre-Dame case as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether monuments should be restored exactly as they were",
      ex: [
        [
          ["According to the author, the catastrophe was not total largely thanks to ___.", ["the firefighters who held the north tower", "rain", "the spire's collapse"], "Os bombeiros que seguraram a torre norte.", "The firefighters who held the north tower."],
          ["Conservation theory has oscillated between ___.", ["preserving scars and returning to a former state", "wood and stone", "public and private funding"], "Preservar cicatrizes e voltar a um estado anterior.", "Preserving scars and restoring a former state."],
          ["Defenders of the decision argued that Notre-Dame is ___.", ["a living church, not a museum piece", "mainly a tourist site", "a modern building"], "Uma igreja viva, não peça de museu.", "A living church, not a museum piece."],
          ["Carpenters reproduced medieval tool marks ___.", ["deliberately", "by accident", "with machines"], "Deliberadamente.", "Deliberately."],
          ["The donations ___ the final cost.", ["exceeded", "matched exactly", "fell short of"], "Superaram.", "Exceeded."],
          ["The author suggests the restoration revealed that ___.", ["traditional knowledge had not been lost", "France is divided", "crafts are obsolete"], "O conhecimento tradicional não se perdeu.", "Traditional knowledge had not been lost."]
        ],
        { lines: [
            "Few events have provoked [[1]] a spontaneous outpouring of emotion.",
            "The spire collapsed before an audience [[2]] millions.",
            "The belfry, had it given [[3]], could have brought down the façade.",
            "The questions are as philosophical [[4]] they are technical.",
            "The temptation was set aside in favour [[5]] reinstating the last appearance.",
            "Its identity was inseparable [[6]] its historical form.",
            "It required the revival of crafts at a scale few thought [[7]].",
            "Knowledge transmitted from hand [[8]] hand had not been lost."
          ],
          answers: { 1: "such", 2: "of", 3: "way", 4: "as", 5: "of", 6: "from", 7: "feasible", 8: "to" },
          why: {
            1: ["Such a + adjetivo + substantivo.", "Such a + adjective + noun."],
            2: ["An audience of.", "An audience of."],
            3: ["Give way — ceder.", "Give way."],
            4: ["As X as Y.", "As X as Y."],
            5: ["In favour of.", "In favour of."],
            6: ["Inseparable from.", "Inseparable from."],
            7: ["Feasible — viável.", "Feasible."],
            8: ["From hand to hand.", "From hand to hand."]
          } },
        { lines: [
            "The fire caused a global [[1]] of emotion.",
            "Conservation theory has long [[2]] between two ideas.",
            "The decision [[3]] the cathedral's last appearance.",
            "The building is in continuous [[4]] use.",
            "The project proved more [[5]] than expected.",
            "Notre-Dame is part of a shared [[6]]."
          ],
          hint: { 1: "POUR", 2: "OSCILLATION", 3: "STATE", 4: "LITURGY", 5: "FEASIBILITY", 6: "INHERIT" },
          answers: { 1: "outpouring", 2: "oscillated", 3: "reinstated", 4: "liturgical", 5: "feasible", 6: "inheritance" },
          why: {
            1: ["Out- + pouring — outpouring.", "Outpouring."],
            2: ["Verbo — oscillated.", "Verb — oscillated."],
            3: ["Re- + instated — reinstated.", "Reinstated."],
            4: ["Adjetivo — liturgical.", "Adjective — liturgical."],
            5: ["Adjetivo — feasible.", "Adjective — feasible."],
            6: ["Substantivo — inheritance.", "Noun — inheritance."]
          } },
        { lines: [
            ["If the belfry had collapsed, it could have brought down the façade.", "WAY", "The belfry, [[1]], could have brought down the façade."],
            ["The questions are equally philosophical and technical.", "AS", "The questions are [[2]] they are technical."],
            ["The idea of a modern spire was rejected in favour of the last appearance.", "ASIDE", "The modern spire [[3]] in favour of the last appearance."],
            ["Notre-Dame's identity cannot be separated from its historical form.", "INSEPARABLE", "Notre-Dame's identity [[4]] its historical form."],
            ["The donors' money was more than the final cost.", "EXCEEDED", "The donations [[5]] cost."]
          ],
          answers: {
            1: ["had it given way"],
            2: ["as philosophical as"],
            3: ["was set aside"],
            4: ["is inseparable from"],
            5: ["exceeded the final"]
          },
          why: {
            1: ["Condicional invertida.", "Inverted conditional."],
            2: ["As X as Y.", "As X as Y."],
            3: ["Passiva de set aside.", "Passive of set aside."],
            4: ["Be inseparable from.", "Be inseparable from."],
            5: ["Exceed + objeto.", "Exceed + object."]
          } }
      ]
    }
  }
};
